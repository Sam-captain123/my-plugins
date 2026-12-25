import { ParseFailureError } from "../domain/parseFailure.js";
import { AMIGA_HUNK_HUNK_LIMIT, AMIGA_HUNK_MAX_FILE_BYTES, AMIGA_HUNK_RELOCATION_LIMIT, AMIGA_HUNK_RELOCATION_RECORD_LIMIT, AMIGA_HUNK_SYMBOL_LIMIT, amigaHunkEntryMetadata, amigaHunkMetadata, parseAmigaHunk, } from "../domain/amigaHunk.js";
import { artifactFixedLimitFailure, artifactParseFailure, } from "../resources/index.js";
import { readArtifactFileBytes } from "./ArtifactFileRange.js";
import { PositionalArtifactReader, } from "./PositionalArtifactReader.js";
export class AmigaHunkArtifactReader extends PositionalArtifactReader {
    limits;
    format = "amiga-hunk";
    constructor(path, admitted, limits) {
        super(path, "Amiga Hunk", admitted);
        this.limits = limits;
    }
    async prepareEntries(signal) {
        const { handle, initial } = await this.verifyCarrier(signal);
        const maxFile = this.limits?.maxFileBytes ?? AMIGA_HUNK_MAX_FILE_BYTES;
        if (initial.size > maxFile)
            throw artifactFixedLimitFailure({
                name: "The Amiga Hunk file allowance",
                kind: "bytes",
                limit: maxFile,
                unit: "bytes",
            }, `Amiga Hunk file is ${String(initial.size)} bytes, above the ${String(maxFile)}-byte allowance.`, "capacity");
        const image = await this.readImage(handle, initial.size, signal);
        return {
            entries: image.entries.map(entryOf),
            coverage: {
                status: image.limitations.length === 0 ? "complete" : "unknown",
                limitations: image.limitations.map((item) => item.detail),
            },
            formatMetadata: amigaHunkMetadata(image),
        };
    }
    async readImage(handle, size, signal) {
        try {
            const bytes = await readArtifactFileBytes(this.format, handle, 0, size, size, signal);
            return parseAmigaHunk(bytes, this.limits);
        }
        catch (cause) {
            if (cause instanceof ParseFailureError && cause.failure.kind === "limit")
                throw countedLimitFailure(cause.failure.limit, cause, signal);
            throw artifactParseFailure(cause, signal);
        }
    }
}
const entryOf = (entry) => ({
    path: entry.path,
    kind: "file",
    declaredSize: entry.storedBytes,
    compressedSize: null,
    executable: false,
    encrypted: false,
    byteOffset: entry.byteOffset,
    declaredIntegrity: null,
    unpacked: false,
    limitations: [],
    adapterKey: `amiga-hunk:${entry.path}`,
    formatMetadata: amigaHunkEntryMetadata(entry),
});
const countedLimitFailure = (limit, cause, signal) => {
    if (limit.name === AMIGA_HUNK_HUNK_LIMIT)
        return artifactFixedLimitFailure({
            name: "The Amiga Hunk hunk-count allowance",
            kind: "count",
            limit: limit.maximum,
            unit: "hunks",
        }, cause.message, "capacity", { cause });
    if (limit.name === AMIGA_HUNK_RELOCATION_LIMIT)
        return artifactFixedLimitFailure({
            name: "The Amiga Hunk relocation allowance",
            kind: "count",
            limit: limit.maximum,
            unit: "relocations",
        }, cause.message, "capacity", { cause });
    if (limit.name === AMIGA_HUNK_RELOCATION_RECORD_LIMIT)
        return artifactFixedLimitFailure({
            name: "The Amiga Hunk relocation-record allowance",
            kind: "count",
            limit: limit.maximum,
            unit: "records",
        }, cause.message, "capacity", { cause });
    if (limit.name === AMIGA_HUNK_SYMBOL_LIMIT)
        return artifactFixedLimitFailure({
            name: "The Amiga Hunk symbol-byte allowance",
            kind: "bytes",
            limit: limit.maximum,
            unit: "bytes",
        }, cause.message, "capacity", { cause });
    throw artifactParseFailure(cause, signal);
};
