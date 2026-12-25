import { createAnalysisProfile, } from "../domain/analysisProfile.js";
import { REA_WORKFLOW_PROVIDER } from "../domain/investigationProviders.js";
const workflowRevisions = new Map([
    ["binary_overview", 5],
    ["batch_decompile", 4],
    ["trace_feature", 9],
    ["get_call_graph", 3],
    ["trace_native_values", 3],
    ["trace_call_path", 2],
    ["inspect_native_dispatch_metadata", 3],
]);
export const workflowAnalysisProfile = (upstream, operation) => createAnalysisProfile(REA_WORKFLOW_PROVIDER, workflowAnalysisProfileParameters(upstream, operation));
export const workflowAnalysisProfileParameters = (upstream, operation) => ({
    upstream_analysis_profile: upstream,
    source_limitations: "provider-operation-caveats-v1",
    ...(operation === "trace_native_values"
        ? {
            value_flow_limitations: "provider-attributed-v1",
            value_flow_absence: "recorded-versus-unavailable-v1",
        }
        : {}),
    workflow_revision: workflowRevisions.get(operation) ?? 1,
});
