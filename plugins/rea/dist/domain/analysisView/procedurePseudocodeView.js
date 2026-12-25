import { viewParentIdentity } from "./viewParentIdentity.js";
import { z } from "zod";
import { analysisInputErrorFromIssues } from "../inputIssueProjection.js";
import { err, ok } from "../result.js";
import { parseAnalysisViewResult, } from "./analysisViewParent.js";
import { ownedView, } from "./analysisViewShape.js";
import { invalidAnalysisViewSubject, invalidAnalysisView, } from "./analysisViewErrors.js";
import { completeWithinViewCoverage } from "./analysisViewCoverage.js";
import { completeSummaryView } from "./analysisViewBase.js";
import { byteBoundedTextItemView } from "./analysisViewText.js";
import { procedurePseudocodeSelectionSchema } from "./procedurePseudocodeSchemas.js";
const unavailable = {
    available: false,
    reason: "Provider returned null",
};
export const projectProcedurePseudocodeView = (parent, request) => {
    const view = ownedView(request, "summary", "native");
    if (view === undefined ||
        (view.kind === "native" && view.facet !== "pseudocode"))
        return invalidAnalysisView("procedure_pseudo_code Evidence supports summary or native pseudocode views.");
    if (parent.artifact == null)
        return invalidAnalysisViewSubject("Pseudocode Evidence requires an artifact-bound subject.");
    const parsed = parseAnalysisViewResult(z.string().nullable(), parent);
    if (!parsed.ok)
        return parsed;
    const selection = procedurePseudocodeSelectionSchema.safeParse(parent.parameters);
    if (!selection.success)
        return err(analysisInputErrorFromIssues("inspect_analysis_view", selection.error.issues.map((issue) => ({
            ...issue,
            path: ["source", "parameters", ...issue.path],
        })), { source: { parameters: parent.parameters } }, { cause: selection.error }));
    const text = parsed.value;
    const common = {
        ...viewParentIdentity(parent, "procedure_pseudo_code"),
        artifact: parent.artifact,
        limitations: [...parent.limitations],
        unknowns: text === null
            ? [
                "Provider returned null; this does not establish absence of a function.",
            ]
            : [],
    };
    if (view.kind === "summary")
        return completeSummaryView(common, view, {
            selection: selection.data,
            pseudocode: text === null
                ? unavailable
                : {
                    available: true,
                    code_units: text.length,
                    unit: "utf16-code-units",
                },
        });
    const base = {
        kind: "native",
        view,
        ...common,
        procedure_address: null,
    };
    if (text === null)
        return ok({
            ...base,
            item: unavailable,
            coverage: completeWithinViewCoverage(1),
        });
    return byteBoundedTextItemView(text, base);
};
