import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { z } from "zod";
import { AnalysisResourceConstraintError, absoluteLocalPathStringSchema, cachedImmutableJsonIndex, digestSchema, init_analysisErrorCore, init_coverage, init_digests, init_immutableJson, init_jsonValueByteLength, init_localPath, init_sha256Hex, jsonValueByteLength, knownCoverageStatusSchema, localPathStringSchema, sha256Hex } from "./cliOutput-BEhRRYpR.js";
import { NATIVE_STRUCTURE_LIMIT, init_binaryContainer } from "./peSectionHeader-DEa34S86.js";
import { err, init_result, ok } from "./cliBuiltinArguments-0yBMiUKC.js";
import { incrementCount, init_valueCounts } from "./valueCounts-BZ-b3LwX.js";
import { evidenceFileTarget, init_evidence } from "./evidence-DV6bNxTV.js";
import { artifactReportContext, completeSummaryView, init_analysisViewBase, init_analysisViewCoverage, pageViewCoverage, producerSummarySchema, viewResultBaseFields } from "./analysisViewBase-BjftrRzU.js";
import { ANALYSIS_VIEW_PAGE_BUDGET_RECOVERY, init_analysisViewErrors, invalidAnalysisView, invalidAnalysisViewSubject } from "./analysisViewErrors-CSxe6oNc.js";
import { filterSet, init_byteBoundedViewRows, init_selectViewRows, itemsPageOwner, matchingViewFields, pickSourceOrderedFields, selectByteBoundedViewRowsWithSingleRowFallback } from "./byteBoundedViewRows-CmVxU_lo.js";
import { init_analysisViewShape, ownedView } from "./analysisViewShape-CFFKelmr.js";
import { createAnalysisViewResultReader, init_analysisViewParent } from "./analysisViewParent-Bxor3Mwo.js";
import { analysisTextPage, init_analysisViewText } from "./analysisViewText-ChzCBdBL.js";
import { init_nativeStructureBudget, maxStructureBytesSchema } from "./nativeStructureBudget-KP1zkyME.js";

// dist/domain/gpu/gpuCodeObjectsBudgets.js
var DEFAULT_GPU_OBJECT_BYTES, DEFAULT_GPU_WORK_BYTES, DEFAULT_GPU_REPORT_BYTES, DEFAULT_GPU_METADATA_BYTES, DEFAULT_GPU_PARSER_ENTRIES, DEFAULT_GPU_PARSER_VISITS, DEFAULT_GPU_TOKEN_BYTES, GPU_CONTAINER_NESTING_LIMIT, GPU_AMD_METADATA_DEPTH_LIMIT, GPU_OBJECT_BYTES_LIMIT, GPU_WORK_BYTES_LIMIT, GPU_METADATA_BYTES_LIMIT, GPU_PARSER_ENTRIES_LIMIT, GPU_PARSER_VISITS_LIMIT, GPU_TOKEN_BYTES_LIMIT, GPU_RETAINED_REPORT_BYTES_LIMIT, GPU_HIP_BUNDLE_ENTRIES_LIMIT, GPU_HIP_BUNDLE_ID_BYTES_LIMIT, GPU_HIP_BUNDLE_DIRECTORY_BYTES_LIMIT, GPU_AMD_METADATA_VALUES_LIMIT, gpuBudget, GPU_CODE_OBJECTS_BUDGETS, gpuCodeObjectsBudgetFields, resolveGpuCodeObjectsBudgets, formatGpuByteBudget, gpuBudgetParameterForLimit, gpuCodeObjectsBudgetLimit;
function init_gpuCodeObjectsBudgets() {
	return (init_gpuCodeObjectsBudgets = __esmMin((() => {
		init_binaryContainer();
		init_nativeStructureBudget();
		DEFAULT_GPU_OBJECT_BYTES = 128 * 1024 * 1024;
		DEFAULT_GPU_WORK_BYTES = 512 * 1024 * 1024;
		DEFAULT_GPU_REPORT_BYTES = 16 * 1024 * 1024;
		DEFAULT_GPU_METADATA_BYTES = 8 * 1024 * 1024;
		DEFAULT_GPU_PARSER_ENTRIES = 65536;
		DEFAULT_GPU_PARSER_VISITS = 262144;
		DEFAULT_GPU_TOKEN_BYTES = 65536;
		GPU_CONTAINER_NESTING_LIMIT = "gpu-container-nesting-depth";
		GPU_AMD_METADATA_DEPTH_LIMIT = "amdgpu-metadata-depth";
		GPU_OBJECT_BYTES_LIMIT = "gpu-object-bytes";
		GPU_WORK_BYTES_LIMIT = "gpu-work-bytes";
		GPU_METADATA_BYTES_LIMIT = "gpu-metadata-bytes";
		GPU_PARSER_ENTRIES_LIMIT = "gpu-parser-entries";
		GPU_PARSER_VISITS_LIMIT = "gpu-parser-visits";
		GPU_TOKEN_BYTES_LIMIT = "gpu-token-bytes";
		GPU_RETAINED_REPORT_BYTES_LIMIT = "gpu-retained-report-bytes";
		GPU_HIP_BUNDLE_ENTRIES_LIMIT = "hip-bundle-entries";
		GPU_HIP_BUNDLE_ID_BYTES_LIMIT = "hip-bundle-id-bytes";
		GPU_HIP_BUNDLE_DIRECTORY_BYTES_LIMIT = "hip-bundle-directory-bytes";
		GPU_AMD_METADATA_VALUES_LIMIT = "amdgpu-metadata-values";
		gpuBudget = (maximum, unit, description) => {
			const limit = {
				minimum: 1,
				maximum,
				default_value: maximum,
				unit
			};
			const field = z.number().int().min(limit.minimum).max(limit.maximum).optional().describe(`${description} (default ${String(limit.default_value)}, up to ${String(limit.maximum)})`);
			return {
				limit,
				field
			};
		};
		GPU_CODE_OBJECTS_BUDGETS = {
			max_object_bytes: gpuBudget(DEFAULT_GPU_OBJECT_BYTES, "bytes", "Maximum bytes for one GPU object buffer read or decoded payload, legacy CCOB v1 recovery scan, or cumulative CUDA ELF metadata reads"),
			max_work_bytes: gpuBudget(DEFAULT_GPU_WORK_BYTES, "bytes", "Maximum aggregate payload input, decoded output, native-section, and AMDGPU note/structure read bytes per inspection"),
			max_report_bytes: gpuBudget(DEFAULT_GPU_REPORT_BYTES, "bytes", "Maximum bytes for retained GPU report facts, standalone or embedded PTX text, Clang offload bundle directories, and CUDA temporary indexes"),
			max_metadata_bytes: gpuBudget(DEFAULT_GPU_METADATA_BYTES, "bytes", "Maximum AMDGPU ELF note discovery and MessagePack metadata bytes"),
			max_parser_entries: gpuBudget(DEFAULT_GPU_PARSER_ENTRIES, "count", "Maximum entries per Clang offload bundle directory, PTX kernel/parameter list, or AMDGPU MessagePack container"),
			max_parser_visits: gpuBudget(DEFAULT_GPU_PARSER_VISITS, "count", "Maximum aggregate CUDA ELF metadata record/symbol visits or AMDGPU MessagePack values per code object"),
			max_token_bytes: gpuBudget(DEFAULT_GPU_TOKEN_BYTES, "bytes", "Maximum bytes for one Clang offload bundle ID, PTX token, or AMDGPU MessagePack string/binary scalar")
		};
		gpuCodeObjectsBudgetFields = {
			max_object_bytes: GPU_CODE_OBJECTS_BUDGETS.max_object_bytes.field,
			max_work_bytes: GPU_CODE_OBJECTS_BUDGETS.max_work_bytes.field,
			max_report_bytes: GPU_CODE_OBJECTS_BUDGETS.max_report_bytes.field,
			max_metadata_bytes: GPU_CODE_OBJECTS_BUDGETS.max_metadata_bytes.field,
			max_structure_bytes: maxStructureBytesSchema,
			max_parser_entries: GPU_CODE_OBJECTS_BUDGETS.max_parser_entries.field,
			max_parser_visits: GPU_CODE_OBJECTS_BUDGETS.max_parser_visits.field,
			max_token_bytes: GPU_CODE_OBJECTS_BUDGETS.max_token_bytes.field
		};
		resolveGpuCodeObjectsBudgets = (input) => ({
			maxObjectBytes: input.max_object_bytes ?? 0x8000000,
			maxWorkBytes: input.max_work_bytes ?? DEFAULT_GPU_WORK_BYTES,
			maxReportBytes: input.max_report_bytes ?? 16777216,
			maxMetadataBytes: input.max_metadata_bytes ?? 8388608,
			maxStructureBytes: input.max_structure_bytes,
			maxParserEntries: input.max_parser_entries ?? 65536,
			maxParserVisits: input.max_parser_visits ?? 262144,
			maxTokenBytes: input.max_token_bytes ?? 65536
		});
		formatGpuByteBudget = (bytes) => bytes % (1024 * 1024) === 0 ? `${String(bytes / (1024 * 1024))} MiB` : `${String(bytes)}-byte`;
		gpuBudgetParameterForLimit = (name) => {
			if (name === "max_structure_bytes") return "max_structure_bytes";
			if (name === "gpu-work-bytes") return "max_work_bytes";
			if (name === "gpu-object-bytes") return "max_object_bytes";
			if (name === "gpu-metadata-bytes") return "max_metadata_bytes";
			if (name === GPU_HIP_BUNDLE_ENTRIES_LIMIT || name === "gpu-parser-entries") return "max_parser_entries";
			if (name === GPU_AMD_METADATA_VALUES_LIMIT || name === "gpu-parser-visits") return "max_parser_visits";
			if (name === GPU_HIP_BUNDLE_ID_BYTES_LIMIT || name === "gpu-token-bytes") return "max_token_bytes";
			if (name === "gpu-retained-report-bytes" || name === GPU_HIP_BUNDLE_DIRECTORY_BYTES_LIMIT) return "max_report_bytes";
			return undefined;
		};
		gpuCodeObjectsBudgetLimit = (parameter, effectiveValue, requiredValue) => ({
			control_kind: "parameter",
			parameter,
			effective_value: effectiveValue,
			...GPU_CODE_OBJECTS_BUDGETS[parameter].limit,
			applies_at: "next_call",
			...requiredValue === undefined ? {} : { required_value: requiredValue }
		});
	})))();
}

// dist/domain/gpu/gpuCodeObjects.js
var count, gpuLocationSchema, gpuAmdPalHardwareStageSchema, gpuAmdPalPipelineSchema, gpuAmdPalMetadataSchema, gpuObjectSchema, gpuParameterSchema, gpuKernelSchema, gpuPtxArtifactSchema, gpuCodeObjectsObjectSchema, gpuCodeObjectsSchema, gpuCodeObjectsPartialSchema, gpuTargetSchema, selection, gpuCodeObjectsSelectionSchemas, gpuCodeObjectsSelectionSchema, inspectGpuCodeObjectsInputSchema;
function init_gpuCodeObjects() {
	return (init_gpuCodeObjects = __esmMin((() => {
		init_digests();
		init_coverage();
		init_localPath();
		init_sha256Hex();
		init_gpuCodeObjectsBudgets();
		count = z.number().int().nonnegative().max(Number.MAX_SAFE_INTEGER);
		gpuLocationSchema = z.strictObject({
			container_id: z.string().nullable(),
			offset: count,
			size: count,
			section_index: count.nullable(),
			section_name: z.string().nullable()
		});
		gpuAmdPalHardwareStageSchema = z.strictObject({
			stage: z.string(),
			entry_point: z.string().nullable(),
			entry_point_symbol: z.string().nullable(),
			sgpr_count: count.nullable(),
			vgpr_count: count.nullable(),
			agpr_count: count.nullable(),
			wavefront_size: count.nullable(),
			lds_size: count.nullable(),
			scratch_memory_size: count.nullable()
		});
		gpuAmdPalPipelineSchema = z.strictObject({
			index: count,
			name: z.string().nullable(),
			type: z.string().nullable(),
			api: z.string().nullable(),
			shaders: z.array(z.strictObject({
				stage: z.string(),
				hardware_mapping: z.array(z.string()).nullable()
			})),
			hardware_stages: z.array(gpuAmdPalHardwareStageSchema),
			location: gpuLocationSchema
		});
		gpuAmdPalMetadataSchema = z.strictObject({
			version: z.strictObject({
				major: count,
				minor: count
			}).nullable(),
			pipelines: z.array(gpuAmdPalPipelineSchema)
		});
		gpuObjectSchema = z.strictObject({
			id: z.string(),
			parent_id: z.string().nullable(),
			kind: z.enum([
				"cuda-fatbin",
				"hip-bundle",
				"native-section",
				"ptx",
				"cubin",
				"amdgpu",
				"host",
				"unknown"
			]),
			target: z.string().nullable(),
			payload_target: z.string().nullable(),
			cuda_target_header: z.strictObject({
				os_abi: z.number().int().min(0).max(255),
				flags: z.string().regex(/^0x[0-9a-f]{8}$/u),
				location: gpuLocationSchema
			}).nullable(),
			amd_target_metadata: z.strictObject({
				flags: z.string().regex(/^0x[0-9a-f]{8}$/u),
				processor: z.string().nullable(),
				os_abi: z.number().int().min(0).max(255),
				abi: z.enum([
					"amdhsa",
					"amdpal",
					"mesa3d",
					"unknown"
				]).describe("Runtime ABI declared by ELF EI_OSABI; it selects the note metadata schema."),
				header_location: gpuLocationSchema,
				note_coverage: knownCoverageStatusSchema.describe("Complete only after all declared ELF note sections were examined within supported AMD metadata coverage; partial retains only examined facts."),
				notes: z.array(z.strictObject({
					target: z.string().nullable(),
					target_state: z.enum([
						"absent",
						"declared",
						"invalid"
					]),
					location: gpuLocationSchema
				}))
			}).nullable(),
			amd_pal_metadata: gpuAmdPalMetadataSchema.nullable().describe("Declared amdpal.pipelines note facts, decoded by kernel analysis of an AMDGPU PAL-ABI object; null otherwise."),
			target_consistency: z.enum([
				"unexamined",
				"single-source",
				"consistent",
				"base-only",
				"conflict",
				"unknown"
			]),
			bundle_id: z.string().nullable(),
			compression: z.enum([
				"none",
				"zstd",
				"zlib",
				"lz4",
				"unsupported"
			]),
			compression_id: z.string().nullable(),
			encoded_size: count,
			decoded_size: count.nullable(),
			sha256: digestSchema.nullable(),
			raw_flags: z.string().nullable(),
			location: gpuLocationSchema,
			metadata_location: gpuLocationSchema,
			inspection: z.enum([
				"inventory",
				"complete",
				"partial",
				"not-selected",
				"unsupported",
				"malformed",
				"capacity"
			]),
			limitations: z.array(z.string())
		});
		gpuParameterSchema = z.strictObject({
			ordinal: count,
			name: z.string().nullable(),
			offset: count.nullable(),
			size: count.nullable(),
			type: z.string().nullable(),
			hidden: z.boolean().nullable()
		});
		gpuKernelSchema = z.strictObject({
			id: z.string(),
			object_id: z.string(),
			representation: z.enum([
				"ptx-declarations",
				"cuda-elf-metadata",
				"amdgpu-metadata"
			]),
			name: z.string(),
			symbol: z.string().nullable(),
			parameter_count: count.nullable(),
			parameter_bytes: count.nullable(),
			parameters: z.array(gpuParameterSchema),
			registers: z.strictObject({
				physical: count.nullable(),
				sgpr: count.nullable(),
				vgpr: count.nullable(),
				agpr: count.nullable(),
				virtual: z.array(z.strictObject({
					type: z.string(),
					count: count.nullable()
				}))
			}),
			shared_bytes: count.nullable().describe("PTX: entry-local declared static bytes; CUDA ELF: allocated section bytes; AMDGPU: group_segment_fixed_size. Runtime dynamic/module shared allocations are not established by PTX."),
			private_bytes: count.nullable(),
			location: gpuLocationSchema,
			sources: z.strictObject({
				parameters: gpuLocationSchema.nullable(),
				registers: gpuLocationSchema.nullable(),
				shared: gpuLocationSchema.nullable(),
				private: gpuLocationSchema.nullable()
			}),
			limitations: z.array(z.string())
		});
		gpuPtxArtifactSchema = z.strictObject({
			id: z.string(),
			object_id: z.string(),
			sha256: digestSchema,
			media_type: z.literal("text/x-ptx"),
			encoding: z.literal("utf-8"),
			byte_length: count,
			text: z.string(),
			location: gpuLocationSchema
		}).superRefine((artifact, context) => {
			if (/[\uD800-\uDFFF]/u.test(artifact.text) || Buffer.byteLength(artifact.text, "utf8") !== artifact.byte_length || artifact.location.size !== artifact.byte_length) context.addIssue({
				code: "custom",
				path: ["byte_length"],
				message: "PTX text and its UTF-8 source extent disagree"
			});
			if (sha256Hex(artifact.text) !== artifact.sha256) context.addIssue({
				code: "custom",
				path: ["sha256"],
				message: "PTX digest does not match retained UTF-8 text"
			});
		});
		gpuCodeObjectsObjectSchema = z.strictObject({
			artifact: z.strictObject({
				path: localPathStringSchema,
				file_size: count,
				sha256: digestSchema,
				bytes_read: count
			}),
			format: z.enum([
				"elf",
				"pe",
				"cuda-fatbin",
				"hip-bundle",
				"ptx"
			]),
			analysis: z.enum(["inventory", "kernels"]),
			objects: z.array(gpuObjectSchema),
			kernels: z.array(gpuKernelSchema),
			ptx_artifacts: z.array(gpuPtxArtifactSchema),
			coverage: z.strictObject({
				discovery_scope: z.literal("supported-section-names-and-standalone-formats"),
				discovery: knownCoverageStatusSchema,
				payloads: z.enum(["not-requested", ...knownCoverageStatusSchema.options]),
				examined_sections: count,
				unknown_section_names: count
			}),
			limitations: z.array(z.string())
		});
		gpuCodeObjectsSchema = gpuCodeObjectsObjectSchema.superRefine((report, context) => {
			const objects = new Map();
			const issue = (path, message) => context.addIssue({
				code: "custom",
				path,
				message
			});
			for (let index = 0; index < report.objects.length; index++) {
				const row = report.objects[index];
				if (objects.has(row.id)) issue([
					"objects",
					index,
					"id"
				], "GPU object IDs must be unique");
				if (row.parent_id !== null && !objects.has(row.parent_id)) issue([
					"objects",
					index,
					"parent_id"
				], "GPU parents must precede their children");
				if (row.location.container_id !== row.parent_id || row.metadata_location.container_id !== row.parent_id) issue([
					"objects",
					index,
					"location"
				], "GPU object ranges must use their parent's coordinate space");
				objects.set(row.id, row);
			}
			const range = (value, path) => {
				const size = value.container_id === null ? report.artifact.file_size : objects.get(value.container_id)?.decoded_size;
				if (size === undefined || size !== null && (value.offset > size || value.size > size - value.offset)) issue(path, "GPU source range is outside its declared coordinate space");
			};
			for (let index = 0; index < report.objects.length; index++) {
				const row = report.objects[index];
				range(row.location, [
					"objects",
					index,
					"location"
				]);
				range(row.metadata_location, [
					"objects",
					index,
					"metadata_location"
				]);
				const amd = row.amd_target_metadata;
				if (amd !== null) {
					range(amd.header_location, [
						"objects",
						index,
						"amd_target_metadata",
						"header_location"
					]);
					if (row.kind !== "amdgpu" || amd.header_location.container_id !== row.id || amd.header_location.offset !== 0 || ![52, 64].includes(amd.header_location.size)) issue([
						"objects",
						index,
						"amd_target_metadata"
					], "AMDGPU header provenance must start at its payload");
					for (let note = 0; note < amd.notes.length; note++) {
						const location = amd.notes[note].location;
						range(location, [
							"objects",
							index,
							"amd_target_metadata",
							"notes",
							note,
							"location"
						]);
						if (location.container_id !== row.id) issue([
							"objects",
							index,
							"amd_target_metadata",
							"notes",
							note,
							"location"
						], "AMDGPU notes must use their payload coordinate space");
					}
				}
				const pal = row.amd_pal_metadata;
				if (pal !== null && row.kind !== "amdgpu") issue([
					"objects",
					index,
					"amd_pal_metadata"
				], "AMDGPU PAL metadata requires an AMDGPU payload");
				for (let pipeline = 0; pipeline < (pal?.pipelines.length ?? 0); pipeline++) {
					const path = [
						"objects",
						index,
						"amd_pal_metadata",
						"pipelines",
						pipeline,
						"location"
					];
					const location = pal.pipelines[pipeline].location;
					if (location.container_id !== row.id) issue(path, "AMDGPU PAL notes must use their payload coordinate space");
					else range(location, path);
				}
				const header = row.cuda_target_header;
				if (header !== null) {
					range(header.location, [
						"objects",
						index,
						"cuda_target_header",
						"location"
					]);
					if (row.kind !== "cubin" || ![52, 64].includes(header.location.size) || (header.location.container_id === row.id ? header.location.offset !== 0 : header.location.container_id !== row.parent_id || header.location.offset !== row.location.offset)) issue([
						"objects",
						index,
						"cuda_target_header"
					], "CUDA header provenance must start at its CUBIN object");
				}
			}
			const kernelIds = new Set();
			for (let index = 0; index < report.kernels.length; index++) {
				const row = report.kernels[index];
				if (kernelIds.has(row.id)) issue([
					"kernels",
					index,
					"id"
				], "GPU kernel IDs must be unique");
				kernelIds.add(row.id);
				if (!objects.has(row.object_id) || row.location.container_id !== row.object_id) issue([
					"kernels",
					index,
					"object_id"
				], "GPU kernels require an inventoried object and its coordinate space");
				range(row.location, [
					"kernels",
					index,
					"location"
				]);
				for (const [field, source] of Object.entries(row.sources)) {
					if (source === null) continue;
					const path = [
						"kernels",
						index,
						"sources",
						field
					];
					if (source.container_id !== row.object_id) issue(path, "GPU kernel resource ranges must use their payload coordinate space");
					else range(source, path);
				}
			}
			const artifactIds = new Set();
			for (let index = 0; index < report.ptx_artifacts.length; index++) {
				const row = report.ptx_artifacts[index];
				if (artifactIds.has(row.id)) issue([
					"ptx_artifacts",
					index,
					"id"
				], "PTX artifact IDs must be unique");
				artifactIds.add(row.id);
				if (objects.get(row.object_id)?.kind !== "ptx" || row.location.container_id !== row.object_id) issue([
					"ptx_artifacts",
					index,
					"object_id"
				], "PTX artifacts require an inventoried PTX object");
				range(row.location, [
					"ptx_artifacts",
					index,
					"location"
				]);
			}
		});
		gpuCodeObjectsPartialSchema = z.strictObject({
			kind: z.literal("gpu-code-objects-partial"),
			artifact: z.strictObject({
				path: localPathStringSchema,
				observed_file_size: count,
				sha256: z.null(),
				file_identity: z.literal("unverified")
			}),
			analysis: z.enum(["inventory", "kernels"]),
			objects: z.array(gpuObjectSchema),
			kernels: z.array(gpuKernelSchema),
			ptx_artifacts: z.array(gpuPtxArtifactSchema),
			coverage: z.strictObject({
				discovery: z.literal("partial"),
				payloads: z.literal("partial")
			}),
			limitations: z.array(z.string())
		});
		gpuTargetSchema = z.strictObject({
			id: z.string(),
			target: z.string().nullable(),
			confidence: z.literal("derived"),
			object_count: count,
			kernel_count: count,
			encoded_bytes: z.string().regex(/^(?:0|[1-9][0-9]*)$/u),
			decoded_bytes: z.string().regex(/^(?:0|[1-9][0-9]*)$/u).nullable(),
			kernel_coverage: z.enum(["not-requested", ...knownCoverageStatusSchema.options]),
			by_kind: z.strictObject({
				ptx: count,
				cubin: count,
				amdgpu: count,
				unknown: count
			})
		});
		selection = {
			ids: z.array(z.string()).optional(),
			targets: z.array(z.string()).optional(),
			offset: count.default(0),
			limit: z.number().int().positive().default(32)
		};
		gpuCodeObjectsSelectionSchemas = {
			objects: z.strictObject({
				...selection,
				collection: z.literal("objects"),
				fields: z.array(gpuObjectSchema.keyof()).optional()
			}),
			kernels: z.strictObject({
				...selection,
				collection: z.literal("kernels"),
				object_ids: z.array(z.string()).optional(),
				names: z.array(z.string()).optional(),
				fields: z.array(gpuKernelSchema.keyof()).optional()
			}),
			ptx: z.strictObject({
				collection: z.literal("ptx"),
				object_id: z.string(),
				offset: count.default(0),
				limit: z.number().int().positive().default(4096)
			}),
			targets: z.strictObject({
				...selection,
				collection: z.literal("targets"),
				fields: z.array(gpuTargetSchema.keyof()).optional()
			})
		};
		gpuCodeObjectsSelectionSchema = z.discriminatedUnion("collection", [
			gpuCodeObjectsSelectionSchemas.objects,
			gpuCodeObjectsSelectionSchemas.kernels,
			gpuCodeObjectsSelectionSchemas.ptx,
			gpuCodeObjectsSelectionSchemas.targets
		]);
		inspectGpuCodeObjectsInputSchema = z.strictObject({
			path: absoluteLocalPathStringSchema,
			analysis: z.enum(["inventory", "kernels"]).default("inventory"),
			expected_sha256: digestSchema.optional().describe("Require the current full-file digest; mandatory when selecting inventory object_ids"),
			object_ids: z.array(z.string()).optional().describe("Decode only these inventory IDs; IDs are scoped to the artifact SHA-256"),
			targets: z.array(z.string()).optional().describe("Decode only exact target declarations, preserving all inventory rows"),
			...gpuCodeObjectsBudgetFields,
			detail: z.enum(["summary", "complete"]).default("summary"),
			view: gpuCodeObjectsSelectionSchema.optional()
		}).superRefine((input, context) => {
			if (input.object_ids !== undefined && input.expected_sha256 === undefined) context.addIssue({
				code: "custom",
				path: ["expected_sha256"],
				message: "object_ids require the artifact SHA-256 from their inventory"
			});
			if (input.view !== undefined && input.detail === "complete") context.addIssue({
				code: "custom",
				path: ["view"],
				message: "view requires summary detail"
			});
		});
	})))();
}

// dist/domain/analysisView/gpuCodeObjectsView.js
var gpuCodeObjectsViewRequestSchema, gpuCodeObjectsSummarySchema, requiredFields, gpuCodeObjectsItemsSchema, gpuCodeObjectsPtxPageSchema, buildGpuFacts, cachedGpuFacts, readReport, readGpuFacts, projectGpuCodeObjectsView;
function init_gpuCodeObjectsView() {
	return (init_gpuCodeObjectsView = __esmMin((() => {
		init_analysisViewBase();
		init_valueCounts();
		init_analysisViewText();
		init_immutableJson();
		init_digests();
		init_gpuCodeObjects();
		init_selectViewRows();
		init_analysisViewShape();
		init_analysisViewErrors();
		init_analysisViewParent();
		init_analysisViewCoverage();
		init_result();
		init_jsonValueByteLength();
		init_analysisErrorCore();
		init_evidence();
		init_byteBoundedViewRows();
		gpuCodeObjectsViewRequestSchema = z.discriminatedUnion("collection", [
			gpuCodeObjectsSelectionSchemas.objects.extend({ kind: z.literal("gpu-code-objects") }),
			gpuCodeObjectsSelectionSchemas.kernels.extend({ kind: z.literal("gpu-code-objects") }),
			gpuCodeObjectsSelectionSchemas.ptx.extend({ kind: z.literal("gpu-code-objects") }),
			gpuCodeObjectsSelectionSchemas.targets.extend({ kind: z.literal("gpu-code-objects") })
		]);
		gpuCodeObjectsSummarySchema = gpuCodeObjectsObjectSchema.omit({
			objects: true,
			kernels: true,
			ptx_artifacts: true
		}).extend({
			counts: z.strictObject({
				objects: z.number().int().nonnegative(),
				kernels: z.number().int().nonnegative(),
				ptx_artifacts: z.number().int().nonnegative(),
				targets: z.number().int().nonnegative()
			}),
			target_preview: z.array(z.string())
		});
		requiredFields = {
			objects: {
				id: true,
				kind: true,
				target: true,
				location: true,
				metadata_location: true,
				payload_target: true,
				target_consistency: true,
				inspection: true
			},
			kernels: {
				id: true,
				object_id: true,
				location: true,
				sources: true,
				representation: true
			},
			targets: {
				id: true,
				target: true,
				confidence: true,
				kernel_coverage: true
			}
		};
		gpuCodeObjectsItemsSchema = z.union([
			z.array(gpuObjectSchema.partial().required(requiredFields.objects)),
			z.array(gpuKernelSchema.partial().required(requiredFields.kernels)),
			z.array(gpuTargetSchema.partial().required(requiredFields.targets))
		]);
		gpuCodeObjectsPtxPageSchema = z.strictObject({
			artifact_id: z.string(),
			object_id: z.string(),
			sha256: digestSchema,
			byte_length: z.number().int().nonnegative(),
			text: z.string(),
			offset: z.number().int().nonnegative(),
			offset_unit: z.literal("utf16-code-unit")
		});
		buildGpuFacts = (report) => {
			const { objects, kernels, ptx_artifacts, ...context } = report;
			const targetNames = new Set();
			const byId = new Map();
			const groups = new Map();
			const kernelCounts = new Map();
			for (const kernel of kernels) incrementCount(kernelCounts, kernel.object_id);
			for (const object of objects) {
				byId.set(object.id, object);
				if (object.target !== null) targetNames.add(object.target);
				if (object.kind === "cuda-fatbin" || object.kind === "hip-bundle" || object.kind === "native-section" || object.kind === "host") continue;
				let group = groups.get(object.target);
				if (group === undefined) {
					group = {
						id: `target:${JSON.stringify(object.target)}`,
						target: object.target,
						confidence: "derived",
						object_count: 0,
						kernel_count: 0,
						encoded_bytes: 0n,
						decoded_bytes: 0n,
						kernel_coverage: report.analysis === "inventory" ? "not-requested" : "complete",
						by_kind: {
							ptx: 0,
							cubin: 0,
							amdgpu: 0,
							unknown: 0
						}
					};
					groups.set(object.target, group);
				}
				group.object_count++;
				group.by_kind[object.kind]++;
				group.kernel_count += kernelCounts.get(object.id) ?? 0;
				group.encoded_bytes += BigInt(object.encoded_size);
				group.decoded_bytes = group.decoded_bytes === null || object.decoded_size === null ? null : group.decoded_bytes + BigInt(object.decoded_size);
				if (report.analysis === "kernels" && object.inspection !== "complete") group.kernel_coverage = "partial";
			}
			return {
				report,
				byId,
				targets: [...groups.values()].map((row) => ({
					...row,
					encoded_bytes: row.encoded_bytes.toString(),
					decoded_bytes: row.decoded_bytes?.toString() ?? null
				})),
				summary: {
					...context,
					counts: {
						objects: objects.length,
						kernels: kernels.length,
						ptx_artifacts: ptx_artifacts.length,
						targets: targetNames.size
					},
					target_preview: [...targetNames].slice(0, 8).map((target) => target.slice(0, 256))
				}
			};
		};
		cachedGpuFacts = cachedImmutableJsonIndex(buildGpuFacts);
		readReport = createAnalysisViewResultReader(gpuCodeObjectsSchema);
		readGpuFacts = (parent) => {
			const parsed = readReport(parent);
			if (!parsed.ok) return parsed;
			const report = parsed.value;
			const checked = cachedGpuFacts(report) ?? buildGpuFacts(report);
			const subject = evidenceFileTarget(parent);
			if (subject != null && subject.sha256 !== checked.report.artifact.sha256) return invalidAnalysisViewSubject("GPU Evidence subject does not match its recorded artifact");
			return ok(checked);
		};
		projectGpuCodeObjectsView = (parent, admitted) => {
			const view = ownedView(admitted, "summary", "gpu-code-objects");
			if (view === undefined) return invalidAnalysisView("GPU Evidence supports summary and gpu-code-objects pages");
			const parsed = readGpuFacts(parent);
			if (!parsed.ok) return parsed;
			const { report, byId, summary, targets: targetRows } = parsed.value;
			const shared = {
				...artifactReportContext(parent, "inspect_gpu_code_objects", report),
				unknowns: ["GPU execution, runtime compatibility and host launch sites were not inspected.", ...report.coverage.payloads !== "complete" ? ["Kernel facts are incomplete outside successfully decoded selected payloads; consult object inspection states."] : []]
			};
			if (view.kind === "summary") {
				return completeSummaryView(shared, view, {
					...summary,
					limitations: shared.limitations
				}, report.objects.length);
			}
			if (view.collection === "ptx") {
				const artifact = report.ptx_artifacts.find((row) => row.object_id === view.object_id);
				if (artifact === undefined) return invalidAnalysisView("No retained PTX artifact exists for this object; inspect a selected PTX payload with analysis kernels", "object_id");
				const page = analysisTextPage(artifact.text, view.offset, view.limit, "PTX");
				if (!page.ok) return page;
				const { text } = page.value.item;
				if (jsonValueByteLength(text, 1024 * 1024) > 1024 * 1024) return err(new AnalysisResourceConstraintError("inspect_analysis_view", "memory", "PTX page exceeds the 1 MiB response budget; lower limit", { maximum_page_bytes: 1024 * 1024 }, ANALYSIS_VIEW_PAGE_BUDGET_RECOVERY));
				return ok({
					kind: "gpu-code-objects",
					view,
					...shared,
					source_coverage: report.coverage,
					items: [],
					ptx: {
						artifact_id: artifact.id,
						object_id: artifact.object_id,
						sha256: artifact.sha256,
						byte_length: artifact.byte_length,
						text,
						offset: view.offset,
						offset_unit: "utf16-code-unit"
					},
					coverage: page.value.coverage
				});
			}
			const targets = filterSet(view.targets);
			const kernels = view.collection === "kernels" ? view : undefined;
			const matchesFields = matchingViewFields([
				["id", view.ids],
				["object_id", kernels?.object_ids],
				["name", kernels?.names]
			]);
			const rows = view.collection === "objects" ? report.objects : view.collection === "targets" ? targetRows : report.kernels;
			const matches = targets === undefined ? matchesFields : (row) => {
				if (matchesFields?.(row) === false) return false;
				const target = "target" in row ? row.target : byId.get(row.object_id)?.target;
				return target !== null && target !== undefined && targets.has(target);
			};
			const defaults = view.collection === "kernels" ? [
				"name",
				"parameter_count",
				"parameter_bytes",
				"registers",
				"shared_bytes",
				"private_bytes",
				"limitations"
			] : undefined;
			const selection = view.fields ?? defaults;
			const fields = selection === undefined ? undefined : new Set([...Object.keys(requiredFields[view.collection]), ...selection]);
			const envelope = {
				kind: "gpu-code-objects",
				view,
				...shared,
				source_coverage: report.coverage
			};
			const ptx = null;
			const project = (row) => pickSourceOrderedFields(row, fields);
			const page = selectByteBoundedViewRowsWithSingleRowFallback(rows, view, {
				matches,
				project
			}, itemsPageOwner(parent.evidenceId, `GPU ${view.collection}`, {
				...envelope,
				ptx
			}));
			const { rows: items, total } = page;
			return ok({
				...envelope,
				items: gpuCodeObjectsItemsSchema.parse(items),
				ptx,
				coverage: pageViewCoverage(view.offset, items.length, total)
			});
		};
	})))();
}

// dist/domain/analysisView/summarySchemas/gpuCodeObjectsSummarySchemas.js
var gpuCodeObjectsSummaryViewResultSchema, gpuCodeObjectsPageViewResultSchema;
function init_gpuCodeObjectsSummarySchemas() {
	return (init_gpuCodeObjectsSummarySchemas = __esmMin((() => {
		init_gpuCodeObjects();
		init_analysisViewBase();
		init_gpuCodeObjectsView();
		gpuCodeObjectsSummaryViewResultSchema = producerSummarySchema("inspect_gpu_code_objects", gpuCodeObjectsSummarySchema);
		gpuCodeObjectsPageViewResultSchema = z.strictObject({
			kind: z.literal("gpu-code-objects"),
			view: gpuCodeObjectsViewRequestSchema,
			items: gpuCodeObjectsItemsSchema,
			ptx: gpuCodeObjectsPtxPageSchema.nullable(),
			source_coverage: gpuCodeObjectsObjectSchema.shape.coverage,
			...viewResultBaseFields,
			parent_operation: z.literal("inspect_gpu_code_objects")
		});
	})))();
}

export { DEFAULT_GPU_METADATA_BYTES, DEFAULT_GPU_OBJECT_BYTES, DEFAULT_GPU_PARSER_ENTRIES, DEFAULT_GPU_PARSER_VISITS, DEFAULT_GPU_REPORT_BYTES, DEFAULT_GPU_TOKEN_BYTES, GPU_AMD_METADATA_DEPTH_LIMIT, GPU_CONTAINER_NESTING_LIMIT, GPU_METADATA_BYTES_LIMIT, GPU_OBJECT_BYTES_LIMIT, GPU_PARSER_ENTRIES_LIMIT, GPU_PARSER_VISITS_LIMIT, GPU_RETAINED_REPORT_BYTES_LIMIT, GPU_TOKEN_BYTES_LIMIT, GPU_WORK_BYTES_LIMIT, formatGpuByteBudget, gpuBudgetParameterForLimit, gpuCodeObjectsBudgetFields, gpuCodeObjectsBudgetLimit, gpuCodeObjectsPageViewResultSchema, gpuCodeObjectsPartialSchema, gpuCodeObjectsSchema, gpuCodeObjectsSummaryViewResultSchema, gpuCodeObjectsViewRequestSchema, init_gpuCodeObjects, init_gpuCodeObjectsBudgets, init_gpuCodeObjectsSummarySchemas, init_gpuCodeObjectsView, inspectGpuCodeObjectsInputSchema, projectGpuCodeObjectsView, resolveGpuCodeObjectsBudgets };