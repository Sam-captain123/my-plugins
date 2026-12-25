import { jsonStringByteLength } from "./jsonStringByteLength.js";
const rememberedByteLengths = new WeakMap();
/**
 * Record the exact UTF-8 JSON size of a deeply frozen root whose bytes its
 * owner already streamed, such as through its digest, so measuring that root
 * again needs no walk. Only the root is looked up, never its members.
 */
export const rememberJsonValueByteLength = (frozenRoot, bytes) => {
    rememberedByteLengths.set(frozenRoot, bytes);
};
const measureJsonValueBytes = (value, budget) => {
    if (typeof value === "string")
        return jsonStringByteLength(value, budget);
    if (Array.isArray(value)) {
        let bytes = 2 + Math.max(0, value.length - 1);
        for (let index = 0; index < value.length && bytes <= budget; index++) {
            bytes += measureJsonValueBytes(value[index], budget - bytes);
        }
        return bytes;
    }
    if (value !== null && typeof value === "object") {
        const keys = Object.keys(value);
        let bytes = 2 + Math.max(0, keys.length - 1);
        for (const key of keys) {
            if (bytes > budget)
                break;
            bytes += jsonStringByteLength(key, budget - bytes) + 1;
            if (bytes <= budget)
                bytes += measureJsonValueBytes(value[key], budget - bytes);
        }
        return bytes;
    }
    return typeof value === "number" && !Number.isFinite(value)
        ? 4
        : String(value).length;
};
/**
 * UTF-8 JSON size of producer-owned JSON, without allocating its serialization.
 * Above budget, the result only establishes that the value exceeds that budget;
 * a remembered root returns its exact size.
 */
export const jsonValueByteLength = (value, budget = Number.POSITIVE_INFINITY) => (typeof value === "object" && value !== null
    ? rememberedByteLengths.get(value)
    : undefined) ?? measureJsonValueBytes(value, budget);
