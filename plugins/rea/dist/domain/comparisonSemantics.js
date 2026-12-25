import { serializeCanonicalValue } from "./canonicalDigest.js";
/** Whether an inventory can support a claim that an item is absent. */
export const absenceClaimable = (coverage) => coverage.status === "complete" &&
    coverage.truncated !== true &&
    (coverage.omitted_count === undefined || coverage.omitted_count === 0);
/** Canonical JSON used for deterministic tie breaking and stable digests. */
export const canonicalJson = (value, context = "Comparison") => {
    const encoded = serializeCanonicalValue(value);
    if (encoded === undefined)
        throw new TypeError(`${context} could not canonicalize data`);
    return encoded;
};
/** Compare canonical JSON values when the left value has an encoding. */
export const sameJsonValue = (left, right) => {
    const encoded = serializeCanonicalValue(left);
    return encoded !== undefined && encoded === serializeCanonicalValue(right);
};
