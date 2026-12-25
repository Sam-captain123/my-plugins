import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { z } from "zod";
import { absoluteLocalPathStringSchema, artifactReportSourceSchema, coverageStatusSchema, init_artifactReportSource, init_coverage, init_localPath, init_parameterBudget, parameterBudgetLimitFor, parameterBudgetSchema } from "./cliOutput-BEhRRYpR.js";
import { artifactSummaryView, init_analysisViewBase, producerSummarySchema } from "./analysisViewBase-BjftrRzU.js";
import { createSummaryReportProjector, init_analysisViewParent } from "./analysisViewParent-Bxor3Mwo.js";

// dist/domain/python/wheel.js
var PYTHON_WHEEL_FORMAT, uint, MAX_INSPECT_PYTHON_WHEEL_FILE_BYTES, MAX_INSPECT_PYTHON_WHEEL_ENTRIES, MAX_INSPECT_PYTHON_WHEEL_METADATA_BYTES, MAX_INSPECT_PYTHON_WHEEL_VERIFIED_BYTES, PYTHON_WHEEL_BUDGETS, pythonWheelBudgetLimit, PYTHON_WHEEL_ENTRY_ROLES, PYTHON_WHEEL_RECORD_STATES, PYTHON_WHEEL_RECORD_ALGORITHMS, pythonWheelLogicalPath, NATIVE_EXTENSION, VERSIONED_SHARED_OBJECT, pythonWheelEntryRole, parsePythonWheelFilename, expandPythonWheelFilenameTags, inspectPythonWheelInputSchema, text, nullableText, memberSourceSchema, contentSchema, recordStateCount, pythonWheelSchema;
function init_wheel() {
	return (init_wheel = __esmMin((() => {
		init_artifactReportSource();
		init_coverage();
		init_localPath();
		init_parameterBudget();
		PYTHON_WHEEL_FORMAT = "python-wheel";
		uint = z.number().int().min(0).max(0xffffffff);
		MAX_INSPECT_PYTHON_WHEEL_FILE_BYTES = 536870912;
		MAX_INSPECT_PYTHON_WHEEL_ENTRIES = 65536;
		MAX_INSPECT_PYTHON_WHEEL_METADATA_BYTES = 16 * 1024 * 1024;
		MAX_INSPECT_PYTHON_WHEEL_VERIFIED_BYTES = 0xffffffff;
		PYTHON_WHEEL_BUDGETS = {
			max_file_bytes: {
				unit: "bytes",
				minimum: 16,
				maximum: MAX_INSPECT_PYTHON_WHEEL_FILE_BYTES,
				default_value: 256 * 1024 * 1024
			},
			max_entries: {
				unit: "count",
				minimum: 1,
				maximum: MAX_INSPECT_PYTHON_WHEEL_ENTRIES,
				default_value: 4096
			},
			max_metadata_bytes: {
				unit: "bytes",
				minimum: 1,
				maximum: MAX_INSPECT_PYTHON_WHEEL_METADATA_BYTES,
				default_value: 4 * 1024 * 1024
			},
			max_verified_bytes: {
				unit: "bytes",
				minimum: 0,
				maximum: MAX_INSPECT_PYTHON_WHEEL_VERIFIED_BYTES,
				default_value: 512 * 1024 * 1024
			}
		};
		pythonWheelBudgetLimit = parameterBudgetLimitFor(PYTHON_WHEEL_BUDGETS);
		PYTHON_WHEEL_ENTRY_ROLES = [
			"dist-info",
			"data",
			"python-source",
			"python-bytecode",
			"native-extension",
			"other"
		];
		PYTHON_WHEEL_RECORD_STATES = [
			"verified",
			"hash-mismatch",
			"size-mismatch",
			"no-hash",
			"unsupported-algorithm",
			"not-listed",
			"record-signature",
			"not-verified"
		];
		PYTHON_WHEEL_RECORD_ALGORITHMS = [
			"sha256",
			"sha384",
			"sha512"
		];
		pythonWheelLogicalPath = (name) => name.replaceAll("\\", "/").replace(/^(?:\.\/)+/u, "");
		NATIVE_EXTENSION = /\.(?:so|pyd|dylib|dll)$/u;
		VERSIONED_SHARED_OBJECT = /\.so(?:\.\d+)+$/u;
		pythonWheelEntryRole = (path) => {
			const slash = path.indexOf("/");
			const head = slash === -1 ? "" : path.slice(0, slash);
			if (head.endsWith(".dist-info")) return "dist-info";
			const lower = path.toLowerCase();
			if (NATIVE_EXTENSION.test(lower) || VERSIONED_SHARED_OBJECT.test(lower)) return "native-extension";
			if (lower.endsWith(".py") || lower.endsWith(".pyi")) return "python-source";
			if (lower.endsWith(".pyc")) return "python-bytecode";
			if (head.endsWith(".data")) return "data";
			return "other";
		};
		parsePythonWheelFilename = (path) => {
			const base = path.slice(Math.max(path.lastIndexOf("/"), path.lastIndexOf("\\")) + 1);
			if (!base.toLowerCase().endsWith(".whl")) return undefined;
			const parts = base.slice(0, -4).split("-");
			if (parts.length !== 5 && parts.length !== 6) return undefined;
			if (parts.some((part) => part === "")) return undefined;
			const build = parts.length === 6 ? parts[2] : null;
			if (build !== null && !/^\d/u.test(build)) return undefined;
			const [python, abi, platform] = parts.slice(-3);
			const tagSet = (compressed) => {
				const tags = compressed.split(".");
				return tags.some((tag) => tag === "") ? undefined : tags;
			};
			const pythonTags = tagSet(python);
			const abiTags = tagSet(abi);
			const platformTags = tagSet(platform);
			if (pythonTags === undefined || abiTags === undefined || platformTags === undefined) return undefined;
			return {
				distribution: parts[0],
				version: parts[1],
				build,
				python_tags: pythonTags,
				abi_tags: abiTags,
				platform_tags: platformTags
			};
		};
		expandPythonWheelFilenameTags = (filename) => filename.python_tags.flatMap((python) => filename.abi_tags.flatMap((abi) => filename.platform_tags.map((platform) => `${python}-${abi}-${platform}`)));
		inspectPythonWheelInputSchema = z.strictObject({
			path: absoluteLocalPathStringSchema.describe("Absolute filesystem path to a Python wheel (.whl)"),
			max_file_bytes: parameterBudgetSchema(PYTHON_WHEEL_BUDGETS.max_file_bytes).describe(`Maximum stable artifact bytes to read (default ${String(PYTHON_WHEEL_BUDGETS.max_file_bytes.default_value)})`),
			max_entries: parameterBudgetSchema(PYTHON_WHEEL_BUDGETS.max_entries).describe("Maximum ZIP entries to inventory; exceeding the budget fails without partial success"),
			max_metadata_bytes: parameterBudgetSchema(PYTHON_WHEEL_BUDGETS.max_metadata_bytes).describe("Maximum expanded bytes to decode for each of METADATA, WHEEL, entry_points.txt and RECORD; exceeding the budget fails without partial success"),
			max_verified_bytes: parameterBudgetSchema(PYTHON_WHEEL_BUDGETS.max_verified_bytes).describe("Maximum total expanded member bytes to hash against RECORD; members past the budget are reported as not-verified with partial coverage, and 0 skips hashing")
		});
		text = z.string().min(1);
		nullableText = text.nullable();
		memberSourceSchema = z.strictObject({
			path: text,
			bytes: uint
		});
		contentSchema = z.strictObject({
			/** ZIP member name as stored in the archive. */
			name: text,
			/** Name with separators normalized and leading `./` removed; drives role. A RECORD row matches `name` or `path`. */
			path: text,
			uncompressed_size: z.number().int().nonnegative().nullable(),
			compressed_size: z.number().int().nonnegative().nullable(),
			role: z.enum(PYTHON_WHEEL_ENTRY_ROLES),
			encrypted: z.boolean(),
			record: z.enum(PYTHON_WHEEL_RECORD_STATES)
		});
		recordStateCount = z.number().int().nonnegative();
		pythonWheelSchema = z.strictObject({
			artifact: artifactReportSourceSchema(uint),
			filename: z.strictObject({
				distribution: text,
				version: text,
				build: nullableText,
				python_tags: z.array(text).min(1),
				abi_tags: z.array(text).min(1),
				platform_tags: z.array(text).min(1)
			}).nullable().describe("Components of the selected file's name; null when it is not a wheel filename"),
			dist_info: nullableText.describe("The single .dist-info directory; null when none or more than one is present"),
			metadata: z.strictObject({
				source: memberSourceSchema,
				metadata_version: nullableText,
				name: nullableText,
				version: nullableText,
				summary: nullableText,
				requires_python: nullableText,
				license: nullableText,
				license_expression: nullableText,
				requires_dist: z.array(text),
				provides_extra: z.array(text)
			}).nullable(),
			wheel: z.strictObject({
				source: memberSourceSchema,
				wheel_version: nullableText,
				generator: nullableText,
				root_is_purelib: z.boolean().nullable(),
				build: nullableText,
				tags: z.array(text)
			}).nullable(),
			entry_points: z.array(z.strictObject({
				group: text,
				name: text,
				value: z.string()
			})),
			record: z.strictObject({
				source: memberSourceSchema,
				rows: recordStateCount,
				/** RECORD paths that name no file member of the archive. */
				rows_without_member: z.array(text),
				/** Further rows naming no member, past the max_entries bound on the list. */
				rows_without_member_omitted: recordStateCount,
				signature_members: z.array(text).describe("RECORD.jws or RECORD.p7s members present; not verified")
			}).nullable(),
			record_states: z.strictObject({
				verified: recordStateCount,
				hash_mismatch: recordStateCount,
				size_mismatch: recordStateCount,
				no_hash: recordStateCount,
				unsupported_algorithm: recordStateCount,
				not_listed: recordStateCount,
				record_signature: recordStateCount,
				not_verified: recordStateCount
			}).describe("Members counted by their contents[].record state"),
			top_level: z.array(text).describe("Distinct first path components outside .dist-info and .data, as stored"),
			contents: z.array(contentSchema),
			coverage: z.strictObject({
				status: coverageStatusSchema,
				entries: uint,
				examined_metadata_bytes: uint,
				verified_bytes: z.number().int().nonnegative()
			}),
			limitations: z.array(text).min(1)
		});
	})))();
}

// dist/domain/analysisView/pythonWheelView.js
var pythonWheelSummarySchema, projectPythonWheelView;
function init_pythonWheelView() {
	return (init_pythonWheelView = __esmMin((() => {
		init_analysisViewBase();
		init_wheel();
		init_analysisViewParent();
		pythonWheelSummarySchema = pythonWheelSchema.pick({
			artifact: true,
			filename: true,
			dist_info: true,
			wheel: true,
			record_states: true,
			top_level: true,
			coverage: true
		}).extend({
			name: z.string().min(1).nullable(),
			version: z.string().min(1).nullable(),
			requires_python: z.string().min(1).nullable(),
			requires_dist_count: z.int().nonnegative(),
			entry_point_count: z.int().nonnegative(),
			record_rows_without_member_count: z.int().nonnegative().nullable(),
			native_extension_count: z.int().nonnegative(),
			content_count: z.int().nonnegative(),
			limitation_count: z.int().nonnegative()
		});
		projectPythonWheelView = createSummaryReportProjector(pythonWheelSchema, "Python wheel Evidence supports the summary view.", (parent, view, report) => {
			const summary = {
				artifact: report.artifact,
				filename: report.filename,
				dist_info: report.dist_info,
				wheel: report.wheel,
				record_states: report.record_states,
				top_level: report.top_level,
				coverage: report.coverage,
				name: report.metadata?.name ?? null,
				version: report.metadata?.version ?? null,
				requires_python: report.metadata?.requires_python ?? null,
				requires_dist_count: report.metadata?.requires_dist.length ?? 0,
				entry_point_count: report.entry_points.length,
				record_rows_without_member_count: report.record === null ? null : report.record.rows_without_member.length + report.record.rows_without_member_omitted,
				native_extension_count: report.contents.filter(({ role }) => role === "native-extension").length,
				content_count: report.contents.length,
				limitation_count: report.limitations.length
			};
			return artifactSummaryView(parent, view, {
				operation: "inspect_python_wheel",
				summary,
				examined: summary.content_count,
				reportLimitations: report.limitations
			});
		});
	})))();
}

// dist/domain/analysisView/summarySchemas/pythonWheelSummarySchema.js
var pythonWheelSummaryViewResultSchema;
function init_pythonWheelSummarySchema() {
	return (init_pythonWheelSummarySchema = __esmMin((() => {
		init_analysisViewBase();
		init_pythonWheelView();
		pythonWheelSummaryViewResultSchema = producerSummarySchema("inspect_python_wheel", pythonWheelSummarySchema);
	})))();
}

export { PYTHON_WHEEL_BUDGETS, PYTHON_WHEEL_FORMAT, PYTHON_WHEEL_RECORD_ALGORITHMS, expandPythonWheelFilenameTags, init_pythonWheelSummarySchema, init_pythonWheelView, init_wheel, inspectPythonWheelInputSchema, parsePythonWheelFilename, projectPythonWheelView, pythonWheelBudgetLimit, pythonWheelEntryRole, pythonWheelLogicalPath, pythonWheelSchema, pythonWheelSummaryViewResultSchema };