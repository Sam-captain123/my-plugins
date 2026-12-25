import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { z } from "zod";
import { digestSchema, init_digests, init_immutableJson, init_jsonValueByteLength, isImmutableJsonSnapshot, jsonValueByteLength } from "./cliOutput-BEhRRYpR.js";
import { err, init_result, ok } from "./cliBuiltinArguments-0yBMiUKC.js";
import { evidenceFileTarget, init_evidence } from "./evidence-DV6bNxTV.js";
import { boundedList, init_boundedList } from "./boundedList-DSoe_Ykn.js";
import { init_javascriptSourceCoordinates, javascriptSourceRangeSchema } from "./javascriptSourceCoordinates---mO3aa6.js";
import { artifactSchema, boundedViewLimitations, boundedViewMessages, byteBoundedItemsPage, completeWithinViewCoverage, init_analysisViewBase, init_analysisViewCoverage, init_viewParentIdentity, pageViewCoverage, viewParentIdentity, viewResultBaseFields } from "./analysisViewBase-BjftrRzU.js";
import { init_javascriptRouteFacts, init_javascriptRouteInventory, javaScriptInventoryRouteSchema, javaScriptRouteCaptureOmissionSchema, javaScriptRouteGapSchema, javaScriptRouteInventorySchema, javaScriptRouteInventorySourceSchema, javaScriptRouteMechanismSchema, javaScriptRouteOccurrenceSchema } from "./javascriptRouteInventory-C0KgSjd1.js";
import { init_browserObservation, recordedBrowserOriginSchema } from "./browserObservation-p9g0eDoR.js";
import { init_webBundleAnalysis, webBundleAnalysisSchema } from "./webBundleAnalysis-xZ45bIbx.js";
import { ANALYSIS_VIEW_PAGE_BYTES, analysisViewInputError, analysisViewPageTooLarge, init_analysisViewErrors, invalidAnalysisView, invalidAnalysisViewOperation } from "./analysisViewErrors-CSxe6oNc.js";
import { WIDEST_VIEW_PAGE_COVERAGE, init_analysisViewPageBudget, viewPageBytesWithDigest } from "./analysisViewPageBudget-B6So8M6N.js";
import { filterSet, init_byteBoundedViewRows, init_selectViewRows, pickFields, pickSourceOrderedFields, selectByteBoundedViewRowsWithSingleRowFallback } from "./byteBoundedViewRows-CmVxU_lo.js";
import { assertOwnedView, completeDelivery, init_analysisViewShape, ownedView, summaryDelivery } from "./analysisViewShape-CFFKelmr.js";
import { createAnalysisViewResultReader, init_analysisViewParent } from "./analysisViewParent-Bxor3Mwo.js";

// dist/domain/analysisView/webBundleView.js
var endpointSchema, inferenceSchema, sourceLocationSchema, basisSchema, pageShape, webBundleViewRequestSchema, webBundleSummarySchema, webBundleEndpointRowSchema, webBundleInferenceRowSchema, webBundleViewItemsSchema, readReport, VIEW_CALL_SITES, webBundleViewSourceUnknownsSchema, viewSourceUnknowns, projectWebBundleView;
function init_webBundleView() {
	return (init_webBundleView = __esmMin((() => {
		init_viewParentIdentity();
		init_boundedList();
		init_result();
		init_webBundleAnalysis();
		init_browserObservation();
		init_byteBoundedViewRows();
		init_selectViewRows();
		init_analysisViewShape();
		init_analysisViewCoverage();
		init_analysisViewErrors();
		init_analysisViewPageBudget();
		init_analysisViewParent();
		endpointSchema = webBundleAnalysisSchema.shape.observations.shape.endpoints.element;
		inferenceSchema = webBundleAnalysisSchema.shape.inferences.element;
		sourceLocationSchema = endpointSchema.shape.location;
		basisSchema = inferenceSchema.shape.basis.element;
		pageShape = {
			kind: z.literal("web-bundle"),
			offset: z.number().int().nonnegative().default(0),
			limit: z.number().int().positive().default(64)
		};
		webBundleViewRequestSchema = z.discriminatedUnion("collection", [
			z.strictObject({
				...pageShape,
				collection: z.literal("endpoints"),
				indices: z.array(z.number().int().nonnegative()).optional(),
				values: z.array(z.string()).optional(),
				script_keys: z.array(z.string()).optional(),
				mechanisms: z.array(z.string()).optional(),
				fields: z.array(endpointSchema.keyof()).optional()
			}),
			z.strictObject({
				...pageShape,
				collection: z.literal("inferences"),
				indices: z.array(z.number().int().nonnegative()).optional(),
				kinds: z.array(inferenceSchema.shape.kind).optional(),
				values: z.array(z.string()).optional(),
				script_keys: z.array(z.string()).optional(),
				fields: z.array(inferenceSchema.keyof()).optional()
			}),
			z.strictObject({
				kind: z.literal("web-bundle"),
				collection: z.literal("summary")
			})
		]);
		webBundleSummarySchema = z.strictObject({
			target_url: z.string(),
			target_origin: recordedBrowserOriginSchema.nullable(),
			scripts_observed: z.number().int().nonnegative(),
			scripts_analyzed: z.number().int().nonnegative(),
			counts: z.strictObject({
				endpoints: z.number().int().nonnegative(),
				inferences: z.number().int().nonnegative(),
				endpoint_candidates: z.number().int().nonnegative(),
				chunks: z.number().int().nonnegative(),
				routes: z.number().int().nonnegative()
			}),
			completeness: webBundleAnalysisSchema.shape.completeness,
			limitation_count: z.number().int().nonnegative()
		});
		webBundleEndpointRowSchema = z.strictObject({
			source_index: z.number().int().nonnegative(),
			value: endpointSchema.shape.value.optional(),
			mechanism: endpointSchema.shape.mechanism.optional(),
			location: sourceLocationSchema.optional(),
			occurrences: endpointSchema.shape.occurrences.optional(),
			script_keys: endpointSchema.shape.script_keys.optional()
		});
		webBundleInferenceRowSchema = z.strictObject({
			source_index: z.number().int().nonnegative(),
			kind: inferenceSchema.shape.kind.optional(),
			value: inferenceSchema.shape.value.optional(),
			confidence: inferenceSchema.shape.confidence.optional(),
			basis: z.array(basisSchema).optional()
		});
		webBundleViewItemsSchema = z.union([z.array(webBundleEndpointRowSchema), z.array(webBundleInferenceRowSchema)]);
		readReport = createAnalysisViewResultReader(webBundleAnalysisSchema);
		VIEW_CALL_SITES = 20;
		webBundleViewSourceUnknownsSchema = z.array(webBundleAnalysisSchema.shape.unknowns.element.extend({ call_sites_omitted: z.int().min(1).exactOptional() }));
		viewSourceUnknowns = (unknowns) => unknowns.map((unknown) => {
			const sites = unknown.call_sites;
			if (sites === undefined || sites.length <= VIEW_CALL_SITES) return unknown;
			const { items, omitted } = boundedList(sites, VIEW_CALL_SITES);
			return {
				...unknown,
				call_sites: [...items],
				call_sites_omitted: omitted
			};
		});
		projectWebBundleView = (parent, admitted) => {
			const selected = ownedView(admitted, "summary", "web-bundle");
			if (selected === undefined) return invalidAnalysisView("Select a web-bundle or summary view.", "kind");
			if (parent.operation !== "analyze_web_bundle") return invalidAnalysisViewOperation("Web-bundle views require analyze_web_bundle Evidence.");
			const parsed = readReport(parent);
			if (!parsed.ok) return parsed;
			const report = parsed.value;
			const shared = {
				...viewParentIdentity(parent, "analyze_web_bundle"),
				artifact: parent.artifact ?? null,
				target_url: report.capture.target_url,
				target_origin: report.capture.target_origin,
				source_unknowns: viewSourceUnknowns(report.unknowns),
				limitations: boundedViewLimitations(parent, report.limitations),
				unknowns: boundedViewMessages([
					"Static bundle findings are observations or bounded inferences; REA does not execute captured JavaScript.",
					"String-built routes and endpoints, encrypted configuration, and server-side behavior may remain unknown.",
					...report.unknowns.map((u) => `${u.dimension}: ${u.reason}`)
				], parent.evidenceId, "unknowns")
			};
			const tooLarge = (collection) => analysisViewPageTooLarge(parent.evidenceId, "The requested web-bundle page cannot fit the analysis-view byte budget; select fewer fields or a smaller selection. The complete parent is retained.", { collection });
			if (selected.kind === "summary" || selected.collection === "summary") {
				const finishSummary = (result) => viewPageBytesWithDigest(result) > 1048576 ? tooLarge("summary") : ok(result);
				const summary = {
					target_url: report.capture.target_url,
					target_origin: report.capture.target_origin,
					scripts_observed: report.capture.scripts_observed,
					scripts_analyzed: report.capture.scripts_analyzed,
					counts: {
						endpoints: report.observations.endpoints.length,
						inferences: report.inferences.length,
						endpoint_candidates: report.inferences.reduce((count, inference) => count + Number(inference.kind === "endpoint_candidate"), 0),
						chunks: report.observations.chunks.nodes.length,
						routes: report.observations.routes.length
					},
					completeness: report.completeness,
					limitation_count: new Set([...parent.limitations, ...report.limitations]).size
				};
				const coverage = completeWithinViewCoverage(1);
				if (selected.kind === "summary") return finishSummary({
					kind: "summary",
					view: selected,
					...shared,
					summary,
					coverage
				});
				return finishSummary({
					kind: "web-bundle",
					view: selected,
					...shared,
					completeness: report.completeness,
					items: [],
					summary,
					byte_limited: false,
					coverage
				});
			}
			const view = selected;
			const indices = filterSet(view.indices);
			const values = filterSet(view.values);
			const scriptKeys = filterSet(view.script_keys);
			const fields = filterSet(view.fields);
			const deliverRows = (rows, collectionFilter, matches) => {
				const filters = [
					values,
					scriptKeys,
					collectionFilter
				];
				const baseEnvelope = {
					...shared,
					kind: "web-bundle",
					view,
					completeness: report.completeness,
					items: [],
					summary: null,
					byte_limited: false,
					coverage: WIDEST_VIEW_PAGE_COVERAGE
				};
				const selectedRows = selectByteBoundedViewRowsWithSingleRowFallback(indices?.size === 0 || filters.some((filter) => filter?.size === 0) ? [] : rows, view, {
					matches: filters.every((filter) => filter === undefined) ? undefined : matches,
					project: (row, source_index) => ({
						source_index,
						...pickSourceOrderedFields(row, fields)
					}),
					candidateIndices: indices
				}, {
					parentEvidenceId: parent.evidenceId,
					envelope: baseEnvelope,
					facet: view.collection
				});
				return ok(byteBoundedItemsPage(baseEnvelope, {
					...selectedRows,
					rows: webBundleViewItemsSchema.parse(selectedRows.rows)
				}));
			};
			if (view.collection === "endpoints") {
				const mechanisms = filterSet(view.mechanisms);
				return deliverRows(report.observations.endpoints, mechanisms, (row) => (values === undefined || values.has(row.value)) && (scriptKeys === undefined || (row.script_keys !== undefined ? row.script_keys.some((key) => scriptKeys.has(key)) : scriptKeys.has(row.location.script_key))) && (mechanisms === undefined || mechanisms.has(row.mechanism)));
			}
			const kinds = filterSet(view.kinds);
			return deliverRows(report.inferences, kinds, (row) => (kinds === undefined || kinds.has(row.kind)) && (values === undefined || values.has(row.value)) && (scriptKeys === undefined || row.basis.some((basis) => scriptKeys.has(basis.script_key))));
		};
	})))();
}

// dist/domain/analysisView/javascriptRoutesView.js
var identity, paging, ids, javaScriptRoutesViewRequestSchema, javaScriptRoutesCompleteDeliveryShape, javaScriptRoutesSummaryDeliveryShape, webRoutesSummaryDeliveryShape, javaScriptRouteProvenanceSchema, javaScriptRoutesViewItemsSchema, javaScriptRoutesViewSummarySchema, table, checkedRoutes, inputError, read, candidates, matches, ranks, appIdentity, captureIdentity, projectJavaScriptRoutesView;
function init_javascriptRoutesView() {
	return (init_javascriptRoutesView = __esmMin((() => {
		init_javascriptSourceCoordinates();
		init_webBundleView();
		init_digests();
		init_immutableJson();
		init_result();
		init_jsonValueByteLength();
		init_javascriptRouteInventory();
		init_javascriptRouteFacts();
		init_viewParentIdentity();
		init_selectViewRows();
		init_analysisViewShape();
		init_analysisViewErrors();
		init_analysisViewPageBudget();
		init_analysisViewCoverage();
		init_evidence();
		identity = { kind: z.literal("javascript-routes") };
		paging = {
			offset: z.int().nonnegative().default(0),
			limit: z.int().positive().default(64)
		};
		ids = z.array(z.string()).exactOptional();
		javaScriptRoutesViewRequestSchema = z.discriminatedUnion("collection", [
			z.strictObject({
				...identity,
				collection: z.literal("summary")
			}),
			z.strictObject({
				...identity,
				collection: z.literal("routes"),
				where: z.strictObject({
					ids,
					paths: z.array(z.string()).exactOptional(),
					path_prefix: z.string().exactOptional().describe("Exact string prefix; no URL/path normalization."),
					classifications: z.array(javaScriptInventoryRouteSchema.shape.classification).exactOptional(),
					mechanisms: z.array(javaScriptRouteMechanismSchema).exactOptional(),
					min_confidence: javaScriptInventoryRouteSchema.shape.confidence.exactOptional()
				}).default({}),
				fields: z.array(javaScriptInventoryRouteSchema.keyof()).exactOptional(),
				...paging
			}),
			z.strictObject({
				...identity,
				collection: z.literal("occurrences"),
				where: z.strictObject({
					ids,
					route_ids: z.array(z.string()).exactOptional(),
					source_ids: z.array(z.string()).exactOptional(),
					mechanisms: z.array(javaScriptRouteMechanismSchema).exactOptional()
				}).default({}),
				fields: z.array(javaScriptRouteOccurrenceSchema.keyof()).exactOptional(),
				...paging
			}),
			z.strictObject({
				...identity,
				collection: z.literal("sources"),
				where: z.strictObject({
					ids,
					keys: z.array(z.string()).exactOptional(),
					statuses: z.array(javaScriptRouteInventorySourceSchema.shape.status).exactOptional()
				}).default({}),
				fields: z.array(javaScriptRouteInventorySourceSchema.keyof()).exactOptional(),
				...paging
			}),
			z.strictObject({
				...identity,
				collection: z.literal("unknowns"),
				where: z.strictObject({
					ids,
					source_ids: z.array(z.string()).exactOptional(),
					kinds: z.array(javaScriptRouteGapSchema.shape.kind).exactOptional()
				}).default({}),
				fields: z.array(javaScriptRouteGapSchema.keyof()).exactOptional(),
				...paging
			})
		]);
		javaScriptRoutesCompleteDeliveryShape = completeDelivery();
		javaScriptRoutesSummaryDeliveryShape = summaryDelivery(javaScriptRoutesViewRequestSchema);
		webRoutesSummaryDeliveryShape = summaryDelivery(z.union([javaScriptRoutesViewRequestSchema, webBundleViewRequestSchema]));
		javaScriptRouteProvenanceSchema = z.strictObject({
			source_id: javaScriptRouteInventorySourceSchema.shape.id,
			occurrence_id: javaScriptRouteOccurrenceSchema.shape.id.nullable(),
			source_range: javascriptSourceRangeSchema.nullable(),
			mechanism: javaScriptRouteMechanismSchema.nullable(),
			derivation: javaScriptRouteOccurrenceSchema.shape.derivation.nullable(),
			inferred_base_path: z.string().nullable()
		});
		javaScriptRoutesViewItemsSchema = z.union([
			z.array(javaScriptInventoryRouteSchema.partial().required({ id: true }).extend({ provenance: javaScriptRouteProvenanceSchema })),
			z.array(javaScriptRouteOccurrenceSchema.partial().required({
				id: true,
				route_id: true,
				source_id: true
			}).extend({ provenance: javaScriptRouteProvenanceSchema })),
			z.array(javaScriptRouteInventorySourceSchema.partial().required({
				id: true,
				key: true,
				sha256: true,
				status: true
			})),
			z.array(javaScriptRouteGapSchema.partial().required({
				id: true,
				source_id: true,
				kind: true
			}).extend({ provenance: javaScriptRouteProvenanceSchema.nullable() }))
		]);
		javaScriptRoutesViewSummarySchema = z.strictObject({
			reported_capture_omissions: z.array(z.strictObject({
				id: javaScriptRouteGapSchema.shape.id,
				reason: z.string(),
				...javaScriptRouteCaptureOmissionSchema.shape
			})),
			statistics: javaScriptRouteInventorySchema.shape.statistics,
			gaps: z.int().nonnegative(),
			source_status_counts: z.strictObject({
				complete: z.int().nonnegative(),
				partial: z.int().nonnegative(),
				unavailable: z.int().nonnegative(),
				unknown: z.int().nonnegative()
			}),
			patterns_by_classification: z.strictObject({
				page: z.int().nonnegative(),
				system: z.int().nonnegative(),
				unknown: z.int().nonnegative()
			})
		});
		table = (rows) => ({
			rows,
			byId: new Map(rows.map((row, index) => [row.id, {
				row,
				index
			}]))
		});
		checkedRoutes = new WeakMap();
		inputError = (message) => analysisViewInputError([{
			path: [
				"source",
				"normalized_result",
				"route_inventory"
			],
			reason: "invalid_value",
			message
		}]);
		read = (parent) => {
			const raw = parent.normalizedResult;
			if (raw === null || typeof raw !== "object" || Array.isArray(raw)) return err(inputError("Parent result is not an analysis record."));
			const reusable = parent.sealedResult === true && isImmutableJsonSnapshot(raw);
			const retained = reusable ? checkedRoutes.get(raw) : undefined;
			if (retained !== undefined) return ok(retained);
			const value = raw.route_inventory;
			if (value === undefined) return err(inputError("This parent has no measured route inventory; route absence remains unknown."));
			const parsed = javaScriptRouteInventorySchema.safeParse(value);
			if (!parsed.success) return err(inputError(`Parent route inventory failed validation (${parsed.error.issues.length} issues); the complete source remains in parent Evidence ${parent.evidenceId}.`));
			const inventory = parsed.data;
			const source_status_counts = {
				complete: 0,
				partial: 0,
				unavailable: 0,
				unknown: 0
			}, patterns_by_classification = {
				page: 0,
				system: 0,
				unknown: 0
			};
			for (const source of inventory.sources) source_status_counts[source.status]++;
			for (const route of inventory.routes) patterns_by_classification[route.classification]++;
			const checked = {
				inventory,
				routes: table(inventory.routes),
				occurrences: table(inventory.occurrences),
				sources: table(inventory.sources),
				gaps: table(inventory.unknowns),
				summary: {
					reported_capture_omissions: inventory.unknowns.flatMap((gap) => gap.capture_omission === undefined ? [] : [{
						id: gap.id,
						reason: gap.reason,
						...gap.capture_omission
					}]),
					statistics: inventory.statistics,
					gaps: inventory.unknowns.length,
					source_status_counts,
					patterns_by_classification
				}
			};
			if (reusable) checkedRoutes.set(raw, checked);
			return ok(checked);
		};
		candidates = (rows, selected) => {
			if (selected === undefined) return rows.rows;
			const entries = [];
			for (const id of new Set(selected)) {
				const entry = rows.byId.get(id);
				if (entry !== undefined) entries.push(entry);
			}
			entries.sort((a, b) => a.index - b.index);
			return entries.map((entry) => entry.row);
		};
		matches = (values, value) => values === undefined || value !== null && values.has(value);
		ranks = {
			low: 0,
			medium: 1,
			high: 2
		};
		appIdentity = z.object({
			input_path: z.string().min(1),
			root_artifact_sha256: digestSchema
		});
		captureIdentity = z.object({ capture: z.object({ target_url: z.string() }) });
		projectJavaScriptRoutesView = (parent, selected) => {
			if (selected.kind !== "javascript-routes") return err(inputError("Select a javascript-routes view."));
			assertOwnedView(selected, "javascript-routes");
			const operation = parent.operation;
			if (operation !== "analyze_javascript_application" && operation !== "analyze_web_bundle") return err(inputError("Route views require JavaScript application or captured web-bundle Evidence."));
			let artifact = parent.artifact ?? null, capture_url = null;
			if (operation === "analyze_javascript_application") {
				const identity = appIdentity.safeParse(parent.normalizedResult);
				if (!identity.success) return err(inputError("Parent application artifact identity is missing or malformed."));
				artifact = {
					path: identity.data.input_path,
					sha256: identity.data.root_artifact_sha256
				};
				const subject = evidenceFileTarget(parent);
				if (subject != null && subject.sha256 !== artifact.sha256) return err(inputError("Parent subject does not match its application artifact identity."));
			} else {
				const identity = captureIdentity.safeParse(parent.normalizedResult);
				if (!identity.success) return err(inputError("Parent captured-page identity is missing or malformed."));
				capture_url = identity.data.capture.target_url;
			}
			const parsed = read(parent);
			if (!parsed.ok) return parsed;
			const data = parsed.value, inventory = data.inventory, view = selected;
			const shared = {
				kind: "javascript-routes",
				view,
				...viewParentIdentity(parent, operation),
				artifact,
				capture_url,
				inventory_id: inventory.inventory_id,
				source_manifest_sha256: inventory.source_manifest_sha256,
				source_coverage: { ...inventory.coverage },
				inventory_capacity: inventory.capacity === null ? null : { ...inventory.capacity },
				limitations: boundedViewLimitations(parent, inventory.limitations),
				unknowns: ["The complete application route set, reachability and runtime permissions remain unknown.", ...inventory.coverage.candidate_enumeration === "partial" ? ["Some source/routing facts are incomplete; inspect sources and unknowns without reanalyzing."] : []]
			};
			const tooLarge = () => analysisViewPageTooLarge(parent.evidenceId, "The requested route page cannot fit the analysis-view byte budget; select fewer fields or a smaller selection. The complete parent is retained.", { collection: view.collection });
			if (view.collection === "summary") {
				const summary = {
					...shared,
					items: [],
					sources: [],
					summary: {
						...data.summary,
						statistics: { ...data.summary.statistics },
						source_status_counts: { ...data.summary.source_status_counts },
						patterns_by_classification: { ...data.summary.patterns_by_classification }
					},
					byte_limited: false,
					coverage: completeWithinViewCoverage(inventory.routes.length)
				};
				return viewPageBytesWithDigest(summary) > 1048576 ? tooLarge() : ok(summary);
			}
			const page = view;
			const proof = (occurrence) => ({
				source_id: occurrence.source_id,
				occurrence_id: occurrence.id,
				source_range: occurrence.source_range,
				mechanism: occurrence.mechanism,
				derivation: occurrence.derivation,
				inferred_base_path: occurrence.inferred_base_path
			});
			const deliver = (source, ids, predicate, project) => {
				const rows = candidates(source, ids), items = [], refs = new Map();
				let bytes = viewPageBytesWithDigest({
					...shared,
					items: [],
					sources: [],
					summary: null,
					byte_limited: false,
					coverage: WIDEST_VIEW_PAGE_COVERAGE
				}), byte_limited = false;
				if (bytes > 1048576) return tooLarge();
				let total = 0;
				for (const row of rows) {
					if (!predicate(row)) continue;
					const matchedIndex = total++;
					if (matchedIndex < page.offset || items.length >= page.limit || byte_limited) continue;
					const projected = project(row), additions = [];
					let addedBytes = jsonValueByteLength(projected.item, ANALYSIS_VIEW_PAGE_BYTES - bytes) + (items.length > 0 ? 1 : 0);
					for (const id of new Set(projected.sources)) {
						if (refs.has(id)) continue;
						const entry = data.sources.byId.get(id);
						if (entry !== undefined) {
							addedBytes += jsonValueByteLength(entry.row, Math.max(0, ANALYSIS_VIEW_PAGE_BYTES - bytes - addedBytes)) + (refs.size + additions.length > 0 ? 1 : 0);
							additions.push(entry.row);
						}
					}
					if (bytes + addedBytes > 1048576) {
						if (items.length === 0) return tooLarge();
						byte_limited = true;
						continue;
					}
					bytes += addedBytes;
					items.push(projected.item);
					for (const sourceRow of additions) refs.set(sourceRow.id, sourceRow);
				}
				const result = {
					...shared,
					items: javaScriptRoutesViewItemsSchema.parse(items),
					sources: [...refs.values()],
					summary: null,
					byte_limited,
					coverage: pageViewCoverage(page.offset, items.length, total)
				};
				return viewPageBytesWithDigest({
					...result,
					items
				}) > 1048576 ? tooLarge() : ok(result);
			};
			if (page.collection === "routes") {
				const where = page.where, filters = {
					paths: filterSet(where.paths),
					classifications: filterSet(where.classifications),
					mechanisms: filterSet(where.mechanisms)
				}, fields = page.fields ?? [
					"path",
					"classification",
					"classification_basis",
					"confidence",
					"mechanisms",
					"occurrence_count",
					"source_count"
				];
				return deliver(data.routes, where.ids, (row) => matches(filters.paths, row.path) && (where.path_prefix === undefined || row.path.startsWith(where.path_prefix)) && matches(filters.classifications, row.classification) && (where.mechanisms === undefined || row.mechanisms.some((mechanism) => filters.mechanisms.has(mechanism))) && (where.min_confidence === undefined || ranks[row.confidence] >= ranks[where.min_confidence]), (row) => {
					const occurrence = data.occurrences.byId.get(row.primary_occurrence_id).row;
					return {
						item: {
							...pickFields(row, fields),
							id: row.id,
							provenance: proof(occurrence)
						},
						sources: [occurrence.source_id]
					};
				});
			}
			if (page.collection === "occurrences") {
				const where = page.where, filters = {
					route_ids: filterSet(where.route_ids),
					source_ids: filterSet(where.source_ids),
					mechanisms: filterSet(where.mechanisms)
				}, fields = page.fields ?? [
					"mechanism",
					"confidence",
					"derivation",
					"origin",
					"source_range",
					"unprefixed_path",
					"inferred_base_path"
				];
				return deliver(data.occurrences, where.ids, (row) => matches(filters.route_ids, row.route_id) && matches(filters.source_ids, row.source_id) && matches(filters.mechanisms, row.mechanism), (row) => ({
					item: {
						...pickFields(row, fields),
						id: row.id,
						route_id: row.route_id,
						source_id: row.source_id,
						provenance: proof(row)
					},
					sources: [row.source_id]
				}));
			}
			if (page.collection === "sources") {
				const where = page.where, filters = {
					keys: filterSet(where.keys),
					statuses: filterSet(where.statuses)
				}, fields = page.fields ?? [
					"path",
					"url",
					"container_sha256",
					"reason",
					"base_path",
					"reported_route_capacity"
				];
				return deliver(data.sources, where.ids, (row) => matches(filters.keys, row.key) && matches(filters.statuses, row.status), (row) => ({
					item: {
						...pickFields(row, fields),
						id: row.id,
						key: row.key,
						sha256: row.sha256,
						status: row.status
					},
					sources: []
				}));
			}
			const where = page.where, filters = {
				source_ids: filterSet(where.source_ids),
				kinds: filterSet(where.kinds)
			}, fields = page.fields ?? ["source_range", "reason"];
			return deliver(data.gaps, where.ids, (row) => matches(filters.source_ids, row.source_id) && matches(filters.kinds, row.kind), (row) => ({
				item: {
					...pickFields(row, fields),
					id: row.id,
					source_id: row.source_id,
					kind: row.kind,
					provenance: row.source_id === null ? null : {
						source_id: row.source_id,
						occurrence_id: null,
						source_range: row.source_range,
						mechanism: null,
						derivation: null,
						inferred_base_path: null
					}
				},
				sources: row.source_id === null ? [] : [row.source_id]
			}));
		};
	})))();
}

// dist/domain/analysisView/summarySchemas/javascriptRoutesSummarySchema.js
var javaScriptRoutesViewResultSchema;
function init_javascriptRoutesSummarySchema() {
	return (init_javascriptRoutesSummarySchema = __esmMin((() => {
		init_digests();
		init_javascriptRouteInventory();
		init_analysisViewBase();
		init_javascriptRoutesView();
		javaScriptRoutesViewResultSchema = z.strictObject({
			...viewResultBaseFields,
			artifact: artifactSchema.nullable(),
			kind: z.literal("javascript-routes"),
			parent_operation: z.enum(["analyze_javascript_application", "analyze_web_bundle"]),
			view: javaScriptRoutesViewRequestSchema,
			inventory_id: javaScriptRouteInventorySchema.shape.inventory_id,
			source_manifest_sha256: digestSchema,
			source_coverage: javaScriptRouteInventorySchema.shape.coverage,
			inventory_capacity: javaScriptRouteInventorySchema.shape.capacity,
			capture_url: z.string().nullable(),
			items: javaScriptRoutesViewItemsSchema,
			sources: z.array(javaScriptRouteInventorySourceSchema),
			summary: javaScriptRoutesViewSummarySchema.nullable(),
			byte_limited: z.boolean()
		});
	})))();
}

export { init_javascriptRoutesSummarySchema, init_javascriptRoutesView, init_webBundleView, javaScriptRoutesCompleteDeliveryShape, javaScriptRoutesSummaryDeliveryShape, javaScriptRoutesViewRequestSchema, javaScriptRoutesViewResultSchema, projectJavaScriptRoutesView, projectWebBundleView, webBundleSummarySchema, webBundleViewItemsSchema, webBundleViewRequestSchema, webBundleViewSourceUnknownsSchema, webRoutesSummaryDeliveryShape };