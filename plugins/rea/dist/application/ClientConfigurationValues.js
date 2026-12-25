import { isDeepStrictEqual } from "node:util";
import { z } from "zod";
import { compareUnicodeCodePoints } from "../domain/unicodeCodePointOrder.js";
export const clientConfigurationRecordSchema = z
    .custom((value) => {
    if (typeof value !== "object" || value === null)
        return false;
    const prototype = Object.getPrototypeOf(value);
    return prototype === null || prototype === Object.prototype;
})
    .transform((value) => Object.fromEntries(Object.entries(value)));
export const clientConfigurationValuesEqual = (left, right) => isDeepStrictEqual(normalizeConfigurationValue(left), normalizeConfigurationValue(right));
const normalizeConfigurationValue = (value) => {
    if (Array.isArray(value))
        return value.map(normalizeConfigurationValue);
    if (typeof value !== "object" || value === null || value instanceof Date)
        return value;
    return Object.fromEntries(Object.entries(value)
        .sort(([left], [right]) => compareUnicodeCodePoints(left, right))
        .map(([key, nested]) => [key, normalizeConfigurationValue(nested)]));
};
export const isEmptyClientConfigurationText = (text) => text.replace(/^\uFEFF/, "").trim() === "";
