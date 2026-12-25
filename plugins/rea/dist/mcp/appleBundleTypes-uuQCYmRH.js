import { t as __esmMin } from "./rolldown-runtime-2uK-DVrA.js";
import { F as AnalysisError, z as init_analysisErrorBase } from "./analysisErrorCore-b9O9_YS5.js";
import { n as init_errorMessage, t as errorMessage } from "./errorMessage-B_Z4p8KG.js";
import { $ as MAXIMUM_WINDOWS_CHANGE_TIME_SETTLE_POLL_MS, A as DEFAULT_ZSTD_MAX_FRAMES, B as MAXIMUM_DEBUGGER_MAX_COMMAND_OUTPUT_BYTES, C as DEFAULT_KUNA_FUNCTION_TIMEOUT_MS, D as DEFAULT_PWNTOOLS_MAX_INPUT_BYTES, E as DEFAULT_NATIVE_MATCHING_REPRESENTATION_BYTES, F as MAXIMUM_BRIDGE_MAX_REQUEST_BYTES, G as MAXIMUM_GHIDRA_VALUE_FLOW_RECORDS, H as MAXIMUM_GHIDRA_INSTRUCTION_SEARCH_MAX_INSTRUCTIONS, I as MAXIMUM_BROWSER_TIMELINE_RETAINED_BYTES, J as MAXIMUM_NATIVE_MATCHING_REPRESENTATION_BYTES, K as MAXIMUM_JAVASCRIPT_MEMBER_MUTATION_ALIAS_STATES, L as MAXIMUM_CAPTURE_DECODER_OLD_GENERATION_MIB, M as MAXIMUM_ASAR_MAX_HEADER_BYTES, N as MAXIMUM_ASAR_MAX_LISTING_BYTES, O as DEFAULT_REGEX_MATCHING_DEADLINE_MS, P as MAXIMUM_BRIDGE_MAX_REPLY_BYTES, Q as MAXIMUM_WINDOWS_CHANGE_TIME_SETTLE_MAX_POLLS, R as MAXIMUM_CAPTURE_PACKET_JSON_EXPANSION_BYTES, S as DEFAULT_JEB_MCP_TIMEOUT_MS, V as MAXIMUM_GHIDRA_DECOMPILE_PAYLOAD_MIB, X as MAXIMUM_REGEX_WORKER_HEAP_REQUEST_MIB, Y as MAXIMUM_PWNTOOLS_MAX_INPUT_BYTES, Z as MAXIMUM_WINDOWS_CHANGE_TIME_DRIFT_MS, _ as DEFAULT_GHIDRA_VALUE_FLOW_MAX_OPERATIONS, a as DEFAULT_BRIDGE_MAX_REPLY_BYTES, at as MINIMUM_BRIDGE_MAX_REQUEST_BYTES, b as DEFAULT_JADX_OPERATION_TIMEOUT_MS, c as DEFAULT_CAPTURE_PACKET_JSON_EXPANSION_BYTES, d as DEFAULT_DEBUGGER_MAX_COMMAND_OUTPUT_BYTES, et as MAXIMUM_ZSTD_MAX_FRAMES, f as DEFAULT_GHIDRA_INSTRUCTION_SEARCH_MAX_INSTRUCTIONS, g as DEFAULT_GHIDRA_VALUE_FLOW_MAX_EDGES, i as DEFAULT_ASAR_MAX_LISTING_BYTES, it as MINIMUM_BRIDGE_MAX_REPLY_BYTES, j as MAXIMUM_AGENT_RESULT_BUDGET_BYTES, k as DEFAULT_WINDOWS_CHANGE_TIME_DRIFT_MS, l as DEFAULT_CLI_RETAINED_EVIDENCE_BYTES, lt as init_analysisResourceLimits, m as DEFAULT_GHIDRA_STARTUP_TIMEOUT_MS, n as DEFAULT_AGENT_RESULT_BUDGET_BYTES, nt as MAX_NODE_TIMER_DELAY_MS, o as DEFAULT_BRIDGE_MAX_REQUEST_BYTES, ot as MINIMUM_CAPTURE_PACKET_JSON_EXPANSION_BYTES, r as DEFAULT_ASAR_MAX_HEADER_BYTES, rt as MINIMUM_AGENT_RESULT_BUDGET_BYTES, s as DEFAULT_BROWSER_TIMELINE_RETAINED_BYTES, tt as MAX_GHIDRA_DECOMPILE_TIMEOUT_SECONDS, u as DEFAULT_DEBUGGER_COMMAND_DEADLINE_MS, ut as timerDurationMsSchema, v as DEFAULT_HOPPER_CALLER_SCAN_BUDGET_MS, w as DEFAULT_KUNA_PROJECT_TIMEOUT_MS, x as DEFAULT_JAVASCRIPT_MEMBER_MUTATION_ALIAS_STATES, y as DEFAULT_HOPPER_STARTUP_TIMEOUT_MS, z as MAXIMUM_CLI_RETAINED_EVIDENCE_BYTES } from "./analysisResourceLimits-8c5xlWq0.js";
import { Dt as knownCoverageStatusSchema, H as absoluteLocalPathStringSchema, Tt as init_coverage, U as init_localPath } from "./jsonValue-CgKR-vlZ.js";
import { B as init_digests, U as init_sha256Hex, W as sha256Hex, z as digestSchema } from "./jsonSerialization-6957i1gK.js";
import { r as init_strictUtf8, t as decodeStrictUtf8 } from "./strictUtf8-bdAA0iEo.js";
import { z } from "zod";
import { constants } from "node:buffer";

// dist/domain/configurationErrors.js
var ConfigurationError, NO_TARGET_RECOVERY, NoBinaryOpenError, BinaryTargetError, readPermissionCode;
function init_configurationErrors() {
	return (init_configurationErrors = __esmMin((() => {
		init_analysisErrorBase();
		ConfigurationError = class extends AnalysisError {
			_tag = "ConfigurationError";
			settings;
			remediationAction;
			userMessage;
			constructor(message, options) {
				super(message, options);
				this.remediationAction = options?.remediationAction;
				this.userMessage = options?.userMessage;
				this.settings = (options?.settings ?? []).map((issue) => ({
					setting: issue.setting,
					constraint: issue.constraint,
					...issue.update_mode === undefined ? {} : { update_mode: issue.update_mode },
					...issue.pending_restart === undefined ? {} : { pending_restart: issue.pending_restart }
				}));
			}
		};
		NO_TARGET_RECOVERY = "No app is open. Ask the user which app to investigate, then call open_binary with its local path.";
		NoBinaryOpenError = class extends AnalysisError {
			_tag = "NoBinaryOpenError";
			/** Session admission's recovery, when it differs from the message. */
			remediationAction;
			constructor(remediationAction) {
				super(NO_TARGET_RECOVERY);
				this.remediationAction = remediationAction === "No app is open. Ask the user which app to investigate, then call open_binary with its local path." ? undefined : remediationAction;
			}
		};
		BinaryTargetError = class extends AnalysisError {
			path;
			reason;
			_tag = "BinaryTargetError";
			constraint;
			field;
			infoPlist;
			probedPaths;
			observedContent;
			remediationAction;
			/** The OS read-permission code of the cause, when the host denied access. */
			systemCode;
			constructor(path, reason, options) {
				super(`Cannot open artifact: ${reason}`, options);
				this.path = path;
				this.reason = reason;
				this.constraint = options?.constraint;
				this.field = options?.field;
				this.infoPlist = options?.infoPlist;
				this.probedPaths = options?.probedPaths;
				this.observedContent = options?.observedContent;
				this.remediationAction = options?.remediationAction;
				this.systemCode = readPermissionCode(options?.cause);
			}
		};
		readPermissionCode = (cause) => {
			const code = cause instanceof Error ? Reflect.get(cause, "code") : undefined;
			return code === "EACCES" || code === "EPERM" ? code : undefined;
		};
	})))();
}

// dist/domain/parameterBudget.js
var parameterBudgetSchema, parameterBudgetLimit, parameterBudgetLimitFor, parameterBudgetDefaultsFor;
function init_parameterBudget() {
	return (init_parameterBudget = __esmMin((() => {
		parameterBudgetSchema = (budget) => z.number().int().min(budget.minimum).max(budget.maximum).default(budget.default_value);
		parameterBudgetLimit = (parameter, budget, effectiveValue, requiredValue) => ({
			control_kind: "parameter",
			parameter,
			effective_value: effectiveValue,
			unit: budget.unit,
			minimum: budget.minimum,
			maximum: budget.maximum,
			default_value: budget.default_value,
			applies_at: "next_call",
			...typeof requiredValue === "number" ? { required_value: requiredValue } : {}
		});
		parameterBudgetLimitFor = (budgets) => (parameter, effectiveValue, requiredValue) => parameterBudgetLimit(parameter, budgets[parameter], effectiveValue, requiredValue);
		parameterBudgetDefaultsFor = (budgets) => (selected) => {
			const resolved = {};
			for (const key of Object.keys(budgets)) resolved[key] = selected?.[key] ?? budgets[key].default_value;
			return resolved;
		};
	})))();
}

// dist/domain/javascript/javascriptSemanticPrecision.js
var JAVASCRIPT_SEMANTIC_PRECISION_DEFAULTS, work, javaScriptSemanticPrecisionSchema, resolveJavaScriptSemanticPrecision;
function init_javascriptSemanticPrecision() {
	return (init_javascriptSemanticPrecision = __esmMin((() => {
		JAVASCRIPT_SEMANTIC_PRECISION_DEFAULTS = {
			primitive_candidates: 256,
			primitive_bytes: 1048576,
			expression_depth: 256,
			getter_expansions: 512,
			alias_selections: 512,
			wrapper_visits: 1e6,
			wrapper_depth: 128
		};
		work = z.number().int().min(1).max(Number.MAX_SAFE_INTEGER);
		javaScriptSemanticPrecisionSchema = z.strictObject({
			primitive_candidates: work.exactOptional(),
			primitive_bytes: work.exactOptional().describe(`Conservative JSON string-payload allowance per evaluated candidate set; default ${String(JAVASCRIPT_SEMANTIC_PRECISION_DEFAULTS.primitive_bytes)}. Admission charges six bytes per UTF-16 code unit plus quotes before creating concatenated strings, so ordinary ASCII can exhaust this estimate before its actual JSON encoding reaches the selected byte count. Independent of graph, checkpoint and worker-transfer budgets.`),
			expression_depth: work.exactOptional(),
			getter_expansions: work.exactOptional(),
			alias_selections: work.exactOptional(),
			wrapper_visits: work.exactOptional(),
			wrapper_depth: work.exactOptional()
		});
		resolveJavaScriptSemanticPrecision = (input) => input === undefined ? JAVASCRIPT_SEMANTIC_PRECISION_DEFAULTS : {
			...JAVASCRIPT_SEMANTIC_PRECISION_DEFAULTS,
			...input
		};
	})))();
}

// dist/domain/javascript/javascriptAnalysisResourceControls.js
var JAVASCRIPT_STATIC_FACT_BYTES, JAVASCRIPT_ANALYSIS_TRANSFER_RECORD_BYTES, JAVASCRIPT_ANALYSIS_RESOURCE_DEFAULTS, JAVASCRIPT_WORKER_HEAP_MIB_MINIMUM, JAVASCRIPT_WORKER_HEAP_MIB_MAXIMUM, JAVASCRIPT_SEMANTIC_ITEM_MAXIMUM, HEAP_DOES_NOT_RAISE, javaScriptWorkerHeapRemediation, JAVASCRIPT_PARENT_HEAP_NODE_OPTIONS, JAVASCRIPT_PARENT_RESULT_BUDGET_REMEDIATION, JAVASCRIPT_PARENT_CHECKPOINT_HEAP_REMEDIATION, javaScriptWorkerHeapExhaustionRecovery, semanticControl, semanticAdjustment, javaScriptSemanticCeilingCoverage, javaScriptAnalysisCoverageLimits, javaScriptAnalysisResourceControlsSchema;
function init_javascriptAnalysisResourceControls() {
	return (init_javascriptAnalysisResourceControls = __esmMin((() => {
		init_analysisResourceLimits();
		init_parameterBudget();
		init_javascriptSemanticPrecision();
		JAVASCRIPT_STATIC_FACT_BYTES = 8 * 1024 * 1024;
		JAVASCRIPT_ANALYSIS_TRANSFER_RECORD_BYTES = 8 * 1024 * 1024;
		JAVASCRIPT_ANALYSIS_RESOURCE_DEFAULTS = {
			heapMb: 1024,
			timeoutMs: 3e5,
			semanticNodes: 1e5,
			semanticNodesPerFile: 2e4,
			semanticUnknowns: 1e5,
			semanticUnknownsPerFile: 2e4
		};
		JAVASCRIPT_WORKER_HEAP_MIB_MINIMUM = 128;
		JAVASCRIPT_WORKER_HEAP_MIB_MAXIMUM = 16384;
		JAVASCRIPT_SEMANTIC_ITEM_MAXIMUM = 1e6;
		HEAP_DOES_NOT_RAISE = "Raising max_heap_mb does not raise the parent result budget, transfer record or transfer file byte ceilings, the CLI/MCP process heap, or fixed parser limits.";
		javaScriptWorkerHeapRemediation = (heapMb) => {
			const bounds = `an integer from ${String(128)} to ${String(JAVASCRIPT_WORKER_HEAP_MIB_MAXIMUM)} (default ${String(JAVASCRIPT_ANALYSIS_RESOURCE_DEFAULTS.heapMb)} MiB)`;
			const adjustment = heapMb >= 16384 ? `max_heap_mb is already ${String(heapMb)} MiB, the maximum ${String(JAVASCRIPT_WORKER_HEAP_MIB_MAXIMUM)}. Do not increase it further.` : `Increase max_heap_mb, ${bounds}.`;
			return `${adjustment} The effective worker heap for this analysis is ${String(heapMb)} MiB. A changed max_heap_mb applies on the next analysis, which starts a new worker. It does not change a worker that is already running, and it does not require restarting the REA server. ${HEAP_DOES_NOT_RAISE} On Bun, V8 heap flags are ignored: Windows limits the analyzer's committed memory to max_heap_mb plus a 512 MiB reserve, and other Bun hosts enforce no analyzer heap limit.`;
		};
		JAVASCRIPT_PARENT_HEAP_NODE_OPTIONS = "On Node, set NODE_OPTIONS (for example --max-old-space-size=<MiB>) in the environment that starts the CLI or MCP server, then restart that process,";
		JAVASCRIPT_PARENT_RESULT_BUDGET_REMEDIATION = `This limit belongs to the parent result budget. That budget follows the parent V8 heap limit. Increasing max_heap_mb does not raise it. ${JAVASCRIPT_PARENT_HEAP_NODE_OPTIONS} to raise the parent heap and this budget. Use the retained static facts or analyze fewer source files.`;
		JAVASCRIPT_PARENT_CHECKPOINT_HEAP_REMEDIATION = `This limit belongs to the parent process heap. Increasing max_heap_mb does not raise it. max_heap_mb changes only the isolated analyzer, on the next analysis, by starting a new worker. ${JAVASCRIPT_PARENT_HEAP_NODE_OPTIONS} to raise the parent heap and admit this checkpoint.`;
		javaScriptWorkerHeapExhaustionRecovery = (input) => {
			if (input.heapFlagsEnforced) return {
				reason: `Owned JavaScript worker exhausted its ${String(input.heapMb)} MiB V8 old-space heap (max_heap_mb) while analyzing ${input.path} during ${input.phase}`,
				remediationAction: javaScriptWorkerHeapRemediation(input.heapMb)
			};
			return {
				reason: `Owned JavaScript worker ran out of memory while analyzing ${input.path} during ${input.phase}. Bun ignores the V8 old-space flag, so this exit is not the configured max_heap_mb limit of ${String(input.heapMb)} MiB.`,
				remediationAction: "Bun ignores V8 heap flags, so raising max_heap_mb does not change this exit. Windows limits the analyzer's committed memory to max_heap_mb plus a 512 MiB reserve and reports that separately as a process memory limit. Other Bun hosts enforce no analyzer heap limit. Reduce the analysis instead of increasing max_heap_mb."
			};
		};
		semanticControl = {
			nodes: {
				total: "max_semantic_nodes",
				perFile: "max_semantic_nodes_per_file",
				ceiling: "semantic_graph_node_ceiling",
				fileCeiling: "semantic_graph_file_node_ceiling",
				totalDefault: JAVASCRIPT_ANALYSIS_RESOURCE_DEFAULTS.semanticNodes,
				perFileDefault: JAVASCRIPT_ANALYSIS_RESOURCE_DEFAULTS.semanticNodesPerFile,
				doesNotRaise: "max_semantic_unknowns, max_heap_mb, transfer ceilings, or the parent result budget"
			},
			unknowns: {
				total: "max_semantic_unknowns",
				perFile: "max_semantic_unknowns_per_file",
				ceiling: "semantic_graph_unknown_ceiling",
				fileCeiling: "semantic_graph_file_unknown_ceiling",
				totalDefault: JAVASCRIPT_ANALYSIS_RESOURCE_DEFAULTS.semanticUnknowns,
				perFileDefault: JAVASCRIPT_ANALYSIS_RESOURCE_DEFAULTS.semanticUnknownsPerFile,
				doesNotRaise: "max_semantic_nodes, max_heap_mb, transfer ceilings, or the parent result budget"
			}
		};
		semanticAdjustment = (name, value, fallback) => value >= 1e6 ? `${name} is already ${String(value)}, the maximum ${String(JAVASCRIPT_SEMANTIC_ITEM_MAXIMUM)}. Do not increase it further.` : `${name} is ${String(value)} (default ${String(fallback)}; an integer from 1 to ${String(JAVASCRIPT_SEMANTIC_ITEM_MAXIMUM)})`;
		javaScriptSemanticCeilingCoverage = (kind, total, perFile, reached) => {
			const control = semanticControl[kind];
			const limits = [
				{
					name: control.ceiling,
					value: total,
					unit: "items"
				},
				{
					name: control.fileCeiling,
					value: perFile,
					unit: "items"
				},
				{
					name: control.total,
					value: total,
					unit: "items"
				},
				{
					name: control.perFile,
					value: perFile,
					unit: "items"
				}
			];
			const reachedControls = [...reached.total ? [{
				name: control.total,
				value: total,
				fallback: control.totalDefault
			}] : [], ...reached.perFile ? [{
				name: control.perFile,
				value: perFile,
				fallback: control.perFileDefault
			}] : []];
			if (reachedControls.length === 0) throw new RangeError("Semantic ceiling coverage requires a ceiling that stopped retention");
			const reachedText = reachedControls.map((item) => semanticAdjustment(item.name, item.value, item.fallback)).join(" and ");
			const names = reachedControls.map((item) => item.name).join(" and ");
			const raising = reachedControls.length === 1 ? "Raising it" : "Raising them";
			const limitation = `Semantic ${kind === "nodes" ? "node" : "unknown"} retention reached ${reachedText}. Set ${names} on the next analyze_javascript_application call; coverage.controls records ${reachedControls.length === 1 ? "it" : "them"}. The change applies to that next analysis and does not restart the worker or the REA server. ${raising} does not raise ${control.doesNotRaise}. Coverage reports the same effective values as ${control.ceiling} and ${control.fileCeiling}.`;
			const controls = reachedControls.map((item) => parameterBudgetLimit(item.name, {
				unit: "count",
				minimum: 1,
				maximum: JAVASCRIPT_SEMANTIC_ITEM_MAXIMUM,
				default_value: item.fallback
			}, item.value));
			return {
				limits,
				controls,
				limitation
			};
		};
		javaScriptAnalysisCoverageLimits = (limits) => {
			const result = [];
			for (const key of [
				"worker_heap_limit_bytes",
				"worker_process_memory_limit_bytes",
				"worker_timeout_ms",
				"parent_result_budget_bytes",
				"parent_available_result_budget_bytes",
				"semantic_result_budget_bytes",
				"transfer_record_bytes",
				"transfer_file_bytes"
			]) {
				const value = limits?.[key];
				if (typeof value !== "number" || !Number.isSafeInteger(value) || value < 0) continue;
				result.push({
					name: `javascript_analysis_${key}`,
					value,
					unit: key.endsWith("_ms") ? "milliseconds" : "bytes"
				});
			}
			return result;
		};
		javaScriptAnalysisResourceControlsSchema = z.strictObject({
			semantic_analysis: z.enum(["complete", "structure-only"]).optional().describe("complete (default) parses, static-analyzes and semantic-analyzes every selected source. structure-only returns static and application-graph facts without semantic analysis: no semantic IR, semantic graph or semantic traces are produced, which bounds large-application analysis time and retention; request complete analysis of selected sources afterwards for semantic detail."),
			semantic_precision: javaScriptSemanticPrecisionSchema.optional().describe(`Per-source evaluator budgets. Omitted fields preserve defaults: ${Object.entries(JAVASCRIPT_SEMANTIC_PRECISION_DEFAULTS).map(([name, value]) => `${name} ${String(value)}`).join(", ")}. Raising these does not raise graph retention, worker memory, transfer or parent result budgets; cyclic and unsupported values remain unknown.`),
			max_semantic_nodes: z.number().int().min(1).max(JAVASCRIPT_SEMANTIC_ITEM_MAXIMUM).optional().describe("Maximum retained semantic nodes across the application; defaults to 100000. Worker heap and parent result admission remain enforced."),
			max_semantic_nodes_per_file: z.number().int().min(1).max(JAVASCRIPT_SEMANTIC_ITEM_MAXIMUM).optional().describe("Maximum retained semantic nodes per source file; defaults to 20000, additionally bounded by max_semantic_nodes and memory/transfer limits."),
			max_semantic_unknowns: z.number().int().min(1).max(JAVASCRIPT_SEMANTIC_ITEM_MAXIMUM).optional().describe("Maximum retained semantic unknown records across the application; defaults to 100000. Omitted emission occurrences are counted by family and reason."),
			max_semantic_unknowns_per_file: z.number().int().min(1).max(JAVASCRIPT_SEMANTIC_ITEM_MAXIMUM).optional().describe("Maximum retained semantic unknown records per source file; defaults to 20000, additionally bounded by max_semantic_unknowns and memory/transfer limits."),
			max_heap_mb: z.number().int().min(128).max(JAVASCRIPT_WORKER_HEAP_MIB_MAXIMUM).optional().describe("Maximum V8 old-space heap in MiB for the isolated JavaScript source analyzer; defaults to 1024. This does not change the CLI/MCP process heap. When REA runs on Bun, which ignores V8 heap flags, Windows instead limits the analyzer's committed memory to this budget plus a 512 MiB runtime reserve; other Bun hosts enforce no limit."),
			analysis_timeout_ms: timerDurationMsSchema.optional().describe("Maximum startup, analysis and transfer time per JavaScript source, in milliseconds; defaults to 300000. On timeout, return collected partial Evidence and stop the analysis.")
		});
	})))();
}

// dist/domain/wasm/wasmInterface.js
var kind, valueType, limit, signature, wasmInterfaceSchema, DEFAULT_WASM_INTERFACE_REPRESENTATION_BYTES, MAX_WASM_INTERFACE_REPRESENTATION_BYTES, WASM_INTERFACE_BYTE_BUDGET, wasmInterfaceByteBudgetLimit, wasmInterfaceByteBudgetSchema, wasmInterfaceEntryRepresentationBytes;
function init_wasmInterface() {
	return (init_wasmInterface = __esmMin((() => {
		init_coverage();
		init_parameterBudget();
		kind = z.enum([
			"func",
			"table",
			"memory",
			"global",
			"tag",
			"unknown"
		]);
		valueType = z.enum([
			"i32",
			"i64",
			"f32",
			"f64",
			"v128",
			"funcref",
			"externref"
		]);
		limit = z.string().regex(/^(?:0|[1-9][0-9]*)$/u);
		signature = z.discriminatedUnion("kind", [
			z.object({
				kind: z.literal("func"),
				params: z.array(valueType),
				results: z.array(valueType)
			}),
			z.object({
				kind: z.literal("tag"),
				params: z.array(valueType),
				results: z.array(valueType)
			}),
			z.object({
				kind: z.literal("table"),
				element: z.enum(["funcref", "externref"]),
				address_type: z.enum(["i32", "i64"]),
				minimum: limit,
				maximum: limit.nullable(),
				shared: z.boolean()
			}),
			z.object({
				kind: z.literal("memory"),
				page_size: limit,
				address_type: z.enum(["i32", "i64"]),
				minimum: limit,
				maximum: limit.nullable(),
				shared: z.boolean()
			}),
			z.object({
				kind: z.literal("global"),
				value_type: valueType,
				mutable: z.boolean()
			})
		]);
		wasmInterfaceSchema = z.object({
			state: knownCoverageStatusSchema,
			entries: z.array(z.object({
				direction: z.enum(["import", "export"]),
				module: z.string().nullable(),
				name: z.string(),
				kind,
				index: z.int().nonnegative().max(0xffffffff).nullable(),
				signature: signature.nullable(),
				wat_form: z.string(),
				issue: z.string().nullable()
			}).superRefine((entry, context) => {
				if (entry.direction === "export" && entry.module !== null || entry.direction === "import" && entry.module === null) context.addIssue({
					code: "custom",
					message: "Interface direction does not match module-name presence"
				});
				if (entry.signature !== null && entry.signature.kind !== entry.kind) context.addIssue({
					code: "custom",
					message: "Interface kind does not match its typed signature"
				});
			})),
			issues: z.array(z.string())
		});
		DEFAULT_WASM_INTERFACE_REPRESENTATION_BYTES = 32 * 1024 * 1024;
		MAX_WASM_INTERFACE_REPRESENTATION_BYTES = constants.MAX_STRING_LENGTH;
		WASM_INTERFACE_BYTE_BUDGET = {
			minimum: 1,
			maximum: MAX_WASM_INTERFACE_REPRESENTATION_BYTES,
			default_value: DEFAULT_WASM_INTERFACE_REPRESENTATION_BYTES,
			unit: "bytes"
		};
		wasmInterfaceByteBudgetLimit = (effectiveValue) => parameterBudgetLimit("max_interface_bytes", WASM_INTERFACE_BYTE_BUDGET, effectiveValue);
		wasmInterfaceByteBudgetSchema = z.number().int().min(WASM_INTERFACE_BYTE_BUDGET.minimum).max(WASM_INTERFACE_BYTE_BUDGET.maximum).exactOptional().describe(`Typed interface representation admission in bytes (default ${String(WASM_INTERFACE_BYTE_BUDGET.default_value)}, range ${String(WASM_INTERFACE_BYTE_BUDGET.minimum)}..${String(WASM_INTERFACE_BYTE_BUDGET.maximum)}; maximum follows the runtime string ceiling). Applies on the next inspection or comparison without restart. Raising this does not restore facts omitted from previously produced partial Evidence; inspect again with a larger producer budget first.`);
		wasmInterfaceEntryRepresentationBytes = (entry) => {
			let bytes = 1024 + [
				entry.module,
				entry.name,
				entry.wat_form,
				entry.issue
			].reduce((sum, value) => sum + (value?.length ?? 0) * 6, 0);
			const signature = entry.signature;
			if (signature?.kind === "func" || signature?.kind === "tag") bytes += (signature.params.length + signature.results.length) * 16;
			else if (signature !== null) {
				for (const value of Object.values(signature)) if (typeof value === "string") bytes += value.length * 6;
			}
			return bytes;
		};
	})))();
}

// dist/domain/wasm/wasmArtifact.js
var WABT_VERSION, WABT_ACCEPTED_RANGE, WABT_RELEASE_LINE, WABT_MINIMUM_PATCH, WABT_SOURCE_COMMIT, wabtReleaseBanner, digest, artifact, DEFAULT_WASM_COMMAND_TIMEOUT_MS, DEFAULT_WASM_ARTIFACT_PATHS, MAX_WASM_ARTIFACT_PATHS, WASM_RESOURCE_DEFAULTS, WASM_RESOURCE_MAXIMUMS, byteBudget, wasmArtifactPathsSchema, inspectWasmArtifactInputSchema, wasmResourceLimits, wasmArtifactSchema, wasmArtifactMatchesSubject;
function init_wasmArtifact() {
	return (init_wasmArtifact = __esmMin((() => {
		init_analysisResourceLimits();
		init_wasmInterface();
		init_coverage();
		init_localPath();
		init_sha256Hex();
		WABT_VERSION = "1.0.42";
		WABT_ACCEPTED_RANGE = `>=${WABT_VERSION} <1.1.0`;
		WABT_RELEASE_LINE = `WABT ${WABT_ACCEPTED_RANGE} (verified with ${WABT_VERSION})`;
		WABT_MINIMUM_PATCH = Number(WABT_VERSION.split(".")[2]);
		WABT_SOURCE_COMMIT = "ff0ef7e0009402740c805a9744c09b05be063e48";
		wabtReleaseBanner = z.string().regex(/^1\.0\.\d+$/u).refine((release) => Number(release.split(".")[2]) >= WABT_MINIMUM_PATCH, { message: `Expected one admitted WABT banner (^1.0.${String(WABT_MINIMUM_PATCH)})` });
		digest = z.string().regex(/^[a-f0-9]{64}$/);
		artifact = z.strictObject({
			path: z.string().min(1),
			sha256: digest,
			bytes: z.int().nonnegative()
		});
		DEFAULT_WASM_COMMAND_TIMEOUT_MS = 3e4;
		DEFAULT_WASM_ARTIFACT_PATHS = 16;
		MAX_WASM_ARTIFACT_PATHS = 0xffffffff;
		WASM_RESOURCE_DEFAULTS = {
			inputBytes: 8 * 1024 * 1024,
			toolBytes: 64 * 1024 * 1024,
			outputBytes: 32 * 1024 * 1024
		};
		WASM_RESOURCE_MAXIMUMS = {
			inputBytes: Math.min(constants.MAX_LENGTH, constants.MAX_STRING_LENGTH),
			toolBytes: constants.MAX_LENGTH,
			outputBytes: constants.MAX_STRING_LENGTH
		};
		byteBudget = (name, defaultValue, maximum) => z.number().int().min(1).max(maximum).exactOptional().describe(`${name} in bytes (default ${String(defaultValue)}; maximum ${String(maximum)}, the runtime representation limit). Applies to the next inspection; no restart. Does not raise the other byte budgets, command deadline, client receive budget or available host memory.`);
		wasmArtifactPathsSchema = (pathSchema = absoluteLocalPathStringSchema) => z.array(pathSchema);
		inspectWasmArtifactInputSchema = z.strictObject({
			path: absoluteLocalPathStringSchema.describe("Absolute selected local WASM artifact path"),
			glue_paths: wasmArtifactPathsSchema().default([]),
			candidate_paths: wasmArtifactPathsSchema().default([]),
			max_artifact_paths: z.number().int().min(1).max(MAX_WASM_ARTIFACT_PATHS).exactOptional().describe(`Maximum paths in each auxiliary glue/candidate selection (default ${String(16)}, range 1..${String(MAX_WASM_ARTIFACT_PATHS)}, the runtime Array-length ceiling). Admission occurs before reading files or starting WABT. Applies to the next inspection without restart; byte budgets remain independent.`),
			max_interface_bytes: wasmInterfaceByteBudgetSchema,
			max_input_bytes: byteBudget("Maximum bytes per selected module, candidate or glue file", WASM_RESOURCE_DEFAULTS.inputBytes, WASM_RESOURCE_MAXIMUMS.inputBytes),
			max_tool_bytes: byteBudget("Maximum bytes per caller-supplied WABT executable", WASM_RESOURCE_DEFAULTS.toolBytes, WASM_RESOURCE_MAXIMUMS.toolBytes),
			max_output_bytes: byteBudget("Combined retained stdout/stderr per WABT command", WASM_RESOURCE_DEFAULTS.outputBytes, WASM_RESOURCE_MAXIMUMS.outputBytes),
			command_timeout_ms: timerDurationMsSchema.exactOptional().describe(`Deadline in milliseconds for each WABT version/analysis command (default ${String(DEFAULT_WASM_COMMAND_TIMEOUT_MS)}), not the whole inspection. Allow additional client time for all commands, file checks and cleanup. Does not raise max_input_bytes, max_tool_bytes or max_output_bytes.`)
		});
		wasmResourceLimits = (input) => ({
			inputBytes: input.max_input_bytes ?? WASM_RESOURCE_DEFAULTS.inputBytes,
			toolBytes: input.max_tool_bytes ?? WASM_RESOURCE_DEFAULTS.toolBytes,
			outputBytes: input.max_output_bytes ?? WASM_RESOURCE_DEFAULTS.outputBytes
		});
		wasmArtifactSchema = z.strictObject({
			artifact,
			validation: z.literal("valid"),
			sections: z.array(z.strictObject({
				kind: z.string().min(1),
				start: z.int().nonnegative(),
				end: z.int().nonnegative(),
				bytes: z.int().nonnegative(),
				description: z.string()
			})),
			interface: wasmInterfaceSchema.exactOptional(),
			imports: z.array(z.string()),
			exports: z.array(z.string()),
			debug_name_metadata: z.enum([
				"unknown",
				"not-present",
				"complete",
				"uninterpretable"
			]).default("unknown"),
			custom_section_warnings: z.array(z.strictObject({
				tool: z.enum([
					"wasm-validate",
					"wasm-objdump",
					"wasm2wat"
				]),
				text: z.string().min(1)
			})).nullable().default(null),
			headers: z.string(),
			details: z.string(),
			wat: z.strictObject({
				text: z.string().min(1),
				sha256: digest,
				representation: z.literal("decoded-wat")
			}),
			tool_profile: z.strictObject({
				source: z.literal("https://github.com/WebAssembly/wabt"),
				release: wabtReleaseBanner,
				/**
				* Names the verified upstream revision only when that release is what
				* ran; a caller-supplied newer 1.0.x build has no revision REA knows, so
				* the field is null rather than a claim about a build that did not run.
				*/
				source_commit: z.literal(WABT_SOURCE_COMMIT).nullable(),
				commands: z.array(z.strictObject({
					tool: z.enum([
						"wasm-validate",
						"wasm-objdump",
						"wasm2wat"
					]),
					path: z.string().min(1),
					sha256: digest,
					version_banner: z.string(),
					arguments: z.array(z.string())
				})).length(3),
				timeout_ms: z.int().positive(),
				output_budget_bytes: z.int().positive()
			}),
			candidates: z.array(artifact),
			glue: z.array(z.strictObject({
				artifact,
				parse_status: z.enum([...knownCoverageStatusSchema.options, "failed"]),
				references: z.array(z.strictObject({
					value: z.string(),
					line: z.int().positive(),
					column: z.int().nonnegative(),
					candidate_paths: z.array(z.string()),
					association: z.enum([
						"local-path-candidate",
						"basename-candidates",
						"unresolved"
					]),
					evidence_kind: z.literal("static-literal")
				}))
			})),
			runtime_execution: z.literal("not-performed"),
			network_fetch: z.literal("not-performed"),
			limitations: z.array(z.string())
		}).superRefine((value, context) => {
			if (sha256Hex(value.wat.text) !== value.wat.sha256) context.addIssue({
				code: "custom",
				path: ["wat", "sha256"],
				message: "Decoded WAT digest does not match its UTF-8 text."
			});
			const selected = value.candidates[0];
			if (selected?.path !== value.artifact.path || selected.sha256 !== value.artifact.sha256 || selected.bytes !== value.artifact.bytes) context.addIssue({
				code: "custom",
				path: ["candidates"],
				message: "Selected candidate does not match artifact identity."
			});
			const tolerantCustomSections = value.tool_profile.commands[0]?.arguments.includes("--ignore-custom-section-errors");
			const releaseVersion = value.tool_profile.release;
			if (value.tool_profile.source_commit !== null && releaseVersion !== "1.0.42") context.addIssue({
				code: "custom",
				path: ["tool_profile", "source_commit"],
				message: "The known WABT source revision applies only to its verified release; other releases require an unknown source commit."
			});
			for (const [index, command] of value.tool_profile.commands.entries()) {
				const expected = [
					"wasm-validate",
					"wasm-objdump",
					"wasm2wat"
				][index];
				const argumentsExpected = command.tool === "wasm-objdump" ? [
					"-h",
					"-x",
					"module.wasm"
				] : tolerantCustomSections ? [
					"--enable-all",
					"--ignore-custom-section-errors",
					"module.wasm"
				] : ["--enable-all", "module.wasm"];
				if (command.tool !== expected || command.version_banner.trim() !== releaseVersion || JSON.stringify(command.arguments) !== JSON.stringify(argumentsExpected)) context.addIssue({
					code: "custom",
					path: [
						"tool_profile",
						"commands",
						index
					],
					message: "Unexpected WABT command profile."
				});
			}
			for (const [index, section] of value.sections.entries()) if (section.end > value.artifact.bytes || section.end - section.start !== section.bytes) context.addIssue({
				code: "custom",
				path: ["sections", index],
				message: "Section range does not match selected artifact bytes."
			});
		});
		wasmArtifactMatchesSubject = (artifact, subject) => subject != null && subject.sha256 === artifact.sha256 && subject.format === "file";
	})))();
}

// dist/domain/artifactReportSource.js
var artifactReportSourceSchema;
function init_artifactReportSource() {
	return (init_artifactReportSource = __esmMin((() => {
		init_digests();
		artifactReportSourceSchema = (bytes) => z.strictObject({
			path: z.string().min(1),
			sha256: digestSchema,
			bytes
		});
	})))();
}

// dist/domain/yara/yaraMatches.js
var INSPECT_YARA_MATCHES_OPERATION, YARA_IMPLEMENTATIONS, YARA_SETTING_BOUNDS, YARA_FILE_BYTES, MAX_YARA_RULE_FILES, yaraFileBytesLimit, settingParameter, inspectYaraMatchesInputSchema, nonnegativeSafeInteger, fileIdentity, yaraMetaSchema, yaraStringMatchSchema, yaraRuleMatchSchema, settingSource, effectiveLimit, yaraMatchesSchema;
function init_yaraMatches() {
	return (init_yaraMatches = __esmMin((() => {
		init_analysisResourceLimits();
		init_coverage();
		init_artifactReportSource();
		init_localPath();
		INSPECT_YARA_MATCHES_OPERATION = "inspect_yara_matches";
		YARA_IMPLEMENTATIONS = ["yara", "yara-x"];
		YARA_SETTING_BOUNDS = {
			command_timeout_ms: {
				minimum: 1,
				maximum: MAX_NODE_TIMER_DELAY_MS,
				default_value: 6e4
			},
			max_output_bytes: {
				minimum: 4096,
				maximum: 1024 * 1024 * 1024,
				default_value: 64 * 1024 * 1024
			},
			max_matches: {
				minimum: 1,
				maximum: 1e5,
				default_value: 256
			}
		};
		YARA_FILE_BYTES = {
			minimum: 1,
			maximum: 64 * 1024 * 1024 * 1024,
			default_value: 2 * 1024 * 1024 * 1024
		};
		MAX_YARA_RULE_FILES = 64;
		yaraFileBytesLimit = (effectiveValue, requiredValue) => ({
			control_kind: "parameter",
			parameter: "max_file_bytes",
			effective_value: effectiveValue,
			unit: "bytes",
			...YARA_FILE_BYTES,
			applies_at: "next_call",
			...requiredValue === undefined ? {} : { required_value: requiredValue }
		});
		settingParameter = (name, description) => z.number().int().min(YARA_SETTING_BOUNDS[name].minimum).max(YARA_SETTING_BOUNDS[name].maximum).exactOptional().describe(`${description} (default ${String(YARA_SETTING_BOUNDS[name].default_value)}, range ${String(YARA_SETTING_BOUNDS[name].minimum)}..${String(YARA_SETTING_BOUNDS[name].maximum)}). Overrides yara.${name} for this call.`);
		inspectYaraMatchesInputSchema = z.strictObject({
			path: absoluteLocalPathStringSchema.describe("Absolute path to the local file to scan; it is read, never executed"),
			rule_paths: z.array(absoluteLocalPathStringSchema).min(1).max(64).describe(`Absolute paths to YARA rule source files, compiled together in this order (at most ${String(64)})`),
			fast_scan: z.boolean().exactOptional().describe("Pass yara --fast-scan: stop at the first match of each string, so string match counts are lower bounds"),
			max_matches: settingParameter("max_matches", "String matches retained inline across all rules; later matches are counted but not listed"),
			max_output_bytes: settingParameter("max_output_bytes", "Bytes of yara stdout parsed, and of stderr retained; exceeding it stops the scan"),
			command_timeout_ms: settingParameter("command_timeout_ms", "Deadline in milliseconds for the yara command"),
			max_file_bytes: z.number().int().min(YARA_FILE_BYTES.minimum).max(YARA_FILE_BYTES.maximum).exactOptional().describe(`Largest scanned file or rule file admitted (default ${String(YARA_FILE_BYTES.default_value)} bytes)`)
		});
		nonnegativeSafeInteger = z.int().nonnegative();
		fileIdentity = artifactReportSourceSchema(nonnegativeSafeInteger);
		yaraMetaSchema = z.discriminatedUnion("type", [
			z.strictObject({
				identifier: z.string().min(1),
				type: z.literal("string"),
				value: z.string()
			}),
			z.strictObject({
				identifier: z.string().min(1),
				type: z.literal("bytes").describe("A string value that is not valid UTF-8, as lowercase hex"),
				value: z.string().regex(/^(?:[0-9a-f]{2})*$/u)
			}),
			z.strictObject({
				identifier: z.string().min(1),
				type: z.literal("integer"),
				value: z.union([z.int(), z.string().regex(/^-?\d+$/u)]).describe("A number, or decimal text beyond the safe integer range")
			}),
			z.strictObject({
				identifier: z.string().min(1),
				type: z.literal("boolean"),
				value: z.boolean()
			}),
			z.strictObject({
				identifier: z.string().min(1),
				type: z.literal("float").describe("A floating-point value; only YARA-X"),
				value: z.number()
			})
		]);
		yaraStringMatchSchema = z.strictObject({
			identifier: z.string().regex(/^\$[A-Za-z0-9_]*$/u),
			file_offset: nonnegativeSafeInteger,
			length: nonnegativeSafeInteger.describe("Matched length in bytes. yara reports at most 512 for a longer match; yara-x reports the full length"),
			data: z.string().describe("Matched bytes as the implementation displays them, at most the first 512. yara: printable ASCII, \\xNN escapes for other bytes of text and regex strings, spaced hex for hex strings. yara-x: printable ASCII with backslash escapes for every pattern kind, followed by ' ... N more bytes' when shortened")
		});
		yaraRuleMatchSchema = z.strictObject({
			rule: z.string().min(1),
			tags: z.array(z.string().min(1)),
			meta: z.array(yaraMetaSchema),
			string_match_count: nonnegativeSafeInteger.describe("Every string match yara reported for this rule, including unlisted ones"),
			strings: z.array(yaraStringMatchSchema)
		});
		settingSource = z.enum([
			"default",
			"setting",
			"runtime",
			"request"
		]);
		effectiveLimit = z.strictObject({
			value: nonnegativeSafeInteger,
			source: settingSource
		});
		yaraMatchesSchema = z.strictObject({
			artifact: fileIdentity,
			rule_files: z.array(fileIdentity).min(1),
			implementation: z.enum(YARA_IMPLEMENTATIONS).describe("The implementation REA ran: yara (YARA 4.x) or yara-x (the YARA-X yr command)"),
			fast_scan: z.boolean(),
			matches: z.array(yaraRuleMatchSchema),
			coverage: z.strictObject({
				status: knownCoverageStatusSchema.describe("partial when string matches beyond max_matches are unlisted"),
				matched_rules: nonnegativeSafeInteger,
				string_matches: nonnegativeSafeInteger,
				listed_string_matches: nonnegativeSafeInteger
			}),
			limits: z.strictObject({
				max_matches: effectiveLimit,
				max_output_bytes: effectiveLimit,
				command_timeout_ms: effectiveLimit,
				max_file_bytes: nonnegativeSafeInteger
			}),
			warnings: z.array(z.string().min(1)).describe("Compiler and scan warnings yara printed, verbatim"),
			limitations: z.array(z.string().min(1)).min(1)
		});
	})))();
}

// dist/domain/producerResourceLimits.js
var producerResourceLimitsSchema, BOUNDED_PRODUCER_LIMITS, resolveProducerLimits, producerLimitControl, boundedProducerLimitsSchema, boundedProducerLimitsResultSchema;
function init_producerResourceLimits() {
	return (init_producerResourceLimits = __esmMin((() => {
		init_analysisResourceLimits();
		producerResourceLimitsSchema = z.strictObject({
			input_bytes: z.int().positive().optional(),
			output_bytes: z.int().positive().optional(),
			diagnostic_bytes: z.int().positive().optional(),
			command_timeout_ms: timerDurationMsSchema.optional(),
			address_space_bytes: z.int().positive().optional(),
			file_bytes: z.int().positive().optional(),
			cpu_seconds: z.int().positive().optional()
		});
		BOUNDED_PRODUCER_LIMITS = {
			input_bytes: 32 * 1024 * 1024,
			output_bytes: 4 * 1024 * 1024,
			command_timeout_ms: 3e4,
			address_space_bytes: 1024 * 1024 * 1024,
			file_bytes: 64 * 1024 * 1024,
			cpu_seconds: 30
		};
		resolveProducerLimits = (defaults, selected) => Object.fromEntries(Object.entries(defaults).map(([key, value]) => [key, selected?.[key] ?? value]));
		producerLimitControl = (field, effectiveValue, defaultValue, maximum = Number.MAX_SAFE_INTEGER) => ({
			control_kind: "parameter",
			parameter: `producer_limits.${field}`,
			effective_value: effectiveValue,
			unit: field === "cpu_seconds" ? "seconds" : "bytes",
			minimum: 1,
			maximum,
			default_value: defaultValue,
			applies_at: "next_call"
		});
		boundedProducerLimitsSchema = producerResourceLimitsSchema.omit({ diagnostic_bytes: true }).optional().describe("Per-call producer limits in bytes, CPU seconds and wall-clock milliseconds. Omitted fields preserve defaults (32 MiB input, 4 MiB combined output, 30000 ms command, 1 GiB address space, 64 MiB per file, 30 CPU seconds); changes apply on the next call without restart. Tighter inherited OS limits remain enforced. These controls do not raise parser, protocol or transport limits.");
		boundedProducerLimitsResultSchema = producerResourceLimitsSchema.omit({ diagnostic_bytes: true }).required().extend({
			address_space_bytes: z.int().nonnegative(),
			file_bytes: z.int().nonnegative(),
			cpu_seconds: z.int().nonnegative()
		});
	})))();
}

// dist/domain/artifactReaderLimits.js
var bytes, MAXIMUM_ARTIFACT_READER_COUNT, ARTIFACT_MEMBER_COUNT_SETTING, DEFAULT_ARTIFACT_MEMBER_COUNT, count, representedBytes, DEFAULT_BUN_READER_LIMITS, bunReaderLimitsSchema, DEFAULT_DOTNET_BUNDLE_READER_LIMITS, dotnetBundleReaderLimitsSchema, DEFAULT_NODE_SEA_READER_LIMITS, nodeSeaReaderLimitsSchema, DEFAULT_GODOT_READER_LIMITS, godotReaderLimitsSchema, DEFAULT_ANDROID_VBMETA_READER_LIMITS, androidVbmetaReaderLimitsSchema, DEFAULT_ANDROID_SPARSE_IMAGE_READER_LIMITS, androidSparseImageReaderLimitsSchema, DEFAULT_ANDROID_SUPER_IMAGE_READER_LIMITS, androidSuperImageReaderLimitsSchema, DEFAULT_MEDIA_ASSET_READER_LIMITS, mediaAssetReaderLimitsSchema, DEFAULT_SWF_READER_LIMITS, swfReaderLimitsSchema, DEFAULT_ISO9660_READER_LIMITS, iso9660ReaderLimitsSchema, DEFAULT_ANDROID_DTBO_READER_LIMITS, androidDtboReaderLimitsSchema, DEFAULT_DENO_READER_LIMITS, denoReaderLimitsSchema, DEFAULT_WXAPKG_READER_LIMITS, wxapkgReaderLimitsSchema, DEFAULT_ZIP_READER_LIMITS, zipReaderLimitsSchema, DEFAULT_AR_READER_LIMITS, arReaderLimitsSchema, DEFAULT_DOTNET_ASSEMBLY_READER_LIMITS, dotnetAssemblyReaderLimitsSchema, DEFAULT_DOTNET_RESOURCES_READER_LIMITS, dotnetResourcesReaderLimitsSchema, DEFAULT_TAR_READER_LIMITS, tarReaderLimitsSchema, DEFAULT_KUBERNETES_AUDIT_LOG_READER_LIMITS, MAX_KUBERNETES_AUDIT_LINE_BYTES, kubernetesAuditLogReaderLimitsSchema, artifactReaderLimitsInputSchema, readerLimitGroups, resolvedArtifactReaderLimitsSchema, artifactReaderLimitsSchema, ARTIFACT_MEMBER_COUNT_PARAMETERS, resolveArtifactReaderLimits, artifactMemberCountSelected, artifactReaderLimitMaximum;
function init_artifactReaderLimits() {
	return (init_artifactReaderLimits = __esmMin((() => {
		bytes = z.int().min(1).max(Number.MAX_SAFE_INTEGER);
		MAXIMUM_ARTIFACT_READER_COUNT = 0x7fffffff;
		ARTIFACT_MEMBER_COUNT_SETTING = "artifact.member_count";
		DEFAULT_ARTIFACT_MEMBER_COUNT = 1e5;
		count = z.int().min(1).max(MAXIMUM_ARTIFACT_READER_COUNT);
		representedBytes = bytes.max(constants.MAX_STRING_LENGTH);
		DEFAULT_BUN_READER_LIMITS = {
			payload_bytes: 256 * 1024 * 1024,
			module_count: DEFAULT_ARTIFACT_MEMBER_COUNT,
			representation_bytes: 256 * 1024 * 1024,
			metadata_read_bytes: 256 * 1024 * 1024,
			recognition_table_bytes: 1024 * 1024,
			recognition_load_command_bytes: 16 * 1024 * 1024,
			path_parts: 256,
			path_nodes: 25e4
		};
		bunReaderLimitsSchema = z.strictObject({
			payload_bytes: bytes,
			module_count: count,
			representation_bytes: representedBytes,
			metadata_read_bytes: bytes,
			recognition_table_bytes: bytes,
			recognition_load_command_bytes: bytes,
			path_parts: count,
			path_nodes: count
		});
		DEFAULT_DOTNET_BUNDLE_READER_LIMITS = {
			metadata_bytes: 16 * 1024 * 1024,
			entry_count: DEFAULT_ARTIFACT_MEMBER_COUNT,
			string_bytes: 64 * 1024,
			path_parts: 256,
			path_nodes: 25e4,
			member_bytes: 512 * 1024 * 1024,
			expanded_bytes: 2 * 1024 * 1024 * 1024
		};
		dotnetBundleReaderLimitsSchema = z.strictObject({
			metadata_bytes: bytes,
			entry_count: count,
			string_bytes: representedBytes,
			path_parts: count,
			path_nodes: count,
			member_bytes: bytes,
			expanded_bytes: bytes
		});
		DEFAULT_NODE_SEA_READER_LIMITS = {
			blob_bytes: 256 * 1024 * 1024,
			asset_count: DEFAULT_ARTIFACT_MEMBER_COUNT,
			asset_name_bytes: 8 * 1024 * 1024,
			argument_count: 4096,
			argument_bytes: 1024 * 1024,
			recognition_header_count: 4096,
			recognition_load_command_bytes: 8 * 1024 * 1024
		};
		nodeSeaReaderLimitsSchema = z.strictObject({
			blob_bytes: bytes,
			asset_count: count,
			asset_name_bytes: bytes,
			argument_count: count,
			argument_bytes: bytes,
			recognition_header_count: count,
			recognition_load_command_bytes: bytes
		});
		DEFAULT_GODOT_READER_LIMITS = { directory_bytes: 64 * 1024 * 1024 };
		godotReaderLimitsSchema = z.strictObject({ directory_bytes: representedBytes });
		DEFAULT_ANDROID_VBMETA_READER_LIMITS = {
			authentication_block_bytes: 64 * 1024,
			auxiliary_block_bytes: 2 * 1024 * 1024,
			descriptor_bytes: 1024 * 1024,
			descriptor_count: 4096
		};
		androidVbmetaReaderLimitsSchema = z.strictObject({
			authentication_block_bytes: bytes,
			auxiliary_block_bytes: bytes,
			descriptor_bytes: bytes,
			descriptor_count: count
		});
		DEFAULT_ANDROID_SPARSE_IMAGE_READER_LIMITS = { chunk_count: 1048576 };
		androidSparseImageReaderLimitsSchema = z.strictObject({ chunk_count: count });
		DEFAULT_ANDROID_SUPER_IMAGE_READER_LIMITS = {
			slot_count: 4,
			metadata_bytes: 2 * 1024 * 1024,
			record_count: 8192
		};
		androidSuperImageReaderLimitsSchema = z.strictObject({
			slot_count: count.max(8),
			metadata_bytes: bytes.max(8 * 1024 * 1024),
			record_count: count.max(32768)
		});
		DEFAULT_MEDIA_ASSET_READER_LIMITS = { region_count: DEFAULT_ARTIFACT_MEMBER_COUNT };
		mediaAssetReaderLimitsSchema = z.strictObject({ region_count: count });
		DEFAULT_SWF_READER_LIMITS = {
			movie_bytes: 64 * 1024 * 1024,
			tag_count: 1e5,
			binary_data_count: 8192,
			symbol_bytes: 1024 * 1024
		};
		swfReaderLimitsSchema = z.strictObject({
			movie_bytes: bytes.max(128 * 1024 * 1024),
			tag_count: count.max(2e5),
			binary_data_count: count.max(16384),
			symbol_bytes: bytes.max(4 * 1024 * 1024)
		});
		DEFAULT_ISO9660_READER_LIMITS = {
			descriptor_count: 64,
			directory_depth: 64,
			record_count: 262144,
			directory_bytes: 64 * 1024 * 1024,
			path_bytes: 64 * 1024 * 1024
		};
		iso9660ReaderLimitsSchema = z.strictObject({
			descriptor_count: count,
			directory_depth: count,
			record_count: count,
			directory_bytes: bytes,
			path_bytes: bytes
		});
		DEFAULT_ANDROID_DTBO_READER_LIMITS = {
			entry_count: 4096,
			entry_table_bytes: 16 * 1024 * 1024
		};
		androidDtboReaderLimitsSchema = z.strictObject({
			entry_count: count,
			entry_table_bytes: representedBytes
		});
		DEFAULT_DENO_READER_LIMITS = {
			metadata_json_bytes: 8 * 1024 * 1024,
			vfs_header_json_bytes: 32 * 1024 * 1024,
			table_records: 1e5,
			specifier_text_bytes: 8 * 1024 * 1024,
			remote_body_bytes: 256 * 1024 * 1024,
			vfs_entries: DEFAULT_ARTIFACT_MEMBER_COUNT,
			vfs_name_units: 32 * 1024 * 1024,
			retained_bytes: 256 * 1024 * 1024,
			path_parts: 256,
			path_nodes: 25e4
		};
		denoReaderLimitsSchema = z.strictObject({
			metadata_json_bytes: representedBytes,
			vfs_header_json_bytes: representedBytes,
			table_records: count,
			specifier_text_bytes: bytes,
			remote_body_bytes: bytes,
			vfs_entries: count,
			vfs_name_units: count,
			retained_bytes: bytes,
			/**
			* Indexed fallbacks live under a reserved top-level namespace directory
			* (`deno-vfs/<index>`, `deno-remote/<index>`) that keeps them collision-free,
			* so the smallest representable logical path has two parts.
			*/
			path_parts: count.min(2),
			path_nodes: count
		});
		DEFAULT_WXAPKG_READER_LIMITS = {
			table_bytes: 16 * 1024 * 1024,
			directory_bytes: 64 * 1024 * 1024
		};
		wxapkgReaderLimitsSchema = z.strictObject({
			table_bytes: bytes,
			directory_bytes: bytes
		});
		DEFAULT_ZIP_READER_LIMITS = { member_count: DEFAULT_ARTIFACT_MEMBER_COUNT };
		zipReaderLimitsSchema = z.strictObject({ member_count: count });
		DEFAULT_AR_READER_LIMITS = {
			header_count: DEFAULT_ARTIFACT_MEMBER_COUNT,
			name_bytes: 4096,
			name_table_bytes: 4 * 1024 * 1024,
			retained_name_bytes: 8 * 1024 * 1024
		};
		arReaderLimitsSchema = z.strictObject({
			header_count: count,
			name_bytes: representedBytes,
			name_table_bytes: representedBytes,
			retained_name_bytes: bytes
		});
		DEFAULT_DOTNET_ASSEMBLY_READER_LIMITS = {
			resource_count: DEFAULT_ARTIFACT_MEMBER_COUNT,
			metadata_bytes: 64 * 1024 * 1024,
			representation_bytes: 64 * 1024 * 1024,
			retained_name_bytes: 16 * 1024 * 1024
		};
		dotnetAssemblyReaderLimitsSchema = z.strictObject({
			resource_count: count,
			metadata_bytes: representedBytes,
			representation_bytes: representedBytes,
			retained_name_bytes: bytes
		});
		DEFAULT_DOTNET_RESOURCES_READER_LIMITS = {
			resource_count: DEFAULT_ARTIFACT_MEMBER_COUNT,
			type_count: 4096,
			header_bytes: 16 * 1024 * 1024,
			retained_name_bytes: 16 * 1024 * 1024
		};
		dotnetResourcesReaderLimitsSchema = z.strictObject({
			resource_count: count,
			type_count: count,
			header_bytes: representedBytes,
			retained_name_bytes: bytes
		});
		DEFAULT_TAR_READER_LIMITS = {
			extended_header_bytes: 1024 * 1024,
			metadata_bytes: 64 * 1024 * 1024
		};
		tarReaderLimitsSchema = z.strictObject({
			extended_header_bytes: representedBytes,
			metadata_bytes: bytes
		});
		DEFAULT_KUBERNETES_AUDIT_LOG_READER_LIMITS = { line_bytes: 4 * 1024 * 1024 };
		MAX_KUBERNETES_AUDIT_LINE_BYTES = 16 * 1024 * 1024;
		kubernetesAuditLogReaderLimitsSchema = z.strictObject({ line_bytes: bytes.max(MAX_KUBERNETES_AUDIT_LINE_BYTES) });
		artifactReaderLimitsInputSchema = z.strictObject({
			bun: z.strictObject({
				payload_bytes: bunReaderLimitsSchema.shape.payload_bytes.exactOptional(),
				module_count: bunReaderLimitsSchema.shape.module_count.exactOptional(),
				representation_bytes: bunReaderLimitsSchema.shape.representation_bytes.exactOptional(),
				metadata_read_bytes: bunReaderLimitsSchema.shape.metadata_read_bytes.exactOptional(),
				recognition_table_bytes: bunReaderLimitsSchema.shape.recognition_table_bytes.exactOptional(),
				recognition_load_command_bytes: bunReaderLimitsSchema.shape.recognition_load_command_bytes.exactOptional(),
				path_parts: bunReaderLimitsSchema.shape.path_parts.exactOptional(),
				path_nodes: bunReaderLimitsSchema.shape.path_nodes.exactOptional()
			}).exactOptional().describe(`Bun admission; omitted fields use ${JSON.stringify(DEFAULT_BUN_READER_LIMITS)}. Recognition limits precede graph decoding; payload, retained representation and physical metadata-read work are independent.`),
			dotnet_bundle: z.strictObject({
				metadata_bytes: dotnetBundleReaderLimitsSchema.shape.metadata_bytes.exactOptional(),
				entry_count: dotnetBundleReaderLimitsSchema.shape.entry_count.exactOptional(),
				string_bytes: dotnetBundleReaderLimitsSchema.shape.string_bytes.exactOptional(),
				path_parts: dotnetBundleReaderLimitsSchema.shape.path_parts.exactOptional(),
				path_nodes: dotnetBundleReaderLimitsSchema.shape.path_nodes.exactOptional(),
				member_bytes: dotnetBundleReaderLimitsSchema.shape.member_bytes.exactOptional(),
				expanded_bytes: dotnetBundleReaderLimitsSchema.shape.expanded_bytes.exactOptional()
			}).exactOptional().describe(`.NET bundle admission; omitted fields use ${JSON.stringify(DEFAULT_DOTNET_BUNDLE_READER_LIMITS)}. String bytes apply to paths and bundle IDs; member bytes bound stored and expanded members; expanded bytes bound aggregate work.`),
			node_sea: z.strictObject({
				blob_bytes: nodeSeaReaderLimitsSchema.shape.blob_bytes.exactOptional(),
				asset_count: nodeSeaReaderLimitsSchema.shape.asset_count.exactOptional(),
				asset_name_bytes: nodeSeaReaderLimitsSchema.shape.asset_name_bytes.exactOptional(),
				argument_count: nodeSeaReaderLimitsSchema.shape.argument_count.exactOptional(),
				argument_bytes: nodeSeaReaderLimitsSchema.shape.argument_bytes.exactOptional(),
				recognition_header_count: nodeSeaReaderLimitsSchema.shape.recognition_header_count.exactOptional(),
				recognition_load_command_bytes: nodeSeaReaderLimitsSchema.shape.recognition_load_command_bytes.exactOptional()
			}).exactOptional().describe(`Node SEA admission; omitted fields use ${JSON.stringify(DEFAULT_NODE_SEA_READER_LIMITS)}. Asset-name and argument bytes are aggregate decoded text budgets. Recognition limits apply before blob decoding.`),
			godot: z.strictObject({ directory_bytes: godotReaderLimitsSchema.shape.directory_bytes.exactOptional() }).exactOptional().describe(`Godot directory representation admission; omitted fields use ${JSON.stringify(DEFAULT_GODOT_READER_LIMITS)}. Applies before path allocation and again to retained metadata.`),
			android_vbmeta: z.strictObject({
				authentication_block_bytes: androidVbmetaReaderLimitsSchema.shape.authentication_block_bytes.exactOptional(),
				auxiliary_block_bytes: androidVbmetaReaderLimitsSchema.shape.auxiliary_block_bytes.exactOptional(),
				descriptor_bytes: androidVbmetaReaderLimitsSchema.shape.descriptor_bytes.exactOptional(),
				descriptor_count: androidVbmetaReaderLimitsSchema.shape.descriptor_count.exactOptional()
			}).exactOptional().describe(`Android vbmeta admission; omitted fields use ${JSON.stringify(DEFAULT_ANDROID_VBMETA_READER_LIMITS)}. Header-declared block and descriptor-table sizes are admitted before the image is read; the descriptor count bounds the descriptor walk.`),
			android_sparse_image: z.strictObject({ chunk_count: androidSparseImageReaderLimitsSchema.shape.chunk_count.exactOptional() }).exactOptional().describe(`Android sparse image admission; omitted fields use ${JSON.stringify(DEFAULT_ANDROID_SPARSE_IMAGE_READER_LIMITS)}. The declared total_chunks is admitted before the chunk walk; it bounds walked chunk headers and the retained expansion plan.`),
			android_super_image: z.strictObject({
				slot_count: androidSuperImageReaderLimitsSchema.shape.slot_count.exactOptional(),
				metadata_bytes: androidSuperImageReaderLimitsSchema.shape.metadata_bytes.exactOptional(),
				record_count: androidSuperImageReaderLimitsSchema.shape.record_count.exactOptional()
			}).exactOptional().describe(`Android super image admission; omitted fields use ${JSON.stringify(DEFAULT_ANDROID_SUPER_IMAGE_READER_LIMITS)}. Metadata bytes bound the declared reservation, including raw backup slots. Record count bounds total table records examined across copies.`),
			swf: z.strictObject({
				movie_bytes: swfReaderLimitsSchema.shape.movie_bytes.exactOptional(),
				tag_count: swfReaderLimitsSchema.shape.tag_count.exactOptional(),
				binary_data_count: swfReaderLimitsSchema.shape.binary_data_count.exactOptional(),
				symbol_bytes: swfReaderLimitsSchema.shape.symbol_bytes.exactOptional()
			}).exactOptional().describe(`SWF admission; omitted fields use ${JSON.stringify(DEFAULT_SWF_READER_LIMITS)}. Movie bytes bound the source and normalized SWF individually. Tag count bounds top-level traversal, binary-data count bounds entry rows, and symbol bytes bound aggregate SymbolClass tag contents.`),
			media_asset: z.strictObject({ region_count: mediaAssetReaderLimitsSchema.shape.region_count.exactOptional() }).exactOptional().describe(`Ogg Opus, RIFF/XMA2, Bink 2 and Vulkan pipeline-cache admission; omitted fields use ${JSON.stringify(DEFAULT_MEDIA_ASSET_READER_LIMITS)}. Region count bounds the Ogg header pages and RIFF chunks walked and listed.`),
			iso9660: z.strictObject({
				descriptor_count: iso9660ReaderLimitsSchema.shape.descriptor_count.exactOptional(),
				directory_depth: iso9660ReaderLimitsSchema.shape.directory_depth.exactOptional(),
				record_count: iso9660ReaderLimitsSchema.shape.record_count.exactOptional(),
				directory_bytes: iso9660ReaderLimitsSchema.shape.directory_bytes.exactOptional(),
				path_bytes: iso9660ReaderLimitsSchema.shape.path_bytes.exactOptional()
			}).exactOptional().describe(`ISO 9660 admission; omitted fields use ${JSON.stringify(DEFAULT_ISO9660_READER_LIMITS)}. Descriptor count bounds the volume descriptor set; directory depth, record count, directory bytes and path bytes bound directory-tree traversal.`),
			android_dtbo: z.strictObject({
				entry_count: androidDtboReaderLimitsSchema.shape.entry_count.exactOptional(),
				entry_table_bytes: androidDtboReaderLimitsSchema.shape.entry_table_bytes.exactOptional()
			}).exactOptional().describe(`Android DTBO admission; omitted fields use ${JSON.stringify(DEFAULT_ANDROID_DTBO_READER_LIMITS)}. Entry count bounds parsed dt_table_entry rows and child entries; entry table bytes bound the buffered dt_table_entry table read.`),
			deno: z.strictObject({
				metadata_json_bytes: denoReaderLimitsSchema.shape.metadata_json_bytes.exactOptional(),
				vfs_header_json_bytes: denoReaderLimitsSchema.shape.vfs_header_json_bytes.exactOptional(),
				table_records: denoReaderLimitsSchema.shape.table_records.exactOptional(),
				specifier_text_bytes: denoReaderLimitsSchema.shape.specifier_text_bytes.exactOptional(),
				remote_body_bytes: denoReaderLimitsSchema.shape.remote_body_bytes.exactOptional(),
				vfs_entries: denoReaderLimitsSchema.shape.vfs_entries.exactOptional(),
				vfs_name_units: denoReaderLimitsSchema.shape.vfs_name_units.exactOptional(),
				retained_bytes: denoReaderLimitsSchema.shape.retained_bytes.exactOptional(),
				path_parts: denoReaderLimitsSchema.shape.path_parts.exactOptional(),
				path_nodes: denoReaderLimitsSchema.shape.path_nodes.exactOptional()
			}).exactOptional().describe(`Deno compile admission; omitted fields use ${JSON.stringify(DEFAULT_DENO_READER_LIMITS)}. Table records apply to each specifier, redirect and remote-module table; VFS name units are retained UTF-16 path units; path parts (at least 2, the depth of an indexed fallback path) also select indexed fallback paths.`),
			wxapkg: z.strictObject({
				table_bytes: wxapkgReaderLimitsSchema.shape.table_bytes.exactOptional(),
				directory_bytes: wxapkgReaderLimitsSchema.shape.directory_bytes.exactOptional()
			}).exactOptional().describe(`wxapkg admission; omitted fields use ${JSON.stringify(DEFAULT_WXAPKG_READER_LIMITS)}. Table bytes bound the member table read; directory bytes bound its retained representation.`),
			zip: z.strictObject({ member_count: zipReaderLimitsSchema.shape.member_count.exactOptional() }).exactOptional().describe(`ZIP admission; omitted fields use ${JSON.stringify(DEFAULT_ZIP_READER_LIMITS)}. Member count bounds central-directory records retained for one archive, including zero-byte members.`),
			ar: z.strictObject({
				header_count: arReaderLimitsSchema.shape.header_count.exactOptional(),
				name_bytes: arReaderLimitsSchema.shape.name_bytes.exactOptional(),
				name_table_bytes: arReaderLimitsSchema.shape.name_table_bytes.exactOptional(),
				retained_name_bytes: arReaderLimitsSchema.shape.retained_name_bytes.exactOptional()
			}).exactOptional().describe(`ar admission; omitted fields use ${JSON.stringify(DEFAULT_AR_READER_LIMITS)}. Header count includes name and symbol tables. Name bytes apply before decoding; retained bytes count source and logical names, including repeated references.`),
			dotnet_assembly: z.strictObject({
				resource_count: dotnetAssemblyReaderLimitsSchema.shape.resource_count.exactOptional(),
				metadata_bytes: dotnetAssemblyReaderLimitsSchema.shape.metadata_bytes.exactOptional(),
				representation_bytes: dotnetAssemblyReaderLimitsSchema.shape.representation_bytes.exactOptional(),
				retained_name_bytes: dotnetAssemblyReaderLimitsSchema.shape.retained_name_bytes.exactOptional()
			}).exactOptional().describe(`.NET assembly manifest resource admission; omitted fields use ${JSON.stringify(DEFAULT_DOTNET_ASSEMBLY_READER_LIMITS)}. Metadata bytes bound the CLI metadata read to list ManifestResource rows; representation bytes bound the decoded metadata rows and names; retained name bytes count every listed resource name, including names several rows share. Resource bytes are served from the file and not read into memory.`),
			dotnet_resources: z.strictObject({
				resource_count: dotnetResourcesReaderLimitsSchema.shape.resource_count.exactOptional(),
				type_count: dotnetResourcesReaderLimitsSchema.shape.type_count.exactOptional(),
				header_bytes: dotnetResourcesReaderLimitsSchema.shape.header_bytes.exactOptional(),
				retained_name_bytes: dotnetResourcesReaderLimitsSchema.shape.retained_name_bytes.exactOptional()
			}).exactOptional().describe(`.NET resource set admission; omitted fields use ${JSON.stringify(DEFAULT_DOTNET_RESOURCES_READER_LIMITS)}. Header bytes bound the headers, type table, hash and position tables and name section read before the data section; retained name bytes count every decoded UTF-16 name, including names several table entries share.`),
			tar: z.strictObject({
				extended_header_bytes: tarReaderLimitsSchema.shape.extended_header_bytes.exactOptional(),
				metadata_bytes: tarReaderLimitsSchema.shape.metadata_bytes.exactOptional()
			}).exactOptional().describe(`tar admission; omitted fields use ${JSON.stringify(DEFAULT_TAR_READER_LIMITS)}. Extended-header bytes bound one pax or GNU long-name record; metadata bytes bound retained member metadata.`),
			kubernetes_audit_log: z.strictObject({ line_bytes: kubernetesAuditLogReaderLimitsSchema.shape.line_bytes.exactOptional() }).exactOptional().describe(`Kubernetes audit log admission; omitted fields use ${JSON.stringify(DEFAULT_KUBERNETES_AUDIT_LOG_READER_LIMITS)}. Line bytes bound one JSON record before decoding.`),
			expanded_bytes: bytes.exactOptional().describe("Aggregate plaintext work for archive-backed readers; omitted retains the encoded-size-derived allowance. Includes repeated readable logical occurrences.")
		});
		readerLimitGroups = {
			bun: bunReaderLimitsSchema,
			dotnet_bundle: dotnetBundleReaderLimitsSchema,
			node_sea: nodeSeaReaderLimitsSchema,
			godot: godotReaderLimitsSchema,
			android_vbmeta: androidVbmetaReaderLimitsSchema,
			android_sparse_image: androidSparseImageReaderLimitsSchema,
			android_super_image: androidSuperImageReaderLimitsSchema,
			media_asset: mediaAssetReaderLimitsSchema,
			swf: swfReaderLimitsSchema,
			iso9660: iso9660ReaderLimitsSchema,
			android_dtbo: androidDtboReaderLimitsSchema,
			deno: denoReaderLimitsSchema,
			wxapkg: wxapkgReaderLimitsSchema,
			zip: zipReaderLimitsSchema,
			ar: arReaderLimitsSchema,
			dotnet_assembly: dotnetAssemblyReaderLimitsSchema,
			dotnet_resources: dotnetResourcesReaderLimitsSchema,
			tar: tarReaderLimitsSchema,
			kubernetes_audit_log: kubernetesAuditLogReaderLimitsSchema
		};
		resolvedArtifactReaderLimitsSchema = z.strictObject({
			...readerLimitGroups,
			expanded_bytes: bytes.exactOptional()
		});
		artifactReaderLimitsSchema = resolvedArtifactReaderLimitsSchema.extend({
			android_vbmeta: androidVbmetaReaderLimitsSchema.exactOptional(),
			android_sparse_image: androidSparseImageReaderLimitsSchema.exactOptional(),
			android_super_image: androidSuperImageReaderLimitsSchema.exactOptional(),
			media_asset: mediaAssetReaderLimitsSchema.exactOptional(),
			swf: swfReaderLimitsSchema.exactOptional(),
			android_dtbo: androidDtboReaderLimitsSchema.exactOptional(),
			ar: arReaderLimitsSchema.exactOptional(),
			dotnet_assembly: dotnetAssemblyReaderLimitsSchema.exactOptional(),
			dotnet_resources: dotnetResourcesReaderLimitsSchema.exactOptional(),
			zip: zipReaderLimitsSchema.exactOptional(),
			kubernetes_audit_log: kubernetesAuditLogReaderLimitsSchema.exactOptional()
		});
		ARTIFACT_MEMBER_COUNT_PARAMETERS = [
			"artifact_limits.bun.module_count",
			"artifact_limits.dotnet_bundle.entry_count",
			"artifact_limits.node_sea.asset_count",
			"artifact_limits.deno.vfs_entries",
			"artifact_limits.zip.member_count",
			"artifact_limits.ar.header_count",
			"artifact_limits.dotnet_resources.resource_count",
			"artifact_limits.dotnet_assembly.resource_count"
		];
		resolveArtifactReaderLimits = (selected, memberCount = DEFAULT_ARTIFACT_MEMBER_COUNT) => ({
			bun: {
				...DEFAULT_BUN_READER_LIMITS,
				module_count: memberCount,
				...selected?.bun
			},
			dotnet_bundle: {
				...DEFAULT_DOTNET_BUNDLE_READER_LIMITS,
				entry_count: memberCount,
				...selected?.dotnet_bundle
			},
			node_sea: {
				...DEFAULT_NODE_SEA_READER_LIMITS,
				asset_count: memberCount,
				...selected?.node_sea
			},
			godot: {
				...DEFAULT_GODOT_READER_LIMITS,
				...selected?.godot
			},
			android_vbmeta: {
				...DEFAULT_ANDROID_VBMETA_READER_LIMITS,
				...selected?.android_vbmeta
			},
			android_sparse_image: {
				...DEFAULT_ANDROID_SPARSE_IMAGE_READER_LIMITS,
				...selected?.android_sparse_image
			},
			android_super_image: {
				...DEFAULT_ANDROID_SUPER_IMAGE_READER_LIMITS,
				...selected?.android_super_image
			},
			media_asset: {
				...DEFAULT_MEDIA_ASSET_READER_LIMITS,
				...selected?.media_asset
			},
			swf: {
				...DEFAULT_SWF_READER_LIMITS,
				...selected?.swf
			},
			iso9660: {
				...DEFAULT_ISO9660_READER_LIMITS,
				...selected?.iso9660
			},
			android_dtbo: {
				...DEFAULT_ANDROID_DTBO_READER_LIMITS,
				...selected?.android_dtbo
			},
			deno: {
				...DEFAULT_DENO_READER_LIMITS,
				vfs_entries: memberCount,
				...selected?.deno
			},
			wxapkg: {
				...DEFAULT_WXAPKG_READER_LIMITS,
				...selected?.wxapkg
			},
			zip: {
				...DEFAULT_ZIP_READER_LIMITS,
				member_count: memberCount,
				...selected?.zip
			},
			ar: {
				...DEFAULT_AR_READER_LIMITS,
				header_count: memberCount,
				...selected?.ar
			},
			dotnet_assembly: {
				...DEFAULT_DOTNET_ASSEMBLY_READER_LIMITS,
				resource_count: memberCount,
				...selected?.dotnet_assembly
			},
			dotnet_resources: {
				...DEFAULT_DOTNET_RESOURCES_READER_LIMITS,
				resource_count: memberCount,
				...selected?.dotnet_resources
			},
			tar: {
				...DEFAULT_TAR_READER_LIMITS,
				...selected?.tar
			},
			kubernetes_audit_log: {
				...DEFAULT_KUBERNETES_AUDIT_LOG_READER_LIMITS,
				...selected?.kubernetes_audit_log
			},
			...selected?.expanded_bytes === undefined ? {} : { expanded_bytes: selected.expanded_bytes }
		});
		artifactMemberCountSelected = (selected, parameter) => {
			switch (parameter) {
				case "artifact_limits.bun.module_count": return selected?.bun?.module_count !== undefined;
				case "artifact_limits.dotnet_bundle.entry_count": return selected?.dotnet_bundle?.entry_count !== undefined;
				case "artifact_limits.node_sea.asset_count": return selected?.node_sea?.asset_count !== undefined;
				case "artifact_limits.deno.vfs_entries": return selected?.deno?.vfs_entries !== undefined;
				case "artifact_limits.ar.header_count": return selected?.ar?.header_count !== undefined;
				case "artifact_limits.dotnet_resources.resource_count": return selected?.dotnet_resources?.resource_count !== undefined;
				case "artifact_limits.dotnet_assembly.resource_count": return selected?.dotnet_assembly?.resource_count !== undefined;
				case "artifact_limits.zip.member_count": return selected?.zip?.member_count !== undefined;
			}
		};
		artifactReaderLimitMaximum = (parameter) => {
			const [, group, field] = parameter.split(".");
			const schema = field === undefined ? bytes : readerLimitGroups[group].shape[field];
			const maximum = schema?.maxValue;
			if (maximum === undefined || maximum === null || !Number.isFinite(maximum)) throw new TypeError(`${parameter} names no bounded reader admission`);
			return maximum;
		};
	})))();
}

// dist/domain/native/nativeOperations.js
var NATIVE_PRIMITIVE_OBSERVATION_OPERATIONS, NATIVE_OBSERVATION_OPERATIONS, isNativeObservationOperation, NATIVE_INVENTORY_OPERATIONS, isNativeInventoryOperation;
function init_nativeOperations() {
	return (init_nativeOperations = __esmMin((() => {
		NATIVE_PRIMITIVE_OBSERVATION_OPERATIONS = [
			"procedure_address",
			"procedure_callees",
			"procedure_callers",
			"resolve_containing_procedure"
		];
		NATIVE_OBSERVATION_OPERATIONS = [
			...NATIVE_PRIMITIVE_OBSERVATION_OPERATIONS,
			"get_call_graph",
			"xrefs"
		];
		isNativeObservationOperation = (operation) => NATIVE_OBSERVATION_OPERATIONS.some((supported) => supported === operation);
		NATIVE_INVENTORY_OPERATIONS = [
			"list_procedures",
			"search_procedures",
			"list_strings",
			"search_strings",
			"list_names"
		];
		isNativeInventoryOperation = (operation) => NATIVE_INVENTORY_OPERATIONS.some((supported) => supported === operation);
	})))();
}

// dist/domain/analysisView/retainedViewOperations.js
var AGENT_BUDGET, CONTRACT_DETAIL, ANALYSIS_AGENT_BUDGET, ANALYSIS_CONTRACT_DETAIL, eachOf, RETAINED_VIEW_OPERATIONS, isRetainedViewOperation, AGENT_BUDGET_OPERATIONS, AGENT_BUDGET_OPERATION_NAMES, isAgentBudgetOperation;
function init_retainedViewOperations() {
	return (init_retainedViewOperations = __esmMin((() => {
		init_nativeOperations();
		AGENT_BUDGET = {
			parentEvidence: "any",
			agentBudget: true
		};
		CONTRACT_DETAIL = {
			parentEvidence: "any",
			agentBudget: false
		};
		ANALYSIS_AGENT_BUDGET = {
			parentEvidence: "analysis",
			agentBudget: true
		};
		ANALYSIS_CONTRACT_DETAIL = {
			parentEvidence: "analysis",
			agentBudget: false
		};
		eachOf = (operations, value) => Object.fromEntries(operations.map((operation) => [operation, value]));
		RETAINED_VIEW_OPERATIONS = {
			...eachOf(NATIVE_OBSERVATION_OPERATIONS, ANALYSIS_AGENT_BUDGET),
			...eachOf(NATIVE_INVENTORY_OPERATIONS, ANALYSIS_AGENT_BUDGET),
			inspect_byte_entropy: AGENT_BUDGET,
			inspect_file_strings: AGENT_BUDGET,
			inspect_binary_layout: AGENT_BUDGET,
			analyze_javascript_application: AGENT_BUDGET,
			analyze_function: ANALYSIS_CONTRACT_DETAIL,
			inspect_web_network_capture: AGENT_BUDGET,
			inspect_pcap_capture: AGENT_BUDGET,
			inspect_evtx_archive: AGENT_BUDGET,
			procedure_pseudo_code: ANALYSIS_AGENT_BUDGET,
			read_bytes: ANALYSIS_AGENT_BUDGET,
			inspect_native_instruction: ANALYSIS_CONTRACT_DETAIL,
			trace_feature: ANALYSIS_AGENT_BUDGET,
			procedure_references: ANALYSIS_AGENT_BUDGET,
			trace_native_values: CONTRACT_DETAIL,
			inspect_erlang_beam: AGENT_BUDGET,
			inspect_devicetree: AGENT_BUDGET,
			inspect_esp_nvs: AGENT_BUDGET,
			inspect_firmware_mmio: AGENT_BUDGET,
			inspect_firmware_vector_table: AGENT_BUDGET,
			inspect_labview_artifact: AGENT_BUDGET,
			inspect_uefi_firmware: CONTRACT_DETAIL,
			extract_uefi_firmware: CONTRACT_DETAIL,
			inspect_native_exports: AGENT_BUDGET,
			inspect_pe_imports: AGENT_BUDGET,
			inspect_pe_resources: AGENT_BUDGET,
			inspect_elf_dependencies: AGENT_BUDGET,
			inspect_native_load_image: AGENT_BUDGET,
			inspect_python_pyc: AGENT_BUDGET,
			inspect_deb_package: AGENT_BUDGET,
			inspect_sqlite_database: AGENT_BUDGET,
			inspect_nuget_nupkg: AGENT_BUDGET,
			inspect_python_wheel: AGENT_BUDGET,
			inspect_vsix_package: AGENT_BUDGET,
			inspect_baml: AGENT_BUDGET,
			inspect_uniffi_library: AGENT_BUDGET,
			recover_protobuf_descriptors: AGENT_BUDGET,
			inventory_managed_features: AGENT_BUDGET,
			inspect_oci_image_layout: AGENT_BUDGET,
			frida_session_status: AGENT_BUDGET,
			gdb_console: AGENT_BUDGET,
			inspect_with_objdump: AGENT_BUDGET,
			inspect_go_binary: AGENT_BUDGET,
			inspect_rust_binary: AGENT_BUDGET,
			inspect_desktop_application: CONTRACT_DETAIL,
			inspect_wasm_artifact: AGENT_BUDGET,
			inspect_macho: AGENT_BUDGET,
			decode_interface_builder: AGENT_BUDGET,
			inspect_evm_interface: AGENT_BUDGET,
			inspect_managed_artifact: AGENT_BUDGET,
			inspect_managed_members: AGENT_BUDGET,
			inspect_android_package: AGENT_BUDGET,
			inspect_android_class: AGENT_BUDGET,
			inspect_android_method: AGENT_BUDGET,
			inspect_android_jni_bindings: CONTRACT_DETAIL,
			capture_browser_scenario: AGENT_BUDGET,
			inspect_dart_aot: AGENT_BUDGET,
			inspect_il2cpp_metadata: CONTRACT_DETAIL,
			inspect_apk_signature: CONTRACT_DETAIL,
			inspect_model_artifact: CONTRACT_DETAIL,
			inspect_gpu_code_objects: CONTRACT_DETAIL,
			match_native_functions: {
				parentEvidence: "function-matching",
				agentBudget: false
			},
			cluster_artifacts: AGENT_BUDGET,
			compare_source_to_bundle: CONTRACT_DETAIL,
			inspect_api_contract: CONTRACT_DETAIL,
			inspect_playwright_trace: CONTRACT_DETAIL,
			compare_static_and_observed_endpoints: CONTRACT_DETAIL,
			trace_application_feature: CONTRACT_DETAIL,
			batch_decompile: ANALYSIS_AGENT_BUDGET,
			inspect_artifact: AGENT_BUDGET,
			inventory_artifact: CONTRACT_DETAIL,
			analyze_web_bundle: AGENT_BUDGET,
			inspect_web_page: AGENT_BUDGET,
			observe_web_execution: AGENT_BUDGET,
			decode_android_resources: AGENT_BUDGET,
			trace_android_references: AGENT_BUDGET,
			extract_artifact: AGENT_BUDGET,
			trace_web_source_location: AGENT_BUDGET
		};
		isRetainedViewOperation = (operation) => Object.hasOwn(RETAINED_VIEW_OPERATIONS, operation);
		AGENT_BUDGET_OPERATIONS = Object.entries(RETAINED_VIEW_OPERATIONS).flatMap(([operation, descriptor]) => descriptor.agentBudget ? [operation] : []).sort();
		AGENT_BUDGET_OPERATION_NAMES = new Set(AGENT_BUDGET_OPERATIONS);
		isAgentBudgetOperation = (name) => AGENT_BUDGET_OPERATION_NAMES.has(name);
	})))();
}

// dist/domain/analysisSettingDefinitions.js
var timer, asarRelatedProviders, asarOperations, ghidraDecompileOperations, windowsChangeTimeOperations, hopperAndGhidraBridgeOperations, ANALYSIS_SETTINGS, analysisSettingIds, analysisSettingIdSchema, analysisSettingLimitSchema, analysisParameterLimitSchema, analysisResultLimitSchema, recordedControlSchemas, analysisSettingDefinition, analysisSettingValueSchema, selectedAnalysisSetting, analysisSettingLimit, invocationLimit, invocationSettingLimit;
function init_analysisSettingDefinitions() {
	return (init_analysisSettingDefinitions = __esmMin((() => {
		init_analysisResourceLimits();
		init_javascriptAnalysisResourceControls();
		init_wasmArtifact();
		init_yaraMatches();
		init_producerResourceLimits();
		init_artifactReaderLimits();
		init_retainedViewOperations();
		timer = {
			minimum: 1,
			maximum: MAX_NODE_TIMER_DELAY_MS,
			unit: "ms",
			appliesAt: "next_operation"
		};
		asarRelatedProviders = [
			"rea-javascript-application",
			"rea-cdp-electron",
			"rea-v8-inspector"
		];
		asarOperations = [
			"open_binary",
			"inspect_artifact",
			"inventory_artifact",
			"extract_artifact",
			"analyze_javascript_application",
			"inspect_electron_page",
			"observe_javascript_runtime"
		];
		ghidraDecompileOperations = [
			"procedure_pseudo_code",
			"analyze_function",
			"inspect_native_api",
			"decompile_all",
			"trace_native_values"
		];
		windowsChangeTimeOperations = [
			"open_binary",
			"export_web_scripts",
			"capture_process_scenario",
			"compare_process_captures",
			"inspect_analysis_view",
			"compare_bundles",
			"import_evidence_bundle",
			"inspect_android_package",
			"search_android_classes",
			"inspect_android_class",
			"inspect_android_method",
			"trace_android_references",
			"inventory_artifact",
			"inspect_artifact",
			"extract_artifact",
			"inspect_binary_layout",
			"inspect_recorded_crash"
		];
		hopperAndGhidraBridgeOperations = [
			"open_binary",
			"address_name",
			"comment",
			"current_address",
			"current_procedure",
			"current_document",
			"goto_address",
			"inline_comment",
			"list_bookmarks",
			"list_documents",
			"list_names",
			"list_procedures",
			"list_segments",
			"list_strings",
			"next_address",
			"prev_address",
			"procedure_address",
			"procedure_assembly",
			"procedure_callees",
			"procedure_callers",
			"procedure_info",
			"read_function_instructions",
			"read_bytes",
			"address_to_file_offset",
			"procedure_references",
			"procedure_pseudo_code",
			"resolve_containing_procedure",
			"search_procedures",
			"search_strings",
			"set_address_name",
			"set_addresses_names",
			"set_bookmark",
			"set_comment",
			"set_inline_comment",
			"unset_bookmark",
			"xrefs",
			"analyze_function",
			"binary_overview",
			"inspect_native_load_image",
			"search_bytes",
			"search_instructions",
			"annotate_native_function",
			"define_native_data_types",
			"inspect_native_data_type",
			"inspect_native_instruction",
			"resolve_native_call_targets"
		];
		ANALYSIS_SETTINGS = {
			"ghidra.decompile_max_payload_mib": {
				updateMode: "runtime",
				environment: "REA_GHIDRA_DECOMPILE_MAX_PAYLOAD_MIB",
				defaultValue: null,
				minimum: 1,
				maximum: MAXIMUM_GHIDRA_DECOMPILE_PAYLOAD_MIB,
				unit: "MiB",
				appliesAt: "next_operation",
				provider: "ghidra",
				operations: ghidraDecompileOperations
			},
			"artifact.member_count": {
				updateMode: "runtime",
				environment: "REA_ARTIFACT_MEMBER_COUNT",
				defaultValue: DEFAULT_ARTIFACT_MEMBER_COUNT,
				minimum: 1,
				maximum: MAXIMUM_ARTIFACT_READER_COUNT,
				unit: "count",
				appliesAt: "next_operation",
				provider: "rea-artifact-graph",
				relatedProviders: [
					"flutter",
					"rea-playwright-trace",
					"web-network-capture",
					"jadx"
				],
				operations: [
					"inspect_artifact",
					"inventory_artifact",
					"extract_artifact",
					"identify_flutter_build",
					"inspect_dart_aot",
					"inspect_playwright_trace",
					"inspect_web_network_capture",
					"inspect_android_jni_bindings"
				]
			},
			"asar.max_listing_bytes": {
				updateMode: "runtime",
				environment: "REA_ASAR_MAX_LISTING_BYTES",
				defaultValue: DEFAULT_ASAR_MAX_LISTING_BYTES,
				minimum: 1,
				maximum: MAXIMUM_ASAR_MAX_LISTING_BYTES,
				unit: "bytes",
				appliesAt: "next_operation",
				provider: "rea-artifact-graph",
				relatedProviders: [...asarRelatedProviders],
				operations: [...asarOperations]
			},
			"ghidra.value_flow_max_operations": {
				updateMode: "runtime",
				environment: "REA_GHIDRA_VALUE_FLOW_MAX_OPERATIONS",
				defaultValue: DEFAULT_GHIDRA_VALUE_FLOW_MAX_OPERATIONS,
				minimum: 1,
				maximum: MAXIMUM_GHIDRA_VALUE_FLOW_RECORDS,
				unit: "count",
				appliesAt: "next_operation",
				provider: "ghidra",
				operations: [
					"analyze_function",
					"inspect_native_api",
					"trace_native_values"
				]
			},
			"ghidra.value_flow_max_inputs_per_operation": {
				updateMode: "runtime",
				environment: "REA_GHIDRA_VALUE_FLOW_MAX_INPUTS_PER_OPERATION",
				defaultValue: 64,
				minimum: 1,
				maximum: MAXIMUM_GHIDRA_VALUE_FLOW_RECORDS,
				unit: "count",
				appliesAt: "next_operation",
				provider: "ghidra",
				operations: [
					"analyze_function",
					"inspect_native_api",
					"trace_native_values"
				]
			},
			"ghidra.value_flow_max_edges": {
				updateMode: "runtime",
				environment: "REA_GHIDRA_VALUE_FLOW_MAX_EDGES",
				defaultValue: DEFAULT_GHIDRA_VALUE_FLOW_MAX_EDGES,
				minimum: 1,
				maximum: MAXIMUM_GHIDRA_VALUE_FLOW_RECORDS,
				unit: "count",
				appliesAt: "next_operation",
				provider: "ghidra",
				operations: [
					"analyze_function",
					"inspect_native_api",
					"trace_native_values"
				]
			},
			"ghidra.instruction_search_max_instructions": {
				updateMode: "runtime",
				environment: "REA_GHIDRA_INSTRUCTION_SEARCH_MAX_INSTRUCTIONS",
				defaultValue: DEFAULT_GHIDRA_INSTRUCTION_SEARCH_MAX_INSTRUCTIONS,
				minimum: 1,
				maximum: MAXIMUM_GHIDRA_INSTRUCTION_SEARCH_MAX_INSTRUCTIONS,
				unit: "count",
				appliesAt: "next_operation",
				provider: "ghidra",
				operations: ["search_instructions"]
			},
			"asar.max_header_bytes": {
				updateMode: "runtime",
				environment: "REA_ASAR_MAX_HEADER_BYTES",
				defaultValue: DEFAULT_ASAR_MAX_HEADER_BYTES,
				minimum: 1,
				maximum: MAXIMUM_ASAR_MAX_HEADER_BYTES,
				unit: "bytes",
				appliesAt: "next_operation",
				provider: "rea-artifact-graph",
				relatedProviders: [...asarRelatedProviders],
				operations: [...asarOperations]
			},
			"ghidra.startup_timeout_ms": {
				updateMode: "runtime",
				...timer,
				environment: "REA_GHIDRA_STARTUP_TIMEOUT_MS",
				defaultValue: DEFAULT_GHIDRA_STARTUP_TIMEOUT_MS,
				appliesAt: "next_startup",
				provider: "ghidra",
				operations: [
					"open_binary",
					"binary_overview",
					"list_documents",
					"list_procedures",
					"search_procedures",
					"list_strings",
					"search_strings",
					"procedure_pseudo_code",
					"procedure_assembly",
					"analyze_function",
					"decompile_all",
					"trace_native_values"
				]
			},
			"hopper.startup_timeout_ms": {
				updateMode: "runtime",
				...timer,
				environment: "REA_HOPPER_STARTUP_TIMEOUT_MS",
				defaultValue: DEFAULT_HOPPER_STARTUP_TIMEOUT_MS,
				appliesAt: "next_startup",
				provider: "hopper",
				operations: [
					"open_binary",
					"binary_overview",
					"list_documents",
					"list_procedures",
					"search_procedures",
					"list_strings",
					"search_strings",
					"procedure_pseudo_code",
					"procedure_assembly",
					"analyze_function",
					"decompile_all",
					"trace_native_values"
				]
			},
			"ghidra.decompile_timeout_seconds": {
				updateMode: "runtime",
				environment: "REA_GHIDRA_DECOMPILE_TIMEOUT_SECONDS",
				defaultValue: null,
				minimum: 1,
				maximum: MAX_GHIDRA_DECOMPILE_TIMEOUT_SECONDS,
				unit: "seconds",
				appliesAt: "next_operation",
				provider: "ghidra",
				operations: ghidraDecompileOperations
			},
			"jadx.operation_timeout_ms": {
				updateMode: "runtime",
				...timer,
				environment: "REA_JADX_OPERATION_TIMEOUT_MS",
				defaultValue: DEFAULT_JADX_OPERATION_TIMEOUT_MS,
				provider: "jadx",
				operations: [
					"inspect_android_package",
					"search_android_classes",
					"inspect_android_class",
					"inspect_android_method",
					"trace_android_references"
				]
			},
			"regex.matching_deadline_ms": {
				updateMode: "runtime",
				...timer,
				environment: "REA_REGEX_MATCHING_DEADLINE_MS",
				defaultValue: DEFAULT_REGEX_MATCHING_DEADLINE_MS,
				maximum: MAX_NODE_TIMER_DELAY_MS,
				provider: "regex",
				relatedProviders: [
					"ida",
					"hopper",
					"kuna"
				],
				operations: ["search_strings", "search_procedures"]
			},
			"regex.worker_heap_request_mib": {
				updateMode: "runtime",
				environment: "REA_REGEX_WORKER_HEAP_REQUEST_MIB",
				defaultValue: 128,
				minimum: 7,
				maximum: MAXIMUM_REGEX_WORKER_HEAP_REQUEST_MIB,
				unit: "MiB",
				appliesAt: "next_worker",
				provider: "regex",
				relatedProviders: [
					"ida",
					"hopper",
					"kuna"
				],
				operations: ["search_strings", "search_procedures"]
			},
			"capture.decoder_old_generation_mib": {
				updateMode: "runtime",
				environment: "REA_CAPTURE_DECODER_OLD_GENERATION_MIB",
				defaultValue: 192,
				minimum: 8,
				maximum: MAXIMUM_CAPTURE_DECODER_OLD_GENERATION_MIB,
				unit: "MiB",
				appliesAt: "next_worker",
				provider: "capture",
				operations: ["inspect_web_network_capture"]
			},
			"capture.packet_json_expansion_bytes": {
				updateMode: "runtime",
				environment: "REA_CAPTURE_PACKET_JSON_EXPANSION_BYTES",
				defaultValue: DEFAULT_CAPTURE_PACKET_JSON_EXPANSION_BYTES,
				minimum: MINIMUM_CAPTURE_PACKET_JSON_EXPANSION_BYTES,
				maximum: MAXIMUM_CAPTURE_PACKET_JSON_EXPANSION_BYTES,
				unit: "bytes",
				appliesAt: "next_operation",
				provider: "tshark-capture",
				operations: ["inspect_packet_capture"]
			},
			"javascript.analysis_timeout_ms": {
				updateMode: "runtime",
				...timer,
				defaultValue: JAVASCRIPT_ANALYSIS_RESOURCE_DEFAULTS.timeoutMs,
				provider: "rea-javascript-application",
				operations: ["analyze_javascript_application"],
				parameter: "analysis_timeout_ms"
			},
			"javascript.max_heap_mb": {
				updateMode: "runtime",
				defaultValue: JAVASCRIPT_ANALYSIS_RESOURCE_DEFAULTS.heapMb,
				minimum: 128,
				maximum: JAVASCRIPT_WORKER_HEAP_MIB_MAXIMUM,
				unit: "MiB",
				appliesAt: "next_worker",
				provider: "rea-javascript-application",
				operations: ["analyze_javascript_application"],
				parameter: "max_heap_mb"
			},
			"javascript.member_mutation_alias_states": {
				updateMode: "runtime",
				environment: "REA_JAVASCRIPT_MEMBER_MUTATION_ALIAS_STATES",
				defaultValue: DEFAULT_JAVASCRIPT_MEMBER_MUTATION_ALIAS_STATES,
				minimum: 1,
				maximum: MAXIMUM_JAVASCRIPT_MEMBER_MUTATION_ALIAS_STATES,
				unit: "count",
				appliesAt: "next_operation",
				provider: "rea-javascript-application",
				relatedProviders: ["web-bundle-static-analysis"],
				operations: ["analyze_javascript_application", "analyze_web_bundle"]
			},
			"wasm.command_timeout_ms": {
				updateMode: "runtime",
				...timer,
				defaultValue: DEFAULT_WASM_COMMAND_TIMEOUT_MS,
				maximum: MAX_NODE_TIMER_DELAY_MS,
				provider: "wabt-artifact",
				operations: ["inspect_wasm_artifact"],
				parameter: "command_timeout_ms"
			},
			"yara.command_timeout_ms": {
				updateMode: "runtime",
				...timer,
				environment: "REA_YARA_COMMAND_TIMEOUT_MS",
				defaultValue: YARA_SETTING_BOUNDS.command_timeout_ms.default_value,
				minimum: YARA_SETTING_BOUNDS.command_timeout_ms.minimum,
				maximum: YARA_SETTING_BOUNDS.command_timeout_ms.maximum,
				provider: "yara.command",
				operations: ["inspect_yara_matches"],
				parameter: "command_timeout_ms"
			},
			"yara.max_output_bytes": {
				updateMode: "runtime",
				environment: "REA_YARA_MAX_OUTPUT_BYTES",
				defaultValue: YARA_SETTING_BOUNDS.max_output_bytes.default_value,
				minimum: YARA_SETTING_BOUNDS.max_output_bytes.minimum,
				maximum: YARA_SETTING_BOUNDS.max_output_bytes.maximum,
				unit: "bytes",
				appliesAt: "next_operation",
				provider: "yara.command",
				operations: ["inspect_yara_matches"],
				parameter: "max_output_bytes"
			},
			"yara.max_matches": {
				updateMode: "runtime",
				environment: "REA_YARA_MAX_MATCHES",
				defaultValue: YARA_SETTING_BOUNDS.max_matches.default_value,
				minimum: YARA_SETTING_BOUNDS.max_matches.minimum,
				maximum: YARA_SETTING_BOUNDS.max_matches.maximum,
				unit: "count",
				appliesAt: "next_operation",
				provider: "yara.command",
				operations: ["inspect_yara_matches"],
				parameter: "max_matches"
			},
			"browser.timeline_retained_bytes": {
				updateMode: "runtime",
				defaultValue: DEFAULT_BROWSER_TIMELINE_RETAINED_BYTES,
				minimum: 1,
				maximum: MAXIMUM_BROWSER_TIMELINE_RETAINED_BYTES,
				unit: "bytes",
				appliesAt: "next_operation",
				provider: "rea-cdp-browser",
				operations: ["observe_web_session"],
				parameter: "timeline_retained_bytes"
			},
			"native.matching_representation_bytes": {
				updateMode: "runtime",
				environment: "REA_NATIVE_MATCHING_REPRESENTATION_BYTES",
				defaultValue: DEFAULT_NATIVE_MATCHING_REPRESENTATION_BYTES,
				minimum: 1,
				maximum: MAXIMUM_NATIVE_MATCHING_REPRESENTATION_BYTES,
				unit: "bytes",
				appliesAt: "next_operation",
				provider: "rea-function-comparison",
				operations: ["match_native_functions"],
				budgetRecoveryContext: "This allowance bounds retained representation. Splitting inventories changes global name and body uniqueness and can change the match results."
			},
			"bridge.max_request_bytes": {
				updateMode: "runtime",
				environment: "REA_BRIDGE_MAX_REQUEST_BYTES",
				defaultValue: DEFAULT_BRIDGE_MAX_REQUEST_BYTES,
				minimum: MINIMUM_BRIDGE_MAX_REQUEST_BYTES,
				maximum: MAXIMUM_BRIDGE_MAX_REQUEST_BYTES,
				unit: "bytes",
				appliesAt: "next_operation",
				provider: "hopper",
				relatedProviders: ["ghidra", "cutter"],
				operations: [
					...hopperAndGhidraBridgeOperations,
					"list_cutter_sessions",
					"cutter_command"
				]
			},
			"bridge.max_reply_bytes": {
				updateMode: "runtime",
				environment: "REA_BRIDGE_MAX_REPLY_BYTES",
				defaultValue: DEFAULT_BRIDGE_MAX_REPLY_BYTES,
				minimum: MINIMUM_BRIDGE_MAX_REPLY_BYTES,
				maximum: MAXIMUM_BRIDGE_MAX_REPLY_BYTES,
				unit: "bytes",
				appliesAt: "next_operation",
				provider: "hopper",
				relatedProviders: ["ghidra"],
				operations: hopperAndGhidraBridgeOperations,
				budgetRecoveryContext: "Request a smaller page or narrower selection. The oversized reply ended the bridge connection. Start a new provider session before retrying."
			},
			"debugger.command_deadline_ms": {
				updateMode: "runtime",
				...timer,
				environment: "REA_DEBUGGER_COMMAND_DEADLINE_MS",
				defaultValue: DEFAULT_DEBUGGER_COMMAND_DEADLINE_MS,
				minimum: 1,
				maximum: MAX_NODE_TIMER_DELAY_MS,
				provider: "gdb",
				relatedProviders: ["rizin"],
				operations: [
					"start_gdb_session",
					"gdb_console",
					"close_gdb_session",
					"start_rizin_debug_session",
					"rizin_debug_command",
					"close_rizin_debug_session"
				]
			},
			"debugger.max_command_output_bytes": {
				updateMode: "runtime",
				environment: "REA_DEBUGGER_MAX_COMMAND_OUTPUT_BYTES",
				defaultValue: DEFAULT_DEBUGGER_MAX_COMMAND_OUTPUT_BYTES,
				minimum: 1,
				maximum: MAXIMUM_DEBUGGER_MAX_COMMAND_OUTPUT_BYTES,
				unit: "bytes",
				appliesAt: "next_operation",
				provider: "gdb",
				relatedProviders: ["rizin"],
				operations: ["gdb_console", "rizin_debug_command"]
			},
			"hopper.caller_scan_budget_ms": {
				updateMode: "runtime",
				...timer,
				environment: "REA_HOPPER_CALLER_SCAN_BUDGET_MS",
				defaultValue: DEFAULT_HOPPER_CALLER_SCAN_BUDGET_MS,
				minimum: 1,
				provider: "hopper",
				operations: [
					"procedure_callers",
					"analyze_function",
					"procedure_references"
				]
			},
			"jeb.mcp_timeout_ms": {
				updateMode: "runtime",
				...timer,
				environment: "REA_JEB_MCP_TIMEOUT_MS",
				defaultValue: DEFAULT_JEB_MCP_TIMEOUT_MS,
				provider: "jeb",
				operations: [
					"inspect_jeb_client",
					"open_jeb_project",
					"list_jeb_units",
					"decompile_jeb_item"
				]
			},
			"kuna.project_timeout_ms": {
				updateMode: "runtime",
				...timer,
				environment: "REA_KUNA_PROJECT_TIMEOUT_MS",
				defaultValue: DEFAULT_KUNA_PROJECT_TIMEOUT_MS,
				provider: "kuna",
				operations: [
					"list_strings",
					"search_strings",
					"list_procedures",
					"search_procedures",
					"xrefs",
					"procedure_callers",
					"procedure_callees",
					"procedure_pseudo_code",
					"procedure_assembly",
					"analyze_function"
				]
			},
			"kuna.function_timeout_ms": {
				updateMode: "runtime",
				...timer,
				environment: "REA_KUNA_TIMEOUT_MS",
				defaultValue: DEFAULT_KUNA_FUNCTION_TIMEOUT_MS,
				provider: "kuna",
				operations: [
					"procedure_pseudo_code",
					"procedure_assembly",
					"analyze_function",
					"list_procedures"
				]
			},
			"pwntools.max_input_bytes": {
				updateMode: "runtime",
				environment: "REA_PWNTOOLS_MAX_INPUT_BYTES",
				defaultValue: DEFAULT_PWNTOOLS_MAX_INPUT_BYTES,
				minimum: 1,
				maximum: MAXIMUM_PWNTOOLS_MAX_INPUT_BYTES,
				unit: "bytes",
				appliesAt: "next_operation",
				provider: "pwntools",
				operations: ["inspect_binary_layout", "inspect_recorded_crash"],
				parameter: "producer_limits.input_bytes"
			},
			"producer.output_bytes": {
				updateMode: "runtime",
				environment: "REA_PRODUCER_OUTPUT_BYTES",
				defaultValue: BOUNDED_PRODUCER_LIMITS.output_bytes,
				minimum: 1,
				maximum: Number.MAX_SAFE_INTEGER,
				unit: "bytes",
				appliesAt: "next_operation",
				provider: "producer",
				relatedProviders: [
					"tshark-capture",
					"sigrok-recording",
					"apktool",
					"rea-artifact-graph"
				],
				operations: [
					"inspect_packet_capture",
					"decode_signal_recording",
					"inspect_signal_decoders",
					"decode_android_resources",
					"inspect_asset_catalog"
				],
				parameter: "producer_limits.output_bytes"
			},
			"windows.change_time_drift_ms": {
				updateMode: "runtime",
				environment: "REA_WINDOWS_CHANGE_TIME_DRIFT_MS",
				defaultValue: DEFAULT_WINDOWS_CHANGE_TIME_DRIFT_MS,
				minimum: 1,
				maximum: MAXIMUM_WINDOWS_CHANGE_TIME_DRIFT_MS,
				unit: "ms",
				appliesAt: "next_operation",
				provider: "rea-artifact-graph",
				relatedProviders: ["jadx"],
				operations: windowsChangeTimeOperations
			},
			"windows.change_time_settle_poll_ms": {
				updateMode: "runtime",
				environment: "REA_WINDOWS_CHANGE_TIME_SETTLE_POLL_MS",
				defaultValue: 25,
				minimum: 1,
				maximum: MAXIMUM_WINDOWS_CHANGE_TIME_SETTLE_POLL_MS,
				unit: "ms",
				appliesAt: "next_operation",
				provider: "rea-artifact-graph",
				relatedProviders: ["jadx"],
				operations: windowsChangeTimeOperations
			},
			"windows.change_time_settle_max_polls": {
				updateMode: "runtime",
				environment: "REA_WINDOWS_CHANGE_TIME_SETTLE_MAX_POLLS",
				defaultValue: 40,
				minimum: 1,
				maximum: MAXIMUM_WINDOWS_CHANGE_TIME_SETTLE_MAX_POLLS,
				unit: "count",
				appliesAt: "next_operation",
				provider: "rea-artifact-graph",
				relatedProviders: ["jadx"],
				operations: windowsChangeTimeOperations
			},
			"zstd.max_frames": {
				updateMode: "runtime",
				environment: "REA_ZSTD_MAX_FRAMES",
				defaultValue: DEFAULT_ZSTD_MAX_FRAMES,
				minimum: 1,
				maximum: MAXIMUM_ZSTD_MAX_FRAMES,
				unit: "count",
				appliesAt: "next_operation",
				provider: "rea-artifact-graph",
				relatedProviders: [
					"gpu-code-objects",
					"rea-dwarf-units",
					"rea-native-toolchain",
					"rea-elf-notes",
					"rea-binary-hardening",
					"rea-elf-unwind-ranges",
					"rea-native-exports",
					"rea-native-initializers",
					"rea-kernel-module",
					"rea-elf-debug-link",
					"go-build-info",
					"rust-auditable",
					"il2cpp-metadata",
					"jadx"
				],
				operations: [
					"inspect_artifact",
					"extract_artifact",
					"inspect_gpu_code_objects",
					"inspect_dwarf_units",
					"identify_native_toolchain",
					"inspect_elf_notes",
					"inspect_binary_hardening",
					"inspect_elf_unwind_ranges",
					"inspect_native_exports",
					"inspect_native_initializers",
					"inspect_kernel_module",
					"inspect_elf_debug_link",
					"inspect_go_binary",
					"inspect_rust_binary",
					"inspect_il2cpp_metadata",
					"inspect_android_jni_bindings"
				]
			},
			"delivery.agent_result_budget_bytes": {
				updateMode: "runtime",
				environment: "REA_AGENT_RESULT_BUDGET_BYTES",
				defaultValue: DEFAULT_AGENT_RESULT_BUDGET_BYTES,
				minimum: MINIMUM_AGENT_RESULT_BUDGET_BYTES,
				maximum: MAXIMUM_AGENT_RESULT_BUDGET_BYTES,
				unit: "bytes",
				appliesAt: "next_operation",
				provider: "rea-delivery",
				operations: AGENT_BUDGET_OPERATIONS
			},
			"delivery.cli_retained_evidence_bytes": {
				updateMode: "runtime",
				environment: "REA_CLI_RETAINED_EVIDENCE_BYTES",
				defaultValue: DEFAULT_CLI_RETAINED_EVIDENCE_BYTES,
				minimum: 0,
				maximum: MAXIMUM_CLI_RETAINED_EVIDENCE_BYTES,
				unit: "bytes",
				appliesAt: "next_operation",
				provider: "rea-delivery",
				operations: AGENT_BUDGET_OPERATIONS
			}
		};
		analysisSettingIds = Object.keys(ANALYSIS_SETTINGS);
		analysisSettingIdSchema = z.enum(analysisSettingIds);
		analysisSettingLimitSchema = z.strictObject({
			setting: analysisSettingIdSchema,
			effective_value: z.number().nullable(),
			unit: z.enum([
				"bytes",
				"ms",
				"seconds",
				"MiB",
				"count"
			]),
			minimum: z.number(),
			maximum: z.number(),
			source: z.enum([
				"default",
				"setting",
				"runtime",
				"request"
			]).exactOptional(),
			applies_at: z.enum([
				"next_operation",
				"next_worker",
				"next_startup"
			]),
			agent_editable: z.literal(true),
			scope: z.literal("rea-runtime"),
			update_mode: z.enum([
				"runtime",
				"restart",
				"parameter"
			]),
			pending_restart: z.literal(false),
			required_value: z.number().exactOptional(),
			parameter: z.string().exactOptional()
		});
		analysisParameterLimitSchema = z.strictObject({
			control_kind: z.literal("parameter"),
			parameter: z.string(),
			effective_value: z.number(),
			unit: z.enum([
				"bytes",
				"ms",
				"seconds",
				"MiB",
				"count"
			]),
			minimum: z.number(),
			maximum: z.number(),
			default_value: z.number(),
			applies_at: z.literal("next_call"),
			required_value: z.number().exactOptional()
		});
		analysisResultLimitSchema = z.union([analysisSettingLimitSchema, analysisParameterLimitSchema]);
		recordedControlSchemas = z.registry();
		recordedControlSchemas.add(analysisSettingLimitSchema, { recordedControl: true });
		recordedControlSchemas.add(analysisParameterLimitSchema, { recordedControl: true });
		analysisSettingDefinition = (id) => ANALYSIS_SETTINGS[id];
		analysisSettingValueSchema = (id) => {
			const definition = analysisSettingDefinition(id);
			const number = z.number().int().min(definition.minimum).max(definition.maximum);
			return id === "ghidra.decompile_timeout_seconds" || id === "ghidra.decompile_max_payload_mib" ? number.nullable() : number;
		};
		selectedAnalysisSetting = (request, override, fallback) => {
			if (request !== undefined) return {
				value: request,
				source: "request"
			};
			if (override !== undefined) return {
				value: override,
				source: "runtime"
			};
			return {
				value: fallback,
				source: "default"
			};
		};
		analysisSettingLimit = (setting, effective_value, source) => {
			const definition = analysisSettingDefinition(setting);
			return {
				setting,
				effective_value,
				...source === undefined ? {} : { source },
				unit: definition.unit,
				minimum: definition.minimum,
				maximum: definition.maximum,
				applies_at: definition.appliesAt,
				agent_editable: true,
				scope: "rea-runtime",
				update_mode: source === "request" ? "parameter" : definition.updateMode,
				pending_restart: false,
				...definition.parameter === undefined ? {} : { parameter: definition.parameter }
			};
		};
		invocationLimit = (limit) => {
			if (!("control_kind" in limit)) return invocationSettingLimit(limit);
			return limit.control_kind === "environment" ? {
				...limit,
				applies_at: "next_invocation"
			} : { ...limit };
		};
		invocationSettingLimit = ({ applies_at: _appliesAt, scope: _scope, ...facts }) => {
			const environment = analysisSettingDefinition(facts.setting).environment;
			return {
				...facts,
				applies_at: "next_invocation",
				scope: "rea-invocation",
				...environment === undefined ? {} : { environment }
			};
		};
	})))();
}

// dist/domain/safeJson.js
var failedParse, safeParseUtf8Json, safeParseJson;
function init_safeJson() {
	return (init_safeJson = __esmMin((() => {
		init_strictUtf8();
		init_errorMessage();
		failedParse = (cause) => ({
			ok: false,
			error: errorMessage(cause),
			cause
		});
		safeParseUtf8Json = (bytes) => {
			let text;
			try {
				text = decodeStrictUtf8(bytes, "preserve");
			} catch (cause) {
				return failedParse(cause);
			}
			return safeParseJson(text);
		};
		safeParseJson = (value, reviver) => {
			try {
				return {
					ok: true,
					value: JSON.parse(value, reviver)
				};
			} catch (cause) {
				return failedParse(cause);
			}
		};
	})))();
}

// dist/domain/artifactIntegrity.js
var sha256, md5, crc32, artifactIntegrityClaimSchema, artifactSha256PairSchema, artifactMd5PairSchema, artifactDfuCrc32PairSchema, artifactCrc32PairSchema, artifactIntegrityPair, artifactIntegrityPairOf, signedAfterPackingExplanationSchema, artifactIntegrityDetails, artifactContainerIntegrityDetails, projectedDigests, projectArtifactIntegrityDetails;
function init_artifactIntegrity() {
	return (init_artifactIntegrity = __esmMin((() => {
		sha256 = z.string().regex(/^[a-f0-9]{64}$/u);
		md5 = z.string().regex(/^[a-f0-9]{32}$/u);
		crc32 = z.string().regex(/^[a-f0-9]{8}$/u);
		artifactIntegrityClaimSchema = z.discriminatedUnion("algorithm", [z.strictObject({
			algorithm: z.literal("sha256"),
			digest: sha256
		}), z.strictObject({
			algorithm: z.literal("md5"),
			digest: md5
		})]);
		artifactSha256PairSchema = z.object({
			declared_sha256: sha256,
			observed_sha256: sha256
		});
		artifactMd5PairSchema = z.object({
			algorithm: z.literal("md5"),
			declared_md5: md5,
			observed_md5: md5
		});
		artifactDfuCrc32PairSchema = z.object({
			algorithm: z.literal("dfu-crc32"),
			declared_crc32: crc32,
			observed_crc32: crc32
		});
		artifactCrc32PairSchema = z.object({
			algorithm: z.literal("crc32"),
			declared_crc32: crc32,
			observed_crc32: crc32
		});
		artifactIntegrityPair = (claim, observed) => claim.algorithm === "sha256" ? {
			declared_sha256: claim.digest,
			observed_sha256: observed
		} : {
			algorithm: "md5",
			declared_md5: claim.digest,
			observed_md5: observed
		};
		artifactIntegrityPairOf = (pair) => {
			if ("declared_sha256" in pair) return {
				declared_sha256: pair.declared_sha256,
				observed_sha256: pair.observed_sha256
			};
			return pair.algorithm === "md5" ? {
				algorithm: pair.algorithm,
				declared_md5: pair.declared_md5,
				observed_md5: pair.observed_md5
			} : {
				algorithm: pair.algorithm,
				declared_crc32: pair.declared_crc32,
				observed_crc32: pair.observed_crc32
			};
		};
		signedAfterPackingExplanationSchema = z.strictObject({
			kind: z.literal("signed-after-packing"),
			platform: z.literal("pe-authenticode"),
			unsigned_sha256: sha256,
			certificate_table_bytes: z.number().int().nonnegative().max(Number.MAX_SAFE_INTEGER),
			signer_subjects: z.array(z.string()),
			/** False when a signer identity or certificate table could not be resolved. */
			signer_subjects_complete: z.boolean()
		});
		artifactIntegrityDetails = (logicalPath, claim, observed, unpacked, signingExplanation) => ({
			logicalPath,
			unpacked,
			...claim?.algorithm === "md5" ? {
				algorithm: "md5",
				declaredMd5: claim.digest,
				calculatedMd5: observed
			} : {
				declaredSha256: claim?.digest ?? null,
				calculatedSha256: observed,
				...signingExplanation === undefined ? {} : { signingExplanation }
			}
		});
		artifactContainerIntegrityDetails = (logicalPath, pair) => ({
			logicalPath,
			unpacked: false,
			algorithm: pair.algorithm,
			declaredCrc32: pair.declared_crc32,
			calculatedCrc32: pair.observed_crc32
		});
		projectedDigests = (details) => {
			if ("declaredSha256" in details) return {
				declared_sha256: details.declaredSha256,
				calculated_sha256: details.calculatedSha256,
				...details.signingExplanation === undefined ? {} : { signing_explanation: details.signingExplanation }
			};
			return details.algorithm === "md5" ? {
				algorithm: details.algorithm,
				declared_md5: details.declaredMd5,
				calculated_md5: details.calculatedMd5
			} : {
				algorithm: details.algorithm,
				declared_crc32: details.declaredCrc32,
				calculated_crc32: details.calculatedCrc32
			};
		};
		projectArtifactIntegrityDetails = (details) => ({
			logical_path: details.logicalPath,
			...projectedDigests(details),
			unpacked: details.unpacked
		});
	})))();
}

// dist/domain/analysisErrorRecovery.js
var analysisCleanupRetrySchema, cleanupRetryRecovery, cleanupRetryRemediation, analysisErrorRecoverySchema;
function init_analysisErrorRecovery() {
	return (init_analysisErrorRecovery = __esmMin((() => {
		analysisCleanupRetrySchema = z.object({ operation: z.literal("close_binary") }).strict();
		cleanupRetryRecovery = (retry) => ({
			kind: "retry_cleanup",
			operation: retry.operation
		});
		cleanupRetryRemediation = (retry) => `This connection retains that cleanup. Keep it open; after the reported condition settles or is resolved, call ${retry.operation} without snapshot_path and check its result. That call retries the retained cleanup without rerunning the failed analysis, preserves investigation Evidence and Unknown history, and can report cleanup_incomplete again.`;
		analysisErrorRecoverySchema = z.discriminatedUnion("kind", [
			z.object({
				kind: z.literal("inspect_input_contract"),
				operation: z.string().min(1)
			}).strict(),
			z.object({
				kind: z.literal("inspect_timeout_state"),
				operation: z.string().min(1),
				timeout_ms: z.number().int().positive()
			}).strict(),
			z.object({
				kind: z.literal("retry_cleanup"),
				operation: z.string().min(1)
			}).strict()
		]);
	})))();
}

// dist/domain/artifactOperationError.js
var ARTIFACT_INTEGRITY_CHECKS, INTEGRITY_CHECK_MEANS_CHANGED, integrityCheckMeansChanged, ArtifactOperationError, artifactFailureMessage;
function init_artifactOperationError() {
	return (init_artifactOperationError = __esmMin((() => {
		init_artifactIntegrity();
		init_analysisErrorBase();
		ARTIFACT_INTEGRITY_CHECKS = [
			"foreign-entry",
			"entry-metadata",
			"container-identity",
			"admitted-identity",
			"unpacked-entry-identity",
			"member-identity",
			"image-checksum",
			"read-coverage",
			"declared-size",
			"reader-ownership",
			"declared-digest",
			"layout-consistency",
			"reconstruction",
			"inventory-node",
			"output-readback",
			"output-lifecycle",
			"traversal-coverage"
		];
		INTEGRITY_CHECK_MEANS_CHANGED = {
			"foreign-entry": false,
			"entry-metadata": false,
			"container-identity": true,
			"admitted-identity": false,
			"unpacked-entry-identity": true,
			"member-identity": true,
			"image-checksum": false,
			"read-coverage": true,
			"declared-size": false,
			"reader-ownership": false,
			"declared-digest": false,
			"layout-consistency": false,
			reconstruction: false,
			"inventory-node": false,
			"output-readback": false,
			"output-lifecycle": false,
			"traversal-coverage": true
		};
		integrityCheckMeansChanged = (check) => check !== undefined && INTEGRITY_CHECK_MEANS_CHANGED[check];
		ArtifactOperationError = class extends AnalysisError {
			operation;
			reason;
			artifactDetails;
			detail;
			_tag = "ArtifactOperationError";
			userMessage;
			remediationAction;
			admission;
			boundary;
			readerLimit;
			parserLimit;
			/** For a `limit` reason, the release-fixed allowance that refused the input. */
			fixedAllowance;
			/** For an `integrity` reason, the check the producing reader named. */
			integrityCheck;
			constructor(operation, reason, artifactDetails, detail, options) {
				super(artifactFailureMessage(operation, reason, artifactDetails), options);
				this.operation = operation;
				this.reason = reason;
				this.artifactDetails = artifactDetails;
				this.detail = detail;
				this.admission = options?.admission;
				this.boundary = options?.boundary;
				this.readerLimit = options?.readerLimit;
				this.parserLimit = options?.parserLimit;
				this.fixedAllowance = options?.fixedAllowance;
				this.integrityCheck = options?.integrityCheck;
				this.remediationAction = options?.remediationAction;
				this.userMessage = options?.userMessage ?? (options?.admission === undefined ? undefined : detail);
			}
		};
		artifactFailureMessage = (operation, reason, details) => {
			const message = `Artifact ${operation} failed: ${reason}`;
			if (details === undefined) return message;
			const { logical_path, ...facts } = projectArtifactIntegrityDetails(details);
			const description = Object.entries(facts).map(([key, value]) => `${key}=${String(value ?? "unavailable")}`).join(", ");
			return `${message} at ${logical_path} (${description})`;
		};
	})))();
}

// dist/domain/apple/appleBundleTypes.js
var APPLE_BUNDLE_EXTENSION, OPENABLE_APPLE_BUNDLE_EXTENSIONS, openableAppleBundleExtension, UNOPENED_APPLE_BUNDLE_EXTENSIONS, isUnopenedAppleBundleExtension, OPENABLE_APPLE_BUNDLE_TYPES_TEXT, INFO_PLIST_DECODE_MIB;
function init_appleBundleTypes() {
	return (init_appleBundleTypes = __esmMin((() => {
		APPLE_BUNDLE_EXTENSION = /\.(?:app|appex|xpc|framework|systemextension|dext|bundle|plugin|qlgenerator|mdimporter)$/iu;
		OPENABLE_APPLE_BUNDLE_EXTENSIONS = [
			".app",
			".appex",
			".framework",
			".xpc",
			".systemextension",
			".bundle",
			".plugin"
		];
		openableAppleBundleExtension = (extension) => {
			const lower = extension.toLowerCase();
			return OPENABLE_APPLE_BUNDLE_EXTENSIONS.find((candidate) => candidate === lower);
		};
		UNOPENED_APPLE_BUNDLE_EXTENSIONS = [
			".dext",
			".kext",
			".qlgenerator",
			".mdimporter"
		];
		isUnopenedAppleBundleExtension = (extension) => UNOPENED_APPLE_BUNDLE_EXTENSIONS.includes(extension.toLowerCase());
		OPENABLE_APPLE_BUNDLE_TYPES_TEXT = OPENABLE_APPLE_BUNDLE_EXTENSIONS.join(", ");
		INFO_PLIST_DECODE_MIB = 16;
	})))();
}

export { DEFAULT_ANDROID_DTBO_READER_LIMITS as $, wasmArtifactMatchesSubject as $t, ANALYSIS_SETTINGS as A, parameterBudgetSchema as An, init_producerResourceLimits as At, selectedAnalysisSetting as B, yaraMatchesSchema as Bt, artifactSha256PairSchema as C, init_javascriptSemanticPrecision as Cn, artifactReaderLimitsInputSchema as Ct, init_safeJson as D, parameterBudgetDefaultsFor as Dn, BOUNDED_PRODUCER_LIMITS as Dt, signedAfterPackingExplanationSchema as E, init_parameterBudget as En, resolveArtifactReaderLimits as Et, analysisSettingIds as F, init_configurationErrors as Fn, YARA_FILE_BYTES as Ft, isRetainedViewOperation as G, WABT_ACCEPTED_RANGE as Gt, eachOf as H, init_artifactReportSource as Ht, analysisSettingLimit as I, YARA_SETTING_BOUNDS as It, init_nativeOperations as J, WABT_VERSION as Jt, NATIVE_INVENTORY_OPERATIONS as K, WABT_RELEASE_LINE as Kt, analysisSettingValueSchema as L, init_yaraMatches as Lt, analysisResultLimitSchema as M, ConfigurationError as Mn, producerResourceLimitsSchema as Mt, analysisSettingDefinition as N, NO_TARGET_RECOVERY as Nn, resolveProducerLimits as Nt, safeParseJson as O, parameterBudgetLimit as On, boundedProducerLimitsResultSchema as Ot, analysisSettingIdSchema as P, NoBinaryOpenError as Pn, INSPECT_YARA_MATCHES_OPERATION as Pt, ARTIFACT_MEMBER_COUNT_SETTING as Q, inspectWasmArtifactInputSchema as Qt, init_analysisSettingDefinitions as R, inspectYaraMatchesInputSchema as Rt, artifactMd5PairSchema as S, JAVASCRIPT_SEMANTIC_PRECISION_DEFAULTS as Sn, artifactReaderLimitMaximum as St, projectArtifactIntegrityDetails as T, resolveJavaScriptSemanticPrecision as Tn, init_artifactReaderLimits as Tt, init_retainedViewOperations as U, DEFAULT_WASM_COMMAND_TIMEOUT_MS as Ut, RETAINED_VIEW_OPERATIONS as V, artifactReportSourceSchema as Vt, isAgentBudgetOperation as W, MAX_WASM_ARTIFACT_PATHS as Wt, isNativeObservationOperation as X, WASM_RESOURCE_MAXIMUMS as Xt, isNativeInventoryOperation as Y, WASM_RESOURCE_DEFAULTS as Yt, ARTIFACT_MEMBER_COUNT_PARAMETERS as Z, init_wasmArtifact as Zt, artifactDfuCrc32PairSchema as _, init_javascriptAnalysisResourceControls as _n, DEFAULT_WXAPKG_READER_LIMITS as _t, openableAppleBundleExtension as a, wasmInterfaceByteBudgetLimit as an, DEFAULT_BUN_READER_LIMITS as at, artifactIntegrityPair as b, javaScriptSemanticCeilingCoverage as bn, MAX_KUBERNETES_AUDIT_LINE_BYTES as bt, init_artifactOperationError as c, wasmInterfaceSchema as cn, DEFAULT_DOTNET_BUNDLE_READER_LIMITS as ct, analysisErrorRecoverySchema as d, JAVASCRIPT_PARENT_CHECKPOINT_HEAP_REMEDIATION as dn, DEFAULT_ISO9660_READER_LIMITS as dt, wasmArtifactSchema as en, DEFAULT_ANDROID_SPARSE_IMAGE_READER_LIMITS as et, cleanupRetryRecovery as f, JAVASCRIPT_PARENT_HEAP_NODE_OPTIONS as fn, DEFAULT_KUBERNETES_AUDIT_LOG_READER_LIMITS as ft, artifactCrc32PairSchema as g, JAVASCRIPT_WORKER_HEAP_MIB_MAXIMUM as gn, DEFAULT_TAR_READER_LIMITS as gt, artifactContainerIntegrityDetails as h, JAVASCRIPT_STATIC_FACT_BYTES as hn, DEFAULT_SWF_READER_LIMITS as ht, isUnopenedAppleBundleExtension as i, init_wasmInterface as in, DEFAULT_AR_READER_LIMITS as it, analysisParameterLimitSchema as j, BinaryTargetError as jn, producerLimitControl as jt, safeParseUtf8Json as k, parameterBudgetLimitFor as kn, boundedProducerLimitsSchema as kt, integrityCheckMeansChanged as l, JAVASCRIPT_ANALYSIS_RESOURCE_DEFAULTS as ln, DEFAULT_DOTNET_RESOURCES_READER_LIMITS as lt, init_analysisErrorRecovery as m, JAVASCRIPT_SEMANTIC_ITEM_MAXIMUM as mn, DEFAULT_NODE_SEA_READER_LIMITS as mt, OPENABLE_APPLE_BUNDLE_TYPES_TEXT as n, DEFAULT_WASM_INTERFACE_REPRESENTATION_BYTES as nn, DEFAULT_ANDROID_VBMETA_READER_LIMITS as nt, ARTIFACT_INTEGRITY_CHECKS as o, wasmInterfaceByteBudgetSchema as on, DEFAULT_DENO_READER_LIMITS as ot, cleanupRetryRemediation as p, JAVASCRIPT_PARENT_RESULT_BUDGET_REMEDIATION as pn, DEFAULT_MEDIA_ASSET_READER_LIMITS as pt, NATIVE_OBSERVATION_OPERATIONS as q, WABT_SOURCE_COMMIT as qt, init_appleBundleTypes as r, MAX_WASM_INTERFACE_REPRESENTATION_BYTES as rn, DEFAULT_ARTIFACT_MEMBER_COUNT as rt, ArtifactOperationError as s, wasmInterfaceEntryRepresentationBytes as sn, DEFAULT_DOTNET_ASSEMBLY_READER_LIMITS as st, APPLE_BUNDLE_EXTENSION as t, wasmResourceLimits as tn, DEFAULT_ANDROID_SUPER_IMAGE_READER_LIMITS as tt, analysisCleanupRetrySchema as u, JAVASCRIPT_ANALYSIS_TRANSFER_RECORD_BYTES as un, DEFAULT_GODOT_READER_LIMITS as ut, artifactIntegrityClaimSchema as v, javaScriptAnalysisCoverageLimits as vn, DEFAULT_ZIP_READER_LIMITS as vt, init_artifactIntegrity as w, javaScriptSemanticPrecisionSchema as wn, artifactReaderLimitsSchema as wt, artifactIntegrityPairOf as x, javaScriptWorkerHeapExhaustionRecovery as xn, artifactMemberCountSelected as xt, artifactIntegrityDetails as y, javaScriptAnalysisResourceControlsSchema as yn, MAXIMUM_ARTIFACT_READER_COUNT as yt, invocationLimit as z, yaraFileBytesLimit as zt };