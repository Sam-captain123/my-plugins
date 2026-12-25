import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { init_targetIdentity, sameTargetIdentity, unknownTarget } from "./targetIdentity-c6pV2Yxi.js";
import { createAnalysisProfile, init_analysisProfile } from "./evidence-DV6bNxTV.js";
import { PROCESS_PROVIDER, init_processEvidenceProvider, isProcessEvidenceProvider } from "./processEvidenceProvider-B7b1_gpV.js";

// dist/domain/comparisonEvidenceIdentity.js
var CDP_BROWSER_PROVIDER_IDENTITY, ARTIFACT_COMPARISON_PROVIDER, FUNCTION_COMPARISON_PROVIDER, FUNCTION_COMPARISON_PROFILE, COMPARISON_EVIDENCE_IDENTITIES, isComparisonEvidenceOperation, hasComparisonEvidenceIdentity;
function init_comparisonEvidenceIdentity() {
	return (init_comparisonEvidenceIdentity = __esmMin((() => {
		init_targetIdentity();
		init_analysisProfile();
		init_processEvidenceProvider();
		CDP_BROWSER_PROVIDER_IDENTITY = Object.freeze({
			id: "rea-cdp-browser",
			name: "REA Chrome DevTools Protocol observation provider",
			version: "2"
		});
		ARTIFACT_COMPARISON_PROVIDER = {
			id: "rea-artifact-comparison",
			name: "REA artifact comparison",
			version: "1"
		};
		FUNCTION_COMPARISON_PROVIDER = {
			id: "rea-function-comparison",
			name: "REA function comparison",
			version: "1"
		};
		FUNCTION_COMPARISON_PROFILE = createAnalysisProfile(FUNCTION_COMPARISON_PROVIDER, { workflow_revision: 3 });
		COMPARISON_EVIDENCE_IDENTITIES = {
			compare_artifacts: {
				predicate: "rea.artifact-comparison",
				provider: ARTIFACT_COMPARISON_PROVIDER
			},
			compare_functions: {
				predicate: "rea.function-comparison",
				provider: FUNCTION_COMPARISON_PROVIDER
			},
			compare_process_captures: {
				predicate: "rea.process-comparison",
				provider: PROCESS_PROVIDER
			},
			compare_web_screenshots: {
				predicate: "rea.web-screenshot-diff",
				provider: CDP_BROWSER_PROVIDER_IDENTITY
			}
		};
		isComparisonEvidenceOperation = (operation) => Object.hasOwn(COMPARISON_EVIDENCE_IDENTITIES, operation);
		hasComparisonEvidenceIdentity = (evidence) => {
			if (!isComparisonEvidenceOperation(evidence.operation)) return false;
			const expected = COMPARISON_EVIDENCE_IDENTITIES[evidence.operation];
			const providerMatches = evidence.operation === "compare_process_captures" ? isProcessEvidenceProvider(evidence.provider) : evidence.provider.id === expected.provider.id && evidence.provider.name === expected.provider.name && evidence.provider.version === expected.provider.version;
			const subjectMatches = evidence.operation === "compare_web_screenshots" ? sameTargetIdentity(evidence.subject.identity, unknownTarget("not-observed")) : sameTargetIdentity(evidence.subject.identity, unknownTarget("derived-from-linked-evidence"));
			return evidence.predicate_type === expected.predicate && providerMatches && evidence.confidence === "derived" && evidence.authority === "analyst-inference" && subjectMatches;
		};
	})))();
}

export { ARTIFACT_COMPARISON_PROVIDER, CDP_BROWSER_PROVIDER_IDENTITY, FUNCTION_COMPARISON_PROFILE, FUNCTION_COMPARISON_PROVIDER, hasComparisonEvidenceIdentity, init_comparisonEvidenceIdentity, isComparisonEvidenceOperation };