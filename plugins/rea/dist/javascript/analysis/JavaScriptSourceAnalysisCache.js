import { randomUUID } from "node:crypto";
import { mkdtemp, readFile, rename, rm, unlink, writeFile, } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, posix } from "node:path";
import { jsonByteLength } from "../../domain/jsonSerialization.js";
import { isMissingPathError } from "../../filesystem/isMissingPathError.js";
import { canonicalJson } from "../../domain/comparisonSemantics.js";
import { sha256Hex } from "../../kernel/sha256Hex.js";
import { resolveJavaScriptSemanticPrecision } from "../../domain/javascript/javascriptSemanticPrecision.js";
import { DEFAULT_JAVASCRIPT_MEMBER_MUTATION_ALLOWANCE } from "../../domain/javascript/javascriptSemanticWorkAllowance.js";
import { PRODUCT_IDENTITY } from "../../identity.js";
import { measureJavaScriptAnalysisTransfer } from "./JavaScriptAnalysisTransfer.js";
const DEFAULT_MAX_ENTRY_BYTES = 64 * 1024 * 1024;
const DEFAULT_MAX_TOTAL_BYTES = 256 * 1024 * 1024;
const removeCacheFile = async (path) => {
    try {
        await unlink(path);
        return true;
    }
    catch (cause) {
        return isMissingPathError(cause);
    }
};
/** Derive a content-addressed key from every input that alters per-source analysis output. */
export const javaScriptSourceAnalysisCacheKey = (input) => {
    const allowance = input.limits.memberMutationAllowance ??
        DEFAULT_JAVASCRIPT_MEMBER_MUTATION_ALLOWANCE;
    const ext = posix.extname(input.file.path).toLowerCase();
    const explicitSuffix = [".mjs", ".cjs", ".mts", ".cts", ".jsx", ".tsx"].includes(ext) ||
        /\.d\.(?:[cm]?ts)$/iu.test(input.file.path);
    const effectivePackageType = explicitSuffix
        ? "explicit-suffix"
        : (input.packageType ?? "unknown");
    const canonical = canonicalJson({
        version: 1,
        packageVersion: PRODUCT_IDENTITY.packageVersion,
        file: {
            path: input.file.path,
            container_sha256: input.file.container_sha256,
            sha256: input.file.sha256,
            bytes: input.file.bytes,
            inventory_artifact_id: input.file.inventory_artifact_id,
            unpacked: input.file.unpacked,
        },
        packageType: effectivePackageType,
        purpose: input.purpose,
        capacity: {
            nodes: input.capacity.nodes,
            unknowns: input.capacity.unknowns,
        },
        precision: resolveJavaScriptSemanticPrecision(input.limits.semanticPrecision),
        memberMutationAllowance: {
            aliasStates: allowance.aliasStates,
            source: allowance.source,
        },
    }, "JavaScript source analysis cache");
    return sha256Hex(canonical);
};
/**
 * Scope-owned, content-addressed disk cache for completed per-source analysis results.
 * Retains only compact SHA-256 metadata in memory and revalidates digests on every read.
 */
export class JavaScriptSourceAnalysisCache {
    #entries = new Map();
    #maxEntryBytes;
    #maxTotalBytes;
    #dir;
    #pendingTemporaryFile;
    #closed = false;
    #mutationQueue = Promise.resolve();
    constructor(options = {}) {
        this.#maxEntryBytes = options.maxEntryBytes ?? DEFAULT_MAX_ENTRY_BYTES;
        this.#maxTotalBytes = options.maxTotalBytes ?? DEFAULT_MAX_TOTAL_BYTES;
    }
    /** Temp cache directory path once created; undefined before first write or after close. */
    get directory() {
        return this.#dir;
    }
    /** Return compact retained metadata for an indexed entry without decoding its file. */
    peek(key) {
        return this.#entries.get(key);
    }
    /** Retrieve and digest-verify a cached per-source result; corrupted or missing entries miss safely. */
    async get(key, signal) {
        if (signal?.aborted === true)
            return undefined;
        const meta = this.#entries.get(key);
        if (meta === undefined)
            return undefined;
        let bytes;
        try {
            bytes = await readFile(meta.path, signal === undefined ? undefined : { signal });
        }
        catch {
            if (signal?.aborted)
                return undefined;
            await this.#evict(key, meta);
            return undefined;
        }
        if (signal?.aborted)
            return undefined;
        const actualSha256 = sha256Hex(bytes);
        if (bytes.length !== meta.bytes || actualSha256 !== meta.sha256) {
            await this.#evict(key, meta);
            return undefined;
        }
        try {
            const parsed = JSON.parse(bytes.toString("utf8"));
            if (parsed === null ||
                typeof parsed !== "object" ||
                parsed.version !== 1 ||
                parsed.key !== key ||
                parsed.result === undefined) {
                await this.#evict(key, meta);
                return undefined;
            }
            // Refresh LRU insertion order while confirming entry still belongs to the index.
            if (this.#entries.get(key) === meta) {
                this.#entries.delete(key);
                this.#entries.set(key, meta);
            }
            return parsed.result;
        }
        catch {
            await this.#evict(key, meta);
            return undefined;
        }
    }
    /** Persist an analysis result atomically on disk under bounded capacity; failures are non-fatal. */
    async set(key, result, metrics) {
        await this.#enqueue(async () => {
            if (this.#closed)
                return;
            if (this.#pendingTemporaryFile !== undefined) {
                if (!(await removeCacheFile(this.#pendingTemporaryFile)))
                    return;
                this.#pendingTemporaryFile = undefined;
            }
            const maximum = Math.min(this.#maxEntryBytes, this.#maxTotalBytes);
            let encoded;
            let resolvedMetrics;
            try {
                const record = { version: 1, key, result };
                if (jsonByteLength(record, maximum) > maximum)
                    return;
                encoded = Buffer.from(JSON.stringify(record), "utf8");
                if (encoded.length > maximum)
                    return;
                if (metrics !== undefined) {
                    resolvedMetrics = metrics;
                }
                else {
                    const staticBytes = jsonByteLength(result.javascript);
                    const transfer = measureJavaScriptAnalysisTransfer(result.module, result.projection);
                    resolvedMetrics = { staticBytes, ...transfer };
                }
            }
            catch {
                return;
            }
            const { staticBytes, moduleBytes, moduleRecords, graphBytes, graphRecords, } = resolvedMetrics;
            let dir;
            try {
                dir = await this.#ensureDir();
            }
            catch {
                return;
            }
            const existing = this.#entries.get(key);
            if (existing !== undefined && !(await this.#evictNow(key, existing)))
                return;
            while (this.#retainedBytes() + encoded.length > this.#maxTotalBytes) {
                const oldest = this.#entries.entries().next();
                if (oldest.done)
                    return;
                const [oldestKey, oldestMeta] = oldest.value;
                if (!(await this.#evictNow(oldestKey, oldestMeta)))
                    return;
            }
            const targetPath = join(dir, `${key}.json`);
            const tempPath = join(dir, `${key}.${randomUUID()}.tmp`);
            try {
                await writeFile(tempPath, encoded, { mode: 0o600 });
                await rename(tempPath, targetPath);
                const sha256 = sha256Hex(encoded);
                this.#entries.set(key, {
                    path: targetPath,
                    sha256,
                    bytes: encoded.length,
                    staticBytes,
                    moduleBytes,
                    moduleRecords,
                    graphBytes,
                    graphRecords,
                });
            }
            catch {
                if (!(await removeCacheFile(tempPath)))
                    this.#pendingTemporaryFile = tempPath;
            }
        });
    }
    /** Delete the backing directory and clear the index; preserves directory reference on failure for retry. */
    async close() {
        await this.#enqueue(async () => {
            this.#closed = true;
            this.#entries.clear();
            const dir = this.#dir;
            if (dir === undefined)
                return;
            await rm(dir, { recursive: true, force: true });
            this.#dir = undefined;
            this.#pendingTemporaryFile = undefined;
        });
    }
    #enqueue(operation) {
        const run = this.#mutationQueue.then(operation, operation);
        this.#mutationQueue = run.then(() => undefined, () => undefined);
        return run;
    }
    #retainedBytes() {
        let total = 0;
        for (const meta of this.#entries.values())
            total += meta.bytes;
        return total;
    }
    async #ensureDir() {
        if (this.#dir !== undefined)
            return this.#dir;
        // Writes and close share the mutation queue. Only cache a successful creation.
        this.#dir = await mkdtemp(join(tmpdir(), "rea-js-source-cache-"));
        return this.#dir;
    }
    async #evictNow(key, meta) {
        if (this.#entries.get(key) !== meta)
            return true;
        if (!(await removeCacheFile(meta.path)))
            return false;
        this.#entries.delete(key);
        return true;
    }
    async #evict(key, meta) {
        await this.#enqueue(() => this.#evictNow(key, meta));
    }
}
