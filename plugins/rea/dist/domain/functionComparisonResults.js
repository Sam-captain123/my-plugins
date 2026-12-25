import { digestCanonicalValue } from "./canonicalDigest.js";
import { comparisonStatusForRows } from "./comparisonStatus.js";
export const dimensionResult = (input) => {
    const context = {
        dimension: input.dimension,
        left_digest: digest(input.left),
        right_digest: digest(input.right),
        left_count: input.leftCount,
        right_count: input.rightCount,
        text_delta: input.textDelta,
        evidence_links: [...input.links],
        limitations: [...input.limitations],
    };
    const status = input.status === "unchanged" ? "unchanged" : "changed";
    return status === "changed" && input.providersDiffer
        ? { ...context, status, conclusion_kind: "contradiction" }
        : { ...context, status, conclusion_kind: "derived_relationship" };
};
export const unresolvedDimension = (input) => ({
    dimension: input.dimension,
    status: "unknown",
    left_digest: null,
    right_digest: null,
    left_count: input.leftCount,
    right_count: input.rightCount,
    text_delta: null,
    conclusion_kind: "unresolved_branch",
    evidence_links: [...input.links],
    limitations: [...input.limitations],
});
export const overallStatus = (dimensions, match) => {
    if (match === "mismatched")
        return "changed";
    if (match === "ambiguous")
        return "unknown";
    return comparisonStatusForRows(dimensions);
};
export const summarize = (dimensions) => ({
    unchanged: dimensions.filter(({ status }) => status === "unchanged").length,
    changed: dimensions.filter(({ status }) => status === "changed").length,
    unknown: dimensions.filter(({ status }) => status === "unknown").length,
});
const digest = (value) => digestCanonicalValue(value, "Function comparison");
