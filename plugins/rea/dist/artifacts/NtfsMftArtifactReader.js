import { readerCoverageFromLimitations } from "./ArtifactTraversalObservation.js";
import { ntfsMftMetadataSchema } from "../domain/formatMetadata/androidAndSystemMetadata.js";
import { createMftDecoder, } from "../domain/windows/ntfsMft.js";
import { ArtifactReaderFailure, readArtifactFileChunks, malformedArtifact, } from "../resources/index.js";
import { PositionalArtifactReader, } from "./PositionalArtifactReader.js";
import { readFileHandleRange } from "../filesystem/readFileHandleRange.js";
export class NtfsMftArtifactReader extends PositionalArtifactReader {
    format = "ntfs-mft";
    constructor(path, admitted) {
        super(path, "$MFT stream", admitted);
    }
    async open(entry, _signal) {
        throw new ArtifactReaderFailure("unavailable", `$MFT stream declares no member to open for ${entry.path}`);
    }
    async prepareEntries(signal) {
        const image = await this.#decode(signal);
        return {
            entries: [],
            coverage: readerCoverageFromLimitations(image.limitations),
            formatMetadata: ntfsMftMetadataSchema.parse(image.metadata),
        };
    }
    async #decode(signal) {
        const { handle, initial } = await this.verifyCarrier(signal);
        const decoder = createMftDecoder(initial.size);
        if (!decoder.ok)
            throw this.#failure(decoder.error);
        if (initial.size > 0)
            for await (const chunk of readArtifactFileChunks(handle, { end: initial.size - 1, signal }, () => "$MFT stream read cancelled")) {
                this.assertOpen(signal);
                const written = decoder.value.write(chunk);
                if (!written.ok)
                    throw await this.#stableFailure(written.error, signal);
            }
        const image = await decoder.value.finish((offset, length) => readFileHandleRange(handle, offset, length, () => this.assertOpen(signal)));
        if (!image.ok)
            throw await this.#stableFailure(image.error, signal);
        return image.value;
    }
    async #stableFailure(failure, signal) {
        await this.verifyCarrier(signal);
        return this.#failure(failure);
    }
    #failure(failure) {
        return failure.kind === "malformed"
            ? malformedArtifact("ntfs-mft", `$MFT stream is malformed: ${failure.message}`)
            : new ArtifactReaderFailure("limit", `$MFT stream exceeds a fixed limit: ${failure.message}`, failure.boundary === undefined ? {} : { boundary: failure.boundary });
    }
}
