import { decodeStrictUtf8 } from "./strictUtf8.js";
import { errorMessage } from "../kernel/errorMessage.js";
const failedParse = (cause) => ({ ok: false, error: errorMessage(cause), cause });
/** Decode complete UTF-8 JSON without replacing malformed bytes or stripping a BOM. */
export const safeParseUtf8Json = (bytes) => {
    let text;
    try {
        text = decodeStrictUtf8(bytes, "preserve");
    }
    catch (cause) {
        return failedParse(cause);
    }
    return safeParseJson(text);
};
/** Parse JSON text, returning the failure reason instead of throwing. */
export const safeParseJson = (value, reviver) => {
    try {
        return { ok: true, value: JSON.parse(value, reviver) };
    }
    catch (cause) {
        return failedParse(cause);
    }
};
