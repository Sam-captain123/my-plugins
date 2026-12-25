import { readAndroidSuperImage, } from "../domain/firmware/androidSuperImage.js";
import { ANDROID_SUPER_FORMAT, ANDROID_SUPER_PARTITION_RECORD_BYTES, } from "../domain/firmware/androidSuperTables.js";
import { artifactReaderLimitFailure, ArtifactFileSource, artifactFormatFailure, ArtifactReaderFailure, ArtifactResourceScope, assertArtifactReadActive, } from "../resources/index.js";
import { createExactArtifactRead } from "./ArtifactFileRange.js";
import { ArtifactPreparation } from "./ArtifactPreparation.js";
import { ArtifactTraversalLimitFailure } from "./ArtifactTraversalObservation.js";
export class AndroidSuperImageArtifactReader {
    limits;
    format = ANDROID_SUPER_FORMAT;
    #scope = new ArtifactResourceScope();
    #source;
    #preparation = new ArtifactPreparation((signal) => this.#prepare(signal), (signal) => this.#assertOpen(signal));
    #prepared;
    #closing = false;
    constructor(path, admitted, limits) {
        this.limits = limits;
        this.#source = new ArtifactFileSource(path, "Android super image", admitted);
    }
    formatMetadata() {
        return structuredClone(this.#prepared?.inventory.metadata);
    }
    async *entries(signal, options) {
        const { inventory, limit } = await this.#scope.run(async () => {
            this.#assertOpen(signal);
            await this.#preparation.run(signal);
            this.#assertOpen(signal);
            await this.#source.read(signal);
            return this.#prepared;
        });
        for (const { record_offset, ...partition } of inventory.partitions) {
            this.#assertOpen(signal);
            const slot = partition.slot === null ? "template" : `slot-${String(partition.slot)}`;
            const path = `${slot}/${partition.name}`;
            yield {
                path,
                sourcePath: partition.name,
                kind: "metadata",
                declaredSize: ANDROID_SUPER_PARTITION_RECORD_BYTES,
                compressedSize: null,
                executable: false,
                encrypted: false,
                byteOffset: record_offset,
                declaredIntegrity: null,
                unpacked: false,
                limitations: [],
                adapterKey: path,
                formatMetadata: structuredClone(partition),
            };
        }
        options?.onCoverage?.({
            status: inventory.coverage,
            limitations: inventory.limitations,
        });
        this.#assertOpen(signal);
        if (limit !== undefined)
            throw new ArtifactTraversalLimitFailure(readerFailure(limit));
    }
    async open(entry, signal) {
        this.#assertOpen(signal);
        throw new ArtifactReaderFailure("unavailable", `Android super inventory cannot open partition content for ${entry.path}`);
    }
    provenance() {
        return [];
    }
    async close() {
        this.#closing = true;
        await this.#scope.close();
        await this.#source.close();
        this.#prepared = undefined;
        this.#preparation.clear();
    }
    #assertOpen(signal) {
        assertArtifactReadActive(signal);
        if (this.#closing)
            throw new ArtifactReaderFailure("unavailable", "Android super image reader is closed");
    }
    async #prepare(signal) {
        const { handle, initial } = await this.#source.read(signal);
        const fileSize = initial.size;
        const inventory = await readAndroidSuperImage(fileSize, createExactArtifactRead(this.format, handle, fileSize, signal), this.limits);
        await this.#source.read(signal);
        this.#assertOpen(signal);
        if (inventory.ok)
            this.#prepared = { inventory: inventory.value };
        else if ("partial" in inventory)
            this.#prepared = { inventory: inventory.partial, limit: inventory.error };
        else
            throw readerFailure(inventory.error);
    }
}
const readerFailure = (cause) => {
    const failure = cause.failure;
    if (failure.kind !== "limit")
        return artifactFormatFailure(failure, { cause });
    const parameter = failure.limit.name;
    return artifactReaderLimitFailure(parameter, failure.limit.maximum, parameter === "artifact_limits.android_super_image.metadata_bytes"
        ? "bytes"
        : "count", failure.limit.required);
};
