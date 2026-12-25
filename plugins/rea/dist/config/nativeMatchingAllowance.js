import { DEFAULT_NATIVE_MATCHING_REPRESENTATION_BYTES, MAXIMUM_NATIVE_MATCHING_REPRESENTATION_BYTES, } from "../domain/analysisResourceLimits.js";
import { positiveDecimalIntegerSchema } from "../domain/positiveDecimalInteger.js";
import { ConfigurationError } from "../domain/configurationErrors.js";
import { err, ok } from "../domain/result.js";
export const NATIVE_MATCHING_ALLOWANCE_SETTING = "REA_NATIVE_MATCHING_REPRESENTATION_BYTES";
export const DEFAULT_NATIVE_MATCHING_ALLOWANCE = {
    maximumBytes: DEFAULT_NATIVE_MATCHING_REPRESENTATION_BYTES,
    source: "default",
};
const nativeMatchingRepresentationBytesConstraint = `${NATIVE_MATCHING_ALLOWANCE_SETTING} must be a positive decimal integer of at most ${String(MAXIMUM_NATIVE_MATCHING_REPRESENTATION_BYTES)} bytes (1 GiB); the default is ${String(DEFAULT_NATIVE_MATCHING_REPRESENTATION_BYTES)} bytes (96 MiB).`;
const nativeMatchingRepresentationBytesSchema = positiveDecimalIntegerSchema(1, MAXIMUM_NATIVE_MATCHING_REPRESENTATION_BYTES, nativeMatchingRepresentationBytesConstraint);
export const parseNativeMatchingAllowance = (environment) => {
    const value = environment[NATIVE_MATCHING_ALLOWANCE_SETTING];
    if (value === undefined)
        return ok(DEFAULT_NATIVE_MATCHING_ALLOWANCE);
    const parsed = nativeMatchingRepresentationBytesSchema.safeParse(value);
    return parsed.success
        ? ok({ maximumBytes: parsed.data, source: "setting" })
        : err(new ConfigurationError(nativeMatchingRepresentationBytesConstraint, {
            remediationAction: `On a running MCP session, call update_analysis_settings with ${JSON.stringify({ changes: [{ setting: "native.matching_representation_bytes", action: "set", value: DEFAULT_NATIVE_MATCHING_REPRESENTATION_BYTES }] })}, then retry matching. This repairs the current session for the next operation. For CLI or future REA processes, correct ${NATIVE_MATCHING_ALLOWANCE_SETTING} in the launch environment.`,
            settings: [
                {
                    setting: NATIVE_MATCHING_ALLOWANCE_SETTING,
                    constraint: nativeMatchingRepresentationBytesConstraint,
                },
            ],
        }));
};
const MEBIBYTE = 1024 * 1024;
export const nativeMatchingByteAllowance = (bytes) => Number.isInteger(bytes / MEBIBYTE)
    ? `${String(bytes / MEBIBYTE)} MiB / ${String(bytes)} bytes`
    : `${String(bytes)} bytes`;
