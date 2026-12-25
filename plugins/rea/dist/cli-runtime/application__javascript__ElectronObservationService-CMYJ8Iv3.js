import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { AnalysisCapabilityUnavailableError, AnalysisOutputError, cancelledBy, init_analysisErrorCore, init_jsonValue, jsonObjectSchema, jsonValueSchema } from "./cliOutput-BEhRRYpR.js";
import { err, init_result, ok } from "./cliBuiltinArguments-0yBMiUKC.js";
import { init_targetIdentity, unknownTarget } from "./targetIdentity-c6pV2Yxi.js";
import { isDeepStrictEqual } from "node:util";
import { createEvidence, init_evidence } from "./evidence-DV6bNxTV.js";
import { completeProviderEvidence, init_ProviderOperationExecution, keepIncompleteObservation, parseProviderJsonReport } from "./ProviderOperationExecution-Cwi8DbWR.js";
import { electronPageInspectionSchema, electronTargetListSchema, init_electronObservation } from "./electronActiveObservation-1jDovt_p.js";

// dist/application/javascript/ElectronEvidence.js
var createElectronEvidence, parameters;
function init_ElectronEvidence() {
	return (init_ElectronEvidence = __esmMin((() => {
		init_targetIdentity();
		init_evidence();
		createElectronEvidence = (operation, input, report, provider) => {
			const result = report.facts;
			return createEvidence(unknownTarget("not-observed"), provider, {
				predicateType: operation === "list_electron_targets" ? "rea.electron-target-list" : "rea.electron-page-inspection",
				operation,
				parameters: parameters(input),
				result,
				rawResult: isDeepStrictEqual(report.source, result) ? null : report.source,
				confidence: "observed",
				authority: "external-service",
				environment: {
					id: `${result.browser.product}@${result.browser.revision}`,
					platform: "unknown",
					architecture: "unknown",
					isolation: "none"
				},
				limitations: [...result.limitations, "Browser host platform and architecture were not observed."]
			});
		};
		parameters = (input) => ({
			cdp_endpoint: input.cdp_endpoint.recorded,
			..."target_id" in input ? {
				target_id: input.target_id,
				observation_ms: input.observation_ms,
				include_script_sources: input.include_script_sources,
				...input.command_timeout_ms === undefined ? {} : { command_timeout_ms: input.command_timeout_ms }
			} : {}
		});
	})))();
}

// dist/application/javascript/ElectronObservationService.js
var listElectronTargets, inspectElectronPage, pageSelectionFailure, requireProvider;
function init_ElectronObservationService() {
	return (init_ElectronObservationService = __esmMin((() => {
		init_analysisErrorCore();
		init_result();
		init_ElectronEvidence();
		init_jsonValue();
		init_electronObservation();
		init_ProviderOperationExecution();
		listElectronTargets = async (provider, input, options = {}) => {
			const ready = requireProvider(provider, "list_electron_targets");
			if (!ready.ok) return ready;
			if (options.signal?.aborted) return err(cancelledBy("list_electron_targets", options.signal));
			const result = await ready.value.listTargets(input, options);
			if (!result.ok) return result;
			const report = parseProviderJsonReport("list_electron_targets", result.value, electronTargetListSchema, "Electron provider returned non-JSON target data.", "Electron provider returned a malformed target list.");
			if (!report.ok) return report;
			return completeProviderEvidence(createElectronEvidence("list_electron_targets", input, report.value, ready.value.identity()), options.signal);
		};
		inspectElectronPage = async (provider, input, options = {}) => {
			const ready = requireProvider(provider, "inspect_electron_page");
			if (!ready.ok) return ready;
			if (options.signal?.aborted) return err(cancelledBy("inspect_electron_page", options.signal));
			const result = await ready.value.inspectPage(input, options);
			if (!result.ok) {
				const partial = jsonObjectSchema.safeParse(result.error.partialObservation);
				if (partial.success && partial.data.kind === "electron-page-observation") {
					const report = electronPageInspectionSchema.safeParse(partial.data.inspection);
					if (report.success) {
						const mismatch = pageSelectionFailure(input, report.data);
						if (mismatch === undefined) {
							const inspection = {
								...report.data,
								limitations: [...report.data.limitations, partial.data.cleanup === "transport-closed" ? "REA closed its CDP transport; this does not imply target shutdown." : "CDP transport cleanup remains incomplete."]
							};
							result.error.partialObservation = createElectronEvidence("inspect_electron_page", input, {
								source: jsonValueSchema.parse(partial.data.inspection),
								facts: inspection
							}, ready.value.identity());
							return result;
						}
						result.error.retainSecondaryFailure(mismatch);
					}
				}
				return err(keepIncompleteObservation(result.error, "inspect_electron_page", "Electron provider retained a non-JSON incomplete observation."));
			}
			const report = parseProviderJsonReport("inspect_electron_page", result.value, electronPageInspectionSchema, "Electron provider returned non-JSON page data.", "Electron provider returned a malformed page inspection.");
			if (!report.ok) return report;
			const mismatch = pageSelectionFailure(input, report.value.facts);
			if (mismatch !== undefined) return err(mismatch.retainPartialObservation(report.value.facts));
			return completeProviderEvidence(createElectronEvidence("inspect_electron_page", input, report.value, ready.value.identity()), options.signal);
		};
		pageSelectionFailure = (input, report) => report.target.target_id !== input.target_id || report.capture_window.observation_ms !== input.observation_ms ? new AnalysisOutputError("inspect_electron_page", "Electron provider changed the selected page or observation window.") : undefined;
		requireProvider = (provider, operation) => provider === undefined ? err(new AnalysisCapabilityUnavailableError("rea-cdp-electron", operation, "Electron observation provider is not configured")) : ok(provider);
	})))();
}

init_ElectronObservationService();
export { inspectElectronPage, listElectronTargets };