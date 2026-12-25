import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { z } from "zod";
import { absoluteLocalPathStringSchema, digestSchema, init_digests, init_localPath, init_parameterBudget, localPathStringSchema, parameterBudgetLimit, parameterBudgetSchema } from "./cliOutput-BEhRRYpR.js";
import { init_result, ok } from "./cliBuiltinArguments-0yBMiUKC.js";
import { artifactReportContext, completeSummaryView, init_analysisViewBase, init_analysisViewCoverage, producerSummarySchema, viewResultBaseFields } from "./analysisViewBase-BjftrRzU.js";
import { filterSet, init_byteBoundedViewRows, init_selectViewRows, matchingViewFields, pickSourceOrderedFields, selectViewPageWithSingleRowFallback } from "./byteBoundedViewRows-CmVxU_lo.js";
import { completeDelivery, init_analysisViewShape, summaryDelivery } from "./analysisViewShape-CFFKelmr.js";
import { createReportProjector, init_analysisViewParent } from "./analysisViewParent-Bxor3Mwo.js";

// dist/domain/python/pythonPyc.js
var PYTHON_PYC_HEADER_BYTES, PYTHON_PYC_HASH_BASED, PYTHON_PYC_CHECK_SOURCE, PYTHON_PYC_SLICE_MAGIC, interpretPythonPycHeaderFlags, uint, index, signedInt32, nonNegativeInt32, PYTHON_PYC_CODE_LAYOUTS, profiles, consecutiveProfiles, PYTHON_PYC_MARSHAL_PROFILES, pythonPycMarshalProfile, PYTHON_PYC_READ_BUDGETS, pycBudget, pythonPycBudgetLimit, budget, pythonPycLimitsSchema, inspectPythonPycInputSchema, PYTHON_PYC_CONST_PREVIEW_LIMIT, PYTHON_PYC_INT_PREVIEW_BITS, pythonFloatSchema, pythonConstSchema, pythonCodeFields, pythonCodeObjectSchema, pythonPycHeaderSchema, pythonPycSchema;
function init_pythonPyc() {
	return (init_pythonPyc = __esmMin((() => {
		init_digests();
		init_parameterBudget();
		init_localPath();
		PYTHON_PYC_HEADER_BYTES = 16;
		PYTHON_PYC_HASH_BASED = 1;
		PYTHON_PYC_CHECK_SOURCE = 2;
		PYTHON_PYC_SLICE_MAGIC = 3608;
		interpretPythonPycHeaderFlags = (flags) => {
			const hashBased = (flags & PYTHON_PYC_HASH_BASED) !== 0;
			const checkSource = (flags & PYTHON_PYC_CHECK_SOURCE) !== 0;
			return {
				hashBased,
				checkSource,
				inactiveCheckSource: checkSource && !hashBased,
				hasUnknownFlags: (flags & ~(PYTHON_PYC_HASH_BASED | PYTHON_PYC_CHECK_SOURCE)) !== 0
			};
		};
		uint = z.number().int().min(0).max(0xffffffff);
		index = z.number().int().nonnegative();
		signedInt32 = z.number().int().min(-0x80000000).max(0x7fffffff);
		nonNegativeInt32 = z.number().int().min(0).max(0x7fffffff);
		PYTHON_PYC_CODE_LAYOUTS = [
			"py37",
			"py38",
			"py311"
		];
		profiles = (values, code_layout, negative_code_fields = "rejected") => values.map((magic) => [magic, {
			code_layout,
			negative_code_fields
		}]);
		consecutiveProfiles = (start, end, code_layout) => profiles(Array.from({ length: end - start + 1 }, (_, offset) => start + offset), code_layout);
		PYTHON_PYC_MARSHAL_PROFILES = new Map([
			...profiles([
				3390,
				3391,
				3392,
				3393,
				3394
			], "py37", "accepted"),
			...profiles([3400, 3401], "py37", "accepted"),
			...profiles([3410], "py38", "revision-dependent"),
			...profiles([
				3411,
				3412,
				3413
			], "py38"),
			...consecutiveProfiles(3420, 3425, "py38"),
			...consecutiveProfiles(3430, 3439, "py38"),
			...consecutiveProfiles(3494, 3495, "py311"),
			...consecutiveProfiles(3500, 3531, "py311"),
			...consecutiveProfiles(3550, 3571, "py311"),
			...profiles([3627, 3666], "py311")
		]);
		pythonPycMarshalProfile = (magic) => PYTHON_PYC_MARSHAL_PROFILES.get(magic) ?? null;
		PYTHON_PYC_READ_BUDGETS = {
			max_file_bytes: {
				minimum: 16,
				maximum: 64 * 1024 * 1024,
				default_value: 16 * 1024 * 1024
			},
			max_objects: {
				minimum: 1,
				maximum: 65536,
				default_value: 16384
			},
			max_depth: {
				minimum: 1,
				maximum: 256,
				default_value: 64
			},
			max_string_bytes: {
				minimum: 1,
				maximum: 8 * 1024 * 1024,
				default_value: 1024 * 1024
			}
		};
		pycBudget = (parameter) => ({
			...PYTHON_PYC_READ_BUDGETS[parameter],
			unit: parameter === "max_objects" || parameter === "max_depth" ? "count" : "bytes"
		});
		pythonPycBudgetLimit = (parameter, effectiveValue) => parameterBudgetLimit(parameter, pycBudget(parameter), effectiveValue);
		budget = (name) => parameterBudgetSchema(pycBudget(name));
		pythonPycLimitsSchema = z.strictObject({
			max_file_bytes: budget("max_file_bytes").describe("Maximum selected file size in bytes; exceeding the budget fails without partial success"),
			max_objects: budget("max_objects").describe("Maximum marshal objects to examine; exceeding the budget fails without partial success"),
			max_depth: budget("max_depth").describe("Maximum marshal nesting depth; exceeding the budget fails without partial success"),
			max_string_bytes: budget("max_string_bytes").describe("Maximum bytes retained for one marshal string or byte string; exceeding the budget fails without partial success")
		});
		inspectPythonPycInputSchema = pythonPycLimitsSchema.extend({ path: absoluteLocalPathStringSchema.describe("Absolute filesystem path to the selected CPython .pyc file") });
		PYTHON_PYC_CONST_PREVIEW_LIMIT = 80;
		PYTHON_PYC_INT_PREVIEW_BITS = 256;
		pythonFloatSchema = z.union([z.number(), z.enum([
			"inf",
			"-inf",
			"nan",
			"-0.0"
		])]);
		pythonConstSchema = z.discriminatedUnion("kind", [
			z.strictObject({ kind: z.literal("none") }),
			z.strictObject({
				kind: z.literal("bool"),
				value: z.boolean()
			}),
			z.strictObject({
				kind: z.literal("int"),
				bits: uint,
				value: z.string().min(1).max(80).nullable()
			}),
			z.strictObject({
				kind: z.literal("float"),
				value: pythonFloatSchema
			}),
			z.strictObject({
				kind: z.literal("str"),
				bytes: uint,
				truncated: z.boolean(),
				value: z.string().max(80)
			}),
			z.strictObject({
				kind: z.literal("bytes"),
				bytes: uint,
				sha256: digestSchema
			}),
			z.strictObject({
				kind: z.literal("code"),
				name: z.string(),
				firstlineno: signedInt32
			}),
			z.strictObject({
				kind: z.literal("tuple"),
				length: uint
			}),
			z.strictObject({
				kind: z.literal("list"),
				length: uint
			}),
			z.strictObject({
				kind: z.literal("set"),
				length: uint
			}),
			z.strictObject({
				kind: z.literal("frozenset"),
				length: uint
			}),
			z.strictObject({
				kind: z.literal("dict"),
				length: uint
			}),
			z.strictObject({ kind: z.literal("ellipsis") }),
			z.strictObject({ kind: z.literal("slice") }),
			z.strictObject({
				kind: z.literal("complex"),
				real: pythonFloatSchema,
				imag: pythonFloatSchema
			}),
			z.strictObject({
				kind: z.literal("other"),
				type: z.string().min(1)
			})
		]);
		pythonCodeFields = {
			name: z.string(),
			qualname: z.string().nullable(),
			filename: z.string(),
			firstlineno: signedInt32,
			argcount: nonNegativeInt32,
			posonlyargcount: nonNegativeInt32.nullable(),
			kwonlyargcount: nonNegativeInt32,
			nlocals: nonNegativeInt32.nullable(),
			stacksize: signedInt32,
			flags: signedInt32,
			names: z.array(z.string()),
			varnames: z.array(z.string()).nullable(),
			freevars: z.array(z.string()).nullable(),
			cellvars: z.array(z.string()).nullable(),
			localsplusnames: z.array(z.string()).nullable(),
			localspluskinds_hex: z.string().nullable(),
			bytecode: z.strictObject({
				bytes: uint,
				sha256: digestSchema
			}),
			consts: z.array(pythonConstSchema)
		};
		pythonCodeObjectSchema = z.strictObject({
			...pythonCodeFields,
			nested_code: z.array(index)
		});
		pythonPycHeaderSchema = z.strictObject({
			magic: z.number().int().min(0).max(65535),
			python_version: z.string().min(1),
			code_layout: z.enum(PYTHON_PYC_CODE_LAYOUTS),
			flags: uint,
			hash_based: z.boolean(),
			check_source: z.boolean().describe("Stored PEP 552 check-source bit. It applies only when hash_based is true."),
			source_hash_hex: z.string().regex(/^[0-9a-f]{16}$/u).nullable(),
			source_mtime: uint.nullable(),
			source_size: uint.nullable()
		}).superRefine((header, context) => {
			const { hashBased, checkSource } = interpretPythonPycHeaderFlags(header.flags);
			for (const [field, value] of [["hash_based", hashBased], ["check_source", checkSource]]) if (header[field] !== value) context.addIssue({
				code: "custom",
				path: [field],
				message: `${field} disagrees with its recorded header flag.`
			});
			if (hashBased === (header.source_hash_hex === null)) context.addIssue({
				code: "custom",
				path: ["source_hash_hex"],
				message: "Hash-based pycs require an 8-byte source hash; others must omit it."
			});
			if (hashBased === (header.source_mtime !== null)) context.addIssue({
				code: "custom",
				path: ["source_mtime"],
				message: "Timestamp pycs require mtime; hash-based pycs must omit it."
			});
			if (hashBased === (header.source_size !== null)) context.addIssue({
				code: "custom",
				path: ["source_size"],
				message: "Timestamp pycs require source_size; hash-based pycs must omit it."
			});
		});
		pythonPycSchema = z.strictObject({
			artifact: z.strictObject({
				path: localPathStringSchema,
				sha256: digestSchema,
				bytes: index
			}),
			header: pythonPycHeaderSchema,
			/** The top-level module code object is first. */
			code_objects: z.array(pythonCodeObjectSchema).min(1),
			coverage: z.strictObject({
				status: z.literal("complete"),
				objects: uint,
				code_objects: uint,
				marshal_bytes: uint,
				marshal_depth: uint
			}),
			limitations: z.array(z.string().min(1)).min(1)
		}).superRefine((report, context) => {
			if (report.artifact.bytes < 16) {
				context.addIssue({
					code: "custom",
					path: ["artifact", "bytes"],
					message: "A pyc header does not fit in the selected artifact."
				});
			}
			const marshalBytes = report.artifact.bytes - 16;
			if (report.coverage.marshal_bytes !== marshalBytes) {
				context.addIssue({
					code: "custom",
					path: ["coverage", "marshal_bytes"],
					message: "Marshal byte count disagrees with the header-stripped file."
				});
			}
			if (report.coverage.code_objects !== report.code_objects.length) {
				context.addIssue({
					code: "custom",
					path: ["coverage", "code_objects"],
					message: "Code-object coverage disagrees with the listed code objects."
				});
			}
			if (report.coverage.objects < report.code_objects.length || report.coverage.objects > marshalBytes) context.addIssue({
				code: "custom",
				path: ["coverage", "objects"],
				message: "Marshal objects must cover all listed code objects and cannot exceed the marshal byte count."
			});
			report.code_objects.forEach((code, owner) => {
				if (code.localspluskinds_hex !== null && code.localspluskinds_hex.length !== (code.localsplusnames?.length ?? 0) * 2) context.addIssue({
					code: "custom",
					path: [
						"code_objects",
						owner,
						"localspluskinds_hex"
					],
					message: "co_localspluskinds length does not match co_localsplusnames."
				});
				code.nested_code.forEach((nested, position) => {
					if (nested >= report.code_objects.length) context.addIssue({
						code: "custom",
						path: [
							"code_objects",
							owner,
							"nested_code",
							position
						],
						message: "Nested code index does not name a listed code object."
					});
				});
			});
		});
	})))();
}

// dist/domain/analysisView/pythonPycView.js
var code, pythonPycViewRequestSchema, pythonPycCompleteDeliveryShape, pythonPycSummaryDeliveryShape, pythonPycViewItemsSchema, pythonPycSummarySchema, projectPythonPycView;
function init_pythonPycView() {
	return (init_pythonPycView = __esmMin((() => {
		init_byteBoundedViewRows();
		init_analysisViewBase();
		init_result();
		init_pythonPyc();
		init_analysisViewShape();
		init_analysisViewParent();
		init_analysisViewCoverage();
		init_selectViewRows();
		code = pythonPycSchema.shape.code_objects.element;
		pythonPycViewRequestSchema = z.strictObject({
			kind: z.literal("python-pyc"),
			collection: z.literal("code_objects"),
			names: z.array(z.string()).optional(),
			indices: z.array(z.int().nonnegative()).optional(),
			fields: z.array(code.keyof()).optional(),
			offset: z.int().nonnegative().default(0),
			limit: z.int().positive().default(64)
		});
		pythonPycCompleteDeliveryShape = completeDelivery();
		pythonPycSummaryDeliveryShape = summaryDelivery(pythonPycViewRequestSchema);
		pythonPycViewItemsSchema = z.array(code.partial().extend({ source_index: z.int().nonnegative() }));
		pythonPycSummarySchema = z.strictObject({
			artifact: pythonPycSchema.shape.artifact,
			header: pythonPycSchema.shape.header,
			coverage: pythonPycSchema.shape.coverage,
			limitation_count: z.int().nonnegative()
		});
		projectPythonPycView = createReportProjector(pythonPycSchema, ["summary", "python-pyc"], "Python pyc Evidence supports summary and python-pyc views.", (parent, view, retainedReport) => {
			const { code_objects, limitations, ...identity } = retainedReport;
			const summary = {
				...identity,
				limitation_count: limitations.length
			};
			const shared = {
				...artifactReportContext(parent, "inspect_python_pyc", retainedReport),
				unknowns: []
			};
			if (view.kind === "summary") return completeSummaryView(shared, view, summary, code_objects.length);
			const fields = filterSet(view.fields);
			const context = {
				...shared,
				kind: view.kind,
				view,
				pyc: summary
			};
			const selected = selectViewPageWithSingleRowFallback(code_objects, view, {
				matches: matchingViewFields([["name", view.names]]),
				project: (row, source_index) => Object.assign(pickSourceOrderedFields(row, fields), { source_index }),
				candidateIndices: filterSet(view.indices)
			}, context, "Python pyc code object");
			return ok({
				...context,
				...selected
			});
		});
	})))();
}

// dist/domain/analysisView/summarySchemas/pythonPycSummarySchemas.js
var pythonPycSummaryViewResultSchema, pythonPycCodeObjectsViewResultSchema;
function init_pythonPycSummarySchemas() {
	return (init_pythonPycSummarySchemas = __esmMin((() => {
		init_analysisViewBase();
		init_pythonPycView();
		pythonPycSummaryViewResultSchema = producerSummarySchema("inspect_python_pyc", pythonPycSummarySchema);
		pythonPycCodeObjectsViewResultSchema = z.strictObject({
			...viewResultBaseFields,
			kind: z.literal("python-pyc"),
			parent_operation: z.literal("inspect_python_pyc"),
			view: pythonPycViewRequestSchema,
			pyc: pythonPycSummarySchema,
			items: pythonPycViewItemsSchema
		});
	})))();
}

export { PYTHON_PYC_READ_BUDGETS, PYTHON_PYC_SLICE_MAGIC, init_pythonPyc, init_pythonPycSummarySchemas, init_pythonPycView, inspectPythonPycInputSchema, interpretPythonPycHeaderFlags, projectPythonPycView, pythonPycBudgetLimit, pythonPycCodeObjectsViewResultSchema, pythonPycCompleteDeliveryShape, pythonPycMarshalProfile, pythonPycSchema, pythonPycSummaryDeliveryShape, pythonPycSummaryViewResultSchema, pythonPycViewRequestSchema };