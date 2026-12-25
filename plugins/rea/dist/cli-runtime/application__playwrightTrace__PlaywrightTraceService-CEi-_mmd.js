import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { createEvidence, init_evidence } from "./evidence-DV6bNxTV.js";
import { artifactFailureObservation, completeProviderEvidence, init_ProviderOperationExecution, retainProjectedArtifactObservation } from "./ProviderOperationExecution-Cwi8DbWR.js";
import { init_AnalysisInput, parseAnalysisInput } from "./AnalysisInput-BxKJ972F.js";
import { PLAYWRIGHT_TRACE_OPERATION, PLAYWRIGHT_TRACE_PROVIDER, init_playwrightTrace, init_playwrightTraceQuery, inspectPlaywrightTraceInputSchema, playwrightTraceLimits, playwrightTraceSchema } from "./playwrightTraceSummarySchemas-D2_hm8EB.js";

// dist/application/playwrightTrace/PlaywrightTraceService.js
var evidence, PlaywrightTraceService;
function init_PlaywrightTraceService() {
	return (init_PlaywrightTraceService = __esmMin((() => {
		init_evidence();
		init_playwrightTraceQuery();
		init_playwrightTrace();
		init_AnalysisInput();
		init_ProviderOperationExecution();
		evidence = (report, traceLimits) => createEvidence({
			path: report.artifact.path,
			format: "file",
			sha256: report.artifact.sha256
		}, PLAYWRIGHT_TRACE_PROVIDER, {
			operation: PLAYWRIGHT_TRACE_OPERATION,
			predicateType: "rea.playwright-trace-inventory",
			parameters: {
				path: report.artifact.path,
				decoder_profile: "playwright-trace-v10",
				...traceLimits === undefined ? {} : { trace_limits: traceLimits }
			},
			result: report,
			confidence: "observed",
			limitations: report.limitations,
			locations: [{
				kind: "artifact-path",
				path: report.artifact.path
			}]
		});
		PlaywrightTraceService = class {
			port;
			constructor(port) {
				this.port = port;
			}
			async inspect(raw, signal) {
				const parsed = parseAnalysisInput(PLAYWRIGHT_TRACE_OPERATION, raw, inspectPlaywrightTraceInputSchema, signal);
				if (!parsed.ok) return parsed;
				const loaded = await this.port.inspect(parsed.value.path, playwrightTraceLimits(parsed.value.trace_limits), signal);
				if (!loaded.ok) {
					const source = artifactFailureObservation(loaded.error);
					const partial = playwrightTraceSchema.safeParse(source);
					if (partial.success) {
						const projected = evidence(partial.data, parsed.value.trace_limits);
						retainProjectedArtifactObservation(loaded.error, source, projected);
					}
					return loaded;
				}
				return completeProviderEvidence(evidence(loaded.value, parsed.value.trace_limits), signal);
			}
		};
	})))();
}

init_PlaywrightTraceService();
export { PlaywrightTraceService };