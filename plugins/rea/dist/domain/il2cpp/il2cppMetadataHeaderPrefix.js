import { BinaryReader, bufferView } from "../binaryContainer.js";
import { IL2CPP_METADATA_MAGIC } from "./il2cppMetadata.js";
export const IL2CPP_METADATA_PREFIX_BYTES = 8;
const unavailableVersion = { rawVersion: null, version: null };
/** Parse the shared magic/version prefix once, retaining incomplete identity explicitly. */
export const observeIl2cppMetadataHeaderPrefix = (bytes) => {
    if (bytes.byteLength < 4)
        return { kind: "unavailable-magic", magic: null, ...unavailableVersion };
    const reader = new BinaryReader(bufferView(bytes), true, "il2cpp-metadata");
    const magic = reader.u32(0);
    if (magic !== IL2CPP_METADATA_MAGIC)
        return { kind: "other-magic", magic, ...unavailableVersion };
    const rawVersion = bytes.byteLength < IL2CPP_METADATA_PREFIX_BYTES ? null : reader.u32(4);
    return {
        kind: "il2cpp",
        magic,
        rawVersion,
        version: rawVersion === null ? null : rawVersion | 0,
    };
};
