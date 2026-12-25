import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { absoluteLocalPathStringSchema, digestSchema, init_analysisResourceLimits, init_coverage, init_digests, init_jsonValue, init_localPath, init_parameterBudget, jsonValueSchema, knownCoverageStatusSchema, parameterBudgetLimitFor, parameterBudgetSchema, timerDurationMsSchema } from "./cliOutput-BEhRRYpR.js";
import { z } from "zod";

// dist/domain/firmware/firmwareAnalysis.js
var bytes, range, DEFAULT_FIRMWARE_ANALYSIS_TIMEOUT_MS, DEFAULT_FIRMWARE_PUBLICATION_TIMEOUT_MS, MAX_FIRMWARE_STAGING_BYTES, MAX_FIRMWARE_STAGING_ENTRIES, FIRMWARE_STAGING_BUDGETS, firmwareStagingBudgetLimit, MAX_FIRMWARE_EXTRACTION_DEPTH, target, firmwareInputSchemas, firmwareRequestSchema, engine, firmwareExecutionBudgetSchema, selection, chunk, extractionGap, firmwareResultSchemas;
function init_firmwareAnalysis() {
	return (init_firmwareAnalysis = __esmMin((() => {
		init_analysisResourceLimits();
		init_parameterBudget();
		init_coverage();
		init_digests();
		init_jsonValue();
		init_localPath();
		bytes = z.number().int().min(0).max(Number.MAX_SAFE_INTEGER);
		range = z.strictObject({
			offset: bytes,
			length: bytes.positive()
		});
		DEFAULT_FIRMWARE_ANALYSIS_TIMEOUT_MS = 12e4;
		DEFAULT_FIRMWARE_PUBLICATION_TIMEOUT_MS = 12e4;
		MAX_FIRMWARE_STAGING_BYTES = 512 * 1024 * 1024;
		MAX_FIRMWARE_STAGING_ENTRIES = 1e5;
		FIRMWARE_STAGING_BUDGETS = {
			max_output_bytes: {
				minimum: 1,
				maximum: MAX_FIRMWARE_STAGING_BYTES,
				default_value: 256 * 1024 * 1024,
				unit: "bytes"
			},
			max_output_files: {
				minimum: 1,
				maximum: MAX_FIRMWARE_STAGING_ENTRIES,
				default_value: 1e4,
				unit: "count"
			}
		};
		firmwareStagingBudgetLimit = parameterBudgetLimitFor(FIRMWARE_STAGING_BUDGETS);
		MAX_FIRMWARE_EXTRACTION_DEPTH = 10;
		target = {
			path: absoluteLocalPathStringSchema.describe("Absolute local firmware file; never executed. Relative paths are rejected."),
			analysis_timeout_ms: timerDurationMsSchema.optional().describe("Analysis wall-clock budget in milliseconds (default 120000), from tool resolution through inspection and its final workspace cleanup, or extraction through inventory. Excludes queue admission and extraction publication. Does not raise fixed CPU, memory or byte limits.")
		};
		firmwareInputSchemas = {
			inspect_firmware_regions: z.strictObject(target),
			extract_firmware: z.strictObject({
				...target,
				output_directory: absoluteLocalPathStringSchema.describe("Absolute, absent output directory; parent must exist"),
				range: range.optional().describe("Explicit file-byte interval; omit to extract the whole file"),
				max_depth: z.number().int().min(1).max(10).default(3).describe("Extraction depth; reaching it yields partial analysis"),
				max_output_bytes: parameterBudgetSchema(FIRMWARE_STAGING_BUDGETS.max_output_bytes).describe("Staging file-byte budget, checked during extraction; transient overshoot is possible"),
				max_output_files: parameterBudgetSchema(FIRMWARE_STAGING_BUDGETS.max_output_files).describe("Staging entry budget, including directories and links"),
				publication_timeout_ms: timerDurationMsSchema.default(DEFAULT_FIRMWARE_PUBLICATION_TIMEOUT_MS).describe("Publication and final cleanup budget in milliseconds, started after extraction and inventory; increase for a slow destination")
			})
		};
		firmwareRequestSchema = z.discriminatedUnion("operation", [z.strictObject({
			operation: z.literal("inspect_firmware_regions"),
			input: firmwareInputSchemas.inspect_firmware_regions
		}), z.strictObject({
			operation: z.literal("extract_firmware"),
			input: firmwareInputSchemas.extract_firmware
		})]);
		engine = z.strictObject({
			name: z.string(),
			version: z.string(),
			executable_path: z.string(),
			executable_sha256: digestSchema,
			source_revision: z.null(),
			worker_count: z.literal(1)
		});
		firmwareExecutionBudgetSchema = z.object({ analysis_timeout_ms: timerDurationMsSchema.describe("Actual analysis phase budget in milliseconds") });
		selection = z.strictObject({
			...range.shape,
			sha256: digestSchema
		});
		chunk = z.strictObject({
			input_path: z.string(),
			provider_id: z.string(),
			range,
			handler: z.string().nullable(),
			encrypted: z.boolean().nullable(),
			root_file_range: range.nullable(),
			/** The producer reported an extraction error or missing dependency for this chunk. */
			extraction_failed: z.boolean()
		});
		extractionGap = z.strictObject({
			kind: z.enum([
				"missing-extractor-dependency",
				"unknown-chunk-handler",
				"unclassified-range",
				"encrypted-chunk",
				"depth-limited",
				"extractor-failure",
				"unpublished-entry"
			]),
			/** Logical task path from the producer report; `$output/…` for unpublished entries. */
			input_path: z.string(),
			relative_path: z.string().nullable(),
			handler: z.string().nullable(),
			/** Reported chunk or multi-file stage identity; it does not imply a byte range. */
			provider_id: z.string().nullable(),
			range: range.nullable(),
			root_file_range: range.nullable(),
			/** Extractor executables named by the producer; empty when it named none. */
			dependencies: z.array(z.string()),
			/** Lookup key in the result's extraction_continuations table. */
			continuation_id: z.string()
		});
		firmwareResultSchemas = {
			inspect_firmware_regions: z.strictObject({
				...firmwareExecutionBudgetSchema.shape,
				engine,
				input_size: bytes,
				regions: z.array(z.strictObject({
					provider_id: z.string(),
					offset: bytes,
					reported_size: bytes,
					signature: z.string(),
					description: z.string(),
					reported_confidence: z.number().int().min(0).max(255),
					size_basis: z.literal("provider_reported_validation_unknown")
				})),
				coverage: z.literal("signature_scan")
			}),
			extract_firmware: z.strictObject({
				...firmwareExecutionBudgetSchema.shape,
				engine,
				selection,
				output_directory: z.string(),
				coverage: knownCoverageStatusSchema,
				files: z.array(z.strictObject({
					relative_path: z.string(),
					path: z.string(),
					size: bytes,
					sha256: digestSchema,
					reported_sha256: digestSchema.nullable(),
					mime_type: z.string().nullable(),
					analysis_depth: bytes.nullable(),
					runtime_address: z.null(),
					original_file_range: z.null()
				})),
				unpublished_entries: z.array(z.strictObject({
					relative_path: z.string(),
					kind: z.enum(["symlink", "special"]),
					link_target: z.string().nullable(),
					link_target_hex: z.string().regex(/^(?:[0-9a-f]{2})*$/u).optional()
				})),
				chunks: z.array(chunk),
				derivations: z.array(z.strictObject({
					parent_path: z.string(),
					child_path: z.string(),
					provider_blob_id: z.string(),
					handler: z.string().nullable(),
					parent_file_range: range.nullable()
				})),
				depth_limited_paths: z.array(z.string()),
				diagnostics: z.array(jsonValueSchema),
				extraction_gaps: z.array(extractionGap),
				/** Each distinct recovery instruction is serialized once, shared by gap ID. */
				extraction_continuations: z.array(z.strictObject({
					id: z.string(),
					instruction: z.string()
				})),
				published_bytes: bytes
			})
		};
	})))();
}

export { DEFAULT_FIRMWARE_ANALYSIS_TIMEOUT_MS, DEFAULT_FIRMWARE_PUBLICATION_TIMEOUT_MS, firmwareExecutionBudgetSchema, firmwareInputSchemas, firmwareRequestSchema, firmwareResultSchemas, firmwareStagingBudgetLimit, init_firmwareAnalysis };