import { __esmMin, __exportAll } from "./rolldown-runtime-CMYIdR5l.js";
import { createHash } from "node:crypto";
import { chmod, lstat, mkdir, readdir, realpath, rm, utimes } from "node:fs/promises";
import { basename, dirname, join, resolve } from "node:path";
import { CLI_RETAINED_EVIDENCE_MAX_AGE_MS, canonicalJsonParts, errorMessage, init_analysisResourceLimits, init_errorMessage, init_jsonSerialization, init_localPath, isPathWithinRoot, jsonParts } from "./cliOutput-BEhRRYpR.js";
import { err, init_result, ok } from "./cliBuiltinArguments-0yBMiUKC.js";
import { canonicalCallerPath, init_canonicalCallerPath } from "./canonicalCallerPath-DtKFQNCt.js";
import { init_cacheDirectory, reaCacheDirectory } from "./cacheDirectory-CjaCj5Ct.js";
import { ArtifactResourceScope, init_ArtifactResourceScope, init_OwnedRegularFile, init_resources, withOwnedRegularFile } from "./resources-CK9M-Lve.js";
import { hashStableRegularFileDescriptor, init_StableFileHash } from "./StableFileHash-BpKVNCWu.js";
import { init_cliResources, registerCliScopeCleanup } from "./cliResources-IvSQBAVL.js";

// dist/cli/cliEvidenceRetention.js
var cliEvidenceRetention_exports = /* @__PURE__ */ __exportAll({
	retainCliEvidence: () => retainCliEvidence,
	retainedEvidenceBundleDigest: () => retainedEvidenceBundleDigest,
	retainedEvidenceCapacityRefusal: () => retainedEvidenceCapacityRefusal,
	retainedEvidenceDigest: () => retainedEvidenceDigest
});
var NO_RETAIN_FLAG, cliRetainedEvidenceDirectory, retainedEvidenceDigest, retainedEvidenceBundleDigest, retainedJsonDigest, RETAINED_NAME, isMissing, isOwnedEntry, admitDirectory, retainVerificationCleanup, verifyAndRenewRetainedFile, evict, retainedEvidenceCapacityRefusal, retainCliEvidence, renewRetainedEvidence;
function init_cliEvidenceRetention() {
	return (init_cliEvidenceRetention = __esmMin((() => {
		init_analysisResourceLimits();
		init_jsonSerialization();
		init_result();
		init_localPath();
		init_canonicalCallerPath();
		init_cacheDirectory();
		init_OwnedRegularFile();
		init_StableFileHash();
		init_errorMessage();
		init_resources();
		init_cliResources();
		NO_RETAIN_FLAG = "--no-retain";
		cliRetainedEvidenceDirectory = (environment, platform) => reaCacheDirectory(environment, platform, "evidence");
		retainedEvidenceDigest = (evidence) => retainedJsonDigest(jsonParts(evidence));
		retainedEvidenceBundleDigest = (bundle) => retainedJsonDigest(canonicalJsonParts(bundle));
		retainedJsonDigest = (parts) => {
			const hash = createHash("sha256");
			for (const part of parts) hash.update(part, "utf8");
			return hash.digest("hex");
		};
		RETAINED_NAME = /^[0-9a-f]{64}\.json$/u;
		isMissing = (cause) => typeof cause === "object" && cause !== null && cause.code === "ENOENT";
		isOwnedEntry = (stats) => typeof process.getuid !== "function" || stats.uid === process.getuid();
		admitDirectory = async (directory, inputPath, rejectResolvedDirectory) => {
			const target = inputPath === undefined ? undefined : await realpath(inputPath);
			const reject = (path) => target !== undefined && isPathWithinRoot(target, path) ? "The retained-Evidence cache is inside the input directory. Choose a cache outside the input or use --detail complete." : rejectResolvedDirectory?.(path);
			if (target !== undefined) {
				const reason = reject(await canonicalCallerPath(directory));
				if (reason !== undefined) return err(reason);
			}
			await mkdir(directory, {
				recursive: true,
				mode: 448
			});
			const stats = await lstat(directory);
			if (!stats.isDirectory() || stats.isSymbolicLink() || !isOwnedEntry(stats)) return err("The retained-Evidence cache directory is not a private directory this user owns.");
			const resolved = await realpath(directory);
			const reason = reject(resolved);
			if (reason !== undefined) return err(reason);
			if (typeof process.getuid === "function" && (stats.mode & 63) !== 0) await chmod(resolved, 448);
			return ok(resolved);
		};
		retainVerificationCleanup = registerCliScopeCleanup("retained-evidence-verification", "Retained Evidence verification cleanup failed");
		verifyAndRenewRetainedFile = async (path, cacheKey, capBytes, now) => {
			const options = { symlinks: "reject" };
			const verified = await withOwnedRegularFile(path, {
				...options,
				retainFailedClose: (owner) => {
					const scope = new ArtifactResourceScope();
					scope.forCloseOwners().retain(owner, path);
					retainVerificationCleanup(scope);
				}
			}, async (source) => {
				if (!isOwnedEntry(source.initial)) return err({ reason: "A file that is not a retained Evidence record holds its name." });
				const capacityRefusal = retainedEvidenceCapacityRefusal(source.initial.size, capBytes);
				if (capacityRefusal !== undefined) return err(capacityRefusal);
				const { sha256, bytes } = await hashStableRegularFileDescriptor(source, path, options);
				return sha256 === cacheKey ? ok(bytes) : err({ reason: "The retained Evidence bundle no longer matches its SHA-256 digest." });
			}).catch((cause) => {
				if (isMissing(cause)) return undefined;
				throw cause;
			});
			if (verified?.ok) {
				const used = new Date(now);
				await utimes(path, used, used);
			}
			return verified;
		};
		evict = async (directory, keep, capBytes, now) => {
			const entries = [];
			for (const name of await readdir(directory)) {
				if (!RETAINED_NAME.test(name)) continue;
				const stats = await lstat(join(directory, name)).catch(() => undefined);
				if (stats === undefined || !stats.isFile() || !isOwnedEntry(stats)) continue;
				entries.push({
					name,
					bytes: stats.size,
					used: stats.mtimeMs
				});
			}
			const remove = async (entry) => {
				const path = join(directory, entry.name);
				const current = await lstat(path).catch(() => undefined);
				if (current === undefined || current.mtimeMs !== entry.used) return false;
				return rm(path, { force: true }).then(() => true, () => false);
			};
			let total = 0;
			const live = [];
			for (const entry of entries) {
				const expired = entry.name !== keep && now - entry.used > 6048e5;
				if (expired && await remove(entry)) continue;
				live.push(entry);
				total += entry.bytes;
			}
			live.sort((left, right) => left.used - right.used);
			for (const entry of live) {
				if (total <= capBytes) break;
				if (entry.name === keep) continue;
				if (await remove(entry)) total -= entry.bytes;
			}
		};
		retainedEvidenceCapacityRefusal = (bytes, capBytes) => bytes > capBytes ? { reason: `The complete Evidence (${String(bytes)} bytes) is larger than the retained-Evidence cache (${String(capBytes)} bytes).` } : undefined;
		retainCliEvidence = async (input) => {
			const { directory, capBytes } = input.retention;
			const { cacheKey } = input;
			const name = `${cacheKey}.json`;
			if (!RETAINED_NAME.test(name)) return err({ reason: `${cacheKey} is not a SHA-256 digest.` });
			const capacityRefusal = retainedEvidenceCapacityRefusal(input.completeBytes, capBytes);
			if (capacityRefusal !== undefined) return err(capacityRefusal);
			const now = input.now ?? Date.now();
			try {
				const checked = await admitDirectory(directory, input.inputPath, input.rejectResolvedDirectory);
				if (!checked.ok) return err({ reason: checked.error });
				const admitted = checked.value;
				const path = join(admitted, name);
				const reuse = async () => {
					const verified = await verifyAndRenewRetainedFile(path, cacheKey, capBytes, now);
					return verified?.ok ? ok({
						path,
						bytes: verified.value,
						cacheKey,
						reused: true
					}) : verified;
				};
				let kept = await reuse();
				if (kept === undefined) {
					const written = await input.write(path);
					const capacityRefusal = written.ok ? retainedEvidenceCapacityRefusal(written.value.bytes, capBytes) : undefined;
					if (written.ok && capacityRefusal !== undefined) {
						try {
							await rm(path, { force: true });
						} catch (cause) {
							return err({
								reason: `The oversized retained-Evidence bundle (${String(written.value.bytes)} bytes) is larger than the retained-Evidence cache (${String(capBytes)} bytes) and could not be removed: ${errorMessage(cause)}`,
								fileRemains: true,
								remainingFile: {
									path,
									bytes: written.value.bytes,
									cacheKey,
									reused: false
								}
							});
						}
						return err(capacityRefusal);
					}
					kept = written.ok ? ok({
						path,
						bytes: written.value.bytes,
						cacheKey,
						reused: false
					}) : written.error === "exists" ? await reuse() ?? err({ reason: "The retained Evidence file could not be written." }) : err(written.error);
				}
				if (kept.ok) await evict(admitted, name, capBytes, now).catch(() => {});
				return kept;
			} catch (cause) {
				return err({ reason: `The retained-Evidence cache could not be used: ${errorMessage(cause)}` });
			}
		};
		renewRetainedEvidence = async (path, retention, now = Date.now()) => {
			if (retention === undefined || !RETAINED_NAME.test(basename(path))) return;
			const [parent, cache] = await Promise.all([realpath(dirname(resolve(path))).catch(() => undefined), realpath(retention.directory).catch(() => undefined)]);
			if (parent === undefined || parent !== cache) return;
			await verifyAndRenewRetainedFile(join(parent, basename(path)), basename(path, ".json"), retention.capBytes, now).catch(() => {});
		};
	})))();
}

export { NO_RETAIN_FLAG, cliEvidenceRetention_exports, cliRetainedEvidenceDirectory, init_cliEvidenceRetention, renewRetainedEvidence };