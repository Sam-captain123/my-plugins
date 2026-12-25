import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { analysisSettingLimit, init_analysisSettingDefinitions } from "./cliOutput-BEhRRYpR.js";
import { err, init_result, ok } from "./cliBuiltinArguments-0yBMiUKC.js";
import { currentAnalysisSettingOverride, init_analysisOperationSnapshot } from "./zstandardFrameAllowance-mH_4UiF7.js";
import { init_analysisSettings, launchAnalysisSetting } from "./analysisSettings-B1wNPwo8.js";

// dist/config/producerOutputBytes.js
var PRODUCER_OUTPUT_BYTES_SETTING, clamp, resolveProducerOutputBytes, producerOutputBytesLimit;
function init_producerOutputBytes() {
	return (init_producerOutputBytes = __esmMin((() => {
		init_analysisSettings();
		init_analysisOperationSnapshot();
		init_analysisSettingDefinitions();
		init_result();
		PRODUCER_OUTPUT_BYTES_SETTING = "producer.output_bytes";
		clamp = (value, ceiling) => ceiling === undefined ? value : Math.min(value, ceiling.maximum);
		resolveProducerOutputBytes = (request, environment, ceiling) => {
			if (request !== undefined) return ok({
				value: request,
				source: "request"
			});
			const override = currentAnalysisSettingOverride(PRODUCER_OUTPUT_BYTES_SETTING);
			if (override !== undefined) return ok({
				value: clamp(override, ceiling),
				source: "runtime"
			});
			const launched = launchAnalysisSetting(PRODUCER_OUTPUT_BYTES_SETTING, environment);
			if (!launched.ok) return err(launched.error);
			const source = launched.value.source;
			if (ceiling !== undefined && source === "default") return ok({
				value: ceiling.defaultValue,
				source: "default"
			});
			return ok({
				value: clamp(launched.value.value ?? 0, ceiling),
				source
			});
		};
		producerOutputBytesLimit = (budget, maximum) => {
			const limit = analysisSettingLimit(PRODUCER_OUTPUT_BYTES_SETTING, budget.value, budget.source);
			return maximum === undefined ? limit : {
				...limit,
				maximum: Math.min(limit.maximum, maximum)
			};
		};
	})))();
}

export { init_producerOutputBytes, producerOutputBytesLimit, resolveProducerOutputBytes };