import { BinaryReader, bufferView, readUint32At } from "./binaryContainer.js";
/** Whether bytes start with the standalone Godot PCK header magic, GDPC. */
export const hasGodotPckHeader = (bytes) => bytes.length >= 4 && readUint32At(bytes, 0, false) === 0x47445043;
const pckReader = (bytes) => new BinaryReader(bufferView(bytes), true, "godot-pck");
/** Decode declared fields after the caller admits a complete 20-byte header. */
export const readGodotPckHeaderFacts = (bytes) => {
    const reader = pckReader(bytes);
    return {
        formatVersion: reader.u32(4),
        engineMajor: reader.u32(8),
        engineMinor: reader.u32(12),
        enginePatch: reader.u32(16),
    };
};
/** End of a supported pack header, including its 16 reserved words. */
export const godotPckHeaderEnd = (start, version) => start + (version === 1 ? 84 : version === 2 ? 96 : 104);
/** Directory bytes and nonempty member data may begin at this boundary. */
export const godotPckDataStartsAfterHeader = (packStart, formatVersion, offset) => offset >= godotPckHeaderEnd(packStart, formatVersion);
/** Decode an admitted complete 12-byte trailer and its host-sized source extent. */
export const readGodotPckTrailerFacts = (trailer, fileSize) => {
    if (!hasGodotPckHeader(trailer.subarray(8, 12)))
        return { state: "absent" };
    const packBytes = pckReader(trailer).word(0, 64);
    const end = fileSize - 12;
    return {
        state: "declared",
        packBytes,
        start: packBytes > BigInt(end) ? null : end - Number(packBytes),
        end,
    };
};
