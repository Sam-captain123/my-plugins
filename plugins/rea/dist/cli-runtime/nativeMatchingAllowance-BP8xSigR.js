import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { ConfigurationError, DEFAULT_NATIVE_MATCHING_REPRESENTATION_BYTES, MAXIMUM_NATIVE_MATCHING_REPRESENTATION_BYTES, init_analysisResourceLimits, init_configurationErrors } from "./cliOutput-BEhRRYpR.js";
import { err, init_result, ok } from "./cliBuiltinArguments-0yBMiUKC.js";
import { init_positiveDecimalInteger, positiveDecimalIntegerSchema } from "./zstandardFrameAllowance-mH_4UiF7.js";

// dist/config/nativeMatchingAllowance.js
var NATIVE_MATCHING_ALLOWANCE_SETTING, DEFAULT_NATIVE_MATCHING_ALLOWANCE, nativeMatchingRepresentationBytesConstraint, nativeMatchingRepresentationBytesSchema, parseNativeMatchingAllowance, MEBIBYTE, nativeMatchingByteAllowance;
function init_nativeMatchingAllowance() {
	return (init_nativeMatchingAllowance = __esmMin((() => {
		init_analysisResourceLimits();
		init_positiveDecimalInteger();
		init_configurationErrors();
		init_result();
		NATIVE_MATCHING_ALLOWANCE_SETTING = "REA_NATIVE_MATCHING_REPRESENTATION_BYTES";
		DEFAULT_NATIVE_MATCHING_ALLOWANCE = {
			maximumBytes: DEFAULT_NATIVE_MATCHING_REPRESENTATION_BYTES,
			source: "default"
		};
		nativeMatchingRepresentationBytesConstraint = `${NATIVE_MATCHING_ALLOWANCE_SETTING} must be a positive decimal integer of at most ${String(MAXIMUM_NATIVE_MATCHING_REPRESENTATION_BYTES)} bytes (1 GiB); the default is ${String(DEFAULT_NATIVE_MATCHING_REPRESENTATION_BYTES)} bytes (96 MiB).`;
		nativeMatchingRepresentationBytesSchema = positiveDecimalIntegerSchema(1, MAXIMUM_NATIVE_MATCHING_REPRESENTATION_BYTES, nativeMatchingRepresentationBytesConstraint);
		parseNativeMatchingAllowance = (environment) => {
			const value = environment[NATIVE_MATCHING_ALLOWANCE_SETTING];
			if (value === undefined) return ok(DEFAULT_NATIVE_MATCHING_ALLOWANCE);
			const parsed = nativeMatchingRepresentationBytesSchema.safeParse(value);
			return parsed.success ? ok({
				maximumBytes: parsed.data,
				source: "setting"
			}) : err(new ConfigurationError(nativeMatchingRepresentationBytesConstraint, {
				remediationAction: `On a running MCP session, call update_analysis_settings with ${JSON.stringify({ changes: [{
					setting: "native.matching_representation_bytes",
					action: "set",
					value: DEFAULT_NATIVE_MATCHING_REPRESENTATION_BYTES
				}] })}, then retry matching. This repairs the current session for the next operation. For CLI or future REA processes, correct ${NATIVE_MATCHING_ALLOWANCE_SETTING} in the launch environment.`,
				settings: [{
					setting: NATIVE_MATCHING_ALLOWANCE_SETTING,
					constraint: nativeMatchingRepresentationBytesConstraint
				}]
			}));
		};
		MEBIBYTE = 1024 * 1024;
		nativeMatchingByteAllowance = (bytes) => Number.isInteger(bytes / MEBIBYTE) ? `${String(bytes / MEBIBYTE)} MiB / ${String(bytes)} bytes` : `${String(bytes)} bytes`;
	})))();
}

export { DEFAULT_NATIVE_MATCHING_ALLOWANCE, init_nativeMatchingAllowance, nativeMatchingByteAllowance, parseNativeMatchingAllowance };