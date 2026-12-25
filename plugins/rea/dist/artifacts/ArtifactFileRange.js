import { readByteSourceSlice } from "../domain/byteSource.js";
import { readFileHandleRange } from "../filesystem/readFileHandleRange.js";
import { ArtifactReaderFailure, assertArtifactReadActive, malformedArtifact, truncatedArtifact, } from "../resources/index.js";
import { invariantViolation } from "../domain/internalInvariant.js";
import { isSafeByteRange } from "../kernel/isSafeByteRange.js";
export const assertArtifactFileRange = (format, position, length, end) => {
    if (!Number.isSafeInteger(end) || end < 0)
        throw invariantViolation(`Artifact source end is not a byte count: ${String(end)}`);
    if (!isSafeByteRange(position, length))
        throw malformedArtifact(format, `Artifact read range is not a byte range: ${String(position)}+${String(length)}`);
    if (length > end - position)
        throw truncatedArtifact(format, "Artifact read exceeds its source range", {
            offset: position,
            availableBytes: Math.max(0, end - position),
            requiredBytes: length,
        });
};
export const readArtifactFileBytes = async (format, handle, position, length, end, signal) => {
    assertArtifactFileRange(format, position, length, end);
    const buffer = Buffer.alloc(length);
    let consumed = 0;
    while (consumed < length) {
        assertArtifactReadActive(signal);
        const { bytesRead } = await handle.read(buffer, consumed, length - consumed, position + consumed);
        assertArtifactReadActive(signal);
        if (bytesRead === 0)
            throw new ArtifactReaderFailure("integrity", "Artifact source ended before its admitted extent", { integrityCheck: "read-coverage" });
        consumed += bytesRead;
    }
    return buffer;
};
export const createExactArtifactRead = (format, handle, end, signal) => (offset, length) => readArtifactFileBytes(format, handle, offset, length, end, signal);
export const createBoundedArtifactRead = (format, handle, end, signal) => (offset, length) => offset >= end
    ? Promise.resolve(Buffer.alloc(0))
    : readArtifactFileBytes(format, handle, offset, Math.min(length, end - offset), end, signal);
export const artifactFileByteSource = (handle, size, signal, prefix) => ({
    size,
    ...(prefix === undefined
        ? {}
        : {
            prefix: Buffer.from(prefix.buffer, prefix.byteOffset, prefix.byteLength),
        }),
    readRange: (offset, length) => readFileHandleRange(handle, offset, length, () => assertArtifactReadActive(signal)),
});
export const readExactArtifactSource = async (format, source, offset, length, end, signal) => {
    assertArtifactReadActive(signal);
    assertArtifactFileRange(format, offset, length, Math.min(end, source.size));
    const bytes = await readByteSourceSlice(source, offset, length);
    assertArtifactReadActive(signal);
    if (bytes.length !== length)
        throw new ArtifactReaderFailure("integrity", "Artifact source ended before its admitted extent", { integrityCheck: "read-coverage" });
    return bytes;
};
