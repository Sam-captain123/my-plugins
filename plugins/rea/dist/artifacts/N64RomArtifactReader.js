import { artifactExpansionBudgetBytes } from "../domain/artifactExpansionBudget.js";
import { admitArtifactExpansion } from "./artifactExpansionAdmission.js";
import { N64_CHECKSUM_END, N64_FORMAT, N64_MAX_ROM_BYTES, N64_ROM_BYTES_LIMIT, n64ByteOrder, n64RomMemberBytes, n64RomSizeFailure, parseN64Rom, swapN64Bytes, } from "../domain/n64Rom.js";
import { ParseFailureError } from "../domain/parseFailure.js";
import { artifactFixedLimitFailure, artifactParseFailure, artifactReadCancelledBy, } from "../resources/index.js";
import { createExactArtifactRead, readArtifactFileBytes, } from "./ArtifactFileRange.js";
import { decodedArtifactMemberSource, } from "./OwnedArtifactStream.js";
import { PositionalArtifactReader, positionalRegionEntry, } from "./PositionalArtifactReader.js";
const NORMALIZED_CHUNK_BYTES = 64 * 1024;
export class N64RomArtifactReader extends PositionalArtifactReader {
    expandedBytes;
    format = N64_FORMAT;
    #order = "z64";
    constructor(path, admitted, expandedBytes) {
        super(path, "Nintendo 64 ROM", admitted);
        this.expandedBytes = expandedBytes;
    }
    async prepareEntries(signal) {
        const { handle, initial } = await this.verifyCarrier(signal);
        let image;
        try {
            const sizeFailure = n64RomSizeFailure(initial.size);
            if (sizeFailure !== undefined)
                throw sizeFailure;
            const readBytes = createExactArtifactRead(this.format, handle, initial.size, signal);
            const magic = await readBytes(0, 4);
            this.assertOpen(signal);
            const order = n64ByteOrder(magic);
            if (order !== undefined) {
                const alignment = n64RomSizeFailure(initial.size, order);
                if (alignment !== undefined)
                    throw alignment;
                this.#admitMembers(initial.size, order);
            }
            const covered = Math.min(initial.size, N64_CHECKSUM_END);
            const bytes = await readBytes(0, covered);
            this.assertOpen(signal);
            image = parseN64Rom(bytes, initial.size);
        }
        catch (cause) {
            if (cause instanceof ParseFailureError &&
                cause.failure.kind === "limit" &&
                cause.failure.limit.name === N64_ROM_BYTES_LIMIT)
                throw artifactFixedLimitFailure({
                    name: "The Nintendo 64 ROM size allowance",
                    kind: "bytes",
                    limit: N64_MAX_ROM_BYTES,
                    unit: "bytes",
                }, cause.message, "file-size", { cause });
            if (cause instanceof ParseFailureError)
                throw artifactParseFailure(cause, signal);
            throw cause;
        }
        this.#order = image.metadata.source_order;
        const entries = image.entries.map((region) => positionalRegionEntry(region, "n64-rom", region.metadata));
        return {
            entries,
            coverage: {
                status: image.limitations.length === 0 ? "complete" : "unknown",
                limitations: [...image.limitations],
            },
            formatMetadata: image.metadata,
        };
    }
    #admitMembers(fileSize, order) {
        const expansionBudget = this.expandedBytes ?? artifactExpansionBudgetBytes(fileSize);
        const required = n64RomMemberBytes(fileSize, order);
        admitArtifactExpansion(required, expansionBudget);
    }
    entrySource(entry, carrier, member) {
        if (this.#order === "z64")
            return undefined;
        return decodedArtifactMemberSource(member, (onStateChange) => this.#decoded(entry, carrier, member, onStateChange));
    }
    async *#decoded(entry, { handle, initial }, member, onStateChange) {
        const { signal, cancellationFailure } = member;
        const end = entry.byteOffset + entry.declaredSize;
        for (let position = entry.byteOffset; position < end;) {
            const length = Math.min(NORMALIZED_CHUNK_BYTES, end - position);
            onStateChange("pending");
            let normalized;
            try {
                if (signal.aborted)
                    throw cancellationFailure(signal.reason);
                const stored = await readArtifactFileBytes(N64_FORMAT, handle, position, length, initial.size, signal);
                normalized = swapN64Bytes(stored, this.#order);
                onStateChange("idle");
            }
            catch (cause) {
                onStateChange("failed");
                if (artifactReadCancelledBy(cause, signal))
                    throw cancellationFailure(signal.reason);
                if (cause instanceof ParseFailureError)
                    throw artifactParseFailure(cause, signal);
                throw cause;
            }
            if (signal.aborted)
                throw cancellationFailure(signal.reason);
            position += length;
            yield Buffer.from(normalized.buffer, normalized.byteOffset, normalized.length);
        }
    }
}
