import { inferredWorkflowObservation } from "../InferredWorkflowObservation.js";
import { unknownTarget } from "../../domain/targetIdentity.js";
import { createEvidence, } from "../../domain/evidence.js";
import { JAVASCRIPT_RUNTIME_RECONCILIATION_PROVIDER } from "../../domain/investigationProviders.js";
export const createJavaScriptRuntimeReconciliationEvidence = (input, result) => createEvidence(unknownTarget("derived-from-linked-evidence"), JAVASCRIPT_RUNTIME_RECONCILIATION_PROVIDER, {
    predicateType: "rea.javascript-runtime-reconciliation",
    operation: "reconcile_javascript_runtime",
    parameters: parameters(input),
    ...inferredWorkflowObservation(result),
    rawResult: null,
    environment: null,
}, { immutable: true });
const parameters = (input) => ({
    static_layers: input.static_layers.map((layer) => ({
        role: layer.role,
        evidence_id: layer.analysis.evidence_id,
        runtime_mappings: layer.runtime_mappings,
    })),
    runtime_evidence_ids: input.runtime_observations.map(({ evidence_id: id }) => id),
});
