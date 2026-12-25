import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { z } from "zod";
import { init_analysisResourceLimits, init_jsonValue, jsonObjectSchema, timerDurationMsSchema } from "./cliOutput-BEhRRYpR.js";
import { init_result, ok } from "./cliBuiltinArguments-0yBMiUKC.js";
import { init_offsetDateTime, utcDateTimeSchema } from "./offsetDateTime-DUoHIwGE.js";
import { artifactSchema, boundedViewLimitations, completeSummaryView, init_analysisViewBase, init_analysisViewCoverage, init_viewParentIdentity, selectedReportView, summaryViewResultBase, viewPageVariants, viewParentIdentity, viewResultBaseFields } from "./analysisViewBase-BjftrRzU.js";
import { browserVersionSchema, init_browserObservationSchemas } from "./browserObservationSchemas-Cm0jo8KF.js";
import { init_analysisViewErrors, invalidAnalysisView } from "./analysisViewErrors-CSxe6oNc.js";
import { byteBoundedItemsPageOwner, filterSet, init_byteBoundedViewRows, init_selectViewRows, itemsPageOwner, selectByteBoundedViewRows, selectByteBoundedViewRowsWithSingleRowFallback } from "./byteBoundedViewRows-CmVxU_lo.js";
import { init_analysisViewShape, ownedView } from "./analysisViewShape-CFFKelmr.js";
import { createAnalysisViewResultReader, init_analysisViewParent } from "./analysisViewParent-Bxor3Mwo.js";
import { analysisTextPage, analysisTextPageItemSchema, init_analysisViewText } from "./analysisViewText-ChzCBdBL.js";
import { init_webRuntime, webRuntimeLocationSchema, webRuntimeScopeSchema, webRuntimeSourceMetadataSchema, webRuntimeSourceSchema, webRuntimeTargetSchema } from "./webRuntime-DSyhIP9F.js";

// dist/domain/webExecution.js
var observeWebExecutionInputSchema, rangeSchema, functionSchema$1, webExecutionObservationSchema, webExecutionSchema;
function init_webExecution() {
	return (init_webExecution = __esmMin((() => {
		init_analysisResourceLimits();
		init_offsetDateTime();
		init_jsonValue();
		init_webRuntime();
		init_browserObservationSchemas();
		observeWebExecutionInputSchema = webRuntimeScopeSchema.extend({ observation_ms: timerDurationMsSchema.default(1e4) });
		rangeSchema = z.object({
			start_offset: z.int().min(0),
			end_offset: z.int().min(0),
			count: z.int().min(0),
			source_bounds: z.enum(["verified", "unknown"])
		});
		functionSchema$1 = z.object({
			name: z.string(),
			is_block_coverage: z.boolean(),
			ranges: z.array(rangeSchema)
		});
		webExecutionObservationSchema = z.object({
			browser: browserVersionSchema,
			target: webRuntimeTargetSchema,
			window: z.object({
				armed_at: utcDateTimeSchema,
				ended_at: utcDateTimeSchema,
				requested_ms: z.int().min(1),
				end_reason: z.enum([
					"window_elapsed",
					"document_changed",
					"target_terminated",
					"session_detached"
				]),
				producer_started_seconds: z.number().min(0),
				producer_sampled_seconds: z.number().min(0).nullable()
			}),
			coverage: z.object({
				state: z.enum(["captured", "unavailable"]),
				reason: z.string().nullable(),
				offset_units: z.literal("utf16-code-units"),
				end_offset: z.literal("exclusive"),
				scripts: z.array(z.object({
					script_id: z.string().min(1),
					reported_url: z.string(),
					functions: z.array(functionSchema$1)
				})),
				excluded_scripts: z.int().min(0)
			}),
			requests: z.array(z.object({
				request_id: z.string().min(1),
				url: z.string(),
				method: z.string(),
				timestamp_seconds: z.number().min(0),
				initiator_type: z.string(),
				reported_initiator: jsonObjectSchema,
				callsites: z.array(webRuntimeLocationSchema),
				async_parent_ids: z.array(z.object({
					id: z.string(),
					debugger_id: z.string().nullable()
				})),
				causal_attribution: z.literal("unknown")
			})),
			excluded_requests: z.int().min(0),
			script_inventory: z.object({
				main_document_scripts: z.int().min(0),
				not_reported_script_ids: z.array(z.string().min(1)),
				coverage_absence: z.literal("unknown")
			}),
			sources: z.array(webRuntimeSourceSchema),
			instrumentation: z.object({
				resets_execution_counters: z.literal(true),
				disables_optimized_execution: z.literal(true),
				takes_one_resetting_sample: z.boolean(),
				executes_selected_code: z.literal(false),
				cleanup: z.enum(["confirmed", "unconfirmed"]),
				page_ownership: z.literal("external")
			}),
			limitations: z.array(z.string())
		});
		webExecutionSchema = webExecutionObservationSchema.extend({ instrumentation: webExecutionObservationSchema.shape.instrumentation.extend({ cleanup: z.literal("confirmed") }) });
	})))();
}

// dist/domain/analysisView/webExecutionView.js
var WEB_EXECUTION_OPERATION, shape, coverageScriptSchema, functionSchema, requestSchema, sourceSchema, pageShape, names, webExecutionFunctionRowSchema, webExecutionSourceRowSchema, webExecutionCollections, webExecutionViewRequestSchema, webExecutionSummarySchema, readReport, executed, selectFunctionRows, sourceRow, summarize, pageContextOf, sourceTextPage, projectWebExecutionView;
function init_webExecutionView() {
	return (init_webExecutionView = __esmMin((() => {
		init_byteBoundedViewRows();
		init_analysisViewBase();
		init_viewParentIdentity();
		init_webExecution();
		init_webRuntime();
		init_result();
		init_analysisViewErrors();
		init_analysisViewParent();
		init_analysisViewCoverage();
		init_analysisViewShape();
		init_analysisViewText();
		init_selectViewRows();
		WEB_EXECUTION_OPERATION = "observe_web_execution";
		shape = webExecutionObservationSchema.shape;
		coverageScriptSchema = shape.coverage.shape.scripts.element;
		functionSchema = coverageScriptSchema.shape.functions.element;
		requestSchema = shape.requests.element;
		sourceSchema = shape.sources.element;
		pageShape = {
			kind: z.literal("web-execution"),
			offset: z.int().nonnegative().default(0),
			limit: z.int().positive().max(512).default(64)
		};
		names = z.array(z.string().min(1)).max(64).optional();
		webExecutionFunctionRowSchema = functionSchema.extend({
			script_id: coverageScriptSchema.shape.script_id,
			reported_url: coverageScriptSchema.shape.reported_url,
			function_index: z.int().nonnegative()
		});
		webExecutionSourceRowSchema = sourceSchema.extend({ source: webRuntimeSourceMetadataSchema });
		webExecutionCollections = {
			functions: {
				view: z.strictObject({
					...pageShape,
					collection: z.literal("functions"),
					script_ids: names.describe("Exact session script IDs"),
					executed_only: z.boolean().default(false).describe("Only functions with at least one range count above zero")
				}),
				items: z.array(webExecutionFunctionRowSchema)
			},
			requests: {
				view: z.strictObject({
					...pageShape,
					collection: z.literal("requests"),
					methods: names.describe("Exact request methods, such as GET")
				}),
				items: z.array(requestSchema)
			},
			sources: {
				view: z.strictObject({
					...pageShape,
					collection: z.literal("sources"),
					script_ids: names.describe("Exact session script IDs")
				}),
				items: z.array(webExecutionSourceRowSchema)
			},
			"source-text": {
				view: z.strictObject({
					kind: z.literal("web-execution"),
					collection: z.literal("source-text"),
					script_id: sourceSchema.shape.script_id,
					offset: z.int().nonnegative().default(0).describe("UTF-16 code-unit offset into the captured source"),
					limit: z.int().positive().max(65536).default(16384)
				}),
				items: z.array(analysisTextPageItemSchema.extend({ script_id: sourceSchema.shape.script_id }))
			}
		};
		webExecutionViewRequestSchema = z.discriminatedUnion("collection", [
			webExecutionCollections.functions.view,
			webExecutionCollections.requests.view,
			webExecutionCollections.sources.view,
			webExecutionCollections["source-text"].view
		]);
		webExecutionSummarySchema = z.strictObject({
			browser: shape.browser,
			target: shape.target,
			window: shape.window,
			instrumentation: shape.instrumentation,
			script_inventory: shape.script_inventory.omit({ not_reported_script_ids: true }),
			excluded_requests: shape.excluded_requests,
			coverage: shape.coverage.omit({ scripts: true }),
			counts: z.strictObject({
				coverage_scripts: z.int().nonnegative(),
				functions: z.int().nonnegative(),
				executed_functions: z.int().nonnegative(),
				requests: z.int().nonnegative(),
				sources: z.int().nonnegative(),
				not_reported_scripts: z.int().nonnegative(),
				captured_source_utf16_units: z.int().nonnegative()
			})
		});
		readReport = createAnalysisViewResultReader(webExecutionObservationSchema);
		executed = (row) => row.ranges.some((range) => range.count > 0);
		selectFunctionRows = (report, view) => {
			const ids = filterSet(view.script_ids);
			const rows = [];
			let total = 0;
			for (const script of report.coverage.scripts) {
				if (ids !== undefined && !ids.has(script.script_id)) continue;
				for (let index = 0; index < script.functions.length; index += 1) {
					const fn = script.functions[index];
					if (view.executed_only && !executed(fn)) continue;
					if (total >= view.offset && rows.length < view.limit) rows.push({
						...fn,
						script_id: script.script_id,
						reported_url: script.reported_url,
						function_index: index
					});
					total++;
				}
			}
			return {
				rows,
				total
			};
		};
		sourceRow = (row) => {
			const { source, ...metadata } = row;
			return {
				...metadata,
				source: source.state === "captured" ? {
					state: "captured",
					sha256: source.sha256,
					utf8_bytes: source.utf8_bytes,
					utf16_units: source.utf16_units
				} : {
					state: source.state,
					reason: source.reason
				}
			};
		};
		summarize = (report) => {
			let functions = 0;
			let executedFunctions = 0;
			for (const script of report.coverage.scripts) {
				functions += script.functions.length;
				for (const fn of script.functions) if (executed(fn)) executedFunctions++;
			}
			const { scripts: _scripts, ...coverage } = report.coverage;
			const { not_reported_script_ids: notReported, ...scriptInventory } = report.script_inventory;
			return {
				browser: report.browser,
				target: report.target,
				window: report.window,
				instrumentation: report.instrumentation,
				script_inventory: scriptInventory,
				excluded_requests: report.excluded_requests,
				coverage,
				counts: {
					coverage_scripts: report.coverage.scripts.length,
					functions,
					executed_functions: executedFunctions,
					requests: report.requests.length,
					sources: report.sources.length,
					not_reported_scripts: notReported.length,
					captured_source_utf16_units: report.sources.reduce((total, row) => total + (row.source.state === "captured" ? row.source.utf16_units : 0), 0)
				}
			};
		};
		pageContextOf = (report) => {
			const { scripts: _coverageScripts, ...coverageContext } = report.coverage;
			return {
				coverage_context: coverageContext,
				script_inventory: {
					main_document_scripts: report.script_inventory.main_document_scripts,
					not_reported_scripts: report.script_inventory.not_reported_script_ids.length,
					coverage_absence: report.script_inventory.coverage_absence
				}
			};
		};
		sourceTextPage = (report, view) => {
			const captured = report.sources.find((row) => row.script_id === view.script_id)?.source;
			if (captured?.state !== "captured") return invalidAnalysisView(captured === undefined ? "No source with this script_id was observed; list sources first." : `Source text was not captured: ${captured.reason}`, "script_id");
			return analysisTextPage(captured.text, view.offset, view.limit, "Source");
		};
		projectWebExecutionView = (parent, request) => {
			const admitted = ownedView(request, "summary", "web-execution");
			if (admitted === undefined) return invalidAnalysisView("Select a web-execution or summary view.", "kind");
			const parsed = readReport(parent);
			if (!parsed.ok) return parsed;
			const report = parsed.value;
			const shared = {
				...viewParentIdentity(parent, WEB_EXECUTION_OPERATION),
				artifact: parent.artifact ?? null,
				target_url: report.target.initial_url,
				limitations: boundedViewLimitations(parent, report.limitations),
				unknowns: ["Execution outside the armed window, in workers, or caused by UI actions remains unknown."]
			};
			if (admitted.kind === "summary") return completeSummaryView(shared, admitted, summarize(report));
			const view = admitted;
			const pageContext = {
				...shared,
				...pageContextOf(report)
			};
			const selectMetadata = (rows, matches, project) => selectByteBoundedViewRowsWithSingleRowFallback(rows, view, {
				matches,
				project
			}, itemsPageOwner(parent.evidenceId, `web execution ${view.collection}`, {
				...pageContext,
				kind: view.kind,
				view
			}));
			switch (view.collection) {
				case "functions": {
					const { rows, total } = selectFunctionRows(report, view);
					const selected = selectByteBoundedViewRows(rows, {
						offset: 0,
						limit: view.limit
					}, {
						matches: undefined,
						project: (row) => row
					}, byteBoundedItemsPageOwner(parent.evidenceId, "web execution function", {
						...pageContext,
						kind: view.kind,
						view
					}));
					return selectedReportView(pageContext, view, {}, {
						rows: selected.ok ? selected.value.rows : rows.slice(0, 1),
						total
					});
				}
				case "requests": {
					const methods = filterSet(view.methods);
					const rows = selectMetadata(report.requests, methods === undefined ? undefined : (row) => methods.has(row.method), (row) => row);
					return selectedReportView(pageContext, view, {}, rows);
				}
				case "sources": {
					const ids = filterSet(view.script_ids);
					const rows = selectMetadata(report.sources, ids === undefined ? undefined : (row) => ids.has(row.script_id), sourceRow);
					return selectedReportView(pageContext, view, {}, rows);
				}
				case "source-text": {
					const text = sourceTextPage(report, view);
					if (!text.ok) return text;
					return ok({
						...pageContext,
						kind: "web-execution",
						view,
						items: [{
							...text.value.item,
							script_id: view.script_id
						}],
						coverage: text.value.coverage
					});
				}
			}
		};
	})))();
}

// dist/domain/analysisView/summarySchemas/webExecutionSummarySchemas.js
var webExecutionSummaryViewResultSchema, page, webExecutionPageViewResultSchema;
function init_webExecutionSummarySchemas() {
	return (init_webExecutionSummarySchemas = __esmMin((() => {
		init_webExecution();
		init_analysisViewBase();
		init_webExecutionView();
		webExecutionSummaryViewResultSchema = z.strictObject({
			...summaryViewResultBase,
			artifact: artifactSchema.nullable(),
			parent_operation: z.literal("observe_web_execution"),
			target_url: z.string(),
			summary: webExecutionSummarySchema
		});
		page = z.strictObject({
			...viewResultBaseFields,
			artifact: artifactSchema.nullable(),
			kind: z.literal("web-execution"),
			parent_operation: z.literal("observe_web_execution"),
			target_url: z.string(),
			view: webExecutionViewRequestSchema,
			coverage_context: webExecutionObservationSchema.shape.coverage.omit({ scripts: true }),
			script_inventory: z.strictObject({
				main_document_scripts: z.int().nonnegative(),
				not_reported_scripts: z.int().nonnegative(),
				coverage_absence: z.literal("unknown")
			})
		});
		webExecutionPageViewResultSchema = viewPageVariants(page.shape.kind, page.extend(webExecutionCollections.functions), page.extend(webExecutionCollections.requests), page.extend(webExecutionCollections.sources), page.extend(webExecutionCollections["source-text"]));
	})))();
}

export { init_webExecution, init_webExecutionSummarySchemas, init_webExecutionView, observeWebExecutionInputSchema, projectWebExecutionView, webExecutionObservationSchema, webExecutionPageViewResultSchema, webExecutionSchema, webExecutionSummaryViewResultSchema, webExecutionViewRequestSchema };