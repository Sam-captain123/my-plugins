import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { AnalysisResourceConstraintError, ConfigurationError, DEFAULT_BRIDGE_MAX_REQUEST_BYTES, MAXIMUM_BRIDGE_MAX_REQUEST_BYTES, MINIMUM_BRIDGE_MAX_REQUEST_BYTES, analysisSettingLimit, init_analysisErrorCore, init_analysisResourceLimits, init_analysisSettingDefinitions, init_configurationErrors } from "./cliOutput-BEhRRYpR.js";
import { defaultedNumberSettingParser, init_optionalSetting, init_positiveDecimalInteger, positiveDecimalIntegerSchema } from "./zstandardFrameAllowance-mH_4UiF7.js";
import { init_runtimeAnalysisSettings, readRuntimeSetting } from "./runtimeAnalysisSettings-DfeM3SKh.js";

// dist/config/bridgeMaxRequestBytes.js
var BRIDGE_MAX_REQUEST_BYTES_SETTING, DEFAULT_BRIDGE_MAX_REQUEST, bridgeMaxRequestBytesConstraint, bridgeMaxRequestBytesSchema, parseBridgeMaxRequestBytes, admitBridgeRequestLimit, bridgeRequestLimit, bridgeMaxRequestBytesRecovery, limitFacts, bridgeRequestOversizeError, bridgeRequestLimitMismatchError, bridgeResponseOversizeError;
function init_bridgeMaxRequestBytes() {
	return (init_bridgeMaxRequestBytes = __esmMin((() => {
		init_optionalSetting();
		init_positiveDecimalInteger();
		init_analysisSettingDefinitions();
		init_analysisErrorCore();
		init_configurationErrors();
		init_runtimeAnalysisSettings();
		init_analysisResourceLimits();
		BRIDGE_MAX_REQUEST_BYTES_SETTING = "REA_BRIDGE_MAX_REQUEST_BYTES";
		DEFAULT_BRIDGE_MAX_REQUEST = {
			maximumBytes: DEFAULT_BRIDGE_MAX_REQUEST_BYTES,
			source: "default"
		};
		bridgeMaxRequestBytesConstraint = `${BRIDGE_MAX_REQUEST_BYTES_SETTING} must be a positive decimal integer from ${String(MINIMUM_BRIDGE_MAX_REQUEST_BYTES)} to ${String(MAXIMUM_BRIDGE_MAX_REQUEST_BYTES)} bytes; the default is ${String(DEFAULT_BRIDGE_MAX_REQUEST_BYTES)} bytes (16 MiB). A value below ${String(MINIMUM_BRIDGE_MAX_REQUEST_BYTES)} bytes cannot carry the largest admitted symbol-name command, and a larger value is refused so the encoded payload plus its framing LF stays one string under Node's single-string ceiling.`;
		bridgeMaxRequestBytesSchema = positiveDecimalIntegerSchema(MINIMUM_BRIDGE_MAX_REQUEST_BYTES, MAXIMUM_BRIDGE_MAX_REQUEST_BYTES, bridgeMaxRequestBytesConstraint);
		parseBridgeMaxRequestBytes = defaultedNumberSettingParser(BRIDGE_MAX_REQUEST_BYTES_SETTING, bridgeMaxRequestBytesSchema, bridgeMaxRequestBytesConstraint, DEFAULT_BRIDGE_MAX_REQUEST, (maximumBytes) => ({
			maximumBytes,
			source: "setting"
		}));
		admitBridgeRequestLimit = (limit) => readRuntimeSetting(() => ({
			maximumBytes: limit.maximumBytes,
			source: limit.source
		}));
		bridgeRequestLimit = (limit) => analysisSettingLimit("bridge.max_request_bytes", limit.maximumBytes, limit.source);
		bridgeMaxRequestBytesRecovery = (limit, peer = "Hopper") => [`The effective bridge.max_request_bytes value is ${String(limit.maximumBytes)} bytes (source ${limit.source}; default ${String(DEFAULT_BRIDGE_MAX_REQUEST_BYTES)}, floor ${String(MINIMUM_BRIDGE_MAX_REQUEST_BYTES)}, maximum ${String(MAXIMUM_BRIDGE_MAX_REQUEST_BYTES)}). It can be changed at runtime with update_analysis_settings. The launch seed is ${BRIDGE_MAX_REQUEST_BYTES_SETTING}.`, peer === "Ghidra" ? `The Ghidra bridge enforces no request ceiling of its own, so only the REA client applies bridge.max_request_bytes to Ghidra requests.` : "The Hopper or Cutter bridge keeps the ceiling it started with until that bridge starts again."].join(" ");
		limitFacts = (limit) => ({ max_request_bytes: limit.maximumBytes });
		bridgeRequestOversizeError = (operation, limit, payload, peer) => {
			const recovery = bridgeMaxRequestBytesRecovery(limit, peer);
			const refusal = peer === "Cutter" ? `Cutter request exceeds its authenticated frame limit of ${String(limit.maximumBytes)} bytes; no command was sent.` : `${peer} request exceeds its ${String(limit.maximumBytes)}-byte payload limit; no request was sent.`;
			return new AnalysisResourceConstraintError(operation, "transport", `${refusal} ${recovery}`, {
				...limitFacts(limit),
				...typeof payload === "number" ? { payload_bytes: payload } : { payload_bytes_at_least: payload.bytesAtLeast }
			}, {
				retryable: false,
				limit: bridgeRequestLimit(limit),
				requestSent: false
			});
		};
		bridgeRequestLimitMismatchError = (operation, limit, bridgeBytes, peer, sent = peer === "Cutter" ? "No command was sent." : "No request was sent.") => {
			const recovery = [bridgeMaxRequestBytesRecovery(limit, peer), bridgeMaxRequestBytesSchema.safeParse(String(bridgeBytes)).success ? `Set bridge.max_request_bytes to ${String(bridgeBytes)} with update_analysis_settings to match the ${peer} bridge, or set ${BRIDGE_MAX_REQUEST_BYTES_SETTING} to ${String(limit.maximumBytes)} for the ${peer} bridge and restart it.` : `The advertised ${peer} ceiling is outside the admitted range. Set ${BRIDGE_MAX_REQUEST_BYTES_SETTING} to ${String(limit.maximumBytes)} for the ${peer} bridge and restart it to match the REA client.`].join(" ");
			const message = `The ${peer} bridge ceiling is ${String(bridgeBytes)} bytes and the REA client ceiling is ${String(limit.maximumBytes)} bytes. ${sent} An out-of-band ${peer} process defaults to ${String(DEFAULT_BRIDGE_MAX_REQUEST_BYTES)} bytes when ${BRIDGE_MAX_REQUEST_BYTES_SETTING} is unset. ${recovery}`;
			return new ConfigurationError(message, {
				userMessage: message,
				remediationAction: recovery,
				diagnostics: {
					operation,
					request_sent: false,
					reported_limits: {
						bridge_max_request_bytes: bridgeBytes,
						client_max_request_bytes: limit.maximumBytes
					}
				}
			});
		};
		bridgeResponseOversizeError = (limit) => {
			const recovery = bridgeMaxRequestBytesRecovery(limit, "Cutter");
			return new AnalysisResourceConstraintError("cutter_command", "transport", `Cutter bridge response exceeded its framed transport limit of ${String(limit.maximumBytes)} bytes. ${recovery}`, limitFacts(limit), {
				retryable: false,
				limit: bridgeRequestLimit(limit),
				requestSent: true
			});
		};
	})))();
}

export { BRIDGE_MAX_REQUEST_BYTES_SETTING, DEFAULT_BRIDGE_MAX_REQUEST, admitBridgeRequestLimit, bridgeMaxRequestBytesSchema, bridgeRequestLimitMismatchError, bridgeRequestOversizeError, bridgeResponseOversizeError, init_bridgeMaxRequestBytes, parseBridgeMaxRequestBytes };