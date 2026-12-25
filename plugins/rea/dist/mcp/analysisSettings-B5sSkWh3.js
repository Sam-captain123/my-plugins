import { t as __esmMin } from "./rolldown-runtime-2uK-DVrA.js";
import { $i as init_asarHeaderAdmission, Gi as windowsChangeTimeSettlePollMsSchema, Hi as init_windowsChangeTimeSettle, Ji as init_asarListingAdmission, Qi as asarMaxHeaderBytesSchema, Ui as windowsChangeTimeDriftMsSchema, Wi as windowsChangeTimeSettleMaxPollsSchema, qi as asarMaxListingBytesSchema } from "./resources-DRqLRL6Q.js";
import { _ as init_analysisErrorCore, l as AnalysisResourceConstraintError, w as sessionSettingConstraint } from "./analysisErrorCore-b9O9_YS5.js";
import { A as ANALYSIS_SETTINGS, Fn as init_configurationErrors, I as analysisSettingLimit, It as YARA_SETTING_BOUNDS, Lt as init_yaraMatches, Mn as ConfigurationError, N as analysisSettingDefinition, Q as ARTIFACT_MEMBER_COUNT_SETTING, R as init_analysisSettingDefinitions, Tt as init_artifactReaderLimits, rt as DEFAULT_ARTIFACT_MEMBER_COUNT, yt as MAXIMUM_ARTIFACT_READER_COUNT } from "./appleBundleTypes-uuQCYmRH.js";
import { c as err, l as init_result, u as ok } from "./errorMessage-B_Z4p8KG.js";
import { Qt as zstandardMaxFramesSchema, Yt as init_zstandardFrameAllowance, an as currentAnalysisOperationSnapshot, ln as init_positiveDecimalInteger, on as currentAnalysisSettingOverride, sn as init_analysisOperationSnapshot, un as positiveDecimalIntegerSchema } from "./zstandardFrameWire-BY5jijya.js";
import { G as MAXIMUM_GHIDRA_VALUE_FLOW_RECORDS, H as MAXIMUM_GHIDRA_INSTRUCTION_SEARCH_MAX_INSTRUCTIONS, R as MAXIMUM_CAPTURE_PACKET_JSON_EXPANSION_BYTES, V as MAXIMUM_GHIDRA_DECOMPILE_PAYLOAD_MIB, Y as MAXIMUM_PWNTOOLS_MAX_INPUT_BYTES, c as DEFAULT_CAPTURE_PACKET_JSON_EXPANSION_BYTES, lt as init_analysisResourceLimits, ot as MINIMUM_CAPTURE_PACKET_JSON_EXPANSION_BYTES } from "./analysisResourceLimits-8c5xlWq0.js";
import { i as providerStartupTimeoutSchema, n as ghidraDecompileTimeoutSchema, r as init_providerStartupTimeout } from "./providerStartupTimeout-BDt_3r0V.js";
import { E as regexMatchingDeadlineMsSchema, _ as init_regexWorkerHeapRequest, a as init_bridgeMaxReplyBytes, l as bridgeMaxRequestBytesSchema, p as init_bridgeMaxRequestBytes, r as bridgeMaxReplyBytesSchema, w as init_regexMatchingDeadline, y as regexWorkerHeapRequestMiBSchema } from "./bridgeMaxReplyBytes-mvvWn8gA.js";
import { c as init_nativeMatchingAllowance, h as init_captureDecoderHeap, m as captureDecoderOldGenerationMiBSchema, u as parseNativeMatchingAllowance } from "./runtimeAnalysisSettings-D5m2d9O2.js";
import { n as javaScriptMemberMutationAliasStatesSchema, t as init_javascriptMemberMutationAllowance } from "./javascriptMemberMutationAllowance-Cy4Jlf4n.js";
import { c as init_debuggerSessionLimits, i as debuggerMaxCommandOutputBytesSchema, t as debuggerCommandDeadlineMsSchema } from "./debuggerSessionLimits-B5PKkNNk.js";
import { G as agentResultBudgetBytesSchema, Q as init_pwntoolsResourceLimits, X as init_agentResultBudget, Z as PWNTOOLS_LIMITS, q as cliRetainedEvidenceBytesSchema } from "./artifactIntegrityPolicy-BlL3JkXd.js";

// dist/config/artifactMemberCount.js
var ZIP_MEMBER_COUNT_PARAMETER, CONSTRAINT$1, memberCountRecovery, artifactMemberCountSchema, runtimeArtifactMemberCount, operationZipMemberCount, zipMemberCountReason, zipMemberCountRefusal, zipMemberCountConstraint;
function init_artifactMemberCount() {
	return (init_artifactMemberCount = __esmMin((() => {
		init_positiveDecimalInteger();
		init_analysisErrorCore();
		init_analysisSettingDefinitions();
		init_analysisOperationSnapshot();
		init_artifactReaderLimits();
		init_configurationErrors();
		ZIP_MEMBER_COUNT_PARAMETER = "artifact_limits.zip.member_count";
		CONSTRAINT$1 = `REA_ARTIFACT_MEMBER_COUNT must be a decimal integer from 1 to ${String(MAXIMUM_ARTIFACT_READER_COUNT)} members; the default is ${String(DEFAULT_ARTIFACT_MEMBER_COUNT)}.`;
		memberCountRecovery = `On a running MCP session, call update_analysis_settings for ${ARTIFACT_MEMBER_COUNT_SETTING}, then retry. For CLI or future REA processes, correct REA_ARTIFACT_MEMBER_COUNT in the launch environment.`;
		artifactMemberCountSchema = positiveDecimalIntegerSchema(1, MAXIMUM_ARTIFACT_READER_COUNT, CONSTRAINT$1);
		runtimeArtifactMemberCount = (environment, read) => {
			const override = read?.().overrides["artifact.member_count"] ?? currentAnalysisSettingOverride("artifact.member_count");
			if (override !== undefined) return {
				value: override,
				source: "runtime"
			};
			const raw = environment.REA_ARTIFACT_MEMBER_COUNT;
			if (raw === undefined) return {
				value: DEFAULT_ARTIFACT_MEMBER_COUNT,
				source: "default"
			};
			const parsed = artifactMemberCountSchema.safeParse(raw);
			if (!parsed.success) throw new ConfigurationError(CONSTRAINT$1, {
				remediationAction: memberCountRecovery,
				settings: [{
					setting: "REA_ARTIFACT_MEMBER_COUNT",
					constraint: CONSTRAINT$1,
					update_mode: "runtime",
					pending_restart: false
				}]
			});
			return {
				value: parsed.data,
				source: "setting"
			};
		};
		operationZipMemberCount = (environment, read) => runtimeArtifactMemberCount(environment, read);
		zipMemberCountReason = (effectiveValue) => `ZIP admission reached ${ARTIFACT_MEMBER_COUNT_SETTING} at ${String(effectiveValue)} count. ${memberCountRecovery}`;
		zipMemberCountRefusal = (operation, resolved, cause) => sessionSettingConstraint(operation, "capacity", zipMemberCountReason(resolved.value), { member_count: resolved.value }, {
			...cause === undefined ? {} : { cause },
			limit: analysisSettingLimit(ARTIFACT_MEMBER_COUNT_SETTING, resolved.value, resolved.source)
		});
		zipMemberCountConstraint = (operation, cause, resolved) => {
			const limit = cause.readerLimit;
			if (limit?.parameter !== "artifact_limits.zip.member_count") return undefined;
			return zipMemberCountRefusal(operation, limit.effective_value === resolved.value ? resolved : {
				value: limit.effective_value,
				source: resolved.source
			}, cause);
		};
	})))();
}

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

// dist/config/pwntoolsInputLimit.js
var pwntoolsInputBytesSchema, CONSTRAINT, pwntoolsInputBytes;
function init_pwntoolsInputLimit() {
	return (init_pwntoolsInputLimit = __esmMin((() => {
		init_positiveDecimalInteger();
		init_analysisResourceLimits();
		init_analysisOperationSnapshot();
		init_pwntoolsResourceLimits();
		pwntoolsInputBytesSchema = positiveDecimalIntegerSchema(1, MAXIMUM_PWNTOOLS_MAX_INPUT_BYTES, "must be a positive decimal integer");
		CONSTRAINT = `REA_PWNTOOLS_MAX_INPUT_BYTES must be a decimal integer from 1 to ` + `${String(MAXIMUM_PWNTOOLS_MAX_INPUT_BYTES)} bytes, and REA never installs Python or packages.`;
		pwntoolsInputBytes = (environment) => {
			const override = currentAnalysisOperationSnapshot()?.overrides["pwntools.max_input_bytes"];
			if (override !== undefined) return {
				configured: true,
				bytes: override,
				source: "runtime"
			};
			const value = environment.REA_PWNTOOLS_MAX_INPUT_BYTES;
			if (value === undefined) return {
				configured: true,
				bytes: PWNTOOLS_LIMITS.input_bytes,
				source: "default"
			};
			const parsed = pwntoolsInputBytesSchema.safeParse(value);
			return parsed.success ? {
				configured: true,
				bytes: parsed.data,
				source: "setting"
			} : {
				configured: false,
				error: CONSTRAINT
			};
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

export { pwntoolsInputBytes as a, resolveCapturePacketJsonExpansion as c, operationZipMemberCount as d, runtimeArtifactMemberCount as f, zipMemberCountRefusal as h, init_pwntoolsInputLimit as i, ZIP_MEMBER_COUNT_PARAMETER as l, zipMemberCountReason as m, inspectAnalysisSettingSeeds as n, capturePacketJsonExpansionError as o, zipMemberCountConstraint as p, launchAnalysisSetting as r, init_capturePacketJsonExpansion as s, init_analysisSettings as t, init_artifactMemberCount as u };