import { __esmMin, __exportAll } from "./rolldown-runtime-CMYIdR5l.js";
import { init_analysisEvidenceDelivery, publishCliAnalysisEvidence } from "./analysisEvidenceDelivery-B501E6yU.js";
import { init_contractDocumentCommand, registerContractDocumentCommand } from "./contractDocumentCommand-BUdD3b_w.js";
import { evidenceBundleOption, init_evidenceInputCommand, runEvidenceInputCommand } from "./evidenceInputCommand-CqTxz8Qv.js";
import { COMPARE_STATIC_AND_OBSERVED_ENDPOINTS_TOOL_CONTRACT, init_staticObservedEndpointsToolContract } from "./staticObservedEndpointsToolContract-BTACJUff.js";

// dist/cli/staticObservedEndpointsCommand.js
var staticObservedEndpointsCommand_exports = /* @__PURE__ */ __exportAll({ registerStaticObservedEndpointsCommand: () => registerStaticObservedEndpointsCommand });
var registerStaticObservedEndpointsCommand;
function init_staticObservedEndpointsCommand() {
	return (init_staticObservedEndpointsCommand = __esmMin((() => {
		init_staticObservedEndpointsToolContract();
		init_contractDocumentCommand();
		init_evidenceInputCommand();
		init_analysisEvidenceDelivery();
		registerStaticObservedEndpointsCommand = (cli, logger) => registerContractDocumentCommand(cli, logger, COMPARE_STATIC_AND_OBSERVED_ENDPOINTS_TOOL_CONTRACT, {
			description: "Compare static JavaScript endpoints and HAR Evidence JSON offline; --detail summary with --evidence_output saves full facts for selected inspect-analysis-view pages",
			document: "Inline JSON or file containing application, capture and optional origin",
			evidenceDelivery: true,
			viewDelivery: { invalidJson: "view must be valid JSON" },
			cliOptions: { evidenceBundle: evidenceBundleOption }
		}, async (document, { signal, operation, delivery, cliOptions, frame }) => {
			if (delivery === undefined) throw new Error(`${operation} declares evidenceDelivery`);
			let sources = [];
			const result = await runEvidenceInputCommand(document, {
				operation,
				signal,
				frame,
				cliOptions
			}, async (lookup) => {
				const { compareStaticAndObservedEndpointsEvidence } = await import("./application__javascript__StaticObservedEndpointComparisonService-ZQs7K0c3.js");
				const compared = await compareStaticAndObservedEndpointsEvidence(document, lookup, { signal });
				if (!compared.ok) return compared;
				sources = compared.value.sources;
				return {
					ok: true,
					value: compared.value.evidence
				};
			});
			return publishCliAnalysisEvidence(result, {
				operation,
				signal,
				...delivery,
				sourceEvidence: sources
			});
		});
	})))();
}

export { init_staticObservedEndpointsCommand, staticObservedEndpointsCommand_exports };