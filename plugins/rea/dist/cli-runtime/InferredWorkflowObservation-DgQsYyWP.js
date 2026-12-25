import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";

// dist/application/InferredWorkflowObservation.js
var inferredWorkflowObservation;
function init_InferredWorkflowObservation() {
	return (init_InferredWorkflowObservation = __esmMin((() => {
		inferredWorkflowObservation = (result) => ({
			result,
			confidence: "inferred",
			authority: "analyst-inference",
			limitations: result.limitations,
			evidenceLinks: result.evidence_links
		});
	})))();
}

export { inferredWorkflowObservation, init_InferredWorkflowObservation };