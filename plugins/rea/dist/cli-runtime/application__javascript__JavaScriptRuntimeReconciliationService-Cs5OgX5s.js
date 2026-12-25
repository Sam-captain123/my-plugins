import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { resolve } from "node:path";
import { analysisInputErrorFromIssues, init_inputIssueProjection } from "./cliOutput-BEhRRYpR.js";
import { err, init_result, ok } from "./cliBuiltinArguments-0yBMiUKC.js";
import { init_targetIdentity, unknownTarget } from "./targetIdentity-c6pV2Yxi.js";
import { createEvidence, init_evidence } from "./evidence-DV6bNxTV.js";
import { JAVASCRIPT_RUNTIME_RECONCILIATION_PROVIDER, init_investigationProviders } from "./investigationProviders-DAFzRdfl.js";
import { init_EvidenceInputResolver, resolveEvidenceRequest } from "./EvidenceInputResolver-C9c3Yt3b.js";
import { inferredWorkflowObservation, init_InferredWorkflowObservation } from "./InferredWorkflowObservation-DgQsYyWP.js";
import { init_javascriptRuntimeReconciliationSchemas, runtimeReconciliationIdentitiesSchema } from "./javascriptRuntimeReconciliationSchemas-DL3LQALl.js";
import { init_applicationWorkflowInputContracts, reconcileJavaScriptRuntimeRequestSchema } from "./javascriptRuntimeReconciliationExample-Cu97ntEY.js";
import { absolutePathStyle, init_javascriptRuntimeReconciliation, init_javascriptRuntimeStaticCandidates, readRuntimeReconciliationInput, reconcileJavaScriptRuntime } from "./javascriptRuntimeReconciliation-Jdch-2fe.js";
import { applicationGraphSummaryProducers, init_JavaScriptApplicationEvidenceGraph } from "./JavaScriptApplicationEvidenceGraph-BopUVQ2u.js";

// dist/application/javascript/JavaScriptRuntimeReconciliationEvidence.js
var createJavaScriptRuntimeReconciliationEvidence, parameters;
function init_JavaScriptRuntimeReconciliationEvidence() {
	return (init_JavaScriptRuntimeReconciliationEvidence = __esmMin((() => {
		init_InferredWorkflowObservation();
		init_targetIdentity();
		init_evidence();
		init_investigationProviders();
		createJavaScriptRuntimeReconciliationEvidence = (input, result) => createEvidence(unknownTarget("derived-from-linked-evidence"), JAVASCRIPT_RUNTIME_RECONCILIATION_PROVIDER, {
			predicateType: "rea.javascript-runtime-reconciliation",
			operation: "reconcile_javascript_runtime",
			parameters: parameters(input),
			...inferredWorkflowObservation(result),
			rawResult: null,
			environment: null
		}, { immutable: true });
		parameters = (input) => ({
			static_layers: input.static_layers.map((layer) => ({
				role: layer.role,
				evidence_id: layer.analysis.evidence_id,
				runtime_mappings: layer.runtime_mappings
			})),
			runtime_evidence_ids: input.runtime_observations.map(({ evidence_id: id }) => id)
		});
	})))();
}

// dist/application/javascript/JavaScriptRuntimeReconciliationService.js
var OPERATION, reconcileJavaScriptRuntimeEvidence, normalizeRuntimeMappingRoots;
function init_JavaScriptRuntimeReconciliationService() {
	return (init_JavaScriptRuntimeReconciliationService = __esmMin((() => {
		init_javascriptRuntimeStaticCandidates();
		init_EvidenceInputResolver();
		init_applicationWorkflowInputContracts();
		init_inputIssueProjection();
		init_javascriptRuntimeReconciliation();
		init_javascriptRuntimeReconciliationSchemas();
		init_result();
		init_JavaScriptRuntimeReconciliationEvidence();
		init_JavaScriptApplicationEvidenceGraph();
		OPERATION = "reconcile_javascript_runtime";
		reconcileJavaScriptRuntimeEvidence = (rawInput, lookup, options = {}) => {
			const selected = resolveEvidenceRequest(OPERATION, rawInput, reconcileJavaScriptRuntimeRequestSchema, lookup, {
				...options,
				completeProducers: applicationGraphSummaryProducers
			});
			if (!selected.ok) return selected;
			const parsed = readRuntimeReconciliationInput(normalizeRuntimeMappingRoots(selected.value.input));
			if (!parsed.ok) return parsed;
			const identities = runtimeReconciliationIdentitiesSchema.safeParse({
				static_layers: parsed.value.layers.map(({ role, evidence }) => ({
					role,
					analysis: evidence
				})),
				runtime_observations: parsed.value.captures.map(({ evidence }) => evidence)
			});
			if (!identities.success) return err(analysisInputErrorFromIssues(OPERATION, identities.error.issues, rawInput));
			const result = reconcileJavaScriptRuntime(parsed.value);
			return ok({
				evidence: createJavaScriptRuntimeReconciliationEvidence(parsed.value.input, result),
				sources: [...parsed.value.layers.map(({ evidence }) => evidence), ...parsed.value.captures.map(({ evidence }) => evidence)]
			});
		};
		normalizeRuntimeMappingRoots = (input) => ({
			...input,
			static_layers: input.static_layers.map((layer) => ({
				...layer,
				runtime_mappings: layer.runtime_mappings.map((mapping) => mapping.kind === "file-root" ? {
					...mapping,
					root: absolutePathStyle(mapping.root) !== null ? mapping.root : resolve(mapping.root)
				} : mapping)
			}))
		});
	})))();
}

init_JavaScriptRuntimeReconciliationService();
export { reconcileJavaScriptRuntimeEvidence };