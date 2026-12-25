import { t as __esmMin } from "./rolldown-runtime-2uK-DVrA.js";
import { $i as init_asarHeaderAdmission, Ji as init_asarListingAdmission, Yi as parseAsarListingAdmission, ea as parseAsarHeaderAdmission, na as init_optionalSetting, ta as defaultedNumberSettingParser } from "./resources-DRqLRL6Q.js";
import { Fn as init_configurationErrors, Mn as ConfigurationError } from "./appleBundleTypes-uuQCYmRH.js";
import { c as err, l as init_result, u as ok } from "./errorMessage-B_Z4p8KG.js";
import { an as currentAnalysisOperationSnapshot, ln as init_positiveDecimalInteger, on as currentAnalysisSettingOverride, sn as init_analysisOperationSnapshot, un as positiveDecimalIntegerSchema } from "./zstandardFrameWire-BY5jijya.js";
import { E as DEFAULT_NATIVE_MATCHING_REPRESENTATION_BYTES, J as MAXIMUM_NATIVE_MATCHING_REPRESENTATION_BYTES, L as MAXIMUM_CAPTURE_DECODER_OLD_GENERATION_MIB, _ as DEFAULT_GHIDRA_VALUE_FLOW_MAX_OPERATIONS, f as DEFAULT_GHIDRA_INSTRUCTION_SEARCH_MAX_INSTRUCTIONS, g as DEFAULT_GHIDRA_VALUE_FLOW_MAX_EDGES, lt as init_analysisResourceLimits } from "./analysisResourceLimits-8c5xlWq0.js";

// dist/config/captureDecoderHeap.js
var CAPTURE_DECODER_OLD_GENERATION_SETTING, DEFAULT_CAPTURE_DECODER_HEAP, captureDecoderHeapConstraint, captureDecoderOldGenerationMiBSchema, parseCaptureDecoderHeap, resolveCaptureDecoderHeap, captureDecoderHeapFacts, captureDecoderHeapRecovery, captureDecoderHeapContinuingRecovery;
function init_captureDecoderHeap() {
	return (init_captureDecoderHeap = __esmMin((() => {
		init_optionalSetting();
		init_analysisResourceLimits();
		init_positiveDecimalInteger();
		init_analysisOperationSnapshot();
		CAPTURE_DECODER_OLD_GENERATION_SETTING = "REA_CAPTURE_DECODER_OLD_GENERATION_MIB";
		DEFAULT_CAPTURE_DECODER_HEAP = {
			oldGenerationMiB: 192,
			source: "default"
		};
		captureDecoderHeapConstraint = `${CAPTURE_DECODER_OLD_GENERATION_SETTING} must be a decimal integer from ${String(8)} to ${String(MAXIMUM_CAPTURE_DECODER_OLD_GENERATION_MIB)} MiB; the default is ${String(192)} MiB. An old generation below the decoder's ${String(8)} MiB semi-space aborts Node during startup instead of enforcing a limit, and a larger value is refused.`;
		captureDecoderOldGenerationMiBSchema = positiveDecimalIntegerSchema(8, MAXIMUM_CAPTURE_DECODER_OLD_GENERATION_MIB, captureDecoderHeapConstraint);
		parseCaptureDecoderHeap = defaultedNumberSettingParser(CAPTURE_DECODER_OLD_GENERATION_SETTING, captureDecoderOldGenerationMiBSchema, captureDecoderHeapConstraint, DEFAULT_CAPTURE_DECODER_HEAP, (oldGenerationMiB) => ({
			oldGenerationMiB,
			source: "setting"
		}));
		resolveCaptureDecoderHeap = (environment) => {
			const override = currentAnalysisSettingOverride("capture.decoder_old_generation_mib");
			if (override !== undefined) return {
				oldGenerationMiB: override,
				source: "runtime"
			};
			const parsed = parseCaptureDecoderHeap(environment[CAPTURE_DECODER_OLD_GENERATION_SETTING]);
			if (!parsed.ok) throw parsed.error;
			return parsed.value;
		};
		captureDecoderHeapFacts = (heap) => [
			`The effective ${CAPTURE_DECODER_OLD_GENERATION_SETTING} value is ${String(heap.oldGenerationMiB)} MiB (source ${heap.source}; default ${String(192)} MiB, floor ${String(8)} MiB, maximum ${String(MAXIMUM_CAPTURE_DECODER_OLD_GENERATION_MIB)} MiB).`,
			`On Node.js the decoder passes --max-old-space-size=${String(heap.oldGenerationMiB)} and removes inherited NODE_OPTIONS, so additional host memory and NODE_OPTIONS do not raise this heap. The ${String(8)} MiB semi-space stays fixed.`,
			"On Bun the V8 flags are ignored. Windows limits the decoder's committed memory to this value plus a 512 MiB reserve. Other Bun hosts enforce no decoder heap limit."
		].join(" ");
		captureDecoderHeapRecovery = (heap) => [captureDecoderHeapFacts(heap), `Set ${CAPTURE_DECODER_OLD_GENERATION_SETTING} in the environment that starts the next REA invocation. It must be a decimal integer from ${String(8)} to ${String(MAXIMUM_CAPTURE_DECODER_OLD_GENERATION_MIB)}.`].join(" ");
		captureDecoderHeapContinuingRecovery = (heap) => [captureDecoderHeapFacts(heap), `Call update_analysis_settings with setting capture.decoder_old_generation_mib. It applies to the next decoder in this session. The launch seed remains ${CAPTURE_DECODER_OLD_GENERATION_SETTING}.`].join(" ");
	})))();
}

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

// dist/config/runtimeAnalysisSettings.js
var readRuntimeSetting, runtimeAnalysisConfig, runtimeAsarHeaderAdmission, runtimeCaptureDecoderHeap, runtimeNativeMatchingAllowance;
function init_runtimeAnalysisSettings() {
	return (init_runtimeAnalysisSettings = __esmMin((() => {
		init_analysisOperationSnapshot();
		init_configurationErrors();
		init_result();
		init_analysisResourceLimits();
		init_asarListingAdmission();
		init_asarHeaderAdmission();
		init_captureDecoderHeap();
		init_nativeMatchingAllowance();
		readRuntimeSetting = (read) => {
			try {
				return ok(read());
			} catch (cause) {
				if (cause instanceof ConfigurationError) return err(cause);
				throw cause;
			}
		};
		runtimeAnalysisConfig = (config, read) => {
			const deadline = config.regexMatchingDeadline;
			const heap = config.regexWorkerHeapRequest;
			const scan = config.hopperCallerScanBudget;
			const bridge = config.bridgeMaxRequestBytes;
			const bridgeReply = config.bridgeMaxReplyBytes;
			const overrides = () => (read === undefined ? currentAnalysisOperationSnapshot()?.overrides : read().overrides) ?? {};
			const admit = (id) => {
				const error = config.invalidRuntimeSeeds?.[id];
				if (error !== undefined) throw error;
			};
			const settingOverride = (id) => {
				const value = overrides()[id];
				if (value === undefined) admit(id);
				return value;
			};
			const numberOverride = (id) => {
				const value = settingOverride(id);
				if (value === null) admit(id);
				return value;
			};
			const bridgeLimit = (id, seed) => ({
				get maximumBytes() {
					return numberOverride(id) ?? seed.maximumBytes;
				},
				get source() {
					return settingOverride(id) === undefined ? seed.source : "runtime";
				}
			});
			return {
				...config,
				get ghidraStartupTimeoutMs() {
					return numberOverride("ghidra.startup_timeout_ms") ?? config.ghidraStartupTimeoutMs;
				},
				get hopperStartupTimeoutMs() {
					return numberOverride("hopper.startup_timeout_ms") ?? config.hopperStartupTimeoutMs;
				},
				get hopperStartupTimeoutSource() {
					return settingOverride("hopper.startup_timeout_ms") === undefined ? config.hopperStartupTimeoutSource : "runtime";
				},
				get ghidraDecompileTimeoutSeconds() {
					const value = settingOverride("ghidra.decompile_timeout_seconds");
					return value === null ? undefined : value ?? config.ghidraDecompileTimeoutSeconds;
				},
				get ghidraDecompileMaxPayloadMiB() {
					const value = settingOverride("ghidra.decompile_max_payload_mib");
					return value === null ? undefined : value ?? config.ghidraDecompileMaxPayloadMiB;
				},
				get ghidraValueFlowMaxOperations() {
					return numberOverride("ghidra.value_flow_max_operations") ?? config.ghidraValueFlowMaxOperations ?? 3e3;
				},
				get ghidraValueFlowMaxInputsPerOperation() {
					return numberOverride("ghidra.value_flow_max_inputs_per_operation") ?? config.ghidraValueFlowMaxInputsPerOperation ?? 64;
				},
				get ghidraValueFlowMaxEdges() {
					return numberOverride("ghidra.value_flow_max_edges") ?? config.ghidraValueFlowMaxEdges ?? 12e3;
				},
				get ghidraInstructionSearchMaxInstructions() {
					return numberOverride("ghidra.instruction_search_max_instructions") ?? config.ghidraInstructionSearchMaxInstructions ?? 1e6;
				},
				regexMatchingDeadline: {
					get deadlineMs() {
						return numberOverride("regex.matching_deadline_ms") ?? deadline.deadlineMs;
					},
					get source() {
						return settingOverride("regex.matching_deadline_ms") === undefined ? deadline.source : "runtime";
					}
				},
				regexWorkerHeapRequest: {
					get heapMiB() {
						return numberOverride("regex.worker_heap_request_mib") ?? heap.heapMiB;
					},
					get source() {
						return settingOverride("regex.worker_heap_request_mib") === undefined ? heap.source : "runtime";
					}
				},
				hopperCallerScanBudget: {
					...scan,
					get milliseconds() {
						return numberOverride("hopper.caller_scan_budget_ms") ?? scan.milliseconds;
					},
					get source() {
						return settingOverride("hopper.caller_scan_budget_ms") === undefined ? scan.source : "runtime";
					}
				},
				bridgeMaxRequestBytes: bridgeLimit("bridge.max_request_bytes", bridge),
				bridgeMaxReplyBytes: bridgeLimit("bridge.max_reply_bytes", bridgeReply)
			};
		};
		runtimeAsarHeaderAdmission = (environment, read) => {
			const parsed = parseAsarHeaderAdmission(environment.REA_ASAR_MAX_HEADER_BYTES);
			const listing = parseAsarListingAdmission(environment.REA_ASAR_MAX_LISTING_BYTES);
			const header = () => {
				const override = read?.().overrides["asar.max_header_bytes"] ?? currentAnalysisSettingOverride("asar.max_header_bytes");
				if (override !== undefined) return {
					maximumBytes: override,
					source: "runtime"
				};
				if (!parsed.ok) throw parsed.error;
				return parsed.value;
			};
			const expandedListing = () => {
				const override = read?.().overrides["asar.max_listing_bytes"] ?? currentAnalysisSettingOverride("asar.max_listing_bytes");
				if (override !== undefined) return {
					maximumBytes: override,
					source: "runtime"
				};
				if (!listing.ok) throw listing.error;
				return listing.value;
			};
			if (read === undefined) return {
				...header(),
				listing: expandedListing()
			};
			return {
				get maximumBytes() {
					return header().maximumBytes;
				},
				get source() {
					return header().source;
				},
				listing: {
					get maximumBytes() {
						return expandedListing().maximumBytes;
					},
					get source() {
						return expandedListing().source;
					}
				}
			};
		};
		runtimeCaptureDecoderHeap = (environment, read) => {
			const parsed = parseCaptureDecoderHeap(environment.REA_CAPTURE_DECODER_OLD_GENERATION_MIB);
			const effective = () => {
				const override = read?.().overrides["capture.decoder_old_generation_mib"] ?? currentAnalysisSettingOverride("capture.decoder_old_generation_mib");
				if (override !== undefined) return {
					oldGenerationMiB: override,
					source: "runtime"
				};
				if (!parsed.ok) throw parsed.error;
				return parsed.value;
			};
			if (read === undefined) return effective();
			return {
				get oldGenerationMiB() {
					return effective().oldGenerationMiB;
				},
				get source() {
					return effective().source;
				}
			};
		};
		runtimeNativeMatchingAllowance = (environment, read) => () => {
			const override = read?.().overrides["native.matching_representation_bytes"];
			return override === undefined ? parseNativeMatchingAllowance(environment) : ok({
				maximumBytes: override,
				source: "runtime"
			});
		};
	})))();
}

export { runtimeCaptureDecoderHeap as a, init_nativeMatchingAllowance as c, DEFAULT_CAPTURE_DECODER_HEAP as d, captureDecoderHeapContinuingRecovery as f, resolveCaptureDecoderHeap as g, init_captureDecoderHeap as h, runtimeAsarHeaderAdmission as i, nativeMatchingByteAllowance as l, captureDecoderOldGenerationMiBSchema as m, readRuntimeSetting as n, runtimeNativeMatchingAllowance as o, captureDecoderHeapRecovery as p, runtimeAnalysisConfig as r, DEFAULT_NATIVE_MATCHING_ALLOWANCE as s, init_runtimeAnalysisSettings as t, parseNativeMatchingAllowance as u };