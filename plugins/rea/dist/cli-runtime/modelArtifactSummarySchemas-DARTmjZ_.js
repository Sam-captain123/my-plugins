import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { z } from "zod";
import { absoluteLocalPathStringSchema, cachedImmutableJsonIndex, digestSchema, init_coverage, init_digests, init_immutableJson, init_jsonValue, init_localPath, init_parameterBudget, jsonValueSchema, knownCoverageStatusSchema, localPathStringSchema, parameterBudgetLimitFor } from "./cliOutput-BEhRRYpR.js";
import { init_result, ok } from "./cliBuiltinArguments-0yBMiUKC.js";
import { evidenceFileTarget, init_evidence } from "./evidence-DV6bNxTV.js";
import { boundedList, init_boundedList } from "./boundedList-DSoe_Ykn.js";
import { artifactReportContext, boundedViewMessages, completeSummaryView, init_analysisViewBase, init_analysisViewCoverage, producerSummarySchema, viewResultBaseFields } from "./analysisViewBase-BjftrRzU.js";
import { init_analysisViewErrors, invalidAnalysisView, invalidAnalysisViewSubject } from "./analysisViewErrors-CSxe6oNc.js";
import { filterSet, init_byteBoundedViewRows, init_selectViewRows, matchingViewFields, pickFields, selectViewPageWithSingleRowFallback } from "./byteBoundedViewRows-CmVxU_lo.js";
import { init_analysisViewShape, ownedView } from "./analysisViewShape-CFFKelmr.js";
import { createAnalysisViewResultReader, init_analysisViewParent } from "./analysisViewParent-Bxor3Mwo.js";

// dist/domain/model/modelArtifact.js
var count, decimal, modelSourceSchema, location, modelMetadataSchema, modelTensorSchema, modelFormatSchema, pickleStreamSchema, pickleReferenceSchema, pickleSchema, pytorchStorageSchema, pytorchSchema, modelArtifactObjectSchema, modelArtifactPartialTensorSchema, modelArtifactPartialSchema, modelArtifactSchema;
function init_modelArtifact() {
	return (init_modelArtifact = __esmMin((() => {
		init_localPath();
		init_digests();
		init_coverage();
		init_jsonValue();
		count = z.number().int().nonnegative().max(Number.MAX_SAFE_INTEGER);
		decimal = z.string().regex(/^(?:0|[1-9][0-9]*)$/u);
		modelSourceSchema = z.strictObject({
			path: localPathStringSchema,
			file_size: count,
			header_sha256: digestSchema,
			header_length: count,
			sha256: digestSchema.nullable(),
			bytes_read: count,
			read_scope: z.enum(["header", "full-file"])
		});
		location = {
			source_offset: count,
			source_length: count,
			json_pointer: z.string().nullable()
		};
		modelMetadataSchema = z.strictObject({
			index: count,
			key: z.string(),
			type: z.string(),
			value: jsonValueSchema,
			element_type: z.string().nullable(),
			element_count: count.nullable(),
			preview_complete: z.boolean(),
			...location
		});
		modelTensorSchema = z.strictObject({
			index: count,
			name: z.string(),
			type: z.string(),
			type_id: count.nullable(),
			shape: z.array(decimal),
			/** Null only for PyTorch tensors whose element size is unknown. */
			data_offset: count.nullable(),
			/** Null where storage bytes have no plain file position, such as ZIP records. */
			file_offset: count.nullable(),
			byte_length: count.nullable(),
			parameter_count: decimal,
			byte_length_state: z.enum([
				"derived",
				"declared",
				"unknown"
			]),
			storage_validation: z.enum(["consistent", "unknown"]),
			...location
		});
		modelFormatSchema = z.enum([
			"gguf",
			"safetensors",
			"pytorch-zip",
			"pytorch-legacy",
			"pickle"
		]);
		pickleStreamSchema = z.strictObject({
			index: count,
			role: z.enum([
				"data",
				"magic",
				"protocol",
				"sys-info",
				"storage-keys"
			]),
			/** Archive record holding the stream; null when it is read from the file itself. */
			member: z.string().nullable(),
			/** File offset of the stream's first byte; null inside an archive record. */
			file_offset: count.nullable(),
			length: count,
			protocol: count.nullable(),
			opcode_count: count,
			persistent_ids: count,
			/** Values left on the stack after STOP, which an unpickler ignores. */
			trailing_values: count
		});
		pickleReferenceSchema = z.strictObject({
			index: count,
			stream: count,
			/** File offset, or the offset inside the stream's archive record. */
			offset: count,
			opcode: z.string(),
			/** `module.name`; null when the stream does not state it. */
			name: z.string().nullable(),
			/**
			* The copyreg extension code that states the callable instead of a name, on
			* an EXT opcode and on calls and BUILD that use its result. Absent otherwise,
			* including in Evidence recorded before extension codes were reported.
			*/
			extension_code: count.exactOptional(),
			allow_listed: z.boolean()
		});
		pickleSchema = z.strictObject({
			streams: z.array(pickleStreamSchema),
			opcodes: z.array(z.strictObject({
				opcode: z.string(),
				code: count,
				count
			})),
			references: z.array(pickleReferenceSchema),
			callables: z.array(z.strictObject({
				name: z.string().nullable(),
				/** Set when the references state their callable by this extension code. */
				extension_code: count.exactOptional(),
				allow_listed: z.boolean(),
				references: count,
				first_stream: count,
				first_offset: count
			}))
		});
		pytorchStorageSchema = z.strictObject({
			index: count,
			key: z.string(),
			storage_type: z.string().nullable(),
			dtype: z.string().nullable(),
			location: z.string().nullable(),
			element_count: decimal.nullable(),
			byte_length: count.nullable(),
			/** ZIP record that holds the storage bytes. */
			record: z.string().nullable(),
			record_bytes: count.nullable(),
			/** File offset of legacy storage bytes after their element-count field. */
			file_offset: count.nullable(),
			validation: z.enum(["consistent", "unknown"])
		});
		pytorchSchema = z.strictObject({
			layout: z.enum(["zip", "legacy"]),
			archive_prefix: z.string().nullable(),
			records: z.array(z.strictObject({
				name: z.string(),
				role: z.enum([
					"data-pickle",
					"version",
					"byteorder",
					"serialization-id",
					"format-version",
					"storage-alignment",
					"storage",
					"other"
				]),
				bytes: count.nullable(),
				value: z.string().nullable()
			})),
			storages: z.array(pytorchStorageSchema)
		});
		modelArtifactObjectSchema = z.strictObject({
			artifact: modelSourceSchema,
			format: modelFormatSchema,
			version: count.nullable(),
			/** Null when the file does not declare its storage byte order. */
			byte_order: z.enum(["little", "big"]).nullable(),
			alignment: count.nullable(),
			/** Null where tensor bytes have no single file position. */
			tensor_data_offset: count.nullable(),
			metadata: z.array(modelMetadataSchema),
			tensors: z.array(modelTensorSchema),
			totals: z.strictObject({
				confidence: z.literal("derived"),
				parameter_count: decimal,
				tensor_bytes: count.nullable(),
				by_type: z.array(z.strictObject({
					type: z.string(),
					tensors: count,
					parameter_count: decimal,
					bytes: count.nullable()
				}))
			}),
			coverage: z.strictObject({
				header: z.literal("complete"),
				tensor_data: z.literal("not-interpreted"),
				array_values: knownCoverageStatusSchema,
				tensor_ranges: knownCoverageStatusSchema,
				storage_sizes: knownCoverageStatusSchema
			}),
			pickle: pickleSchema.optional(),
			pytorch: pytorchSchema.optional(),
			limitations: z.array(z.string())
		});
		modelArtifactPartialTensorSchema = modelTensorSchema.extend({
			data_offset: modelTensorSchema.shape.data_offset.unwrap(),
			file_offset: modelTensorSchema.shape.file_offset.nullable(),
			storage_validation: z.enum([...modelTensorSchema.shape.storage_validation.options, "not-established"])
		});
		modelArtifactPartialSchema = z.strictObject({
			kind: z.literal("model-artifact-partial"),
			artifact: z.strictObject({
				path: localPathStringSchema,
				observed_file_size: count,
				header_sha256: z.null(),
				sha256: z.null(),
				file_identity: z.literal("unverified")
			}),
			format: modelFormatSchema,
			version: count.nullable(),
			byte_order: z.enum(["little", "big"]).nullable(),
			alignment: count.nullable(),
			declared_metadata_count: count.nullable(),
			declared_tensor_count: count.nullable(),
			metadata: z.array(modelMetadataSchema),
			tensor_declarations: z.array(modelArtifactPartialTensorSchema),
			tensors: z.array(modelTensorSchema),
			pickle: pickleSchema.optional(),
			pytorch: pytorchSchema.optional(),
			coverage: z.strictObject({
				header: knownCoverageStatusSchema,
				metadata: z.enum(["not-started", ...knownCoverageStatusSchema.options]),
				tensors: z.enum(["not-started", ...knownCoverageStatusSchema.options])
			}),
			limitations: z.array(z.string())
		});
		modelArtifactSchema = modelArtifactObjectSchema.superRefine((report, context) => {
			const collections = [
				{
					name: "metadata",
					rows: report.metadata,
					identity: "key"
				},
				{
					name: "tensors",
					rows: report.tensors,
					identity: "name"
				},
				{
					name: "totals.by_type",
					rows: report.totals.by_type,
					identity: "type"
				}
			];
			for (const { name, rows, identity } of collections) {
				const seen = new Set();
				const prefix = name.split(".");
				for (let index = 0; index < rows.length; index++) {
					const row = rows[index];
					if ("index" in row && row.index !== index) {
						context.addIssue({
							code: "custom",
							path: [
								...prefix,
								index,
								"index"
							],
							message: "Model row index must equal its source position"
						});
						return;
					}
					const value = identity === "key" && "key" in row ? row.key : identity === "name" && "name" in row ? row.name : row.type;
					if (seen.has(value)) {
						context.addIssue({
							code: "custom",
							path: [
								...prefix,
								index,
								identity
							],
							message: "Model collection identities must be unique"
						});
						return;
					}
					seen.add(value);
				}
			}
		});
	})))();
}

// dist/domain/model/modelArtifactQuery.js
var MODEL_PICKLE_BUDGETS, modelPickleBudgetLimit, optionalBudget, modelTypeRowSchema, page, tensorSelectionSchema, typeSelectionSchema, metadataSelectionSchema, modelArtifactSelectionSchema, modelArtifactViewRequestSchema, inspectModelArtifactInputSchema;
function init_modelArtifactQuery() {
	return (init_modelArtifactQuery = __esmMin((() => {
		init_localPath();
		init_modelArtifact();
		init_parameterBudget();
		MODEL_PICKLE_BUDGETS = {
			/** Opcodes across every pickle stream of one file; each may allocate one value. */
			max_pickle_opcodes: {
				minimum: 1,
				maximum: 16e6,
				default_value: 4e6,
				unit: "count"
			},
			/** Distinct memo keys across every pickle stream of one file. */
			max_pickle_memo_entries: {
				minimum: 1,
				maximum: 16e6,
				default_value: 1e6,
				unit: "count"
			}
		};
		modelPickleBudgetLimit = parameterBudgetLimitFor(MODEL_PICKLE_BUDGETS);
		optionalBudget = (budget) => z.number().int().min(budget.minimum).max(budget.maximum).optional();
		modelTypeRowSchema = modelArtifactObjectSchema.shape.totals.shape.by_type.element.extend({ index: z.number().int().nonnegative() });
		page = {
			indices: z.array(z.number().int().nonnegative()).optional(),
			offset: z.number().int().nonnegative().default(0),
			limit: z.number().int().positive().default(32)
		};
		tensorSelectionSchema = z.strictObject({
			...page,
			collection: z.literal("tensors"),
			names: z.array(z.string()).optional(),
			storage_validation: z.array(modelTensorSchema.shape.storage_validation).optional(),
			types: z.array(z.string()).optional(),
			fields: z.array(modelTensorSchema.keyof()).optional()
		});
		typeSelectionSchema = z.strictObject({
			...page,
			collection: z.literal("types"),
			types: z.array(z.string()).optional(),
			fields: z.array(modelTypeRowSchema.keyof()).optional()
		});
		metadataSelectionSchema = z.strictObject({
			...page,
			collection: z.literal("metadata"),
			keys: z.array(z.string()).optional(),
			fields: z.array(modelMetadataSchema.keyof()).optional()
		});
		modelArtifactSelectionSchema = z.discriminatedUnion("collection", [
			tensorSelectionSchema,
			typeSelectionSchema,
			metadataSelectionSchema
		]);
		modelArtifactViewRequestSchema = z.discriminatedUnion("collection", [
			tensorSelectionSchema.extend({ kind: z.literal("model-artifact") }),
			typeSelectionSchema.extend({ kind: z.literal("model-artifact") }),
			metadataSelectionSchema.extend({ kind: z.literal("model-artifact") })
		]);
		inspectModelArtifactInputSchema = z.strictObject({
			path: absoluteLocalPathStringSchema,
			hash: z.enum(["header", "full"]).default("header").describe("header reads declarations only; full streams all bytes for SHA-256"),
			max_pickle_opcodes: optionalBudget(MODEL_PICKLE_BUDGETS.max_pickle_opcodes).describe("Maximum pickle opcodes walked in a PyTorch checkpoint or pickle (default 4000000); exceeding it fails without partial success"),
			max_pickle_memo_entries: optionalBudget(MODEL_PICKLE_BUDGETS.max_pickle_memo_entries).describe("Maximum distinct pickle memo entries (default 1000000); exceeding it fails without partial success"),
			detail: z.enum(["summary", "complete"]).default("summary"),
			view: modelArtifactSelectionSchema.optional().describe("Return this selected page with compact model context, retaining complete Evidence; requires summary detail")
		}).superRefine((value, context) => {
			if (value.view !== undefined && value.detail === "complete") context.addIssue({
				code: "custom",
				path: ["view"],
				message: "view selects summary delivery; omit view to request complete Evidence"
			});
		});
	})))();
}

// dist/domain/analysisView/modelArtifactView.js
var HEADLINE_TEXT_LIMIT, pickleSummarySchema, SUMMARY_RECORD_LIMIT, pytorchSummarySchema, modelArtifactSummarySchema, summarizeModel, modelContextSchema, modelArtifactViewItemsSchema, modelArtifactViewContextSchema, buildChecked, buildNameIndexes, cachedNameIndexes, checked, readReport, read, projectModelArtifactView;
function init_modelArtifactView() {
	return (init_modelArtifactView = __esmMin((() => {
		init_analysisViewBase();
		init_modelArtifactQuery();
		init_modelArtifact();
		init_analysisViewErrors();
		init_analysisViewParent();
		init_immutableJson();
		init_byteBoundedViewRows();
		init_selectViewRows();
		init_result();
		init_analysisViewShape();
		init_analysisViewCoverage();
		init_evidence();
		init_boundedList();
		HEADLINE_TEXT_LIMIT = 512;
		pickleSummarySchema = pickleSchema.omit({
			references: true,
			opcodes: true
		}).extend({ reference_count: z.number().int().nonnegative() });
		SUMMARY_RECORD_LIMIT = 16;
		pytorchSummarySchema = pytorchSchema.omit({ storages: true }).extend({
			storage_count: z.number().int().nonnegative(),
			record_count: z.number().int().nonnegative(),
			records_omitted: z.number().int().nonnegative()
		});
		modelArtifactSummarySchema = modelArtifactObjectSchema.omit({
			metadata: true,
			tensors: true,
			totals: true,
			pickle: true,
			pytorch: true
		}).extend({
			pickle: pickleSummarySchema.optional(),
			pytorch: pytorchSummarySchema.optional(),
			totals: modelArtifactObjectSchema.shape.totals.omit({ by_type: true }),
			counts: z.strictObject({
				metadata: z.number().int().nonnegative(),
				tensors: z.number().int().nonnegative(),
				types: z.number().int().nonnegative()
			}),
			headlines: z.array(modelMetadataSchema.omit({
				source_offset: true,
				source_length: true,
				json_pointer: true
			})),
			chat_template_present: z.boolean()
		});
		summarizeModel = (report) => {
			const { tensors, metadata, totals: { by_type, ...totals }, pickle, pytorch, ...identity } = report;
			const headlineKeys = new Set([
				"general.architecture",
				"general.name",
				"general.file_type",
				"tokenizer.ggml.model",
				"format"
			]);
			const architecture = metadata.find((row) => row.key === "general.architecture")?.value;
			if (typeof architecture === "string" && architecture.length <= HEADLINE_TEXT_LIMIT - ".context_length".length) headlineKeys.add(`${architecture}.context_length`);
			return {
				...identity,
				...pickle === undefined ? {} : { pickle: {
					streams: pickle.streams,
					callables: pickle.callables,
					reference_count: pickle.references.length
				} },
				...pytorch === undefined ? {} : { pytorch: {
					layout: pytorch.layout,
					archive_prefix: pytorch.archive_prefix,
					...(({ items, omitted }) => ({
						records: [...items],
						records_omitted: omitted
					}))(boundedList(pytorch.records, SUMMARY_RECORD_LIMIT)),
					record_count: pytorch.records.length,
					storage_count: pytorch.storages.length
				} },
				totals,
				counts: {
					tensors: tensors.length,
					metadata: metadata.length,
					types: by_type.length
				},
				headlines: metadata.filter((row) => headlineKeys.has(row.key) && row.element_count === null && row.element_type === null && row.type.length <= HEADLINE_TEXT_LIMIT && (row.value === null || typeof row.value === "boolean" || typeof row.value === "number" || typeof row.value === "string" && row.value.length <= HEADLINE_TEXT_LIMIT)).map(({ source_offset: _offset, source_length: _length, json_pointer: _pointer, ...row }) => row),
				chat_template_present: metadata.some((row) => row.type === "STRING" && typeof row.value === "string" && (row.key === "tokenizer.chat_template" || row.key.startsWith("tokenizer.chat_template.")))
			};
		};
		modelContextSchema = modelArtifactSummarySchema.omit({
			artifact: true,
			coverage: true,
			limitations: true
		});
		modelArtifactViewItemsSchema = z.union([
			z.array(modelTypeRowSchema.partial().required({ index: true })),
			z.array(modelTensorSchema.partial().required({ index: true })),
			z.array(modelMetadataSchema.partial().required({ index: true }))
		]);
		modelArtifactViewContextSchema = z.strictObject({
			source: modelSourceSchema,
			model: modelContextSchema,
			source_coverage: modelArtifactObjectSchema.shape.coverage
		});
		buildChecked = (report) => {
			const summary = summarizeModel(report);
			const { artifact: _artifact, coverage: _coverage, limitations: _limitations, ...model } = summary;
			return {
				report,
				summary,
				model
			};
		};
		buildNameIndexes = (report) => ({
			types: new Map(report.totals.by_type.map((row, index) => [row.type, index])),
			tensors: new Map(report.tensors.map((row) => [row.name, row.index])),
			metadata: new Map(report.metadata.map((row) => [row.key, row.index]))
		});
		cachedNameIndexes = cachedImmutableJsonIndex(buildNameIndexes);
		checked = cachedImmutableJsonIndex(buildChecked);
		readReport = createAnalysisViewResultReader(modelArtifactSchema);
		read = (parent) => {
			const parsed = readReport(parent);
			if (!parsed.ok) return parsed;
			const report = parsed.value;
			const subject = evidenceFileTarget(parent);
			if (subject != null && subject.sha256 !== report.artifact.sha256) return invalidAnalysisViewSubject("Model full-file subject does not match its recorded artifact");
			return ok(checked(report) ?? buildChecked(report));
		};
		projectModelArtifactView = (parent, admitted) => {
			const view = ownedView(admitted, "summary", "model-artifact");
			if (view === undefined) return invalidAnalysisView("Model Evidence supports summary and model-artifact metadata/tensor/type pages");
			const parsed = read(parent);
			if (!parsed.ok) return parsed;
			const { report, summary, model } = parsed.value;
			const shared = {
				...artifactReportContext(parent, "inspect_model_artifact", report),
				unknowns: ["Tensor values, runtime execution and inference quality were not inspected.", ...report.artifact.sha256 === null ? ["Full-file content identity is unknown; header_sha256 commits only to declarations."] : []]
			};
			if (view.kind === "summary") return completeSummaryView(shared, view, {
				...summary,
				limitations: boundedViewMessages(summary.limitations, parent.evidenceId, "limitations")
			});
			const [rows, selectedNames] = view.collection === "tensors" ? [report.tensors, view.names] : view.collection === "metadata" ? [report.metadata, view.keys] : [report.totals.by_type, view.types];
			const indices = filterSet(view.indices);
			const fields = filterSet(view.fields);
			const projectRow = (row, index) => fields === undefined ? {
				...row,
				index
			} : {
				...pickFields(row, fields),
				index
			};
			const matchesRow = view.collection === "tensors" ? matchingViewFields([["type", view.types], ["storage_validation", view.storage_validation]]) : undefined;
			let candidateIndices = indices;
			if (selectedNames !== undefined) {
				const lookup = (cachedNameIndexes(report) ?? buildNameIndexes(report))[view.collection];
				candidateIndices = new Set();
				for (const name of selectedNames) {
					const index = lookup.get(name);
					if (index !== undefined && (indices === undefined || indices.has(index))) candidateIndices.add(index);
				}
			}
			const base = {
				kind: "model-artifact",
				view,
				...shared,
				source: report.artifact,
				model,
				source_coverage: report.coverage
			};
			const page = selectViewPageWithSingleRowFallback(rows, view, {
				matches: matchesRow,
				project: projectRow,
				candidateIndices
			}, base, `model artifact ${view.collection}`);
			return ok({
				...base,
				items: modelArtifactViewItemsSchema.parse(page.items),
				coverage: page.coverage
			});
		};
	})))();
}

// dist/domain/analysisView/summarySchemas/modelArtifactSummarySchemas.js
var modelArtifactSummaryViewResultSchema, modelArtifactPageViewResultSchema;
function init_modelArtifactSummarySchemas() {
	return (init_modelArtifactSummarySchemas = __esmMin((() => {
		init_modelArtifactQuery();
		init_analysisViewBase();
		init_modelArtifactView();
		modelArtifactSummaryViewResultSchema = producerSummarySchema("inspect_model_artifact", modelArtifactSummarySchema);
		modelArtifactPageViewResultSchema = z.strictObject({
			kind: z.literal("model-artifact"),
			view: modelArtifactViewRequestSchema,
			items: modelArtifactViewItemsSchema,
			...viewResultBaseFields,
			...modelArtifactViewContextSchema.shape,
			parent_operation: z.literal("inspect_model_artifact")
		});
	})))();
}

export { MODEL_PICKLE_BUDGETS, init_modelArtifact, init_modelArtifactQuery, init_modelArtifactSummarySchemas, init_modelArtifactView, inspectModelArtifactInputSchema, modelArtifactPageViewResultSchema, modelArtifactPartialSchema, modelArtifactSchema, modelArtifactSummaryViewResultSchema, modelArtifactViewRequestSchema, modelPickleBudgetLimit, projectModelArtifactView };