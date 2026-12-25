import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { z } from "zod";
import { absoluteLocalPathStringSchema, artifactReportSourceSchema, digestSchema, init_artifactReportSource, init_coverage, init_digests, init_localPath, init_parameterBudget, knownCoverageStatusSchema, parameterBudgetLimitFor, parameterBudgetSchema } from "./cliOutput-BEhRRYpR.js";
import { init_result, ok } from "./cliBuiltinArguments-0yBMiUKC.js";
import { artifactReportContext, completeSummaryView, init_analysisViewBase, init_analysisViewCoverage, nullableCollectionViewCoverageSchema, producerSummarySchema, unavailableViewCoverage, viewResultBaseFields } from "./analysisViewBase-BjftrRzU.js";
import { init_analysisViewErrors, invalidAnalysisView } from "./analysisViewErrors-CSxe6oNc.js";
import { PLACEHOLDER_COVERAGE, filterSet, init_byteBoundedViewRows, init_selectViewRows, matchingViewFields, pickSourceOrderedFields, selectViewPageWithSingleRowFallback } from "./byteBoundedViewRows-CmVxU_lo.js";
import { completeDelivery, init_analysisViewShape, ownedView, summaryDelivery } from "./analysisViewShape-CFFKelmr.js";
import { createAnalysisViewResultReader, init_analysisViewParent } from "./analysisViewParent-Bxor3Mwo.js";

// dist/domain/erlang/beam.js
var uint, range, MAX_INSPECT_ERLANG_BEAM_FILE_BYTES, MAX_INSPECT_ERLANG_BEAM_CHUNKS, MAX_INSPECT_ERLANG_BEAM_ATOMS, MAX_INSPECT_ERLANG_BEAM_TABLE_ROWS, ERLANG_BEAM_BUDGETS, erlangBeamBudgetLimit, inspectErlangBeamInputSchema, atomSchema, exportSchema, importSchema, lambdaSchema, chunkSchema, erlangBeamSchema;
function init_beam() {
	return (init_beam = __esmMin((() => {
		init_coverage();
		init_artifactReportSource();
		init_digests();
		init_localPath();
		init_parameterBudget();
		uint = z.number().int().min(0).max(0xffffffff);
		range = z.strictObject({
			offset: uint,
			bytes: uint
		});
		MAX_INSPECT_ERLANG_BEAM_FILE_BYTES = 536870912;
		MAX_INSPECT_ERLANG_BEAM_CHUNKS = 256;
		MAX_INSPECT_ERLANG_BEAM_ATOMS = 65536;
		MAX_INSPECT_ERLANG_BEAM_TABLE_ROWS = 1048576;
		ERLANG_BEAM_BUDGETS = {
			max_file_bytes: {
				minimum: 16,
				maximum: MAX_INSPECT_ERLANG_BEAM_FILE_BYTES,
				default_value: 67108864,
				unit: "bytes"
			},
			max_chunks: {
				minimum: 1,
				maximum: 256,
				default_value: 64,
				unit: "count"
			},
			max_atoms: {
				minimum: 1,
				maximum: MAX_INSPECT_ERLANG_BEAM_ATOMS,
				default_value: 4096,
				unit: "count"
			},
			/** Export, import and lambda rows combined; each is retained in the report. */
			max_table_rows: {
				minimum: 1,
				maximum: MAX_INSPECT_ERLANG_BEAM_TABLE_ROWS,
				default_value: 65536,
				unit: "count"
			}
		};
		erlangBeamBudgetLimit = parameterBudgetLimitFor(ERLANG_BEAM_BUDGETS);
		inspectErlangBeamInputSchema = z.strictObject({
			path: absoluteLocalPathStringSchema.describe("Absolute filesystem path to a BEAM file"),
			max_file_bytes: parameterBudgetSchema(ERLANG_BEAM_BUDGETS.max_file_bytes).describe("Maximum stable artifact bytes to read (default 64 MiB)"),
			max_chunks: parameterBudgetSchema(ERLANG_BEAM_BUDGETS.max_chunks).describe("Maximum IFF chunks to examine; exceeding the budget fails without partial success"),
			max_atoms: parameterBudgetSchema(ERLANG_BEAM_BUDGETS.max_atoms).describe("Maximum atom-table entries to decode; exceeding the budget fails without partial success"),
			max_table_rows: parameterBudgetSchema(ERLANG_BEAM_BUDGETS.max_table_rows).describe("Maximum export, import and lambda rows combined (default 65536); exceeding the budget fails without partial success")
		});
		atomSchema = z.strictObject({
			index: uint,
			name: z.string()
		});
		exportSchema = z.strictObject({
			function_index: uint,
			function: z.string().nullable(),
			arity: uint,
			label: uint
		});
		importSchema = z.strictObject({
			module_index: uint,
			module: z.string().nullable(),
			function_index: uint,
			function: z.string().nullable(),
			arity: uint
		});
		lambdaSchema = exportSchema.extend({
			index: uint,
			free_vars: uint,
			old_unique: uint
		});
		chunkSchema = z.strictObject({
			index: uint,
			name: z.string().length(4),
			location: range,
			payload: z.strictObject({
				location: range,
				bytes: uint,
				sha256: digestSchema
			})
		});
		erlangBeamSchema = z.strictObject({
			artifact: artifactReportSourceSchema(uint),
			form: z.strictObject({
				location: range,
				size: uint
			}),
			chunks: z.array(chunkSchema),
			atoms: z.array(atomSchema).nullable(),
			atom_encoding: z.enum(["latin1", "utf8"]).nullable(),
			exports: z.array(exportSchema).nullable(),
			imports: z.array(importSchema).nullable(),
			lambdas: z.array(lambdaSchema).nullable(),
			code: z.strictObject({
				instruction_set: uint,
				opcode_max: uint,
				labels: uint,
				functions: uint,
				extra_header_bytes: uint,
				instructions: range
			}).nullable(),
			module: z.string().nullable(),
			coverage: z.strictObject({
				status: knownCoverageStatusSchema,
				examined_chunks: uint,
				atoms: uint,
				trailing_bytes: uint.optional()
			}),
			limitations: z.array(z.string())
		});
	})))();
}

// dist/domain/analysisView/erlangBeamView.js
var atom, exported, imported, lambda, chunk, page, collectionRequest, erlangBeamViewRequestSchema, index, collectionPage, erlangBeamViewPageSchema, count, erlangBeamSummarySchema, erlangBeamCompleteDeliveryShape, erlangBeamSummaryDeliveryShape, readReport, projectErlangBeamView;
function init_erlangBeamView() {
	return (init_erlangBeamView = __esmMin((() => {
		init_analysisViewBase();
		init_beam();
		init_result();
		init_analysisViewShape();
		init_analysisViewErrors();
		init_analysisViewParent();
		init_analysisViewCoverage();
		init_selectViewRows();
		init_byteBoundedViewRows();
		atom = erlangBeamSchema.shape.atoms.unwrap().element;
		exported = erlangBeamSchema.shape.exports.unwrap().element;
		imported = erlangBeamSchema.shape.imports.unwrap().element;
		lambda = erlangBeamSchema.shape.lambdas.unwrap().element;
		chunk = erlangBeamSchema.shape.chunks.element;
		page = {
			kind: z.literal("beam"),
			names: z.array(z.string()).optional(),
			indices: z.array(z.int().nonnegative()).optional(),
			offset: z.int().nonnegative().default(0),
			limit: z.int().positive().default(64)
		};
		collectionRequest = (collection, fields) => z.strictObject({
			...page,
			collection: z.literal(collection),
			fields: z.array(fields).optional()
		});
		erlangBeamViewRequestSchema = z.discriminatedUnion("collection", [
			collectionRequest("atoms", atom.keyof()),
			collectionRequest("exports", exported.keyof()),
			z.strictObject({
				...page,
				collection: z.literal("imports"),
				modules: z.array(z.string()).optional(),
				fields: z.array(imported.keyof()).optional()
			}),
			collectionRequest("lambdas", lambda.keyof()),
			collectionRequest("chunks", chunk.keyof())
		]);
		index = { source_index: z.int().nonnegative() };
		collectionPage = (collection, item) => z.strictObject({
			collection: z.literal(collection),
			items: z.array(item)
		});
		erlangBeamViewPageSchema = z.discriminatedUnion("collection", [
			collectionPage("atoms", atom.partial().extend(index)),
			collectionPage("exports", exported.partial().extend(index)),
			collectionPage("imports", imported.partial().extend(index)),
			collectionPage("lambdas", lambda.partial().extend(index)),
			collectionPage("chunks", chunk.partial().extend(index))
		]);
		count = z.int().nonnegative();
		erlangBeamSummarySchema = erlangBeamSchema.omit({
			chunks: true,
			atoms: true,
			exports: true,
			imports: true,
			lambdas: true,
			limitations: true
		}).extend({
			counts: z.strictObject({
				chunks: count,
				atoms: count.nullable(),
				exports: count.nullable(),
				imports: count.nullable(),
				lambdas: count.nullable()
			}),
			limitation_count: count
		});
		erlangBeamCompleteDeliveryShape = completeDelivery();
		erlangBeamSummaryDeliveryShape = summaryDelivery(erlangBeamViewRequestSchema);
		readReport = createAnalysisViewResultReader(erlangBeamSchema);
		projectErlangBeamView = (parent, admitted) => {
			const view = ownedView(admitted, "summary", "beam");
			if (view === undefined) return invalidAnalysisView("BEAM Evidence supports summary and beam views.");
			const parsed = readReport(parent);
			if (!parsed.ok) return parsed;
			const { atoms, exports, imports, lambdas, chunks, limitations, ...identity } = parsed.value;
			const summary = {
				...identity,
				counts: {
					atoms: atoms?.length ?? null,
					exports: exports?.length ?? null,
					imports: imports?.length ?? null,
					lambdas: lambdas?.length ?? null,
					chunks: chunks.length
				},
				limitation_count: limitations.length
			};
			const shared = {
				...artifactReportContext(parent, "inspect_erlang_beam", parsed.value),
				unknowns: Object.entries(summary.counts).filter(([, count]) => count === null).map(([key]) => `No ${key} table was decoded; runtime absence is not established.`)
			};
			if (view.kind === "summary") return completeSummaryView(shared, view, summary, summary.counts.chunks);
			const page = {
				collection: view.collection,
				items: []
			};
			const envelope = {
				...shared,
				kind: "beam",
				view,
				beam: summary,
				page
			};
			const rows = parsed.value[view.collection];
			if (rows === null) return ok({
				...envelope,
				coverage: unavailableViewCoverage()
			});
			const indices = filterSet(view.indices);
			const fields = filterSet(view.fields);
			const project = (row, source_index) => Object.assign(pickSourceOrderedFields(row, fields), { source_index });
			const nameKey = view.collection === "atoms" || view.collection === "chunks" ? "name" : "function";
			const matches = matchingViewFields([[nameKey, view.names], ["module", view.collection === "imports" ? view.modules : undefined]]);
			const { items, coverage } = selectViewPageWithSingleRowFallback(rows, view, {
				matches,
				project,
				candidateIndices: indices
			}, envelope, `BEAM ${view.collection}`, { envelope: {
				...envelope,
				coverage: PLACEHOLDER_COVERAGE
			} });
			return ok({
				...envelope,
				page: {
					...page,
					items
				},
				coverage
			});
		};
	})))();
}

// dist/domain/analysisView/summarySchemas/erlangBeamSummarySchemas.js
var erlangBeamSummaryViewResultSchema, erlangBeamTableViewResultSchema;
function init_erlangBeamSummarySchemas() {
	return (init_erlangBeamSummarySchemas = __esmMin((() => {
		init_analysisViewBase();
		init_analysisViewCoverage();
		init_erlangBeamView();
		erlangBeamSummaryViewResultSchema = producerSummarySchema("inspect_erlang_beam", erlangBeamSummarySchema);
		erlangBeamTableViewResultSchema = z.strictObject({
			...viewResultBaseFields,
			coverage: nullableCollectionViewCoverageSchema,
			kind: z.literal("beam"),
			parent_operation: z.literal("inspect_erlang_beam"),
			view: erlangBeamViewRequestSchema,
			beam: erlangBeamSummarySchema,
			page: erlangBeamViewPageSchema
		});
	})))();
}

export { erlangBeamBudgetLimit, erlangBeamCompleteDeliveryShape, erlangBeamSchema, erlangBeamSummaryDeliveryShape, erlangBeamSummaryViewResultSchema, erlangBeamTableViewResultSchema, erlangBeamViewRequestSchema, init_beam, init_erlangBeamSummarySchemas, init_erlangBeamView, inspectErlangBeamInputSchema, projectErlangBeamView };