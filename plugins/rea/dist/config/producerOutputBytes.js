import { launchAnalysisSetting } from "./analysisSettings.js";
import { currentAnalysisSettingOverride } from "../domain/analysisOperationSnapshot.js";
import { analysisSettingLimit } from "../domain/analysisSettingDefinitions.js";
import { err, ok } from "../domain/result.js";
export const PRODUCER_OUTPUT_BYTES_SETTING = "producer.output_bytes";
const clamp = (value, ceiling) => ceiling === undefined ? value : Math.min(value, ceiling.maximum);
export const resolveProducerOutputBytes = (request, environment, ceiling) => {
    if (request !== undefined)
        return ok({ value: request, source: "request" });
    const override = currentAnalysisSettingOverride(PRODUCER_OUTPUT_BYTES_SETTING);
    if (override !== undefined)
        return ok({ value: clamp(override, ceiling), source: "runtime" });
    const launched = launchAnalysisSetting(PRODUCER_OUTPUT_BYTES_SETTING, environment);
    if (!launched.ok)
        return err(launched.error);
    const source = launched.value.source;
    if (ceiling !== undefined && source === "default")
        return ok({ value: ceiling.defaultValue, source: "default" });
    return ok({
        value: clamp(launched.value.value ?? 0, ceiling),
        source,
    });
};
export const producerOutputBytesLimit = (budget, maximum) => {
    const limit = analysisSettingLimit(PRODUCER_OUTPUT_BYTES_SETTING, budget.value, budget.source);
    return maximum === undefined
        ? limit
        : { ...limit, maximum: Math.min(limit.maximum, maximum) };
};
