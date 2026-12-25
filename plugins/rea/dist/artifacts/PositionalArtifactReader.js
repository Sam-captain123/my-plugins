import { ArtifactTraversalLimitFailure } from "./ArtifactTraversalObservation.js";
import { ArtifactPreparation } from "./ArtifactPreparation.js";
import { admitPositionalRegionBytes } from "./artifactExpansionAdmission.js";
import { Readable, Transform } from "node:stream";
import { setImmediate } from "node:timers/promises";
import { ArtifactReaderFailure, artifactFixedLimitFailure, artifactParseFailure, copyArtifactEntry, assertProducedEntry, ArtifactResourceScope, assertArtifactReadActive, ArtifactFileSource, malformedArtifact, } from "../resources/index.js";
import { ArtifactStreamLifecycle, ownArtifactStream, } from "./OwnedArtifactStream.js";
import { readFileHandleChunks } from "../filesystem/readFileHandleChunks.js";
import { ParseFailureError } from "../domain/parseFailure.js";
import { invariantViolation } from "../domain/internalInvariant.js";
export const positionalRegionEntry = (region, keyPrefix, formatMetadata, limitations = []) => ({
    path: region.path,
    kind: "file",
    declaredSize: region.length,
    compressedSize: null,
    executable: false,
    encrypted: false,
    byteOffset: region.offset,
    declaredIntegrity: null,
    unpacked: false,
    limitations,
    adapterKey: `${keyPrefix}:${region.path}`,
    formatMetadata,
});
export const positionalParseFailure = (failure, allowances, signal) => {
    if (failure instanceof ParseFailureError &&
        failure.failure.kind === "limit") {
        const { name, maximum } = failure.failure.limit;
        const allowance = allowances.get(name);
        if (allowance !== undefined)
            return artifactFixedLimitFailure({
                name: allowance.fixedAllowance.name,
                kind: "parser",
                limit: maximum,
                unit: allowance.fixedAllowance.unit,
            }, failure.message, allowance.boundary, { cause: failure });
    }
    return artifactParseFailure(failure, signal);
};
export const budgetedPositionalEntries = (layout, keyPrefix, fileSize, expandedBytes) => {
    admitPositionalRegionBytes(layout.regions, fileSize, expandedBytes);
    return {
        entries: layout.regions.map((region) => positionalRegionEntry(region, keyPrefix, region.metadata)),
        coverage: {
            status: layout.complete ? "complete" : "unknown",
            limitations: [...layout.limitations],
        },
        formatMetadata: layout.metadata,
    };
};
export class PositionalArtifactReader {
    malformedEntryLabel = undefined;
    #scope = new ArtifactResourceScope();
    #lifecycle;
    #label;
    #source;
    #verifySelectedPath;
    #preparation = new ArtifactPreparation((signal) => this.#prepare(signal), (signal) => this.assertOpen(signal));
    #prepared;
    constructor(path, label, admitted, sourceOptions = label) {
        this.#label = label;
        this.#lifecycle = new ArtifactStreamLifecycle(label);
        const sourceLabel = typeof sourceOptions === "string"
            ? sourceOptions
            : (sourceOptions.sourceLabel ?? label);
        this.#verifySelectedPath =
            typeof sourceOptions === "string"
                ? false
                : (sourceOptions.verifySelectedPath ?? false);
        this.#source = new ArtifactFileSource(path, sourceLabel, admitted);
    }
    formatMetadata() {
        return this.snapshotMetadata(structuredClone);
    }
    snapshotMetadata(copy) {
        const metadata = this.#prepared?.formatMetadata;
        return metadata === undefined ? undefined : copy(metadata);
    }
    containerIntegrity() {
        const integrity = this.#prepared?.containerIntegrity;
        return integrity === undefined ? undefined : { ...integrity };
    }
    async prepareContainer(expectedSha256, signal) {
        await this.#scope.run(async () => {
            this.assertOpen(signal);
            if (this.#verifySelectedPath)
                await this.#source.bindSelectedPathSha256(expectedSha256, signal);
            else
                await this.#source.bindSha256(expectedSha256, signal);
        });
    }
    async *entries(signal, options) {
        await this.#scope.run(async () => {
            this.assertOpen(signal);
            if (this.#prepared !== undefined)
                await this.verifyCarrier(signal);
            await this.#preparation.run(signal);
        });
        this.assertOpen(signal);
        const prepared = this.#prepared;
        if (prepared === undefined)
            throw invariantViolation("Positional artifact preparation did not complete");
        for (const omission of prepared.omissions)
            options?.onOmission?.({ ...omission });
        options?.onCoverage?.({
            ...prepared.coverage,
            limitations: [...prepared.coverage.limitations],
        });
        let index = 0;
        for (const entry of prepared.entries.values()) {
            if (index++ % 256 === 0)
                await setImmediate();
            this.assertOpen(signal);
            yield copyArtifactEntry(entry);
        }
        this.assertOpen(signal);
        if (prepared.terminalFailure !== undefined)
            throw new ArtifactTraversalLimitFailure(prepared.terminalFailure);
    }
    async open(entry, signal) {
        return this.#scope.run(async () => {
            this.assertOpen(signal);
            const stored = this.#prepared?.entries.get(entry.adapterKey);
            assertProducedEntry(entry, stored, `${this.#label} entry does not match its owning inventory`);
            const carrier = await this.verifyCarrier(signal);
            this.assertOpen(signal);
            const refusal = this.contentRefusal(stored);
            if (refusal !== undefined)
                throw refusal;
            if (stored.byteOffset === null || stored.declaredSize === null)
                throw this.noPhysicalRange(stored);
            const lifecycle = this.#lifecycle.member(signal);
            const { signal: streamSignal, cancellationFailure } = lifecycle;
            const source = this.entrySource(stored, carrier, lifecycle) ??
                (stored.declaredSize === 0
                    ? Readable.from([])
                    : readFileHandleChunks(carrier.handle, {
                        start: stored.byteOffset,
                        end: stored.byteOffset + stored.declaredSize - 1,
                        signal: streamSignal,
                        cancellationFailure,
                    }));
            const output = this.#entryStream(stored, lifecycle);
            ownArtifactStream(source, output, {
                scope: this.#scope,
                signal: streamSignal,
                cancellationFailure,
                label: this.#label,
            });
            return output;
        });
    }
    async close() {
        this.#lifecycle.close();
        await this.#scope.close();
        await this.#source.close();
        this.#prepared = undefined;
        this.#preparation.clear();
    }
    provenance() {
        return [];
    }
    contentRefusal(entry) {
        return entry.encrypted
            ? new ArtifactReaderFailure("unavailable", `Encrypted ${this.#label} member is unsupported: ${entry.path}`)
            : undefined;
    }
    entrySource(_entry, _carrier, _member) {
        return undefined;
    }
    verifyCarrier(signal) {
        return this.#verifySelectedPath
            ? this.#source.readSelectedPath(signal)
            : this.#source.read(signal);
    }
    assertOpen(signal) {
        assertArtifactReadActive(signal);
        if (this.#lifecycle.closed)
            throw new ArtifactReaderFailure("unavailable", `${this.#label} reader is closed`);
    }
    async #prepare(signal) {
        const prepared = await this.prepareEntries(signal);
        const entries = new Map(prepared.entries.map((entry) => [entry.adapterKey, entry]));
        await this.verifyCarrier(signal);
        this.assertOpen(signal);
        this.#prepared = {
            entries,
            coverage: prepared.coverage,
            omissions: prepared.omissions ?? [],
            terminalFailure: prepared.terminalFailure,
            formatMetadata: prepared.formatMetadata,
            containerIntegrity: prepared.containerIntegrity,
        };
    }
    noPhysicalRange(entry) {
        return new ArtifactReaderFailure("path", `${this.#label} member has no physical byte range: ${entry.path}`);
    }
    entryEndedEarly(entry) {
        if (this.malformedEntryLabel !== undefined)
            return malformedArtifact(this.format, `${this.malformedEntryLabel} ended early: ${entry.path}`);
        return new ArtifactReaderFailure("integrity", `${this.#label} entry ended early: ${entry.path}`, { integrityCheck: "declared-size" });
    }
    #entryStream(entry, lifecycle) {
        const label = this.#label;
        let bytes = 0;
        const check = async () => {
            await lifecycle.verify((signal) => this.verifyCarrier(signal));
            if (bytes !== entry.declaredSize)
                throw this.entryEndedEarly(entry);
        };
        return new Transform({
            transform(chunk, _encoding, callback) {
                bytes += chunk.length;
                callback(null, chunk);
            },
            flush(callback) {
                void check().then(() => callback(), (cause) => callback(cause instanceof Error
                    ? cause
                    : new Error(`${label} read failed`, { cause })));
            },
        });
    }
}
