import { evidenceSubjectTarget } from "../evidence.js";
import { invalidAnalysisViewSubject } from "./analysisViewErrors.js";
import { z } from "zod";
import { ok } from "../result.js";
import { digestSchema, prefixedDigestSchema } from "../digests.js";
import { analysisViewCoverageSchema, boundedViewLimitations, completeWithinViewCoverage, selectedViewPage, } from "./analysisViewCoverage.js";
import { summaryViewSchema } from "./analysisViewShape.js";
import { viewParentIdentity } from "./viewParentIdentity.js";
export const artifactSchema = z.strictObject({
    path: z
        .string()
        .describe("Selected artifact path, or the canonical resource root when resource-only Evidence has no executable subject."),
    sha256: digestSchema.nullable(),
});
export const viewResultBaseFields = {
    parent_evidence_id: prefixedDigestSchema("ev"),
    parent_digest: digestSchema,
    view_digest: digestSchema,
    artifact: artifactSchema,
    coverage: analysisViewCoverageSchema,
    limitations: z.array(z.string()),
    unknowns: z.array(z.string()),
};
export const summaryViewResultBase = {
    kind: z.literal("summary"),
    view: summaryViewSchema,
    ...viewResultBaseFields,
};
export const producerSummarySchema = (operation, summary) => z.strictObject({
    ...summaryViewResultBase,
    parent_operation: z.literal(operation),
    summary,
});
export const viewPageVariants = (kind, ...pages) => z.object({ kind }).passthrough().pipe(z.union(pages));
export const subjectContext = (parent, operation, missingSubject) => {
    const subject = evidenceSubjectTarget(parent.subject);
    if (subject === undefined)
        return invalidAnalysisViewSubject(missingSubject);
    return ok({
        ...viewParentIdentity(parent, operation),
        artifact: { path: subject.path, sha256: subject.sha256 },
        limitations: boundedViewLimitations(parent),
    });
};
export const completeSummaryView = (context, view, summary, examined = 1) => ok({
    ...context,
    kind: "summary",
    view,
    summary,
    coverage: completeWithinViewCoverage(examined),
});
export const selectedReportView = (context, view, details, page) => {
    const kind = view.kind;
    return ok({
        ...context,
        kind,
        view,
        ...details,
        ...selectedViewPage(view.offset, page),
    });
};
export const artifactSummaryViewFields = (view, context, examined = 1) => ({
    kind: "summary",
    view,
    artifact: { path: context.artifact.path, sha256: context.artifact.sha256 },
    summary: context,
    coverage: completeWithinViewCoverage(examined),
});
export const artifactSummaryView = (parent, view, options) => {
    const { artifact, ...fields } = artifactSummaryViewFields(view, options.summary, options.examined);
    return ok({
        ...viewParentIdentity(parent, options.operation),
        artifact,
        limitations: boundedViewLimitations(parent, options.reportLimitations, options.requiredLimitations),
        unknowns: [],
        ...fields,
    });
};
