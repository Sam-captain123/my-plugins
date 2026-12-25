import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { init_result, ok } from "./cliBuiltinArguments-0yBMiUKC.js";
import { artifactSchema, boundedViewLimitations, completeSummaryView, init_analysisViewBase, init_analysisViewCoverage, init_viewParentIdentity, summaryViewResultBase, viewParentIdentity, viewResultBaseFields } from "./analysisViewBase-BjftrRzU.js";
import { init_browserObservationSchemas, webPageInspectionSchema } from "./browserObservationSchemas-Cm0jo8KF.js";
import { init_webContentArtifact, webTextArtifactMetadataSchema } from "./webContentArtifact-Cn-0LwL5.js";
import { init_browserObservation, recordedBrowserOriginSchema } from "./browserObservation-p9g0eDoR.js";
import { init_webBundleAnalysis, webBundleAnalysisSchema } from "./webBundleAnalysis-xZ45bIbx.js";
import { init_analysisViewErrors, invalidAnalysisView } from "./analysisViewErrors-CSxe6oNc.js";
import { init_byteBoundedViewRows, init_selectViewRows, matchingViewFields, selectViewPageWithSingleRowFallback } from "./byteBoundedViewRows-CmVxU_lo.js";
import { init_analysisViewShape, ownedView } from "./analysisViewShape-CFFKelmr.js";
import { createAnalysisViewResultReader, init_analysisViewParent } from "./analysisViewParent-Bxor3Mwo.js";
import { init_webBundleView, webBundleSummarySchema, webBundleViewItemsSchema, webBundleViewRequestSchema, webBundleViewSourceUnknownsSchema } from "./javascriptRoutesSummarySchema-CSp40qEu.js";
import { analysisTextPage, analysisTextPageItemSchema, init_analysisViewText } from "./analysisViewText-ChzCBdBL.js";
import { z } from "zod";

// dist/domain/analysisView/summarySchemas/webBundleSummarySchemas.js
var webBundleSummaryViewResultSchema, webBundlePageViewResultSchema;
function init_webBundleSummarySchemas() {
	return (init_webBundleSummarySchemas = __esmMin((() => {
		init_browserObservation();
		init_webBundleAnalysis();
		init_analysisViewBase();
		init_webBundleView();
		webBundleSummaryViewResultSchema = z.strictObject({
			...summaryViewResultBase,
			artifact: artifactSchema.nullable(),
			parent_operation: z.literal("analyze_web_bundle"),
			target_url: z.string(),
			target_origin: recordedBrowserOriginSchema.nullable(),
			source_unknowns: webBundleViewSourceUnknownsSchema,
			summary: webBundleSummarySchema
		});
		webBundlePageViewResultSchema = z.strictObject({
			...viewResultBaseFields,
			artifact: artifactSchema.nullable(),
			kind: z.literal("web-bundle"),
			parent_operation: z.literal("analyze_web_bundle"),
			target_url: z.string(),
			target_origin: recordedBrowserOriginSchema.nullable(),
			source_unknowns: webBundleViewSourceUnknownsSchema,
			view: webBundleViewRequestSchema,
			completeness: webBundleAnalysisSchema.shape.completeness,
			items: webBundleViewItemsSchema,
			summary: webBundleSummarySchema.nullable(),
			byte_limited: z.boolean()
		});
	})))();
}

// dist/domain/analysisView/webPageView.js
var WEB_PAGE_OPERATION, page, domNodeSchema, accessibilityNodeSchema, consoleEventSchema, networkRequestSchema, scriptSchema, resourceSchema, frameSchema, workerSchema, webPageScriptRowSchema, webPageSectionSchema, pageShape, names, webPageViewRequestSchema, webPageSummarySchema, webPageViewItemsSchema, readReport, summarize, identity, scriptRow, projectCollectionPage, projectWebPageView;
function init_webPageView() {
	return (init_webPageView = __esmMin((() => {
		init_analysisViewBase();
		init_viewParentIdentity();
		init_browserObservationSchemas();
		init_result();
		init_analysisViewErrors();
		init_analysisViewParent();
		init_analysisViewCoverage();
		init_analysisViewShape();
		init_selectViewRows();
		init_byteBoundedViewRows();
		init_analysisViewText();
		init_webContentArtifact();
		WEB_PAGE_OPERATION = "inspect_web_page";
		page = webPageInspectionSchema.shape;
		domNodeSchema = page.dom.shape.nodes.element;
		accessibilityNodeSchema = page.accessibility.shape.nodes.element;
		consoleEventSchema = page.console.shape.events.element;
		networkRequestSchema = page.network.shape.requests.element;
		scriptSchema = page.scripts.shape.items.element;
		resourceSchema = page.resources.element;
		frameSchema = page.frames.element;
		workerSchema = page.workers.element;
		webPageScriptRowSchema = scriptSchema.omit({ source: true }).extend({ source: z.discriminatedUnion("included", [z.strictObject({
			included: z.literal(false),
			reason: z.string()
		}), z.strictObject({
			included: z.literal(true),
			artifact: webTextArtifactMetadataSchema
		})]) });
		webPageSectionSchema = z.strictObject({
			dom: page.dom.omit({ nodes: true }).optional(),
			accessibility: page.accessibility.omit({ nodes: true }).optional(),
			console: page.console.omit({ events: true }).optional(),
			network: page.network.omit({
				requests: true,
				websocket_connections: true
			}).optional(),
			scripts: page.scripts.omit({ items: true }).optional()
		});
		pageShape = {
			kind: z.literal("web-page"),
			offset: z.int().nonnegative().default(0),
			limit: z.int().positive().max(512).default(64)
		};
		names = z.array(z.string().min(1)).max(64).optional();
		webPageViewRequestSchema = z.discriminatedUnion("collection", [
			z.strictObject({
				...pageShape,
				collection: z.literal("dom"),
				node_names: names.describe("Exact DOM node names as recorded, such as BUTTON or #text")
			}),
			z.strictObject({
				...pageShape,
				collection: z.literal("accessibility"),
				roles: names.describe("Exact accessibility roles, such as button or link")
			}),
			z.strictObject({
				...pageShape,
				collection: z.literal("console"),
				types: names.describe("Exact console event types, such as log or error")
			}),
			z.strictObject({
				...pageShape,
				collection: z.literal("network"),
				methods: names.describe("Exact request methods, such as GET")
			}),
			z.strictObject({
				...pageShape,
				collection: z.literal("scripts")
			}),
			z.strictObject({
				kind: z.literal("web-page"),
				collection: z.literal("script-source"),
				script_key: scriptSchema.shape.script_key,
				offset: z.int().nonnegative().default(0).describe("UTF-16 code-unit offset into the captured source"),
				limit: z.int().positive().max(65536).default(16384)
			}),
			z.strictObject({
				...pageShape,
				collection: z.literal("resources")
			}),
			z.strictObject({
				...pageShape,
				collection: z.literal("frames")
			}),
			z.strictObject({
				...pageShape,
				collection: z.literal("workers")
			})
		]);
		webPageSummarySchema = z.strictObject({
			browser: page.browser,
			target: page.target,
			capture_window: page.capture_window,
			completeness: page.completeness,
			dom: page.dom.omit({ nodes: true }),
			accessibility: page.accessibility.omit({ nodes: true }),
			network: page.network.omit({
				requests: true,
				websocket_connections: true
			}),
			console: page.console.omit({ events: true }),
			storage: page.storage.pick({
				origin: true,
				usage_bytes: true,
				quota_bytes: true
			}),
			counts: z.strictObject({
				dom_nodes: z.int().nonnegative(),
				accessibility_nodes: z.int().nonnegative(),
				console_events: z.int().nonnegative(),
				console_events_by_type: z.record(z.string(), z.int().nonnegative()),
				network_requests: z.int().nonnegative(),
				websocket_connections: z.int().nonnegative(),
				scripts: z.int().nonnegative(),
				resources: z.int().nonnegative(),
				frames: z.int().nonnegative(),
				workers: z.int().nonnegative(),
				metadata_responses: z.int().nonnegative(),
				agent_hints: z.int().nonnegative(),
				metadata_dom_urls: z.int().nonnegative(),
				storage_keys: z.int().nonnegative(),
				storage_fingerprints: z.int().nonnegative()
			})
		});
		webPageViewItemsSchema = z.union([
			z.array(domNodeSchema),
			z.array(accessibilityNodeSchema),
			z.array(consoleEventSchema),
			z.array(networkRequestSchema),
			z.array(webPageScriptRowSchema),
			z.array(resourceSchema),
			z.array(frameSchema),
			z.array(workerSchema),
			z.array(analysisTextPageItemSchema.extend({ script_key: z.string() }))
		]);
		readReport = createAnalysisViewResultReader(webPageInspectionSchema);
		summarize = (report) => {
			const byType = {};
			for (const event of report.console.events) byType[event.type] = (byType[event.type] ?? 0) + 1;
			const { nodes: domNodes, ...dom } = report.dom;
			const { nodes: accessibilityNodes, ...accessibility } = report.accessibility;
			const { requests, websocket_connections, ...network } = report.network;
			const { events, ...consoleContext } = report.console;
			return {
				browser: report.browser,
				target: report.target,
				capture_window: report.capture_window,
				completeness: report.completeness,
				dom,
				accessibility,
				network,
				console: consoleContext,
				storage: {
					origin: report.storage.origin,
					usage_bytes: report.storage.usage_bytes,
					quota_bytes: report.storage.quota_bytes
				},
				counts: {
					dom_nodes: domNodes.length,
					accessibility_nodes: accessibilityNodes.length,
					console_events: events.length,
					console_events_by_type: byType,
					network_requests: requests.length,
					websocket_connections: websocket_connections.length,
					scripts: report.scripts.items.length,
					resources: report.resources.length,
					frames: report.frames.length,
					workers: report.workers.length,
					metadata_responses: report.metadata.responses.length,
					agent_hints: report.metadata.agent_hints.length,
					metadata_dom_urls: report.metadata.dom_urls.length,
					storage_keys: report.storage.local_storage_keys.length + report.storage.session_storage_keys.length,
					storage_fingerprints: report.storage.content_fingerprints.length
				}
			};
		};
		identity = (row) => row;
		scriptRow = ({ source, ...metadata }) => {
			if (!source.included) return {
				...metadata,
				source
			};
			const { text: _text, ...artifact } = source.artifact;
			return {
				...metadata,
				source: {
					included: true,
					artifact
				}
			};
		};
		projectCollectionPage = (report, view, context) => {
			const page = (rows, section, matches, project) => {
				const envelope = {
					...context,
					kind: "web-page",
					view,
					section
				};
				return ok({
					...envelope,
					...selectViewPageWithSingleRowFallback(rows, view, {
						matches,
						project
					}, envelope, `web-page ${view.collection}`)
				});
			};
			switch (view.collection) {
				case "dom": {
					const { nodes, ...dom } = report.dom;
					return page(nodes, { dom }, matchingViewFields([["node_name", view.node_names]]), identity);
				}
				case "accessibility": {
					const { nodes, ...accessibility } = report.accessibility;
					return page(nodes, { accessibility }, matchingViewFields([["role", view.roles]]), identity);
				}
				case "console": {
					const { events, ...context } = report.console;
					return page(events, { console: context }, matchingViewFields([["type", view.types]]), identity);
				}
				case "network": {
					const { requests, websocket_connections: _sockets, ...network } = report.network;
					return page(requests, { network }, matchingViewFields([["method", view.methods]]), identity);
				}
				case "scripts": {
					const { items, ...scripts } = report.scripts;
					return page(items, { scripts }, undefined, scriptRow);
				}
				case "resources": return page(report.resources, {}, undefined, identity);
				case "frames": return page(report.frames, {}, undefined, identity);
				case "workers": return page(report.workers, {}, undefined, identity);
			}
		};
		projectWebPageView = (parent, admitted) => {
			const selected = ownedView(admitted, "summary", "web-page");
			if (selected === undefined) return invalidAnalysisView("Select a web-page or summary view.", "kind");
			const parsed = readReport(parent);
			if (!parsed.ok) return parsed;
			const report = parsed.value;
			const shared = {
				...viewParentIdentity(parent, WEB_PAGE_OPERATION),
				artifact: parent.artifact ?? null,
				target_url: report.target.url,
				limitations: boundedViewLimitations(parent),
				unknowns: ["Activity before the capture attached is not recorded; network and console coverage start at their coverage_started_at."]
			};
			if (selected.kind === "summary") return completeSummaryView(shared, selected, summarize(report));
			const context = {
				...shared,
				completeness: report.completeness
			};
			if (selected.collection === "script-source") {
				const script = report.scripts.items.find((row) => row.script_key === selected.script_key);
				const source = script?.source;
				if (source?.included !== true) return invalidAnalysisView(source === undefined ? "No script with this script_key was captured; list scripts first." : `Script source was not captured: ${source.reason}`, "script_key");
				const text = analysisTextPage(source.artifact.text, selected.offset, selected.limit, "Script source");
				if (!text.ok) return text;
				return ok({
					...context,
					kind: "web-page",
					view: selected,
					section: { scripts: { total: report.scripts.total } },
					items: [{
						...text.value.item,
						script_key: selected.script_key
					}],
					coverage: text.value.coverage
				});
			}
			return projectCollectionPage(report, selected, context);
		};
	})))();
}

// dist/domain/analysisView/summarySchemas/webPageSummarySchemas.js
var webPageSummaryViewResultSchema, webPagePageViewResultSchema;
function init_webPageSummarySchemas() {
	return (init_webPageSummarySchemas = __esmMin((() => {
		init_analysisViewBase();
		init_browserObservationSchemas();
		init_webPageView();
		webPageSummaryViewResultSchema = z.strictObject({
			...summaryViewResultBase,
			artifact: artifactSchema.nullable(),
			parent_operation: z.literal("inspect_web_page"),
			target_url: z.string(),
			summary: webPageSummarySchema
		});
		webPagePageViewResultSchema = z.strictObject({
			...viewResultBaseFields,
			artifact: artifactSchema.nullable(),
			kind: z.literal("web-page"),
			parent_operation: z.literal("inspect_web_page"),
			target_url: z.string(),
			view: webPageViewRequestSchema,
			completeness: webPageInspectionSchema.shape.completeness,
			section: webPageSectionSchema,
			items: webPageViewItemsSchema
		});
	})))();
}

export { init_webBundleSummarySchemas, init_webPageSummarySchemas, init_webPageView, projectWebPageView, webBundlePageViewResultSchema, webBundleSummaryViewResultSchema, webPagePageViewResultSchema, webPageSummaryViewResultSchema, webPageViewRequestSchema };