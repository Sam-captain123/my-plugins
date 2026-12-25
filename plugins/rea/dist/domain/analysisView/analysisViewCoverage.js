import { viewParentIdentity } from "./viewParentIdentity.js";
import { uniqueSorted } from "../canonicalOrdering.js";
import { z } from "zod";
export const analysisViewCoverageSchema = z.strictObject({
    status: z.enum(["complete-within-view", "page", "empty"]),
    examined: z.int().nonnegative(),
    total: z.int().nonnegative(),
    next_offset: z.int().nonnegative().nullable(),
    exhausted: z.boolean(),
});
const unavailableViewCoverageSchema = z.strictObject({
    status: z.literal("unavailable"),
    examined: z.literal(0),
    total: z.null(),
    next_offset: z.null(),
    exhausted: z.literal(false),
});
export const nullableCollectionViewCoverageSchema = z.discriminatedUnion("status", [analysisViewCoverageSchema, unavailableViewCoverageSchema]);
export const unavailableViewCoverage = () => ({
    status: "unavailable",
    examined: 0,
    total: null,
    next_offset: null,
    exhausted: false,
});
export const completeWithinViewCoverage = (returned) => ({
    status: "complete-within-view",
    examined: returned,
    total: returned,
    next_offset: null,
    exhausted: true,
});
export const pageViewCoverage = (offset, examined, total) => {
    const exhausted = offset >= total || offset + examined >= total;
    return {
        status: examined === 0 ? "empty" : "page",
        examined,
        total,
        next_offset: exhausted ? null : offset + examined,
        exhausted,
    };
};
export const selectedViewPage = (offset, { rows, total }) => ({
    items: rows,
    coverage: pageViewCoverage(offset, rows.length, total),
});
export const byteBoundedItemsPage = (context, page) => {
    const { items, coverage } = selectedViewPage(context.view.offset, page);
    return { ...context, items, byte_limited: page.byte_limited, coverage };
};
export const ANALYSIS_VIEW_MESSAGE_BYTE_LIMIT = 256 * 1024;
const messageWireBytes = (value) => (value.length * 18 + 6) * 3;
export const boundedViewMessages = (values, parentEvidenceId, field, required = []) => {
    const priority = uniqueSorted(required);
    const unique = uniqueSorted([...priority, ...values]);
    const notice = (omitted) => `${String(omitted)} additional ${field} omitted from this view; consult source parent Evidence ${parentEvidenceId} for the complete list (the caller-supplied record, or its retaining session).`;
    const totalBytes = unique.reduce((total, value) => total + messageWireBytes(value), 0);
    if (totalBytes <= ANALYSIS_VIEW_MESSAGE_BYTE_LIMIT)
        return unique;
    let remaining = ANALYSIS_VIEW_MESSAGE_BYTE_LIMIT - messageWireBytes(notice(unique.length));
    const retained = new Set();
    for (const value of [...priority, ...unique]) {
        if (retained.has(value))
            continue;
        const bytes = messageWireBytes(value);
        if (bytes > remaining)
            continue;
        retained.add(value);
        remaining -= bytes;
    }
    const omitted = unique.length - retained.size;
    return omitted === 0
        ? unique
        : [...uniqueSorted([...retained]), notice(omitted)];
};
export const boundedViewLimitations = (parent, reportLimitations, required) => boundedViewMessages(reportLimitations === undefined
    ? parent.limitations
    : [...parent.limitations, ...reportLimitations], parent.evidenceId, "limitations", required);
export const artifactReportContext = (parent, operation, report) => ({
    ...viewParentIdentity(parent, operation),
    artifact: { path: report.artifact.path, sha256: report.artifact.sha256 },
    limitations: boundedViewLimitations(parent, report.limitations),
});
