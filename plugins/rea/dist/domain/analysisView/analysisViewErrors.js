import { err } from "../result.js";
import { AnalysisInputError, AnalysisResourceConstraintError, } from "../analysisErrorCore.js";
import { fixedAllowanceOptions } from "../fixedAllowanceRemediation.js";
export const INSPECT_ANALYSIS_VIEW_OPERATION = "inspect_analysis_view";
export const ANALYSIS_VIEW_PAGE_BYTES = 1024 * 1024;
export const ANALYSIS_VIEW_PAGE_ALLOWANCE = "The 1,048,576-byte analysis-view page allowance";
export const ANALYSIS_VIEW_REFUSAL_PARENT_NOTE = "Only the requested view projection was refused; the completed parent Evidence record remains available.";
const ANALYSIS_VIEW_PAGE_NARROWING = `${ANALYSIS_VIEW_REFUSAL_PARENT_NOTE} For a pageable collection, select fewer fields or a smaller selection; if the error includes details.partial_observation, use that complete parent Evidence, or read or export the parent from its local bundle or retained MCP session. Reading the parent does not increase the page allowance.`;
const withParentNote = (narrowing) => narrowing.startsWith(ANALYSIS_VIEW_REFUSAL_PARENT_NOTE)
    ? narrowing
    : `${ANALYSIS_VIEW_REFUSAL_PARENT_NOTE} ${narrowing}`;
export const ANALYSIS_VIEW_PAGE_BUDGET_RECOVERY = fixedAllowanceOptions(ANALYSIS_VIEW_PAGE_ALLOWANCE, "bytes", {
    limit: ANALYSIS_VIEW_PAGE_BYTES,
    unit: "bytes",
    narrowing: ANALYSIS_VIEW_PAGE_NARROWING,
});
export const analysisViewPageTooLarge = (parentEvidenceId, reason, { narrowing = ANALYSIS_VIEW_PAGE_NARROWING, ...selection } = {}) => err(new AnalysisResourceConstraintError(INSPECT_ANALYSIS_VIEW_OPERATION, "transport", reason, {
    parent_evidence_id: parentEvidenceId,
    limit_bytes: ANALYSIS_VIEW_PAGE_BYTES,
    ...selection,
}, fixedAllowanceOptions(ANALYSIS_VIEW_PAGE_ALLOWANCE, "bytes", {
    limit: ANALYSIS_VIEW_PAGE_BYTES,
    unit: "bytes",
    narrowing: withParentNote(narrowing),
})));
export const analysisViewInputError = (issues) => new AnalysisInputError(INSPECT_ANALYSIS_VIEW_OPERATION, undefined, issues);
const invalidViewInput = (path, message) => err(analysisViewInputError([{ path, reason: "invalid_value", message }]));
export const invalidAnalysisView = (message, ...fields) => invalidViewInput(["view", ...fields], message);
export const invalidAnalysisViewOperation = (message) => invalidViewInput(["source", "operation"], message);
export const invalidAnalysisViewSubject = (message) => invalidViewInput(["source", "subject"], message);
