import { inferredWorkflowObservation } from "../InferredWorkflowObservation.js";
import { unknownTarget } from "../../domain/targetIdentity.js";
import { createEvidence, } from "../../domain/evidence.js";
import { JAVASCRIPT_APPLICATION_WORKFLOW_PROVIDER } from "../../domain/investigationProviders.js";
const workflowEvidence = (predicateType, operation, parameters, result, subject) => createEvidence(subject ?? unknownTarget("derived-from-linked-evidence"), JAVASCRIPT_APPLICATION_WORKFLOW_PROVIDER, {
    predicateType,
    operation,
    parameters,
    ...inferredWorkflowObservation(result),
    rawResult: null,
    environment: null,
});
export const createApplicationFeatureTraceEvidence = (subject, parameters, result) => workflowEvidence("rea.application-feature-trace", "trace_application_feature", parameters, result, subject);
export const createJavaScriptSemanticTraceEvidence = (subject, parameters, result) => workflowEvidence("rea.javascript-semantic-trace", "trace_javascript_semantics", parameters, result, subject);
export const createApplicationVersionComparisonEvidence = (parameters, result) => workflowEvidence("rea.application-version-comparison", "compare_application_versions", parameters, result);
export const createSourceToBundleComparisonEvidence = (parameters, result) => workflowEvidence("rea.source-to-bundle-comparison", "compare_source_to_bundle", parameters, result);
export const createJavaScriptExportShapeComparisonEvidence = (parameters, result) => workflowEvidence("rea.javascript-export-shape-comparison", "compare_javascript_export_shapes", parameters, result);
