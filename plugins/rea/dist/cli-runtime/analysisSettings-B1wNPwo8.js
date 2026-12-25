import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { ANALYSIS_SETTINGS, AnalysisResourceConstraintError, ConfigurationError, DEFAULT_BRIDGE_MAX_REPLY_BYTES, DEFAULT_CAPTURE_PACKET_JSON_EXPANSION_BYTES, DEFAULT_REGEX_MATCHING_DEADLINE_MS, MAXIMUM_BRIDGE_MAX_REPLY_BYTES, MAXIMUM_CAPTURE_PACKET_JSON_EXPANSION_BYTES, MAXIMUM_GHIDRA_DECOMPILE_PAYLOAD_MIB, MAXIMUM_GHIDRA_INSTRUCTION_SEARCH_MAX_INSTRUCTIONS, MAXIMUM_GHIDRA_VALUE_FLOW_RECORDS, MAXIMUM_REGEX_WORKER_HEAP_REQUEST_MIB, MAX_NODE_TIMER_DELAY_MS, MINIMUM_BRIDGE_MAX_REPLY_BYTES, MINIMUM_CAPTURE_PACKET_JSON_EXPANSION_BYTES, YARA_SETTING_BOUNDS, analysisSettingDefinition, analysisSettingLimit, init_analysisErrorCore, init_analysisResourceLimits, init_analysisSettingDefinitions, init_configurationErrors, init_yaraMatches } from "./cliOutput-BEhRRYpR.js";
import { err, init_result, ok } from "./cliBuiltinArguments-0yBMiUKC.js";
import { asarMaxHeaderBytesSchema, asarMaxListingBytesSchema, currentAnalysisSettingOverride, defaultedNumberSettingParser, init_analysisOperationSnapshot, init_asarHeaderAdmission, init_asarListingAdmission, init_optionalSetting, init_positiveDecimalInteger, init_windowsChangeTimeSettle, init_zstandardFrameAllowance, positiveDecimalIntegerSchema, windowsChangeTimeDriftMsSchema, windowsChangeTimeSettleMaxPollsSchema, windowsChangeTimeSettlePollMsSchema, zstandardMaxFramesSchema } from "./zstandardFrameAllowance-mH_4UiF7.js";
import { agentResultBudgetBytesSchema, cliRetainedEvidenceBytesSchema, init_agentResultBudget } from "./agentResultBudget-DlCmNyum.js";
import { artifactMemberCountSchema, init_artifactMemberCount } from "./artifactMemberCount-DRtWJH3V.js";
import { ghidraDecompileTimeoutSchema, init_providerStartupTimeout, providerStartupTimeoutSchema } from "./providerStartupTimeout-B1NoqzqK.js";
import { captureDecoderOldGenerationMiBSchema, init_captureDecoderHeap, init_runtimeAnalysisSettings, readRuntimeSetting } from "./runtimeAnalysisSettings-DfeM3SKh.js";
import { init_nativeMatchingAllowance, parseNativeMatchingAllowance } from "./nativeMatchingAllowance-BP8xSigR.js";
import { init_javascriptMemberMutationAllowance, javaScriptMemberMutationAliasStatesSchema } from "./javascriptMemberMutationAllowance-BWE2mcOG.js";
import { bridgeMaxRequestBytesSchema, init_bridgeMaxRequestBytes } from "./bridgeMaxRequestBytes-CB6E7Rhi.js";
import { debuggerCommandDeadlineMsSchema, debuggerMaxCommandOutputBytesSchema, init_debuggerSessionLimits } from "./debuggerSessionLimits-BhP12P8_.js";
import { init_pwntoolsInputLimit, pwntoolsInputBytesSchema } from "./pwntoolsInputLimit-BeCzN_S7.js";

// dist/config/ghidraValueFlowLimits.js
var ghidraValueFlowCountSchema, ghidraDecompilePayloadMiBSchema;
function init_ghidraValueFlowLimits() {
	return (init_ghidraValueFlowLimits = __esmMin((() => {
		init_analysisResourceLimits();
		init_positiveDecimalInteger();
		ghidraValueFlowCountSchema = positiveDecimalIntegerSchema(1, MAXIMUM_GHIDRA_VALUE_FLOW_RECORDS, "Expected a positive decimal integer");
		ghidraDecompilePayloadMiBSchema = positiveDecimalIntegerSchema(1, MAXIMUM_GHIDRA_DECOMPILE_PAYLOAD_MIB, "Expected a positive decimal MiB value");
	})))();
}

// dist/config/ghidraInstructionSearchLimits.js
var ghidraInstructionSearchBudgetSchema;
function init_ghidraInstructionSearchLimits() {
	return (init_ghidraInstructionSearchLimits = __esmMin((() => {
		init_analysisResourceLimits();
		init_positiveDecimalInteger();
		ghidraInstructionSearchBudgetSchema = positiveDecimalIntegerSchema(1, MAXIMUM_GHIDRA_INSTRUCTION_SEARCH_MAX_INSTRUCTIONS, "Expected a positive decimal integer");
	})))();
}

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

// dist/config/capturePacketJsonExpansion.js
var CAPTURE_PACKET_JSON_EXPANSION_SETTING, constraint, capturePacketJsonExpansionBytesSchema, resolveCapturePacketJsonExpansion, capturePacketJsonExpansionError;
function init_capturePacketJsonExpansion() {
	return (init_capturePacketJsonExpansion = __esmMin((() => {
		init_analysisResourceLimits();
		init_analysisOperationSnapshot();
		init_analysisErrorCore();
		init_analysisSettingDefinitions();
		init_configurationErrors();
		init_result();
		init_positiveDecimalInteger();
		CAPTURE_PACKET_JSON_EXPANSION_SETTING = "REA_CAPTURE_PACKET_JSON_EXPANSION_BYTES";
		constraint = `${CAPTURE_PACKET_JSON_EXPANSION_SETTING} must be a decimal integer from ${String(MINIMUM_CAPTURE_PACKET_JSON_EXPANSION_BYTES)} to ${String(MAXIMUM_CAPTURE_PACKET_JSON_EXPANSION_BYTES)} bytes; the default is ${String(DEFAULT_CAPTURE_PACKET_JSON_EXPANSION_BYTES)} bytes.`;
		capturePacketJsonExpansionBytesSchema = positiveDecimalIntegerSchema(MINIMUM_CAPTURE_PACKET_JSON_EXPANSION_BYTES, MAXIMUM_CAPTURE_PACKET_JSON_EXPANSION_BYTES, constraint);
		resolveCapturePacketJsonExpansion = (environment) => {
			const override = currentAnalysisSettingOverride("capture.packet_json_expansion_bytes");
			if (override !== undefined) return ok({
				maximumBytes: override,
				source: "runtime"
			});
			const value = environment[CAPTURE_PACKET_JSON_EXPANSION_SETTING];
			if (value === undefined) return ok({
				maximumBytes: DEFAULT_CAPTURE_PACKET_JSON_EXPANSION_BYTES,
				source: "default"
			});
			const parsed = capturePacketJsonExpansionBytesSchema.safeParse(value);
			return parsed.success ? ok({
				maximumBytes: parsed.data,
				source: "setting"
			}) : err(new ConfigurationError(constraint, { settings: [{
				setting: CAPTURE_PACKET_JSON_EXPANSION_SETTING,
				constraint
			}] }));
		};
		capturePacketJsonExpansionError = (operation, budget, capturedOutput) => new AnalysisResourceConstraintError(operation, "memory", `TShark JSON expansion exceeds the capture.packet_json_expansion_bytes budget of ${String(budget.maximumBytes)} bytes; the packets were not parsed.`, { max_decoded_bytes: budget.maximumBytes }, {
			retryable: false,
			limit: analysisSettingLimit("capture.packet_json_expansion_bytes", budget.maximumBytes, budget.source),
			...capturedOutput === undefined ? {} : { capturedOutput }
		});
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

// dist/config/yaraSettingSeeds.js
var seed, YARA_SETTING_SEEDS;
function init_yaraSettingSeeds() {
	return (init_yaraSettingSeeds = __esmMin((() => {
		init_positiveDecimalInteger();
		init_yaraMatches();
		seed = (name) => positiveDecimalIntegerSchema(YARA_SETTING_BOUNDS[name].minimum, YARA_SETTING_BOUNDS[name].maximum, "must be a positive decimal integer");
		YARA_SETTING_SEEDS = {
			REA_YARA_COMMAND_TIMEOUT_MS: seed("command_timeout_ms"),
			REA_YARA_MAX_OUTPUT_BYTES: seed("max_output_bytes"),
			REA_YARA_MAX_MATCHES: seed("max_matches")
		};
	})))();
}

// dist/config/producerOutputBytesSeed.js
var producerOutputBytesSchema;
function init_producerOutputBytesSeed() {
	return (init_producerOutputBytesSeed = __esmMin((() => {
		init_positiveDecimalInteger();
		producerOutputBytesSchema = positiveDecimalIntegerSchema(1, Number.MAX_SAFE_INTEGER, `REA_PRODUCER_OUTPUT_BYTES must be a decimal integer from 1 to ${String(Number.MAX_SAFE_INTEGER)} bytes.`);
	})))();
}

// dist/config/analysisSettings.js
var environmentSchemas, launchAnalysisSetting, inspectAnalysisSettingSeeds;
function init_analysisSettings() {
	return (init_analysisSettings = __esmMin((() => {
		init_artifactMemberCount();
		init_result();
		init_analysisSettingDefinitions();
		init_configurationErrors();
		init_asarHeaderAdmission();
		init_asarListingAdmission();
		init_ghidraValueFlowLimits();
		init_ghidraInstructionSearchLimits();
		init_providerStartupTimeout();
		init_regexMatchingDeadline();
		init_regexWorkerHeapRequest();
		init_captureDecoderHeap();
		init_capturePacketJsonExpansion();
		init_nativeMatchingAllowance();
		init_javascriptMemberMutationAllowance();
		init_bridgeMaxRequestBytes();
		init_bridgeMaxReplyBytes();
		init_debuggerSessionLimits();
		init_windowsChangeTimeSettle();
		init_pwntoolsInputLimit();
		init_yaraSettingSeeds();
		init_producerOutputBytesSeed();
		init_zstandardFrameAllowance();
		init_agentResultBudget();
		environmentSchemas = {
			REA_ARTIFACT_MEMBER_COUNT: artifactMemberCountSchema,
			REA_ASAR_MAX_HEADER_BYTES: asarMaxHeaderBytesSchema,
			REA_ASAR_MAX_LISTING_BYTES: asarMaxListingBytesSchema,
			REA_GHIDRA_VALUE_FLOW_MAX_OPERATIONS: ghidraValueFlowCountSchema,
			REA_GHIDRA_VALUE_FLOW_MAX_INPUTS_PER_OPERATION: ghidraValueFlowCountSchema,
			REA_GHIDRA_VALUE_FLOW_MAX_EDGES: ghidraValueFlowCountSchema,
			REA_GHIDRA_INSTRUCTION_SEARCH_MAX_INSTRUCTIONS: ghidraInstructionSearchBudgetSchema,
			REA_GHIDRA_DECOMPILE_MAX_PAYLOAD_MIB: ghidraDecompilePayloadMiBSchema,
			REA_GHIDRA_STARTUP_TIMEOUT_MS: providerStartupTimeoutSchema,
			REA_HOPPER_STARTUP_TIMEOUT_MS: providerStartupTimeoutSchema,
			REA_GHIDRA_DECOMPILE_TIMEOUT_SECONDS: ghidraDecompileTimeoutSchema,
			REA_JADX_OPERATION_TIMEOUT_MS: providerStartupTimeoutSchema,
			REA_REGEX_MATCHING_DEADLINE_MS: regexMatchingDeadlineMsSchema,
			REA_REGEX_WORKER_HEAP_REQUEST_MIB: regexWorkerHeapRequestMiBSchema,
			REA_CAPTURE_DECODER_OLD_GENERATION_MIB: captureDecoderOldGenerationMiBSchema,
			REA_CAPTURE_PACKET_JSON_EXPANSION_BYTES: capturePacketJsonExpansionBytesSchema,
			REA_JAVASCRIPT_MEMBER_MUTATION_ALIAS_STATES: javaScriptMemberMutationAliasStatesSchema,
			REA_BRIDGE_MAX_REQUEST_BYTES: bridgeMaxRequestBytesSchema,
			REA_BRIDGE_MAX_REPLY_BYTES: bridgeMaxReplyBytesSchema,
			REA_DEBUGGER_COMMAND_DEADLINE_MS: debuggerCommandDeadlineMsSchema,
			REA_DEBUGGER_MAX_COMMAND_OUTPUT_BYTES: debuggerMaxCommandOutputBytesSchema,
			REA_HOPPER_CALLER_SCAN_BUDGET_MS: providerStartupTimeoutSchema,
			REA_JEB_MCP_TIMEOUT_MS: providerStartupTimeoutSchema,
			REA_KUNA_PROJECT_TIMEOUT_MS: providerStartupTimeoutSchema,
			REA_KUNA_TIMEOUT_MS: providerStartupTimeoutSchema,
			REA_PWNTOOLS_MAX_INPUT_BYTES: pwntoolsInputBytesSchema,
			REA_PRODUCER_OUTPUT_BYTES: producerOutputBytesSchema,
			REA_WINDOWS_CHANGE_TIME_DRIFT_MS: windowsChangeTimeDriftMsSchema,
			REA_WINDOWS_CHANGE_TIME_SETTLE_POLL_MS: windowsChangeTimeSettlePollMsSchema,
			REA_WINDOWS_CHANGE_TIME_SETTLE_MAX_POLLS: windowsChangeTimeSettleMaxPollsSchema,
			REA_ZSTD_MAX_FRAMES: zstandardMaxFramesSchema,
			...YARA_SETTING_SEEDS,
			REA_AGENT_RESULT_BUDGET_BYTES: agentResultBudgetBytesSchema,
			REA_CLI_RETAINED_EVIDENCE_BYTES: cliRetainedEvidenceBytesSchema
		};
		launchAnalysisSetting = (id, environment) => {
			if (id === "native.matching_representation_bytes") {
				const parsed = parseNativeMatchingAllowance(environment);
				return parsed.ok ? ok({
					value: parsed.value.maximumBytes,
					source: parsed.value.source
				}) : parsed;
			}
			const definition = analysisSettingDefinition(id);
			const raw = definition.environment === undefined ? undefined : environment[definition.environment];
			if (raw === undefined) return ok({
				value: definition.defaultValue,
				source: "default"
			});
			const parsed = environmentSchemas[definition.environment]?.safeParse(raw);
			if (parsed?.success !== true) return err(new ConfigurationError(`Invalid ${definition.environment}`, { settings: [{
				setting: definition.environment,
				constraint: `Expected an integer from ${definition.minimum} to ${definition.maximum} ${definition.unit}`
			}] }));
			return ok({
				value: parsed.data,
				source: "setting"
			});
		};
		inspectAnalysisSettingSeeds = (environment, unresolvedSettings = new Set()) => Object.keys(ANALYSIS_SETTINGS).flatMap((key) => {
			const id = key;
			const definition = analysisSettingDefinition(id);
			if (definition.environment === undefined || unresolvedSettings.has(definition.environment)) return [];
			const parsed = launchAnalysisSetting(id, environment);
			return parsed.ok ? [] : parsed.error.settings;
		});
	})))();
}

export { DEFAULT_BRIDGE_MAX_REPLY, DEFAULT_REGEX_MATCHING_DEADLINE, DEFAULT_REGEX_WORKER_HEAP_REQUEST, REGEX_MATCHING_DEADLINE_SETTING, REGEX_WORKER_HEAP_REQUEST_SETTING, admitBridgeReplyLimit, bridgeReplyOversizeError, capturePacketJsonExpansionError, init_analysisSettings, init_bridgeMaxReplyBytes, init_capturePacketJsonExpansion, init_regexMatchingDeadline, init_regexWorkerHeapRequest, inspectAnalysisSettingSeeds, launchAnalysisSetting, regexMatchingDeadlineContinuingRecovery, regexMatchingDeadlineRecovery, regexWorkerHeapRequestContinuingRecovery, regexWorkerHeapRequestRecovery, resolveCapturePacketJsonExpansion, resolveRegexMatchingDeadline, resolveRegexWorkerHeapRequest };