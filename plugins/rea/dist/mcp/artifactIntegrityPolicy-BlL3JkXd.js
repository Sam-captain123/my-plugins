import { t as __esmMin } from "./rolldown-runtime-2uK-DVrA.js";
import { An as parameterBudgetSchema, At as init_producerResourceLimits, En as init_parameterBudget, Ht as init_artifactReportSource, Mt as producerResourceLimitsSchema, Nt as resolveProducerLimits, On as parameterBudgetLimit, Vt as artifactReportSourceSchema } from "./appleBundleTypes-uuQCYmRH.js";
import { on as currentAnalysisSettingOverride, sn as init_analysisOperationSnapshot } from "./zstandardFrameWire-BY5jijya.js";
import { D as DEFAULT_PWNTOOLS_MAX_INPUT_BYTES, j as MAXIMUM_AGENT_RESULT_BUDGET_BYTES, l as DEFAULT_CLI_RETAINED_EVIDENCE_BYTES, lt as init_analysisResourceLimits, n as DEFAULT_AGENT_RESULT_BUDGET_BYTES, rt as MINIMUM_AGENT_RESULT_BUDGET_BYTES, z as MAXIMUM_CLI_RETAINED_EVIDENCE_BYTES } from "./analysisResourceLimits-8c5xlWq0.js";
import { Dt as knownCoverageStatusSchema, H as absoluteLocalPathStringSchema, Tt as init_coverage, U as init_localPath, o as init_jsonValue, s as jsonObjectSchema } from "./jsonValue-CgKR-vlZ.js";
import { B as init_digests, z as digestSchema } from "./jsonSerialization-6957i1gK.js";
import { Am as DEFAULT_PWNTOOLS_TIMEOUT_MS, Nm as init_nativeDeadlines } from "./procedurePseudocodeSummarySchema-DrYs_WVW.js";
import { n as jsonValueByteLength, t as init_jsonValueByteLength } from "./jsonValueByteLength-BXgP5t-5.js";
import { z } from "zod";

// dist/domain/native/pwntoolsResourceLimits.js
var PWNTOOLS_LIMITS, pwntoolsProducerLimitsSchema, resolvePwntoolsLimits, pwntoolsProducerLimitsField;
function init_pwntoolsResourceLimits() {
	return (init_pwntoolsResourceLimits = __esmMin((() => {
		init_analysisResourceLimits();
		init_producerResourceLimits();
		init_nativeDeadlines();
		PWNTOOLS_LIMITS = {
			input_bytes: DEFAULT_PWNTOOLS_MAX_INPUT_BYTES,
			output_bytes: 64 * 1024 * 1024,
			diagnostic_bytes: 1024 * 1024,
			command_timeout_ms: DEFAULT_PWNTOOLS_TIMEOUT_MS,
			address_space_bytes: 3 * 1024 * 1024 * 1024,
			cpu_seconds: 30
		};
		pwntoolsProducerLimitsSchema = producerResourceLimitsSchema.omit({ command_timeout_ms: true });
		resolvePwntoolsLimits = (selected, inputBytes = PWNTOOLS_LIMITS.input_bytes) => resolveProducerLimits({
			...PWNTOOLS_LIMITS,
			input_bytes: inputBytes,
			file_bytes: selected?.output_bytes ?? PWNTOOLS_LIMITS.output_bytes
		}, selected);
		pwntoolsProducerLimitsField = pwntoolsProducerLimitsSchema.optional().describe(`Per-call owned Python input, output, diagnostic, address-space and file bytes, and CPU seconds. Defaults: input ${PWNTOOLS_LIMITS.input_bytes}, output ${PWNTOOLS_LIMITS.output_bytes}, diagnostics ${PWNTOOLS_LIMITS.diagnostic_bytes}, address space ${PWNTOOLS_LIMITS.address_space_bytes} bytes, CPU ${PWNTOOLS_LIMITS.cpu_seconds} seconds. File allowance follows selected output_bytes unless file_bytes is explicit. input_bytes overrides REA_PWNTOOLS_MAX_INPUT_BYTES. Positive safe integers; applies on the next call without restart. Tighter inherited OS limits are retained. pwntools_timeout_ms remains the independent wall deadline.`);
	})))();
}

// dist/domain/agentResultBudget.js
var AGENT_RESULT_BUDGET_SETTING, ESTIMATED_JSON_BYTES_PER_TOKEN, AGENT_RESULT_BUDGET_ENVIRONMENT, decimalInteger, seedConstraint, agentResultBudgetBytesSchema, CLI_RETAINED_EVIDENCE_SETTING, CLI_RETAINED_EVIDENCE_ENVIRONMENT, retentionConstraint, cliRetainedEvidenceBytesSchema, cliRetainedEvidenceBytes, currentAgentResultBudget, estimatedJsonTokens, budgetedSummaryBytes, PARTIAL_OBSERVATION_DELIVERY, failureEnvelopeBytes, sizeAndBudget, FAILURE_DELIVERY, OMITTED_FAILURE_DETAILS, TRUNCATED_FAILURE_FIELDS, EVIDENCE_OUTPUT_PLACEHOLDER, agentBudgetDeliverySchema, RERUN_ARGUMENTS, pageSource, recoveryNote, failureRecoveryNote, agentBudgetDelivery, agentBudgetSummaryResultOf;
function init_agentResultBudget() {
	return (init_agentResultBudget = __esmMin((() => {
		init_analysisResourceLimits();
		init_analysisOperationSnapshot();
		init_jsonValueByteLength();
		AGENT_RESULT_BUDGET_SETTING = "delivery.agent_result_budget_bytes";
		ESTIMATED_JSON_BYTES_PER_TOKEN = 3;
		AGENT_RESULT_BUDGET_ENVIRONMENT = "REA_AGENT_RESULT_BUDGET_BYTES";
		decimalInteger = /^[1-9]\d*$/u;
		seedConstraint = `${AGENT_RESULT_BUDGET_ENVIRONMENT} must be a decimal integer from ${String(MINIMUM_AGENT_RESULT_BUDGET_BYTES)} to ${String(MAXIMUM_AGENT_RESULT_BUDGET_BYTES)} bytes; the default is ${String(DEFAULT_AGENT_RESULT_BUDGET_BYTES)}.`;
		agentResultBudgetBytesSchema = z.string().regex(decimalInteger, { error: seedConstraint }).transform(Number).pipe(z.int().min(MINIMUM_AGENT_RESULT_BUDGET_BYTES, { error: seedConstraint }).max(MAXIMUM_AGENT_RESULT_BUDGET_BYTES, { error: seedConstraint }));
		CLI_RETAINED_EVIDENCE_SETTING = "delivery.cli_retained_evidence_bytes";
		CLI_RETAINED_EVIDENCE_ENVIRONMENT = "REA_CLI_RETAINED_EVIDENCE_BYTES";
		retentionConstraint = `${CLI_RETAINED_EVIDENCE_ENVIRONMENT} must be a decimal integer from ${String(0)} to ${String(MAXIMUM_CLI_RETAINED_EVIDENCE_BYTES)} bytes; 0 turns retention off and the default is ${String(DEFAULT_CLI_RETAINED_EVIDENCE_BYTES)}.`;
		cliRetainedEvidenceBytesSchema = z.string().regex(/^(0|[1-9]\d*)$/u, { error: retentionConstraint }).transform(Number).pipe(z.int().min(0, { error: retentionConstraint }).max(MAXIMUM_CLI_RETAINED_EVIDENCE_BYTES, { error: retentionConstraint }));
		cliRetainedEvidenceBytes = (seed) => {
			if (seed === undefined) return DEFAULT_CLI_RETAINED_EVIDENCE_BYTES;
			const parsed = cliRetainedEvidenceBytesSchema.safeParse(seed);
			return parsed.success ? parsed.data : 0;
		};
		currentAgentResultBudget = (seed) => {
			const override = currentAnalysisSettingOverride(AGENT_RESULT_BUDGET_SETTING);
			if (override !== undefined) return {
				bytes: override,
				source: "runtime"
			};
			if (seed === undefined) return {
				bytes: DEFAULT_AGENT_RESULT_BUDGET_BYTES,
				source: "default"
			};
			const parsed = agentResultBudgetBytesSchema.safeParse(seed);
			return parsed.success ? {
				bytes: parsed.data,
				source: "setting"
			} : undefined;
		};
		estimatedJsonTokens = (bytes) => Math.ceil(bytes / 3);
		budgetedSummaryBytes = (input) => {
			const { budget, evidence } = input;
			if (input.detail !== undefined || budget === undefined || !input.retained || !input.pageable) return undefined;
			const remaining = Math.max(0, budget.bytes - (input.envelopeBytes ?? 0));
			return jsonValueByteLength(evidence, remaining) <= remaining ? undefined : jsonValueByteLength(evidence);
		};
		PARTIAL_OBSERVATION_DELIVERY = "partial_observation_delivery";
		failureEnvelopeBytes = (failure) => {
			const details = failure.details !== null && typeof failure.details === "object" && !Array.isArray(failure.details) ? {
				...failure.details,
				partial_observation: null
			} : failure.details;
			return jsonValueByteLength({
				...failure,
				...details === undefined ? {} : { details }
			});
		};
		sizeAndBudget = (completeBytes, budget) => `${String(completeBytes)} bytes (about ${String(estimatedJsonTokens(completeBytes))} tokens, estimated at ${String(3)} bytes per token), over the agent result budget of ${String(budget.bytes)} bytes (${AGENT_RESULT_BUDGET_SETTING}, source ${budget.source})`;
		FAILURE_DELIVERY = "failure_delivery";
		OMITTED_FAILURE_DETAILS = "omitted_details";
		TRUNCATED_FAILURE_FIELDS = "truncated_fields";
		EVIDENCE_OUTPUT_PLACEHOLDER = "<new-bundle-path>";
		agentBudgetDeliverySchema = z.strictObject({
			kind: z.literal("agent-budget-summary"),
			setting: z.literal(AGENT_RESULT_BUDGET_SETTING),
			budget_bytes: z.int().positive(),
			budget_source: z.enum([
				"default",
				"setting",
				"runtime"
			]),
			budget_minimum: z.int().positive(),
			budget_maximum: z.int().positive(),
			complete_bytes: z.int().positive(),
			estimated_complete_tokens: z.int().positive(),
			evidence_id: z.string().min(1),
			retained: z.enum([
				"session",
				"evidence-file",
				"cache-file",
				"not-retained"
			]),
			next: z.strictObject({
				operation: z.literal("inspect_analysis_view"),
				arguments: z.strictObject({
					source: z.record(z.string(), z.string()),
					retain_page: z.literal(false).optional(),
					view: z.strictObject({
						kind: z.literal("evidence-json"),
						offset: z.literal(0)
					})
				})
			}).optional(),
			rerun: z.strictObject({
				complete: z.array(z.string()).readonly(),
				retained: z.array(z.string()).readonly()
			}).optional(),
			retention_failure: z.string().optional(),
			note: z.string().min(1)
		});
		RERUN_ARGUMENTS = {
			complete: ["--detail", "complete"],
			retained: ["--evidence_output", EVIDENCE_OUTPUT_PLACEHOLDER]
		};
		pageSource = (evidenceId, recovery) => {
			if (recovery.kind === "session") return {
				kind: "retained-evidence",
				evidence_id: evidenceId
			};
			if ((recovery.kind === "evidence-file" || recovery.kind === "cache-file") && recovery.path !== undefined) return {
				kind: "evidence-file",
				path: recovery.path,
				evidence_id: evidenceId
			};
			return undefined;
		};
		recoveryNote = (recovery) => {
			if (recovery.kind === "session") return `It is retained in this session: next pages its exact JSON through inspect_analysis_view (follow coverage.next_offset); the producer's own views select facts more cheaply. Pass detail complete for all of it inline, or raise ${AGENT_RESULT_BUDGET_SETTING} with update_analysis_settings.`;
			if (recovery.kind === "evidence-file") return "It is in the --evidence_output bundle: rea inspect-analysis-view with next.arguments pages its exact JSON. Pass --detail complete for all of it inline.";
			if (recovery.kind === "cache-file") return recovery.reason === undefined ? `It was saved to REA's private retained-Evidence cache, named by its Evidence ID: rea inspect-analysis-view with next.arguments pages its exact JSON. The cache keeps at most ${CLI_RETAINED_EVIDENCE_SETTING} bytes in total and removes records unused for 7 days. Pass --detail complete for all of it inline, --evidence_output <path> to save it elsewhere, or --no-retain to write nothing.` : `The saved bundle exceeded ${CLI_RETAINED_EVIDENCE_SETTING} and could not be removed (see retention_failure), so it remains in REA's private retained-Evidence cache: rea inspect-analysis-view with next.arguments pages its exact JSON.`;
			return `This invocation retained nothing and wrote nothing (no --evidence_output, and --no-retain, ${CLI_RETAINED_EVIDENCE_SETTING} 0, or a failed save named by retention_failure): rerun the same command with rerun.complete (--detail complete) for all of it inline, or with rerun.retained (--evidence_output ${EVIDENCE_OUTPUT_PLACEHOLDER}) to save it for inspect-analysis-view.`;
		};
		failureRecoveryNote = (recovery) => {
			if (recovery.kind === "session") return `It is retained in this session: next pages its exact JSON through inspect_analysis_view (follow coverage.next_offset). Raise ${AGENT_RESULT_BUDGET_SETTING} with update_analysis_settings to receive larger failures inline.`;
			if (recovery.kind === "not-retained") return "It was not retained.";
			return "It was saved as an Evidence bundle: rea inspect-analysis-view with next.arguments pages its exact JSON.";
		};
		agentBudgetDelivery = (input) => {
			const { budget, completeBytes, evidenceId, recovery } = input;
			const source = pageSource(evidenceId, recovery);
			return {
				kind: "agent-budget-summary",
				setting: AGENT_RESULT_BUDGET_SETTING,
				budget_bytes: budget.bytes,
				budget_source: budget.source,
				budget_minimum: MINIMUM_AGENT_RESULT_BUDGET_BYTES,
				budget_maximum: MAXIMUM_AGENT_RESULT_BUDGET_BYTES,
				complete_bytes: completeBytes,
				estimated_complete_tokens: estimatedJsonTokens(completeBytes),
				evidence_id: evidenceId,
				retained: recovery.kind,
				...source === undefined ? {} : { next: {
					operation: "inspect_analysis_view",
					arguments: {
						source,
						view: {
							kind: "evidence-json",
							offset: 0
						},
						...source.kind === "retained-evidence" ? { retain_page: false } : {}
					}
				} },
				...recovery.kind === "not-retained" ? { rerun: RERUN_ARGUMENTS } : {},
				...(recovery.kind === "not-retained" || recovery.kind === "cache-file") && recovery.reason !== undefined ? { retention_failure: recovery.reason } : {},
				note: input.withheld === "retention" ? `Complete ${input.operation} Evidence ${evidenceId} is ${sizeAndBudget(completeBytes, budget)}, and its summary could not be retained, so neither was delivered. Nothing was truncated. ${recoveryNote(recovery)}` : input.withheld === true ? `Complete ${input.operation} Evidence ${evidenceId} is ${sizeAndBudget(completeBytes, budget)}, and its summary is over the budget too, so neither was delivered. Nothing was truncated. ${recoveryNote(recovery)}` : input.failure === undefined ? `Complete ${input.operation} Evidence ${evidenceId} is ${sizeAndBudget(completeBytes, budget)}, so its summary was delivered. Nothing was truncated. ${recoveryNote(recovery)}` : `The complete ${input.failure.tool} failure is ${sizeAndBudget(completeBytes, budget)}, so a bounded summary of it was delivered: details.${OMITTED_FAILURE_DETAILS} names the detail fields left out and details.${TRUNCATED_FAILURE_FIELDS} any shortened text. ${input.operation} Evidence ${evidenceId} holds every fact. ${failureRecoveryNote(recovery)}`
			};
		};
		agentBudgetSummaryResultOf = (summary) => z.strictObject({
			summary,
			delivery: agentBudgetDeliverySchema
		});
	})))();
}

// dist/domain/firmware/devicetree.js
var uint$2, MAX_DEVICETREE_FILE_BYTES, DEVICETREE_PROPERTY_PREVIEW_BYTES, DEVICETREE_READ_BUDGETS, inspectDevicetreeInputSchema, devicetreeReadBudgetLimit, devicetreePropertySchema, devicetreeNodeSchema, devicetreeSchema;
function init_devicetree() {
	return (init_devicetree = __esmMin((() => {
		init_parameterBudget();
		init_digests();
		init_coverage();
		init_localPath();
		uint$2 = z.number().int().min(0).max(0xffffffff);
		MAX_DEVICETREE_FILE_BYTES = 16777216;
		DEVICETREE_PROPERTY_PREVIEW_BYTES = 256;
		DEVICETREE_READ_BUDGETS = {
			max_file_bytes: {
				minimum: 40,
				maximum: MAX_DEVICETREE_FILE_BYTES,
				default_value: 4194304,
				unit: "bytes"
			},
			max_nodes: {
				minimum: 1,
				maximum: 65536,
				default_value: 8192,
				unit: "count"
			},
			max_properties: {
				minimum: 1,
				maximum: 262144,
				default_value: 32768,
				unit: "count"
			},
			max_depth: {
				minimum: 1,
				maximum: 256,
				default_value: 64,
				unit: "count"
			},
			/** Estimated bytes of the decoded report, accounted before each allocation. */
			max_decoded_bytes: {
				minimum: 1024,
				maximum: 256 * 1024 * 1024,
				default_value: 32 * 1024 * 1024,
				unit: "bytes"
			}
		};
		inspectDevicetreeInputSchema = z.strictObject({
			path: absoluteLocalPathStringSchema,
			max_file_bytes: parameterBudgetSchema(DEVICETREE_READ_BUDGETS.max_file_bytes),
			max_nodes: parameterBudgetSchema(DEVICETREE_READ_BUDGETS.max_nodes),
			max_properties: parameterBudgetSchema(DEVICETREE_READ_BUDGETS.max_properties),
			max_depth: parameterBudgetSchema(DEVICETREE_READ_BUDGETS.max_depth),
			max_decoded_bytes: parameterBudgetSchema(DEVICETREE_READ_BUDGETS.max_decoded_bytes)
		});
		devicetreeReadBudgetLimit = (parameter, effectiveValue) => parameterBudgetLimit(parameter, DEVICETREE_READ_BUDGETS[parameter], effectiveValue);
		devicetreePropertySchema = z.strictObject({
			name: z.string(),
			offset: uint$2,
			bytes: uint$2,
			hex: z.string().regex(/^[0-9a-f]*$/).max(256 * 2),
			truncated: z.boolean(),
			derived: z.strictObject({
				confidence: z.literal("derived"),
				strings: z.array(z.string()).nullable(),
				cells: z.array(uint$2).nullable(),
				reg: z.array(z.strictObject({
					address: z.string().nullable(),
					size: z.string().nullable()
				})).nullable()
			})
		});
		devicetreeNodeSchema = z.strictObject({
			path: z.string(),
			parent: z.string().nullable(),
			offset: uint$2,
			properties: z.array(devicetreePropertySchema)
		});
		devicetreeSchema = z.strictObject({
			artifact: z.strictObject({
				path: z.string(),
				sha256: digestSchema,
				bytes: uint$2
			}),
			header: z.strictObject({
				magic: uint$2,
				totalsize: uint$2,
				off_dt_struct: uint$2,
				off_dt_strings: uint$2,
				off_mem_rsvmap: uint$2,
				version: uint$2,
				last_comp_version: uint$2,
				boot_cpuid_phys: uint$2,
				size_dt_strings: uint$2,
				size_dt_struct: uint$2.nullable()
			}),
			reservations: z.array(z.strictObject({
				offset: uint$2,
				address: z.string(),
				size: z.string()
			})),
			nodes: z.array(devicetreeNodeSchema),
			references: z.array(z.strictObject({
				source: z.string(),
				property: z.string(),
				phandle: uint$2,
				target: z.string().nullable(),
				confidence: z.literal("derived")
			})),
			summary: z.strictObject({
				confidence: z.literal("derived"),
				compatible: z.array(z.string()).nullable(),
				model: z.string().nullable(),
				bootargs: z.string().nullable(),
				stdout_path: z.string().nullable(),
				aliases: z.array(z.strictObject({
					name: z.string(),
					path: z.string().nullable()
				}))
			}),
			coverage: z.strictObject({
				status: knownCoverageStatusSchema,
				examined_nodes: uint$2,
				examined_properties: uint$2,
				trailing_bytes: uint$2.optional()
			}),
			limitations: z.array(z.string())
		}).superRefine((report, context) => {
			const invalid = (path, message) => context.addIssue({
				code: "custom",
				path,
				message
			});
			const { totalsize } = report.header;
			if (totalsize > report.artifact.bytes) return invalid(["header", "totalsize"], "The Devicetree extent exceeds the selected artifact.");
			const declaredTrailing = report.coverage.trailing_bytes;
			if (declaredTrailing !== undefined) {
				if (report.coverage.status !== "partial") return invalid(["coverage", "status"], "Trailing bytes require partial coverage.");
				if (declaredTrailing !== report.artifact.bytes - totalsize) return invalid(["coverage", "trailing_bytes"], "The trailing byte count disagrees with the artifact extent.");
			}
			if (report.coverage.examined_nodes !== report.nodes.length) return invalid(["coverage", "examined_nodes"], "Examined node count disagrees with the listed nodes.");
			const paths = new Set();
			let properties = 0;
			for (const [index, node] of report.nodes.entries()) {
				if (paths.has(node.path)) return invalid([
					"nodes",
					index,
					"path"
				], "Duplicate Devicetree node path.");
				if (node.parent !== null && !paths.has(node.parent)) return invalid([
					"nodes",
					index,
					"parent"
				], "The parent must precede its child in the recorded walk.");
				if (node.offset >= totalsize) return invalid([
					"nodes",
					index,
					"offset"
				], "The node starts outside the declared Devicetree extent.");
				paths.add(node.path);
				properties += node.properties.length;
				for (const [propertyIndex, property] of node.properties.entries()) {
					if (property.offset > totalsize - property.bytes) return invalid([
						"nodes",
						index,
						"properties",
						propertyIndex,
						"offset"
					], "The property range exceeds the declared Devicetree extent.");
					const previewBytes = Math.min(property.bytes, 256);
					if (property.hex.length !== previewBytes * 2) return invalid([
						"nodes",
						index,
						"properties",
						propertyIndex,
						"hex"
					], "The property preview does not match its admitted byte count.");
					if (property.truncated !== property.bytes > previewBytes) return invalid([
						"nodes",
						index,
						"properties",
						propertyIndex,
						"truncated"
					], "The truncation flag disagrees with the property preview extent.");
				}
			}
			if (report.coverage.examined_properties !== properties) return invalid(["coverage", "examined_properties"], "Examined property count disagrees with the listed properties.");
			const outside = report.reservations.findIndex(({ offset }) => offset > totalsize - 16);
			if (outside !== -1) invalid([
				"reservations",
				outside,
				"offset"
			], "The reservation record exceeds the declared Devicetree extent.");
		});
	})))();
}

// dist/domain/uefi/uefiLimits.js
var UEFI_FIRMWARE_LIMITS;
function init_uefiLimits() {
	return (init_uefiLimits = __esmMin((() => {
		UEFI_FIRMWARE_LIMITS = {
			/** Largest accepted firmware image; Gigabyte AMI images are 16 MiB. */
			inputBytes: 128 * 1024 * 1024,
			/** Prefix bytes inspected for signature-based format admission. */
			scanProbeBytes: 1024 * 1024,
			/** Maximum firmware volumes mapped before coverage turns partial. */
			maxVolumes: 1024,
			defaultMaxVolumes: 512,
			/** Maximum FFS files mapped before coverage turns partial. */
			maxFiles: 1e5,
			defaultMaxFiles: 2e4,
			/** Maximum nested section and sub-volume depth, clamped by caller input. */
			maxDepth: 5,
			defaultMaxDepth: 3,
			/** Maximum total bytes of staged extraction files. */
			maxOutputBytes: 256 * 1024 * 1024,
			defaultMaxOutputBytes: 256 * 1024 * 1024,
			maxOutputFiles: 1e4,
			defaultMaxOutputFiles: 1e4,
			/** Whole-operation deadline for parser and worker runs. */
			timeoutMs: 6e4,
			/** Per-stream decompressed output ceiling for both decoders. */
			lzmaOutputBytes: 64 * 1024 * 1024,
			/** Shared structural record ceiling per inspection or extraction. */
			scanRecords: 1e5,
			/** Limit retained and traversed decoded data across all streams in an operation. */
			decodedBytes: 128 * 1024 * 1024,
			/** Limitation lines retained per scan; coverage still turns partial past it. */
			limitationLines: 512,
			/** Diagnostic text retained inline before truncation. */
			diagnosticBytes: 8 * 1024 * 1024
		};
	})))();
}

// dist/domain/native/peHeaderAnomalies.js
var PE_HEADER_ANOMALY_CODES, peHeaderAnomalySchema, peHeaderAnomaliesSchema, peDirectorySizeAnomaly;
function init_peHeaderAnomalies() {
	return (init_peHeaderAnomalies = __esmMin((() => {
		PE_HEADER_ANOMALY_CODES = [
			"optional_header_size_below_fields",
			"directory_count_above_maximum",
			"size_of_headers_inconsistent",
			"directory_size_below_structure",
			"directory_size_past_file_backed_bytes"
		];
		peHeaderAnomalySchema = z.strictObject({
			code: z.enum(PE_HEADER_ANOMALY_CODES),
			message: z.string().min(1)
		});
		peHeaderAnomaliesSchema = z.array(peHeaderAnomalySchema).describe("Declared header and directory values the Windows loader ignores or caps, read as the loader reads them instead of refused");
		peDirectorySizeAnomaly = (name, index, size, structureBytes) => ({
			code: "directory_size_below_structure",
			message: `Data directory ${String(index)} (${name}) declares Size ${String(size)}, below its ${String(structureBytes)}-byte structure; the loader ignores this Size, so the structure was read at its RVA.`
		});
	})))();
}

// dist/domain/native/peAddressSpace.js
var peVaSchema, peImageBaseSchema, peVa, peImageBaseHex;
function init_peAddressSpace() {
	return (init_peAddressSpace = __esmMin((() => {
		peVaSchema = z.string().regex(/^0x[0-9a-f]+$/u);
		peImageBaseSchema = peVaSchema.optional().describe("Optional-header ImageBase as a hex VA; a VA field is this plus the matching RVA");
		peVa = (imageBase, rva) => `0x${(imageBase + BigInt(rva)).toString(16)}`;
		peImageBaseHex = (imageBase) => `0x${imageBase.toString(16)}`;
	})))();
}

// dist/domain/native/elfReadBudgets.js
var MINIMUM_ELF_READ_FILE_BYTES, DEFAULT_ELF_READ_FILE_BYTES, elfReadBudgetLimit;
function init_elfReadBudgets() {
	return (init_elfReadBudgets = __esmMin((() => {
		init_parameterBudget();
		MINIMUM_ELF_READ_FILE_BYTES = 64;
		DEFAULT_ELF_READ_FILE_BYTES = 64 * 1024 * 1024;
		elfReadBudgetLimit = (budgets, parameter, effectiveValue, requiredValue) => parameterBudgetLimit(parameter, budgets[parameter], effectiveValue, requiredValue === undefined ? undefined : Number(requiredValue));
	})))();
}

// dist/domain/native/elfNotes.js
var uint$1, range$1, MAX_INSPECT_ELF_NOTE_FILE_BYTES, MAX_INSPECT_ELF_NOTE_ENTRIES, DEFAULT_INSPECT_ELF_NOTE_ENTRIES, ELF_NOTES_READ_BUDGETS, ELF_NOTE_TYPE_NAMES, ELF_OBJECT_TYPE_NAMES, elfObjectTypeName, GNU_NOTE_TYPES, CORE_NOTE_TYPES, FDO_PACKAGING_METADATA, FDO_DLOPEN_METADATA, elfNoteTypeName, inspectElfNotesInputSchema, gnuAbiTagSchema, coreFileMappingSchema, coreFileSchema, corePrpsinfoSchema, coreSiginfoSchema, coreAuxvEntrySchema, coreNoteSchema, androidIdentSchema, fdoNoteSchema, noteEntrySchema, elfNotesSchema;
function init_elfNotes() {
	return (init_elfNotes = __esmMin((() => {
		init_parameterBudget();
		init_artifactReportSource();
		init_digests();
		init_jsonValue();
		init_localPath();
		init_elfReadBudgets();
		uint$1 = z.number().int().min(0).max(0xffffffff);
		range$1 = z.strictObject({
			offset: uint$1,
			bytes: uint$1
		});
		MAX_INSPECT_ELF_NOTE_FILE_BYTES = 536870912;
		MAX_INSPECT_ELF_NOTE_ENTRIES = 256;
		DEFAULT_INSPECT_ELF_NOTE_ENTRIES = 128;
		ELF_NOTES_READ_BUDGETS = {
			max_file_bytes: {
				unit: "bytes",
				minimum: 64,
				maximum: MAX_INSPECT_ELF_NOTE_FILE_BYTES,
				default_value: DEFAULT_ELF_READ_FILE_BYTES
			},
			max_entries: {
				unit: "count",
				minimum: 1,
				maximum: 256,
				default_value: 128
			}
		};
		ELF_NOTE_TYPE_NAMES = [
			"gnu_abi_tag",
			"gnu_hwcap",
			"gnu_build_id",
			"gnu_gold_version",
			"gnu_property",
			"core_prpsinfo",
			"core_file",
			"core_siginfo",
			"core_auxv",
			"android_ident",
			"fdo_packaging_metadata",
			"fdo_dlopen_metadata",
			"unknown"
		];
		ELF_OBJECT_TYPE_NAMES = [
			"relocatable",
			"executable",
			"shared",
			"core",
			"unknown"
		];
		elfObjectTypeName = (type) => {
			switch (type) {
				case 1: return "relocatable";
				case 2: return "executable";
				case 3: return "shared";
				case 4: return "core";
				default: return "unknown";
			}
		};
		GNU_NOTE_TYPES = new Map([
			[1, "gnu_abi_tag"],
			[2, "gnu_hwcap"],
			[3, "gnu_build_id"],
			[4, "gnu_gold_version"],
			[5, "gnu_property"]
		]);
		CORE_NOTE_TYPES = new Map([
			[3, "core_prpsinfo"],
			[6, "core_auxv"],
			[0x46494c45, "core_file"],
			[0x53494749, "core_siginfo"]
		]);
		FDO_PACKAGING_METADATA = 0xcafe1a7e;
		FDO_DLOPEN_METADATA = 0x407c0c0a;
		elfNoteTypeName = (owner, type, linuxCore) => {
			switch (owner) {
				case "GNU": return GNU_NOTE_TYPES.get(type) ?? "unknown";
				case "CORE": return linuxCore ? CORE_NOTE_TYPES.get(type) ?? "unknown" : "unknown";
				case "Android": return type === 1 ? "android_ident" : "unknown";
				case "FDO":
					if (type === 0xcafe1a7e) return "fdo_packaging_metadata";
					if (type === 0x407c0c0a) return "fdo_dlopen_metadata";
					return "unknown";
				default: return "unknown";
			}
		};
		inspectElfNotesInputSchema = z.strictObject({
			path: absoluteLocalPathStringSchema.describe("Absolute filesystem path to an ELF image"),
			max_file_bytes: parameterBudgetSchema(ELF_NOTES_READ_BUDGETS.max_file_bytes).describe("Maximum stable artifact bytes to read (default 64 MiB)"),
			max_entries: parameterBudgetSchema(ELF_NOTES_READ_BUDGETS.max_entries).describe("Maximum note entries to examine across every table; exceeding the budget fails without partial success")
		});
		gnuAbiTagSchema = z.strictObject({
			os: uint$1,
			os_name: z.string().nullable(),
			major: uint$1,
			minor: uint$1,
			subminor: uint$1
		});
		coreFileMappingSchema = z.strictObject({
			start_address: z.string().regex(/^0x[0-9a-f]+$/),
			end_address: z.string().regex(/^0x[0-9a-f]+$/),
			file_offset_pages: z.string().regex(/^0x[0-9a-f]+$/),
			path: z.string(),
			path_hex: z.string().regex(/^[0-9a-f]*$/)
		});
		coreFileSchema = z.strictObject({
			count: uint$1,
			page_size: uint$1,
			mappings: z.array(coreFileMappingSchema)
		});
		corePrpsinfoSchema = z.strictObject({
			state: uint$1,
			pid: z.number().int(),
			ppid: z.number().int(),
			pgrp: z.number().int(),
			sid: z.number().int(),
			uid: uint$1,
			gid: uint$1,
			filename: z.string(),
			psargs: z.string()
		});
		coreSiginfoSchema = z.strictObject({
			signo: z.number().int(),
			code: z.number().int(),
			errno: z.number().int()
		});
		coreAuxvEntrySchema = z.strictObject({
			type: uint$1,
			type_name: z.string().nullable(),
			value: z.string().regex(/^0x[0-9a-f]+$/)
		});
		coreNoteSchema = z.strictObject({
			prpsinfo: corePrpsinfoSchema.nullable(),
			file: coreFileSchema.nullable(),
			siginfo: coreSiginfoSchema.nullable(),
			auxv: z.array(coreAuxvEntrySchema).nullable()
		});
		androidIdentSchema = z.strictObject({
			android_api: uint$1,
			ndk_version: z.string().nullable(),
			ndk_build_number: z.string().nullable()
		});
		fdoNoteSchema = z.union([z.strictObject({
			metadata: z.union([jsonObjectSchema, z.array(jsonObjectSchema)]),
			issue: z.null()
		}), z.strictObject({
			metadata: z.null(),
			issue: z.string()
		})]);
		noteEntrySchema = z.strictObject({
			index: uint$1,
			table_kind: z.enum(["program", "section"]),
			table_index: uint$1,
			location: range$1,
			namesz: uint$1,
			descsz: uint$1,
			type: uint$1,
			type_name: z.enum(ELF_NOTE_TYPE_NAMES),
			owner: z.string(),
			owner_bytes_hex: z.string().regex(/^[0-9a-f]*$/),
			descriptor: z.strictObject({
				location: range$1,
				bytes: uint$1,
				sha256: digestSchema,
				hex: z.string().regex(/^[0-9a-f]*$/).nullable()
			}),
			gnu: z.strictObject({
				build_id_hex: z.string().regex(/^[0-9a-f]*$/).nullable(),
				abi_tag: gnuAbiTagSchema.nullable(),
				gold_version: z.string().nullable()
			}).nullable(),
			core: coreNoteSchema.nullable(),
			android: androidIdentSchema.nullable(),
			fdo: fdoNoteSchema.nullable()
		});
		elfNotesSchema = z.strictObject({
			artifact: artifactReportSourceSchema(uint$1),
			format: z.enum(["elf32", "elf64"]),
			byte_order: z.enum(["little", "big"]),
			machine: uint$1,
			type: uint$1,
			type_name: z.enum(ELF_OBJECT_TYPE_NAMES),
			tables: z.array(z.strictObject({
				kind: z.enum(["program", "section"]),
				index: uint$1,
				name: z.string().nullable(),
				location: range$1,
				alignment: uint$1
			})),
			entries: z.array(noteEntrySchema),
			coverage: z.strictObject({
				status: z.literal("complete"),
				examined_tables: uint$1,
				examined_entries: uint$1
			}),
			limitations: z.array(z.string())
		});
	})))();
}

// dist/domain/native/peResources.js
var uint, range, identity, MAX_INSPECT_PE_FILE_BYTES, MAX_INSPECT_PE_DIRECTORY_ENTRIES, PE_RESOURCE_ENTRY_BUDGET, PE_RESOURCE_METADATA_BUDGET, peResourceMetadataLimit, peResourceEntryLimit, inspectPeResourcesInputSchema, peResourcesSchema;
function init_peResources() {
	return (init_peResources = __esmMin((() => {
		init_peHeaderAnomalies();
		init_peAddressSpace();
		init_localPath();
		init_parameterBudget();
		uint = z.number().int().min(0).max(0xffffffff);
		range = z.strictObject({
			offset: uint,
			bytes: uint
		});
		identity = z.discriminatedUnion("kind", [z.strictObject({
			kind: z.literal("id"),
			id: uint
		}), z.strictObject({
			kind: z.literal("name"),
			name: z.string(),
			utf16le_hex: z.string().regex(/^(?:[0-9a-f]{4})*$/),
			location: range
		})]);
		MAX_INSPECT_PE_FILE_BYTES = 536870912;
		MAX_INSPECT_PE_DIRECTORY_ENTRIES = 65536;
		PE_RESOURCE_ENTRY_BUDGET = {
			minimum: 1,
			maximum: MAX_INSPECT_PE_DIRECTORY_ENTRIES,
			default_value: 16384,
			unit: "count"
		};
		PE_RESOURCE_METADATA_BUDGET = {
			minimum: 1024,
			maximum: 256 * 1024 * 1024,
			default_value: 8 * 1024 * 1024,
			unit: "bytes"
		};
		peResourceMetadataLimit = (effectiveValue) => parameterBudgetLimit("max_metadata_bytes", PE_RESOURCE_METADATA_BUDGET, effectiveValue);
		peResourceEntryLimit = (effectiveValue) => parameterBudgetLimit("max_entries", PE_RESOURCE_ENTRY_BUDGET, effectiveValue);
		inspectPeResourcesInputSchema = z.strictObject({
			path: absoluteLocalPathStringSchema.describe("Absolute filesystem path to a PE image"),
			max_file_bytes: z.number().int().min(64).max(MAX_INSPECT_PE_FILE_BYTES).default(67108864).describe("Maximum bytes this reader reads from the artifact: headers, directories and the ranges they reference (default 64 MiB). The file may be larger; its one hashing pass is not counted"),
			max_metadata_bytes: parameterBudgetSchema(PE_RESOURCE_METADATA_BUDGET).describe("Maximum bytes of the complete resource result retained before refusal (default 8 MiB)"),
			max_entries: parameterBudgetSchema(PE_RESOURCE_ENTRY_BUDGET).describe("Maximum resource directory entries to examine; exceeding the budget fails without partial success")
		});
		peResourcesSchema = z.strictObject({
			artifact: z.strictObject({
				path: z.string().min(1),
				sha256: z.string().regex(/^[a-f0-9]{64}$/),
				bytes: uint
			}),
			format: z.enum(["pe32", "pe32-plus"]),
			machine: uint,
			image_base: peImageBaseSchema,
			directory: z.strictObject({
				rva: uint,
				location: range,
				data_directory_location: range
			}).nullable(),
			directories: z.array(z.strictObject({
				path: z.array(identity).max(2).describe("Type/name identities leading to this directory; [] for the root"),
				entry_locations: z.array(range).max(2).describe("Incoming entry file ranges corresponding to path"),
				location: range,
				characteristics: uint,
				timestamp: uint,
				major_version: uint,
				minor_version: uint,
				named_entries: uint,
				id_entries: uint
			})),
			resources: z.array(z.strictObject({
				index: uint,
				type: identity,
				name: identity,
				language: identity,
				entry_locations: z.array(range).length(3),
				data_entry_location: range,
				code_page: uint,
				reserved: uint,
				payload: z.strictObject({
					rva: uint,
					location: range,
					sha256: z.string().regex(/^[a-f0-9]{64}$/)
				})
			})),
			icon_groups: z.array(z.strictObject({
				resource_index: uint,
				images: z.array(z.strictObject({
					location: range,
					width: uint,
					height: uint,
					color_count: uint,
					reserved: uint,
					planes: uint,
					bit_count: uint,
					declared_bytes: uint,
					resource_id: uint,
					candidate_resource_indices: z.array(uint),
					same_language_resource_index: uint.nullable(),
					size_matches: z.boolean().nullable()
				}))
			})),
			coverage: z.strictObject({
				status: z.literal("complete"),
				examined_entries: uint,
				resources: uint
			}),
			/** Evidence saved before this field existed omits it. */
			header_anomalies: peHeaderAnomaliesSchema.optional(),
			limitations: z.array(z.string())
		});
	})))();
}

// dist/domain/artifactIntegrityPolicy.js
var artifactIntegrityPolicySchema;
function init_artifactIntegrityPolicy() {
	return (init_artifactIntegrityPolicy = __esmMin((() => {
		artifactIntegrityPolicySchema = z.enum(["fail", "record-and-continue"]).default("fail");
	})))();
}

export { pwntoolsProducerLimitsField as $, init_uefiLimits as A, OMITTED_FAILURE_DETAILS as B, peImageBaseSchema as C, peDirectorySizeAnomaly as D, init_peHeaderAnomalies as E, init_devicetree as F, agentResultBudgetBytesSchema as G, TRUNCATED_FAILURE_FIELDS as H, inspectDevicetreeInputSchema as I, currentAgentResultBudget as J, budgetedSummaryBytes as K, AGENT_RESULT_BUDGET_ENVIRONMENT as L, MAX_DEVICETREE_FILE_BYTES as M, devicetreeReadBudgetLimit as N, peHeaderAnomaliesSchema as O, devicetreeSchema as P, init_pwntoolsResourceLimits as Q, AGENT_RESULT_BUDGET_SETTING as R, peImageBaseHex as S, peVaSchema as T, agentBudgetDelivery as U, PARTIAL_OBSERVATION_DELIVERY as V, agentBudgetSummaryResultOf as W, init_agentResultBudget as X, failureEnvelopeBytes as Y, PWNTOOLS_LIMITS as Z, inspectElfNotesInputSchema as _, PE_RESOURCE_METADATA_BUDGET as a, init_elfReadBudgets as b, peResourceEntryLimit as c, ELF_NOTES_READ_BUDGETS as d, pwntoolsProducerLimitsSchema as et, ELF_OBJECT_TYPE_NAMES as f, init_elfNotes as g, elfObjectTypeName as h, MAX_INSPECT_PE_FILE_BYTES as i, DEVICETREE_READ_BUDGETS as j, UEFI_FIRMWARE_LIMITS as k, peResourceMetadataLimit as l, elfNotesSchema as m, init_artifactIntegrityPolicy as n, init_peResources as o, elfNoteTypeName as p, cliRetainedEvidenceBytesSchema as q, MAX_INSPECT_PE_DIRECTORY_ENTRIES as r, inspectPeResourcesInputSchema as s, artifactIntegrityPolicySchema as t, resolvePwntoolsLimits as tt, peResourcesSchema as u, DEFAULT_ELF_READ_FILE_BYTES as v, peVa as w, init_peAddressSpace as x, elfReadBudgetLimit as y, FAILURE_DELIVERY as z };