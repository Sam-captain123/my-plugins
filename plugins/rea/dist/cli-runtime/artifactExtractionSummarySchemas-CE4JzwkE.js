import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { AnalysisError, AnalysisOutputError, MINIMUM_RESPONSE_BYTES, NATIVE_INVENTORY_OPERATIONS, NATIVE_OBSERVATION_OPERATIONS, absoluteLocalPathStringSchema, artifactReaderLimitsSchema, asRecord, compareUnicodeCodePoints, coverageStatusSchema, decodeLimit, digestSchema, init_analysisErrorBase, init_analysisErrorCore, init_analysisResourceLimits, init_artifactReaderLimits, init_coverage, init_digests, init_immutableJson, init_isRecord, init_jsonValue, init_jsonValueByteLength, init_localPath, init_nativeOperations, init_parameterBudget, init_parseFailure, init_schemaConstraints, init_setJsonProperty, init_sha256Hex, init_unicodeCodePointOrder, isImmutableJsonSnapshot, isNativeInventoryOperation, isRecord, jsonObjectSchema, jsonValueByteLength, jsonValueSchema, knownCoverageStatusSchema, malformedInput, parameterBudgetDefaultsFor, parameterBudgetLimit, parameterBudgetSchema, prefixedDigestSchema, requirePresence, setJsonProperty, sha256Hex } from "./cliOutput-BEhRRYpR.js";
import { appendToMapList, digestCanonicalValue, groupByNonNullKey, init_appendToMapList, init_canonicalDigest } from "./peSectionHeader-DEa34S86.js";
import { err, init_result, ok } from "./cliBuiltinArguments-0yBMiUKC.js";
import { init_parseFailureAnalysisError, parseLimitConstraint } from "./zstandardFrameAllowance-mH_4UiF7.js";
import { analysisErrorProjectionSchema, init_analysisErrorProjectionSchema } from "./analysisErrorProjectionSchema-QYRfmixR.js";
import { init_canonicalOrdering, uniqueSorted } from "./canonicalOrdering-CSAABkw8.js";
import { completeRelationshipCoverageSchema, fixedTupleSchema, init_fixedTupleSchema, init_relationshipCoverage, partialRelationshipCoverageSchema, relationshipCoverageSchema, unknownRelationshipCoverageSchema } from "./relationshipCoverage-BoyLPhNh.js";
import { countValues, init_valueCounts } from "./valueCounts-BZ-b3LwX.js";
import { init_nativeAddress, nativeAddressObservationSchema } from "./nativeAddress-0QGZZTKa.js";
import { createPlistNumberProjection, init_plistNumbers, init_plistUid, plistUidValue } from "./plistNumbers-yJ5wFIQb.js";
import { init_binaryTargetTypes, isMachOFormat } from "./binaryTargetTypes-WbbORHmu.js";
import { RAW_ENTRY_BASES, RAW_ENTRY_ISA_MODES, RAW_ENTRY_ROLES, architectureVariantSchema, binaryArchitectureSchema, init_architectureVariant, init_rawBinary } from "./targetIdentity-c6pV2Yxi.js";
import { committedProviderSchema, evidenceFileTarget, evidenceSchema, evidenceSubjectDisplay, evidenceSubjectTarget, init_analysisProfile, init_evidence, isImmutableEvidence, providerSchema } from "./evidence-DV6bNxTV.js";
import { addressCoordinate, functionBodySchema, init_addressCoordinate, init_functionBody, init_nativeCallReference, init_nativeFactAvailability, init_nativeProviderOutput, init_nativeSymbol, init_objcSwiftMetadata, init_procedureInfo, invalidNativeOutput, localVariableSchema, nativeCallClassificationSchema, nativeMetadataEvidenceSchema, nativeMetadataLocationSchema, nativeSymbolMetadataSchema, procedureIdentitySchema, unavailableNativeFactSchema } from "./nativeProviderOutput-DGN_Ep3s.js";
import { init_pseudocodeAbsence, pseudocodeAbsenceSchema } from "./pseudocodeAbsence-D4YvHGXe.js";
import { init_nativeValueFlow, nativePcodeOperationSchema, nativeValueFlowSchema } from "./nativeValueFlow-DzzTkH5g.js";
import { CoverageAccumulator, init_coverageAccumulator, knownCoverage } from "./coverageAccumulator-DgxE2Gj-.js";
import { canonicalJson, init_comparisonSemantics } from "./comparisonSemantics-CMd-kmYw.js";
import { init_jsonRecord, jsonRecordSchema } from "./jsonRecord-4CToUmNb.js";
import { init_evidenceReference, retainedEvidenceReferenceSchema } from "./evidenceReference-BbGmuxi6.js";
import { boundedList, byteBoundedList, init_boundedList } from "./boundedList-DSoe_Ykn.js";
import { artifactSchema, boundedViewLimitations, boundedViewMessages, byteBoundedItemsPage, completeSummaryView, completeWithinViewCoverage, init_analysisViewBase, init_analysisViewCoverage, init_viewParentIdentity, pageViewCoverage, producerSummarySchema, selectedReportView, subjectContext, summaryViewResultBase, unavailableViewCoverage, viewParentIdentity, viewResultBaseFields } from "./analysisViewBase-BjftrRzU.js";
import { ANALYSIS_VIEW_PAGE_BYTES, analysisViewInputError, analysisViewPageTooLarge, init_analysisViewErrors, invalidAnalysisView, invalidAnalysisViewSubject } from "./analysisViewErrors-CSxe6oNc.js";
import { WIDEST_VIEW_PAGE_COVERAGE, createRowByteBudget, init_analysisViewPageBudget, viewPageBytesWithDigest } from "./analysisViewPageBudget-B6So8M6N.js";
import { PLACEHOLDER_COVERAGE, byteBoundedItemsPageOwner, filterSet, init_byteBoundedViewRows, init_selectViewRows, matchingViewFields, pickFields, pickSourceOrderedFields, selectByteBoundedViewRows, selectByteBoundedViewRowsWithSingleRowFallback, selectViewPageWithSingleRowFallback, selectViewRows } from "./byteBoundedViewRows-CmVxU_lo.js";
import { assertOwnedView, indexedValueRowSchema, init_analysisViewShape, ownedView } from "./analysisViewShape-CFFKelmr.js";
import { analysisViewResultInputError, createAnalysisViewResultReader, createReportProjector, init_analysisViewParent } from "./analysisViewParent-Bxor3Mwo.js";
import { androidOtaPayloadMetadataSchema, androidVbmetaMetadataSchema, artifactEdgeSchema, artifactExtractionResultSchema, artifactFormatMetadataSchema, artifactGraphManifestSchema, artifactInventoryCoverageSchema, artifactNodeSchema, artifactOccurrenceRelationshipCoverage, artifactOccurrenceSchema, artifactRootOccurrence, espAppDescriptorSchema, espBootloaderDescriptorSchema, espFlashImageFactsSchema, espFlashImageMetadataSchema, espImageMetadataSchema, espImageSegmentMetadataSchema, init_androidAndSystemMetadata, init_artifactFormatMetadata, init_artifactGraph, init_firmwareMetadata, integrityContradictionSchema, mcubootMetadataSchema, systemdJournalObjectHeaderSchema, ubiImageMetadataSchema } from "./artifactGraph-DsGOn7X3.js";
import { init_primitives, offset as offset$2, uint32, uint8 } from "./inesContainer-CkTm6uul.js";
import { artifactInspectionResultSchema, init_artifactInspection } from "./artifactInspection-DrzoVoaH.js";
import { ArtifactInventoryValidationError, declaresCompleteInventory, init_artifactInventoryEvidence, parseArtifactInspectionInventoryResult, parseArtifactInventoryEvidence, parseArtifactInventoryResult, validateArtifactInventorySubject } from "./artifactInventoryEvidence-QMIdLHKP.js";
import { analysisTextPage, analysisTextPageItemSchema, init_analysisViewText } from "./analysisViewText-ChzCBdBL.js";
import { analysisViewPageFields, init_analysisViewPageFields } from "./analysisViewPageFields-BRsJC2t8.js";
import { init_analysisViewCounts, sortedCountEntries } from "./analysisViewCounts-DsbLqIyi.js";
import { init_managedArtifact, init_managedInspectionEvidence, init_managedModuleIdentity, managedArtifactInspectionSchema, managedMemberInspectionSchema, managedModuleRow, validateManagedTokenScope } from "./managedInspectionEvidence-BGtTr6Tg.js";
import { init_managedUnresolvedDefinitions, unresolvedDefinitionSchema } from "./managedUnresolvedDefinitions-CjviHthf.js";
import { firmwareMmioAttributionBasisSchema, firmwareMmioRegionKindSchema, init_firmwareMmio, mmioAttributionBasis } from "./firmwareMmio-DSJeaJSE.js";
import { EMPTY_SVD_PERIPHERAL_PROFILE, classifyLoadedConstant, init_firmwareLiteralPoolRegions } from "./firmwareLiteralPoolRegions-DM3czeCj.js";
import { z } from "zod";

// dist/domain/native/nativeValueTrace.js
var nativeValueTraceInputSchema, nativeValueTraceTruncationReasonSchema, nativeValueTraceTraversalSchema, nativeValueTraceSchema;
function init_nativeValueTrace() {
	return (init_nativeValueTrace = __esmMin((() => {
		init_nativeValueFlow();
		nativeValueTraceInputSchema = z.strictObject({
			procedure: z.string().min(1),
			max_depth: z.int().min(0).max(16).default(3),
			max_functions: z.int().min(1).max(64).default(16),
			max_call_sites: z.int().min(1).max(4096).default(256),
			max_nodes: z.int().min(1).max(2e4).default(5e3),
			max_edges: z.int().min(1).max(4e4).default(1e4),
			offset: z.int().min(0).default(0),
			limit: z.int().min(1).max(5e3).default(1e3)
		});
		nativeValueTraceTruncationReasonSchema = z.enum([
			"max_depth",
			"max_functions",
			"max_call_sites",
			"max_nodes",
			"max_edges",
			"node_payload_bytes",
			"provider_pcode_truncated",
			"ambiguous_call_candidates",
			"cleanup_incomplete"
		]);
		nativeValueTraceTraversalSchema = z.discriminatedUnion("status", [z.strictObject({ status: z.literal("complete") }), z.strictObject({
			status: z.literal("truncated"),
			reasons: z.array(nativeValueTraceTruncationReasonSchema).min(1)
		})]).describe("complete: no trace budget, fixed node-payload allowance, provider p-code limit, ambiguous-candidate policy or unconfirmed provider cleanup stopped or narrowed the traversal; failed analyses and unresolved calls remain in unknowns. truncated: reasons lists each observed cause in schema order.");
		nativeValueTraceSchema = z.strictObject({
			seed: z.string(),
			target_sha256: z.string(),
			nodes: z.array(z.strictObject({
				id: z.string(),
				procedure: z.string(),
				evidence_id: z.string(),
				kind: z.enum(["operation", "parameter"]),
				operation: nativePcodeOperationSchema.nullable(),
				parameter: z.strictObject({
					ordinal: z.int().nonnegative(),
					name: z.string(),
					data_type: z.string()
				}).nullable()
			})),
			edges: z.array(z.strictObject({
				source: z.string(),
				target: z.string(),
				input_index: z.int().nonnegative().nullable(),
				kind: z.enum([
					"def-use",
					"call",
					"parameter-use",
					"argument-binding",
					"return-binding"
				]),
				status: z.enum([
					"derived",
					"direct",
					"resolved-indirect",
					"candidate"
				]),
				evidence_id: z.string()
			})),
			procedures: z.array(z.strictObject({
				address: z.string(),
				depth: z.int().nonnegative(),
				evidence_id: z.string(),
				provider: z.string(),
				analysis_profile_digest: z.string().nullable()
			})),
			unknowns: z.array(z.strictObject({
				procedure: z.string(),
				address: z.string().nullable(),
				reason: z.string(),
				related_procedure: z.string().exactOptional().describe("The procedure this unknown names, such as a thunk target the trace did not examine. Omitted for other unknowns and in historical traces."),
				call_inputs: z.strictObject({
					call_node_id: z.string(),
					destination: z.string(),
					evidence_id: z.string(),
					input_indices: z.array(z.int().positive()).min(1)
				}).exactOptional().describe("Recovered CALL input positions with no recovered parameter binding after complete callee parameter examination. Index 0 is the call destination and is excluded. This does not establish formal parameters or a variadic signature. Omitted in historical traces and other unknowns.")
			})),
			total_nodes: z.int().nonnegative(),
			total_edges: z.int().nonnegative(),
			decompilations: z.int().nonnegative(),
			next_offset: z.int().nonnegative().nullable(),
			page_truncated: z.boolean().describe("This page omits retained nodes, and the edges they source, before offset or after next_offset."),
			traversal: nativeValueTraceTraversalSchema,
			truncated: z.boolean().describe("page_truncated or a truncated traversal. Read those fields to distinguish page omission from traversal truncation."),
			limitations: z.array(z.string())
		});
	})))();
}

// dist/domain/native/nativeInvestigationGraph.js
var nativeInvestigationNodeKindSchema, nativeInvestigationNodeSchema, nativeInvestigationRelationSchema, nativeInvestigationEdgeSchema, nativeInvestigationCoverageSchema, nativeInvestigationProviderSchema, nativeInvestigationGraphSchema, nativeInvestigationTraceLimitsSchema, nativeInvestigationTraceSchema, traceNativeInvestigationGraph, indexTargetActionEdges, indexInstanceImplementations, joinInterfaceBuilderDispatch;
function init_nativeInvestigationGraph() {
	return (init_nativeInvestigationGraph = __esmMin((() => {
		init_appendToMapList();
		init_coverage();
		init_coverageAccumulator();
		init_objcSwiftMetadata();
		init_jsonValue();
		nativeInvestigationNodeKindSchema = z.enum([
			"storyboard",
			"scene",
			"view_controller",
			"view",
			"control",
			"constraint",
			"layout_guide",
			"resource",
			"placeholder",
			"external_object",
			"outlet",
			"action",
			"segue",
			"objc_class",
			"objc_selector",
			"swift_declaration",
			"swift_requirement",
			"dispatch_table",
			"dispatch_slot",
			"thunk",
			"function",
			"state_value",
			"global_value",
			"field",
			"branch_condition",
			"sink",
			"unknown"
		]);
		nativeInvestigationNodeSchema = z.strictObject({
			id: z.string().min(1),
			kind: nativeInvestigationNodeKindSchema,
			name: z.string().min(1),
			location: nativeMetadataLocationSchema.nullable(),
			attributes: jsonObjectSchema,
			evidence: z.array(nativeMetadataEvidenceSchema)
		});
		nativeInvestigationRelationSchema = z.enum([
			"contains",
			"outlet_to",
			"target_action",
			"segue_to",
			"objc_dispatch",
			"swift_witness_dispatch",
			"swift_vtable_dispatch",
			"thunk_to",
			"direct_call",
			"indirect_call",
			"provider_call",
			"reads",
			"writes",
			"flows_to",
			"controls"
		]);
		nativeInvestigationEdgeSchema = z.discriminatedUnion("resolution", [z.strictObject({
			id: z.string().min(1),
			from: z.string().min(1),
			to: z.string().min(1),
			relation: nativeInvestigationRelationSchema,
			resolution: z.enum([
				"observed",
				"inferred",
				"resolved",
				"ambiguous"
			]),
			evidence: z.array(nativeMetadataEvidenceSchema).min(1),
			limitations: z.array(z.string())
		}), z.strictObject({
			id: z.string().min(1),
			from: z.string().min(1),
			to: z.null(),
			relation: nativeInvestigationRelationSchema,
			resolution: z.literal("unresolved"),
			reason: z.string().min(1),
			evidence: z.array(nativeMetadataEvidenceSchema),
			limitations: z.array(z.string())
		})]);
		nativeInvestigationCoverageSchema = z.strictObject({
			facet: z.string().min(1),
			status: z.enum([
				...coverageStatusSchema.options,
				"unsupported",
				"not_requested"
			]).describe("unknown when the producer could not tell how much of the facet it covered; omitted is then null."),
			reason: z.string().nullable(),
			examined: z.int().nonnegative(),
			omitted: z.int().nonnegative().nullable().describe("Omitted items; null when the count is unknown.")
		});
		nativeInvestigationProviderSchema = z.strictObject({
			id: z.string().min(1),
			version: z.string().nullable(),
			tool_version: z.string().min(1)
		});
		nativeInvestigationGraphSchema = z.strictObject({
			target_sha256: z.string().regex(/^[a-f0-9]{64}$/u).nullable(),
			provider: nativeInvestigationProviderSchema,
			nodes: z.array(nativeInvestigationNodeSchema),
			edges: z.array(nativeInvestigationEdgeSchema),
			coverage: z.array(nativeInvestigationCoverageSchema),
			truncated: z.boolean()
		});
		nativeInvestigationTraceLimitsSchema = z.strictObject({
			max_depth: z.int().min(0).max(32).default(8),
			max_nodes: z.int().min(1).max(2e3).default(250),
			max_edges: z.int().min(1).max(5e3).default(500)
		});
		nativeInvestigationTraceSchema = z.strictObject({
			target_sha256: z.string().regex(/^[a-f0-9]{64}$/u).nullable(),
			provider: nativeInvestigationProviderSchema,
			start: z.string().min(1),
			direction: z.enum(["forward", "backward"]),
			nodes: z.array(nativeInvestigationNodeSchema),
			edges: z.array(nativeInvestigationEdgeSchema),
			unresolved: z.array(nativeInvestigationEdgeSchema),
			reached_depth: z.int().nonnegative(),
			truncated: z.boolean().describe("The supplied graph was truncated or a local trace bound stopped traversal; source omissions remain unknown."),
			reason: z.string().nullable().describe("Local trace cutoff or missing start when observed; source_graph_truncated otherwise identifies an already truncated source. Source truncation is also retained in limitations when a local reason takes precedence."),
			coverage: z.array(nativeInvestigationCoverageSchema),
			limitations: z.array(z.string().min(1))
		});
		traceNativeInvestigationGraph = (graph, input) => {
			const sourceLimitations = graph.truncated ? ["The supplied graph was truncated; relationships omitted from that source remain unknown."] : [];
			const start = graph.nodes.find(({ id }) => id === input.start);
			if (start === undefined) return {
				target_sha256: graph.target_sha256,
				provider: graph.provider,
				start: input.start,
				direction: input.direction ?? "forward",
				nodes: [],
				edges: [],
				unresolved: [],
				reached_depth: 0,
				truncated: graph.truncated,
				reason: "start_node_missing",
				coverage: graph.coverage,
				limitations: [...sourceLimitations, "The requested start node is absent from the supplied graph."]
			};
			const limits = nativeInvestigationTraceLimitsSchema.parse(input.limits ?? {});
			const direction = input.direction ?? "forward";
			const nodeById = new Map(graph.nodes.map((node) => [node.id, node]));
			const visited = new Set([start.id]);
			const selectedEdges = new Map();
			const unresolved = new Map();
			const queue = [{
				id: start.id,
				depth: 0
			}];
			let reachedDepth = 0;
			let truncated = false;
			let reason = null;
			const adjacency = new Map();
			for (const edge of graph.edges) {
				const nodeId = direction === "forward" ? edge.from : edge.to;
				if (nodeId === null) continue;
				appendToMapList(adjacency, nodeId, edge);
			}
			let queueHead = 0;
			while (queueHead < queue.length) {
				const current = queue[queueHead++];
				const adjacent = adjacency.get(current.id) ?? [];
				for (const edge of adjacent) {
					const nextId = edge.resolution === "unresolved" ? null : direction === "forward" ? edge.to : edge.from;
					if (nextId !== null && !nodeById.has(nextId)) {
						truncated = true;
						reason ??= "edge_target_missing_from_graph";
						continue;
					}
					if (selectedEdges.size + unresolved.size >= limits.max_edges) {
						truncated = true;
						reason = "max_edges_reached";
						break;
					}
					if (nextId === null) {
						unresolved.set(edge.id, edge);
						continue;
					}
					const alreadyVisited = visited.has(nextId);
					if (!alreadyVisited && current.depth >= limits.max_depth) {
						truncated = true;
						reason ??= "max_depth_reached";
						continue;
					}
					if (!alreadyVisited && visited.size >= limits.max_nodes) {
						truncated = true;
						reason = "max_nodes_reached";
						break;
					}
					selectedEdges.set(edge.id, edge);
					if (alreadyVisited) continue;
					visited.add(nextId);
					reachedDepth = Math.max(reachedDepth, current.depth + 1);
					queue.push({
						id: nextId,
						depth: current.depth + 1
					});
				}
				if (reason === "max_edges_reached" || reason === "max_nodes_reached") break;
			}
			return {
				target_sha256: graph.target_sha256,
				provider: graph.provider,
				start: start.id,
				direction,
				nodes: [...visited].flatMap((id) => {
					const node = nodeById.get(id);
					return node === undefined ? [] : [node];
				}),
				edges: [...selectedEdges.values()],
				unresolved: [...unresolved.values()],
				reached_depth: reachedDepth,
				truncated: truncated || graph.truncated,
				reason: reason ?? (graph.truncated ? "source_graph_truncated" : null),
				coverage: graph.coverage,
				limitations: [
					...sourceLimitations,
					"Static analysis does not prove that an authored UI action is reachable or executed at runtime.",
					"Provider call graphs may omit unresolved indirect dispatch."
				]
			};
		};
		indexTargetActionEdges = (edges, nodes) => {
			const selectorNodesByAction = new Map();
			const edgesByAction = new Map();
			for (const edge of edges) {
				if (edge.resolution !== "observed" || edge.relation !== "target_action") continue;
				if (nodes.get(edge.to)?.kind === "objc_selector") selectorNodesByAction.set(edge.from, edge.to);
				appendToMapList(edgesByAction, edge.from, edge);
			}
			return {
				selectorNodesByAction,
				edgesByAction
			};
		};
		indexInstanceImplementations = (implementations) => {
			const bySelector = new Map();
			const bySelectorAndClass = new Map();
			for (const candidate of implementations) {
				if (candidate.method_type !== "instance") continue;
				appendToMapList(bySelector, candidate.selector, candidate);
				let byClass = bySelectorAndClass.get(candidate.selector);
				if (byClass === undefined) {
					byClass = new Map();
					bySelectorAndClass.set(candidate.selector, byClass);
				}
				appendToMapList(byClass, candidate.class_name, candidate);
			}
			return {
				bySelector,
				bySelectorAndClass
			};
		};
		joinInterfaceBuilderDispatch = (graph, metadata) => {
			const nodes = new Map(graph.nodes.map((node) => [node.id, node]));
			const edges = [...graph.edges];
			const existingEdgeIds = new Set(edges.map(({ id }) => id));
			const { selectorNodesByAction, edgesByAction } = indexTargetActionEdges(edges, nodes);
			const { bySelector, bySelectorAndClass } = indexInstanceImplementations(metadata.objc_dispatch_implementations);
			let examined = 0;
			let resolved = 0;
			let inferredWithoutOwnerClass = 0;
			for (const action of nodes.values()) {
				if (action.kind !== "action") continue;
				const selector = action.attributes.selector;
				if (typeof selector !== "string" || selector.length === 0) continue;
				const selectorNodeId = selectorNodesByAction.get(action.id);
				if (selectorNodeId === undefined) continue;
				examined += 1;
				const destinationEdge = edgesByAction.get(action.id)?.find((edge) => edge.to !== selectorNodeId && edge.to !== null && nodes.has(edge.to));
				if (destinationEdge === undefined || destinationEdge.resolution !== "observed") {
					const edgeId = `dispatch:${selectorNodeId}:${action.id}:receiver`;
					if (!existingEdgeIds.has(edgeId)) {
						existingEdgeIds.add(edgeId);
						edges.push({
							id: edgeId,
							from: selectorNodeId,
							to: null,
							relation: "objc_dispatch",
							resolution: "unresolved",
							reason: "authored_action_receiver_unresolved",
							evidence: action.evidence,
							limitations: ["The authored action has no resolved receiver; a selector match alone cannot establish its implementation."]
						});
					}
					continue;
				}
				const owner = nodes.get(destinationEdge.to);
				const declaredClass = owner?.attributes.class_name;
				const className = typeof declaredClass === "string" && declaredClass.length > 0 && owner?.kind !== "placeholder" && owner?.kind !== "external_object" ? declaredClass : null;
				const candidates = className === null ? bySelector.get(selector) ?? [] : bySelectorAndClass.get(selector)?.get(className) ?? [];
				const implementation = candidates.length === 1 ? candidates[0] : undefined;
				const edgeId = `dispatch:${selectorNodeId}:${className ?? owner?.id ?? "unknown"}:${selector}`;
				if (existingEdgeIds.has(edgeId)) continue;
				existingEdgeIds.add(edgeId);
				if (implementation === undefined || implementation.implementation_address === null) {
					edges.push({
						id: edgeId,
						from: selectorNodeId,
						to: null,
						relation: "objc_dispatch",
						resolution: "unresolved",
						reason: candidates.length > 1 ? "selector_has_multiple_candidate_implementations" : "implementation_not_resolved_from_binary_metadata_or_provider_symbols",
						evidence: [...action.evidence, ...candidates.flatMap(({ evidence }) => evidence)],
						limitations: ["A missing or ambiguous symbol match does not prove that the runtime implementation is absent."]
					});
					continue;
				}
				const functionId = `native:function:${implementation.implementation_address}`;
				if (!nodes.has(functionId)) nodes.set(functionId, {
					id: functionId,
					kind: "function",
					name: `${implementation.class_name} ${selector}`,
					location: {
						address: implementation.implementation_address,
						file_offset: null
					},
					attributes: {
						class_name: implementation.class_name,
						selector,
						method_type: implementation.method_type
					},
					evidence: implementation.evidence
				});
				edges.push({
					id: edgeId,
					from: selectorNodeId,
					to: functionId,
					relation: "objc_dispatch",
					resolution: className !== null && implementation.decode.status === "decoded" ? "resolved" : "inferred",
					evidence: [...action.evidence, ...implementation.evidence],
					limitations: className === null ? ["The selector uniquely matches a encoded or symbolized method, but the Interface Builder receiver is an unresolved placeholder; runtime dispatch was not observed."] : ["The Interface Builder target and encoded or symbolized method agree on class and selector; runtime dispatch and dynamically supplied targets were not observed."]
				});
				resolved += 1;
				if (className === null) inferredWithoutOwnerClass += 1;
			}
			return nativeInvestigationGraphSchema.parse({
				...graph,
				provider: {
					id: "rea-native-investigation",
					version: null,
					tool_version: "rea-native-investigation/1"
				},
				nodes: [...nodes.values()],
				edges,
				coverage: [...graph.coverage, {
					facet: "ui_to_objc_dispatch",
					status: (() => {
						const acc = new CoverageAccumulator().recordComplete();
						if (examined !== resolved) acc.recordOmission("unresolved native investigation graph entries");
						if (inferredWithoutOwnerClass !== 0) acc.recordOmission("inferred entries without owner class");
						return acc.finalizeKnown();
					})(),
					reason: examined === resolved && inferredWithoutOwnerClass === 0 ? null : inferredWithoutOwnerClass > 0 ? "some_action_receivers_remain_placeholders" : "some_action_implementations_not_resolved",
					examined,
					omitted: examined - resolved + inferredWithoutOwnerClass
				}]
			});
		};
	})))();
}

// dist/domain/native/nativeString.js
var analysisStringSchema;
function init_nativeString() {
	return (init_nativeString = __esmMin((() => {
		init_nativeFactAvailability();
		analysisStringSchema = z.object({
			address: z.string(),
			value: z.string(),
			provider_value: z.string().exactOptional().describe("Original provider display text, which may shorten the typed object."),
			decoding: unavailableNativeFactSchema.exactOptional().describe("When present, value retains native display text because typed bytes could not be decoded."),
			string: z.object({
				encoding: z.string().min(1),
				encoding_status: z.enum(["observed", "inferred"]).exactOptional().describe("Whether the provider declares the encoding or REA infers it from the typed bytes and native display. This does not establish the original source's intended encoding."),
				termination: z.enum(["missing", "present_or_not_required"]),
				byte_length: z.int().min(0)
			}).exactOptional()
		});
	})))();
}

// dist/domain/native/nativeReference.js
var availableReferenceKindSchema, referenceKindSchema, unresolvedCallSchema, referenceEdgeSchema;
function init_nativeReference() {
	return (init_nativeReference = __esmMin((() => {
		init_nativeFactAvailability();
		init_procedureInfo();
		init_nativeCallReference();
		availableReferenceKindSchema = z.object({
			available: z.literal(true),
			provenance: z.string().min(1),
			type: z.string(),
			flow: z.boolean(),
			call: z.boolean(),
			jump: z.boolean(),
			data: z.boolean(),
			read: z.boolean(),
			write: z.boolean(),
			indirect: z.boolean(),
			computed: z.boolean(),
			conditional: z.boolean(),
			terminal: z.boolean(),
			primary: z.boolean(),
			operand_index: z.int(),
			external: z.boolean()
		}).strict();
		referenceKindSchema = z.discriminatedUnion("available", [unavailableNativeFactSchema, availableReferenceKindSchema]);
		unresolvedCallSchema = z.strictObject({
			address: z.string(),
			reason: z.string()
		});
		referenceEdgeSchema = z.object({
			source_address: z.string(),
			target_address: z.string(),
			source_procedure: procedureIdentitySchema.nullable(),
			target_procedure: procedureIdentitySchema.nullable(),
			kind: referenceKindSchema,
			call: nativeCallClassificationSchema.exactOptional()
		}).strict();
	})))();
}

// dist/domain/native/swiftStringLiteral.js
var swiftStringLiteralFields, swiftSmallStringLiteralSchema, swiftLargeStringLiteralSchema, swiftStringLiteralSchema, swiftStringLiteralOmissionFields, swiftSmallStringLiteralOmissionSchema, swiftLargeStringLiteralOmissionSchema, swiftStringLiteralOmissionSchema;
function init_swiftStringLiteral() {
	return (init_swiftStringLiteral = __esmMin((() => {
		init_fixedTupleSchema();
		swiftStringLiteralFields = {
			source_address: z.string().describe("Instruction that consumes both words: a call, tail call, return, or paired store."),
			value: z.string().describe("Decoded UTF-8 text, including the canonical empty string."),
			registers: fixedTupleSchema([z.string(), z.string()]),
			words: fixedTupleSchema([z.string(), z.string()]).describe("Observed constant register values, in register order.")
		};
		swiftSmallStringLiteralSchema = z.strictObject({
			...swiftStringLiteralFields,
			representation: z.literal("small").describe("The UTF-8 bytes are inside the two words."),
			address: z.null().describe("A small literal has no storage of its own.")
		});
		swiftLargeStringLiteralSchema = z.strictObject({
			...swiftStringLiteralFields,
			representation: z.literal("large").describe("An immortal literal whose words hold its count and a pointer to its bytes."),
			address: z.string().describe("Address of a large literal's bytes.")
		});
		swiftStringLiteralSchema = z.discriminatedUnion("representation", [swiftSmallStringLiteralSchema, swiftLargeStringLiteralSchema]);
		swiftStringLiteralOmissionFields = {
			source_address: swiftStringLiteralFields.source_address,
			byte_length: z.int().min(0).max(Number.MAX_SAFE_INTEGER),
			reason: z.enum(["capacity", "unresolved_jump"]).describe("Why this candidate is omitted: capacity stopped decoding, or an unresolved jump left its use unknown."),
			registers: swiftStringLiteralFields.registers,
			words: swiftStringLiteralFields.words
		};
		swiftSmallStringLiteralOmissionSchema = z.strictObject({
			...swiftStringLiteralOmissionFields,
			representation: z.literal("small"),
			address: z.null()
		});
		swiftLargeStringLiteralOmissionSchema = z.strictObject({
			...swiftStringLiteralOmissionFields,
			representation: z.literal("large"),
			address: z.string().describe("Address of the literal's bytes.")
		});
		swiftStringLiteralOmissionSchema = z.discriminatedUnion("representation", [swiftSmallStringLiteralOmissionSchema, swiftLargeStringLiteralOmissionSchema]);
	})))();
}

// dist/domain/native/nativeApiBoundary.js
var inferenceConfidenceSchema, inferenceEvidenceSchema, inferredBoundaryTypeFacts, inferredReturnTypeSchema, inferredParameterTypeSchema, nativeParameterListSchema, jumpTableDataSourceSchema, jumpTableMappingSchema, jumpTableDefaultTargetSchema, inferredJumpTableSchema, prototypeConflictFacts, prototypeConflictSchema, availableNativeApiBoundarySchema, unavailableNativeApiBoundarySchema, nativeApiBoundarySchema, nativeApiInspectionSubstepSchema, nativeApiInspectionResultSchema;
function init_nativeApiBoundary() {
	return (init_nativeApiBoundary = __esmMin((() => {
		inferenceConfidenceSchema = z.enum([
			"low",
			"medium",
			"high"
		]);
		inferenceEvidenceSchema = z.object({
			kind: z.enum([
				"signature-source",
				"decompiler-type",
				"type-lock",
				"calling-convention",
				"jump-table"
			]),
			source: z.string().min(1),
			detail: z.string().min(1)
		}).strict();
		inferredBoundaryTypeFacts = {
			ordinal: z.int().min(0).nullable(),
			name: z.string().min(1).nullable(),
			data_type: z.string().min(1),
			size_bytes: z.int().min(0).nullable(),
			storage: z.string().min(1).nullable(),
			confidence: inferenceConfidenceSchema,
			evidence: z.array(inferenceEvidenceSchema).min(1),
			decompiler_artifacts: z.array(z.enum([
				"recovered-signature",
				"register-or-stack-storage",
				"compiler-generated-variable"
			]))
		};
		inferredReturnTypeSchema = z.strictObject({
			...inferredBoundaryTypeFacts,
			role: z.literal("return"),
			ordinal: z.null(),
			name: z.null()
		});
		inferredParameterTypeSchema = z.strictObject({
			...inferredBoundaryTypeFacts,
			role: z.literal("parameter"),
			ordinal: z.int().min(0)
		});
		nativeParameterListSchema = z.strictObject({
			basis: z.enum(["signature", "recovered"]).describe("signature: the provider fixed these parameters from the function's stored, non-default signature (see signature_source); that signature has no other fixed parameters. recovered: the decompiler inferred them from observed uses and may omit parameters."),
			variadic: z.boolean().describe("Whether the provider's prototype is variadic. With signature basis, variable arguments follow the listed fixed parameters. With recovered basis, the fixed prefix may be incomplete. No storage is reported for variable arguments. false reports the selected prototype, not proof that the original source function is fixed-arity.")
		});
		jumpTableDataSourceSchema = z.object({
			address: z.string().min(1),
			provenance: z.enum([
				"ghidra-decompiler-load-table",
				"ghidra-dispatch-block-data-reference",
				"ghidra-aarch64-byte-table",
				"ghidra-aarch64-halfword-table"
			]),
			entry_size_bytes: z.int().min(1).nullable(),
			entry_count: z.int().min(0).nullable(),
			confidence: inferenceConfidenceSchema,
			evidence: z.array(inferenceEvidenceSchema).min(1)
		}).strict();
		jumpTableMappingSchema = z.object({
			case_value: z.int().nullable(),
			target_address: z.string().min(1),
			confidence: inferenceConfidenceSchema,
			evidence: z.array(inferenceEvidenceSchema).min(1)
		}).strict();
		jumpTableDefaultTargetSchema = z.strictObject({
			target_address: z.string().min(1),
			confidence: inferenceConfidenceSchema,
			evidence: z.array(inferenceEvidenceSchema).min(1)
		});
		inferredJumpTableSchema = z.object({
			dispatch_address: z.string().min(1),
			data_sources: z.array(jumpTableDataSourceSchema),
			mappings: z.array(jumpTableMappingSchema),
			default_targets: z.array(jumpTableDefaultTargetSchema),
			limitations: z.array(z.string())
		}).strict();
		prototypeConflictFacts = {
			inferred_signature: z.string().min(1),
			signature_source: z.string().min(1),
			inferred_parameter_count: z.int().nonnegative(),
			instruction_address: z.string().min(1),
			instruction: z.string().min(1),
			unresolved_assumptions: z.array(z.string().min(1)).min(1)
		};
		prototypeConflictSchema = z.discriminatedUnion("kind", [z.strictObject({
			...prototypeConflictFacts,
			kind: z.literal("stack-argument-read"),
			frame_offset_bytes: z.int().positive()
		}), z.strictObject({
			...prototypeConflictFacts,
			kind: z.literal("return-stack-cleanup"),
			cleanup_bytes: z.int().nonnegative(),
			inferred_stack_bytes: z.int().nonnegative()
		})]);
		availableNativeApiBoundarySchema = z.object({
			available: z.literal(true),
			provenance: z.string().min(1),
			signature_source: z.string().min(1),
			calling_convention: z.string().min(1),
			return_type: inferredReturnTypeSchema,
			parameters: z.array(inferredParameterTypeSchema),
			parameter_list: nativeParameterListSchema.exactOptional().describe("Absent when the provider did not report it, as in older Evidence; parameter completeness and variable arguments then remain unknown."),
			/** Omitted on older dossiers or providers without an instruction consistency check. */
			prototype_conflicts: z.array(prototypeConflictSchema).exactOptional(),
			jump_tables: z.array(inferredJumpTableSchema),
			pseudocode: z.object({
				classification: z.literal("decompiler-generated-non-source"),
				compilable: z.literal(false)
			}).strict(),
			decompiler_artifacts: z.array(z.enum([
				"recovered-signature",
				"register-and-stack-variables",
				"compiler-generated-control-flow",
				"pointer-arithmetic",
				"pseudocode"
			])),
			limitations: z.array(z.string())
		}).strict();
		unavailableNativeApiBoundarySchema = z.object({
			available: z.literal(false),
			reason: z.string().min(1),
			residual_unknowns: z.array(z.string().min(1)).min(1)
		}).strict();
		nativeApiBoundarySchema = z.discriminatedUnion("available", [unavailableNativeApiBoundarySchema, availableNativeApiBoundarySchema]);
		nativeApiInspectionSubstepSchema = z.object({
			operation: z.enum([
				"analyze_function",
				"project_native_api_boundary",
				"preserve_residual_unknowns"
			]),
			status: z.enum(["completed", "unsupported"]),
			observations: z.array(z.string().min(1))
		}).strict();
		nativeApiInspectionResultSchema = z.object({
			procedure: z.object({
				address: z.string().min(1),
				name: z.string().min(1)
			}).strict(),
			boundary: nativeApiBoundarySchema,
			substeps: z.array(nativeApiInspectionSubstepSchema).length(3),
			unsupported_branches: z.array(z.string().min(1)),
			residual_unknowns: z.array(z.string().min(1))
		}).strict();
	})))();
}

// dist/domain/native/functionDossier.js
var functionInstructionWindowSchema, facetAvailabilitySchema, functionFacetAvailabilitySchema, FUNCTION_DOSSIER_LIMITATION_CODES, functionDossierLimitationCodeSchema, SWIFT_LITERALS_TOGETHER, functionDossierSchema, parseFunctionDossier;
function init_functionDossier() {
	return (init_functionDossier = __esmMin((() => {
		init_schemaConstraints();
		init_result();
		init_analysisErrorCore();
		init_procedureInfo();
		init_nativeString();
		init_nativeReference();
		init_swiftStringLiteral();
		init_nativeApiBoundary();
		init_nativeValueFlow();
		functionInstructionWindowSchema = z.object({
			procedure: procedureIdentitySchema,
			instructions: z.array(z.string()),
			limitations: z.array(z.string())
		}).strict();
		facetAvailabilitySchema = z.discriminatedUnion("available", [z.object({ available: z.literal(true) }).strict(), z.object({
			available: z.literal(false),
			reason: z.string().min(1)
		}).strict()]);
		functionFacetAvailabilitySchema = z.object({
			pseudocode: facetAvailabilitySchema.exactOptional(),
			assembly: facetAvailabilitySchema.exactOptional(),
			comments: facetAvailabilitySchema.exactOptional(),
			callers: facetAvailabilitySchema.exactOptional(),
			callees: facetAvailabilitySchema.exactOptional(),
			references: facetAvailabilitySchema.exactOptional(),
			strings_names: facetAvailabilitySchema.exactOptional(),
			cfg: facetAvailabilitySchema.exactOptional()
		}).strict();
		FUNCTION_DOSSIER_LIMITATION_CODES = ["unresolved_computed_or_indirect_flows", "provider_specific_representations"];
		functionDossierLimitationCodeSchema = z.enum(FUNCTION_DOSSIER_LIMITATION_CODES);
		SWIFT_LITERALS_TOGETHER = "Swift literals and their omissions must be recorded together";
		functionDossierSchema = requirePresence(z.object({
			procedure: procedureIdentitySchema.safeExtend({
				signature: z.string().nullable(),
				locals: z.array(localVariableSchema)
			}),
			pseudocode: z.string(),
			assembly: z.array(z.string()),
			comments: z.array(z.object({
				address: z.string(),
				kind: z.enum(["comment", "inline"]),
				text: z.string()
			}).strict()),
			callers: z.array(procedureIdentitySchema),
			callees: z.array(procedureIdentitySchema),
			incoming_references: z.array(referenceEdgeSchema),
			outgoing_references: z.array(referenceEdgeSchema),
			unresolved_calls: z.array(unresolvedCallSchema).exactOptional(),
			referenced_strings: z.array(analysisStringSchema.extend({ source_address: z.string() })),
			referenced_names: z.array(z.object({
				address: z.string(),
				value: z.string(),
				source_address: z.string()
			}).strict()),
			swift_string_literals: z.array(swiftStringLiteralSchema).exactOptional().describe("Swift String literals decoded from constant register values. Absent when the provider does not decode them for this target."),
			swift_string_literal_omissions: z.array(swiftStringLiteralOmissionSchema).exactOptional().describe("Literal candidates omitted for capacity or unresolved control flow. Present exactly when swift_string_literals is present; empty when all examined use sites were classified."),
			basic_blocks: z.array(z.object({
				start: z.string(),
				end: z.string(),
				successors: z.array(z.string())
			}).strict()),
			native_api: nativeApiBoundarySchema.nullable(),
			native_value_flow: nativeValueFlowSchema.nullable(),
			facet_availability: functionFacetAvailabilitySchema.exactOptional(),
			limitation_codes: z.array(functionDossierLimitationCodeSchema).exactOptional(),
			limitations: z.array(z.string())
		}).strict(), [{
			when: "swift_string_literals",
			requires: "swift_string_literal_omissions",
			message: SWIFT_LITERALS_TOGETHER,
			path: "swift_string_literal_omissions"
		}, {
			when: "swift_string_literal_omissions",
			requires: "swift_string_literals",
			message: SWIFT_LITERALS_TOGETHER
		}]);
		parseFunctionDossier = (value) => {
			const parsed = functionDossierSchema.safeParse(value);
			return parsed.success ? ok(parsed.data) : err(new AnalysisOutputError("analyze_function", "provider output did not match the dossier contract", { cause: parsed.error }));
		};
	})))();
}

// dist/domain/artifactFamilyClusteringLimits.js
var countBudget, ARTIFACT_FAMILY_BUDGETS, artifactFamilyBudgetShape, selectedArtifactFamilyBudgets, constraint, admitArtifactFamilyMembers, admitArtifactFamilyIndex, createArtifactFamilyGraphAdmission;
function init_artifactFamilyClusteringLimits() {
	return (init_artifactFamilyClusteringLimits = __esmMin((() => {
		init_parameterBudget();
		init_parseFailure();
		init_parseFailureAnalysisError();
		countBudget = (defaultValue, minimum = 1) => ({
			minimum,
			maximum: Number.MAX_SAFE_INTEGER,
			default_value: defaultValue,
			unit: "count"
		});
		ARTIFACT_FAMILY_BUDGETS = {
			max_members: countBudget(64, 2),
			max_index_nodes: countBudget(25e4),
			max_working_bytes: {
				minimum: 1,
				maximum: Number.MAX_SAFE_INTEGER,
				default_value: 256 * 1024 * 1024,
				unit: "bytes"
			}
		};
		artifactFamilyBudgetShape = {
			max_members: parameterBudgetSchema(ARTIFACT_FAMILY_BUDGETS.max_members).removeDefault().optional().describe("Maximum number of selected members."),
			max_index_nodes: parameterBudgetSchema(ARTIFACT_FAMILY_BUDGETS.max_index_nodes).removeDefault().optional().describe("Maximum graph-node entries parsed and indexed across members."),
			max_working_bytes: parameterBudgetSchema(ARTIFACT_FAMILY_BUDGETS.max_working_bytes).removeDefault().optional().describe("Maximum estimated bytes for graph assembly and the member index.")
		};
		selectedArtifactFamilyBudgets = parameterBudgetDefaultsFor(ARTIFACT_FAMILY_BUDGETS);
		constraint = (parameter, budgets, required) => {
			const measured = typeof required === "bigint" && required <= BigInt(Number.MAX_SAFE_INTEGER) ? Number(required) : required;
			return parseLimitConstraint("cluster_artifacts", parameter === "max_working_bytes" ? "memory" : "cpu", decodeLimit("artifact-family-clustering", `Artifact clustering exceeds the ${parameter} processing budget.`, {
				name: `cluster_artifacts.${parameter}`,
				maximum: budgets[parameter],
				...measured === undefined ? {} : { required: measured }
			}), { limit: parameterBudgetLimit(parameter, ARTIFACT_FAMILY_BUDGETS[parameter], budgets[parameter], measured) });
		};
		admitArtifactFamilyMembers = (count, budgets) => {
			if (count > budgets.max_members) throw constraint("max_members", budgets, count);
		};
		admitArtifactFamilyIndex = (members, budgets, assemblyBytes = 0n) => {
			let nodes = 0n;
			let workingBytes = 4096n + assemblyBytes;
			for (const member of members) {
				const count = BigInt(member.inventory.nodes.length);
				nodes += count;
				workingBytes += count * (1024n + 2n * BigInt(member.label.length));
			}
			if (nodes > BigInt(budgets.max_index_nodes)) throw constraint("max_index_nodes", budgets, nodes);
			if (workingBytes > BigInt(budgets.max_working_bytes)) throw constraint("max_working_bytes", budgets, workingBytes);
			return Number(nodes);
		};
		createArtifactFamilyGraphAdmission = (memberCount, budgets) => {
			let nodeEntries = 0n;
			let bytes = BigInt(memberCount) * 256n;
			const checkMemory = () => {
				if (4096n + bytes > BigInt(budgets.max_working_bytes)) throw constraint("max_working_bytes", budgets);
			};
			checkMemory();
			return {
				admit(allocation) {
					nodeEntries += allocation.nodeEntries;
					if (nodeEntries > BigInt(budgets.max_index_nodes)) throw constraint("max_index_nodes", budgets);
					bytes += allocation.records * 1024n;
					checkMemory();
				},
				get bytes() {
					return bytes;
				}
			};
		};
	})))();
}

// dist/domain/artifactFamilyClusteringIndex.js
var memberObservationSchema, memberIndexRowSchema, supportsByteIdentity, buildMemberIndex;
function init_artifactFamilyClusteringIndex() {
	return (init_artifactFamilyClusteringIndex = __esmMin((() => {
		init_unicodeCodePointOrder();
		init_artifactFamilyClusteringLimits();
		memberObservationSchema = z.strictObject({
			label: z.string(),
			evidence_id: z.string()
		});
		memberIndexRowSchema = z.strictObject({
			artifact_id: z.string(),
			sha256: z.string(),
			/** Distinct producer formats the members reported for one artifact id. */
			formats: z.array(z.string()),
			observations: z.array(memberObservationSchema),
			member_count: z.number().int().positive()
		});
		supportsByteIdentity = (node, inventory) => node.format !== "directory" && (node.artifact_id !== inventory.manifest.root_artifact_id || inventory.manifest.root_format !== "directory");
		buildMemberIndex = (input) => {
			const nodesExamined = admitArtifactFamilyIndex(input.counted, input.budgets, input.assemblyBytes);
			const index = new Map();
			let nodesWithoutByteIdentity = 0;
			for (const entry of input.counted) for (const node of entry.inventory.nodes) if (!supportsByteIdentity(node, entry.inventory)) nodesWithoutByteIdentity += 1;
			if (input.scope !== null) for (const entry of input.observed) for (const node of entry.inventory.nodes) {
				if (!supportsByteIdentity(node, entry.inventory)) continue;
				const observation = {
					label: entry.label,
					evidence_id: entry.evidenceId
				};
				const existing = index.get(node.artifact_id);
				if (existing === undefined) index.set(node.artifact_id, {
					node,
					formats: new Set([node.format]),
					observations: [observation]
				});
				else {
					existing.formats.add(node.format);
					existing.observations.push(observation);
				}
			}
			const rows = [];
			for (const entry of index.values()) {
				const row = {
					artifact_id: entry.node.artifact_id,
					sha256: entry.node.sha256,
					formats: [...entry.formats].sort(compareUnicodeCodePoints),
					observations: [...entry.observations].sort((left, right) => compareUnicodeCodePoints(left.label, right.label) || compareUnicodeCodePoints(left.evidence_id, right.evidence_id)),
					member_count: entry.observations.length
				};
				rows.push(row);
			}
			rows.sort((left, right) => right.member_count - left.member_count || compareUnicodeCodePoints(left.artifact_id, right.artifact_id));
			return {
				nodesExamined,
				nodesWithoutByteIdentity,
				shared: rows.filter((row) => row.member_count > 1 && row.member_count >= input.minimum),
				partiallyShared: rows.filter((row) => row.member_count > 1 && row.member_count < input.minimum),
				unique: !input.uniquenessComplete ? [] : rows.filter((row) => row.member_count === 1),
				unresolved: input.uniquenessComplete ? [] : rows.filter((row) => row.member_count === 1),
				uniquenessComplete: input.uniquenessComplete
			};
		};
	})))();
}

// dist/domain/artifactFamilyClustering.js
var familyTierSchema, clusterStatusSchema, unknownReasonSchema, memberRowSchema, unknownMemberRowSchema, familySchema, artifactFamilyClusteringResultSchema, fixedLimitations, placementBlocker, memberRow, rootNodeOf, hasByteRootDigest, parseMembers, comparableScope, compareMemberRows, buildFamilies, statusFor, clusteringLimitations, clusterArtifactFamilies;
function init_artifactFamilyClustering() {
	return (init_artifactFamilyClustering = __esmMin((() => {
		init_analysisErrorBase();
		init_appendToMapList();
		init_canonicalOrdering();
		init_valueCounts();
		init_unicodeCodePointOrder();
		init_evidence();
		init_artifactInventoryEvidence();
		init_artifactFamilyClusteringIndex();
		init_artifactFamilyClusteringLimits();
		familyTierSchema = z.literal("root-sha256");
		clusterStatusSchema = z.enum([
			"partitioned",
			"partial",
			"unknown"
		]);
		unknownReasonSchema = z.enum([
			"incomplete-inventory",
			"incomparable-coverage-scope",
			"contradictory-integrity"
		]);
		memberRowSchema = z.strictObject({
			label: z.string(),
			evidence_id: z.string(),
			root_sha256: z.string().nullable(),
			manifest_id: z.string().nullable(),
			coverage_status: z.string(),
			coverage_scope: z.string()
		});
		unknownMemberRowSchema = memberRowSchema.extend({ reason: unknownReasonSchema });
		familySchema = z.strictObject({
			family_id: z.string(),
			tier: familyTierSchema,
			basis: z.string(),
			members: z.array(memberRowSchema)
		});
		artifactFamilyClusteringResultSchema = z.strictObject({
			status: clusterStatusSchema,
			summary: z.strictObject({
				members_examined: z.number().int().positive(),
				families: z.number().int().nonnegative(),
				families_returned: z.number().int().nonnegative(),
				shared_member_groups: z.number().int().nonnegative(),
				partially_shared_member_groups: z.number().int().nonnegative(),
				unique_members: z.number().int().nonnegative().nullable(),
				unresolved_member_groups: z.number().int().nonnegative(),
				members_without_family: z.number().int().nonnegative(),
				members_with_complete_inventory: z.number().int().nonnegative(),
				members_with_unknown_inventory: z.number().int().nonnegative(),
				members_outside_member_scope: z.number().int().nonnegative(),
				members_without_byte_root_digest: z.number().int().nonnegative()
			}),
			families: z.array(familySchema),
			unplaced_members: z.array(unknownMemberRowSchema),
			shared_members: z.array(memberIndexRowSchema),
			partially_shared_members: z.array(memberIndexRowSchema),
			unique_members: z.array(memberIndexRowSchema),
			unresolved_members: z.array(memberIndexRowSchema),
			coverage: z.strictObject({
				members_examined: z.number().int().positive(),
				members_with_complete_inventory: z.number().int().nonnegative(),
				members_with_unknown_inventory: z.number().int().nonnegative(),
				/**
				* Members with complete inventories whose declared coverage scope is not the
				* clustered scope; with no strict majority no scope is settled, so every
				* complete member counts. Incomplete members are counted by
				* `members_with_unknown_inventory` and keep their own scope in their row.
				*/
				members_outside_member_scope: z.number().int().nonnegative(),
				/**
				* Complete members whose root digest is derived from their graph, not root
				* bytes. Counted over every complete inventory the call read, whether or
				* not a scope settled, so an unmeasured count never publishes as zero.
				*/
				members_without_byte_root_digest: z.number().int().nonnegative(),
				/** Graph nodes in every parsed inventory, including incomplete or out-of-scope members. */
				nodes_examined: z.number().int().nonnegative(),
				/** Directory nodes, whose identity is graph-derived, left out of the index. */
				nodes_without_byte_identity: z.number().int().nonnegative(),
				shared_member_minimum: z.number().int().positive(),
				member_scope: z.string().nullable(),
				/** First family row of the returned page; the member index is never paged. */
				families_offset: z.number().int().nonnegative(),
				families_limit: z.number().int().positive()
			}),
			limitations: z.array(z.string())
		});
		fixedLimitations = [
			"Content identity is measured; authorship, provenance and licensing are not.",
			"Identical content does not establish identical runtime behaviour or shared source.",
			"Members are comparable only through the inspection parameters each Evidence declares.",
			"A member absent from a family is described as unplaced with its reason, never as different.",
			"A re-packed container with identical members has no shared root digest, so it has no family; that relationship appears only in shared_members or partially_shared_members.",
			"A member whose root digest no other member shares has no family; it is counted in members_without_family and is not evidence of difference from any other member."
		];
		placementBlocker = (input) => {
			if (input.inventory.integrityContradictions.length > 0) return "contradictory-integrity";
			if (!declaresCompleteInventory(input.inventory)) return "incomplete-inventory";
			return null;
		};
		memberRow = (member) => ({
			label: member.label,
			evidence_id: member.evidenceId,
			root_sha256: member.inventory.manifest.root_sha256,
			manifest_id: member.inventory.manifest.manifest_id,
			coverage_status: member.inventory.coverage.status,
			coverage_scope: member.inventory.coverage.scope
		});
		rootNodeOf = (inventory) => inventory.nodes.find((node) => node.artifact_id === inventory.manifest.root_artifact_id);
		hasByteRootDigest = (member) => {
			const root = rootNodeOf(member.inventory);
			return root !== undefined && root.format !== "directory" && member.inventory.manifest.root_format !== "directory";
		};
		parseMembers = (members, budgets) => {
			const admission = createArtifactFamilyGraphAdmission(members.length, budgets);
			const inventories = new WeakMap();
			const parsed = members.map((member, index) => {
				try {
					let resolved = isImmutableEvidence(member.evidence) ? inventories.get(member.evidence) : undefined;
					if (resolved === undefined) {
						const parsed = parseArtifactInventoryEvidence(member.evidence, { admitPhysicalInventory: (allocation) => admission.admit(allocation) });
						resolved = {
							inventory: parsed.inventory,
							evidenceId: parsed.evidence[0].evidence_id
						};
						if (isImmutableEvidence(member.evidence)) inventories.set(member.evidence, resolved);
					}
					return {
						index,
						label: member.label,
						evidenceId: resolved.evidenceId,
						inventory: resolved.inventory,
						reason: placementBlocker({ inventory: resolved.inventory })
					};
				} catch (cause) {
					if (cause instanceof AnalysisError) throw cause.retainDiagnostics({ input_path: [
						"members",
						index,
						"evidence"
					] });
					throw cause;
				}
			});
			return {
				parsed,
				assemblyBytes: admission.bytes
			};
		};
		comparableScope = (parsed) => {
			const counts = countValues(parsed.map((entry) => entry.inventory.coverage.scope));
			const scopes = [...counts.keys()].sort(compareUnicodeCodePoints);
			const majorityScope = scopes.find((scope) => (counts.get(scope) ?? 0) > parsed.length / 2) ?? null;
			return {
				scopes,
				majorityScope,
				clustered: parsed.map((entry) => majorityScope !== null && entry.inventory.coverage.scope === majorityScope ? entry : {
					...entry,
					reason: entry.reason ?? "incomparable-coverage-scope"
				})
			};
		};
		compareMemberRows = (left, right) => compareUnicodeCodePoints(left.label, right.label) || compareUnicodeCodePoints(left.evidence_id, right.evidence_id);
		buildFamilies = (complete) => {
			return [...groupByNonNullKey(complete, (entry) => entry.inventory.manifest.root_sha256)].filter(([, members]) => members.length > 1).sort(([left], [right]) => compareUnicodeCodePoints(left, right)).map(([digest, members]) => ({
				family_id: `root-${digest}`,
				tier: "root-sha256",
				basis: "Identical root content digest; these members are byte-identical at the inspected root.",
				members: members.map(memberRow).sort(compareMemberRows)
			}));
		};
		statusFor = (input) => input.compared === 0 ? "unknown" : input.compared === input.examined ? "partitioned" : "partial";
		clusteringLimitations = (input) => uniqueSorted([
			...fixedLimitations,
			...input.uniquenessComplete ? [] : ["Unique members cannot be established while any selected inventory is incomplete, contradictory, or outside the comparable scope; observed shared content remains reported."],
			...input.parsed.flatMap((entry) => entry.inventory.limitations.map((item) => `${entry.label}: ${item}`)),
			...input.scopes.length > 1 ? [input.majorityScope === null ? `Members declare different inventory coverage scopes (${input.scopes.join(", ")}) with no strict majority; nothing was clustered and no member is described as different.` : `Members declare different inventory coverage scopes (${input.scopes.join(", ")}); only ${input.majorityScope} members were clustered.`] : [],
			...input.withoutByteRootDigest === 0 ? [] : [`${input.withoutByteRootDigest} of ${input.memberCount} members have a root digest derived from their inventory graph rather than the root's own bytes; that digest cannot support a byte-identity claim, so none of them is ever placed in a root-sha256 family.`],
			...input.nodesWithoutByteIdentity === 0 ? [] : [`${input.nodesWithoutByteIdentity} directory nodes are excluded from the member index: their identity covers member names and child identities, not bytes, so it cannot support a shared or unique content claim.`],
			...input.sharedMemberMinimum > input.memberCount ? [] : [`A member counts as shared only when it appears in at least ${input.sharedMemberMinimum} of ${input.memberCount} members; members below that threshold are reported separately as partially shared, never dropped.`],
			"Exhausting the returned page is not complete capture; every family remains addressable by paging."
		]);
		clusterArtifactFamilies = (members, options) => {
			const minimum = options.sharedMemberMinimum ?? members.length;
			const budgets = selectedArtifactFamilyBudgets(options.budgets);
			admitArtifactFamilyMembers(members.length, budgets);
			const { parsed, assemblyBytes } = parseMembers(members, budgets);
			const { clustered, scopes, majorityScope } = comparableScope(parsed);
			const complete = clustered.filter((entry) => entry.reason === null);
			const counted = parsed;
			const unplaced = clustered.filter((entry) => entry.reason !== null).map((entry) => ({
				...memberRow(entry),
				reason: entry.reason
			})).sort(compareMemberRows);
			const familyEligible = complete.filter(hasByteRootDigest);
			let completeInventories = 0;
			let outsideMemberScope = 0;
			let withoutByteRootDigest = 0;
			for (const entry of parsed) {
				if (!declaresCompleteInventory(entry.inventory)) continue;
				completeInventories++;
				if (entry.inventory.coverage.scope !== majorityScope) outsideMemberScope++;
				if (!hasByteRootDigest(entry)) withoutByteRootDigest++;
			}
			const index = buildMemberIndex({
				observed: clustered.filter((entry) => entry.inventory.coverage.scope === majorityScope && entry.reason !== "contradictory-integrity"),
				uniquenessComplete: complete.length === members.length,
				counted,
				minimum,
				scope: majorityScope,
				budgets,
				assemblyBytes
			});
			const families = buildFamilies(familyEligible);
			const limitations = clusteringLimitations({
				parsed,
				scopes,
				majorityScope,
				memberCount: members.length,
				sharedMemberMinimum: minimum,
				withoutByteRootDigest,
				nodesWithoutByteIdentity: index.nodesWithoutByteIdentity,
				uniquenessComplete: complete.length === members.length
			});
			const placedMembers = families.reduce((total, family) => total + family.members.length, 0);
			const page = families.slice(options.offset, options.offset + options.limit);
			return {
				status: statusFor({
					compared: complete.length,
					examined: members.length
				}),
				summary: {
					members_examined: members.length,
					families: families.length,
					families_returned: page.length,
					shared_member_groups: index.shared.length,
					partially_shared_member_groups: index.partiallyShared.length,
					unique_members: index.uniquenessComplete ? index.unique.length : null,
					unresolved_member_groups: index.unresolved.length,
					members_without_family: complete.length - placedMembers,
					members_with_complete_inventory: completeInventories,
					members_with_unknown_inventory: members.length - completeInventories,
					members_outside_member_scope: outsideMemberScope,
					members_without_byte_root_digest: withoutByteRootDigest
				},
				families: page,
				unplaced_members: unplaced,
				shared_members: index.shared,
				partially_shared_members: index.partiallyShared,
				unique_members: index.unique,
				unresolved_members: index.unresolved,
				coverage: {
					members_examined: members.length,
					members_with_complete_inventory: completeInventories,
					members_with_unknown_inventory: members.length - completeInventories,
					members_outside_member_scope: outsideMemberScope,
					members_without_byte_root_digest: withoutByteRootDigest,
					nodes_examined: index.nodesExamined,
					nodes_without_byte_identity: index.nodesWithoutByteIdentity,
					shared_member_minimum: minimum,
					member_scope: majorityScope,
					families_offset: options.offset,
					families_limit: options.limit
				},
				limitations
			};
		};
	})))();
}

// dist/domain/analysisView/summarySchemas/artifactFamilyClusteringSummarySchema.js
var artifactFamilyClusteringSummaryViewResultSchema;
function init_artifactFamilyClusteringSummarySchema() {
	return (init_artifactFamilyClusteringSummarySchema = __esmMin((() => {
		init_artifactFamilyClustering();
		init_analysisViewBase();
		artifactFamilyClusteringSummaryViewResultSchema = z.strictObject({
			...summaryViewResultBase,
			artifact: z.null(),
			parent_operation: z.literal("cluster_artifacts"),
			summary: z.strictObject({
				status: artifactFamilyClusteringResultSchema.shape.status,
				counts: artifactFamilyClusteringResultSchema.shape.summary,
				source_coverage: artifactFamilyClusteringResultSchema.shape.coverage
			})
		});
	})))();
}

// dist/domain/native/procedureReferences.js
var procedureReferencesSchema;
function init_procedureReferences() {
	return (init_procedureReferences = __esmMin((() => {
		init_procedureInfo();
		init_nativeReference();
		procedureReferencesSchema = z.object({
			procedure: procedureIdentitySchema,
			direction: z.enum(["incoming", "outgoing"]),
			reference_kinds_available: z.boolean(),
			unresolved_calls: z.array(unresolvedCallSchema),
			references: z.array(referenceEdgeSchema)
		});
	})))();
}

// dist/domain/native/nativeCallGraph.js
var nativeCallGraphNodeSchema, nativeCallGraphSchema;
function init_nativeCallGraph() {
	return (init_nativeCallGraph = __esmMin((() => {
		init_analysisErrorProjectionSchema();
		init_relationshipCoverage();
		nativeCallGraphNodeSchema = z.discriminatedUnion("status", [z.object({
			address: z.string(),
			status: z.literal("ok"),
			calls: z.array(z.string()),
			relationship_coverage: relationshipCoverageSchema,
			limitations: z.array(z.string()).optional()
		}), z.object({
			address: z.string(),
			status: z.literal("error"),
			error: analysisErrorProjectionSchema
		})]);
		nativeCallGraphSchema = z.strictObject({
			graph: z.record(z.string(), z.array(nativeCallGraphNodeSchema)),
			limitations: z.array(z.string())
		});
	})))();
}

// dist/domain/native/nativeObservation.js
var containingProcedureResolutionSchema, traceContainingProcedureSchema, parseContainingProcedureResolution, nativeAddressListSchema, nativeObservationSourceSchemas, parseRelatedAddresses;
function init_nativeObservation() {
	return (init_nativeObservation = __esmMin((() => {
		init_nativeProviderOutput();
		init_procedureInfo();
		init_analysisErrorCore();
		init_result();
		init_nativeCallGraph();
		containingProcedureResolutionSchema = z.discriminatedUnion("found", [z.object({
			query_address: z.string(),
			found: z.literal(true),
			procedure: procedureIdentitySchema
		}), z.object({
			query_address: z.string(),
			found: z.literal(false),
			procedure: z.null(),
			reason: z.enum(["outside_segments", "not_in_procedure"])
		})]);
		traceContainingProcedureSchema = z.union([containingProcedureResolutionSchema, z.strictObject({
			query_address: z.string(),
			status: z.literal("unavailable"),
			provider_id: z.string(),
			reason: z.string()
		})]);
		parseContainingProcedureResolution = (value) => {
			const parsed = containingProcedureResolutionSchema.safeParse(value);
			return parsed.success ? ok(parsed.data) : err(new AnalysisOutputError("resolve_containing_procedure", "expected a containing-procedure resolution", { cause: parsed.error }));
		};
		nativeAddressListSchema = z.array(z.string());
		nativeObservationSourceSchemas = {
			procedure_address: z.string(),
			procedure_callees: nativeAddressListSchema,
			procedure_callers: nativeAddressListSchema,
			xrefs: nativeAddressListSchema,
			resolve_containing_procedure: containingProcedureResolutionSchema,
			get_call_graph: nativeCallGraphSchema
		};
		parseRelatedAddresses = (value, relation, operation = relation === "callees" ? "procedure_callees" : "procedure_callers") => {
			const parsed = z.array(z.string()).safeParse(value);
			return parsed.success ? ok(parsed.data) : invalidNativeOutput(operation, `${relation} list`, parsed.error);
		};
	})))();
}

// dist/domain/native/inventoryCoverage.js
var inventoryDiscoveryCoverageSchema, overviewInventoryCoverageSchema, withOverviewInventoryCoverage;
function init_inventoryCoverage() {
	return (init_inventoryCoverage = __esmMin((() => {
		init_isRecord();
		inventoryDiscoveryCoverageSchema = z.literal("unknown");
		overviewInventoryCoverageSchema = z.strictObject({
			scope: z.literal("provider_inventory"),
			discovery_coverage: inventoryDiscoveryCoverageSchema
		});
		withOverviewInventoryCoverage = (overview) => isRecord(overview) ? {
			...overview,
			inventory_coverage: {
				scope: "provider_inventory",
				discovery_coverage: "unknown"
			}
		} : overview;
	})))();
}

// dist/domain/analysisView/artifactInventoryViewCaveats.js
var ARTIFACT_INVENTORY_VIEW_CAVEATS;
function init_artifactInventoryViewCaveats() {
	return (init_artifactInventoryViewCaveats = __esmMin((() => {
		ARTIFACT_INVENTORY_VIEW_CAVEATS = Object.freeze({
			unknownTraversal: "Producer traversal coverage is unknown; missing matches do not prove source absence.",
			unknownContentHashes: "Content hashes are unknown for some recorded files; missing node IDs do not prove content absence."
		});
	})))();
}

// dist/domain/analysisView/inventoryPathGlob.js
var inventoryPathGlobSchema, matchSegment, compileInventoryPathGlob;
function init_inventoryPathGlob() {
	return (init_inventoryPathGlob = __esmMin((() => {
		inventoryPathGlobSchema = z.string().min(1).refine((glob) => glob.split("/").every((segment) => segment !== "" && (segment === "**" || !segment.includes("**"))), "Expected a relative glob without empty segments; ** must be a whole segment");
		matchSegment = (pattern, text) => {
			let at = 0;
			let cursor = 0;
			let star = -1;
			let resume = 0;
			while (cursor < text.length) {
				const token = pattern[at];
				if (token === "*") {
					star = at++;
					resume = cursor;
				} else if (token !== undefined && (token === "?" || token === text[cursor])) {
					at++;
					cursor++;
				} else if (star >= 0) {
					at = star + 1;
					cursor = ++resume;
				} else return false;
			}
			while (pattern[at] === "*") at++;
			return at === pattern.length;
		};
		compileInventoryPathGlob = (glob) => {
			if (glob === "**") return () => true;
			if (!glob.includes("*") && !glob.includes("?")) return (path) => path === glob;
			const segments = glob.split("/").map((segment) => {
				if (segment === "**") return segment;
				if (!segment.includes("*") && !segment.includes("?")) return (part) => part === segment;
				const pattern = Array.from(segment);
				return (part) => matchSegment(pattern, Array.from(part));
			});
			const name = segments[1];
			if (segments.length === 2 && segments[0] === "**" && typeof name === "function") return (path) => name(path.slice(path.lastIndexOf("/") + 1));
			return (path) => {
				const parts = path.split("/");
				let patternIndex = 0;
				let pathIndex = 0;
				let globstar = -1;
				let resume = 0;
				while (pathIndex < parts.length) {
					const segment = segments[patternIndex];
					if (segment === "**") {
						if (patternIndex === segments.length - 1) return true;
						globstar = patternIndex++;
						resume = pathIndex;
					} else if (segment?.(parts[pathIndex]) === true) {
						patternIndex++;
						pathIndex++;
					} else if (globstar >= 0) {
						patternIndex = globstar + 1;
						pathIndex = ++resume;
					} else return false;
				}
				return patternIndex === segments.length;
			};
		};
	})))();
}

// dist/domain/analysisView/androidOtaPayloadSummary.js
var androidOtaPayloadSummaryMetadataSchema, summarizeAndroidOtaPayload;
function init_androidOtaPayloadSummary() {
	return (init_androidOtaPayloadSummary = __esmMin((() => {
		init_androidAndSystemMetadata();
		init_primitives();
		androidOtaPayloadSummaryMetadataSchema = androidOtaPayloadMetadataSchema.omit({
			partitions: true,
			dynamic_partition_groups: true,
			apex_info: true
		}).extend({
			kind: z.literal("android-ota-payload-summary"),
			partition_count: uint32,
			extractable_partition_count: uint32,
			dynamic_partition_group_count: uint32,
			apex_info_count: uint32
		});
		summarizeAndroidOtaPayload = (metadata) => {
			const { partitions, dynamic_partition_groups, apex_info, ...rest } = metadata;
			return {
				...rest,
				kind: "android-ota-payload-summary",
				partition_count: partitions.length,
				extractable_partition_count: partitions.filter(({ extractable }) => extractable).length,
				dynamic_partition_group_count: dynamic_partition_groups.length,
				apex_info_count: apex_info.length
			};
		};
	})))();
}

// dist/domain/analysisView/androidVbmetaSummary.js
var androidVbmetaSummaryMetadataSchema, summarizeAndroidVbmeta;
function init_androidVbmetaSummary() {
	return (init_androidVbmetaSummary = __esmMin((() => {
		init_androidAndSystemMetadata();
		init_primitives();
		androidVbmetaSummaryMetadataSchema = androidVbmetaMetadataSchema.omit({ descriptors: true }).extend({
			kind: z.literal("android-vbmeta-summary"),
			descriptor_count: uint32,
			property_count: uint32,
			hashtree_count: uint32,
			hash_count: uint32,
			kernel_cmdline_count: uint32,
			chain_partition_count: uint32,
			unknown_count: uint32
		});
		summarizeAndroidVbmeta = (metadata) => {
			const { descriptors, ...rest } = metadata;
			const counts = {
				PROPERTY: 0,
				HASHTREE: 0,
				HASH: 0,
				KERNEL_CMDLINE: 0,
				CHAIN_PARTITION: 0,
				UNKNOWN: 0
			};
			for (const descriptor of descriptors) counts[descriptor.tag_name] += 1;
			return {
				...rest,
				kind: "android-vbmeta-summary",
				descriptor_count: descriptors.length,
				property_count: counts.PROPERTY,
				hashtree_count: counts.HASHTREE,
				hash_count: counts.HASH,
				kernel_cmdline_count: counts.KERNEL_CMDLINE,
				chain_partition_count: counts.CHAIN_PARTITION,
				unknown_count: counts.UNKNOWN
			};
		};
	})))();
}

// dist/domain/analysisView/mcubootSummary.js
var MCUBOOT_SUMMARY_SAMPLE_LIMIT, mcubootSummaryMetadataSchema, summarizeMcuboot;
function init_mcubootSummary() {
	return (init_mcubootSummary = __esmMin((() => {
		init_boundedList();
		init_firmwareMetadata();
		init_primitives();
		MCUBOOT_SUMMARY_SAMPLE_LIMIT = 8;
		mcubootSummaryMetadataSchema = mcubootMetadataSchema.omit({
			encryption_tlvs: true,
			digests: true,
			signatures: true,
			dependencies: true,
			tlv_records: true,
			omitted_tlv_records: true
		}).extend({
			kind: z.literal("mcuboot-summary"),
			encryption_tlv_types: z.array(z.string()).max(4),
			digest_count: offset$2,
			valid_digest_count: offset$2,
			invalid_digest_count: offset$2,
			signature_count: offset$2,
			dependency_count: offset$2,
			tlv_record_count: offset$2,
			digests_sample: z.array(mcubootMetadataSchema.shape.digests.element).max(8),
			omitted_digests: offset$2,
			signatures_sample: z.array(mcubootMetadataSchema.shape.signatures.element).max(8),
			omitted_signatures: offset$2,
			dependencies_sample: z.array(mcubootMetadataSchema.shape.dependencies.element).max(8),
			omitted_dependencies: offset$2
		});
		summarizeMcuboot = (metadata) => {
			const { encryption_tlvs, digests, signatures, dependencies, tlv_records, omitted_tlv_records, ...rest } = metadata;
			let validDigests = 0;
			let invalidDigests = 0;
			for (const d of digests) {
				if (d.status === "valid") validDigests += 1;
				else if (d.status === "invalid") invalidDigests += 1;
			}
			const digestWindow = boundedList(digests, 8);
			const signatureWindow = boundedList(signatures, 8);
			const dependencyWindow = boundedList(dependencies, 8);
			return {
				...rest,
				kind: "mcuboot-summary",
				encryption_tlv_types: [...new Set(encryption_tlvs)],
				digest_count: digests.length,
				valid_digest_count: validDigests,
				invalid_digest_count: invalidDigests,
				signature_count: signatures.length,
				dependency_count: dependencies.length,
				tlv_record_count: tlv_records.length + omitted_tlv_records,
				digests_sample: [...digestWindow.items],
				omitted_digests: digestWindow.omitted,
				signatures_sample: [...signatureWindow.items],
				omitted_signatures: signatureWindow.omitted,
				dependencies_sample: [...dependencyWindow.items],
				omitted_dependencies: dependencyWindow.omitted
			};
		};
	})))();
}

// dist/domain/analysisView/ubiImageSummary.js
var ubiImageSummaryMetadataSchema, summarizeUbiImage;
function init_ubiImageSummary() {
	return (init_ubiImageSummary = __esmMin((() => {
		init_firmwareMetadata();
		init_primitives();
		ubiImageSummaryMetadataSchema = ubiImageMetadataSchema.omit({ volumes: true }).extend({
			kind: z.literal("ubi-image-summary"),
			volume_count: uint32,
			extractable_volume_count: uint32
		});
		summarizeUbiImage = (metadata) => {
			const { volumes, ...rest } = metadata;
			let extractableVolumeCount = 0;
			for (const volume of volumes) if (volume.extractable) extractableVolumeCount += 1;
			return {
				...rest,
				kind: "ubi-image-summary",
				volume_count: volumes.length,
				extractable_volume_count: extractableVolumeCount
			};
		};
	})))();
}

// dist/domain/analysisView/espFlashImageSummary.js
var espImageSummarySchema, espFlashImageSummaryMetadataSchema, summarizeDescriptor, summarizeImage, summarizeSlot, summaryRootMetadata;
function init_espFlashImageSummary() {
	return (init_espFlashImageSummary = __esmMin((() => {
		init_firmwareMetadata();
		init_primitives();
		init_androidOtaPayloadSummary();
		init_androidVbmetaSummary();
		init_mcubootSummary();
		init_ubiImageSummary();
		espImageSummarySchema = z.strictObject({
			status: espFlashImageFactsSchema.shape.status,
			chip: espImageMetadataSchema.shape.chip.unwrap().shape.target.nullable(),
			entry_addr: uint32.nullable(),
			segment_count: uint8.nullable(),
			load_ranges: z.array(z.strictObject({
				address: uint32,
				length: uint32,
				classification: espImageSegmentMetadataSchema.shape.classification.exclude(["not-loaded"])
			})),
			signature_block_count: uint8,
			descriptor: z.discriminatedUnion("kind", [espAppDescriptorSchema.pick({
				kind: true,
				project_name: true,
				version: true,
				idf_ver: true,
				secure_version: true,
				app_elf_sha256: true
			}), espBootloaderDescriptorSchema.pick({
				kind: true,
				version: true,
				idf_ver: true,
				secure_version: true
			})]).nullable(),
			checksum: espImageMetadataSchema.shape.checksum.shape.status.nullable(),
			appended_sha256: espImageMetadataSchema.shape.appended_sha256.shape.status.nullable(),
			coverage: espFlashImageFactsSchema.shape.coverage,
			limitations: z.array(z.string())
		});
		espFlashImageSummaryMetadataSchema = espFlashImageMetadataSchema.extend({
			kind: z.literal("esp-flash-image-summary"),
			bootloader: espFlashImageMetadataSchema.shape.bootloader.unwrap().omit({ facts: true }).extend({ summary: espImageSummarySchema }).nullable(),
			apps: z.array(espFlashImageMetadataSchema.shape.apps.element.omit({ facts: true }).extend({ summary: espImageSummarySchema }))
		});
		summarizeDescriptor = (descriptor) => {
			if (descriptor === null) return null;
			const { kind, version, idf_ver, secure_version } = descriptor;
			return kind === "app" ? {
				kind,
				project_name: descriptor.project_name,
				version,
				idf_ver,
				secure_version,
				app_elf_sha256: descriptor.app_elf_sha256
			} : {
				kind,
				version,
				idf_ver,
				secure_version
			};
		};
		summarizeImage = (facts) => ({
			status: facts.status,
			chip: facts.image?.chip?.target ?? null,
			entry_addr: facts.image?.header.entry_addr ?? null,
			segment_count: facts.image?.header.segment_count ?? null,
			load_ranges: facts.segments.flatMap(({ load_addr: address, data_len: length, classification }) => classification === "not-loaded" ? [] : [{
				address,
				length,
				classification
			}]),
			signature_block_count: facts.signature_blocks.length,
			descriptor: summarizeDescriptor(facts.image?.descriptor ?? null),
			checksum: facts.image?.checksum.status ?? null,
			appended_sha256: facts.image?.appended_sha256.status ?? null,
			coverage: facts.coverage,
			limitations: [...facts.limitations]
		});
		summarizeSlot = ({ facts, ...slot }) => ({
			...slot,
			summary: summarizeImage(facts)
		});
		summaryRootMetadata = (metadata) => {
			if (metadata.kind === "android-ota-payload") return summarizeAndroidOtaPayload(metadata);
			if (metadata.kind === "android-vbmeta") return summarizeAndroidVbmeta(metadata);
			if (metadata.kind === "mcuboot") return summarizeMcuboot(metadata);
			if (metadata.kind === "ubi-image") return summarizeUbiImage(metadata);
			if (metadata.kind !== "esp-flash-image") return metadata;
			const { bootloader, apps, ...rest } = metadata;
			return {
				...rest,
				kind: "esp-flash-image-summary",
				bootloader: bootloader === null ? null : summarizeSlot(bootloader),
				apps: apps.map(summarizeSlot)
			};
		};
	})))();
}

// dist/domain/analysisView/artifactInventoryView.js
var page$4, artifactInventoryViewRequestSchema, artifactInventoryItemsSchema, FORMAT_RECORD_HEADER_TOTALS, INVENTORY_SOURCE_REQUIRED, formatRecordPageSource, artifactInventorySummarySchema, invalidInventorySource, checkedSources, parseSource, parseSourceUncached, sourceFailure, projectArtifactInventoryView, sizeOrder, inventoryCounts, occurrenceIndices, indicesForValues, identityIndex, occurrenceGroups, exactCandidates, nodeIndices, selectFields, selectOccurrenceFields;
function init_artifactInventoryView() {
	return (init_artifactInventoryView = __esmMin((() => {
		init_analysisViewBase();
		init_analysisViewErrors();
		init_viewParentIdentity();
		init_appendToMapList();
		init_artifactGraph();
		init_artifactInspection();
		init_artifactFormatMetadata();
		init_digests();
		init_localPath();
		init_immutableJson();
		init_artifactReaderLimits();
		init_canonicalOrdering();
		init_result();
		init_artifactInventoryEvidence();
		init_selectViewRows();
		init_byteBoundedViewRows();
		init_analysisViewShape();
		init_analysisViewParent();
		init_artifactInventoryViewCaveats();
		init_inventoryPathGlob();
		init_androidOtaPayloadSummary();
		init_androidVbmetaSummary();
		init_mcubootSummary();
		init_ubiImageSummary();
		init_androidAndSystemMetadata();
		init_espFlashImageSummary();
		page$4 = {
			kind: z.literal("inventory"),
			offset: z.number().int().nonnegative().default(0),
			limit: z.number().int().positive().default(64)
		};
		artifactInventoryViewRequestSchema = z.discriminatedUnion("collection", [
			z.strictObject({
				...page$4,
				collection: z.literal("occurrences"),
				occurrence_ids: z.array(prefixedDigestSchema("occ")).optional(),
				logical_paths: z.array(z.string()).optional(),
				entry_kinds: z.array(artifactOccurrenceSchema.shape.entry_kind).optional(),
				artifact_kinds: z.array(artifactOccurrenceSchema.shape.artifact_kind).optional().describe("Exact recognized artifact kinds, e.g. [\"native-addon\"]; [] matches none. Unrecognized bytes keep kind unknown."),
				path_globs: z.array(inventoryPathGlobSchema).optional().describe("Whole-path globs over recorded logical paths, any of which may match: * and ? stay within one segment, a ** segment spans segments, e.g. [\"lib/*/*.so\"], [\"META-INF/*\"], [\"*\"] for root entries, [\"assets/**\"] for everything below; [] matches none. \".\" names the container itself and never matches."),
				order_by: z.strictObject({
					field: z.enum(["declared_size", "compressed_size"]),
					direction: z.enum(["ascending", "descending"])
				}).optional().describe("Order selected rows by size before paging; unknown sizes come last and ties keep inventory order. Omit for inventory order. The container itself (\".\") is a sized row; add path_globs [\"**\"] to rank only its entries."),
				fields: z.array(artifactOccurrenceSchema.keyof()).optional()
			}),
			z.strictObject({
				...page$4,
				collection: z.literal("nodes"),
				artifact_ids: z.array(prefixedDigestSchema("art")).optional(),
				fields: z.array(artifactNodeSchema.keyof()).optional()
			}),
			z.strictObject({
				...page$4,
				collection: z.enum(["edges", "integrity_contradictions"])
			}),
			z.strictObject({
				...page$4,
				collection: z.literal("format_record_headers").describe("Per-record headers of the root artifact past its inline window (systemd journal object headers)."),
				artifact_path: absoluteLocalPathStringSchema.describe("Absolute local path of the inventoried root file to re-read for this page; it must still match the inventory's root digest. Evidence never selects the file.")
			})
		]);
		artifactInventoryItemsSchema = z.array(z.union([
			artifactNodeSchema.partial().required({ artifact_id: true }).strict(),
			artifactOccurrenceSchema.partial().required({
				occurrence_id: true,
				artifact_id: true,
				parent_occurrence_id: true
			}).strict(),
			artifactEdgeSchema,
			integrityContradictionSchema,
			systemdJournalObjectHeaderSchema
		]));
		FORMAT_RECORD_HEADER_TOTALS = { "systemd-journal": (metadata) => metadata.kind === "systemd-journal" ? metadata.object_count : null };
		INVENTORY_SOURCE_REQUIRED = "Inventory views require inventory_artifact or inspect_artifact Evidence.";
		formatRecordPageSource = (parent) => {
			const operation = parent.operation;
			if (operation !== "inventory_artifact" && operation !== "inspect_artifact") return invalidInventorySource(INVENTORY_SOURCE_REQUIRED);
			const parsed = parseSource(parent);
			if (!parsed.ok) return parsed;
			const { inventory: { manifest }, rootMetadata: metadata } = parsed.value;
			const total = metadata === null ? null : FORMAT_RECORD_HEADER_TOTALS[manifest.root_format]?.(metadata) ?? null;
			if (total === null) return invalidAnalysisView(`format_record_headers pages per-record headers of a root artifact that retains them; ${manifest.root_format} inventory declares none.`);
			return ok({
				format: manifest.root_format,
				sha256: manifest.root_sha256,
				total
			});
		};
		artifactInventorySummarySchema = z.strictObject({
			effective_limits: artifactReaderLimitsSchema.exactOptional(),
			source_coverage: artifactInventoryCoverageSchema.exactOptional(),
			available_hash_status_counts: z.strictObject({
				verified: z.number().int().nonnegative(),
				mismatched: z.number().int().nonnegative(),
				unavailable: z.number().int().nonnegative(),
				"not-hashed": z.number().int().nonnegative()
			}).exactOptional(),
			manifest: artifactGraphManifestSchema,
			root_format_metadata: z.union([
				artifactFormatMetadataSchema,
				espFlashImageSummaryMetadataSchema,
				androidOtaPayloadSummaryMetadataSchema,
				androidVbmetaSummaryMetadataSchema,
				mcubootSummaryMetadataSchema,
				ubiImageSummaryMetadataSchema
			]).exactOptional(),
			available_counts: z.strictObject({
				nodes: z.number().int().nonnegative(),
				occurrences: z.number().int().nonnegative(),
				edges: z.number().int().nonnegative(),
				integrity_contradictions: z.number().int().nonnegative()
			}),
			observed_entry_kind_counts: z.strictObject({
				file: z.number().int().nonnegative(),
				directory: z.number().int().nonnegative(),
				symlink: z.number().int().nonnegative(),
				slice: z.number().int().nonnegative(),
				metadata: z.number().int().nonnegative().exactOptional()
			}),
			source_complete: z.boolean(),
			inventory_evidence_ids: z.array(prefixedDigestSchema("ev")).min(1),
			inspection: z.strictObject({
				coverage: artifactInspectionResultSchema.shape.coverage,
				unexplored_branches: artifactInspectionResultSchema.shape.unexplored_branches
			}).nullable(),
			limitation_count: z.number().int().nonnegative()
		});
		invalidInventorySource = (message) => err(analysisViewInputError([{
			path: ["source"],
			reason: "invalid_value",
			message
		}]));
		checkedSources = new WeakMap();
		parseSource = (parent) => {
			const key = parent.normalizedResult;
			const reusable = parent.sealedResult === true && typeof key === "object" && key !== null && isImmutableJsonSnapshot(key);
			const cached = reusable ? checkedSources.get(key) : undefined;
			if (cached !== undefined && cached.operation === parent.operation) {
				try {
					validateArtifactInventorySubject(parent.subject, {
						manifest: cached.source.inventory.manifest,
						root_digest: cached.source.inventory.rootDigest
					});
				} catch (cause) {
					return sourceFailure(parent.normalizedResult, cause);
				}
				return ok(cached.source);
			}
			const parsed = parseSourceUncached(parent);
			if (parsed.ok && reusable) checkedSources.set(key, {
				operation: parent.operation,
				source: parsed.value
			});
			return parsed;
		};
		parseSourceUncached = (parent) => {
			try {
				const { normalizedResult, subject, operation } = parent;
				const source = operation === "inventory_artifact" ? {
					inventory: parseArtifactInventoryResult(normalizedResult, subject),
					evidenceIds: [],
					inspection: null
				} : parseArtifactInspectionInventoryResult(normalizedResult, subject);
				const rootMetadata = artifactRootOccurrence(source.inventory)?.format_metadata ?? null;
				return ok({
					...source,
					rootMetadata
				});
			} catch (cause) {
				return sourceFailure(parent.normalizedResult, cause);
			}
		};
		sourceFailure = (input, cause) => {
			if (cause instanceof z.ZodError) return err(analysisViewResultInputError(input, cause));
			if (!(cause instanceof ArtifactInventoryValidationError)) throw cause;
			return invalidInventorySource(cause.message);
		};
		projectArtifactInventoryView = (parent, view) => {
			const operation = parent.operation;
			if (operation !== "inventory_artifact" && operation !== "inspect_artifact") return invalidInventorySource(INVENTORY_SOURCE_REQUIRED);
			if (view.kind !== "summary" && view.kind !== "inventory") return invalidAnalysisView("Artifact Evidence supports summary and inventory views.");
			assertOwnedView(view, "summary", "inventory");
			const parsed = parseSource(parent);
			if (!parsed.ok) return parsed;
			const source = parsed.value;
			const { inventory, inspection, rootMetadata } = source;
			const evidenceIds = inspection === null ? [parent.evidenceId] : source.evidenceIds;
			const sourceCoverage = { source_coverage: inventory.coverage };
			const includeHashCounts = view.kind === "inventory" || inventory.manifest.root_format === "godot-pck" || inventory.manifest.root_format === "unityfs" || inventory.manifest.root_format === "wxapkg" || inventory.manifest.root_format === "iso9660" || inventory.manifest.root_format === "tar" || inventory.manifest.root_format === "ar" || inventory.manifest.root_format === "dotnet-resources" || inventory.manifest.root_format === "nso" || inventory.manifest.root_format === "nro" || inventory.manifest.root_format === "pyinstaller" || inventory.manifest.root_format === "node-sea" || inventory.manifest.root_format === "intel-hex" || inventory.manifest.root_format === "srec" || inventory.manifest.root_format === "esp-image" || inventory.manifest.root_format === "uf2" || inventory.manifest.root_format === "dfuse" || inventory.manifest.root_format === "amiga-hunk" || inventory.manifest.root_format === "bflt" || inventory.manifest.root_format === "esp-flash-image" || inventory.manifest.root_format === "fit" || inventory.manifest.root_format === "swf" || inventory.manifest.root_format === "mcuboot" || inventory.manifest.root_format === "game-boy-rom" || inventory.manifest.root_format === "gba-rom" || inventory.manifest.root_format === "nds" || inventory.manifest.root_format === "lua-bytecode" || inventory.manifest.root_format === "mega-drive-rom" || inventory.manifest.root_format === "n64-rom" || inventory.manifest.root_format === "psx-exe" || inventory.manifest.root_format === "qualcomm-mbn" || inventory.manifest.root_format === "apple-img4" || inventory.manifest.root_format === "mql-program" || inventory.manifest.root_format === "esp8266-image" || inventory.manifest.root_format === "android-ota-payload" || inventory.manifest.root_format === "android-vbmeta" || inventory.manifest.root_format === "android-dtbo" || inventory.manifest.root_format === "android-sparse-image" || inventory.manifest.root_format === "ubi-image" || inventory.manifest.root_format === "romfs";
			const counts = inventoryCounts(source);
			const limitations = uniqueSorted([
				...parent.limitations,
				...inventory.limitations,
				...inspection?.limitations ?? []
			]);
			const shared = {
				...viewParentIdentity(parent, operation),
				artifact: {
					path: parent.artifact?.path ?? "",
					sha256: inventory.manifest.root_sha256
				},
				limitations,
				unknowns: [
					"Inventory does not establish application runtime behavior or complete format-specific analysis.",
					...inventory.coverage.status === "unknown" ? [ARTIFACT_INVENTORY_VIEW_CAVEATS.unknownTraversal] : [],
					...counts.hashes.unavailable > 0 || counts.hashes["not-hashed"] > 0 ? [ARTIFACT_INVENTORY_VIEW_CAVEATS.unknownContentHashes] : [],
					...inventory.complete ? [] : ["Parent inventory is partial; counts and exhausted pages cover only available records. Missing matches do not establish absence."]
				]
			};
			if (view.kind === "summary") {
				const examined = inventory.nodes.length + inventory.occurrences.length + inventory.edges.length;
				return completeSummaryView(shared, view, {
					...inventory.effectiveLimits === undefined ? {} : { effective_limits: inventory.effectiveLimits },
					manifest: inventory.manifest,
					available_counts: {
						nodes: inventory.nodes.length,
						occurrences: inventory.occurrences.length,
						edges: inventory.edges.length,
						integrity_contradictions: inventory.integrityContradictions.length
					},
					observed_entry_kind_counts: {
						file: counts.kinds.file,
						directory: counts.kinds.directory,
						symlink: counts.kinds.symlink,
						slice: counts.kinds.slice,
						...counts.kinds.metadata === 0 ? {} : { metadata: counts.kinds.metadata }
					},
					...includeHashCounts ? { available_hash_status_counts: counts.hashes } : {},
					source_complete: inventory.complete,
					...sourceCoverage,
					inventory_evidence_ids: [...evidenceIds],
					...rootMetadata === null ? {} : { root_format_metadata: summaryRootMetadata(rootMetadata) },
					inspection: inspection === null ? null : {
						coverage: inspection.coverage,
						unexplored_branches: inspection.unexplored_branches
					},
					limitation_count: limitations.length
				}, examined);
			}
			const pageDetails = {
				manifest: inventory.manifest,
				inventory_evidence_ids: [...evidenceIds],
				source_complete: inventory.complete,
				...sourceCoverage
			};
			const pageContext = {
				kind: "inventory",
				view,
				...pageDetails,
				...shared
			};
			const inventoryPage = (page) => selectedReportView(shared, view, {
				...pageDetails,
				...page.byte_limited ? { byte_limited: true } : {}
			}, page);
			if (view.collection === "format_record_headers") {
				const page = parent.formatRecordPage;
				if (page === undefined) return invalidAnalysisView("format_record_headers pages are read from the inventoried root file; this source cannot reopen it.");
				return inventoryPage({
					rows: [...page.items],
					total: page.total
				});
			}
			const owner = byteBoundedItemsPageOwner(parent.evidenceId, view.collection, pageContext);
			const deliverRows = (rows, project, candidateIndices) => {
				const selection = {
					matches: undefined,
					project,
					candidateIndices
				};
				const page = selectByteBoundedViewRows(rows, view, selection, owner);
				if (page.ok) return inventoryPage(page.value);
				const single = {
					...view,
					limit: 1
				};
				return inventoryPage(selectViewRows(rows, single, undefined, project, candidateIndices));
			};
			if (view.collection === "occurrences") {
				const rows = inventory.occurrences;
				const selected = occurrenceIndices(source, view);
				const indices = view.order_by === undefined ? selected : sizeOrder(rows, selected, view.order_by);
				const { fields } = view;
				return deliverRows(rows, (row) => selectOccurrenceFields(row, fields), indices);
			}
			if (view.collection === "nodes") {
				const { fields } = view;
				return deliverRows(inventory.nodes, (row) => fields === undefined ? row : {
					...selectFields(row, fields),
					artifact_id: row.artifact_id
				}, nodeIndices(source, view.artifact_ids));
			}
			return view.collection === "edges" ? deliverRows(inventory.edges, (row) => row) : deliverRows(inventory.integrityContradictions, (row) => row);
		};
		sizeOrder = (rows, selected, order) => {
			const sign = order.direction === "ascending" ? 1 : -1;
			return (selected ?? rows.map((_, index) => index)).sort((left, right) => {
				const a = rows[left][order.field];
				const b = rows[right][order.field];
				if (a === b) return left - right;
				if (a === null) return 1;
				if (b === null) return -1;
				return (a - b) * sign;
			});
		};
		inventoryCounts = (source) => {
			if (source.counts !== undefined) return source.counts;
			const kinds = {
				file: 0,
				directory: 0,
				symlink: 0,
				slice: 0,
				metadata: 0
			};
			const hashes = {
				verified: 0,
				mismatched: 0,
				unavailable: 0,
				"not-hashed": 0
			};
			for (const occurrence of source.inventory.occurrences) {
				kinds[occurrence.entry_kind]++;
				if (occurrence.entry_kind === "file" || occurrence.entry_kind === "slice") hashes[occurrence.hash_status]++;
			}
			source.counts = Object.freeze({
				kinds: Object.freeze(kinds),
				hashes: Object.freeze(hashes)
			});
			return source.counts;
		};
		occurrenceIndices = (source, view) => {
			const selectors = [
				view.occurrence_ids,
				view.logical_paths,
				view.entry_kinds,
				view.artifact_kinds,
				view.path_globs
			];
			if (selectors.every((selector) => selector === undefined)) return undefined;
			if (selectors.some((selector) => selector?.length === 0)) return [];
			const rows = source.inventory.occurrences;
			const matchesFields = matchingViewFields([
				["logical_path", view.logical_paths],
				["entry_kind", view.entry_kinds],
				["artifact_kind", view.artifact_kinds]
			]);
			const globs = view.path_globs?.map(compileInventoryPathGlob);
			return exactCandidates(source, view).filter((index) => {
				const row = rows[index];
				return matchesFields?.(row) !== false && (globs === undefined || row.logical_path !== "." && globs.some((glob) => glob(row.logical_path)));
			}).sort((left, right) => left - right);
		};
		indicesForValues = (values, index) => [...new Set(values)].flatMap((value) => index.get(value) ?? []);
		identityIndex = (rows, identity) => {
			const lookup = new Map();
			for (let index = 0; index < rows.length; index++) lookup.set(identity(rows[index]), index);
			return lookup;
		};
		occurrenceGroups = (rows, key) => {
			const lookup = new Map();
			for (let index = 0; index < rows.length; index++) appendToMapList(lookup, rows[index][key], index);
			return lookup;
		};
		exactCandidates = (source, view) => {
			const rows = source.inventory.occurrences;
			if (view.occurrence_ids !== undefined) {
				source.byId ??= identityIndex(rows, (row) => row.occurrence_id);
				return indicesForValues(view.occurrence_ids, source.byId);
			}
			if (view.logical_paths !== undefined) {
				source.byPath ??= occurrenceGroups(rows, "logical_path");
				return indicesForValues(view.logical_paths, source.byPath);
			}
			if (view.entry_kinds !== undefined) {
				source.byKind ??= occurrenceGroups(rows, "entry_kind");
				return indicesForValues(view.entry_kinds, source.byKind);
			}
			return rows.map((_, index) => index);
		};
		nodeIndices = (source, ids) => {
			if (ids === undefined) return undefined;
			if (ids.length === 0) return [];
			const byId = source.nodeIndex ??= identityIndex(source.inventory.nodes, (row) => row.artifact_id);
			return indicesForValues(ids, byId).sort((left, right) => left - right);
		};
		selectFields = (row, fields) => {
			const selected = {};
			for (const field of fields) {
				const value = row[field];
				if (value !== undefined) selected[field] = value;
			}
			return selected;
		};
		selectOccurrenceFields = (row, fields) => fields === undefined ? row : {
			...selectFields(row, fields),
			...fields.includes("relationship_coverage") ? { relationship_coverage: artifactOccurrenceRelationshipCoverage(row) } : {},
			occurrence_id: row.occurrence_id,
			artifact_id: row.artifact_id,
			parent_occurrence_id: row.parent_occurrence_id
		};
	})))();
}

// dist/domain/analysisView/summarySchemas/artifactInventorySummarySchema.js
var artifactInventorySummaryViewResultSchema;
function init_artifactInventorySummarySchema() {
	return (init_artifactInventorySummarySchema = __esmMin((() => {
		init_analysisViewBase();
		init_artifactInventoryView();
		artifactInventorySummaryViewResultSchema = z.strictObject({
			...summaryViewResultBase,
			parent_operation: z.enum(["inspect_artifact", "inventory_artifact"]),
			summary: artifactInventorySummarySchema
		});
	})))();
}

// dist/domain/native/batchDecompile.js
var batchProcedureIdentitySchema, batchSelectorSchema, batchItemLimitationsSchema, batchDecompileItemSchema, batchDecompileResultSchema;
function init_batchDecompile() {
	return (init_batchDecompile = __esmMin((() => {
		init_analysisErrorProjectionSchema();
		init_pseudocodeAbsence();
		batchProcedureIdentitySchema = z.discriminatedUnion("status", [z.object({
			status: z.literal("resolved"),
			address: z.string().min(1).describe("Observed canonical procedure entry."),
			name: z.string().nullable().describe("Provider's entry label, or null when unavailable."),
			name_error: analysisErrorProjectionSchema.exactOptional()
		}), z.object({
			status: z.literal("unknown"),
			error: analysisErrorProjectionSchema
		})]);
		batchSelectorSchema = z.string().describe("Original caller-selected symbol or address.");
		batchItemLimitationsSchema = z.array(z.string()).exactOptional().describe("Caveats of this item's own provider observation, including any reason the provider reported when it supplied no pseudocode.");
		batchDecompileItemSchema = z.discriminatedUnion("status", [
			z.object({
				address: batchSelectorSchema,
				procedure: batchProcedureIdentitySchema,
				status: z.literal("ok"),
				pseudocode: z.string().min(1),
				limitations: batchItemLimitationsSchema
			}),
			z.object({
				address: batchSelectorSchema,
				procedure: batchProcedureIdentitySchema,
				status: z.literal("unavailable"),
				reason: z.literal("no_pseudocode"),
				pseudocode_absence: pseudocodeAbsenceSchema.exactOptional().describe("The provider's reported reason for null pseudocode."),
				limitations: batchItemLimitationsSchema
			}),
			z.object({
				address: batchSelectorSchema,
				procedure: batchProcedureIdentitySchema,
				status: z.literal("error"),
				error: analysisErrorProjectionSchema,
				limitations: batchItemLimitationsSchema
			})
		]);
		batchDecompileResultSchema = z.object({
			items: z.array(batchDecompileItemSchema),
			total: z.int().min(0),
			succeeded: z.int().min(0),
			failed: z.int().min(0)
		});
	})))();
}

// dist/domain/analysisView/batchDecompileView.js
var OPERATION, offset$1, itemsRequestSchema, pseudocodeRequestSchema, batchDecompileViewRequestSchema, itemIdentity, batchDecompileRowSchema, batchDecompileViewContextSchema, batchDecompileSummarySchema, batchDecompileViewCollections, upstreamProfileSchema, decompilingProvider, batchContext, summarizeBatch, itemRow, pseudocodeRefusal, projectBatchDecompileView, deliveredPageSchema, smallerBatchDecompileSelection;
function init_batchDecompileView() {
	return (init_batchDecompileView = __esmMin((() => {
		init_analysisViewBase();
		init_byteBoundedViewRows();
		init_viewParentIdentity();
		init_analysisProfile();
		init_digests();
		init_pseudocodeAbsence();
		init_evidence();
		init_batchDecompile();
		init_analysisErrorProjectionSchema();
		init_result();
		init_analysisViewCoverage();
		init_analysisViewErrors();
		init_analysisViewParent();
		init_analysisViewText();
		init_selectViewRows();
		OPERATION = "batch_decompile";
		offset$1 = z.int().nonnegative().default(0);
		itemsRequestSchema = z.strictObject({
			kind: z.literal("batch-decompile"),
			collection: z.literal("items"),
			offset: offset$1,
			limit: z.int().positive().default(64),
			where: z.strictObject({
				indices: z.array(z.int().nonnegative()).optional().describe("Exact zero-based positions in the original batch, which keep duplicate selectors distinct. Omitted selects all; [] selects none."),
				addresses: z.array(z.string()).optional().describe("Exact caller-selected symbols or addresses as submitted. Omitted selects all; [] selects none."),
				procedure_addresses: z.array(z.string()).optional().describe("Exact observed canonical entries. An item with unknown procedure identity never matches. Omitted selects all; [] selects none."),
				statuses: z.array(z.enum([
					"ok",
					"unavailable",
					"error"
				])).optional().describe("Item outcomes. Omitted selects all; [] selects none.")
			}).default({}),
			include_pseudocode: z.boolean().default(false).describe("Opt into each selected successful item's complete pseudocode. Otherwise rows report pseudocode_code_units only.")
		});
		pseudocodeRequestSchema = z.strictObject({
			kind: z.literal("batch-decompile"),
			collection: z.literal("pseudocode"),
			index: z.int().nonnegative().describe("Exact item position from a row."),
			offset: offset$1.describe("UTF-16 code-unit offset into this item's text."),
			limit: z.int().positive().default(16384).describe("UTF-16 code units in this page. A page size only: coverage reports the complete body and the next offset.")
		});
		batchDecompileViewRequestSchema = z.discriminatedUnion("collection", [itemsRequestSchema, pseudocodeRequestSchema]);
		itemIdentity = {
			index: z.int().nonnegative().describe("Position in the original batch."),
			address: z.string().describe("Original caller-selected symbol or address."),
			procedure: batchProcedureIdentitySchema
		};
		batchDecompileRowSchema = z.discriminatedUnion("status", [
			z.strictObject({
				...itemIdentity,
				status: z.literal("ok"),
				pseudocode_code_units: z.int().positive(),
				pseudocode: z.string().min(1).exactOptional(),
				limitations: batchItemLimitationsSchema
			}),
			z.strictObject({
				...itemIdentity,
				status: z.literal("unavailable"),
				reason: z.literal("no_pseudocode"),
				pseudocode_absence: pseudocodeAbsenceSchema.exactOptional(),
				limitations: batchItemLimitationsSchema
			}),
			z.strictObject({
				...itemIdentity,
				status: z.literal("error"),
				error: analysisErrorProjectionSchema,
				limitations: batchItemLimitationsSchema
			})
		]);
		batchDecompileViewContextSchema = z.strictObject({
			batch: z.strictObject({
				total: z.int().nonnegative(),
				succeeded: z.int().nonnegative(),
				failed: z.int().nonnegative()
			}),
			source_provider: providerSchema.nullable(),
			source_analysis_profile_digest: digestSchema.nullable(),
			decompiling_provider: committedProviderSchema.nullable().describe("Provider committed by the batch's upstream analysis profile, or null when the parent records none.")
		});
		batchDecompileSummarySchema = batchDecompileViewContextSchema.extend({
			procedures: z.strictObject({
				distinct_resolved: z.int().nonnegative(),
				unknown_identity: z.int().nonnegative(),
				label_unavailable: z.int().nonnegative().describe("Resolved items whose entry label is null, whether the provider had none or its lookup failed.")
			}),
			pseudocode: z.strictObject({
				code_units: z.int().nonnegative(),
				largest: z.strictObject({
					index: z.int().nonnegative(),
					code_units: z.int().positive()
				}).nullable()
			}),
			limitation_count: z.int().nonnegative()
		});
		batchDecompileViewCollections = {
			items: {
				request: itemsRequestSchema,
				rows: z.array(batchDecompileRowSchema)
			},
			pseudocode: {
				request: pseudocodeRequestSchema,
				item: z.strictObject({
					...itemIdentity,
					...analysisTextPageItemSchema.shape,
					pseudocode_code_units: z.int().positive()
				})
			}
		};
		upstreamProfileSchema = z.object({ upstream_analysis_profile: z.object({ provider: committedProviderSchema }) });
		decompilingProvider = (parent) => {
			const parsed = upstreamProfileSchema.safeParse(parent.analysisProfile?.parameters);
			return parsed.success ? parsed.data.upstream_analysis_profile.provider : null;
		};
		batchContext = (parent, { total, succeeded, failed }) => ({
			batch: {
				total,
				succeeded,
				failed
			},
			source_provider: parent.provider ?? null,
			source_analysis_profile_digest: parent.analysisProfile?.digest ?? null,
			decompiling_provider: decompilingProvider(parent)
		});
		summarizeBatch = (items) => {
			const resolved = new Set();
			let unknownIdentity = 0;
			let labelUnavailable = 0;
			let codeUnits = 0;
			let largest = null;
			for (const [index, item] of items.entries()) {
				if (item.procedure.status === "unknown") unknownIdentity++;
				else {
					resolved.add(item.procedure.address);
					if (item.procedure.name === null) labelUnavailable++;
				}
				if (item.status !== "ok") continue;
				codeUnits += item.pseudocode.length;
				if (largest === null || item.pseudocode.length > largest.code_units) largest = {
					index,
					code_units: item.pseudocode.length
				};
			}
			return {
				procedures: {
					distinct_resolved: resolved.size,
					unknown_identity: unknownIdentity,
					label_unavailable: labelUnavailable
				},
				pseudocode: {
					code_units: codeUnits,
					largest
				}
			};
		};
		itemRow = (item, index, includePseudocode) => {
			const { address, procedure, limitations } = item;
			const result = item.status === "ok" ? {
				status: "ok",
				pseudocode_code_units: item.pseudocode.length,
				...includePseudocode ? { pseudocode: item.pseudocode } : {}
			} : item.status === "unavailable" ? {
				status: "unavailable",
				reason: item.reason,
				...item.pseudocode_absence === undefined ? {} : { pseudocode_absence: item.pseudocode_absence }
			} : {
				status: "error",
				error: item.error
			};
			return {
				index,
				address,
				procedure,
				...result,
				...limitations === undefined ? {} : { limitations }
			};
		};
		pseudocodeRefusal = (message) => invalidAnalysisView(message, "index");
		projectBatchDecompileView = createReportProjector(batchDecompileResultSchema, ["summary", "batch-decompile"], "batch_decompile Evidence supports summary and batch-decompile views of items or pseudocode.", (parent, view, batch) => {
			const sharedFor = (unknownIdentity) => ({
				...viewParentIdentity(parent, OPERATION),
				artifact: parent.artifact ?? null,
				limitations: boundedViewLimitations(parent),
				unknowns: boundedViewMessages([], parent.evidenceId, "unknowns", [...unknownIdentity === 0 ? [] : [`${String(unknownIdentity)} items have unknown procedure identity; their address is the caller's selector, not an observed entry.`], "Evidence limitations aggregate every item's provider observations; each item row also carries its own observation's limitations. A batch covers only its selected procedures, and exhausting a page establishes nothing outside it."])
			});
			const context = batchContext(parent, batch);
			if (view.kind === "summary") {
				const summary = summarizeBatch(batch.items);
				const shared = sharedFor(summary.procedures.unknown_identity);
				return completeSummaryView(shared, view, {
					...context,
					...summary,
					limitation_count: new Set(parent.limitations).size
				});
			}
			let unknownIdentity = 0;
			for (const { procedure } of batch.items) if (procedure.status === "unknown") unknownIdentity++;
			const shared = sharedFor(unknownIdentity);
			if (view.collection === "items") {
				const indices = filterSet(view.where.indices);
				const addresses = filterSet(view.where.addresses);
				const entries = filterSet(view.where.procedure_addresses);
				const statuses = filterSet(view.where.statuses);
				const matches = (item) => (addresses === undefined || addresses.has(item.address)) && (statuses === undefined || statuses.has(item.status)) && (entries === undefined || item.procedure.status === "resolved" && entries.has(item.procedure.address));
				const projectItem = (item, index) => itemRow(item, index, view.include_pseudocode);
				const envelope = {
					kind: "batch-decompile",
					view,
					...shared,
					...context
				};
				return ok({
					...envelope,
					...selectViewPageWithSingleRowFallback(batch.items, view, {
						matches,
						project: projectItem,
						candidateIndices: indices
					}, envelope, "batch decompile item")
				});
			}
			const item = batch.items[view.index];
			if (item === undefined) return pseudocodeRefusal(`Item ${String(view.index)} is outside this batch of ${String(batch.items.length)}.`);
			if (item.status !== "ok") return pseudocodeRefusal(`Item ${String(view.index)} has status ${item.status} and no pseudocode; read its reason or error and limitations through the items collection.`);
			const page = analysisTextPage(item.pseudocode, view.offset, view.limit);
			if (!page.ok) return page;
			return ok({
				kind: "batch-decompile",
				view,
				...shared,
				...context,
				item: {
					index: view.index,
					address: item.address,
					procedure: item.procedure,
					pseudocode_code_units: item.pseudocode.length,
					...page.value.item
				},
				coverage: page.value.coverage
			});
		});
		deliveredPageSchema = z.looseObject({
			view: batchDecompileViewRequestSchema,
			items: z.array(z.looseObject({
				index: z.int(),
				status: z.string()
			})).optional()
		});
		smallerBatchDecompileSelection = (delivered) => {
			if (typeof delivered !== "object" || delivered === null || !("kind" in delivered) || delivered.kind !== "batch-decompile") return undefined;
			const page = deliveredPageSchema.safeParse(delivered);
			if (!page.success) return undefined;
			const { view, items = [] } = page.data;
			if (view.collection === "pseudocode") return view.limit > 1 ? {
				...view,
				limit: Math.floor(view.limit / 2)
			} : undefined;
			if (items.length > 1) return {
				...view,
				limit: Math.floor(items.length / 2)
			};
			const [row] = items;
			return row?.status === "ok" && view.include_pseudocode ? {
				kind: view.kind,
				collection: "pseudocode",
				index: row.index
			} : undefined;
		};
	})))();
}

// dist/domain/analysisView/summarySchemas/batchDecompileSummarySchema.js
var batchDecompileSummaryViewResultSchema;
function init_batchDecompileSummarySchema() {
	return (init_batchDecompileSummarySchema = __esmMin((() => {
		init_analysisViewBase();
		init_batchDecompileView();
		batchDecompileSummaryViewResultSchema = z.strictObject({
			...summaryViewResultBase,
			artifact: artifactSchema.nullable(),
			parent_operation: z.literal("batch_decompile"),
			summary: batchDecompileSummarySchema
		});
	})))();
}

// dist/domain/apple/bundleResourceRoot.js
var appleBundleLayoutSchema, bundleResourceRootSchema, bundleResourceBoundResultSchema;
function init_bundleResourceRoot() {
	return (init_bundleResourceRoot = __esmMin((() => {
		appleBundleLayoutSchema = z.enum([
			"contents",
			"root",
			"versioned-framework",
			"flattened-framework"
		]);
		bundleResourceRootSchema = z.strictObject({
			caller_path: z.string().min(1),
			canonical_path: z.string().min(1),
			info_plist_path: z.string().min(1),
			layout: appleBundleLayoutSchema,
			executable_sha256: z.string().regex(/^[a-f0-9]{64}$/u).nullable()
		});
		bundleResourceBoundResultSchema = (executableSha256, fields) => z.union([z.strictObject({
			target_sha256: executableSha256,
			resource_root: bundleResourceRootSchema.optional(),
			...fields
		}), z.strictObject({
			target_sha256: z.null(),
			resource_root: bundleResourceRootSchema,
			...fields
		})]);
	})))();
}

// dist/domain/apple/interfaceBuilderKeyedArchive.js
var objectNode, connection, APPKIT_SINGLE_OBJECT_ANNOTATION_CONNECTORS, isUIKitRuntimeConnectionClass, isInterfaceBuilderConnectionClass, isSourceLessAppKitAnnotationConnector, interfaceBuilderConnectionFieldNames, interfaceBuilderRuntimeClassName, requireInterfaceBuilderArchive, parseInterfaceBuilderRecords, archiveUid, HIERARCHY_KEY, keyedArchiveTable, parseKeyedArchive, record, firstString, archivedKindBases, classifyObject, classifyConnection, OMIT_JSON_VALUE, UNSERIALIZABLE_JSON_VALUE, sanitizeJsonValue, jsonSafeRecord;
function init_interfaceBuilderKeyedArchive() {
	return (init_interfaceBuilderKeyedArchive = __esmMin((() => {
		init_plistUid();
		init_jsonValue();
		init_parseFailure();
		init_setJsonProperty();
		objectNode = z.strictObject({
			id: z.string().min(1),
			kind: z.enum([
				"view_controller",
				"view",
				"control",
				"constraint",
				"layout_guide",
				"resource",
				"placeholder",
				"external_object",
				"other"
			]),
			class_name: z.string().nullable(),
			name: z.string().min(1),
			attributes: jsonObjectSchema
		});
		connection = z.strictObject({
			id: z.string().min(1),
			kind: z.enum([
				"outlet",
				"action",
				"segue",
				"other"
			]),
			source_id: z.string().min(1),
			destination_id: z.string().nullable(),
			label: z.string().nullable(),
			attributes: jsonObjectSchema
		});
		APPKIT_SINGLE_OBJECT_ANNOTATION_CONNECTORS = new Set([
			"NSIBHelpConnector",
			"NSNibAXAttributeConnector",
			"NSIBUserDefinedRuntimeAttributesConnector"
		]);
		isUIKitRuntimeConnectionClass = (className) => /^UIRuntime\w*Connection$/u.test(className);
		isInterfaceBuilderConnectionClass = (className) => isUIKitRuntimeConnectionClass(className) || className.startsWith("NS") && className.endsWith("Connector");
		isSourceLessAppKitAnnotationConnector = (className, values) => APPKIT_SINGLE_OBJECT_ANNOTATION_CONNECTORS.has(className) && !Object.hasOwn(values, "NSSource");
		interfaceBuilderConnectionFieldNames = (className) => isUIKitRuntimeConnectionClass(className) ? {
			source: "UISource",
			destination: "UIDestination",
			label: "UILabel"
		} : {
			source: "NSSource",
			destination: "NSDestination",
			label: "NSLabel"
		};
		interfaceBuilderRuntimeClassName = (archivedClass, authoredName) => {
			switch (archivedClass) {
				case "NSClassSwapper":
				case "NSCustomObject":
				case "NSCustomResource": return authoredName("NSClassName") ?? archivedClass;
				case "UIClassSwapper": return authoredName("UIClassName") ?? archivedClass;
				default: return archivedClass;
			}
		};
		requireInterfaceBuilderArchive = (value) => {
			const root = record(value);
			if (root.$archiver === "NSKeyedArchiver" && Array.isArray(root.$objects)) return;
			if ([
				"objects",
				"connections",
				"hierarchy",
				"classes"
			].some((facet) => Object.hasOwn(root, `com.apple.ibtool.document.${facet}`))) return;
			throw malformedInput("interface-builder-archive", "Property list is not a recognized Interface Builder archive");
		};
		parseInterfaceBuilderRecords = (value) => {
			requireInterfaceBuilderArchive(value);
			const root = record(value);
			const keyed = parseKeyedArchive(root);
			if (keyed !== null) return keyed;
			const objectsRaw = record(root["com.apple.ibtool.document.objects"]);
			const connectionsRaw = record(root["com.apple.ibtool.document.connections"]);
			const hierarchyRaw = root["com.apple.ibtool.document.hierarchy"];
			const classesRaw = record(root["com.apple.ibtool.document.classes"]);
			const objects = [];
			const connections = [];
			let omittedConnections = 0;
			const objectEntries = Object.entries(objectsRaw);
			for (const [id, raw] of objectEntries.slice(0, 2e4)) {
				const attributes = record(raw);
				const className = firstString(attributes["customClass"], attributes["class"], attributes["isa"]);
				const label = firstString(attributes["label"], attributes["title"], attributes["name"], className);
				const carried = new Set();
				if (attributes["customClass"] === className) carried.add("customClass");
				if (attributes["label"] === label) carried.add("label");
				if (attributes["objectID"] === id) carried.add("objectID");
				const name = label ?? id;
				const nodeAttributes = jsonSafeRecord(attributes, carried);
				const node = {
					id,
					kind: classifyObject(className),
					class_name: className,
					name,
					attributes: nodeAttributes
				};
				objects.push(id.length === 0 || name.length === 0 ? objectNode.parse(node) : node);
			}
			for (const [sourceId, rawConnections] of Object.entries(connectionsRaw)) {
				if (!Array.isArray(rawConnections)) continue;
				for (const [index, raw] of rawConnections.entries()) {
					if (connections.length >= 4e4) {
						omittedConnections += rawConnections.length - index;
						break;
					}
					const item = record(raw);
					const type = firstString(item.type, item.connectionType) ?? "unknown";
					const destination = firstString(item["destination-id"], item.destinationId);
					const label = firstString(item.label, item.selector, item.identifier);
					const conn = {
						id: `${sourceId}:connection:${index}`,
						kind: classifyConnection(type),
						source_id: sourceId,
						destination_id: destination,
						label,
						attributes: jsonSafeRecord(item)
					};
					connections.push(sourceId.length === 0 ? connection.parse(conn) : conn);
				}
			}
			return {
				objects,
				connections,
				hierarchy: Array.isArray(hierarchyRaw) ? hierarchyRaw : [],
				classes: classesRaw,
				objectCount: objectEntries.length,
				omittedObjects: Math.max(0, objectEntries.length - 2e4),
				omittedConnections,
				unresolvedConnections: 0,
				omittedHierarchyReferences: 0
			};
		};
		archiveUid = (value) => {
			const uid = plistUidValue(value);
			return uid !== undefined && Number.isInteger(uid) ? uid : undefined;
		};
		HIERARCHY_KEY = /(?:subviews|contentview|childviewcontrollers|children|views)$/iu;
		keyedArchiveTable = (objectTable) => {
			const classFactsByUid = new Map();
			const parseClassFacts = (value) => {
				const descriptor = record(value);
				const rawSuperclasses = Array.isArray(descriptor.$classes) ? descriptor.$classes : [];
				if (!Object.hasOwn(descriptor, "$classname") && rawSuperclasses.length === 0) return null;
				return {
					name: firstString(descriptor.$classname),
					rawSuperclasses,
					superclasses: rawSuperclasses.filter((name) => typeof name === "string")
				};
			};
			const classFactsForUid = (uid) => {
				const cached = classFactsByUid.get(uid);
				if (cached !== undefined) return cached;
				if (!Number.isInteger(uid) || uid < 0 || uid >= objectTable.length) return null;
				const facts = parseClassFacts(objectTable[uid]);
				if (facts !== null) classFactsByUid.set(uid, facts);
				return facts;
			};
			const classFactsOfReference = (reference) => {
				const uid = archiveUid(reference);
				return uid === undefined ? parseClassFacts(reference) : classFactsForUid(uid);
			};
			const classFactsOfObject = (value) => classFactsOfReference(record(value).$class);
			const classNameOf = (value) => classFactsOfObject(value)?.name ?? null;
			const archivedString = (target) => {
				if (typeof target === "string") return target;
				const text = record(target)["NS.string"];
				return typeof text === "string" && /^NS(?:Mutable)?String$/u.test(classNameOf(target) ?? "") ? text : undefined;
			};
			const objectReference = (...values) => {
				for (const value of values) {
					const uid = archiveUid(value);
					if (uid !== undefined && uid !== 0 && Object.hasOwn(record(objectTable[uid]), "$class")) return String(uid);
				}
				return null;
			};
			const reference = (uid) => {
				const target = uid === 0 ? null : objectTable[uid];
				if (target === undefined || target === null) return null;
				if (typeof target !== "object") return target;
				const string = archivedString(target);
				if (string !== undefined) return string;
				return {
					archiveUID: uid,
					className: classNameOf(target)
				};
			};
			const resolve = (value) => {
				const uid = archiveUid(value);
				if (uid !== undefined) return reference(uid);
				if (Array.isArray(value)) return value.map(resolve);
				if (typeof value !== "object" || value === null) return value;
				return Object.fromEntries(Object.entries(value).flatMap(([key, child]) => {
					return key === "$class" ? [] : [[key, resolve(child)]];
				}));
			};
			const hierarchy = (start) => {
				let omittedReferences = 0;
				const visited = new Set();
				const root = [];
				const pending = [{
					value: start,
					output: root
				}];
				while (pending.length > 0) {
					const entry = pending.pop();
					if (entry === undefined) break;
					const { value: reference, output } = entry;
					const uid = archiveUid(reference);
					if (uid === 0) continue;
					const value = uid === undefined ? reference : objectTable[uid];
					if (uid !== undefined) {
						if (value === undefined) {
							omittedReferences += 1;
							continue;
						}
						if (visited.has(uid)) continue;
						visited.add(uid);
					}
					if (value === null || typeof value !== "object") continue;
					let container = value;
					if (uid !== undefined && !Array.isArray(value)) {
						const item = record(value);
						container = item;
						if (archivedArrayClass(item.$class)) {
							const members = item["NS.objects"];
							if (!Array.isArray(members)) continue;
							container = members;
						}
					}
					if (Array.isArray(container)) {
						for (let index = container.length - 1; index >= 0; index -= 1) {
							const child = container[index];
							if (child !== undefined) pending.push({
								value: child,
								output
							});
						}
						continue;
					}
					let children = output;
					if (uid === undefined) {
						omittedReferences += 1;
					} else {
						children = [];
						output.push({
							objectID: String(uid),
							children
						});
					}
					for (const [key, child] of Object.entries(container).reverse()) if (HIERARCHY_KEY.test(key)) pending.push({
						value: child,
						output: children
					});
				}
				return {
					items: root,
					omittedReferences
				};
			};
			const archivedArrayClass = (classReference) => {
				const superclasses = classFactsOfReference(classReference)?.superclasses ?? [];
				return superclasses.includes("NSArray") || superclasses.includes("NSMutableArray");
			};
			const classTable = () => Object.fromEntries(objectTable.flatMap((_, uid) => {
				const facts = classFactsForUid(uid);
				return facts === null || facts.name === null ? [] : [[facts.name, { superclasses: facts.rawSuperclasses }]];
			}));
			return {
				resolve,
				hierarchy,
				classFactsOfObject,
				classTable,
				objectReference
			};
		};
		parseKeyedArchive = (root) => {
			if (root.$archiver !== "NSKeyedArchiver" || !Array.isArray(root.$objects)) return null;
			const objectTable = root.$objects;
			const { resolve, hierarchy: toHierarchy, classFactsOfObject, classTable, objectReference } = keyedArchiveTable(objectTable);
			const objects = [];
			const connections = [];
			let objectCount = 0;
			let omittedConnections = 0;
			let unresolvedConnections = 0;
			for (const [index, raw] of objectTable.entries()) {
				if (index === 0) continue;
				const resolved = record(resolve(raw));
				const classFacts = classFactsOfObject(raw);
				const archivedClassName = classFacts?.name ?? null;
				if (archivedClassName === null && !Object.hasOwn(record(raw), "$class")) continue;
				objectCount += 1;
				const fields = { ...resolved };
				const className = interfaceBuilderRuntimeClassName(archivedClassName, (field) => firstString(fields[field]));
				if (className !== archivedClassName) fields.interface_builder_archived_class_name = archivedClassName;
				if (className === null) fields.$class = record(raw).$class;
				const objectId = String(index);
				const kind = classifyObject(className, classFacts?.superclasses ?? []);
				let safeAttributes;
				const getSafeAttributes = () => {
					safeAttributes ??= jsonSafeRecord(fields);
					return safeAttributes;
				};
				if (objects.length < 2e4) objects.push({
					id: objectId,
					kind,
					class_name: className,
					name: firstString(fields.label, fields.title, fields.identifier, fields.accessibilityLabel, className) ?? `object ${String(index)}`,
					attributes: getSafeAttributes()
				});
				if (className !== null && (isInterfaceBuilderConnectionClass(className) || (classFacts?.superclasses.includes("NSNibConnector") ?? false))) {
					const controlAction = /ControlConnector/iu.test(className);
					const uiKit = isUIKitRuntimeConnectionClass(className);
					const connectionFields = interfaceBuilderConnectionFieldNames(className);
					if (isSourceLessAppKitAnnotationConnector(className, fields)) continue;
					const rawFields = record(raw);
					const source = uiKit ? objectReference(rawFields[connectionFields.source]) : objectReference(controlAction ? rawFields.destination : rawFields.source, rawFields[connectionFields.source], controlAction ? rawFields.to : rawFields.from, controlAction ? rawFields.target : rawFields.owner);
					if (source === null) {
						unresolvedConnections += 1;
						continue;
					}
					const kind = controlAction ? "action" : classifyConnection(className);
					if (connections.length < 4e4) {
						const parsedConnection = {
							id: `archive:${objectId}`,
							kind,
							source_id: source,
							destination_id: uiKit ? objectReference(rawFields[connectionFields.destination]) : objectReference(controlAction ? rawFields.source : rawFields.destination, rawFields[connectionFields.destination], controlAction ? rawFields.from : rawFields.to, controlAction ? rawFields.owner : rawFields.target),
							label: uiKit ? firstString(fields[connectionFields.label]) : firstString(fields.label, fields[connectionFields.label], fields.selector, fields.identifier, fields.action),
							attributes: getSafeAttributes()
						};
						connections.push(source.length === 0 ? connection.parse(parsedConnection) : parsedConnection);
					} else omittedConnections += 1;
				}
			}
			const top = record(root.$top);
			const hierarchy = toHierarchy(Object.hasOwn(top, "UINibTopLevelObjectsKey") ? top.UINibTopLevelObjectsKey : top.root);
			const classes = classTable();
			return {
				objects,
				connections,
				hierarchy: hierarchy.items,
				classes,
				objectCount,
				omittedObjects: Math.max(0, objectCount - 2e4),
				omittedConnections,
				unresolvedConnections,
				omittedHierarchyReferences: hierarchy.omittedReferences
			};
		};
		record = (value) => value !== null && typeof value === "object" && !Array.isArray(value) && (Object.getPrototypeOf(value) === Object.prototype || Object.getPrototypeOf(value) === null) ? value : {};
		firstString = (...values) => {
			for (const value of values) if (typeof value === "string" && value.length > 0) return value;
			return null;
		};
		archivedKindBases = [
			["view_controller", [
				"UIViewController",
				"NSViewController",
				"NSWindowController"
			]],
			["control", ["UIControl", "NSControl"]],
			["view", [
				"UIView",
				"NSView",
				"UIWindow",
				"NSWindow"
			]]
		];
		classifyObject = (className, classChain = []) => {
			if (isInterfaceBuilderConnectionClass(className ?? "") || classChain.includes("NSNibConnector")) return "other";
			for (const [kind, bases] of archivedKindBases) if (bases.some((base) => classChain.includes(base))) return kind;
			const value = className?.toLowerCase() ?? "";
			if (value.includes("constraint")) return "constraint";
			if (value.includes("layoutguide")) return "layout_guide";
			if (value.includes("placeholder") || value.includes("firstresponder") || value === "uiproxyobject") return "placeholder";
			if (value.includes("external")) return "external_object";
			if (value.includes("viewcontroller") || value.includes("windowcontroller")) return "view_controller";
			if (value.includes("button") || value.includes("control") || value.includes("textfield") || value.includes("slider") || value.includes("menuitem") || value.includes("colorwell")) return "control";
			if (value.includes("view") || value.includes("window") || value.includes("cell")) return "view";
			if (value.includes("image") || value.includes("color") || value.includes("font")) return "resource";
			return "other";
		};
		classifyConnection = (type) => {
			const value = type.toLowerCase();
			if (value.includes("outlet")) return "outlet";
			if (value.includes("action") || value.includes("eventconnection")) return "action";
			if (value.includes("segue")) return "segue";
			return "other";
		};
		OMIT_JSON_VALUE = Symbol("omit-json-value");
		UNSERIALIZABLE_JSON_VALUE = Symbol("unserializable-json-value");
		sanitizeJsonValue = (item, seen) => {
			let current = item;
			if (current !== null && (typeof current === "object" || typeof current === "function")) {
				const toJson = current.toJSON;
				if (typeof toJson === "function") current = toJson.call(current);
			}
			if (current === null) return null;
			const kind = typeof current;
			if (kind === "string" || kind === "boolean") return current;
			if (kind === "number") return Number.isFinite(current) ? current : null;
			if (kind === "undefined" || kind === "function" || kind === "symbol") return OMIT_JSON_VALUE;
			if (kind === "bigint") return UNSERIALIZABLE_JSON_VALUE;
			const obj = current;
			if (seen.has(obj)) return UNSERIALIZABLE_JSON_VALUE;
			seen.add(obj);
			try {
				if (Array.isArray(obj)) {
					const out = new Array(obj.length);
					for (let index = 0; index < obj.length; index += 1) {
						const sanitized = sanitizeJsonValue(obj[index], seen);
						if (sanitized === UNSERIALIZABLE_JSON_VALUE) return UNSERIALIZABLE_JSON_VALUE;
						out[index] = sanitized === OMIT_JSON_VALUE ? null : sanitized;
					}
					return out;
				}
				const out = {};
				for (const [key, entry] of Object.entries(obj)) {
					const sanitized = sanitizeJsonValue(entry, seen);
					if (sanitized === UNSERIALIZABLE_JSON_VALUE) return UNSERIALIZABLE_JSON_VALUE;
					if (sanitized === OMIT_JSON_VALUE) continue;
					setJsonProperty(out, key, sanitized);
				}
				return out;
			} finally {
				seen.delete(obj);
			}
		};
		jsonSafeRecord = (value, omitKeys) => {
			const out = {};
			const seen = new Set();
			for (const [key, item] of Object.entries(value)) {
				if (omitKeys?.has(key) === true) continue;
				try {
					const sanitized = sanitizeJsonValue(item, seen);
					if (sanitized === OMIT_JSON_VALUE || sanitized === UNSERIALIZABLE_JSON_VALUE) continue;
					setJsonProperty(out, key, sanitized);
				} catch (cause) {
					void cause;
					seen.clear();
				}
			}
			return out;
		};
	})))();
}

// dist/domain/apple/interfaceBuilderGraph.js
var interfaceBuilderDocumentSchema, interfaceBuilderAnalysisSchema, buildInterfaceBuilderAnalysis, interfaceBuilderLimitsSchema;
function init_interfaceBuilderGraph() {
	return (init_interfaceBuilderGraph = __esmMin((() => {
		init_coverageAccumulator();
		init_bundleResourceRoot();
		init_plistNumbers();
		init_interfaceBuilderKeyedArchive();
		init_nativeInvestigationGraph();
		interfaceBuilderDocumentSchema = z.strictObject({
			relative_path: z.string().min(1),
			archive_sha256: z.string().regex(/^[a-f0-9]{64}$/u),
			document_kind: z.enum(["nib", "storyboard_scene"]),
			object_count: z.int().nonnegative(),
			connection_count: z.int().nonnegative(),
			hierarchy_complete: z.boolean()
		});
		interfaceBuilderAnalysisSchema = bundleResourceBoundResultSchema(z.string().regex(/^[a-f0-9]{64}$/u), {
			documents: z.array(interfaceBuilderDocumentSchema).max(64),
			graph: nativeInvestigationGraphSchema,
			limitations: z.array(z.string())
		});
		buildInterfaceBuilderAnalysis = (input) => {
			const nodes = new Map();
			const edges = [];
			const coverage = [];
			const summaries = [];
			const numberLimitations = [];
			let truncated = false;
			let omittedGraphNodes = 0;
			for (const document of input.documents.slice(0, input.limits.max_documents)) {
				const parsed = parseInterfaceBuilderRecords(document.raw);
				const numbers = document.numberLiterals === undefined ? undefined : createPlistNumberProjection(document.numberLiterals);
				const prefix = `ib:${JSON.stringify(document.relativePath)}:`;
				const graphId = (kind, parts = []) => `${prefix}${kind}:${JSON.stringify(parts)}`;
				const rootId = `${prefix}root`;
				const objectIds = new Set(parsed.objects.map(({ id }) => id));
				const evidenceFor = (description) => [{
					kind: "interface_builder_resource",
					description,
					location: {
						address: null,
						file_offset: null
					},
					artifact_path: document.relativePath,
					artifact_sha256: document.archiveSha256
				}];
				const addNode = (node) => {
					if (nodes.has(node.id)) return true;
					if (nodes.size >= input.limits.max_objects) {
						truncated = true;
						omittedGraphNodes += 1;
						return false;
					}
					nodes.set(node.id, numbers === undefined ? node : {
						...node,
						attributes: Object.fromEntries(Object.entries(node.attributes).map(([key, value]) => [key, numbers.project(value)]))
					});
					return true;
				};
				const rootNode = {
					id: rootId,
					kind: document.documentKind === "nib" ? "scene" : "storyboard",
					name: document.relativePath,
					location: null,
					attributes: { document_kind: document.documentKind },
					evidence: evidenceFor("compiled document")
				};
				addNode(rootNode);
				let documentObjectCount = 0;
				for (const object of parsed.objects.slice(0, input.limits.max_objects)) {
					const id = graphId("object", [object.id]);
					const kind = object.kind === "other" ? "unknown" : object.kind;
					if (!addNode({
						id,
						kind,
						name: object.name,
						location: null,
						attributes: {
							...object.attributes,
							interface_builder_object_id: object.id,
							class_name: object.class_name
						},
						evidence: evidenceFor(`object ${object.id}`)
					})) {
						break;
					}
					documentObjectCount += 1;
				}
				let connectionEdgeCount = 0;
				let hierarchyEdgeCount = 0;
				let documentOmittedConnections = 0;
				let connectionObjectLimit = false;
				let documentOmittedHierarchyEdges = 0;
				let hierarchyTruncated = false;
				const objectNodeId = (objectId) => graphId("object", [objectId]);
				const connect = (category, id, from, to, relation, description, reason) => {
					const isHierarchy = category === "hierarchy";
					const missingSource = !nodes.has(from);
					const unresolvedEndpoint = !missingSource && to !== null && !nodes.has(to);
					const omit = missingSource || (isHierarchy ? hierarchyEdgeCount >= input.limits.max_objects : connectionEdgeCount >= input.limits.max_connections * 3);
					if (omit || unresolvedEndpoint) {
						truncated = true;
						if (isHierarchy) hierarchyTruncated = true;
						else if (missingSource || unresolvedEndpoint) connectionObjectLimit = true;
					}
					if (omit) {
						if (isHierarchy) documentOmittedHierarchyEdges += 1;
						else documentOmittedConnections += 1;
						return;
					}
					const endpoint = unresolvedEndpoint || to === null ? {
						to: null,
						relation,
						resolution: "unresolved",
						reason: unresolvedEndpoint ? "endpoint_omitted_by_object_limit" : reason ?? "destination_unresolved"
					} : {
						to,
						relation,
						resolution: "observed"
					};
					edges.push({
						id,
						from,
						...endpoint,
						evidence: evidenceFor(description),
						limitations: []
					});
					if (isHierarchy) hierarchyEdgeCount += 1;
					else connectionEdgeCount += 1;
				};
				let hierarchyCount = 0;
				let documentOmittedHierarchyNodes = 0;
				const visitHierarchy = (initial, initialParentId) => {
					const pending = [{
						value: initial,
						parentId: initialParentId
					}];
					while (pending.length > 0) {
						const entry = pending.pop();
						if (entry === undefined) break;
						const { value, parentId } = entry;
						if (Array.isArray(value)) {
							for (let index = value.length - 1; index >= 0; index -= 1) {
								const child = value[index];
								if (child !== undefined) pending.push({
									value: child,
									parentId
								});
							}
							continue;
						}
						if (typeof value !== "object" || value === null) continue;
						const item = record(value);
						const objectId = firstString(item.objectID, item["object-id"], item.id, typeof item.archiveUID === "number" ? String(item.archiveUID) : null);
						let nextParent = parentId;
						if (objectId !== null && hierarchyCount >= input.limits.max_objects) {
							truncated = true;
							hierarchyTruncated = true;
							documentOmittedHierarchyNodes += 1;
						} else if (objectId !== null) {
							const known = objectIds.has(objectId);
							const childId = known ? objectNodeId(objectId) : graphId("unknown", [objectId]);
							if (!known && !addNode({
								id: childId,
								kind: "unknown",
								name: firstString(item.label, item.name) ?? objectId,
								location: null,
								attributes: { interface_builder_object_id: objectId },
								evidence: evidenceFor(`hierarchy item ${objectId}`)
							})) hierarchyTruncated = true;
							connect("hierarchy", graphId("hierarchy", [parentId, childId]), parentId, childId, "contains", `hierarchy ${objectId}`);
							nextParent = childId;
							hierarchyCount += 1;
						}
						pending.push({
							value: item.children,
							parentId: nextParent
						});
					}
				};
				for (const hierarchy of parsed.hierarchy) visitHierarchy(hierarchy, rootId);
				for (const [index, item] of parsed.connections.slice(0, input.limits.max_connections).entries()) {
					const sourceId = objectNodeId(item.source_id);
					if (!nodes.has(sourceId)) addNode({
						id: sourceId,
						kind: "unknown",
						name: item.source_id,
						location: null,
						attributes: { interface_builder_object_id: item.source_id },
						evidence: evidenceFor(`connection source ${item.source_id}`)
					});
					let destinationId = null;
					if (item.destination_id !== null) {
						const id = objectNodeId(item.destination_id);
						if (objectIds.has(item.destination_id) || nodes.has(id)) destinationId = id;
					}
					if (item.kind === "action") {
						const actionId = graphId("action", [item.id]);
						const selectorId = item.label === null ? null : graphId("selector", [item.destination_id, item.label]);
						addNode({
							id: actionId,
							kind: "action",
							name: item.label ?? "unlabeled action",
							location: null,
							attributes: {
								selector: item.label,
								destination_id: item.destination_id,
								...item.attributes
							},
							evidence: evidenceFor(`action ${item.id}`)
						});
						connect("connection", graphId("action-edge", [item.id, "source"]), sourceId, actionId, "target_action", `action source ${item.source_id}`);
						if (selectorId !== null) {
							addNode({
								id: selectorId,
								kind: "objc_selector",
								name: item.label ?? "unknown selector",
								location: null,
								attributes: { destination_id: item.destination_id },
								evidence: evidenceFor(`selector ${item.label}`)
							});
							connect("connection", graphId("action-edge", [item.id, "selector"]), actionId, selectorId, "target_action", `selector ${item.label}`);
						}
						connect("connection", graphId("action-edge", [item.id, "destination"]), actionId, destinationId, "target_action", `action destination ${item.destination_id ?? "missing"}`, "destination_object_missing_or_external");
					} else if (item.kind === "outlet") {
						const outletId = graphId("outlet", [item.id]);
						addNode({
							id: outletId,
							kind: "outlet",
							name: item.label ?? item.id,
							location: null,
							attributes: item.attributes,
							evidence: evidenceFor(`outlet ${item.id}`)
						});
						connect("connection", graphId("outlet-edge", [item.id, "source"]), sourceId, outletId, "contains", `outlet source ${item.source_id}`);
						connect("connection", graphId("outlet-edge", [item.id, "destination"]), outletId, destinationId, "outlet_to", `outlet ${item.label ?? item.id}`, "destination_object_missing_or_external");
					} else if (item.kind === "segue") {
						connect("connection", graphId("segue", [index]), sourceId, destinationId, "segue_to", `segue ${item.label ?? item.id}`, "destination_scene_missing");
					} else {
						connect("connection", graphId("unknown-connection", [index]), sourceId, null, "contains", `connection type ${item.kind}`, "unsupported_connection_type");
					}
				}
				const objectsTruncated = parsed.omittedObjects > 0 || parsed.objects.length > documentObjectCount;
				const parserOmittedHierarchyReferences = parsed.omittedHierarchyReferences;
				const omittedSerializedHierarchyReferences = document.omittedSerializedHierarchyReferences ?? 0;
				const parserOmittedConnections = parsed.omittedConnections;
				const connectionsTruncated = parserOmittedConnections > 0 || parsed.connections.length > input.limits.max_connections;
				const connectionsUnresolved = parsed.unresolvedConnections > 0;
				const unsupportedConnections = parsed.connections.some(({ kind }) => kind === "other");
				const connectionReason = connectionObjectLimit ? "object_limit_reached" : connectionsTruncated || documentOmittedConnections > 0 ? "connection_limit_reached" : connectionsUnresolved ? "connection_unresolved" : unsupportedConnections ? "unsupported_connection_type" : null;
				const hierarchyReason = parserOmittedHierarchyReferences > 0 ? "archive_hierarchy_references_missing" : omittedSerializedHierarchyReferences > 0 ? "serialized_view_hierarchy_incomplete" : parsed.hierarchy.length === 0 ? "archive_hierarchy_not_decoded" : hierarchyTruncated ? "graph_limit_reached" : null;
				numberLimitations.push(...(numbers?.limitations() ?? []).map((note) => `${document.relativePath}: ${note}`));
				summaries.push({
					relative_path: document.relativePath,
					archive_sha256: document.archiveSha256,
					document_kind: document.documentKind,
					object_count: parsed.objectCount,
					connection_count: parsed.connections.length + parserOmittedConnections + parsed.unresolvedConnections,
					hierarchy_complete: hierarchyReason === null
				});
				const classCount = Object.keys(parsed.classes).length;
				coverage.push({
					facet: `objects:${document.relativePath}`,
					status: knownCoverage(!objectsTruncated, "object_limit_reached"),
					reason: objectsTruncated ? "object_limit_reached" : null,
					examined: documentObjectCount,
					omitted: parsed.omittedObjects + Math.max(0, parsed.objects.length - documentObjectCount)
				}, {
					facet: `connections:${document.relativePath}`,
					status: connectionReason === null ? "complete" : "partial",
					reason: connectionReason,
					examined: Math.min(parsed.connections.length, input.limits.max_connections),
					omitted: Math.max(0, parsed.connections.length - input.limits.max_connections) + documentOmittedConnections + parserOmittedConnections + parsed.unresolvedConnections
				}, {
					facet: `hierarchy:${document.relativePath}`,
					status: hierarchyReason === null ? "complete" : hierarchyReason === "archive_hierarchy_not_decoded" ? "unsupported" : "partial",
					reason: hierarchyReason,
					examined: hierarchyCount,
					omitted: documentOmittedHierarchyNodes + documentOmittedHierarchyEdges + parserOmittedHierarchyReferences + omittedSerializedHierarchyReferences
				}, {
					facet: `classes:${document.relativePath}`,
					status: classCount > 0 ? "complete" : "unsupported",
					reason: classCount > 0 ? null : "archive_class_table_not_decoded",
					examined: classCount,
					omitted: 0
				});
			}
			if (input.documents.length > input.limits.max_documents) {
				truncated = true;
				coverage.push({
					facet: "documents",
					status: "partial",
					reason: "document_limit_reached",
					examined: input.limits.max_documents,
					omitted: input.documents.length - input.limits.max_documents
				});
			}
			if (omittedGraphNodes > 0) coverage.push({
				facet: "graph_nodes",
				status: "partial",
				reason: "max_objects_reached",
				examined: nodes.size,
				omitted: omittedGraphNodes
			});
			return interfaceBuilderAnalysisSchema.parse({
				target_sha256: input.targetSha256,
				...input.resourceRoot === undefined ? {} : { resource_root: input.resourceRoot },
				documents: summaries,
				graph: {
					target_sha256: input.targetSha256,
					provider: {
						id: "rea-artifact-graph",
						version: "1",
						tool_version: input.toolVersion
					},
					nodes: [...nodes.values()],
					edges,
					coverage,
					truncated: truncated || coverage.some((facet) => facet.omitted > 0)
				},
				limitations: [
					...numberLimitations,
					"The graph reflects recognized Interface Builder archive fields and connections; omitted private or unrecognized archive fields remain unknown.",
					"A target-action selector is an Interface Builder observation and does not prove that the binary contains a matching implementation.",
					"Decoded constraints, runtime visibility, dynamic UI creation, and pixel geometry are not inferred from these archives."
				]
			});
		};
		interfaceBuilderLimitsSchema = z.strictObject({
			max_documents: z.int().min(1).max(64).default(64),
			max_objects: z.int().min(1).max(2e4).default(2e4),
			max_connections: z.int().min(1).max(4e4).default(4e4),
			trace: nativeInvestigationTraceLimitsSchema.default({
				max_depth: 8,
				max_nodes: 250,
				max_edges: 500
			})
		});
	})))();
}

// dist/domain/analysisView/interfaceBuilderView.js
var page$3, interfaceBuilderViewRequestSchema, interfaceBuilderViewItemsSchema, interfaceBuilderViewContextSchema, countsSchema, interfaceBuilderSummarySchema, tally, summarizeInterfaceBuilder, projectInterfaceBuilderView;
function init_interfaceBuilderView() {
	return (init_interfaceBuilderView = __esmMin((() => {
		init_analysisViewBase();
		init_viewParentIdentity();
		init_analysisViewPageFields();
		init_valueCounts();
		init_analysisViewCounts();
		init_analysisViewErrors();
		init_canonicalOrdering();
		init_interfaceBuilderGraph();
		init_nativeInvestigationGraph();
		init_result();
		init_analysisViewParent();
		init_byteBoundedViewRows();
		init_evidence();
		page$3 = analysisViewPageFields("interface-builder");
		interfaceBuilderViewRequestSchema = z.discriminatedUnion("collection", [z.strictObject({
			...page$3,
			collection: z.enum(["nodes", "edges"]),
			document: z.string().min(1).optional().describe("Exact documents[].relative_path; selects rows whose evidence names that archive.")
		}), z.strictObject({
			...page$3,
			collection: z.enum(["documents", "coverage"])
		})]);
		interfaceBuilderViewItemsSchema = z.union([
			z.array(interfaceBuilderDocumentSchema),
			z.array(nativeInvestigationNodeSchema),
			z.array(nativeInvestigationEdgeSchema),
			z.array(nativeInvestigationCoverageSchema)
		]);
		interfaceBuilderViewContextSchema = z.strictObject({ source_truncated: z.boolean() });
		countsSchema = z.record(z.string(), z.int().positive());
		interfaceBuilderSummarySchema = z.strictObject({
			target_sha256: z.string().regex(/^[a-f0-9]{64}$/u).nullable(),
			provider: nativeInvestigationProviderSchema,
			documents: interfaceBuilderDocumentSchema.array().max(64),
			available_counts: z.strictObject({
				nodes: z.int().nonnegative(),
				edges: z.int().nonnegative(),
				coverage: z.int().nonnegative()
			}),
			node_kinds: countsSchema,
			edge_relations: countsSchema,
			coverage_statuses: countsSchema,
			truncated: z.boolean(),
			limitation_count: z.int().nonnegative()
		});
		tally = (values) => Object.fromEntries(sortedCountEntries(countValues(values)));
		summarizeInterfaceBuilder = (report, limitationCount) => {
			const { graph } = report;
			const counts = {
				nodes: graph.nodes.length,
				edges: graph.edges.length,
				coverage: graph.coverage.length
			};
			const total = report.documents.length + counts.nodes + counts.edges + counts.coverage;
			return {
				summary: interfaceBuilderSummarySchema.parse({
					target_sha256: report.target_sha256,
					provider: graph.provider,
					documents: report.documents,
					available_counts: counts,
					node_kinds: tally(graph.nodes.map((node) => node.kind)),
					edge_relations: tally(graph.edges.map((edge) => edge.relation)),
					coverage_statuses: tally(graph.coverage.map((row) => row.status)),
					truncated: graph.truncated,
					limitation_count: limitationCount
				}),
				total
			};
		};
		projectInterfaceBuilderView = createReportProjector(interfaceBuilderAnalysisSchema, ["summary", "interface-builder"], "Interface Builder decoding supports summary and interface-builder views.", (parent, view, report) => {
			const { graph } = report;
			const subject = evidenceFileTarget(parent);
			if (graph.target_sha256 !== report.target_sha256 || subject !== undefined && subject.sha256 !== report.target_sha256) return invalidAnalysisViewSubject("Interface Builder parent Evidence subject and graph must identify the report's target SHA-256.");
			const shared = {
				...viewParentIdentity(parent, "decode_interface_builder"),
				artifact: {
					path: evidenceSubjectDisplay(parent)?.local_path ?? report.resource_root?.canonical_path ?? "",
					sha256: report.target_sha256
				},
				...report.resource_root === undefined ? {} : { resource_root: report.resource_root },
				limitations: uniqueSorted([...parent.limitations, ...report.limitations]),
				unknowns: ["Rows describe recognized archive objects and connections only; unrecognized classes, fields and runtime-created UI remain unknown.", ...graph.truncated ? ["The decoded graph is incomplete (see coverage and limitations for the cause); page exhaustion does not establish absence of undecoded objects or connections."] : []]
			};
			if (view.kind === "summary") {
				const { summary, total } = summarizeInterfaceBuilder(report, shared.limitations.length);
				return completeSummaryView(shared, view, summary, total);
			}
			const document = view.collection === "nodes" || view.collection === "edges" ? view.document : undefined;
			if (document !== undefined && !report.documents.some((row) => row.relative_path === document)) return invalidAnalysisView("Select an exact documents[].relative_path from this decoded report.", "document");
			const matches = document === undefined ? undefined : (row) => row.evidence.some((evidence) => evidence.artifact_path === document);
			const context = {
				...shared,
				kind: view.kind,
				view,
				source_truncated: graph.truncated
			};
			const select = (rows, matches) => selectViewPageWithSingleRowFallback(rows, view, {
				matches,
				project: (row) => row
			}, context, `Interface Builder ${view.collection}`);
			const selected = view.collection === "nodes" ? select(graph.nodes, matches) : view.collection === "edges" ? select(graph.edges, matches) : view.collection === "documents" ? select(report.documents) : select(graph.coverage);
			return ok({
				...context,
				...selected
			});
		});
	})))();
}

// dist/domain/analysisView/summarySchemas/interfaceBuilderSummarySchema.js
var interfaceBuilderSummaryViewResultSchema;
function init_interfaceBuilderSummarySchema() {
	return (init_interfaceBuilderSummarySchema = __esmMin((() => {
		init_bundleResourceRoot();
		init_analysisViewBase();
		init_interfaceBuilderView();
		interfaceBuilderSummaryViewResultSchema = z.strictObject({
			...summaryViewResultBase,
			parent_operation: z.literal("decode_interface_builder"),
			resource_root: bundleResourceRootSchema.optional(),
			summary: interfaceBuilderSummarySchema
		});
	})))();
}

// dist/domain/apple/machoEncryption.js
var hexAddress$1, offset, machoEncryptionCommandSchema, fragmentSchema, mappingSchema, machoEncryptedRangeSchema, machoEncryptionStatusSchema, malformedKinds, malformedKind, sliceEncryptionFields, validateMalformedKind, machoSliceEncryptionSchema, machoSliceEncryptionViewSchema;
function init_machoEncryption() {
	return (init_machoEncryption = __esmMin((() => {
		hexAddress$1 = z.string().regex(/^0x[a-f0-9]+$/u);
		offset = z.number().int().min(0);
		machoEncryptionCommandSchema = z.object({
			kind: z.enum(["LC_ENCRYPTION_INFO", "LC_ENCRYPTION_INFO_64"]),
			index: offset.describe("Load-command index within the slice."),
			cmdsize: offset,
			cryptoff: offset.nullable().describe("File offset of the range from the start of the slice; null when cmdsize is too short to hold it."),
			cryptsize: offset.nullable(),
			cryptid: offset.nullable().describe("Encryption system identifier as recorded; loader.h defines 0 as not encrypted."),
			pad: offset.nullable().describe("LC_ENCRYPTION_INFO_64 padding word; null for the 32-bit form.")
		});
		fragmentSchema = z.object({
			slice_start: offset,
			slice_end: offset,
			segment: z.string().nullable().describe("File-backed segment holding these bytes; null when unmapped."),
			vm_start: hexAddress$1.nullable().describe("VM address of slice_start; null when unmapped or when the segment has no VM size."),
			vm_end: hexAddress$1.nullable()
		});
		mappingSchema = z.discriminatedUnion("status", [z.object({
			status: z.literal("mapped"),
			fragments: z.array(fragmentSchema),
			sections: z.array(z.object({
				segment: z.string(),
				section: z.string()
			})).describe("File-backed sections the range overlaps; zero-fill and empty sections are excluded.")
		}), z.object({
			status: z.literal("unknown"),
			reason: z.string()
		})]);
		machoEncryptedRangeSchema = z.object({
			content: z.enum(["ciphertext", "plaintext"]).describe("ciphertext when cryptid is nonzero; analysis derived from those bytes does not describe program code."),
			slice_start: offset,
			slice_end: offset.describe("Exclusive end offset from the start of the slice."),
			container_start: offset,
			container_end: offset.describe("Exclusive end offset from the start of the input file."),
			mapping: mappingSchema
		});
		machoEncryptionStatusSchema = z.enum([
			"encrypted",
			"not-encrypted",
			"absent",
			"malformed",
			"unknown"
		]);
		malformedKinds = ["structure", "duplicate-commands"];
		malformedKind = z.enum(malformedKinds).nullable().describe("Malformed cause owned by the structural reader; duplicate-commands means every encryption command was structurally valid. Null for all other statuses.");
		sliceEncryptionFields = {
			architecture: z.string().nullable().describe("lipo slice name matched by CPU type, subtype and offset; null when unmatched."),
			cpu_type: offset.nullable(),
			cpu_subtype: offset.nullable(),
			container_file_offset: offset,
			size: offset,
			status: machoEncryptionStatusSchema.describe("absent only when every load command was read; malformed and unknown carry a reason."),
			malformed_kind: malformedKind,
			reason: z.string().nullable(),
			commands: z.array(machoEncryptionCommandSchema).describe("Encryption load commands in table order; a completed slice with more than two keeps the first two and states the total count in reason. Structural failures identify the invalid command, including commands beyond the retained pair."),
			range: machoEncryptedRangeSchema.nullable()
		};
		validateMalformedKind = (slice, context) => {
			if (slice.status === "malformed" !== (slice.malformed_kind !== null)) context.addIssue({
				code: "custom",
				path: ["malformed_kind"],
				message: "A malformed cause is required exactly when status is malformed"
			});
		};
		machoSliceEncryptionSchema = z.object(sliceEncryptionFields).superRefine(validateMalformedKind);
		machoSliceEncryptionViewSchema = z.strictObject(sliceEncryptionFields).superRefine(validateMalformedKind);
	})))();
}

// dist/domain/apple/bundleExecutableProvenance.js
var bundleExecutableProvenanceSchema, bundleExecutableProvenance;
function init_bundleExecutableProvenance() {
	return (init_bundleExecutableProvenance = __esmMin((() => {
		init_digests();
		init_bundleResourceRoot();
		bundleExecutableProvenanceSchema = z.strictObject({
			canonical_path: z.string().min(1),
			layout: appleBundleLayoutSchema,
			info_plist_path: z.string().min(1),
			info_plist_sha256: digestSchema,
			declared_executable: z.string().min(1),
			version_directory: z.string().min(1).exactOptional(),
			framework: z.strictObject({
				directory_name: z.string().min(1),
				matches_declared_executable: z.boolean()
			}).exactOptional()
		});
		bundleExecutableProvenance = (target) => target.bundleInfoPlist === undefined || target.bundleExecutableSelection === undefined ? undefined : {
			...target.bundleExecutableSelection,
			info_plist_path: target.bundleInfoPlist
		};
	})))();
}

// dist/domain/apple/carPlay.js
var carPlayCategories, carPlayCategorySchema, carPlaySceneRoles, carPlaySceneSchema, carPlayInfoPlistSchema, MAX_RETAINED_SCENE_RECORDS, carPlayEntitlementEntrySchema, carPlayEntitlementsSchema, CARPLAY_ENTITLEMENTS, projectCarPlayInfoPlist, projectCarPlayEntitlements, declaredBoolean, manifestOptions, dictionaryOf, stringField;
function init_carPlay() {
	return (init_carPlay = __esmMin((() => {
		init_isRecord();
		carPlayCategories = [
			"audio",
			"communication",
			"driving-task",
			"ev-charging",
			"fueling",
			"navigation",
			"parking",
			"public-safety",
			"quick-food-ordering",
			"video",
			"voice-based-conversation"
		];
		carPlayCategorySchema = z.enum(carPlayCategories);
		carPlaySceneRoles = [
			"CPTemplateApplicationSceneSessionRoleApplication",
			"CPTemplateApplicationDashboardSceneSessionRoleApplication",
			"CPTemplateApplicationInstrumentClusterSceneSessionRoleApplication"
		];
		carPlaySceneSchema = z.strictObject({
			role: z.enum(carPlaySceneRoles),
			configuration_name: z.string().nullable(),
			scene_class_name: z.string().nullable(),
			delegate_class_name: z.string().nullable()
		});
		carPlayInfoPlistSchema = z.strictObject({
			declared: z.boolean().nullable(),
			scenes: z.array(carPlaySceneSchema),
			scenes_total: z.number().int().min(0),
			scenes_truncated: z.boolean(),
			supports_dashboard_navigation_scene: z.boolean().nullable(),
			supports_instrument_cluster_navigation_scene: z.boolean().nullable(),
			instrument_cluster_navigation_scene_options_declared: z.boolean().nullable()
		});
		MAX_RETAINED_SCENE_RECORDS = 32;
		carPlayEntitlementEntrySchema = z.strictObject({
			entitlement: z.string(),
			category: carPlayCategorySchema,
			deprecated: z.boolean(),
			enabled: z.boolean().nullable()
		});
		carPlayEntitlementsSchema = z.strictObject({
			status: z.enum(["observed", "unknown"]),
			entitlements: z.array(carPlayEntitlementEntrySchema),
			categories: z.array(carPlayCategorySchema),
			video_supported: z.boolean().nullable()
		});
		CARPLAY_ENTITLEMENTS = [
			{
				entitlement: "com.apple.developer.carplay-audio",
				category: "audio",
				deprecated: false
			},
			{
				entitlement: "com.apple.developer.carplay-communication",
				category: "communication",
				deprecated: false
			},
			{
				entitlement: "com.apple.developer.carplay-driving-task",
				category: "driving-task",
				deprecated: false
			},
			{
				entitlement: "com.apple.developer.carplay-charging",
				category: "ev-charging",
				deprecated: false
			},
			{
				entitlement: "com.apple.developer.carplay-fueling",
				category: "fueling",
				deprecated: false
			},
			{
				entitlement: "com.apple.developer.carplay-maps",
				category: "navigation",
				deprecated: false
			},
			{
				entitlement: "com.apple.developer.carplay-parking",
				category: "parking",
				deprecated: false
			},
			{
				entitlement: "com.apple.developer.carplay-public-safety",
				category: "public-safety",
				deprecated: false
			},
			{
				entitlement: "com.apple.developer.carplay-quick-ordering",
				category: "quick-food-ordering",
				deprecated: false
			},
			{
				entitlement: "com.apple.developer.carplay-video",
				category: "video",
				deprecated: false
			},
			{
				entitlement: "com.apple.developer.carplay-voice-based-conversation",
				category: "voice-based-conversation",
				deprecated: false
			},
			{
				entitlement: "com.apple.developer.carplay-messaging",
				category: "communication",
				deprecated: true
			},
			{
				entitlement: "com.apple.developer.carplay-calling",
				category: "communication",
				deprecated: true
			},
			{
				entitlement: "com.apple.developer.playable-content",
				category: "audio",
				deprecated: true
			}
		];
		projectCarPlayInfoPlist = (value, wrappedScalars) => {
			const root = dictionaryOf(value, wrappedScalars);
			const noManifest = {
				declared: false,
				scenes: [],
				scenes_total: 0,
				scenes_truncated: false,
				supports_dashboard_navigation_scene: false,
				supports_instrument_cluster_navigation_scene: false,
				instrument_cluster_navigation_scene_options_declared: false
			};
			if (root === undefined || !Object.hasOwn(root, "UIApplicationSceneManifest")) return noManifest;
			const manifest = dictionaryOf(root.UIApplicationSceneManifest, wrappedScalars);
			if (manifest === undefined) return {
				declared: null,
				scenes: [],
				scenes_total: 0,
				scenes_truncated: false,
				supports_dashboard_navigation_scene: null,
				supports_instrument_cluster_navigation_scene: null,
				instrument_cluster_navigation_scene_options_declared: null
			};
			const supportsDashboard = declaredBoolean(manifest, "CPSupportsDashboardNavigationScene");
			const supportsInstrumentCluster = declaredBoolean(manifest, "CPSupportsInstrumentClusterNavigationScene");
			const options = manifestOptions(manifest, "CPInstrumentClusterNavigationSceneOptions", wrappedScalars);
			const configurations = dictionaryOf(manifest.UISceneConfigurations, wrappedScalars);
			let scenesTotal = 0;
			if (configurations !== undefined) for (const role of carPlaySceneRoles) {
				if (!Object.hasOwn(configurations, role)) continue;
				const declared = configurations[role];
				scenesTotal += Array.isArray(declared) ? declared.length : 1;
			}
			const scenes = [];
			if (configurations !== undefined) for (const role of carPlaySceneRoles) {
				if (scenes.length >= MAX_RETAINED_SCENE_RECORDS) break;
				if (!Object.hasOwn(configurations, role)) continue;
				const declared = configurations[role];
				for (const entry of Array.isArray(declared) ? declared : [declared]) {
					if (scenes.length >= MAX_RETAINED_SCENE_RECORDS) break;
					const configuration = dictionaryOf(entry, wrappedScalars);
					scenes.push({
						role,
						configuration_name: configuration === undefined ? null : stringField(configuration, "UISceneConfigurationName"),
						scene_class_name: configuration === undefined ? null : stringField(configuration, "UISceneClassName"),
						delegate_class_name: configuration === undefined ? null : stringField(configuration, "UISceneDelegateClassName")
					});
				}
			}
			const declared = scenesTotal > 0 || supportsDashboard === true || supportsInstrumentCluster === true || options === true ? true : supportsDashboard === null || supportsInstrumentCluster === null || options === null || Object.hasOwn(manifest, "UISceneConfigurations") && configurations === undefined ? null : false;
			return {
				declared,
				scenes,
				scenes_total: scenesTotal,
				scenes_truncated: scenes.length < scenesTotal,
				supports_dashboard_navigation_scene: supportsDashboard,
				supports_instrument_cluster_navigation_scene: supportsInstrumentCluster,
				instrument_cluster_navigation_scene_options_declared: options
			};
		};
		projectCarPlayEntitlements = (value, wrappedScalars) => {
			const record = dictionaryOf(value, wrappedScalars);
			if (record === undefined) return {
				status: "unknown",
				entitlements: [],
				categories: [],
				video_supported: null
			};
			const entitlements = [];
			for (const spec of CARPLAY_ENTITLEMENTS) {
				if (!Object.hasOwn(record, spec.entitlement)) continue;
				const declared = record[spec.entitlement];
				entitlements.push({
					entitlement: spec.entitlement,
					category: spec.category,
					deprecated: spec.deprecated,
					enabled: declared === true ? true : declared === false ? false : null
				});
			}
			const categories = carPlayCategories.filter((category) => entitlements.some((entry) => entry.category === category && entry.enabled === true));
			const video = entitlements.find((entry) => entry.category === "video");
			return {
				status: "observed",
				entitlements,
				categories,
				video_supported: video === undefined ? false : video.enabled
			};
		};
		declaredBoolean = (record, key) => {
			if (!Object.hasOwn(record, key)) return false;
			const value = record[key];
			return typeof value === "boolean" ? value : null;
		};
		manifestOptions = (record, key, wrappedScalars) => {
			if (!Object.hasOwn(record, key)) return false;
			return dictionaryOf(record[key], wrappedScalars) === undefined ? null : true;
		};
		dictionaryOf = (value, wrappedScalars) => {
			const record = asRecord(value);
			return record === undefined || wrappedScalars?.has(record) ? undefined : record;
		};
		stringField = (record, key) => {
			if (!Object.hasOwn(record, key)) return null;
			const value = record[key];
			return typeof value === "string" ? value : null;
		};
	})))();
}

// dist/domain/native/nativeInspection.js
var hexAddress, bytesHex, coverage, nativeCommandInvocationSchema, architectureSchema, permissionSchema, sectionSchema, segmentSchema, runtimeNameSchema, symbolSchema, importSymbolSchema, dependencySchema, loadCommandSchema, buildMetadataSchema, inspectMachoSchema, inspectSignatureSchema, inspectPlistSchema, listArchitecturesSchema, demangleSwiftSchema;
function init_nativeInspection() {
	return (init_nativeInspection = __esmMin((() => {
		init_bundleResourceRoot();
		init_bundleExecutableProvenance();
		init_digests();
		init_jsonRecord();
		init_jsonValue();
		init_machoEncryption();
		init_carPlay();
		hexAddress = z.string().regex(/^0x[a-fA-F0-9]+$/u);
		bytesHex = z.string().regex(/^(?:[0-9a-f]{2})*$/u);
		coverage = (item) => z.object({
			items: z.array(item),
			total: z.int().min(0).nullable(),
			exhaustive: z.boolean(),
			limitations: z.array(z.string())
		});
		nativeCommandInvocationSchema = z.object({
			tool: z.string().min(1),
			command: z.array(z.string()),
			tool_version: z.string().nullable(),
			version_reason: z.string().nullable(),
			executable_sha256: z.string().regex(/^[a-f0-9]{64}$/u),
			exit: z.object({
				code: z.int().nullable(),
				signal: z.string().nullable()
			}),
			stdout_bytes: z.int().min(0),
			stderr_bytes: z.int().min(0)
		});
		architectureSchema = z.object({
			name: z.string(),
			hidden: z.boolean().exactOptional(),
			cpu_type: z.string().nullable(),
			cpu_subtype: z.string().nullable(),
			file_offset: z.int().min(0).nullable().describe("Offset from the start of the input Mach-O container."),
			size: z.int().min(0).nullable(),
			alignment: z.int().min(0).nullable()
		});
		permissionSchema = z.object({
			read: z.boolean().nullable(),
			write: z.boolean().nullable(),
			execute: z.boolean().nullable(),
			raw: z.string().nullable()
		});
		sectionSchema = z.object({
			segment: z.string().nullable(),
			segment_bytes_hex: bytesHex.optional().describe("Original segment-name bytes before the first NUL, present when the name is not valid UTF-8 and `segment` is null."),
			name: z.string().nullable(),
			name_bytes_hex: bytesHex.optional().describe("Original section-name bytes before the first NUL, present when the name is not valid UTF-8 and `name` is null."),
			address: hexAddress.nullable(),
			size: z.int().min(0).nullable(),
			size_hex: hexAddress.optional().describe("Exact section size when it cannot be represented as a safe JSON integer."),
			file_offset: z.int().min(0).nullable().describe("Offset from the start of the selected Mach-O slice."),
			alignment: z.int().min(0).nullable(),
			alignment_exponent: z.int().min(0).optional().describe("Exact binary alignment exponent when the corresponding byte alignment is not a safe JSON integer."),
			flags: z.array(z.string())
		});
		segmentSchema = z.object({
			name: z.string().nullable(),
			name_bytes_hex: bytesHex.optional().describe("Original segment-name bytes before the first NUL, present when the name is not valid UTF-8 and `name` is null."),
			vm_address: hexAddress.nullable(),
			vm_size: z.int().min(0).nullable(),
			vm_size_hex: hexAddress.optional().describe("Exact VM size when it cannot be represented as a safe JSON integer."),
			file_offset: z.int().min(0).nullable().describe("Offset from the start of the selected Mach-O slice."),
			file_offset_hex: hexAddress.optional().describe("Exact slice-relative file offset when it cannot be represented as a safe JSON integer."),
			file_size: z.int().min(0).nullable(),
			file_size_hex: hexAddress.optional().describe("Exact file size when it cannot be represented as a safe JSON integer."),
			maximum_permissions: permissionSchema,
			initial_permissions: permissionSchema,
			sections: coverage(sectionSchema)
		});
		runtimeNameSchema = z.string().nullable().describe("Symbol-table `name` without the one leading underscore Darwin adds to language-level symbols (`_main` is `main`, `__ZN3rea3addEii` is `_ZN3rea3addEii`), as LLDB and dlsym name it and observe_native_calls function breakpoints accept; a name without that underscore, such as `-[Class selector]`, is unchanged. Null when `name` is null or nothing remains.");
		symbolSchema = z.object({
			/** Exact Mach-O symbol-table name, the source fact. */
			name: z.string(),
			runtime_name: runtimeNameSchema,
			address: hexAddress.nullable(),
			weak: z.boolean().nullable(),
			reexport: z.boolean().nullable(),
			source: z.string().nullable()
		});
		importSymbolSchema = z.object({
			/** Resolved symbol identity; null when the textual row has multiple parses. */
			name: z.string().nullable(),
			runtime_name: runtimeNameSchema,
			/** Exact import text retained when a chained suffix makes identity ambiguous. */
			raw_name: z.string().nullable(),
			name_status: z.enum(["exact", "ambiguous"]),
			/** Addend is unknown when only the ambiguous text expression is available. */
			addend: hexAddress.nullable(),
			address: hexAddress.nullable(),
			weak: z.boolean().nullable(),
			reexport: z.boolean().nullable(),
			source: z.string().nullable()
		});
		dependencySchema = z.object({
			path: z.string().nullable(),
			path_bytes_hex: bytesHex.optional().describe("Original load-command path bytes before the first NUL, present when the path is not valid UTF-8 and `path` is null."),
			kind: z.string(),
			current_version: z.string().nullable(),
			compatibility_version: z.string().nullable()
		});
		loadCommandSchema = z.object({
			index: z.int().min(0),
			kind: z.string(),
			fields: jsonRecordSchema(z.union([
				z.string(),
				z.number(),
				z.null()
			]))
		});
		buildMetadataSchema = z.object({
			platform: z.string().nullable(),
			minimum_os: z.string().nullable(),
			sdk: z.string().nullable(),
			tools: z.array(z.object({
				name: z.string(),
				version: z.string()
			}))
		});
		inspectMachoSchema = z.object({
			bundle_provenance: bundleExecutableProvenanceSchema.exactOptional(),
			format: z.enum(["mach-o", "mach-o-universal"]),
			/** Exact lipo slice selected for inspection and its offset in the input container. */
			selected_architecture: z.object({
				name: z.string().nullable().describe("Exact architecture name selected from lipo output; null when selection is unknown."),
				container_file_offset: z.int().min(0).nullable().describe("Offset of the selected slice from the start of the input Mach-O container; null when unknown.")
			}),
			endian: z.enum(["little", "big"]).nullable(),
			word_size: z.union([z.literal(32), z.literal(64)]).nullable(),
			file_type: z.string().nullable(),
			flags: z.array(z.string()),
			uuid: z.string().nullable(),
			entrypoints: coverage(z.object({ file_offset: z.int().min(0).describe("LC_MAIN entry offset from the start of the selected Mach-O slice.") })),
			architectures: coverage(architectureSchema),
			build_metadata: coverage(buildMetadataSchema),
			load_commands: coverage(loadCommandSchema),
			dependencies: coverage(dependencySchema),
			imports: coverage(importSymbolSchema),
			exports: coverage(symbolSchema),
			segments: coverage(segmentSchema),
			encryption: coverage(machoSliceEncryptionSchema).describe("LC_ENCRYPTION_INFO(_64) status of every slice, read from load commands only."),
			provenance: z.array(nativeCommandInvocationSchema),
			limitations: z.array(z.string())
		});
		inspectSignatureSchema = z.object({
			bundle_provenance: bundleExecutableProvenanceSchema.exactOptional(),
			signed: z.boolean(),
			identifier: z.string().nullable(),
			team_identifier: z.string().nullable(),
			format: z.string().nullable(),
			cdhashes: z.array(z.string()),
			hash_algorithms: z.array(z.string()),
			authorities: z.array(z.string()),
			designated_requirement: z.string().nullable(),
			entitlements: jsonValueSchema.nullable(),
			carplay: carPlayEntitlementsSchema.exactOptional().describe("CarPlay entitlement categories derived from `entitlements`, including video_supported for the CarPlay video app entitlement; omitted in older Evidence."),
			timestamp: z.string().nullable(),
			hardened_runtime: z.boolean().nullable(),
			/** Which slice the facts above describe, and what is known of the others. */
			slices: z.strictObject({
				described: z.string().nullable().describe("codesign architecture of the slice the identity, hashes, designated requirement, entitlements and runtime state describe: the selector REA passed for a universal file, or the architecture codesign names for a thin one (null when it names none). Its signing state is the top-level signed."),
				architectures: z.array(z.string()).describe("Known codesign architectures of every slice of the admitted file, from its universal header when it has one, even when codesign displays the selected slice as thin. More than one means the facts above cover only the described slice."),
				unmapped: z.boolean().describe("Some slices have no known codesign architecture; their signing states are unknown."),
				checked: z.array(z.string()).describe("Architectures whose own signing state codesign was asked for, one call per slice when there is more than one. A slice in architectures other than the described one and missing here has an unknown state."),
				unsigned: z.array(z.string()).describe("The checked architectures codesign reported unsigned.")
			}),
			provenance: z.array(nativeCommandInvocationSchema),
			limitations: z.array(z.string())
		});
		inspectPlistSchema = z.object({
			format: z.enum([
				"xml",
				"binary",
				"json",
				"unknown"
			]),
			value: jsonValueSchema,
			bundle: z.object({
				identifier: z.string().nullable(),
				executable: z.string().nullable(),
				name: z.string().nullable(),
				version: z.string().nullable(),
				short_version: z.string().nullable()
			}),
			carplay: carPlayInfoPlistSchema.exactOptional().describe("CarPlay scene declaration projected from `value`'s UIApplicationSceneManifest; omitted in older Evidence."),
			source_path: z.string(),
			source_sha256: digestSchema.optional().describe("SHA-256 of the plist bytes read for this result; omitted in older Evidence."),
			resource_root: bundleResourceRootSchema.optional(),
			provenance: z.array(nativeCommandInvocationSchema),
			limitations: z.array(z.string())
		});
		listArchitecturesSchema = z.object({
			architectures: coverage(architectureSchema),
			provenance: z.array(nativeCommandInvocationSchema),
			limitations: z.array(z.string())
		});
		demangleSwiftSchema = z.object({
			symbols: z.array(z.object({
				input: z.string(),
				output: z.string(),
				status: z.enum([
					"demangled",
					"unchanged",
					"invalid"
				])
			})),
			provenance: z.array(nativeCommandInvocationSchema),
			limitations: z.array(z.string())
		});
	})))();
}

// dist/domain/analysisView/machoView.js
var MACHO_COLLECTIONS, machoViewRequestSchema, shape, exactRows, machoViewRows, machoViewContextSchema, collectionCountSchema, machoSummarySchema, summarizeMacho, projectMachoView;
function init_machoView() {
	return (init_machoView = __esmMin((() => {
		init_analysisViewBase();
		init_byteBoundedViewRows();
		init_viewParentIdentity();
		init_analysisViewErrors();
		init_canonicalOrdering();
		init_binaryTargetTypes();
		init_machoEncryption();
		init_nativeInspection();
		init_result();
		init_analysisViewParent();
		init_analysisViewCoverage();
		init_evidence();
		MACHO_COLLECTIONS = [
			"entrypoints",
			"architectures",
			"build_metadata",
			"load_commands",
			"dependencies",
			"imports",
			"exports",
			"segments",
			"encryption"
		];
		machoViewRequestSchema = z.strictObject({
			kind: z.literal("macho"),
			facet: z.enum([...MACHO_COLLECTIONS, "provenance"]),
			offset: z.int().nonnegative().default(0),
			limit: z.int().positive().default(64)
		});
		({shape} = inspectMachoSchema);
		exactRows = (rows) => z.array(z.strictObject(rows.element.shape));
		machoViewRows = {
			entrypoints: exactRows(shape.entrypoints.shape.items),
			architectures: exactRows(shape.architectures.shape.items),
			build_metadata: exactRows(shape.build_metadata.shape.items),
			load_commands: exactRows(shape.load_commands.shape.items),
			dependencies: exactRows(shape.dependencies.shape.items),
			imports: exactRows(shape.imports.shape.items),
			exports: exactRows(shape.exports.shape.items),
			segments: exactRows(shape.segments.shape.items),
			encryption: z.array(machoSliceEncryptionViewSchema),
			provenance: exactRows(shape.provenance)
		};
		machoViewContextSchema = z.strictObject({
			source_total: z.int().nonnegative().nullable(),
			source_exhaustive: z.boolean()
		});
		collectionCountSchema = z.strictObject({
			returned: z.int().nonnegative(),
			total: z.int().nonnegative().nullable(),
			exhaustive: z.boolean()
		});
		machoSummarySchema = z.strictObject({
			bundle_provenance: shape.bundle_provenance,
			format: shape.format,
			selected_architecture: shape.selected_architecture,
			endian: shape.endian,
			word_size: shape.word_size,
			file_type: shape.file_type,
			flags: shape.flags,
			uuid: shape.uuid,
			collections: z.strictObject(Object.fromEntries(MACHO_COLLECTIONS.map((name) => [name, collectionCountSchema]))),
			provenance_count: z.int().nonnegative(),
			limitation_count: z.int().nonnegative()
		});
		summarizeMacho = (report, parentLimitations) => {
			const collections = {};
			const allLimitations = [...parentLimitations, ...report.limitations];
			let returned = 0;
			for (const name of MACHO_COLLECTIONS) {
				const { items, total, exhaustive, limitations } = report[name];
				const count = items.length;
				collections[name] = {
					returned: count,
					total,
					exhaustive
				};
				returned += count;
				for (const limitation of limitations) allLimitations.push(limitation);
			}
			const limitations = uniqueSorted(allLimitations);
			return {
				limitations,
				returned,
				summary: {
					...report.bundle_provenance === undefined ? {} : { bundle_provenance: report.bundle_provenance },
					format: report.format,
					selected_architecture: report.selected_architecture,
					endian: report.endian,
					word_size: report.word_size,
					file_type: report.file_type,
					flags: report.flags,
					uuid: report.uuid,
					collections,
					provenance_count: report.provenance.length,
					limitation_count: limitations.length
				}
			};
		};
		projectMachoView = createReportProjector(inspectMachoSchema, ["summary", "macho"], "Mach-O inspection supports summary and macho views.", (parent, view, retainedReport) => {
			const file = evidenceFileTarget(parent);
			if (file !== undefined && !isMachOFormat(file.format)) return invalidAnalysisViewSubject("Mach-O parent Evidence subject must identify a thin or universal Mach-O.");
			const report = retainedReport;
			const incomplete = MACHO_COLLECTIONS.filter((name) => !report[name].exhaustive);
			const subject = evidenceSubjectTarget(parent.subject);
			const shared = {
				...viewParentIdentity(parent, "inspect_macho"),
				artifact: subject === undefined ? {
					path: "",
					sha256: null
				} : {
					path: subject.path,
					sha256: subject.sha256
				},
				unknowns: [...incomplete.length === 0 ? [] : [`Inspection did not establish exhaustive ${incomplete.join(", ")}; page exhaustion does not establish absence of unreturned rows.`], ...file === undefined ? ["The parent has no recorded subject, so the inspected artifact path and SHA-256 are unknown."] : []]
			};
			if (view.kind === "summary") {
				const { summary, limitations, returned } = summarizeMacho(report, parent.limitations);
				return completeSummaryView({
					...shared,
					limitations
				}, view, summary, returned);
			}
			const source = view.facet === "provenance" ? {
				items: report.provenance,
				total: report.provenance.length,
				exhaustive: true,
				limitations: []
			} : report[view.facet];
			const common = {
				kind: "macho",
				...shared,
				limitations: uniqueSorted([
					...parent.limitations,
					...report.limitations,
					...source.limitations
				]),
				source_total: source.total,
				source_exhaustive: source.exhaustive
			};
			const { rows: item, total } = selectByteBoundedViewRowsWithSingleRowFallback(source.items, view, {
				matches: undefined,
				project: (row) => row
			}, {
				parentEvidenceId: parent.evidenceId,
				facet: `Mach-O ${view.facet}`,
				envelope: {
					...common,
					view,
					item: [],
					coverage: PLACEHOLDER_COVERAGE
				}
			});
			const selection = {
				view: { ...view },
				item
			};
			return ok({
				...common,
				...selection,
				coverage: pageViewCoverage(view.offset, item.length, total)
			});
		});
	})))();
}

// dist/domain/analysisView/summarySchemas/machoSummarySchema.js
var machoSummaryViewResultSchema;
function init_machoSummarySchema() {
	return (init_machoSummarySchema = __esmMin((() => {
		init_analysisViewBase();
		init_machoView();
		machoSummaryViewResultSchema = producerSummarySchema("inspect_macho", machoSummarySchema);
	})))();
}

// dist/domain/analysisView/managedArtifactView.js
var managedViewRequestSchema, managedViewItemSchema, managedSummarySchema, managedViewContextSchema, managedViewIdentityUnknowns, projectManagedArtifactView;
function init_managedArtifactView() {
	return (init_managedArtifactView = __esmMin((() => {
		init_byteBoundedViewRows();
		init_analysisViewBase();
		init_viewParentIdentity();
		init_evidence();
		init_canonicalOrdering();
		init_managedArtifact();
		init_managedModuleIdentity();
		init_managedInspectionEvidence();
		init_result();
		init_analysisViewParent();
		init_analysisViewCoverage();
		managedViewRequestSchema = z.strictObject({
			kind: z.literal("managed"),
			collection: z.enum([
				"references",
				"resources",
				"attributes"
			]),
			offset: z.int().nonnegative().default(0),
			limit: z.int().positive().default(64)
		});
		managedViewItemSchema = z.union([
			managedArtifactInspectionSchema.shape.references,
			managedArtifactInspectionSchema.shape.resources,
			managedArtifactInspectionSchema.shape.attributes
		]);
		managedSummarySchema = managedArtifactInspectionSchema.omit({
			references: true,
			resources: true,
			attributes: true
		}).extend({
			reported_counts: z.strictObject({
				references: z.int().nonnegative(),
				resources: z.int().nonnegative(),
				attributes: z.int().nonnegative()
			}),
			identity_scope: managedMemberInspectionSchema.shape.identity_scope
		});
		managedViewContextSchema = z.strictObject({
			identity_scope: managedMemberInspectionSchema.shape.identity_scope,
			source_metadata_status: managedArtifactInspectionSchema.shape.metadata.shape.status,
			unresolved_module_name: managedArtifactInspectionSchema.shape.metadata.shape.unresolved_module_name,
			source_coverage: managedArtifactInspectionSchema.shape.coverage
		});
		managedViewIdentityUnknowns = (parent, mvid) => [
			"Metadata tokens are build-local coordinates bound to the recorded artifact SHA-256 and module MVID; this view does not load or execute the assembly.",
			...evidenceFileTarget(parent) === undefined ? ["The parent has no recorded subject; its normalized artifact identity cannot be cross-checked against a subject digest."] : [],
			...mvid === null ? ["The module MVID is unknown; tokens cannot establish a cross-observation module match."] : []
		];
		projectManagedArtifactView = createReportProjector(managedArtifactInspectionSchema, ["summary", "managed"], "Managed artifact inspection supports summary and managed views.", (parent, view, report) => {
			const scope = validateManagedTokenScope(report, "inspect_managed_artifact", parent.evidenceId);
			if (!scope.ok) return scope;
			const identity_scope = {
				token_identity: "build-local",
				requires_artifact_sha256: report.artifact.sha256,
				requires_mvid: managedModuleRow(report)?.mvid ?? null
			};
			const shared = {
				...viewParentIdentity(parent, "inspect_managed_artifact"),
				artifact: {
					path: report.artifact.path,
					sha256: report.artifact.sha256
				},
				limitations: uniqueSorted([...parent.limitations, ...report.limitations]),
				unknowns: ["Collection counts and pages cover producer-returned rows; metadata completeness remains the original metadata status and coverage, not an absence claim about unreturned rows.", ...managedViewIdentityUnknowns(parent, identity_scope.requires_mvid)]
			};
			if (view.kind === "summary") {
				const { references, resources, attributes, ...summary } = report;
				const reported_counts = {
					references: references.length,
					resources: resources.length,
					attributes: attributes.length
				};
				const total = references.length + resources.length + attributes.length;
				return completeSummaryView(shared, view, {
					...summary,
					reported_counts,
					identity_scope
				}, total);
			}
			const envelope = {
				kind: "managed",
				view,
				...shared,
				identity_scope,
				source_metadata_status: report.metadata.status,
				...report.metadata.unresolved_module_name === undefined ? {} : { unresolved_module_name: report.metadata.unresolved_module_name },
				source_coverage: report.coverage
			};
			const page = (collection) => {
				const { rows: item, total } = selectByteBoundedViewRowsWithSingleRowFallback(collection, view, {
					matches: undefined,
					project: (row) => row
				}, {
					parentEvidenceId: parent.evidenceId,
					facet: `managed artifact ${view.collection}`,
					envelope: {
						...envelope,
						item: [],
						coverage: PLACEHOLDER_COVERAGE
					}
				});
				return ok({
					...envelope,
					item,
					coverage: pageViewCoverage(view.offset, item.length, total)
				});
			};
			switch (view.collection) {
				case "references": return page(report.references);
				case "resources": return page(report.resources);
				case "attributes": return page(report.attributes);
			}
		});
	})))();
}

// dist/domain/analysisView/managedMemberViewSchemas.js
var member, rows$1, pageRequest, namedRequest, declaredRequest, fieldsOf, requestFor, managedMembersViewRequestSchema, sourceIndex$1, rowsOf, tokenRow, declaredRow, managedMembersViewPageSchema, nullableCount, managedMemberSummarySchema, managedMembersViewContextSchema;
function init_managedMemberViewSchemas() {
	return (init_managedMemberViewSchemas = __esmMin((() => {
		init_analysisViewPageFields();
		init_managedArtifact();
		init_managedUnresolvedDefinitions();
		member = managedMemberInspectionSchema.shape;
		rows$1 = {
			types: member.types.element,
			exported_types: member.exported_types.unwrap().element,
			fields: member.fields.element,
			methods: member.methods.element,
			member_refs: member.member_refs.element,
			call_edges: member.call_edges.element,
			field_accesses: member.field_accesses.element,
			user_strings: member.user_strings.unwrap().shape.literals.element,
			unresolved_definitions: unresolvedDefinitionSchema
		};
		pageRequest = analysisViewPageFields("managed-members");
		namedRequest = {
			...pageRequest,
			names: z.array(z.string()).exactOptional().describe("Exact name, called-method target_name or accessed field_name; empty matches nothing.")
		};
		declaredRequest = {
			...namedRequest,
			declaring_types: z.array(z.string()).exactOptional().describe("Exact defining type (fields/methods), parent type (member_refs), or target type (call_edges/field_accesses). Filters intersect.")
		};
		fieldsOf = (schema) => z.array(schema).exactOptional().describe("Project columns; source_index, row tokens and source offsets always remain. Omit for original full rows.");
		requestFor = (collection, base, fields) => z.strictObject({
			...base,
			collection: z.literal(collection),
			fields: fieldsOf(fields)
		});
		managedMembersViewRequestSchema = z.discriminatedUnion("collection", [
			requestFor("types", namedRequest, rows$1.types.keyof()),
			requestFor("exported_types", namedRequest, rows$1.exported_types.keyof()),
			requestFor("fields", declaredRequest, rows$1.fields.keyof()),
			requestFor("methods", declaredRequest, rows$1.methods.keyof()),
			requestFor("member_refs", declaredRequest, rows$1.member_refs.keyof()),
			requestFor("call_edges", declaredRequest, rows$1.call_edges.keyof()),
			requestFor("field_accesses", declaredRequest, rows$1.field_accesses.keyof()),
			requestFor("user_strings", pageRequest, rows$1.user_strings.keyof()),
			z.strictObject({
				...pageRequest,
				collection: z.literal("unresolved_definitions")
			})
		]);
		sourceIndex$1 = { source_index: z.int().nonnegative().exactOptional() };
		rowsOf = (collection, row) => z.strictObject({
			collection: z.literal(collection),
			rows: z.array(row.extend(sourceIndex$1)),
			source_count: z.int().nonnegative().exactOptional(),
			unresolved_filter_rows: z.int().nonnegative().exactOptional()
		});
		tokenRow = {
			token: true,
			row_offset: true
		};
		declaredRow = {
			...tokenRow,
			declaring_type_token: true
		};
		managedMembersViewPageSchema = z.discriminatedUnion("collection", [
			rowsOf("types", rows$1.types.partial().required(tokenRow)),
			rowsOf("exported_types", rows$1.exported_types.partial().required(tokenRow)),
			rowsOf("fields", rows$1.fields.partial().required(declaredRow)),
			rowsOf("methods", rows$1.methods.partial().required(declaredRow)),
			rowsOf("member_refs", rows$1.member_refs.partial().required({
				...tokenRow,
				parent_token: true
			})),
			rowsOf("call_edges", rows$1.call_edges.partial().required({
				caller_token: true,
				il_offset: true,
				target_token: true,
				opcode: true
			})),
			rowsOf("field_accesses", rows$1.field_accesses.partial().required({
				method_token: true,
				il_offset: true,
				field_token: true,
				opcode: true
			})),
			rowsOf("user_strings", rows$1.user_strings.partial().required({
				token: true,
				offset: true
			})),
			z.strictObject({
				collection: z.literal("unresolved_definitions"),
				rows: z.array(rows$1.unresolved_definitions),
				source_count: z.int().nonnegative().exactOptional(),
				unresolved_filter_rows: z.int().nonnegative().exactOptional()
			})
		]);
		nullableCount = z.int().nonnegative().nullable();
		managedMemberSummarySchema = z.strictObject({
			signature_resolution: member.signature_resolution,
			nesting_read: member.nesting_read,
			artifact: member.artifact,
			module: member.module,
			assembly: member.assembly,
			metadata: member.metadata,
			identity_scope: member.identity_scope,
			selection: member.selection,
			method_rows: member.method_rows,
			unresolved_method_names_examined: z.boolean().exactOptional(),
			coverage: member.coverage,
			user_strings: z.strictObject({
				state: member.user_strings.unwrap().shape.state,
				issues: member.user_strings.unwrap().shape.issues
			}).nullable(),
			limitations: member.limitations,
			reported_counts: z.strictObject({
				types: z.int().nonnegative(),
				exported_types: nullableCount,
				fields: z.int().nonnegative(),
				methods: z.int().nonnegative(),
				member_refs: z.int().nonnegative(),
				call_edges: z.int().nonnegative(),
				field_accesses: z.int().nonnegative(),
				user_strings: nullableCount,
				unresolved_definitions: z.int().nonnegative().exactOptional()
			})
		});
		managedMembersViewContextSchema = z.strictObject({
			module: member.module.exactOptional(),
			signature_resolution: member.signature_resolution,
			nesting_read: member.nesting_read,
			identity_scope: member.identity_scope,
			selection: member.selection,
			method_rows: member.method_rows,
			source_metadata_status: member.metadata.shape.status,
			unresolved_module_name: member.metadata.shape.unresolved_module_name,
			source_coverage: member.coverage,
			unresolved_method_names_examined: z.boolean().exactOptional()
		});
	})))();
}

// dist/domain/analysisView/summarySchemas/managedSummarySchemas.js
var managedArtifactSummaryViewResultSchema, managedMemberSummaryViewResultSchema;
function init_managedSummarySchemas() {
	return (init_managedSummarySchemas = __esmMin((() => {
		init_analysisViewBase();
		init_managedArtifactView();
		init_managedMemberViewSchemas();
		managedArtifactSummaryViewResultSchema = producerSummarySchema("inspect_managed_artifact", managedSummarySchema);
		managedMemberSummaryViewResultSchema = producerSummarySchema("inspect_managed_members", managedMemberSummarySchema);
	})))();
}

// dist/domain/analysisView/nativeViewContext.js
var nativeViewSourceContext, nativeViewParentContext;
function init_nativeViewContext() {
	return (init_nativeViewContext = __esmMin((() => {
		init_digests();
		init_evidence();
		init_jsonValue();
		init_viewParentIdentity();
		nativeViewSourceContext = {
			source_provider: providerSchema.nullable(),
			source_analysis_profile_digest: digestSchema.nullable(),
			source_parameters: jsonValueSchema
		};
		nativeViewParentContext = (parent, operation) => ({
			...viewParentIdentity(parent, operation),
			artifact: parent.artifact ?? null,
			source_provider: parent.provider ?? null,
			source_analysis_profile_digest: parent.analysisProfile?.digest ?? null,
			source_parameters: jsonValueSchema.parse(parent.parameters ?? null)
		});
	})))();
}

// dist/domain/native/nativeInventory.js
var addressedValueSchema, nativeInventoryRowsSchemas, nativeInventoryOperationSchema, analysisBookmarkSchema;
function init_nativeInventory() {
	return (init_nativeInventory = __esmMin((() => {
		init_nativeOperations();
		init_nativeSymbol();
		init_nativeString();
		init_result();
		init_analysisErrorCore();
		init_nativeProviderOutput();
		addressedValueSchema = z.object({
			address: z.string(),
			value: z.string(),
			symbol: nativeSymbolMetadataSchema.exactOptional(),
			objc_class_label: z.literal("hopper_legacy_class_object").exactOptional(),
			procedure: z.object({
				external: z.boolean(),
				thunk: z.boolean(),
				thunk_target: z.string().nullable()
			}).exactOptional(),
			string: z.object({
				encoding: z.string(),
				termination: z.enum(["missing", "present_or_not_required"]),
				byte_length: z.number().int().min(0)
			}).exactOptional(),
			matched_aliases: z.array(z.string()).min(1).exactOptional().describe("Procedure search only: the procedure's secondary names that matched. value stays its primary name.")
		});
		nativeInventoryRowsSchemas = {
			names: z.array(addressedValueSchema),
			strings: z.array(analysisStringSchema)
		};
		nativeInventoryOperationSchema = z.enum(NATIVE_INVENTORY_OPERATIONS);
		analysisBookmarkSchema = z.strictObject({
			address: z.string(),
			name: z.string().nullable()
		});
	})))();
}

// dist/domain/native/literalFeatureMatch.js
var literalFeatureMatchSchema;
function init_literalFeatureMatch() {
	return (init_literalFeatureMatch = __esmMin((() => {
		init_nativeString();
		init_nativeInventory();
		literalFeatureMatchSchema = z.discriminatedUnion("type", [analysisStringSchema.extend({ type: z.literal("string") }), addressedValueSchema.extend({ type: z.literal("procedure") })]);
	})))();
}

// dist/domain/native/literalFeatureTrace.js
var literalFeatureReferenceSchema, literalFeatureTraceSchema;
function init_literalFeatureTrace() {
	return (init_literalFeatureTrace = __esmMin((() => {
		init_literalFeatureMatch();
		init_nativeObservation();
		literalFeatureReferenceSchema = z.object({
			target_address: z.string(),
			source_address: z.string(),
			containing_procedure: traceContainingProcedureSchema,
			source_classifications: z.array(z.strictObject({
				kind: z.literal("stored_pointer"),
				provenance: z.string(),
				width: z.int().positive()
			})).exactOptional().describe("Provider-reported source classifications; omission means none were supplied. The list need not exhaust all kinds.")
		});
		literalFeatureTraceSchema = z.object({
			query: z.string(),
			search_mode: z.literal("literal"),
			matches: z.array(literalFeatureMatchSchema),
			references: z.array(literalFeatureReferenceSchema).describe("References to matched start addresses only; references to interior bytes of strings and procedures are not searched. Empty does not establish absence."),
			truncated: z.boolean().describe("True only when a provider reports a reference cap; false does not establish complete reference coverage."),
			residual_unknowns: z.array(z.string())
		});
	})))();
}

// dist/domain/analysisView/nativeFeatureTraceView.js
var page$2, nativeFeatureTraceRequests, nativeFeatureTraceViewRequestSchema, nativeFeatureTraceViewItems, nativeFeatureTraceSummarySchema, projectNativeFeatureTraceView;
function init_nativeFeatureTraceView() {
	return (init_nativeFeatureTraceView = __esmMin((() => {
		init_nativeViewContext();
		init_analysisViewPageFields();
		init_literalFeatureMatch();
		init_literalFeatureTrace();
		init_result();
		init_byteBoundedViewRows();
		init_analysisViewParent();
		init_analysisViewShape();
		init_analysisViewCoverage();
		page$2 = analysisViewPageFields("native-feature-trace");
		nativeFeatureTraceRequests = {
			matches: z.strictObject({
				...page$2,
				collection: z.literal("matches"),
				address: z.string().min(1).optional().describe("Select rows with this exact retained address.")
			}),
			references: z.strictObject({
				...page$2,
				collection: z.literal("references"),
				source_address: z.string().min(1).optional().describe("Select this exact retained source address."),
				target_address: z.string().min(1).optional().describe("Select this exact retained target address.")
			}),
			unknowns: z.strictObject({
				...page$2,
				collection: z.literal("unknowns")
			})
		};
		nativeFeatureTraceViewRequestSchema = z.discriminatedUnion("collection", [
			nativeFeatureTraceRequests.matches,
			nativeFeatureTraceRequests.references,
			nativeFeatureTraceRequests.unknowns
		]);
		nativeFeatureTraceViewItems = {
			matches: z.strictObject({
				collection: z.literal("matches"),
				rows: z.array(indexedValueRowSchema(literalFeatureMatchSchema))
			}),
			references: z.strictObject({
				collection: z.literal("references"),
				rows: z.array(indexedValueRowSchema(literalFeatureReferenceSchema))
			}),
			unknowns: z.strictObject({
				collection: z.literal("unknowns"),
				rows: z.array(indexedValueRowSchema(z.string()))
			})
		};
		nativeFeatureTraceSummarySchema = z.strictObject({
			query: z.string(),
			search_mode: z.literal("literal"),
			matches: z.int().nonnegative(),
			references: z.int().nonnegative(),
			unknowns: z.int().nonnegative(),
			truncated: z.boolean()
		});
		projectNativeFeatureTraceView = createReportProjector(literalFeatureTraceSchema, ["summary", "native-feature-trace"], "Native feature traces support summary and native-feature-trace views.", (parent, view, trace) => {
			const shared = {
				...nativeViewParentContext(parent, "trace_feature"),
				limitations: boundedViewLimitations(parent),
				unknowns: ["Page coverage describes retained trace rows, not completeness of provider discovery. See the retained unknowns and source Evidence for limitations."],
				summary: {
					query: trace.query,
					search_mode: trace.search_mode,
					matches: trace.matches.length,
					references: trace.references.length,
					unknowns: trace.residual_unknowns.length,
					truncated: trace.truncated
				}
			};
			if (view.kind === "summary") return ok({
				...shared,
				kind: "summary",
				view,
				coverage: completeWithinViewCoverage(trace.matches.length + trace.references.length + trace.residual_unknowns.length)
			});
			const pageResult = (request, values, matches) => {
				const collection = request.collection;
				const envelope = {
					...shared,
					kind: "native-feature-trace",
					view: {
						...request,
						collection
					}
				};
				const { rows, total } = selectByteBoundedViewRowsWithSingleRowFallback(values, request, {
					matches,
					project: (value, source_index) => ({
						source_index,
						value
					})
				}, {
					parentEvidenceId: parent.evidenceId,
					facet: `native feature trace ${collection}`,
					envelope: {
						...envelope,
						items: {
							collection,
							rows: []
						},
						coverage: PLACEHOLDER_COVERAGE
					}
				});
				return ok({
					...envelope,
					items: {
						collection,
						rows
					},
					coverage: pageViewCoverage(request.offset, rows.length, total)
				});
			};
			switch (view.collection) {
				case "matches": return pageResult(view, trace.matches, view.address === undefined ? undefined : (row) => row.address === view.address);
				case "references": return pageResult(view, trace.references, view.source_address === undefined && view.target_address === undefined ? undefined : (row) => (view.source_address === undefined || row.source_address === view.source_address) && (view.target_address === undefined || row.target_address === view.target_address));
				case "unknowns": return pageResult(view, trace.residual_unknowns);
			}
		});
	})))();
}

// dist/domain/analysisView/summarySchemas/nativeFeatureTraceSummarySchema.js
var nativeFeatureTraceSummaryViewResultSchema;
function init_nativeFeatureTraceSummarySchema() {
	return (init_nativeFeatureTraceSummarySchema = __esmMin((() => {
		init_analysisViewBase();
		init_nativeFeatureTraceView();
		init_nativeViewContext();
		nativeFeatureTraceSummaryViewResultSchema = z.strictObject({
			...summaryViewResultBase,
			...nativeViewSourceContext,
			artifact: artifactSchema.nullable(),
			parent_operation: z.literal("trace_feature"),
			summary: nativeFeatureTraceSummarySchema
		});
	})))();
}

// dist/domain/native/functionMatching.js
var NATIVE_FUNCTION_MATCHING_PREDICATE, evidenceId, nativeMatchStateSchema, nativeFunctionMatchMemberSchema, nativeFunctionByteSourceSchema, nativeFunctionByteSourceGuidance, nativeFunctionMatchSchema, nativeFunctionMatchingSummarySchema, nativeFunctionMatchingContextSchema, nativeFunctionMatchingSchema;
function init_functionMatching() {
	return (init_functionMatching = __esmMin((() => {
		init_canonicalDigest();
		init_digests();
		init_evidenceReference();
		NATIVE_FUNCTION_MATCHING_PREDICATE = "rea.native-function-matching";
		evidenceId = prefixedDigestSchema("ev");
		nativeMatchStateSchema = z.enum([
			"matched",
			"only_left",
			"only_right",
			"unresolved"
		]);
		nativeFunctionMatchMemberSchema = z.strictObject({
			function_id: z.string().min(1),
			inventory_evidence_id: evidenceId,
			source_index: z.number().int().nonnegative(),
			address: z.string(),
			name: z.string(),
			body_sha256: digestSchema.nullable(),
			structural_candidate_sha256: digestSchema.nullable(),
			body_bytes: z.number().int().nonnegative().nullable(),
			dossier_evidence_id: evidenceId.nullable(),
			evidence_links: z.array(evidenceId).min(1),
			limitations: z.array(z.string())
		});
		nativeFunctionByteSourceSchema = z.strictObject({
			side: z.enum(["left", "right"]),
			evidence_id: evidenceId,
			limitations: z.array(z.string())
		});
		nativeFunctionByteSourceGuidance = "A function's selected byte sources are its evidence_links listed in the function-matches byte-sources view. Inspect their limitations before interpreting the byte basis.";
		nativeFunctionMatchSchema = z.strictObject({
			match_id: prefixedDigestSchema("match"),
			state: nativeMatchStateSchema,
			basis: z.enum(["exact-symbol", "identical-bytes"]).nullable(),
			left: z.array(nativeFunctionMatchMemberSchema),
			right: z.array(nativeFunctionMatchMemberSchema),
			reason: z.string(),
			compare_functions_input: z.strictObject({
				left: retainedEvidenceReferenceSchema,
				right: retainedEvidenceReferenceSchema
			}).nullable()
		});
		nativeFunctionMatchingSummarySchema = z.strictObject({
			matched: z.number().int().nonnegative(),
			only_left: z.number().int().nonnegative(),
			only_right: z.number().int().nonnegative(),
			unresolved: z.number().int().nonnegative()
		});
		nativeFunctionMatchingContextSchema = z.strictObject({
			left: z.strictObject({
				evidence_id: evidenceId,
				sha256: digestSchema,
				functions: z.number().int().nonnegative()
			}),
			right: z.strictObject({
				evidence_id: evidenceId,
				sha256: digestSchema,
				functions: z.number().int().nonnegative()
			}),
			scope: z.literal("provider-observed-inputs"),
			source_coverage: z.strictObject({
				status: z.enum(["complete-within-inputs", "partial"]),
				left_inventory_completeness: z.literal("unknown"),
				right_inventory_completeness: z.literal("unknown"),
				left_byte_fingerprints: z.number().int().nonnegative(),
				right_byte_fingerprints: z.number().int().nonnegative(),
				left_structural_candidates: z.number().int().nonnegative(),
				right_structural_candidates: z.number().int().nonnegative()
			}),
			summary: nativeFunctionMatchingSummarySchema,
			byte_sources_count: z.number().int().nonnegative().optional()
		});
		nativeFunctionMatchingSchema = nativeFunctionMatchingContextSchema.extend({
			matches: z.array(nativeFunctionMatchSchema),
			limitations: z.array(z.string()),
			byte_sources: z.array(nativeFunctionByteSourceSchema).optional()
		}).superRefine((report, context) => {
			const seen = new Set();
			const members = {
				left: new Set(),
				right: new Set()
			};
			const byteReferences = {
				left: new Set(),
				right: new Set()
			};
			const fingerprints = {
				left: 0,
				right: 0
			};
			const candidates = {
				left: 0,
				right: 0
			};
			const counts = {
				matched: 0,
				only_left: 0,
				only_right: 0,
				unresolved: 0
			};
			let left = 0, right = 0;
			for (const match of report.matches) {
				counts[match.state]++;
				left += match.left.length;
				right += match.right.length;
				if (seen.has(match.match_id)) context.addIssue({
					code: "custom",
					message: "Repeated match identity"
				});
				seen.add(match.match_id);
				if (match.match_id !== `match_${digestCanonicalValue({
					state: match.state,
					basis: match.basis,
					left: match.left.map((x) => x.function_id),
					right: match.right.map((x) => x.function_id)
				})}`) context.addIssue({
					code: "custom",
					message: "Match identity does not bind its selected occurrences and basis"
				});
				for (const side of ["left", "right"]) for (const member of match[side]) {
					if (member.inventory_evidence_id !== report[side].evidence_id || member.source_index >= report[side].functions || member.function_id !== `${report[side].evidence_id}/${member.source_index}` || members[side].has(member.function_id) || !member.evidence_links.includes(member.inventory_evidence_id) || member.dossier_evidence_id !== null && !member.evidence_links.includes(member.dossier_evidence_id)) context.addIssue({
						code: "custom",
						message: "Function occurrence identity, provenance or uniqueness disagrees with its selected inventory"
					});
					members[side].add(member.function_id);
					for (const id of member.evidence_links) byteReferences[side].add(id);
					if (member.body_sha256 !== null) fingerprints[side]++;
					if (member.structural_candidate_sha256 !== null) candidates[side]++;
				}
				if (match.left.length + match.right.length === 0 || match.state !== "matched" && (match.basis !== null || match.compare_functions_input !== null)) context.addIssue({
					code: "custom",
					message: "Unresolved/unpaired group cannot contain a definitive basis or comparison input"
				});
				if (match.basis === "identical-bytes" && (match.left[0]?.body_sha256 == null || match.left[0]?.body_sha256 !== match.right[0]?.body_sha256 || match.left[0]?.body_bytes !== match.right[0]?.body_bytes)) context.addIssue({
					code: "custom",
					message: "Identical-byte match disagrees with its complete body digests and sizes"
				});
				if (match.compare_functions_input !== null && (match.compare_functions_input.left.evidence_id !== match.left[0]?.dossier_evidence_id || match.compare_functions_input.right.evidence_id !== match.right[0]?.dossier_evidence_id)) context.addIssue({
					code: "custom",
					message: "Comparison input does not identify this pair's dossiers"
				});
				if (match.state === "matched" && (match.left.length !== 1 || match.right.length !== 1 || match.basis === null) || match.state === "only_left" && (match.left.length !== 1 || match.right.length !== 0) || match.state === "only_right" && (match.right.length !== 1 || match.left.length !== 0)) context.addIssue({
					code: "custom",
					message: "Match state contradicts its occurrences"
				});
			}
			if (report.byte_sources === undefined !== (report.byte_sources_count === undefined) || report.byte_sources !== undefined && report.byte_sources_count !== report.byte_sources.length) context.addIssue({
				code: "custom",
				message: "Byte-source count disagrees with recorded sources"
			});
			if (report.byte_sources !== undefined) {
				const recorded = {
					left: new Set(),
					right: new Set()
				};
				for (const source of report.byte_sources) {
					if (recorded[source.side].has(source.evidence_id) || !byteReferences[source.side].has(source.evidence_id)) context.addIssue({
						code: "custom",
						message: "Byte source is duplicated or not used on its recorded side"
					});
					recorded[source.side].add(source.evidence_id);
				}
			}
			if (report.source_coverage.status !== (counts.only_left + counts.only_right + counts.unresolved > 0 ? "partial" : "complete-within-inputs") || report.source_coverage.left_byte_fingerprints !== fingerprints.left || report.source_coverage.right_byte_fingerprints !== fingerprints.right || report.source_coverage.left_structural_candidates !== candidates.left || report.source_coverage.right_structural_candidates !== candidates.right) context.addIssue({
				code: "custom",
				message: "Source/matching coverage contradicts examined facts"
			});
			if (left !== report.left.functions || right !== report.right.functions || Object.keys(counts).some((key) => counts[key] !== report.summary[key])) context.addIssue({
				code: "custom",
				message: "Matching summary or examined inventory coverage disagrees"
			});
		});
	})))();
}

// dist/domain/analysisView/summarySchemas/nativeFunctionMatchingSummarySchema.js
var nativeFunctionMatchingSummaryViewResultSchema;
function init_nativeFunctionMatchingSummarySchema() {
	return (init_nativeFunctionMatchingSummarySchema = __esmMin((() => {
		init_functionMatching();
		init_analysisViewBase();
		nativeFunctionMatchingSummaryViewResultSchema = z.strictObject({
			...summaryViewResultBase,
			artifact: z.null(),
			parent_operation: z.literal("match_native_functions"),
			summary: nativeFunctionMatchingContextSchema
		});
	})))();
}

// dist/domain/analysisView/summarySchemas/nativeFunctionSummarySchema.js
var declaredFacetCountSchema, recordedFacetCountSchema, valueFlowFacetCountSchema, nativeFunctionSummarySchema, nativeFunctionSummaryViewResultSchema;
function init_nativeFunctionSummarySchema() {
	return (init_nativeFunctionSummarySchema = __esmMin((() => {
		init_functionDossier();
		init_analysisViewBase();
		declaredFacetCountSchema = z.number().int().nonnegative().nullable().describe("Observed rows; null when facet_availability declares the facet unavailable, so no rows is not evidence of none.");
		recordedFacetCountSchema = z.number().int().nonnegative().nullable().describe("Observed rows; null when the dossier did not record the facet (the native facet view reports it not recorded), so no rows is not evidence of none.");
		valueFlowFacetCountSchema = z.number().int().nonnegative().nullable().describe("Observed rows; null when value_flow.available is false because native_value_flow was not recorded or the provider declared it unavailable (unknowns names which), so no rows is not evidence of none.");
		nativeFunctionSummarySchema = z.strictObject({
			procedure: z.strictObject({
				name: z.string(),
				address: z.string()
			}),
			pseudocode: z.strictObject({
				available: z.boolean().describe("Provider facet_availability for pseudocode when declared; otherwise whether decompiled text is present. The flag is authoritative over raw length."),
				code_units: z.number().int().nonnegative().describe("Pseudocode length in UTF-16 code units, the unit inspect_analysis_view pages pseudocode by.")
			}),
			value_flow: z.strictObject({
				available: z.boolean(),
				truncated: z.boolean().nullable().describe("Whether the provider truncated available value-flow; null when value-flow is unavailable (see available).")
			}),
			facet_availability: functionFacetAvailabilitySchema.nullable().describe("The provider's declared availability per facet, or null when it declared none. Unavailable facets name their reason here and in unknowns."),
			counts: z.strictObject({
				assembly: declaredFacetCountSchema,
				basic_blocks: declaredFacetCountSchema,
				comments: declaredFacetCountSchema,
				callers: declaredFacetCountSchema,
				callees: declaredFacetCountSchema,
				incoming_references: declaredFacetCountSchema,
				outgoing_references: declaredFacetCountSchema,
				unresolved_calls: recordedFacetCountSchema,
				referenced_strings: declaredFacetCountSchema,
				referenced_names: declaredFacetCountSchema,
				swift_string_literals: recordedFacetCountSchema,
				swift_string_literal_omissions: recordedFacetCountSchema,
				prototype_conflicts: recordedFacetCountSchema.optional(),
				value_flow_operations: valueFlowFacetCountSchema,
				value_flow_def_use: valueFlowFacetCountSchema,
				value_flow_effects: valueFlowFacetCountSchema,
				value_flow_parameters: valueFlowFacetCountSchema,
				value_flow_parameter_uses: valueFlowFacetCountSchema
			}),
			limitation_count: z.number().int().nonnegative()
		});
		nativeFunctionSummaryViewResultSchema = z.strictObject({
			...summaryViewResultBase,
			parent_operation: z.literal("analyze_function"),
			procedure_address: z.string().nullable(),
			summary: nativeFunctionSummarySchema
		});
	})))();
}

// dist/domain/native/nativeOperationFacts.js
var factContract, listNamesFact, listProceduresFact, exportBodyMetadataSchema, decompileExportInventoryFact, searchProceduresFact, listStringsFact, searchStringsFact, resolveContainingProcedureFact;
function init_nativeOperationFacts() {
	return (init_nativeOperationFacts = __esmMin((() => {
		init_functionBody();
		init_nativeInventory();
		init_nativeObservation();
		factContract = (operation, subject, schema) => Object.freeze({
			operation,
			subject,
			schema
		});
		listNamesFact = factContract("list_names", "name inventory", nativeInventoryRowsSchemas.names);
		listProceduresFact = factContract("list_procedures", "procedure inventory", nativeInventoryRowsSchemas.names);
		exportBodyMetadataSchema = z.strictObject({
			body: functionBodySchema,
			limitations: z.array(z.string())
		});
		decompileExportInventoryFact = factContract("list_procedures", "procedure inventory for decompile export", z.array(nativeInventoryRowsSchemas.names.element.extend({ export_body_metadata: exportBodyMetadataSchema.exactOptional() })));
		searchProceduresFact = factContract("search_procedures", "procedure search result", nativeInventoryRowsSchemas.names);
		listStringsFact = factContract("list_strings", "string inventory", nativeInventoryRowsSchemas.strings);
		searchStringsFact = factContract("search_strings", "string search result", nativeInventoryRowsSchemas.strings);
		resolveContainingProcedureFact = factContract("resolve_containing_procedure", "containing-procedure resolution", containingProcedureResolutionSchema);
	})))();
}

// dist/domain/analysisView/nativeInventoryView.js
var inventoryRecordSchema, fieldSchema, nativeInventoryViewRequestSchema, nativeInventoryAliasViewRequestSchema, nativeInventoryAliasItemsSchema, nativeInventoryViewRowSchema, nativeInventorySummarySchema, readInventory, projectNativeInventoryView;
function init_nativeInventoryView() {
	return (init_nativeInventoryView = __esmMin((() => {
		init_analysisViewBase();
		init_nativeViewContext();
		init_nativeString();
		init_inventoryCoverage();
		init_nativeInventory();
		init_nativeOperations();
		init_nativeOperationFacts();
		init_result();
		init_analysisViewShape();
		init_analysisViewErrors();
		init_analysisViewPageBudget();
		init_selectViewRows();
		init_byteBoundedViewRows();
		init_analysisViewParent();
		init_analysisViewCoverage();
		inventoryRecordSchema = addressedValueSchema.extend({
			provider_value: analysisStringSchema.shape.provider_value,
			decoding: analysisStringSchema.shape.decoding,
			string: z.union([analysisStringSchema.shape.string, addressedValueSchema.shape.string])
		});
		fieldSchema = inventoryRecordSchema.keyof();
		nativeInventoryViewRequestSchema = z.strictObject({
			kind: z.literal("native-inventory"),
			offset: z.number().int().nonnegative().default(0),
			limit: z.number().int().positive().default(64),
			fields: z.array(fieldSchema).exactOptional().describe("Select record fields; address and source_index preserve identity. Selecting value also retains its string and decoding qualifications. Omit for every recorded field. Search tools filter before retention.")
		});
		nativeInventoryAliasViewRequestSchema = z.strictObject({
			kind: z.literal("native-inventory-aliases"),
			source_index: z.int().nonnegative().describe("Original procedure row index."),
			offset: z.int().nonnegative().default(0),
			limit: z.int().positive().default(32)
		});
		nativeInventoryAliasItemsSchema = z.discriminatedUnion("state", [z.strictObject({
			state: z.literal("recorded"),
			aliases: z.array(z.strictObject({
				alias_index: z.int().nonnegative(),
				name: z.string()
			}))
		}), z.strictObject({
			state: z.literal("not-recorded"),
			aliases: z.null()
		})]);
		nativeInventoryViewRowSchema = z.strictObject({
			source_index: z.number().int().nonnegative(),
			record: inventoryRecordSchema.partial().required({ address: true })
		});
		nativeInventorySummarySchema = z.strictObject({
			collection: z.enum([
				"procedures",
				"strings",
				"names"
			]),
			row_count: z.number().int().nonnegative(),
			discovery_coverage: inventoryDiscoveryCoverageSchema,
			selectable_fields: z.array(fieldSchema)
		});
		readInventory = {
			list_names: createAnalysisViewResultReader(listNamesFact.schema),
			list_procedures: createAnalysisViewResultReader(listProceduresFact.schema),
			search_procedures: createAnalysisViewResultReader(searchProceduresFact.schema),
			list_strings: createAnalysisViewResultReader(listStringsFact.schema),
			search_strings: createAnalysisViewResultReader(searchStringsFact.schema)
		};
		projectNativeInventoryView = (parent, view) => {
			if (!isNativeInventoryOperation(parent.operation) || view.kind !== "summary" && view.kind !== "native-inventory" && view.kind !== "native-inventory-aliases") return invalidAnalysisView("Use summary or native-inventory for inventory Evidence, or native-inventory-aliases for search_procedures Evidence.");
			assertOwnedView(view, "summary", "native-inventory", "native-inventory-aliases");
			if (view.kind === "native-inventory-aliases" && parent.operation !== "search_procedures") return invalidAnalysisView("Alias pages require search_procedures Evidence.", "kind");
			const strings = parent.operation === "list_strings" || parent.operation === "search_strings";
			const parsed = readInventory[parent.operation](parent);
			if (!parsed.ok) return parsed;
			const rows = parsed.value;
			const shared = {
				...nativeViewParentContext(parent, parent.operation),
				limitations: boundedViewLimitations(parent),
				unknowns: ["Counts and paging describe the retained provider-reported rows, not complete discovery of every program object. Missing matches do not establish absence outside that observation.", ...parent.artifact == null ? ["No artifact identity was bound to the source Evidence."] : []]
			};
			if (view.kind === "summary") return completeSummaryView(shared, view, {
				collection: strings ? "strings" : parent.operation === "list_names" ? "names" : "procedures",
				row_count: rows.length,
				discovery_coverage: "unknown",
				selectable_fields: fieldSchema.options
			}, rows.length);
			if (view.kind === "native-inventory-aliases") {
				const row = rows[view.source_index];
				if (row === undefined) return err(analysisViewInputError([{
					path: ["view", "source_index"],
					reason: "out_of_range",
					message: `Select an original row index from the ${rows.length} retained procedure rows.`
				}]));
				const { matched_aliases: names } = row;
				const items = names === undefined ? {
					state: "not-recorded",
					aliases: null
				} : {
					state: "recorded",
					aliases: []
				};
				const count = Math.max(0, Math.min(view.limit, (names?.length ?? 0) - view.offset));
				const result = {
					...shared,
					kind: view.kind,
					parent_operation: "search_procedures",
					view,
					procedure: {
						address: row.address,
						value: row.value,
						source_index: view.source_index
					},
					items,
					coverage: names === undefined ? null : pageViewCoverage(view.offset, count, names.length)
				};
				const tooLarge = () => analysisViewPageTooLarge(parent.evidenceId, "The procedure alias page cannot fit the analysis-view byte allowance.");
				const budget = createRowByteBudget(result, "reject");
				if (!budget.envelopeFits) return tooLarge();
				if (names !== undefined && items.state === "recorded") {
					for (let index = 0; index < count; index++) {
						const aliasIndex = view.offset + index;
						const alias = {
							alias_index: aliasIndex,
							name: names[aliasIndex]
						};
						if (!budget.admit(alias)) return tooLarge();
						items.aliases.push(alias);
					}
				}
				return ok(result);
			}
			const fields = view.fields === undefined ? undefined : [...new Set(view.fields)].filter((field) => field !== "address");
			const selectingValue = fields?.includes("value") === true;
			const context = {
				...shared,
				kind: "native-inventory",
				view
			};
			const { items: selectedRows, coverage } = selectViewPageWithSingleRowFallback(rows, view, {
				matches: undefined,
				project: (record, source_index) => ({
					source_index,
					record: fields === undefined ? record : {
						address: record.address,
						...selectingValue && record.string !== undefined ? { string: record.string } : {},
						...selectingValue && record.decoding !== undefined ? { decoding: record.decoding } : {},
						...pickFields(record, fields)
					}
				})
			}, context, "native inventory");
			return ok({
				...context,
				rows: selectedRows,
				coverage
			});
		};
	})))();
}

// dist/domain/analysisView/summarySchemas/nativeInventorySummarySchema.js
var nativeInventorySummaryViewResultSchema;
function init_nativeInventorySummarySchema() {
	return (init_nativeInventorySummarySchema = __esmMin((() => {
		init_nativeInventory();
		init_analysisViewBase();
		init_nativeInventoryView();
		init_nativeViewContext();
		nativeInventorySummaryViewResultSchema = z.strictObject({
			...summaryViewResultBase,
			...nativeViewSourceContext,
			parent_operation: nativeInventoryOperationSchema,
			artifact: artifactSchema.nullable(),
			summary: nativeInventorySummarySchema
		});
	})))();
}

// dist/domain/native/nativeAotReason.js
var WINDOWS_IMAGE_LOADER_SECTION_LIMIT, NATIVE_AOT_HYDRATION_DETAILS, NATIVE_AOT_TRUNCATION_REASONS, NATIVE_AOT_SIMPLE_REASON_CODES, nativeAotHydrationFactsSchema, nonnegative, nativeAotReasonSchema, NativeAotAdmissionError, isBudgetHydrationDetail, nativeAotHydrationFacts, nativeAotHydrationReason;
function init_nativeAotReason() {
	return (init_nativeAotReason = __esmMin((() => {
		WINDOWS_IMAGE_LOADER_SECTION_LIMIT = 96;
		NATIVE_AOT_HYDRATION_DETAILS = [
			"length_outside_section",
			"leaves_captured_sections",
			"missing_base_pointer",
			"base_outside_mapped_sections",
			"exceeds_mapped_section",
			"relative_pointer_overflow",
			"fixup_leaves_sections",
			"invalid_payload_encoding",
			"copy_leaves_section",
			"inline_relative_fixups_leave",
			"invalid_inline_relative_pointer",
			"inline_pointer_fixups_leave",
			"invalid_inline_pointer",
			"pointer_outside_address_domain",
			"unsupported_command",
			"work_budget",
			"working_memory_budget"
		];
		NATIVE_AOT_TRUNCATION_REASONS = [
			"source-byte-budget",
			"work-unit-budget",
			"working-memory-budget",
			"response-budget"
		];
		NATIVE_AOT_SIMPLE_REASON_CODES = [
			"not_pe_image",
			"mz_header_not_pe",
			"pe_header_overlaps_dos",
			"coff_header_truncated",
			"section_header_truncated",
			"optional_header_too_short",
			"optional_header_truncated",
			"unsupported_pe32_plus",
			"unsupported_image_extent",
			"address_domain",
			"headers_do_not_fit",
			"section_exceeds_image",
			"virtual_section_overlap",
			"field_outside_file",
			"rebased_image",
			"no_rtr_directory",
			"ambiguous_rtr_directory",
			"dehydrated_section_count",
			"ambiguous_frozen_object_region"
		];
		nativeAotHydrationFactsSchema = z.strictObject({
			detail: z.enum(NATIVE_AOT_HYDRATION_DETAILS),
			command: z.int().nonnegative().optional(),
			runtime_override: z.literal(false).optional()
		});
		nonnegative = z.int().nonnegative();
		nativeAotReasonSchema = z.discriminatedUnion("code", [
			z.strictObject({ code: z.enum(NATIVE_AOT_SIMPLE_REASON_CODES) }),
			z.strictObject({
				code: z.literal("section_limit"),
				limit: z.literal(96),
				observed: z.int().positive()
			}),
			z.strictObject({
				code: z.literal("source_byte_budget"),
				limit_bytes: nonnegative,
				observed_bytes: nonnegative,
				runtime_override: z.literal(false)
			}),
			z.strictObject({
				code: z.literal("rtr_scan_budget"),
				runtime_override: z.literal(false)
			}),
			z.strictObject({
				code: z.literal("unsupported_rtr_version"),
				format_major: nonnegative,
				format_minor: nonnegative
			}),
			z.strictObject({
				code: z.literal("hydration_failed"),
				detail: z.enum(NATIVE_AOT_HYDRATION_DETAILS),
				command: z.int().nonnegative().optional(),
				runtime_override: z.literal(false).optional()
			}),
			z.strictObject({
				code: z.literal("no_system_object_root"),
				hydration: nativeAotHydrationFactsSchema.optional()
			}),
			z.strictObject({
				code: z.literal("system_object_root_unproven"),
				runtime_override: z.literal(false),
				hydration: nativeAotHydrationFactsSchema.optional()
			}),
			z.strictObject({
				code: z.literal("truncated"),
				truncation_reason: z.enum(NATIVE_AOT_TRUNCATION_REASONS)
			})
		]);
		NativeAotAdmissionError = class extends Error {
			reason;
			code;
			constructor(reason) {
				super(reason.code);
				this.reason = reason;
				this.name = "NativeAotAdmissionError";
				this.code = reason.code;
			}
		};
		isBudgetHydrationDetail = (detail) => detail === "work_budget" || detail === "working_memory_budget";
		nativeAotHydrationFacts = (detail, command) => {
			const budget = isBudgetHydrationDetail(detail) ? { runtime_override: false } : {};
			return command === undefined ? {
				detail,
				...budget
			} : {
				detail,
				command,
				...budget
			};
		};
		nativeAotHydrationReason = (facts) => isBudgetHydrationDetail(facts.detail) ? {
			code: "hydration_failed",
			...facts,
			runtime_override: false
		} : {
			code: "hydration_failed",
			...facts
		};
	})))();
}

// dist/domain/native/nativeMetadataRecovery.js
var address, relatedType, nativeMetadataRecoverySchema, nativeMetadataRecoverySummarySchema;
function init_nativeMetadataRecovery() {
	return (init_nativeMetadataRecovery = __esmMin((() => {
		init_coverage();
		init_nativeAotReason();
		address = z.string().regex(/^0x[0-9a-f]+$/u);
		relatedType = z.strictObject({
			address,
			type: z.string().nullable()
		});
		nativeMetadataRecoverySchema = z.strictObject({
			format: z.literal("dotnet-nativeaot"),
			/** Identifies parser-only facts without claiming Ghidra defined a DataType. */
			source: z.enum(["analysis-database", "read-only-derived-overlay"]).optional(),
			status: knownCoverageStatusSchema,
			header_address: address,
			format_major: z.int().nonnegative(),
			format_minor: z.int().nonnegative(),
			method_table_address: address,
			name_origin: z.enum(["generated", "inferred"]),
			original_name: z.null(),
			base_size_bytes: z.int().nonnegative(),
			related_type: relatedType.nullable(),
			interfaces: z.array(relatedType),
			virtual_slots: z.array(z.strictObject({
				slot: z.int().nonnegative(),
				slot_address: address,
				target_address: address.nullable(),
				procedure_name: z.string().nullable(),
				basis: z.literal("method-table-pointer")
			})),
			derived_memory: z.strictObject({
				address,
				size_bytes: z.int().nonnegative(),
				sha256: z.string().regex(/^[a-f0-9]{64}$/u),
				file_offset: z.null()
			}).nullable(),
			truncated: z.boolean().optional(),
			virtual_slots_omitted: z.int().nonnegative().optional(),
			interfaces_omitted: z.int().nonnegative().optional(),
			output_budget_bytes: z.int().nonnegative().optional(),
			diagnostics: z.array(z.string()),
			limitations: z.array(z.string())
		});
		nativeMetadataRecoverySummarySchema = z.strictObject({
			format: z.literal("dotnet-nativeaot"),
			analysis_mode: z.literal("read-only-derived-overlay").optional(),
			status: z.enum([...knownCoverageStatusSchema.options, "not_applicable"]),
			reason: z.union([
				nativeAotReasonSchema,
				z.string(),
				z.null()
			]),
			analysis_artifact_sha256: z.string().regex(/^[a-f0-9]{64}$/u),
			header_address: address.nullable(),
			discovery: z.enum(["symbol", "signature-heuristic"]).nullable(),
			format_major: z.int().nonnegative().nullable(),
			format_minor: z.int().nonnegative().nullable(),
			method_tables: z.int().nonnegative(),
			types: z.array(relatedType),
			frozen_strings: z.array(z.strictObject({
				address,
				value: z.string()
			})).optional(),
			truncated: z.boolean().optional(),
			types_omitted: z.int().nonnegative().optional(),
			frozen_strings_omitted: z.int().nonnegative().optional(),
			output_budget_bytes: z.int().nonnegative().optional(),
			derived_overlay: z.strictObject({
				address,
				size_bytes: z.int().nonnegative(),
				sha256: z.string().regex(/^[a-f0-9]{64}$/u)
			}).nullable().optional(),
			derived_memory: nativeMetadataRecoverySchema.shape.derived_memory,
			coverage: z.strictObject({
				frozen_object_candidates: z.int().nonnegative().optional(),
				frozen_objects_annotated: z.int().nonnegative().optional(),
				pointer_candidates_examined: z.int().nonnegative().optional(),
				pointer_slots_examined: z.int().nonnegative().optional(),
				scan_bytes_examined: z.int().nonnegative().optional(),
				scan_bytes_omitted: z.int().nonnegative().optional(),
				rtr_signature_scan_bytes_examined: z.int().nonnegative().optional(),
				rtr_signature_scan_bytes_omitted: z.int().nonnegative().optional(),
				method_table_validation_items_examined: z.int().nonnegative().optional(),
				work_units_examined: z.int().nonnegative().optional(),
				method_tables_recovered: z.int().nonnegative().optional(),
				frozen_string_candidates: z.int().nonnegative().optional(),
				frozen_scan_bytes_examined: z.int().nonnegative().optional(),
				frozen_scan_bytes_omitted: z.int().nonnegative().optional(),
				frozen_string_data_bytes_examined: z.int().nonnegative().optional(),
				source_bytes_examined: z.int().nonnegative().optional(),
				source_bytes_omitted: z.int().nonnegative().optional(),
				source_byte_budget_bytes: z.int().nonnegative().optional(),
				work_budget_units: z.int().nonnegative().optional(),
				working_memory_budget_bytes: z.int().nonnegative().optional(),
				working_memory_bytes_peak: z.int().nonnegative().optional(),
				truncation_reason: z.enum([
					"source-byte-budget",
					"work-unit-budget",
					"working-memory-budget",
					"response-budget"
				]).optional(),
				basis: z.enum([
					"rehydrated-pointer-candidates-and-committed-instance-types",
					"raw-image-pointer-scan",
					"raw-image-and-rehydrated-pointer-scan",
					"unsupported-layout",
					"no-rtr-header"
				])
			}).nullable(),
			diagnostics: z.array(z.string()),
			limitations: z.array(z.string())
		});
	})))();
}

// dist/domain/native/nativeLoadImage.js
var integer, digest, hexBytes, nativeLoadImageObservationSchema, nativeLoadImageCheckSchema, nativeUnsupportedLoadImageSchema, dosLoadImageEntrySchema, dosLoadImageFacts, comLoadAddressSchema, comLoaderFallbackSchema, comMeasuredIdentity, nativeDosMzLoadImageSchema, comVerifiedFacts, comVerifiedEntry, nativeDosComVerifiedComLoaderLoadImageSchema, nativeDosComVerifiedBinaryLoaderLoadImageSchema, nativeDosComMismatchLoadImageSchema, nativeDosLoadImageSchema, nativeRawLoadImageSchema, nativeSegmentsLoadImageSchema, nativeDolLoadImageSchema, nativeLoadImageSchema, normalizeNativeLoadImageObservation, nativeLoadImagePartialObservationSchema;
function init_nativeLoadImage() {
	return (init_nativeLoadImage = __esmMin((() => {
		init_nativeMetadataRecovery();
		init_jsonValue();
		init_rawBinary();
		init_architectureVariant();
		init_nativeAddress();
		integer = z.int().min(0).max(Number.MAX_SAFE_INTEGER);
		digest = z.string().regex(/^[a-f0-9]{64}$/u);
		hexBytes = z.string().regex(/^(?:[a-f0-9]{2})*$/u);
		nativeLoadImageObservationSchema = z.strictObject({
			metadata_recovery: z.array(nativeMetadataRecoverySummarySchema).optional(),
			executable_format: z.string().min(1),
			language_id: z.string().min(1),
			compiler_spec_id: z.string().min(1),
			image_base: nativeAddressObservationSchema,
			default_address_space: z.string().min(1),
			source_files: z.array(z.strictObject({
				name: z.string(),
				size: integer,
				original_sha256: digest,
				modified_sha256: digest
			})),
			mappings: z.array(z.strictObject({
				block: z.string(),
				start: nativeAddressObservationSchema,
				end: nativeAddressObservationSchema,
				address_space: z.string().min(1),
				initialized: z.boolean(),
				loaded: z.boolean(),
				overlay: z.boolean(),
				readable: z.boolean(),
				writable: z.boolean(),
				executable: z.boolean(),
				length: integer.min(1),
				source_file_index: integer.nullable(),
				file_offset: integer.nullable(),
				sha256: digest.nullable()
			})),
			relocations: z.array(z.strictObject({
				address: nativeAddressObservationSchema,
				segment: integer.max(65535).nullable(),
				offset: integer.max(65535).nullable(),
				status: z.string().min(1),
				type: z.int(),
				/** Ghidra's relocation symbol name; null when the relocation has none. */
				symbol: z.string().nullable(),
				values: z.array(z.int().min(Number.MIN_SAFE_INTEGER).max(Number.MAX_SAFE_INTEGER)),
				original_bytes_hex: hexBytes.nullable(),
				memory_bytes_hex: hexBytes.nullable()
			})),
			entry_points: z.array(nativeAddressObservationSchema),
			entry_context: z.array(z.strictObject({
				address: nativeAddressObservationSchema,
				registers: z.array(z.strictObject({
					name: z.string().min(1),
					value_hex: z.string().regex(/^0x[a-f0-9]+$/u).nullable()
				}))
			}))
		});
		nativeLoadImageCheckSchema = z.strictObject({
			name: z.string().min(1),
			matched: z.boolean(),
			expected: jsonValueSchema,
			observed: jsonValueSchema,
			file_offset: integer.nullable(),
			address: nativeAddressObservationSchema.nullable()
		});
		nativeUnsupportedLoadImageSchema = z.strictObject({
			status: z.literal("unsupported"),
			reason: z.string().min(1),
			observations: nativeLoadImageObservationSchema,
			limitations: z.array(z.string().min(1))
		});
		dosLoadImageEntrySchema = z.strictObject({
			relative_segment: integer.max(65535),
			offset: integer.max(65535),
			linear_address: nativeAddressObservationSchema
		});
		dosLoadImageFacts = {
			target_sha256: digest,
			header_bytes: integer,
			module_bytes: integer,
			overlay_bytes: integer,
			observations: nativeLoadImageObservationSchema,
			checks: z.array(nativeLoadImageCheckSchema),
			limitations: z.array(z.string().min(1))
		};
		comLoadAddressSchema = z.string().regex(/^[0-9a-f]{4}:[0-9a-f]{4}$/u);
		comLoaderFallbackSchema = z.strictObject({
			loader: z.literal("ComLoader"),
			reason: z.enum([
				"filename_extension",
				"mz_signature",
				"recognition_score"
			])
		});
		comMeasuredIdentity = {
			format: z.literal("dos-com"),
			loader: z.enum(["ComLoader", "BinaryLoader"]).optional(),
			load_address: comLoadAddressSchema.optional(),
			loader_fallback: comLoaderFallbackSchema.optional()
		};
		nativeDosMzLoadImageSchema = z.strictObject({
			status: z.enum(["verified", "mismatch"]),
			format: z.literal("dos-mz"),
			load_segment: integer.max(65535),
			entry: dosLoadImageEntrySchema,
			...dosLoadImageFacts
		});
		comVerifiedFacts = {
			status: z.literal("verified"),
			format: z.literal("dos-com"),
			...dosLoadImageFacts
		};
		comVerifiedEntry = (linearAddress) => z.strictObject({
			relative_segment: z.literal(0),
			offset: z.literal(256),
			linear_address: z.literal(linearAddress)
		});
		nativeDosComVerifiedComLoaderLoadImageSchema = z.strictObject({
			...comVerifiedFacts,
			loader: z.literal("ComLoader"),
			load_address: z.literal("0000:0100"),
			load_segment: z.literal(0),
			entry: comVerifiedEntry("0x100")
		});
		nativeDosComVerifiedBinaryLoaderLoadImageSchema = z.strictObject({
			...comVerifiedFacts,
			loader: z.literal("BinaryLoader"),
			load_address: z.literal("1000:0100"),
			loader_fallback: comLoaderFallbackSchema,
			load_segment: z.literal(4096),
			entry: comVerifiedEntry("0x10100")
		});
		nativeDosComMismatchLoadImageSchema = z.strictObject({
			status: z.literal("mismatch"),
			...comMeasuredIdentity,
			load_segment: integer.max(65535).optional(),
			entry: dosLoadImageEntrySchema.optional(),
			...dosLoadImageFacts
		});
		nativeDosLoadImageSchema = z.union([
			nativeDosMzLoadImageSchema,
			nativeDosComVerifiedComLoaderLoadImageSchema,
			nativeDosComVerifiedBinaryLoaderLoadImageSchema,
			nativeDosComMismatchLoadImageSchema
		]);
		nativeRawLoadImageSchema = z.strictObject({
			status: z.enum(["verified", "mismatch"]),
			format: z.literal("raw-binary"),
			target_sha256: digest,
			architecture: binaryArchitectureSchema,
			language_id: z.string().min(1),
			compiler_spec_id: z.string().min(1),
			base_address: nativeAddressObservationSchema,
			file_bytes: integer.min(1),
			entry: z.strictObject({
				address: nativeAddressObservationSchema,
				file_offset: z.literal(0)
			}),
			observations: nativeLoadImageObservationSchema,
			checks: z.array(nativeLoadImageCheckSchema),
			limitations: z.array(z.string().min(1))
		});
		nativeSegmentsLoadImageSchema = z.strictObject({
			status: z.enum(["verified", "mismatch"]),
			layout: z.literal("segments"),
			version: z.literal(1),
			format: z.literal("raw-binary"),
			target_sha256: digest,
			architecture: binaryArchitectureSchema,
			architecture_variant: architectureVariantSchema.exactOptional(),
			language_id: z.string().min(1),
			compiler_spec_id: z.string().min(1),
			file_bytes: integer.min(1),
			segments: z.array(z.strictObject({
				name: z.string().min(1),
				address: nativeAddressObservationSchema,
				size: integer.min(1),
				backing: z.strictObject({
					kind: z.literal("source-range"),
					source: integer,
					offset: integer
				})
			})).min(1),
			entries: z.array(z.strictObject({
				address: nativeAddressObservationSchema,
				isa_mode: z.enum(RAW_ENTRY_ISA_MODES).exactOptional(),
				role: z.enum(RAW_ENTRY_ROLES),
				basis: z.enum(RAW_ENTRY_BASES)
			})).min(1),
			vector_table: z.strictObject({
				address: nativeAddressObservationSchema,
				initial_stack_pointer: z.string().regex(/^0x[0-9a-f]{8}$/u),
				reset_vector: z.string().regex(/^0x[0-9a-f]{8}$/u)
			}).exactOptional(),
			observations: nativeLoadImageObservationSchema,
			checks: z.array(nativeLoadImageCheckSchema),
			limitations: z.array(z.string().min(1))
		});
		nativeDolLoadImageSchema = z.strictObject({
			status: z.enum(["verified", "mismatch"]),
			format: z.literal("gamecube-dol"),
			target_sha256: digest,
			architecture: z.literal("powerpc"),
			language_id: z.string().min(1),
			compiler_spec_id: z.string().min(1),
			file_bytes: integer.min(1),
			entry: z.strictObject({ address: nativeAddressObservationSchema }),
			sections: z.array(z.strictObject({
				kind: z.enum(["text", "data"]),
				index: integer,
				file_offset: nativeAddressObservationSchema,
				address: nativeAddressObservationSchema,
				size: nativeAddressObservationSchema
			})),
			bss: z.strictObject({
				address: nativeAddressObservationSchema,
				size: nativeAddressObservationSchema
			}),
			observations: nativeLoadImageObservationSchema,
			checks: z.array(nativeLoadImageCheckSchema),
			limitations: z.array(z.string().min(1))
		});
		nativeLoadImageSchema = z.union([
			nativeUnsupportedLoadImageSchema,
			nativeDosLoadImageSchema,
			nativeRawLoadImageSchema,
			nativeSegmentsLoadImageSchema,
			nativeDolLoadImageSchema
		]);
		normalizeNativeLoadImageObservation = (observation) => ({
			...observation,
			entry_context: observation.entry_context.filter(({ registers }) => registers.length > 0)
		});
		nativeLoadImagePartialObservationSchema = z.discriminatedUnion("stage", [z.strictObject({
			kind: z.literal("native-load-image"),
			stage: z.literal("measured"),
			observations: nativeLoadImageObservationSchema
		}), z.strictObject({
			kind: z.literal("native-load-image"),
			stage: z.literal("completed"),
			result: nativeLoadImageSchema
		})]);
	})))();
}

// dist/domain/analysisView/nativeLoadImageView.js
var observation, rows, defaultFields, selection, request, nativeLoadImageViewRequestSchema, items, nativeLoadImageViewItemsSchema, verificationDetails, verificationWithChecks, nativeLoadImageSummarySchema, selectRows, projectNativeLoadImageView;
function init_nativeLoadImageView() {
	return (init_nativeLoadImageView = __esmMin((() => {
		init_analysisViewBase();
		init_nativeViewContext();
		init_selectViewRows();
		init_byteBoundedViewRows();
		init_analysisViewPageFields();
		init_nativeLoadImage();
		init_nativeAddress();
		init_result();
		init_analysisViewParent();
		init_analysisViewCoverage();
		observation = nativeLoadImageObservationSchema.shape;
		rows = {
			source_files: observation.source_files.element,
			mappings: observation.mappings.element,
			relocations: observation.relocations.element,
			entry_points: z.strictObject({ address: nativeAddressObservationSchema }),
			entry_context: observation.entry_context.element,
			checks: nativeLoadImageCheckSchema,
			sections: nativeDolLoadImageSchema.shape.sections.element
		};
		defaultFields = {
			relocations: rows.relocations.pick({
				address: true,
				segment: true,
				offset: true,
				status: true,
				type: true,
				symbol: true,
				values: true
			}).keyof().options,
			checks: rows.checks.pick({
				name: true,
				matched: true,
				file_offset: true,
				address: true
			}).keyof().options
		};
		selection = {
			...analysisViewPageFields("native-load-image"),
			indices: z.array(z.int().nonnegative()).optional()
		};
		request = (name) => z.strictObject({
			...selection,
			collection: z.literal(name),
			fields: z.array(rows[name].keyof()).optional().describe(name === "relocations" ? "Defaults to address, segment, offset, status, type, symbol and values. Select original_bytes_hex or memory_bytes_hex explicitly." : name === "checks" ? "Defaults to name, matched, file_offset and address. Select expected or observed explicitly; these can contain complete comparison inventories." : "Omit to return every recorded field in each selected row.")
		});
		nativeLoadImageViewRequestSchema = z.discriminatedUnion("collection", [
			request("source_files"),
			request("mappings"),
			request("relocations"),
			request("entry_points"),
			request("entry_context"),
			request("checks"),
			request("sections")
		]);
		items = (name) => {
			const records = z.array(z.strictObject({
				source_index: z.int().nonnegative(),
				record: rows[name].partial()
			}));
			return z.strictObject({
				collection: z.literal(name),
				rows: name === "checks" || name === "sections" ? records.nullable() : records
			});
		};
		nativeLoadImageViewItemsSchema = z.discriminatedUnion("collection", [
			items("source_files"),
			items("mappings"),
			items("relocations"),
			items("entry_points"),
			items("entry_context"),
			items("checks"),
			items("sections")
		]);
		verificationDetails = {
			observations: true,
			limitations: true
		};
		verificationWithChecks = {
			...verificationDetails,
			checks: true
		};
		nativeLoadImageSummarySchema = z.strictObject({
			verification: z.union([
				nativeUnsupportedLoadImageSchema.omit(verificationDetails),
				nativeDosMzLoadImageSchema.omit(verificationWithChecks),
				nativeDosComVerifiedComLoaderLoadImageSchema.omit(verificationWithChecks),
				nativeDosComVerifiedBinaryLoaderLoadImageSchema.omit(verificationWithChecks),
				nativeDosComMismatchLoadImageSchema.omit(verificationWithChecks),
				nativeRawLoadImageSchema.omit(verificationWithChecks),
				nativeSegmentsLoadImageSchema.omit(verificationWithChecks),
				nativeDolLoadImageSchema.omit({
					...verificationWithChecks,
					sections: true
				})
			]),
			observation: nativeLoadImageObservationSchema.pick({
				executable_format: true,
				language_id: true,
				compiler_spec_id: true,
				image_base: true,
				default_address_space: true
			}),
			counts: z.strictObject({
				source_files: z.int().nonnegative(),
				mappings: z.int().nonnegative(),
				relocations: z.int().nonnegative(),
				entry_points: z.int().nonnegative(),
				entry_context: z.int().nonnegative(),
				metadata_recovery: z.int().nonnegative().nullable(),
				checks: z.int().nonnegative().nullable(),
				sections: z.int().nonnegative().nullable()
			})
		});
		selectRows = (source, view, context) => {
			const fields = filterSet(view.fields ?? defaultFields[view.collection]);
			const project = (value, source_index) => {
				const record = typeof value === "string" ? { address: value } : value;
				return {
					source_index,
					record: fields === undefined ? record : pickSourceOrderedFields(record, fields)
				};
			};
			return selectViewPageWithSingleRowFallback(source, view, {
				matches: undefined,
				project,
				candidateIndices: filterSet(view.indices)
			}, context, `native load image ${view.collection}`, { envelope: {
				...context,
				items: {
					collection: view.collection,
					rows: []
				},
				coverage: PLACEHOLDER_COVERAGE
			} });
		};
		projectNativeLoadImageView = createReportProjector(nativeLoadImageSchema, ["summary", "native-load-image"], "Native load-image Evidence supports summary and native-load-image views.", (parent, view, report) => {
			const observed = report.observations;
			const { observations: _, limitations, ...verification } = report;
			const { checks, sections, ...smallVerification } = {
				checks: undefined,
				sections: undefined,
				...verification
			};
			const { source_files, mappings, relocations, entry_points, entry_context, metadata_recovery, ...identity } = observed;
			const shared = {
				...nativeViewParentContext(parent, "inspect_native_load_image"),
				limitations: boundedViewLimitations(parent, limitations),
				unknowns: [
					"Counts and pages describe retained provider observations, not complete runtime mappings or relocation behavior.",
					"Null collection counts or rows mean not recorded or not applicable, not observed absence.",
					...report.status === "unsupported" ? [report.reason] : []
				]
			};
			if (view.kind === "summary") return completeSummaryView(shared, view, {
				verification: smallVerification,
				observation: identity,
				counts: {
					source_files: source_files.length,
					mappings: mappings.length,
					relocations: relocations.length,
					entry_points: entry_points.length,
					entry_context: entry_context.length,
					metadata_recovery: metadata_recovery?.length ?? null,
					checks: checks?.length ?? null,
					sections: sections?.length ?? null
				}
			});
			const selected = view.collection === "checks" ? checks : view.collection === "sections" ? sections : observed[view.collection];
			const context = {
				...shared,
				kind: "native-load-image",
				verification_status: report.status,
				view
			};
			const { items: pageRows, coverage } = selected === undefined ? {
				items: null,
				coverage: unavailableViewCoverage()
			} : selectRows(selected, view, context);
			return ok({
				...context,
				items: nativeLoadImageViewItemsSchema.parse({
					collection: view.collection,
					rows: pageRows
				}),
				coverage
			});
		});
	})))();
}

// dist/domain/analysisView/summarySchemas/nativeLoadImageSummarySchema.js
var nativeLoadImageSummaryViewResultSchema;
function init_nativeLoadImageSummarySchema() {
	return (init_nativeLoadImageSummarySchema = __esmMin((() => {
		init_analysisViewBase();
		init_nativeLoadImageView();
		init_nativeViewContext();
		nativeLoadImageSummaryViewResultSchema = z.strictObject({
			...summaryViewResultBase,
			...nativeViewSourceContext,
			artifact: artifactSchema.nullable(),
			parent_operation: z.literal("inspect_native_load_image"),
			summary: nativeLoadImageSummarySchema
		});
	})))();
}

// dist/domain/analysisView/nativeObservationSchemas.js
var nativeObservationOperationSchema, paging, nativeObservationViewRequestSchema, nativeContextViewRequestSchema, nativeSourceContextSchema, nativeSourceContextReferenceSchema, sourceIndex, ids, diagnostics, referencedRelationshipCoverageSchema, graphRowBase, graphRowsSchema, nativeGraphViewItemsSchema, addresses, resolutions, nativeObservationItemsSchemas, nativeContextItemsSchemas;
function init_nativeObservationSchemas() {
	return (init_nativeObservationSchemas = __esmMin((() => {
		init_nativeObservation();
		init_nativeOperations();
		init_digests();
		init_evidence();
		init_relationshipCoverage();
		init_analysisErrorProjectionSchema();
		nativeObservationOperationSchema = z.enum(NATIVE_OBSERVATION_OPERATIONS);
		paging = {
			offset: z.int().nonnegative().default(0),
			limit: z.int().positive().default(64)
		};
		nativeObservationViewRequestSchema = z.strictObject({
			kind: z.literal("native-observation"),
			...paging
		});
		nativeContextViewRequestSchema = z.strictObject({
			kind: z.literal("native-context"),
			facet: z.enum([
				"overview",
				"analysis-profile",
				"limitations",
				"result-limitations"
			]).default("overview"),
			...paging
		});
		nativeSourceContextSchema = z.strictObject({
			subject: evidenceSchema.shape.subject,
			provider: evidenceSchema.shape.provider,
			analysis_profile: evidenceSchema.shape.analysis_profile,
			authority: evidenceSchema.shape.authority,
			environment: evidenceSchema.shape.environment,
			limitations: evidenceSchema.shape.limitations,
			result_limitations: z.array(z.string()).nullable()
		});
		nativeSourceContextReferenceSchema = z.strictObject({
			materialization: z.literal("reference"),
			digest: digestSchema,
			evidence_limitation_count: z.int().nonnegative(),
			result_limitation_count: z.int().nonnegative().nullable()
		});
		sourceIndex = z.int().nonnegative();
		ids = z.array(sourceIndex);
		diagnostics = ids.min(1).exactOptional();
		referencedRelationshipCoverageSchema = z.discriminatedUnion("status", [
			completeRelationshipCoverageSchema.omit({ diagnostics: true }).extend({ diagnostic_ids: diagnostics }),
			partialRelationshipCoverageSchema.omit({
				diagnostics: true,
				limitations: true
			}).extend({
				limitation_ids: ids.min(1),
				diagnostic_ids: diagnostics
			}),
			unknownRelationshipCoverageSchema.omit({
				diagnostics: true,
				reason: true
			}).extend({
				reason_id: sourceIndex,
				diagnostic_ids: diagnostics
			})
		]);
		graphRowBase = {
			level: z.string(),
			source_index: sourceIndex,
			address: z.string()
		};
		graphRowsSchema = z.array(z.discriminatedUnion("status", [
			z.strictObject({
				level: z.string(),
				source_index: z.null(),
				status: z.literal("empty-level")
			}),
			z.strictObject({
				...graphRowBase,
				status: z.literal("ok"),
				calls: z.array(z.string()),
				relationship_coverage: referencedRelationshipCoverageSchema,
				limitation_ids: ids.exactOptional()
			}),
			z.strictObject({
				...graphRowBase,
				status: z.literal("error"),
				error: analysisErrorProjectionSchema
			})
		]));
		nativeGraphViewItemsSchema = z.strictObject({
			type: z.literal("graph-nodes"),
			messages: z.array(z.string()),
			rows: graphRowsSchema
		}).superRefine((items, context) => {
			const valid = (value, path) => {
				if (value >= items.messages.length) context.addIssue({
					code: "custom",
					path,
					message: "Message reference is outside this page's dictionary"
				});
			};
			items.rows.forEach((row, index) => {
				if (row.status !== "ok") return;
				row.limitation_ids?.forEach((value, i) => valid(value, [
					"rows",
					index,
					"limitation_ids",
					i
				]));
				const coverage = row.relationship_coverage;
				coverage.diagnostic_ids?.forEach((value, i) => valid(value, [
					"rows",
					index,
					"relationship_coverage",
					"diagnostic_ids",
					i
				]));
				if (coverage.status === "partial") coverage.limitation_ids.forEach((value, i) => valid(value, [
					"rows",
					index,
					"relationship_coverage",
					"limitation_ids",
					i
				]));
				if (coverage.status === "unknown") valid(coverage.reason_id, [
					"rows",
					index,
					"relationship_coverage",
					"reason_id"
				]);
			});
		});
		addresses = z.strictObject({
			type: z.literal("addresses"),
			rows: z.array(z.strictObject({
				source_index: sourceIndex,
				address: z.string()
			}))
		});
		resolutions = z.strictObject({
			type: z.literal("resolutions"),
			rows: z.array(z.strictObject({
				source_index: sourceIndex,
				record: containingProcedureResolutionSchema
			}))
		});
		nativeObservationItemsSchemas = {
			procedure_address: addresses,
			procedure_callees: addresses,
			procedure_callers: addresses,
			xrefs: addresses,
			resolve_containing_procedure: resolutions,
			get_call_graph: nativeGraphViewItemsSchema
		};
		nativeContextItemsSchemas = {
			overview: z.strictObject({
				type: z.literal("overview"),
				rows: z.array(z.strictObject({
					source_index: sourceIndex,
					record: nativeSourceContextSchema.omit({
						analysis_profile: true,
						limitations: true,
						result_limitations: true
					}).extend({ analysis_profile_digest: digestSchema.nullable() })
				}))
			}),
			"analysis-profile": z.strictObject({
				type: z.literal("analysis-profile"),
				rows: z.array(z.strictObject({
					source_index: sourceIndex,
					record: evidenceSchema.shape.analysis_profile
				}))
			}),
			limitations: z.strictObject({
				type: z.literal("limitations"),
				rows: z.array(z.strictObject({
					source_index: sourceIndex,
					text: z.string()
				}))
			}),
			"result-limitations": z.strictObject({
				type: z.literal("result-limitations"),
				rows: z.array(z.strictObject({
					source_index: sourceIndex,
					text: z.string()
				})).nullable()
			})
		};
	})))();
}

// dist/domain/analysisView/summarySchemas/nativeObservationSummarySchemas.js
var nativeObservationSummaryFor, nativeObservationSummaryViewResultSchemas;
function init_nativeObservationSummarySchemas() {
	return (init_nativeObservationSummarySchemas = __esmMin((() => {
		init_analysisViewBase();
		init_nativeObservationSchemas();
		init_nativeViewContext();
		nativeObservationSummaryFor = (operation) => z.strictObject({
			...summaryViewResultBase,
			...nativeViewSourceContext,
			artifact: artifactSchema.nullable(),
			parent_operation: z.literal(operation),
			source_context: nativeSourceContextReferenceSchema,
			summary: z.strictObject({ observations: z.int().nonnegative() }),
			items: nativeObservationItemsSchemas[operation]
		});
		nativeObservationSummaryViewResultSchemas = {
			procedure_address: nativeObservationSummaryFor("procedure_address"),
			procedure_callees: nativeObservationSummaryFor("procedure_callees"),
			procedure_callers: nativeObservationSummaryFor("procedure_callers"),
			xrefs: nativeObservationSummaryFor("xrefs"),
			resolve_containing_procedure: nativeObservationSummaryFor("resolve_containing_procedure"),
			get_call_graph: nativeObservationSummaryFor("get_call_graph")
		};
	})))();
}

// dist/domain/analysisView/nativeProcedureReferencesView.js
var page$1, procedureReferenceViewRequests, nativeProcedureReferencesViewRequestSchema, endpointSchema, rowSchema, procedureReferenceViewItems, procedureReferenceSummarySchema, projectNativeProcedureReferencesView;
function init_nativeProcedureReferencesView() {
	return (init_nativeProcedureReferencesView = __esmMin((() => {
		init_nativeViewContext();
		init_analysisViewPageFields();
		init_comparisonSemantics();
		init_procedureInfo();
		init_nativeReference();
		init_procedureReferences();
		init_result();
		init_analysisViewParent();
		init_analysisViewShape();
		init_analysisViewErrors();
		init_analysisViewPageBudget();
		init_byteBoundedViewRows();
		init_jsonValueByteLength();
		init_analysisViewCoverage();
		page$1 = analysisViewPageFields("native-procedure-references");
		procedureReferenceViewRequests = {
			references: z.strictObject({
				...page$1,
				collection: z.literal("references"),
				source_address: z.string().min(1).optional().describe("Match an exact retained source address."),
				target_address: z.string().min(1).optional().describe("Match an exact retained target address.")
			}),
			unresolved_calls: z.strictObject({
				...page$1,
				collection: z.literal("unresolved_calls")
			})
		};
		nativeProcedureReferencesViewRequestSchema = z.discriminatedUnion("collection", [procedureReferenceViewRequests.references, procedureReferenceViewRequests.unresolved_calls]);
		endpointSchema = z.discriminatedUnion("kind", [
			z.strictObject({ kind: z.literal("null") }),
			z.strictObject({ kind: z.literal("selected-procedure") }),
			z.strictObject({
				kind: z.literal("shared"),
				index: z.int().nonnegative()
			})
		]);
		rowSchema = referenceEdgeSchema.extend({
			source_procedure: endpointSchema,
			target_procedure: endpointSchema,
			source_index: z.int().nonnegative()
		});
		procedureReferenceViewItems = {
			references: z.strictObject({
				collection: z.literal("references"),
				endpoints: z.array(procedureIdentitySchema),
				rows: z.array(rowSchema)
			}),
			unresolved_calls: z.strictObject({
				collection: z.literal("unresolved_calls"),
				rows: z.array(indexedValueRowSchema(unresolvedCallSchema))
			})
		};
		procedureReferenceSummarySchema = z.strictObject({
			procedure: procedureIdentitySchema,
			direction: z.enum(["incoming", "outgoing"]),
			reference_kinds_available: z.boolean(),
			reference_count: z.int().nonnegative(),
			unresolved_call_count: z.int().nonnegative()
		});
		projectNativeProcedureReferencesView = createReportProjector(procedureReferencesSchema, ["summary", "native-procedure-references"], "Procedure-reference Evidence supports summary and native-procedure-references views.", (parent, view, source) => {
			const summary = {
				procedure: source.procedure,
				direction: source.direction,
				reference_kinds_available: source.reference_kinds_available,
				reference_count: source.references.length,
				unresolved_call_count: source.unresolved_calls.length
			};
			const shared = {
				...nativeViewParentContext(parent, "procedure_references"),
				limitations: boundedViewLimitations(parent),
				unknowns: ["Page coverage describes retained references, not provider discovery completeness or runtime execution."]
			};
			const tooLarge = () => analysisViewPageTooLarge(parent.evidenceId, "The selected procedure-reference view cannot fit the analysis-view byte budget.", { narrowing: "Use the complete input Evidence or its local bundle, or retrieve or export the retained parent by the reported ID; if a CLI failure includes a partial observation, that observation is the completed parent." });
			if (view.kind === "summary") {
				const result = {
					...shared,
					kind: "summary",
					view,
					summary,
					coverage: completeWithinViewCoverage(1)
				};
				return viewPageBytesWithDigest(result) > 1048576 ? tooLarge() : ok(result);
			}
			const common = {
				...shared,
				kind: "native-procedure-references",
				view,
				summary
			};
			const header = {
				...common,
				items: view.collection === "references" ? {
					collection: view.collection,
					endpoints: [],
					rows: []
				} : {
					collection: view.collection,
					rows: []
				},
				byte_limited: false,
				coverage: WIDEST_VIEW_PAGE_COVERAGE
			};
			if (view.collection === "unresolved_calls") {
				const selectedRows = selectByteBoundedViewRows(source.unresolved_calls, view, {
					matches: undefined,
					project: (value, source_index) => ({
						source_index,
						value
					})
				}, {
					parentEvidenceId: parent.evidenceId,
					envelope: header,
					facet: view.collection
				});
				if (!selectedRows.ok) return tooLarge();
				const { rows, total, byte_limited } = selectedRows.value;
				return ok({
					...common,
					view,
					items: {
						collection: "unresolved_calls",
						rows
					},
					byte_limited,
					coverage: pageViewCoverage(view.offset, rows.length, total)
				});
			}
			let bytes = viewPageBytesWithDigest(header);
			if (bytes > 1048576) return tooLarge();
			const referenceRows = [];
			let byteLimited = false;
			const offer = (row, accepted, extra) => {
				const size = jsonValueByteLength(row, ANALYSIS_VIEW_PAGE_BYTES - bytes) + (accepted > 0 ? 1 : 0) + extra;
				if (bytes + size > 1048576) {
					byteLimited = true;
					return false;
				}
				bytes += size;
				return true;
			};
			const selected = canonicalJson(source.procedure);
			const endpoints = [];
			const endpointIndexes = new Map();
			let longestIdentityBytes = Buffer.byteLength(selected);
			const planEndpoints = (sourceProcedure, targetProcedure) => {
				const pending = [];
				const pendingKeys = [];
				let extra = 0;
				let overflow = false;
				const resolve = (value) => {
					if (value === null) return { kind: "null" };
					const comma = endpoints.length + pending.length > 0 ? 1 : 0;
					const measured = jsonValueByteLength(value, Math.max(0, ANALYSIS_VIEW_PAGE_BYTES - bytes - extra));
					const size = measured + comma;
					const exceedsBudget = bytes + extra + size > ANALYSIS_VIEW_PAGE_BYTES;
					if (exceedsBudget && measured > longestIdentityBytes) {
						overflow = true;
						return undefined;
					}
					const key = canonicalJson(value);
					if (key === selected) return { kind: "selected-procedure" };
					const existing = endpointIndexes.get(key);
					if (existing !== undefined) return {
						kind: "shared",
						index: existing
					};
					const pendingIndex = pendingKeys.indexOf(key);
					if (pendingIndex !== -1) return {
						kind: "shared",
						index: endpoints.length + pendingIndex
					};
					if (exceedsBudget) {
						overflow = true;
						return undefined;
					}
					extra += size;
					pending.push(value);
					pendingKeys.push(key);
					const keyBytes = Buffer.byteLength(key);
					if (keyBytes > longestIdentityBytes) longestIdentityBytes = keyBytes;
					return {
						kind: "shared",
						index: endpoints.length + pending.length - 1
					};
				};
				const resolvedSource = resolve(sourceProcedure);
				const resolvedTarget = resolve(targetProcedure);
				if (overflow || resolvedSource === undefined || resolvedTarget === undefined) return { overflow: true };
				return {
					overflow: false,
					resolvedSource,
					resolvedTarget,
					pending,
					pendingKeys,
					extra
				};
			};
			const filtered = view.source_address !== undefined || view.target_address !== undefined;
			const references = source.references;
			const pageEnd = view.offset + view.limit;
			const end = filtered ? references.length : Math.min(references.length, pageEnd);
			let total = filtered ? 0 : references.length;
			for (let index = filtered ? 0 : view.offset; index < end; index += 1) {
				if (byteLimited && !filtered) break;
				const reference = references[index];
				if (filtered) {
					if (view.source_address !== undefined && reference.source_address !== view.source_address || view.target_address !== undefined && reference.target_address !== view.target_address) continue;
					const position = total++;
					if (byteLimited || position < view.offset || position >= pageEnd) continue;
				}
				const planned = planEndpoints(reference.source_procedure, reference.target_procedure);
				if (planned.overflow) {
					byteLimited = true;
					continue;
				}
				const row = {
					...reference,
					source_index: index,
					source_procedure: planned.resolvedSource,
					target_procedure: planned.resolvedTarget
				};
				if (!offer(row, referenceRows.length, planned.extra)) continue;
				for (const [offset, value] of planned.pending.entries()) {
					endpointIndexes.set(planned.pendingKeys[offset], endpoints.length);
					endpoints.push(value);
				}
				referenceRows.push(row);
			}
			if (byteLimited && referenceRows.length === 0) return tooLarge();
			return ok({
				...common,
				view,
				items: {
					collection: "references",
					endpoints,
					rows: referenceRows
				},
				byte_limited: byteLimited,
				coverage: pageViewCoverage(view.offset, referenceRows.length, total)
			});
		});
	})))();
}

// dist/domain/analysisView/summarySchemas/nativeProcedureReferencesSummarySchema.js
var nativeProcedureReferencesSummaryViewResultSchema;
function init_nativeProcedureReferencesSummarySchema() {
	return (init_nativeProcedureReferencesSummarySchema = __esmMin((() => {
		init_analysisViewBase();
		init_nativeProcedureReferencesView();
		init_nativeViewContext();
		nativeProcedureReferencesSummaryViewResultSchema = z.strictObject({
			...summaryViewResultBase,
			...nativeViewSourceContext,
			parent_operation: z.literal("procedure_references"),
			artifact: artifactSchema.nullable(),
			summary: procedureReferenceSummarySchema
		});
	})))();
}

// dist/domain/native/nativeByteRead.js
var READ_BYTES_ENVELOPE_RESERVE_BYTES, MAX_READ_BYTES_LENGTH, READ_BYTES_CONTINUATION, nativeByteReadSchema;
function init_nativeByteRead() {
	return (init_nativeByteRead = __esmMin((() => {
		init_analysisResourceLimits();
		READ_BYTES_ENVELOPE_RESERVE_BYTES = 64 * 1024;
		MAX_READ_BYTES_LENGTH = Math.floor((MINIMUM_RESPONSE_BYTES - READ_BYTES_ENVELOPE_RESERVE_BYTES) / 4);
		READ_BYTES_CONTINUATION = `length is at most ${String(MAX_READ_BYTES_LENGTH)} bytes; read a longer range as consecutive calls, each starting at the previous address plus its returned_bytes.`;
		nativeByteReadSchema = z.object({
			address: z.string(),
			requested_bytes: z.number().int().positive().max(Number.MAX_SAFE_INTEGER),
			returned_bytes: z.number().int().nonnegative().max(Number.MAX_SAFE_INTEGER),
			bytes_hex: z.string().regex(/^(?:[a-f0-9]{2})*$/u),
			complete: z.boolean()
		}).superRefine((value, context) => {
			if (value.returned_bytes * 2 !== value.bytes_hex.length || value.returned_bytes > value.requested_bytes || value.complete !== (value.returned_bytes === value.requested_bytes)) context.addIssue({
				code: "custom",
				message: "Read-byte length and completeness disagree"
			});
		});
	})))();
}

// dist/domain/analysisView/nativeByteReadView.js
var NATIVE_BYTE_READ_PREVIEW_BYTES, nativeByteReadSummarySchema, readNativeBytes, projectNativeByteReadView;
function init_nativeByteReadView() {
	return (init_nativeByteReadView = __esmMin((() => {
		init_sha256Hex();
		init_digests();
		init_jsonValue();
		init_nativeByteRead();
		init_result();
		init_analysisViewCoverage();
		init_analysisViewErrors();
		init_analysisViewParent();
		init_analysisViewShape();
		NATIVE_BYTE_READ_PREVIEW_BYTES = 128;
		nativeByteReadSummarySchema = z.strictObject({
			address: z.string(),
			requested_bytes: nativeByteReadSchema.shape.requested_bytes,
			returned_bytes: nativeByteReadSchema.shape.returned_bytes,
			complete: z.boolean(),
			bytes_sha256: digestSchema,
			preview_bytes: z.number().int().nonnegative(),
			preview_hex: z.string().regex(/^(?:[a-f0-9]{2})*$/u)
		});
		readNativeBytes = createAnalysisViewResultReader(nativeByteReadSchema);
		projectNativeByteReadView = (parent, admitted) => {
			const view = ownedView(admitted, "summary");
			if (view === undefined) return invalidAnalysisView("Native byte reads support the summary view.");
			const parsed = readNativeBytes(parent);
			if (!parsed.ok) return parsed;
			const byteRead = parsed.value;
			const previewBytes = Math.min(byteRead.returned_bytes, 128);
			return ok({
				parent_evidence_id: parent.evidenceId,
				parent_operation: "read_bytes",
				parent_digest: parent.evidenceId.slice(3),
				artifact: parent.artifact ?? null,
				source_provider: parent.provider ?? null,
				source_analysis_profile_digest: parent.analysisProfile?.digest ?? null,
				source_parameters: jsonValueSchema.parse(parent.parameters ?? null),
				limitations: boundedViewLimitations(parent),
				unknowns: parent.artifact == null ? ["No artifact identity was bound to the source Evidence."] : [],
				kind: "summary",
				view,
				summary: {
					address: byteRead.address,
					requested_bytes: byteRead.requested_bytes,
					returned_bytes: byteRead.returned_bytes,
					complete: byteRead.complete,
					bytes_sha256: sha256Hex(byteRead.bytes_hex, "hex"),
					preview_bytes: previewBytes,
					preview_hex: byteRead.bytes_hex.slice(0, previewBytes * 2)
				},
				coverage: completeWithinViewCoverage(byteRead.returned_bytes)
			});
		};
	})))();
}

// dist/domain/analysisView/summarySchemas/nativeByteReadSummarySchema.js
var nativeByteReadSummaryViewResultSchema;
function init_nativeByteReadSummarySchema() {
	return (init_nativeByteReadSummarySchema = __esmMin((() => {
		init_analysisViewBase();
		init_nativeByteReadView();
		init_nativeViewContext();
		nativeByteReadSummaryViewResultSchema = z.strictObject({
			...summaryViewResultBase,
			...nativeViewSourceContext,
			artifact: artifactSchema.nullable(),
			parent_operation: z.literal("read_bytes"),
			summary: nativeByteReadSummarySchema
		});
	})))();
}

// dist/domain/analysisView/procedurePseudocodeSchemas.js
var decompileAnalysisSchema, procedurePseudocodeSelectionSchema, procedurePseudocodeSummarySchema;
function init_procedurePseudocodeSchemas() {
	return (init_procedurePseudocodeSchemas = __esmMin((() => {
		decompileAnalysisSchema = z.enum(["independent_fresh", "call_destination"]);
		procedurePseudocodeSelectionSchema = z.strictObject({
			procedure: z.string(),
			document: z.string().optional(),
			analysis: decompileAnalysisSchema.optional()
		});
		procedurePseudocodeSummarySchema = z.strictObject({
			selection: procedurePseudocodeSelectionSchema,
			pseudocode: z.discriminatedUnion("available", [z.strictObject({
				available: z.literal(true),
				code_units: z.number().int().nonnegative(),
				unit: z.literal("utf16-code-units")
			}), z.strictObject({
				available: z.literal(false),
				reason: z.literal("Provider returned null")
			})])
		});
	})))();
}

// dist/domain/analysisView/summarySchemas/procedurePseudocodeSummarySchema.js
var procedurePseudocodeSummaryViewResultSchema;
function init_procedurePseudocodeSummarySchema() {
	return (init_procedurePseudocodeSummarySchema = __esmMin((() => {
		init_analysisViewBase();
		init_procedurePseudocodeSchemas();
		procedurePseudocodeSummaryViewResultSchema = z.strictObject({
			...summaryViewResultBase,
			parent_operation: z.literal("procedure_pseudo_code"),
			summary: procedurePseudocodeSummarySchema
		});
	})))();
}

// dist/domain/native/nativeReferenceMmio.js
var nativeReferenceMmioSchema, MAX_TARGET_OFFSET, attributeNativeReferenceTarget;
function init_nativeReferenceMmio() {
	return (init_nativeReferenceMmio = __esmMin((() => {
		init_firmwareMmio();
		init_firmwareLiteralPoolRegions();
		init_addressCoordinate();
		nativeReferenceMmioSchema = z.strictObject({
			region_kind: firmwareMmioRegionKindSchema,
			attribution_basis: firmwareMmioAttributionBasisSchema,
			architectural_block: z.string().min(1).nullable()
		}).describe("Region of the reference target taken from the architecture memory map, never from a peripheral profile. Address-map attribution is a convention, not proof of what the device maps there; other means outside every known region. Omitted when the processor is unsupported, the address space is not the default one, or the target is above 32 bits.");
		MAX_TARGET_OFFSET = 4294967295n;
		attributeNativeReferenceTarget = (isCortexM, targetAddress) => {
			if (!isCortexM) return undefined;
			const coordinate = addressCoordinate(targetAddress);
			if (coordinate === null || coordinate.space !== null || coordinate.offset > MAX_TARGET_OFFSET) return undefined;
			const classification = classifyLoadedConstant({
				value: Number(coordinate.offset),
				isa: "arm-thumb",
				baseAddress: 0,
				fileBytes: 0,
				svdProfile: EMPTY_SVD_PERIPHERAL_PROFILE
			});
			return {
				region_kind: classification.regionKind,
				attribution_basis: mmioAttributionBasis(classification.regionKind, false),
				architectural_block: classification.architecturalBlock
			};
		};
	})))();
}

// dist/domain/native/nativeInstruction.js
var nativeInstructionInputSchema, baseReference, instructionReference, nativeInstructionSchema, nativeCallTargetsSchema;
function init_nativeInstruction() {
	return (init_nativeInstruction = __esmMin((() => {
		init_nativeReferenceMmio();
		nativeInstructionInputSchema = z.strictObject({
			address: z.string().min(1),
			document: z.string().optional()
		});
		baseReference = z.strictObject({
			target_address: z.string(),
			type: z.string(),
			call: z.boolean(),
			jump: z.boolean(),
			indirect: z.boolean(),
			computed: z.boolean(),
			operand_index: z.int(),
			source_address: z.string().min(1).nullable().optional(),
			data: z.boolean().nullable().optional(),
			read: z.boolean().nullable().optional(),
			write: z.boolean().nullable().optional(),
			primary: z.boolean().nullable().optional().describe("Provider primary-reference status, not proof of literal addressing or a runtime access. Null or omission means unavailable."),
			provenance: z.string().min(1).nullable().optional().describe("Provider subsystem reporting this reference; null or omission means unavailable."),
			source: z.string().min(1).nullable().optional().describe("Provider reference origin, such as analysis, default, imported or user_defined; null or omission means unavailable.")
		});
		instructionReference = baseReference.extend({ mmio: nativeReferenceMmioSchema.optional() });
		nativeInstructionSchema = z.strictObject({
			address: z.string(),
			status: z.enum([
				"decoded",
				"not-instruction-boundary",
				"data",
				"not-in-listing",
				"outside-memory"
			]).describe("decoded is an instruction at the address; not-instruction-boundary is inside a listed instruction; data is defined data; outside-memory is outside the program's memory. Ghidra's not-in-listing means the address is in memory with no listed instruction or defined data; no decode was attempted, and memory may be uninitialized."),
			procedure: z.string().nullable(),
			containing_instruction: z.strictObject({
				address: z.string().min(1),
				length: z.int().positive(),
				mnemonic: z.string().min(1),
				raw_disassembly: z.string().min(1),
				provenance: z.string().min(1)
			}).optional().describe("Provider-observed listed instruction containing the exact requested interior address. Its address and length describe the containing instruction; the query address remains unchanged. Present when status is not-instruction-boundary. This does not imply a function, alternate decode, reachability, or runtime execution."),
			containing_data: z.strictObject({
				address: z.string().min(1),
				length: z.int().positive().describe("Observed object length in bytes; a dynamic type may not have a fixed size."),
				type_id: z.string().min(1),
				provenance: z.string().min(1)
			}).optional().describe("Provider-observed containing defined data object, including its start and type identity; the selected address remains unchanged. Inspect its start with inspect_native_data_type for its layout. This does not choose a field or union member or prove runtime use. Present when status is data."),
			architecture: z.string(),
			mode: z.string().describe("Provider-reported mode label. Per-address decoder context, when available, is reported separately; a program-wide label does not establish runtime encoding mode."),
			decoder_context: z.array(z.strictObject({
				register: z.string().min(1),
				value: z.string().min(1).nullable(),
				source: z.string().min(1)
			})).optional().describe("Observed per-address decoder context. Null means no value was available; omission means the provider does not expose this facet for the program architecture. The separate mode field retains the program language variant."),
			bytes: z.string().nullable(),
			length: z.int().positive().nullable(),
			mnemonic: z.string().nullable(),
			raw_disassembly: z.string().nullable(),
			operands: z.array(z.strictObject({
				index: z.int().nonnegative(),
				raw: z.string(),
				provider_type: z.int(),
				components: z.array(z.strictObject({
					kind: z.enum([
						"register",
						"immediate",
						"address",
						"unknown"
					]),
					text: z.string(),
					value: z.string().nullable(),
					bit_width: z.int().nonnegative().nullable()
				})),
				memory_addressing: z.literal("unavailable")
			})),
			flow: z.strictObject({
				kind: z.enum([
					"call",
					"jump",
					"return",
					"fallthrough",
					"terminal",
					"unavailable"
				]),
				conditional: z.boolean(),
				computed: z.boolean(),
				direct_destinations: z.array(z.string()),
				classification_evidence: z.array(z.strictObject({
					source: z.string().min(1),
					value: z.string().min(1)
				})).optional().describe("Observed provider facts used to classify flow; a provider that does not expose them omits the field.")
			}),
			references: z.array(instructionReference),
			incoming_references: z.array(instructionReference).nullable().optional().describe("Static references to this exact code or data address, excluding synthetic entry-point references. An empty array means the provider examined the address and found none; null or omission means unavailable. Analyzer references do not prove literal addressing or runtime access."),
			limitations: z.array(z.string())
		});
		nativeCallTargetsSchema = z.strictObject({
			call_site: z.string(),
			procedure: z.string().nullable(),
			status: z.enum([
				"direct",
				"resolved-indirect",
				"ambiguous",
				"unresolved",
				"not-call",
				"unavailable"
			]),
			mechanism: z.enum([
				"direct",
				"computed",
				"indirect",
				"unavailable"
			]),
			targets: z.array(z.strictObject({
				address: z.string(),
				procedure: z.string().nullable(),
				status: z.enum([
					"direct",
					"resolved-indirect",
					"candidate"
				]),
				basis: z.literal("provider-reference"),
				references: z.array(baseReference)
			})),
			limitations: z.array(z.string())
		});
	})))();
}

// dist/domain/analysisView/artifactExtractionView.js
var EXTRACT_ARTIFACT_OPERATION, SUMMARY_SAMPLE, SUMMARY_SAMPLE_BYTES, count, page, extractedArtifactFieldSchema, artifactExtractionViewRequestSchema, sampled, resultShape, artifactExtractionSummarySchema, extractedArtifactRowSchema, sample, summarize, artifactMatcher, collectionPage, projectArtifactExtractionView;
function init_artifactExtractionView() {
	return (init_artifactExtractionView = __esmMin((() => {
		init_analysisViewBase();
		init_artifactGraph();
		init_boundedList();
		init_digests();
		init_result();
		init_byteBoundedViewRows();
		init_analysisViewParent();
		init_analysisViewCoverage();
		init_inventoryPathGlob();
		init_analysisViewPageFields();
		init_selectViewRows();
		EXTRACT_ARTIFACT_OPERATION = "extract_artifact";
		SUMMARY_SAMPLE = 16;
		SUMMARY_SAMPLE_BYTES = 4096;
		count = z.int().nonnegative();
		page = analysisViewPageFields("artifact-extraction");
		extractedArtifactFieldSchema = artifactExtractionResultSchema.shape.artifacts.element.keyof();
		artifactExtractionViewRequestSchema = z.discriminatedUnion("collection", [z.strictObject({
			...page,
			collection: z.literal("artifacts"),
			relative_paths: z.array(z.string()).optional().describe("Exact written paths relative to output_root"),
			path_globs: z.array(inventoryPathGlobSchema).optional().describe("Whole-path globs over written relative paths, any of which may match: * and ? stay within one segment and a ** segment spans segments, e.g. [\"lib/*/*.so\"] or [\"assets/**\"]; [] matches none."),
			artifact_ids: z.array(prefixedDigestSchema("art")).optional(),
			fields: z.array(extractedArtifactFieldSchema).min(1).optional().describe("Row fields to return beside index; omit for every field")
		}), z.strictObject({
			...page,
			collection: z.enum(["integrity_contradictions", "residual_paths"])
		})]);
		sampled = (item, description) => z.strictObject({
			items: z.array(item),
			omitted: count
		}).describe(`${description} in order, at most ${String(SUMMARY_SAMPLE)} within ${String(SUMMARY_SAMPLE_BYTES)} serialized bytes; omitted counts the rest, which the collection pages`);
		resultShape = artifactExtractionResultSchema.shape;
		artifactExtractionSummarySchema = z.strictObject({
			effective_limits: resultShape.effective_limits,
			manifest: resultShape.manifest,
			extraction_manifest: resultShape.extraction_manifest.omit({ selected_occurrence_ids: true }).extend({ selected_occurrences: count }),
			output_root: resultShape.output_root,
			containment_verified: resultShape.containment_verified,
			cleanup: resultShape.cleanup.omit({ residual_paths: true }).extend({ residual_paths: sampled(resultShape.cleanup.shape.residual_paths.element, "Paths cleanup could not remove") }),
			coverage: resultShape.coverage,
			counts: z.strictObject({
				artifacts: count,
				created: count,
				bytes_written: count,
				integrity_contradictions: count
			}),
			provenance: sampled(resultShape.provenance.element, "Commands that produced the extraction"),
			integrity_contradictions: sampled(integrityContradictionSchema, "Retained integrity contradictions")
		});
		extractedArtifactRowSchema = resultShape.artifacts.element.partial().extend({ index: count });
		sample = (items) => {
			const listed = boundedList(items, SUMMARY_SAMPLE);
			const kept = byteBoundedList(listed.items, SUMMARY_SAMPLE_BYTES).items;
			return {
				items: kept,
				omitted: items.length - kept.length
			};
		};
		summarize = (extraction) => {
			let created = 0;
			let bytesWritten = 0;
			for (const artifact of extraction.artifacts) {
				if (artifact.created) created += 1;
				bytesWritten += artifact.bytes_written;
			}
			const { selected_occurrence_ids, ...manifest } = extraction.extraction_manifest;
			const { residual_paths, ...cleanup } = extraction.cleanup;
			return {
				...extraction.effective_limits === undefined ? {} : { effective_limits: extraction.effective_limits },
				manifest: extraction.manifest,
				extraction_manifest: {
					...manifest,
					selected_occurrences: selected_occurrence_ids.length
				},
				output_root: extraction.output_root,
				containment_verified: extraction.containment_verified,
				cleanup: {
					...cleanup,
					residual_paths: sample(residual_paths)
				},
				coverage: extraction.coverage,
				counts: {
					artifacts: extraction.artifacts.length,
					created,
					bytes_written: bytesWritten,
					integrity_contradictions: extraction.integrity_contradictions.length
				},
				provenance: sample(extraction.provenance),
				integrity_contradictions: sample(extraction.integrity_contradictions)
			};
		};
		artifactMatcher = (view) => {
			const selectors = [
				view.relative_paths,
				view.path_globs,
				view.artifact_ids
			];
			if (selectors.every((selector) => selector === undefined)) return undefined;
			const paths = filterSet(view.relative_paths);
			const ids = filterSet(view.artifact_ids);
			const globs = view.path_globs?.map(compileInventoryPathGlob);
			return (row) => (paths === undefined || paths.has(row.relative_path)) && (ids === undefined || ids.has(row.artifact_id)) && (globs === undefined || globs.some((glob) => glob(row.relative_path)));
		};
		collectionPage = (extraction, view, owner) => {
			if (view.collection === "artifacts") {
				const fields = filterSet(view.fields);
				return selectByteBoundedViewRows(extraction.artifacts, view, {
					matches: artifactMatcher(view),
					project: (row, index) => ({
						index,
						...fields === undefined ? row : pickFields(row, fields)
					})
				}, owner);
			}
			const rows = view.collection === "residual_paths" ? extraction.cleanup.residual_paths : extraction.integrity_contradictions;
			return selectByteBoundedViewRows(rows, view, {
				matches: undefined,
				project: (row) => row
			}, owner);
		};
		projectArtifactExtractionView = createReportProjector(artifactExtractionResultSchema, ["summary", "artifact-extraction"], "Select an artifact-extraction or summary view.", (parent, admitted, extraction) => {
			const artifactContext = subjectContext(parent, EXTRACT_ARTIFACT_OPERATION, "Artifact extraction views require the recorded artifact subject identity.");
			if (!artifactContext.ok) return artifactContext;
			const shared = {
				...artifactContext.value,
				unknowns: ["Written files reflect the extraction when it ran; later changes under output_root are not observed."]
			};
			if (admitted.kind === "summary") return completeSummaryView(shared, admitted, summarize(extraction));
			const view = admitted;
			const context = {
				...shared,
				kind: "artifact-extraction",
				view,
				output_root: extraction.output_root
			};
			const owner = byteBoundedItemsPageOwner(parent.evidenceId, view.collection, context);
			const page = collectionPage(extraction, view, owner);
			if (!page.ok) return page;
			return ok(byteBoundedItemsPage(context, page.value));
		}, "kind");
	})))();
}

// dist/domain/analysisView/summarySchemas/artifactExtractionSummarySchemas.js
var artifactExtractionSummaryViewResultSchema, parent_operation, artifactExtractionPageViewResultSchema;
function init_artifactExtractionSummarySchemas() {
	return (init_artifactExtractionSummarySchemas = __esmMin((() => {
		init_artifactGraph();
		init_analysisViewBase();
		init_artifactExtractionView();
		artifactExtractionSummaryViewResultSchema = producerSummarySchema("extract_artifact", artifactExtractionSummarySchema);
		({parent_operation} = artifactExtractionSummaryViewResultSchema.shape);
		artifactExtractionPageViewResultSchema = z.strictObject({
			...viewResultBaseFields,
			kind: z.literal("artifact-extraction"),
			parent_operation,
			view: artifactExtractionViewRequestSchema,
			output_root: z.string().min(1),
			items: z.array(z.union([
				extractedArtifactRowSchema,
				integrityContradictionSchema,
				z.string()
			])),
			byte_limited: z.boolean()
		});
	})))();
}

export { MAX_READ_BYTES_LENGTH, NATIVE_FUNCTION_MATCHING_PREDICATE, NativeAotAdmissionError, READ_BYTES_CONTINUATION, admitArtifactFamilyMembers, analysisBookmarkSchema, artifactExtractionPageViewResultSchema, artifactExtractionSummaryViewResultSchema, artifactExtractionViewRequestSchema, artifactFamilyBudgetShape, artifactFamilyClusteringResultSchema, artifactFamilyClusteringSummaryViewResultSchema, artifactInventoryItemsSchema, artifactInventorySummaryViewResultSchema, artifactInventoryViewRequestSchema, attributeNativeReferenceTarget, availableNativeApiBoundarySchema, availableReferenceKindSchema, batchDecompileResultSchema, batchDecompileSummaryViewResultSchema, batchDecompileViewCollections, batchDecompileViewContextSchema, batchDecompileViewRequestSchema, buildInterfaceBuilderAnalysis, bundleExecutableProvenance, bundleResourceBoundResultSchema, bundleResourceRootSchema, clusterArtifactFamilies, decompileAnalysisSchema, decompileExportInventoryFact, demangleSwiftSchema, exportBodyMetadataSchema, formatRecordPageSource, functionDossierLimitationCodeSchema, functionDossierSchema, functionInstructionWindowSchema, init_artifactExtractionSummarySchemas, init_artifactExtractionView, init_artifactFamilyClustering, init_artifactFamilyClusteringLimits, init_artifactFamilyClusteringSummarySchema, init_artifactInventorySummarySchema, init_artifactInventoryView, init_batchDecompile, init_batchDecompileSummarySchema, init_batchDecompileView, init_bundleExecutableProvenance, init_bundleResourceRoot, init_carPlay, init_functionDossier, init_functionMatching, init_interfaceBuilderGraph, init_interfaceBuilderKeyedArchive, init_interfaceBuilderSummarySchema, init_interfaceBuilderView, init_inventoryCoverage, init_literalFeatureTrace, init_machoSummarySchema, init_machoView, init_managedArtifactView, init_managedMemberViewSchemas, init_managedSummarySchemas, init_nativeAotReason, init_nativeApiBoundary, init_nativeByteRead, init_nativeByteReadSummarySchema, init_nativeByteReadView, init_nativeFeatureTraceSummarySchema, init_nativeFeatureTraceView, init_nativeFunctionMatchingSummarySchema, init_nativeFunctionSummarySchema, init_nativeInspection, init_nativeInstruction, init_nativeInventory, init_nativeInventorySummarySchema, init_nativeInventoryView, init_nativeInvestigationGraph, init_nativeLoadImage, init_nativeLoadImageSummarySchema, init_nativeLoadImageView, init_nativeMetadataRecovery, init_nativeObservation, init_nativeObservationSchemas, init_nativeObservationSummarySchemas, init_nativeOperationFacts, init_nativeProcedureReferencesSummarySchema, init_nativeProcedureReferencesView, init_nativeReference, init_nativeReferenceMmio, init_nativeValueTrace, init_nativeViewContext, init_procedurePseudocodeSchemas, init_procedurePseudocodeSummarySchema, init_procedureReferences, init_swiftStringLiteral, inspectMachoSchema, inspectPlistSchema, inspectSignatureSchema, interfaceBuilderAnalysisSchema, interfaceBuilderConnectionFieldNames, interfaceBuilderLimitsSchema, interfaceBuilderRuntimeClassName, interfaceBuilderSummaryViewResultSchema, interfaceBuilderViewContextSchema, interfaceBuilderViewItemsSchema, interfaceBuilderViewRequestSchema, isInterfaceBuilderConnectionClass, isSourceLessAppKitAnnotationConnector, isUIKitRuntimeConnectionClass, joinInterfaceBuilderDispatch, listArchitecturesSchema, listNamesFact, listProceduresFact, listStringsFact, literalFeatureTraceSchema, machoSummaryViewResultSchema, machoViewContextSchema, machoViewRequestSchema, machoViewRows, managedArtifactSummaryViewResultSchema, managedMemberSummaryViewResultSchema, managedMembersViewContextSchema, managedMembersViewPageSchema, managedMembersViewRequestSchema, managedViewContextSchema, managedViewIdentityUnknowns, managedViewItemSchema, managedViewRequestSchema, nativeAddressListSchema, nativeAotHydrationFacts, nativeAotHydrationReason, nativeApiInspectionResultSchema, nativeByteReadSchema, nativeByteReadSummaryViewResultSchema, nativeCallTargetsSchema, nativeContextItemsSchemas, nativeContextViewRequestSchema, nativeFeatureTraceRequests, nativeFeatureTraceSummarySchema, nativeFeatureTraceSummaryViewResultSchema, nativeFeatureTraceViewItems, nativeFeatureTraceViewRequestSchema, nativeFunctionByteSourceGuidance, nativeFunctionByteSourceSchema, nativeFunctionMatchMemberSchema, nativeFunctionMatchSchema, nativeFunctionMatchingContextSchema, nativeFunctionMatchingSchema, nativeFunctionMatchingSummaryViewResultSchema, nativeFunctionSummaryViewResultSchema, nativeInstructionInputSchema, nativeInstructionSchema, nativeInventoryAliasItemsSchema, nativeInventoryAliasViewRequestSchema, nativeInventoryOperationSchema, nativeInventoryRowsSchemas, nativeInventorySummaryViewResultSchema, nativeInventoryViewRequestSchema, nativeInventoryViewRowSchema, nativeInvestigationGraphSchema, nativeInvestigationTraceLimitsSchema, nativeInvestigationTraceSchema, nativeLoadImageObservationSchema, nativeLoadImagePartialObservationSchema, nativeLoadImageSchema, nativeLoadImageSummaryViewResultSchema, nativeLoadImageViewItemsSchema, nativeLoadImageViewRequestSchema, nativeMatchStateSchema, nativeMetadataRecoverySchema, nativeMetadataRecoverySummarySchema, nativeObservationOperationSchema, nativeObservationSourceSchemas, nativeObservationSummaryViewResultSchemas, nativeObservationViewRequestSchema, nativeParameterListSchema, nativeProcedureReferencesSummaryViewResultSchema, nativeProcedureReferencesViewRequestSchema, nativeSourceContextReferenceSchema, nativeSourceContextSchema, nativeValueTraceInputSchema, nativeValueTraceSchema, nativeValueTraceTruncationReasonSchema, nativeViewParentContext, nativeViewSourceContext, normalizeNativeLoadImageObservation, overviewInventoryCoverageSchema, parseContainingProcedureResolution, parseFunctionDossier, parseRelatedAddresses, procedurePseudocodeSelectionSchema, procedurePseudocodeSummaryViewResultSchema, procedureReferenceSummarySchema, procedureReferenceViewItems, procedureReferenceViewRequests, procedureReferencesSchema, projectArtifactExtractionView, projectArtifactInventoryView, projectBatchDecompileView, projectCarPlayEntitlements, projectCarPlayInfoPlist, projectInterfaceBuilderView, projectMachoView, projectManagedArtifactView, projectNativeByteReadView, projectNativeFeatureTraceView, projectNativeInventoryView, projectNativeLoadImageView, projectNativeProcedureReferencesView, referenceEdgeSchema, referenceKindSchema, requireInterfaceBuilderArchive, resolveContainingProcedureFact, searchProceduresFact, searchStringsFact, selectedArtifactFamilyBudgets, swiftLargeStringLiteralOmissionSchema, swiftLargeStringLiteralSchema, swiftSmallStringLiteralOmissionSchema, swiftSmallStringLiteralSchema, traceNativeInvestigationGraph, unavailableNativeApiBoundarySchema, unresolvedCallSchema, withOverviewInventoryCoverage };