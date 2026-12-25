import { decodeUtf8PreservingBomOrNull } from "../strictUtf8.js";
export const decodeMachoName = (bytes) => decodeUtf8PreservingBomOrNull(bytes) ?? {
    bytes_base64: bytes.toString("base64"),
};
export const decodeMachoFixedName = (bytes) => {
    const nul = bytes.indexOf(0);
    return bytes.subarray(0, nul < 0 ? bytes.length : nul).toString("latin1");
};
