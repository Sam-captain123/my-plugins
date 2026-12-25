import { t as __esmMin } from "./rolldown-runtime-2uK-DVrA.js";
import { ln as init_positiveDecimalInteger, un as positiveDecimalIntegerSchema } from "./zstandardFrameWire-BY5jijya.js";
import { lt as init_analysisResourceLimits, nt as MAX_NODE_TIMER_DELAY_MS, tt as MAX_GHIDRA_DECOMPILE_TIMEOUT_SECONDS } from "./analysisResourceLimits-8c5xlWq0.js";

// dist/config/providerStartupTimeout.js
var DEFAULT_SWIFTC_COMPILE_TIMEOUT_MS, ghidraDecompileTimeoutSchema, providerStartupTimeoutSchema;
function init_providerStartupTimeout() {
	return (init_providerStartupTimeout = __esmMin((() => {
		init_analysisResourceLimits();
		init_positiveDecimalInteger();
		DEFAULT_SWIFTC_COMPILE_TIMEOUT_MS = 12e4;
		ghidraDecompileTimeoutSchema = positiveDecimalIntegerSchema(1, MAX_GHIDRA_DECOMPILE_TIMEOUT_SECONDS, "must be a positive decimal integer");
		providerStartupTimeoutSchema = positiveDecimalIntegerSchema(1, MAX_NODE_TIMER_DELAY_MS, "must be a positive decimal integer");
	})))();
}

export { providerStartupTimeoutSchema as i, ghidraDecompileTimeoutSchema as n, init_providerStartupTimeout as r, DEFAULT_SWIFTC_COMPILE_TIMEOUT_MS as t };