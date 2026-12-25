export const inferredWorkflowObservation = (result) => ({
    result,
    confidence: "inferred",
    authority: "analyst-inference",
    limitations: result.limitations,
    evidenceLinks: result.evidence_links,
});
