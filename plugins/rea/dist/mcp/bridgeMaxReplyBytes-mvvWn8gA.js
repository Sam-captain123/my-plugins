import { t as __esmMin } from "./rolldown-runtime-2uK-DVrA.js";
import { na as init_optionalSetting, ta as defaultedNumberSettingParser } from "./resources-DRqLRL6Q.js";
import { _ as init_analysisErrorCore, l as AnalysisResourceConstraintError } from "./analysisErrorCore-b9O9_YS5.js";
import { Fn as init_configurationErrors, I as analysisSettingLimit, Mn as ConfigurationError, R as init_analysisSettingDefinitions } from "./appleBundleTypes-uuQCYmRH.js";
import { ln as init_positiveDecimalInteger, on as currentAnalysisSettingOverride, sn as init_analysisOperationSnapshot, un as positiveDecimalIntegerSchema } from "./zstandardFrameWire-BY5jijya.js";
import { F as MAXIMUM_BRIDGE_MAX_REQUEST_BYTES, O as DEFAULT_REGEX_MATCHING_DEADLINE_MS, P as MAXIMUM_BRIDGE_MAX_REPLY_BYTES, X as MAXIMUM_REGEX_WORKER_HEAP_REQUEST_MIB, a as DEFAULT_BRIDGE_MAX_REPLY_BYTES, at as MINIMUM_BRIDGE_MAX_REQUEST_BYTES, it as MINIMUM_BRIDGE_MAX_REPLY_BYTES, lt as init_analysisResourceLimits, nt as MAX_NODE_TIMER_DELAY_MS, o as DEFAULT_BRIDGE_MAX_REQUEST_BYTES } from "./analysisResourceLimits-8c5xlWq0.js";
import { n as readRuntimeSetting, t as init_runtimeAnalysisSettings } from "./runtimeAnalysisSettings-D5m2d9O2.js";

// dist/config/regexMatchingDeadline.js
var REGEX_MATCHING_DEADLINE_SETTING, DEFAULT_REGEX_MATCHING_DEADLINE, regexMatchingDeadlineConstraint, regexMatchingDeadlineMsSchema, parseRegexMatchingDeadline, resolveRegexMatchingDeadline, regexMatchingDeadlineFacts, regexMatchingDeadlineRecovery, regexMatchingDeadlineContinuingRecovery;
function init_regexMatchingDeadline() {
	return (init_regexMatchingDeadline = __esmMin((() => {
		init_optionalSetting();
		init_analysisResourceLimits();
		init_positiveDecimalInteger();
		init_analysisOperationSnapshot();
		REGEX_MATCHING_DEADLINE_SETTING = "REA_REGEX_MATCHING_DEADLINE_MS";
		DEFAULT_REGEX_MATCHING_DEADLINE = {
			deadlineMs: DEFAULT_REGEX_MATCHING_DEADLINE_MS,
			source: "default"
		};
		regexMatchingDeadlineConstraint = `${REGEX_MATCHING_DEADLINE_SETTING} must be a positive decimal integer from 1 to ${String(MAX_NODE_TIMER_DELAY_MS)} ms; the default is ${String(DEFAULT_REGEX_MATCHING_DEADLINE_MS)} ms. Node schedules a delay above that maximum as 1 ms, so a larger value is refused.`;
		regexMatchingDeadlineMsSchema = positiveDecimalIntegerSchema(1, MAX_NODE_TIMER_DELAY_MS, regexMatchingDeadlineConstraint);
		parseRegexMatchingDeadline = defaultedNumberSettingParser(REGEX_MATCHING_DEADLINE_SETTING, regexMatchingDeadlineMsSchema, regexMatchingDeadlineConstraint, DEFAULT_REGEX_MATCHING_DEADLINE, (deadlineMs) => ({
			deadlineMs,
			source: "setting"
		}));
		resolveRegexMatchingDeadline = (environment) => {
			const override = currentAnalysisSettingOverride("regex.matching_deadline_ms");
			if (override !== undefined) return {
				deadlineMs: override,
				source: "runtime"
			};
			const parsed = parseRegexMatchingDeadline(environment[REGEX_MATCHING_DEADLINE_SETTING]);
			if (!parsed.ok) throw parsed.error;
			return parsed.value;
		};
		regexMatchingDeadlineFacts = (deadline) => `The effective ${REGEX_MATCHING_DEADLINE_SETTING} value is ${String(deadline.deadlineMs)} ms (source ${deadline.source}; default ${String(DEFAULT_REGEX_MATCHING_DEADLINE_MS)} ms, floor 1 ms, maximum ${String(MAX_NODE_TIMER_DELAY_MS)} ms).`;
		regexMatchingDeadlineRecovery = (deadline) => [
			regexMatchingDeadlineFacts(deadline),
			`Set ${REGEX_MATCHING_DEADLINE_SETTING} in the environment that starts the next REA invocation. It must be a positive decimal integer from 1 to ${String(MAX_NODE_TIMER_DELAY_MS)}.`,
			"The worker old-generation heap does not raise this deadline."
		].join(" ");
		regexMatchingDeadlineContinuingRecovery = (deadline) => [
			regexMatchingDeadlineFacts(deadline),
			`Call update_analysis_settings with setting regex.matching_deadline_ms. It applies to the next match in this session. The launch seed remains ${REGEX_MATCHING_DEADLINE_SETTING}.`,
			"The worker old-generation heap does not raise this deadline."
		].join(" ");
	})))();
}

// dist/config/regexWorkerHeapRequest.js
var REGEX_WORKER_HEAP_REQUEST_SETTING, DEFAULT_REGEX_WORKER_HEAP_REQUEST, regexWorkerHeapRequestConstraint, regexWorkerHeapRequestMiBSchema, parseRegexWorkerHeapRequest, resolveRegexWorkerHeapRequest, regexWorkerHeapFacts, regexWorkerHeapRequestRecovery, regexWorkerHeapRequestContinuingRecovery;
function init_regexWorkerHeapRequest() {
	return (init_regexWorkerHeapRequest = __esmMin((() => {
		init_optionalSetting();
		init_analysisResourceLimits();
		init_positiveDecimalInteger();
		init_analysisOperationSnapshot();
		REGEX_WORKER_HEAP_REQUEST_SETTING = "REA_REGEX_WORKER_HEAP_REQUEST_MIB";
		DEFAULT_REGEX_WORKER_HEAP_REQUEST = {
			heapMiB: 128,
			source: "default"
		};
		regexWorkerHeapRequestConstraint = `${REGEX_WORKER_HEAP_REQUEST_SETTING} must be a decimal integer from ${String(7)} to ${String(MAXIMUM_REGEX_WORKER_HEAP_REQUEST_MIB)} MiB; the default is ${String(128)} MiB. A request below ${String(7)} MiB aborts the worker during startup, and a larger value is refused.`;
		regexWorkerHeapRequestMiBSchema = positiveDecimalIntegerSchema(7, MAXIMUM_REGEX_WORKER_HEAP_REQUEST_MIB, regexWorkerHeapRequestConstraint);
		parseRegexWorkerHeapRequest = defaultedNumberSettingParser(REGEX_WORKER_HEAP_REQUEST_SETTING, regexWorkerHeapRequestMiBSchema, regexWorkerHeapRequestConstraint, DEFAULT_REGEX_WORKER_HEAP_REQUEST, (heapMiB) => ({
			heapMiB,
			source: "setting"
		}));
		resolveRegexWorkerHeapRequest = (environment) => {
			const override = currentAnalysisSettingOverride("regex.worker_heap_request_mib");
			if (override !== undefined) return {
				heapMiB: override,
				source: "runtime"
			};
			const parsed = parseRegexWorkerHeapRequest(environment[REGEX_WORKER_HEAP_REQUEST_SETTING]);
			if (!parsed.ok) throw parsed.error;
			return parsed.value;
		};
		regexWorkerHeapFacts = (request) => `The effective ${REGEX_WORKER_HEAP_REQUEST_SETTING} value is ${String(request.heapMiB)} MiB (source ${request.source}; default ${String(128)} MiB, floor ${String(7)} MiB, maximum ${String(MAXIMUM_REGEX_WORKER_HEAP_REQUEST_MIB)} MiB).`;
		regexWorkerHeapRequestRecovery = (request) => [
			regexWorkerHeapFacts(request),
			`Set ${REGEX_WORKER_HEAP_REQUEST_SETTING} in the environment that starts the next REA invocation. It must be a decimal integer from ${String(7)} to ${String(MAXIMUM_REGEX_WORKER_HEAP_REQUEST_MIB)}.`,
			"A positive Node --max-old-space-size, including NODE_OPTIONS, overrides this request and sets the effective heap. That flag is not limited by this setting's floor or maximum. Raising host memory alone does not raise the request."
		].join(" ");
		regexWorkerHeapRequestContinuingRecovery = (request) => [
			regexWorkerHeapFacts(request),
			`Call update_analysis_settings with setting regex.worker_heap_request_mib. It changes the request for the next worker in this session. The launch seed remains ${REGEX_WORKER_HEAP_REQUEST_SETTING}.`,
			"A positive Node --max-old-space-size, including NODE_OPTIONS, overrides this request and sets the effective heap. That flag is not limited by this setting's floor or maximum. Raising host memory alone does not raise the request."
		].join(" ");
	})))();
}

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

// dist/config/bridgeMaxReplyBytes.js
var BRIDGE_MAX_REPLY_BYTES_SETTING, DEFAULT_BRIDGE_MAX_REPLY, admitBridgeReplyLimit, bridgeMaxReplyBytesConstraint, bridgeMaxReplyBytesSchema, bridgeReplyOversizeError;
function init_bridgeMaxReplyBytes() {
	return (init_bridgeMaxReplyBytes = __esmMin((() => {
		init_positiveDecimalInteger();
		init_analysisSettingDefinitions();
		init_analysisErrorCore();
		init_runtimeAnalysisSettings();
		init_analysisResourceLimits();
		BRIDGE_MAX_REPLY_BYTES_SETTING = "REA_BRIDGE_MAX_REPLY_BYTES";
		DEFAULT_BRIDGE_MAX_REPLY = {
			maximumBytes: DEFAULT_BRIDGE_MAX_REPLY_BYTES,
			source: "default"
		};
		admitBridgeReplyLimit = (limit) => readRuntimeSetting(() => ({
			maximumBytes: limit.maximumBytes,
			source: limit.source
		}));
		bridgeMaxReplyBytesConstraint = `${BRIDGE_MAX_REPLY_BYTES_SETTING} must be a positive decimal integer from ${String(MINIMUM_BRIDGE_MAX_REPLY_BYTES)} to ${String(MAXIMUM_BRIDGE_MAX_REPLY_BYTES)} bytes; the default is ${String(DEFAULT_BRIDGE_MAX_REPLY_BYTES)} bytes (256 MiB). A value below ${String(MINIMUM_BRIDGE_MAX_REPLY_BYTES)} bytes cannot carry a bridge handshake or a full inventory page, and a larger value cannot be decoded as one string.`;
		bridgeMaxReplyBytesSchema = positiveDecimalIntegerSchema(MINIMUM_BRIDGE_MAX_REPLY_BYTES, MAXIMUM_BRIDGE_MAX_REPLY_BYTES, bridgeMaxReplyBytesConstraint);
		bridgeReplyOversizeError = (peer, limit, observedBytes) => {
			return new AnalysisResourceConstraintError(`${peer.toLowerCase()}_bridge_reply`, "transport", `${peer} bridge reply exceeded the ${String(limit.maximumBytes)}-byte reply limit: one reply line reached ${String(observedBytes)} bytes, and REA stopped reading it and discarded the bridge connection.`, {
				max_reply_bytes: limit.maximumBytes,
				observed_bytes: observedBytes
			}, {
				retryable: false,
				limit: analysisSettingLimit("bridge.max_reply_bytes", limit.maximumBytes, limit.source)
			});
		};
	})))();
}

export { REGEX_MATCHING_DEADLINE_SETTING as C, regexMatchingDeadlineRecovery as D, regexMatchingDeadlineMsSchema as E, resolveRegexMatchingDeadline as O, DEFAULT_REGEX_MATCHING_DEADLINE as S, regexMatchingDeadlineContinuingRecovery as T, init_regexWorkerHeapRequest as _, init_bridgeMaxReplyBytes as a, regexWorkerHeapRequestRecovery as b, admitBridgeRequestLimit as c, bridgeRequestOversizeError as d, bridgeResponseOversizeError as f, REGEX_WORKER_HEAP_REQUEST_SETTING as g, DEFAULT_REGEX_WORKER_HEAP_REQUEST as h, bridgeReplyOversizeError as i, bridgeMaxRequestBytesSchema as l, parseBridgeMaxRequestBytes as m, admitBridgeReplyLimit as n, BRIDGE_MAX_REQUEST_BYTES_SETTING as o, init_bridgeMaxRequestBytes as p, bridgeMaxReplyBytesSchema as r, DEFAULT_BRIDGE_MAX_REQUEST as s, DEFAULT_BRIDGE_MAX_REPLY as t, bridgeRequestLimitMismatchError as u, regexWorkerHeapRequestContinuingRecovery as v, init_regexMatchingDeadline as w, resolveRegexWorkerHeapRequest as x, regexWorkerHeapRequestMiBSchema as y };