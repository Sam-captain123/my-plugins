import { ArtifactReaderFailure, readArtifactFileChunks, artifactFixedLimitFailure, malformedArtifactFor, yieldArtifactRead, } from "../resources/index.js";
import { RootObservationArtifactReader } from "./RootObservationArtifactReader.js";
export class AuditLogArtifactReader extends RootObservationArtifactReader {
    format;
    #decoding;
    constructor(format, path, admitted, decoding) {
        super(path, decoding.label, admitted);
        this.format = format;
        this.#decoding = decoding;
    }
    async *entries(signal, options) {
        await this.prepareEntries(signal);
        const coverage = this.limitations.length === 0
            ? { status: "complete", limitations: [] }
            : { status: "unknown", limitations: [...this.limitations] };
        options?.onCoverage?.(coverage);
        await yieldArtifactRead(signal);
    }
    async prepareObservation(signal) {
        const image = await this.#decode(signal);
        const metadata = this.#decoding.schema.parse(image.metadata);
        await this.source.read(signal);
        this.publishObservation(metadata, image.limitations);
    }
    async #decode(signal) {
        const { handle, initial } = await this.source.read(signal);
        const decoder = this.#decoding.createDecoder(initial.size);
        if (!decoder.ok)
            throw this.#failure(decoder.error);
        if (initial.size > 0)
            for await (const chunk of readArtifactFileChunks(handle, { end: initial.size - 1, signal }, () => `${this.#decoding.label} read cancelled`)) {
                this.assertOpen(signal);
                const written = decoder.value.write(chunk);
                if (!written.ok)
                    throw await this.#stableFailure(written.error, signal);
            }
        const image = decoder.value.finish();
        if (!image.ok)
            throw await this.#stableFailure(image.error, signal);
        return image.value;
    }
    async #stableFailure(failure, signal) {
        await this.source.read(signal);
        return this.#failure(failure);
    }
    #failure(failure) {
        if (failure.kind === "limit")
            return artifactFixedLimitFailure({ ...this.#decoding.fixedAllowance }, `${this.#decoding.label} exceeds a fixed limit: ${failure.message}`, failure.boundary ?? "capacity");
        return failure.kind === "malformed"
            ? malformedArtifactFor(this.format, this.#decoding.label)(failure.message)
            : new ArtifactReaderFailure("limit", `${this.#decoding.label} exceeds a fixed limit: ${failure.message}`, failure.boundary === undefined ? {} : { boundary: failure.boundary });
    }
}
