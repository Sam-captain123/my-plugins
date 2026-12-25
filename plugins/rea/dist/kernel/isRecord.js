export function isRecord(value) {
    return typeof value === "object" && value !== null && !Array.isArray(value);
}
export const asRecord = (value) => isRecord(value) ? value : undefined;
/** Copy only the record's own enumerable string-keyed properties. */
export const copyOwnRecord = (value) => isRecord(value) ? Object.fromEntries(Object.entries(value)) : undefined;
/** Read an own record field without consulting its prototype. */
export const ownField = (record, key) => (Object.hasOwn(record, key) ? record[key] : undefined);
