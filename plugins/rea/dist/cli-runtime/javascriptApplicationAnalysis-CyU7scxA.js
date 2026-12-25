import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { z } from "zod";
import { canBorrowParsedJsonSnapshot, digestSchema, immutableJsonSnapshotMember, init_digests, init_immutableJson, init_javascriptAnalysisResourceControls, init_localPath, isImmutableJsonSnapshot, javaScriptAnalysisResourceControlsSchema, localPathStringSchema, prefixedDigestSchema } from "./cliOutput-BEhRRYpR.js";
import { init_javascriptRouteInventory, javaScriptRouteInventorySchema } from "./javascriptRouteInventory-C0KgSjd1.js";
import { init_javascriptSourceSelection, javaScriptSourcePathsSchema, javaScriptSourceSelectionSchema } from "./javascriptSourceSelection-D1zuogXr.js";
import { init_javascriptApplicationGraph, isValidatedImmutableJavaScriptApplicationGraph, javascriptApplicationGraphSchema } from "./javascriptApplicationGraph-BcYIO4Um.js";
import { init_javascriptSemanticGraph, isValidatedImmutableJavaScriptSemanticGraph, javaScriptSemanticGraphSchema } from "./javascriptSemanticGraph-CwTzGnQi.js";
import { init_artifactGraph, integrityContradictionSchema } from "./artifactGraph-DsGOn7X3.js";
import { artifactIntegrityPolicySchema, init_artifactIntegrityPolicy } from "./artifactIntegrityPolicy-8IGMuCOG.js";

// dist/domain/javascript/javascriptApplicationAnalysis.js
function* checkApplicationBindingsSteps(result, context) {
	if (result.semantic_graph.application_graph_id !== result.graph.graph_id) context.addIssue({
		code: "custom",
		path: ["semantic_graph", "application_graph_id"],
		message: "Semantic graph must commit the containing application graph"
	});
	if (result.semantic_graph.root_artifact_sha256 !== result.root_artifact_sha256) context.addIssue({
		code: "custom",
		path: ["semantic_graph", "root_artifact_sha256"],
		message: "Semantic graph must commit the containing root artifact"
	});
	const applicationNodeIds = new Set();
	let examined = 0;
	try {
		for (const node of result.graph.nodes) {
			applicationNodeIds.add(node.node_id);
			if (node.kind === "artifact" && (node.identity.strategy !== "content-digest" || node.identity.sha256 !== result.root_artifact_sha256)) {
				for (const observation of node.observations) {
					if (observation.evidence.extractor.operation === "inventory-root") {
						context.addIssue({
							code: "custom",
							path: ["root_artifact_sha256"],
							message: "Application artifact root must match the declared root SHA-256"
						});
						break;
					}
					if (++examined === 4096) {
						examined = 0;
						yield;
					}
				}
			}
			if (++examined === 4096) {
				examined = 0;
				yield;
			}
		}
		for (const [nodeIndex, node] of result.semantic_graph.nodes.entries()) {
			if (++examined === 4096) {
				examined = 0;
				yield;
			}
			for (const [identifierIndex, identifier] of node.application_node_ids.entries()) {
				if (!applicationNodeIds.has(identifier)) context.addIssue({
					code: "custom",
					path: [
						"semantic_graph",
						"nodes",
						nodeIndex,
						"application_node_ids",
						identifierIndex
					],
					message: "Semantic node references an absent application node"
				});
				if (++examined === 4096) {
					examined = 0;
					yield;
				}
			}
		}
	} finally {
		applicationNodeIds.clear();
	}
}
/** Reuse exact owned graphs while validating metadata and cross-graph bindings. */
function* parseOwnedJavaScriptApplicationAnalysisSteps(input) {
	if (isValidatedImmutableResult(input)) return input;
	const prepared = ownedAnalysisResultShape.safeParse(input);
	if (prepared.success) {
		const issues = [];
		yield* checkApplicationBindingsSteps(prepared.data, { addIssue: (issue) => {
			issues.push(issue);
		} });
		if (issues.length > 0) throw new z.ZodError(issues);
		ownedFastPathResults.add(prepared.data);
		return prepared.data;
	}
	const result = javascriptApplicationAnalysisResultSchema.parse(input);
	if (canBorrowParsedJsonSnapshot(input, result)) {
		validatedImmutableResults.add(input);
		return input;
	}
	return result;
}
/**
* Admit this parser's own fast-path result once its owner has sealed it, so a
* later parse of that exact snapshot returns it without comparing whole graphs.
* The sealed result passes the fast path's checks again before admission.
*/
function* admitSealedOwnedJavaScriptApplicationResultSteps(result) {
	if (!ownedFastPathResults.has(result) || !isImmutableJsonSnapshot(result)) return false;
	const prepared = ownedAnalysisResultShape.safeParse(result);
	if (!prepared.success || !matchesSealedOwnedResult(result, prepared.data)) return false;
	let bound = true;
	yield* checkApplicationBindingsSteps(prepared.data, { addIssue: () => {
		bound = false;
	} });
	if (!bound) return false;
	validatedImmutableResults.add(result);
	return true;
}
var countSchema, analyzeJavaScriptApplicationInputSchema, electronBoundarySummarySchema, reconstructionStatisticsSchema, applicationAnalysisResultShape, javascriptApplicationAnalysisResultSchema, ownedAnalysisResultShape, validatedImmutableResults, isValidatedImmutableResult, ownedFastPathResults, OWNED_GRAPH_FIELDS, matchesSealedOwnedResult;
function init_javascriptApplicationAnalysis() {
	return (init_javascriptApplicationAnalysis = __esmMin((() => {
		init_javascriptRouteInventory();
		init_immutableJson();
		init_javascriptApplicationGraph();
		init_javascriptSemanticGraph();
		init_digests();
		init_artifactGraph();
		init_artifactIntegrityPolicy();
		init_localPath();
		init_javascriptAnalysisResourceControls();
		init_javascriptSourceSelection();
		countSchema = z.int().min(0);
		analyzeJavaScriptApplicationInputSchema = z.strictObject({
			input_path: localPathStringSchema,
			format: z.enum([
				"auto",
				"asar",
				"directory"
			]).default("auto"),
			integrity_policy: artifactIntegrityPolicySchema,
			source_paths: javaScriptSourcePathsSchema.optional(),
			...javaScriptAnalysisResourceControlsSchema.shape
		});
		electronBoundarySummarySchema = z.strictObject({
			browser_windows: countSchema,
			explicit_web_preferences: countSchema,
			preload_entrypoints: countSchema,
			context_bridge_apis: countSchema,
			exposed_api_members: countSchema,
			ipc: z.strictObject({
				operations: countSchema,
				literal_channels: countSchema,
				dynamic_channel_operations: countSchema,
				renderer_transmissions: countSchema,
				renderer_listeners: countSchema,
				main_handlers: countSchema,
				paired_renderer_transmissions: countSchema,
				ambiguous_renderer_transmissions: countSchema,
				unpaired_literal_renderer_transmissions: countSchema
			}),
			sender_validation_observations: countSchema,
			utility_processes: countSchema,
			resolved_utility_entrypoints: countSchema,
			native_addon_bindings: countSchema,
			resolved_native_addon_bindings: countSchema,
			protocol_registrations: countSchema,
			/** `node:vm` compilations whose logic may live in an opaque bytecode cache. */
			v8_cached_data_compilations: countSchema.exactOptional(),
			/**
			* Whether the Electron boundary surface was actually recovered. `empty` means
			* an analyzed source names Electron but no boundary fact was recovered, so the
			* zeroes above are missing coverage and not evidence of absence. `partial`
			* means some boundary facts were recovered while other Electron-loading
			* sources were not fully examined or reported, for example after the result
			* budget ran out; counts from those sources are unknown, not zero.
			*
			* Absent when no retained fact names an Electron module. Absence is unknown
			* rather than proof that the application has no Electron surface: unread
			* sources, failed analysis, and dynamic module names can hide one.
			*/
			electron_semantics: z.enum([
				"recovered",
				"partial",
				"empty"
			]).exactOptional()
		});
		reconstructionStatisticsSchema = z.strictObject({
			relevant_files: countSchema,
			nested_asar_containers: countSchema,
			text_bytes_read: countSchema,
			invalid_utf8_files: countSchema,
			parsed_javascript_files: countSchema,
			skipped_javascript_files: countSchema,
			visited_ast_nodes: countSchema,
			findings: countSchema,
			modules: countSchema,
			parse_failures: countSchema
		});
		applicationAnalysisResultShape = z.strictObject({
			input_path: z.string().min(1),
			format: z.enum(["asar", "directory"]),
			root_artifact_sha256: digestSchema,
			inventory_manifest_id: prefixedDigestSchema("agm"),
			inventory_graph_sha256: digestSchema,
			integrity_contradictions: z.array(integrityContradictionSchema),
			source_selection: javaScriptSourceSelectionSchema.exactOptional(),
			graph: javascriptApplicationGraphSchema,
			summary: electronBoundarySummarySchema,
			statistics: reconstructionStatisticsSchema,
			limitations: z.array(z.string().min(1)),
			semantic_graph: javaScriptSemanticGraphSchema,
			route_inventory: javaScriptRouteInventorySchema.exactOptional()
		});
		javascriptApplicationAnalysisResultSchema = applicationAnalysisResultShape.superRefine((result, context) => {
			const steps = checkApplicationBindingsSteps(result, context);
			while (!steps.next().done) {}
		});
		ownedAnalysisResultShape = applicationAnalysisResultShape.extend({
			graph: z.custom(isValidatedImmutableJavaScriptApplicationGraph),
			semantic_graph: z.custom(isValidatedImmutableJavaScriptSemanticGraph)
		});
		validatedImmutableResults = new WeakSet();
		isValidatedImmutableResult = (input) => typeof input === "object" && input !== null && validatedImmutableResults.has(input);
		ownedFastPathResults = new WeakSet();
		OWNED_GRAPH_FIELDS = new Set(["graph", "semantic_graph"]);
		matchesSealedOwnedResult = (sealed, parsed) => {
			if (Object.getPrototypeOf(sealed) !== Object.getPrototypeOf(parsed)) return false;
			const keys = Reflect.ownKeys(sealed);
			if (keys.length !== Reflect.ownKeys(parsed).length) return false;
			for (const key of keys) {
				if (typeof key !== "string") return false;
				const a = Object.getOwnPropertyDescriptor(sealed, key);
				const b = Object.getOwnPropertyDescriptor(parsed, key);
				if (a === undefined || b === undefined || !Object.hasOwn(a, "value") || !Object.hasOwn(b, "value") || a.enumerable !== b.enumerable) return false;
				if (OWNED_GRAPH_FIELDS.has(key) ? a.value !== b.value : !canBorrowParsedJsonSnapshot(immutableJsonSnapshotMember(sealed, key), b.value)) return false;
			}
			return true;
		};
	})))();
}

export { admitSealedOwnedJavaScriptApplicationResultSteps, analyzeJavaScriptApplicationInputSchema, init_javascriptApplicationAnalysis, javascriptApplicationAnalysisResultSchema, parseOwnedJavaScriptApplicationAnalysisSteps };