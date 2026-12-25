import { t as __esmMin } from "./rolldown-runtime-2uK-DVrA.js";
import { z } from "zod";

// dist/domain/providerSelection.js
var analysisProviderIdSchema, analysisProviderSelectorSchema, NATIVE_ANALYSIS_PROVIDER_IDS, PROVIDER_REJECTION_CODES;
function init_providerSelection() {
	return (init_providerSelection = __esmMin((() => {
		analysisProviderIdSchema = z.string().min(1).regex(/^[a-z][a-z0-9\x2d]*$/u).refine((value) => value !== "auto", { message: "auto is reserved for provider selection" });
		analysisProviderSelectorSchema = z.union([z.literal("auto"), analysisProviderIdSchema]);
		NATIVE_ANALYSIS_PROVIDER_IDS = new Set([
			"hopper",
			"ghidra",
			"ida",
			"kuna"
		]);
		PROVIDER_REJECTION_CODES = [
			"not_configured",
			"executable_missing",
			"runtime_missing",
			"runtime_unavailable",
			"unsupported_host",
			"unsupported_version",
			"target_kind_unsupported",
			"target_format_unsupported",
			"architecture_unsupported",
			"target_role_unsupported",
			"managed_target_unsupported",
			"open_options_invalid",
			"version_unresolved"
		];
	})))();
}

export { init_providerSelection as a, analysisProviderSelectorSchema as i, PROVIDER_REJECTION_CODES as n, analysisProviderIdSchema as r, NATIVE_ANALYSIS_PROVIDER_IDS as t };