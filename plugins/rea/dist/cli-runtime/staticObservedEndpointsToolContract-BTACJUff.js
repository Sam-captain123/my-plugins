import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { z } from "zod";
import { init_targetIdentity, unknownTarget } from "./targetIdentity-c6pV2Yxi.js";
import { createEvidence, init_evidence } from "./evidence-DV6bNxTV.js";
import { evidenceEffects, init_toolEffects, toolContractMetadata } from "./toolEffects-DgJN0Jho.js";
import { evidenceResultOf, init_toolOutputSchemaPrimitives } from "./toolOutputSchemaPrimitives-koa-iVTT.js";
import { init_staticObservedEndpointSchemas, staticObservedEndpointComparisonSchema } from "./endpointComparisonView-nT8MgMaO.js";
import { JAVASCRIPT_APPLICATION_EVIDENCE_EXAMPLE, compareStaticObservedEndpointsRequestSchema, init_applicationWorkflowInputContracts, init_javascriptRuntimeReconciliationExample } from "./javascriptRuntimeReconciliationExample-Cu97ntEY.js";
import { endpointComparisonPageViewResultSchema, endpointComparisonSummaryViewResultSchema, init_endpointComparisonSummarySchemas } from "./endpointComparisonSummarySchemas-DtvvvedF.js";

// dist/contracts/javascript/staticObservedEndpointExample.js
var STATIC_OBSERVED_ENDPOINT_COMPARISON_EXAMPLE;
function init_staticObservedEndpointExample() {
	return (init_staticObservedEndpointExample = __esmMin((() => {
		init_targetIdentity();
		init_evidence();
		init_javascriptRuntimeReconciliationExample();
		STATIC_OBSERVED_ENDPOINT_COMPARISON_EXAMPLE = {
			application: JAVASCRIPT_APPLICATION_EVIDENCE_EXAMPLE,
			capture: createEvidence(unknownTarget("not-observed"), {
				id: "rea-example-har",
				name: "Example HAR",
				version: "1"
			}, {
				operation: "inspect_web_network_capture",
				parameters: { sensitive_value_count: 0 },
				result: {
					artifact: {
						path: "/capture.har",
						sha256: null,
						bytes: 0
					},
					format: "har",
					decoder: {
						id: "rea-example-har",
						name: "Example HAR",
						version: "1"
					},
					container: {
						reported: {},
						numeric_literals: [],
						redactions: [],
						records_pointer: "/log/entries"
					},
					total_records: 0,
					records: [],
					runtime_attribution: "unknown",
					limitations: ["Empty illustrative capture, not a runtime measurement."]
				},
				confidence: "observed"
			}),
			origin: "https://example.test"
		};
	})))();
}

// dist/contracts/staticObservedEndpointsToolContract.js
var COMPARE_STATIC_AND_OBSERVED_ENDPOINTS_TOOL_CONTRACT;
function init_staticObservedEndpointsToolContract() {
	return (init_staticObservedEndpointsToolContract = __esmMin((() => {
		init_endpointComparisonSummarySchemas();
		init_staticObservedEndpointSchemas();
		init_applicationWorkflowInputContracts();
		init_staticObservedEndpointExample();
		init_toolEffects();
		init_toolOutputSchemaPrimitives();
		COMPARE_STATIC_AND_OBSERVED_ENDPOINTS_TOOL_CONTRACT = {
			name: "compare_static_and_observed_endpoints",
			cli: true,
			...toolContractMetadata("compare_static_and_observed_endpoints", evidenceEffects),
			description: "Compare static JavaScript endpoints with requests recorded in HAR Evidence, supplied inline or retained; acquires no files, targets or URLs. Returns exact or inferred template pairings and explicit unknowns; root-relative targets need a declared origin. Not-observed requires an exercised origin, all parent records retained and none excluded; it never means hidden, unused or inaccessible. Default summary retains the full comparison for inspect_analysis_view kind endpoint-comparison (static-endpoints, observed-groups, matches); a selected view overrides detail, and detail complete returns all facts. Copies no query strings, fragments, headers or bodies. Sensitive-declaration parents are refused; the 96 MiB representation budget covers source admission and derived state.",
			kind: "application",
			inputSchema: compareStaticObservedEndpointsRequestSchema,
			outputSchema: evidenceResultOf(z.union([
				staticObservedEndpointComparisonSchema,
				endpointComparisonSummaryViewResultSchema,
				endpointComparisonPageViewResultSchema
			])),
			examples: [{
				title: "Compare retained static endpoints with an offline HAR",
				input: STATIC_OBSERVED_ENDPOINT_COMPARISON_EXAMPLE
			}]
		};
	})))();
}

export { COMPARE_STATIC_AND_OBSERVED_ENDPOINTS_TOOL_CONTRACT, init_staticObservedEndpointsToolContract };