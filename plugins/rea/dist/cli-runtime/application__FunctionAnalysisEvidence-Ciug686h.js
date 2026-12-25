import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { init_nativeProcedureInput, nativeProcedureInputSchema } from "./toolOutputSchemaGroups-CgsVBB8R.js";
import { init_functionDossier, parseFunctionDossier } from "./artifactExtractionSummarySchemas-CE4JzwkE.js";
import { completeProviderEvidence, init_ProviderOperationExecution } from "./ProviderOperationExecution-Cwi8DbWR.js";
import { init_AnalysisInput, parseAnalysisInput } from "./AnalysisInput-BxKJ972F.js";
import { carrySessionExecutionProvenance, completedOperationEvidence, init_SessionEvidenceReuse, init_recordEvidenceSources, recordEvidenceSources, withEvidenceSources } from "./recordEvidenceSources-DlahDLy4.js";
import { EvidenceLedger, init_EvidenceLedger } from "./EvidenceLedger-CoqD-i2X.js";

// dist/application/FunctionAnalysisEvidence.js
var executeFunctionAnalysisEvidence;
function init_FunctionAnalysisEvidence() {
	return (init_FunctionAnalysisEvidence = __esmMin((() => {
		init_SessionEvidenceReuse();
		init_AnalysisInput();
		init_nativeProcedureInput();
		init_functionDossier();
		init_ProviderOperationExecution();
		init_EvidenceLedger();
		init_recordEvidenceSources();
		executeFunctionAnalysisEvidence = async (analysis, parameters, target, options, materialization = {}) => {
			const input = parseAnalysisInput("analyze_function", parameters, nativeProcedureInputSchema, options?.signal);
			if (!input.ok) return input;
			const arguments_ = input.value;
			const execution = await analysis.execute("analyze_function", arguments_, options);
			if (!execution.ok) return execution;
			const sourceLedger = new EvidenceLedger();
			const recorded = recordEvidenceSources((source) => sourceLedger.record(source), execution.value.sourceEvidence ?? []);
			const sources = sourceLedger.recordsForAnalysis();
			if (!recorded.ok) return withEvidenceSources(recorded, sources);
			const observation = {
				...execution.value,
				sourceEvidence: sources,
				...execution.value.subject === undefined && target !== undefined ? { subject: target } : {}
			};
			const dossier = parseFunctionDossier(execution.value.result);
			const materialized = completedOperationEvidence("analyze_function", arguments_, carrySessionExecutionProvenance(execution.value, dossier.ok ? {
				...observation,
				result: dossier.value
			} : observation), {
				target: target ?? null,
				...materialization
			});
			if (!materialized.ok) return withEvidenceSources(materialized, sources);
			const evidence = materialized.value;
			if (!dossier.ok) {
				dossier.error.retainPartialObservation(evidence);
				return withEvidenceSources(dossier, sources);
			}
			return withEvidenceSources(completeProviderEvidence(evidence, options?.signal), sources);
		};
	})))();
}

init_FunctionAnalysisEvidence();
export { executeFunctionAnalysisEvidence };