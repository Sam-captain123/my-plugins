import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { coverageStatusSchema, digestSchema, init_coverage, init_digests, prefixedDigestSchema } from "./cliOutput-BEhRRYpR.js";
import { init_result, ok } from "./cliBuiltinArguments-0yBMiUKC.js";
import { evidenceSchema, init_evidence, providerSchema } from "./evidence-DV6bNxTV.js";
import { boundedViewLimitations, boundedViewMessages, completeSummaryView, init_analysisViewBase, init_analysisViewCoverage, init_viewParentIdentity, selectedReportView, viewParentIdentity } from "./analysisViewBase-BjftrRzU.js";
import { init_analysisViewErrors, invalidAnalysisView } from "./analysisViewErrors-CSxe6oNc.js";
import { createRowByteBudget, init_analysisViewPageBudget } from "./analysisViewPageBudget-B6So8M6N.js";
import { filterSet, init_byteBoundedViewRows, init_selectViewRows, itemsPageOwner, matchingViewFields, pickFields, selectByteBoundedViewRowsWithSingleRowFallback, selectViewPageWithSingleRowFallback } from "./byteBoundedViewRows-CmVxU_lo.js";
import { init_analysisViewShape, ownedView } from "./analysisViewShape-CFFKelmr.js";
import { createAnalysisViewResultReader, createReportProjector, init_analysisViewParent } from "./analysisViewParent-Bxor3Mwo.js";
import { JAVASCRIPT_APPLICATION_NODE_KINDS, applicationCoverageSchema, applicationEdgeSchema, applicationGraphEvidenceSchema, applicationNodeIdentitySchema, applicationNodeSchema, init_javascriptApplicationEvidenceSchemas, init_javascriptApplicationGraph, init_javascriptApplicationGraphSchemas, javascriptApplicationGraphSchema } from "./javascriptApplicationGraph-BcYIO4Um.js";
import { init_textSchemas, nonEmptyTextSchema } from "./textSchemas-Dyu_qHer.js";
import { init_javascriptArtifactFiles, javaScriptFileOccurrenceSchema } from "./javascriptArtifactFiles-CC6-Q9wE.js";
import { analysisViewPageFields, init_analysisViewPageFields } from "./analysisViewPageFields-BRsJC2t8.js";
import { historicalSourceGraphSchema, init_referenceSourceGraph } from "./referenceSourceGraph-D7kJrVdv.js";
import { ROUTE_RULES, init_webNetworkRouteTemplates } from "./webNetworkRouteTemplates-UhzhxYVz.js";
import { z } from "zod";

// dist/domain/javascript/sourceToBundleComparisonSchemas.js
var evidenceIdSchema$1, nodeIdSchema$1, SOURCE_TO_BUNDLE_SIGNAL_WEIGHTS, sourceToBundleSignalKindSchema, compareSourceToBundleInputSchema, sourceToBundleSignalSchema, sourceToBundleCandidateSchema, sourceToBundleItemSchema, sourceToBundleComparisonResultSchema;
function init_sourceToBundleComparisonSchemas() {
	return (init_sourceToBundleComparisonSchemas = __esmMin((() => {
		init_coverage();
		init_javascriptArtifactFiles();
		init_evidence();
		init_javascriptApplicationGraphSchemas();
		init_referenceSourceGraph();
		init_digests();
		init_textSchemas();
		evidenceIdSchema$1 = prefixedDigestSchema("ev");
		nodeIdSchema$1 = prefixedDigestSchema("jag_node");
		SOURCE_TO_BUNDLE_SIGNAL_WEIGHTS = [
			["exact-source-digest", 100],
			["source-map-original-path", 70],
			["current-path-exact", 60],
			["current-path-suffix", 40],
			["unicode-equivalent-path", 20],
			["basename-match", 20],
			["language-extension", 5]
		];
		sourceToBundleSignalKindSchema = z.enum([
			"exact-source-digest",
			"source-map-original-path",
			"current-path-exact",
			"current-path-suffix",
			"unicode-equivalent-path",
			"basename-match",
			"language-extension"
		]);
		compareSourceToBundleInputSchema = z.strictObject({
			reference: historicalSourceGraphSchema,
			application: evidenceSchema
		});
		sourceToBundleSignalSchema = z.strictObject({
			kind: sourceToBundleSignalKindSchema,
			weight: z.int().min(1).max(100),
			source_value: nonEmptyTextSchema,
			current_values: z.array(nonEmptyTextSchema).min(1)
		});
		sourceToBundleCandidateSchema = z.strictObject({
			current_file_occurrence: javaScriptFileOccurrenceSchema.exactOptional(),
			representation_node_ids: z.array(nodeIdSchema$1).min(1).exactOptional(),
			current_node_id: nodeIdSchema$1,
			current_node_kind: z.enum(JAVASCRIPT_APPLICATION_NODE_KINDS),
			score: z.int().min(1),
			confidence: z.enum([
				"exact",
				"high",
				"medium",
				"low"
			]),
			signals: z.array(sourceToBundleSignalSchema).min(1)
		});
		sourceToBundleItemSchema = z.strictObject({
			mapping_id: prefixedDigestSchema("stbc_item"),
			source_path: nonEmptyTextSchema,
			source_sha256: digestSchema.nullable(),
			source_language: nonEmptyTextSchema.nullable(),
			status: z.enum([
				"unchanged",
				"modified",
				"removed",
				"split",
				"merged",
				"duplicated",
				"unknown"
			]),
			confidence: z.enum([
				"exact",
				"high",
				"medium",
				"unknown"
			]),
			current_node_ids: z.array(nodeIdSchema$1),
			candidates: z.array(sourceToBundleCandidateSchema),
			limitations: z.array(nonEmptyTextSchema)
		});
		sourceToBundleComparisonResultSchema = z.strictObject({
			comparison_id: prefixedDigestSchema("stbc"),
			reference: z.strictObject({
				root_sha256: digestSchema,
				inventory_state: coverageStatusSchema
			}),
			application: z.strictObject({
				evidence_id: evidenceIdSchema$1,
				graph_id: prefixedDigestSchema("jag"),
				root_artifact_sha256: digestSchema
			}),
			scoring: z.strictObject({
				algorithm: z.literal("rea-source-to-bundle-signals"),
				minimum_candidate_score: z.literal(20),
				weights: z.array(z.strictObject({
					signal: sourceToBundleSignalKindSchema,
					weight: z.int().min(1).max(100)
				}))
			}),
			summary: z.strictObject({
				unchanged: z.int().min(0),
				modified: z.int().min(0),
				removed: z.int().min(0),
				split: z.int().min(0),
				merged: z.int().min(0),
				duplicated: z.int().min(0),
				unknown: z.int().min(0)
			}),
			items: z.array(sourceToBundleItemSchema),
			unmapped_current_node_ids: z.array(nodeIdSchema$1),
			coverage: z.strictObject({
				status: z.enum([
					"complete-within-inputs",
					"partial",
					"unknown"
				]).describe("complete-within-inputs only when the source inventory and graph coverage are both complete; unknown when either could not tell."),
				reference_inventory_state: coverageStatusSchema,
				application_graph_status: z.enum([...coverageStatusSchema.options, "unavailable"]),
				retained_source_files: z.int().min(0),
				retained_application_nodes: z.int().min(0),
				candidate_evaluations: z.int().min(0)
			}),
			evidence_links: z.array(evidenceIdSchema$1).length(1),
			limitations: z.array(nonEmptyTextSchema)
		});
	})))();
}

// dist/domain/analysisView/sourceToBundleView.js
var mapping, candidate, identity, mappingRow, candidateRow, page$2, sourceToBundleViewRequestSchema, sourceToBundleViewItemsSchema, sourceToBundleViewContextSchema, projectSourceToBundleView;
function init_sourceToBundleView() {
	return (init_sourceToBundleView = __esmMin((() => {
		init_analysisViewBase();
		init_viewParentIdentity();
		init_sourceToBundleComparisonSchemas();
		init_analysisViewParent();
		init_analysisViewCoverage();
		init_selectViewRows();
		init_byteBoundedViewRows();
		init_analysisViewPageBudget();
		mapping = sourceToBundleComparisonResultSchema.shape.items.element;
		candidate = mapping.shape.candidates.element;
		identity = mapping.pick({
			mapping_id: true,
			source_path: true
		}).extend({ source_index: z.number().int().nonnegative() });
		mappingRow = mapping.omit({
			candidates: true,
			current_node_ids: true
		}).extend({
			source_index: identity.shape.source_index,
			candidate_count: z.number().int().nonnegative(),
			mapped_node_count: z.number().int().nonnegative()
		});
		candidateRow = candidate.extend({
			...identity.shape,
			candidate_index: z.number().int().nonnegative(),
			mapped: z.boolean()
		});
		page$2 = {
			kind: z.literal("source-to-bundle"),
			source_paths: z.array(z.string()).optional(),
			mapping_ids: z.array(mapping.shape.mapping_id).optional(),
			statuses: z.array(mapping.shape.status).optional(),
			offset: z.number().int().nonnegative().default(0),
			limit: z.number().int().positive().default(64)
		};
		sourceToBundleViewRequestSchema = z.discriminatedUnion("collection", [z.strictObject({
			...page$2,
			collection: z.literal("mappings"),
			fields: z.array(mappingRow.keyof()).optional()
		}), z.strictObject({
			...page$2,
			collection: z.literal("candidates"),
			fields: z.array(candidateRow.keyof()).optional()
		})]);
		sourceToBundleViewItemsSchema = z.union([z.array(mappingRow.partial().required({
			mapping_id: true,
			source_path: true,
			source_index: true
		})), z.array(candidateRow.partial().required({
			mapping_id: true,
			source_path: true,
			source_index: true,
			candidate_index: true,
			current_node_id: true,
			mapped: true
		}))]);
		sourceToBundleViewContextSchema = sourceToBundleComparisonResultSchema.pick({
			comparison_id: true,
			reference: true,
			application: true,
			scoring: true,
			summary: true,
			evidence_links: true
		}).extend({
			source_coverage: sourceToBundleComparisonResultSchema.shape.coverage,
			unmapped_current_node_count: z.number().int().nonnegative()
		});
		projectSourceToBundleView = createReportProjector(sourceToBundleComparisonResultSchema, ["summary", "source-to-bundle"], "Source-to-bundle comparisons support summary and source-to-bundle pages", (parent, view, report) => {
			const { items: _items, unmapped_current_node_ids, coverage: source_coverage, limitations: _limitations, ...facts } = report;
			const context = {
				...facts,
				source_coverage,
				unmapped_current_node_count: unmapped_current_node_ids.length
			};
			const shared = {
				...viewParentIdentity(parent, "compare_source_to_bundle"),
				artifact: null,
				limitations: boundedViewLimitations(parent, report.limitations),
				unknowns: ["Candidate correspondence is not behavioral equivalence. Exhausting a selected page does not establish absence outside the examined inputs."]
			};
			if (view.kind === "summary") return completeSummaryView(shared, view, context);
			const matches = matchingViewFields([
				["source_path", view.source_paths],
				["mapping_id", view.mapping_ids],
				["status", view.statuses]
			]);
			const deliver = (page) => selectedReportView(shared, view, context, page);
			const owner = itemsPageOwner(shared.parent_evidence_id, `source-to-bundle ${view.collection}`, {
				...shared,
				kind: view.kind,
				view,
				...context
			});
			if (view.collection === "mappings") {
				const fields = view.fields ?? [
					"status",
					"confidence",
					"source_sha256",
					"source_language",
					"candidate_count",
					"mapped_node_count"
				];
				const page = selectByteBoundedViewRowsWithSingleRowFallback(report.items, view, {
					matches,
					project: (row, source_index) => ({
						...pickFields({
							...row,
							source_index,
							candidate_count: row.candidates.length,
							mapped_node_count: row.current_node_ids.length
						}, fields),
						mapping_id: row.mapping_id,
						source_path: row.source_path,
						source_index
					})
				}, owner);
				return deliver(page);
			}
			const budget = createRowByteBudget(owner.envelope, "retain");
			const fields = view.fields ?? [
				"current_node_kind",
				"score",
				"confidence"
			];
			const rows = [];
			let total = 0;
			for (const [source_index, row] of report.items.entries()) {
				if (matches !== undefined && !matches(row)) continue;
				const start = Math.max(0, view.offset - total);
				const end = Math.min(row.candidates.length, start + view.limit - rows.length);
				total += row.candidates.length;
				if (start >= end || !budget.canAdmitMore()) continue;
				const mapped = new Set(row.current_node_ids);
				for (let candidate_index = start; candidate_index < end && budget.canAdmitMore(); candidate_index++) {
					const candidate = row.candidates[candidate_index];
					const item = {
						...pickFields(candidate, fields),
						mapping_id: row.mapping_id,
						source_path: row.source_path,
						source_index,
						candidate_index,
						current_node_id: candidate.current_node_id,
						mapped: mapped.has(candidate.current_node_id)
					};
					if (!budget.admit(item)) break;
					rows.push(item);
				}
			}
			return deliver({
				rows,
				total
			});
		});
	})))();
}

// dist/domain/javascript/javascriptFeatureTraceSchemas.js
var evidenceIdSchema, nodeIdSchema, edgeIdSchema, featureSeedMatchMode, apiSeedSchema, apiPathSeedSchema, applicationFeatureSeedSchema, validateApplicationTraceIdentities, applicationTraceIdentitiesSchema, traceApplicationFeatureInputSchema, seedMatchSchema, tracePathSchema, nativeHandoffSchema, applicationFeatureTraceResultSchema;
function init_javascriptFeatureTraceSchemas() {
	return (init_javascriptFeatureTraceSchemas = __esmMin((() => {
		init_coverage();
		init_evidence();
		init_javascriptApplicationGraph();
		init_digests();
		init_textSchemas();
		evidenceIdSchema = prefixedDigestSchema("ev");
		nodeIdSchema = prefixedDigestSchema("jag_node");
		edgeIdSchema = prefixedDigestSchema("jag_edge");
		featureSeedMatchMode = (seed) => seed.match ?? (seed.kind === "string" ? "contains" : "exact");
		apiSeedSchema = z.union([z.strictObject({
			kind: z.literal("api"),
			value: nonEmptyTextSchema,
			match: z.enum(["exact", "contains"]).nullable().default(null),
			case_sensitive: z.boolean().default(false)
		}), z.strictObject({
			kind: z.literal("api"),
			value: z.literal(""),
			match: z.literal("exact"),
			case_sensitive: z.boolean().default(false)
		})]);
		apiPathSeedSchema = z.union([z.strictObject({
			kind: z.literal("api"),
			value: nonEmptyTextSchema,
			match: z.enum(["exact", "contains"]).nullable().default(null),
			case_sensitive: z.boolean().default(false),
			entry_path: z.array(z.string()).min(1)
		}), z.strictObject({
			kind: z.literal("api"),
			value: z.literal(""),
			match: z.literal("exact"),
			case_sensitive: z.boolean().default(false),
			entry_path: z.array(z.string()).min(1)
		})]);
		applicationFeatureSeedSchema = z.union([
			z.strictObject({
				kind: z.enum([
					"node-id",
					"route",
					"string",
					"channel",
					"module",
					"native-export"
				]),
				value: nonEmptyTextSchema,
				match: z.enum(["exact", "contains"]).nullable().default(null),
				case_sensitive: z.boolean().default(false)
			}),
			z.strictObject({
				kind: z.enum([
					"route",
					"string",
					"channel",
					"module",
					"native-export"
				]),
				value: z.literal(""),
				match: z.literal("exact"),
				case_sensitive: z.boolean().default(false)
			}),
			apiSeedSchema,
			apiPathSeedSchema
		]);
		validateApplicationTraceIdentities = (input, context) => {
			const ids = input.native_observations.map(({ evidence_id: id }) => id);
			if (new Set(ids).size !== ids.length) context.addIssue({
				code: "custom",
				path: ["native_observations"],
				message: "Native observations must be unique"
			});
		};
		applicationTraceIdentitiesSchema = z.object({ native_observations: z.array(z.object({ evidence_id: evidenceIdSchema })) }).superRefine(validateApplicationTraceIdentities);
		traceApplicationFeatureInputSchema = z.strictObject({
			application: evidenceSchema,
			native_observations: z.array(evidenceSchema).default([]),
			seed: applicationFeatureSeedSchema.describe("Typed literal starting point. kind is one of node-id, route, string, channel, module, native-export, or api; value is the literal text. match defaults to contains for string seeds and exact otherwise; an empty value requires match exact. api seeds may add entry_path. Example: {\"kind\":\"module\",\"value\":\"search.js\",\"match\":\"exact\"}."),
			semantic_page: z.strictObject({
				offset: z.int().nonnegative().default(0),
				limit: z.int().positive().default(64)
			}).optional().describe("Page retained semantic label matches when a string seed has no application match. Defaults to offset 0 and limit 64."),
			direction: z.enum([
				"outgoing",
				"incoming",
				"both"
			]).default("both")
		}).superRefine(validateApplicationTraceIdentities);
		seedMatchSchema = z.strictObject({
			node_id: nodeIdSchema,
			kind: z.string().min(1),
			basis: z.enum([
				"node-id",
				"label",
				"identity",
				"property"
			]),
			field: z.string().min(1)
		});
		tracePathSchema = z.strictObject({
			path_id: prefixedDigestSchema("jatp"),
			start_node_id: nodeIdSchema,
			end_node_id: nodeIdSchema,
			end_kind: z.string().min(1),
			node_ids: z.array(nodeIdSchema).min(1),
			edge_ids: z.array(edgeIdSchema),
			authorities: z.array(z.string().min(1)),
			contains_inference: z.boolean()
		});
		nativeHandoffSchema = z.strictObject({
			native_node_id: nodeIdSchema,
			artifact_sha256: digestSchema,
			artifact_path: z.string().min(1).nullable(),
			export_node_ids: z.array(nodeIdSchema),
			requested_exports: z.array(z.string()),
			status: z.enum(["evidence-linked", "requires-provider-analysis"]),
			providers: z.array(providerSchema),
			evidence_ids: z.array(evidenceIdSchema),
			recommended_tools: z.array(z.enum([
				"open_binary",
				"binary_overview",
				"search_procedures",
				"analyze_function",
				"xrefs"
			]))
		});
		applicationFeatureTraceResultSchema = z.strictObject({
			trace_id: prefixedDigestSchema("jatr"),
			source_evidence_id: evidenceIdSchema,
			source_graph_id: prefixedDigestSchema("jag"),
			seed: applicationFeatureSeedSchema,
			direction: z.enum([
				"outgoing",
				"incoming",
				"both"
			]),
			seed_matches: z.array(seedMatchSchema),
			semantic_discovery: z.strictObject({
				source_graph_id: prefixedDigestSchema("jsrg"),
				source_coverage: z.enum([...coverageStatusSchema.options, "unavailable"]),
				total: z.int().nonnegative(),
				offset: z.int().nonnegative(),
				limit: z.int().positive(),
				next_offset: z.int().nonnegative().nullable(),
				matches: z.array(z.strictObject({
					node_id: prefixedDigestSchema("jsrg_node"),
					kind: z.string().min(1),
					trace_seed: z.strictObject({
						kind: z.literal("semantic-node"),
						node_id: prefixedDigestSchema("jsrg_node")
					})
				}))
			}).optional().describe("On an unmatched string seed, retained semantic labels and direct string call arguments use the requested match mode and case sensitivity. Use a trace_seed with trace_javascript_semantics; source coverage limits absence claims."),
			graph: javascriptApplicationGraphSchema.nullable(),
			paths: z.array(tracePathSchema),
			native_handoffs: z.array(nativeHandoffSchema),
			summary: z.strictObject({
				matched_seeds: z.int().min(0),
				traced_nodes: z.int().min(0),
				traced_edges: z.int().min(0),
				terminal_paths: z.int().min(0),
				native_handoffs: z.int().min(0),
				observed_facts: z.int().min(0),
				inferred_facts: z.int().min(0),
				unknown_facts: z.int().min(0),
				unavailable_facts: z.int().min(0)
			}),
			coverage: z.strictObject({
				status: z.enum([
					"complete-within-source",
					"partial",
					"no-match"
				]),
				source_graph_status: z.enum([...coverageStatusSchema.options, "unavailable"]),
				total_seed_matches: z.int().min(0)
			}),
			evidence_links: z.array(evidenceIdSchema).min(1),
			limitations: z.array(nonEmptyTextSchema)
		});
	})))();
}

// dist/domain/analysisView/javascriptModuleReferences.js
var moduleKindSchema, javascriptModuleReferencesRequestSchema, javascriptFactBasisSchema, javascriptFactBasis, javascriptModuleReferenceSchema;
function init_javascriptModuleReferences() {
	return (init_javascriptModuleReferences = __esmMin((() => {
		init_digests();
		init_javascriptApplicationEvidenceSchemas();
		moduleKindSchema = z.enum([
			"javascript-asset",
			"javascript-module",
			"source-module"
		]);
		javascriptModuleReferencesRequestSchema = z.strictObject({
			kind: z.literal("javascript"),
			collection: z.literal("modules"),
			projection: z.literal("references"),
			where: z.strictObject({
				path: z.string().nullable().optional(),
				kind: moduleKindSchema.optional(),
				imports_node_id: prefixedDigestSchema("jag_node").describe("Return modules with a retained direct imports edge to this node ID.").optional()
			}).default({}),
			offset: z.int().nonnegative().default(0),
			limit: z.int().positive().default(64)
		});
		javascriptFactBasisSchema = z.strictObject({
			authority: applicationGraphEvidenceSchema.shape.authority,
			state: applicationGraphEvidenceSchema.shape.state,
			confidence: applicationGraphEvidenceSchema.shape.confidence
		});
		javascriptFactBasis = (evidence) => {
			const support = new Map();
			for (const { authority, state, confidence } of evidence) support.set(`${authority}:${state}:${confidence}`, {
				authority,
				state,
				confidence
			});
			return [...support.values()];
		};
		javascriptModuleReferenceSchema = z.strictObject({
			node_id: prefixedDigestSchema("jag_node"),
			kind: moduleKindSchema,
			path: z.string().nullable(),
			identity: applicationNodeIdentitySchema,
			retained_source_range_count: z.int().nonnegative(),
			basis: z.array(javascriptFactBasisSchema).min(1)
		});
	})))();
}

// dist/domain/analysisView/featureTraceView.js
var OPERATION, trace, nodeIdsFilter, page$1, pathsRequestSchema, nodesRequestSchema, edgesRequestSchema, seedMatchesRequestSchema, handoffsRequestSchema, featureTraceViewRequestSchema, featureTraceNodeRowSchema, featureTraceViewCollections, featureTraceViewContextSchema, featureTraceSummarySchema, checkedTrace, traceContext, traceUnknowns, nodeRow, tracePage, projectFeatureTraceView;
function init_featureTraceView() {
	return (init_featureTraceView = __esmMin((() => {
		init_viewParentIdentity();
		init_analysisViewPageFields();
		init_digests();
		init_javascriptApplicationEvidenceSchemas();
		init_javascriptApplicationGraphSchemas();
		init_javascriptFeatureTraceSchemas();
		init_result();
		init_analysisViewBase();
		init_analysisViewCoverage();
		init_byteBoundedViewRows();
		init_analysisViewErrors();
		init_analysisViewParent();
		init_analysisViewShape();
		init_javascriptModuleReferences();
		init_selectViewRows();
		OPERATION = "trace_application_feature";
		trace = applicationFeatureTraceResultSchema.shape;
		nodeIdsFilter = z.array(prefixedDigestSchema("jag_node")).optional().describe("Exact trace node identities. Omitted selects all; [] selects none.");
		page$1 = analysisViewPageFields("feature-trace");
		pathsRequestSchema = z.strictObject({
			...page$1,
			collection: z.literal("paths"),
			where: z.strictObject({
				node_ids: nodeIdsFilter.describe("Select terminal paths that visit any of these exact node identities. Omitted selects all; [] selects none."),
				end_kinds: z.array(applicationNodeSchema.shape.kind).optional()
			}).default({})
		});
		nodesRequestSchema = z.strictObject({
			...page$1,
			collection: z.literal("nodes"),
			where: z.strictObject({
				node_ids: nodeIdsFilter,
				kinds: z.array(applicationNodeSchema.shape.kind).optional()
			}).default({}),
			include_observations: z.boolean().default(false).describe("Opt into each selected node's complete retained observations, including properties and provenance.")
		});
		edgesRequestSchema = z.strictObject({
			...page$1,
			collection: z.literal("edges"),
			where: z.strictObject({
				node_ids: nodeIdsFilter.describe("Select edges whose source or target is one of these exact node identities. Omitted selects all; [] selects none."),
				relations: z.array(applicationEdgeSchema.shape.relation).optional()
			}).default({})
		});
		seedMatchesRequestSchema = z.strictObject({
			...page$1,
			collection: z.literal("seed_matches")
		});
		handoffsRequestSchema = z.strictObject({
			...page$1,
			collection: z.literal("native_handoffs")
		});
		featureTraceViewRequestSchema = z.discriminatedUnion("collection", [
			pathsRequestSchema,
			nodesRequestSchema,
			edgesRequestSchema,
			seedMatchesRequestSchema,
			handoffsRequestSchema
		]);
		featureTraceNodeRowSchema = applicationNodeSchema.pick({
			node_id: true,
			kind: true,
			identity: true
		}).extend({
			seed: z.boolean().describe("Whether this node matched the trace seed (a trace root)."),
			observation_count: z.int().positive(),
			basis: z.array(javascriptFactBasisSchema).min(1),
			observations: applicationNodeSchema.shape.observations.exactOptional()
		});
		featureTraceViewCollections = {
			paths: {
				request: pathsRequestSchema,
				rows: z.array(trace.paths.element)
			},
			nodes: {
				request: nodesRequestSchema,
				rows: z.array(featureTraceNodeRowSchema)
			},
			edges: {
				request: edgesRequestSchema,
				rows: z.array(applicationEdgeSchema)
			},
			seed_matches: {
				request: seedMatchesRequestSchema,
				rows: z.array(trace.seed_matches.element)
			},
			native_handoffs: {
				request: handoffsRequestSchema,
				rows: z.array(trace.native_handoffs.element)
			}
		};
		featureTraceViewContextSchema = z.strictObject({
			trace_id: trace.trace_id,
			source_evidence_id: trace.source_evidence_id,
			source_graph_id: trace.source_graph_id,
			seed: trace.seed,
			direction: trace.direction,
			summary: trace.summary,
			trace_coverage: trace.coverage,
			graph_coverage: applicationCoverageSchema.nullable().describe("The traced subgraph's coverage, or null when no seed matched."),
			evidence_links: trace.evidence_links
		});
		featureTraceSummarySchema = featureTraceViewContextSchema.extend({
			semantic_discovery: trace.semantic_discovery,
			limitation_count: z.int().nonnegative()
		});
		checkedTrace = createAnalysisViewResultReader(applicationFeatureTraceResultSchema);
		traceContext = (result) => ({
			trace_id: result.trace_id,
			source_evidence_id: result.source_evidence_id,
			source_graph_id: result.source_graph_id,
			seed: result.seed,
			direction: result.direction,
			summary: result.summary,
			trace_coverage: result.coverage,
			graph_coverage: result.graph?.coverage ?? null,
			evidence_links: result.evidence_links
		});
		traceUnknowns = (result) => [...result.coverage.status === "partial" ? [`trace_coverage.status is partial because the source application graph is ${result.coverage.source_graph_status}; unmatched seeds and frontiers remain unknown.`] : [], "Trace connectivity does not prove runtime execution or reachability. Exhausting a page establishes nothing outside this trace."];
		nodeRow = (node, seeds, includeObservations) => ({
			node_id: node.node_id,
			kind: node.kind,
			identity: node.identity,
			seed: seeds.has(node.node_id),
			observation_count: node.observations.length,
			basis: javascriptFactBasis(node.observations.map(({ evidence }) => evidence)),
			...includeObservations ? { observations: node.observations } : {}
		});
		tracePage = (result, view, shared) => {
			const pageOf = (selection, rows, matches, project) => {
				const base = {
					...shared,
					kind: selection.kind,
					view: selection
				};
				const page = selectViewPageWithSingleRowFallback(rows, selection, {
					matches,
					project
				}, base, `feature trace ${selection.collection}`);
				return ok({
					...base,
					...page
				});
			};
			if (view.collection === "seed_matches") return pageOf(view, result.seed_matches, undefined, (row) => row);
			if (view.collection === "native_handoffs") return pageOf(view, result.native_handoffs, undefined, (row) => row);
			if (view.collection === "paths") {
				const nodes = filterSet(view.where.node_ids);
				const ends = filterSet(view.where.end_kinds);
				return pageOf(view, result.paths, (path) => (ends === undefined || ends.has(path.end_kind)) && (nodes === undefined || path.node_ids.some((id) => nodes.has(id))), (path) => path);
			}
			const graph = result.graph;
			if (view.collection === "edges") {
				const nodes = filterSet(view.where.node_ids);
				const relations = filterSet(view.where.relations);
				return pageOf(view, graph?.edges ?? [], (edge) => (relations === undefined || relations.has(edge.relation)) && (nodes === undefined || nodes.has(edge.source_node_id) || nodes.has(edge.target_node_id)), (edge) => edge);
			}
			const ids = filterSet(view.where.node_ids);
			const kinds = filterSet(view.where.kinds);
			const seeds = new Set(result.seed_matches.map(({ node_id: id }) => id));
			return pageOf(view, graph?.nodes ?? [], (node) => (ids === undefined || ids.has(node.node_id)) && (kinds === undefined || kinds.has(node.kind)), (node) => nodeRow(node, seeds, view.include_observations));
		};
		projectFeatureTraceView = (parent, admitted) => {
			const view = ownedView(admitted, "summary", "feature-trace");
			if (view === undefined) return invalidAnalysisView("Application feature traces support summary and feature-trace pages of paths, nodes, edges, seed_matches or native_handoffs.");
			const parsed = checkedTrace(parent);
			if (!parsed.ok) return parsed;
			const result = parsed.value;
			const limitations = [...result.limitations, ...result.graph?.limitations ?? []];
			const shared = {
				...viewParentIdentity(parent, OPERATION),
				artifact: parent.artifact ?? null,
				limitations: boundedViewLimitations(parent, limitations),
				unknowns: boundedViewMessages([], parent.evidenceId, "unknowns", traceUnknowns(result))
			};
			const context = traceContext(result);
			if (view.kind === "summary") return completeSummaryView(shared, view, {
				...context,
				...result.semantic_discovery === undefined ? {} : { semantic_discovery: result.semantic_discovery },
				limitation_count: new Set([...parent.limitations, ...limitations]).size
			});
			return tracePage(result, view, {
				...shared,
				...context
			});
		};
	})))();
}

// dist/domain/javascript/staticObservedEndpointSchemas.js
var comparedStaticEndpointSchema, comparedObservedGroupSchema, endpointMatchSchema, staticObservedEndpointComparisonSchema;
function init_staticObservedEndpointSchemas() {
	return (init_staticObservedEndpointSchemas = __esmMin((() => {
		init_coverage();
		init_digests();
		init_webNetworkRouteTemplates();
		comparedStaticEndpointSchema = z.strictObject({
			endpoint_id: prefixedDigestSchema("static_endpoint"),
			node_id: prefixedDigestSchema("jag_node"),
			observation_id: prefixedDigestSchema("jag_observation"),
			method: z.string().nullable(),
			method_basis: z.enum([
				"api-definition",
				"callee-spelling",
				"unknown"
			]),
			origin: z.string().nullable(),
			origin_basis: z.enum([
				"literal-url",
				"caller-origin",
				"unknown"
			]),
			path: z.string().nullable(),
			status: z.enum([
				"matched",
				"not-observed-in-capture",
				"unknown"
			]),
			reason: z.enum([
				"candidate-endpoint",
				"unconfirmed-static-observation",
				"partial-target",
				"non-http-target",
				"unresolved-target",
				"unparseable-target",
				"normalization-required",
				"origin-required",
				"ambiguous-method",
				"capture-incomplete",
				"origin-not-exercised",
				"no-observed-match"
			]).nullable()
		});
		comparedObservedGroupSchema = z.strictObject({
			group_id: prefixedDigestSchema("observed_endpoint"),
			method: z.string(),
			origin: z.string(),
			path_template: z.string(),
			templated_segments: z.array(z.strictObject({
				segment_index: z.int().nonnegative(),
				rule: z.enum(ROUTE_RULES)
			})),
			record_ordinals: z.array(z.int().nonnegative()),
			status: z.enum([
				"matched",
				"unknown",
				"observed-without-static-match"
			]),
			reason: z.literal("ambiguous-static-method").nullable()
		});
		endpointMatchSchema = z.strictObject({
			match_id: prefixedDigestSchema("endpoint_match"),
			endpoint_id: comparedStaticEndpointSchema.shape.endpoint_id,
			group_id: comparedObservedGroupSchema.shape.group_id,
			basis: z.enum(["exact", "template-compatible"]),
			supporting_record_ordinal: z.int().nonnegative()
		});
		staticObservedEndpointComparisonSchema = z.strictObject({
			comparison_id: prefixedDigestSchema("endpoint_comparison"),
			application: z.strictObject({
				evidence_id: prefixedDigestSchema("ev"),
				graph_id: prefixedDigestSchema("jag")
			}),
			capture: z.strictObject({
				evidence_id: prefixedDigestSchema("ev"),
				artifact: z.strictObject({
					path: z.string(),
					sha256: digestSchema.nullable()
				})
			}),
			declared_origin: z.string().nullable(),
			summary: z.strictObject({
				static_network_endpoint_observations: z.int().nonnegative(),
				matched: z.int().nonnegative(),
				not_observed_in_capture: z.int().nonnegative(),
				unknown: z.int().nonnegative(),
				observed_groups: z.int().nonnegative(),
				observed_without_static_match: z.int().nonnegative(),
				observed_unknown: z.int().nonnegative(),
				matches: z.int().nonnegative()
			}),
			source_coverage: z.strictObject({
				application: z.strictObject({
					status: z.enum([...coverageStatusSchema.options, "unavailable"]),
					truncated: z.boolean(),
					omitted_count: z.int().nonnegative().nullable(),
					limit_count: z.int().nonnegative(),
					limitation_count: z.int().nonnegative()
				}),
				capture_limitation_count: z.int().nonnegative(),
				observed_records_examined: z.int().nonnegative(),
				observed_records_total: z.int().nonnegative(),
				observed_records_excluded: z.int().nonnegative()
			}),
			static_endpoints: z.array(comparedStaticEndpointSchema),
			observed_groups: z.array(comparedObservedGroupSchema),
			matches: z.array(endpointMatchSchema),
			evidence_links: z.array(prefixedDigestSchema("ev")),
			limitations: z.array(z.string())
		});
	})))();
}

// dist/domain/analysisView/endpointComparisonView.js
var page, endpointComparisonViewRequestSchema, endpointComparisonViewItemsSchema, endpointComparisonViewContextSchema, selectComparisonRows, projectEndpointComparisonView;
function init_endpointComparisonView() {
	return (init_endpointComparisonView = __esmMin((() => {
		init_byteBoundedViewRows();
		init_analysisViewBase();
		init_viewParentIdentity();
		init_analysisViewPageFields();
		init_staticObservedEndpointSchemas();
		init_analysisViewParent();
		init_analysisViewCoverage();
		init_selectViewRows();
		init_result();
		page = analysisViewPageFields("endpoint-comparison");
		endpointComparisonViewRequestSchema = z.discriminatedUnion("collection", [
			z.strictObject({
				...page,
				collection: z.literal("static-endpoints"),
				endpoint_ids: z.array(comparedStaticEndpointSchema.shape.endpoint_id).optional(),
				statuses: z.array(comparedStaticEndpointSchema.shape.status).optional(),
				fields: z.array(comparedStaticEndpointSchema.keyof()).optional()
			}),
			z.strictObject({
				...page,
				collection: z.literal("observed-groups"),
				group_ids: z.array(comparedObservedGroupSchema.shape.group_id).optional(),
				statuses: z.array(comparedObservedGroupSchema.shape.status).optional(),
				fields: z.array(comparedObservedGroupSchema.keyof()).optional()
			}),
			z.strictObject({
				...page,
				collection: z.literal("matches"),
				endpoint_ids: z.array(endpointMatchSchema.shape.endpoint_id).optional(),
				group_ids: z.array(endpointMatchSchema.shape.group_id).optional(),
				fields: z.array(endpointMatchSchema.keyof()).optional()
			})
		]);
		endpointComparisonViewItemsSchema = z.union([
			z.array(comparedStaticEndpointSchema.partial().required({
				endpoint_id: true,
				node_id: true,
				observation_id: true
			})),
			z.array(comparedObservedGroupSchema.partial().required({ group_id: true })),
			z.array(endpointMatchSchema.partial().required({
				match_id: true,
				endpoint_id: true,
				group_id: true
			}))
		]);
		endpointComparisonViewContextSchema = staticObservedEndpointComparisonSchema.omit({
			static_endpoints: true,
			observed_groups: true,
			matches: true,
			limitations: true
		});
		selectComparisonRows = (report, view, context) => {
			const { static_endpoints, observed_groups, matches } = report;
			const filter = matchingViewFields([
				["endpoint_id", "endpoint_ids" in view ? view.endpoint_ids : undefined],
				["group_id", "group_ids" in view ? view.group_ids : undefined],
				["status", "statuses" in view ? view.statuses : undefined]
			]);
			const page = (rows, project) => selectViewPageWithSingleRowFallback(rows, view, {
				matches: filter,
				project
			}, context, `endpoint comparison ${view.collection}`);
			if (view.collection === "static-endpoints") {
				const fields = view.fields ?? [
					"method",
					"method_basis",
					"origin",
					"origin_basis",
					"path",
					"status",
					"reason"
				];
				return page(static_endpoints, (row) => ({
					...pickFields(row, fields),
					endpoint_id: row.endpoint_id,
					node_id: row.node_id,
					observation_id: row.observation_id
				}));
			}
			if (view.collection === "observed-groups") {
				const fields = view.fields ?? [
					"method",
					"origin",
					"path_template",
					"status",
					"reason"
				];
				return page(observed_groups, (row) => ({
					...pickFields(row, fields),
					group_id: row.group_id
				}));
			}
			const fields = view.fields ?? ["basis", "supporting_record_ordinal"];
			return page(matches, (row) => ({
				...pickFields(row, fields),
				match_id: row.match_id,
				endpoint_id: row.endpoint_id,
				group_id: row.group_id
			}));
		};
		projectEndpointComparisonView = createReportProjector(staticObservedEndpointComparisonSchema, ["summary", "endpoint-comparison"], "Endpoint comparisons support summary and endpoint-comparison pages", (parent, view, retainedReport) => {
			const { static_endpoints: _static, observed_groups: _observed, matches: _matches, limitations, ...context } = retainedReport;
			const shared = {
				...viewParentIdentity(parent, "compare_static_and_observed_endpoints"),
				artifact: null,
				limitations: boundedViewLimitations(parent, limitations),
				unknowns: retainedReport.summary.unknown > 0 ? ["Some static endpoint observations cannot be classified; page static-endpoints with status unknown for their reasons."] : []
			};
			if (view.kind === "summary") return completeSummaryView(shared, view, context);
			const pageContext = {
				...shared,
				...context,
				kind: view.kind,
				view
			};
			return ok({
				...pageContext,
				...selectComparisonRows(retainedReport, view, pageContext)
			});
		});
	})))();
}

export { SOURCE_TO_BUNDLE_SIGNAL_WEIGHTS, applicationFeatureTraceResultSchema, applicationTraceIdentitiesSchema, compareSourceToBundleInputSchema, endpointComparisonViewContextSchema, endpointComparisonViewItemsSchema, endpointComparisonViewRequestSchema, featureSeedMatchMode, featureTraceSummarySchema, featureTraceViewCollections, featureTraceViewContextSchema, featureTraceViewRequestSchema, init_endpointComparisonView, init_featureTraceView, init_javascriptFeatureTraceSchemas, init_javascriptModuleReferences, init_sourceToBundleComparisonSchemas, init_sourceToBundleView, init_staticObservedEndpointSchemas, javascriptFactBasis, javascriptModuleReferenceSchema, javascriptModuleReferencesRequestSchema, projectEndpointComparisonView, projectFeatureTraceView, projectSourceToBundleView, sourceToBundleComparisonResultSchema, sourceToBundleViewContextSchema, sourceToBundleViewItemsSchema, sourceToBundleViewRequestSchema, staticObservedEndpointComparisonSchema, traceApplicationFeatureInputSchema };