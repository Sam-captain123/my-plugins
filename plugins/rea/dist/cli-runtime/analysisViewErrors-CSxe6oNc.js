import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { AnalysisInputError, AnalysisResourceConstraintError, fixedAllowanceOptions, init_analysisErrorCore, init_fixedAllowanceRemediation } from "./cliOutput-BEhRRYpR.js";
import { err, init_result } from "./cliBuiltinArguments-0yBMiUKC.js";

// dist/domain/analysisView/analysisViewErrors.js
var INSPECT_ANALYSIS_VIEW_OPERATION, ANALYSIS_VIEW_PAGE_BYTES, ANALYSIS_VIEW_PAGE_ALLOWANCE, ANALYSIS_VIEW_REFUSAL_PARENT_NOTE, ANALYSIS_VIEW_PAGE_NARROWING, withParentNote, ANALYSIS_VIEW_PAGE_BUDGET_RECOVERY, analysisViewPageTooLarge, analysisViewInputError, invalidViewInput, invalidAnalysisView, invalidAnalysisViewOperation, invalidAnalysisViewSubject;
function init_analysisViewErrors() {
	return (init_analysisViewErrors = __esmMin((() => {
		init_result();
		init_analysisErrorCore();
		init_fixedAllowanceRemediation();
		INSPECT_ANALYSIS_VIEW_OPERATION = "inspect_analysis_view";
		ANALYSIS_VIEW_PAGE_BYTES = 1024 * 1024;
		ANALYSIS_VIEW_PAGE_ALLOWANCE = "The 1,048,576-byte analysis-view page allowance";
		ANALYSIS_VIEW_REFUSAL_PARENT_NOTE = "Only the requested view projection was refused; the completed parent Evidence record remains available.";
		ANALYSIS_VIEW_PAGE_NARROWING = `${ANALYSIS_VIEW_REFUSAL_PARENT_NOTE} For a pageable collection, select fewer fields or a smaller selection; if the error includes details.partial_observation, use that complete parent Evidence, or read or export the parent from its local bundle or retained MCP session. Reading the parent does not increase the page allowance.`;
		withParentNote = (narrowing) => narrowing.startsWith("Only the requested view projection was refused; the completed parent Evidence record remains available.") ? narrowing : `${ANALYSIS_VIEW_REFUSAL_PARENT_NOTE} ${narrowing}`;
		ANALYSIS_VIEW_PAGE_BUDGET_RECOVERY = fixedAllowanceOptions(ANALYSIS_VIEW_PAGE_ALLOWANCE, "bytes", {
			limit: ANALYSIS_VIEW_PAGE_BYTES,
			unit: "bytes",
			narrowing: ANALYSIS_VIEW_PAGE_NARROWING
		});
		analysisViewPageTooLarge = (parentEvidenceId, reason, { narrowing = ANALYSIS_VIEW_PAGE_NARROWING, ...selection } = {}) => err(new AnalysisResourceConstraintError(INSPECT_ANALYSIS_VIEW_OPERATION, "transport", reason, {
			parent_evidence_id: parentEvidenceId,
			limit_bytes: ANALYSIS_VIEW_PAGE_BYTES,
			...selection
		}, fixedAllowanceOptions(ANALYSIS_VIEW_PAGE_ALLOWANCE, "bytes", {
			limit: ANALYSIS_VIEW_PAGE_BYTES,
			unit: "bytes",
			narrowing: withParentNote(narrowing)
		})));
		analysisViewInputError = (issues) => new AnalysisInputError(INSPECT_ANALYSIS_VIEW_OPERATION, undefined, issues);
		invalidViewInput = (path, message) => err(analysisViewInputError([{
			path,
			reason: "invalid_value",
			message
		}]));
		invalidAnalysisView = (message, ...fields) => invalidViewInput(["view", ...fields], message);
		invalidAnalysisViewOperation = (message) => invalidViewInput(["source", "operation"], message);
		invalidAnalysisViewSubject = (message) => invalidViewInput(["source", "subject"], message);
	})))();
}

export { ANALYSIS_VIEW_PAGE_ALLOWANCE, ANALYSIS_VIEW_PAGE_BUDGET_RECOVERY, ANALYSIS_VIEW_PAGE_BYTES, ANALYSIS_VIEW_REFUSAL_PARENT_NOTE, INSPECT_ANALYSIS_VIEW_OPERATION, analysisViewInputError, analysisViewPageTooLarge, init_analysisViewErrors, invalidAnalysisView, invalidAnalysisViewOperation, invalidAnalysisViewSubject };