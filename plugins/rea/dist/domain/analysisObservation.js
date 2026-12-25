import { unknownTarget } from "./targetIdentity.js";
import { createEvidence, evidenceEnvelopeForAdmission, } from "./evidence.js";
const analysisExecutionEvidenceInput = (operation, input, execution, confidence) => ({
    operation,
    parameters: input,
    result: execution.result,
    rawResult: execution.rawResult,
    limitations: execution.limitations,
    ...(execution.analysisProfile === undefined
        ? {}
        : { analysisProfile: execution.analysisProfile }),
    ...(execution.relationshipCoverage === undefined
        ? {}
        : { relationshipCoverage: execution.relationshipCoverage }),
    ...(execution.authority === undefined
        ? {}
        : { authority: execution.authority }),
    locations: execution.locations,
    confidence,
});
export const analysisExecutionEnvelopeForAdmission = (operation, input, execution, callerTarget) => evidenceEnvelopeForAdmission(execution.subject ?? unknownTarget("not-observed"), execution.provider, analysisExecutionEvidenceInput(operation, input, execution, "observed"), callerTarget);
export const createAnalysisExecutionEvidence = (operation, input, execution, confidence, options) => createEvidence(execution.subject ?? unknownTarget("not-observed"), execution.provider, {
    ...analysisExecutionEvidenceInput(operation, input, execution, confidence),
    evidenceLinks: execution.sourceEvidence?.map(({ evidence_id }) => evidence_id) ?? [],
}, options);
export const observedExecutionEvidence = (operation, input) => (execution) => createAnalysisExecutionEvidence(operation, input, execution, "observed");
