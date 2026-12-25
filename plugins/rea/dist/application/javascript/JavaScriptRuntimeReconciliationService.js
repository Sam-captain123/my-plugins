import { absolutePathStyle } from "../../domain/javascript/javascriptRuntimeStaticCandidates.js";
import { resolve } from "node:path";
import { resolveEvidenceRequest, } from "../EvidenceInputResolver.js";
import { reconcileJavaScriptRuntimeRequestSchema } from "../../contracts/javascript/applicationWorkflowInputContracts.js";
import { analysisInputErrorFromIssues } from "../../domain/inputIssueProjection.js";
import { readRuntimeReconciliationInput, reconcileJavaScriptRuntime, } from "../../domain/javascript/javascriptRuntimeReconciliation.js";
import { runtimeReconciliationIdentitiesSchema } from "../../domain/javascript/javascriptRuntimeReconciliationSchemas.js";
import { err, ok } from "../../domain/result.js";
import { createJavaScriptRuntimeReconciliationEvidence } from "./JavaScriptRuntimeReconciliationEvidence.js";
import { applicationGraphSummaryProducers } from "./JavaScriptApplicationEvidenceGraph.js";
const OPERATION = "reconcile_javascript_runtime";
export const reconcileJavaScriptRuntimeEvidence = (rawInput, lookup, options = {}) => {
    const selected = resolveEvidenceRequest(OPERATION, rawInput, reconcileJavaScriptRuntimeRequestSchema, lookup, { ...options, completeProducers: applicationGraphSummaryProducers });
    if (!selected.ok)
        return selected;
    const parsed = readRuntimeReconciliationInput(normalizeRuntimeMappingRoots(selected.value.input));
    if (!parsed.ok)
        return parsed;
    const identities = runtimeReconciliationIdentitiesSchema.safeParse({
        static_layers: parsed.value.layers.map(({ role, evidence }) => ({
            role,
            analysis: evidence,
        })),
        runtime_observations: parsed.value.captures.map(({ evidence }) => evidence),
    });
    if (!identities.success)
        return err(analysisInputErrorFromIssues(OPERATION, identities.error.issues, rawInput));
    const result = reconcileJavaScriptRuntime(parsed.value);
    return ok({
        evidence: createJavaScriptRuntimeReconciliationEvidence(parsed.value.input, result),
        sources: [
            ...parsed.value.layers.map(({ evidence }) => evidence),
            ...parsed.value.captures.map(({ evidence }) => evidence),
        ],
    });
};
const normalizeRuntimeMappingRoots = (input) => ({
    ...input,
    static_layers: input.static_layers.map((layer) => ({
        ...layer,
        runtime_mappings: layer.runtime_mappings.map((mapping) => mapping.kind === "file-root"
            ? {
                ...mapping,
                root: absolutePathStyle(mapping.root) !== null
                    ? mapping.root
                    : resolve(mapping.root),
            }
            : mapping),
    })),
});
