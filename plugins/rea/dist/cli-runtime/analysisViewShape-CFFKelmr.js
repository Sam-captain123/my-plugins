import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { z } from "zod";
import { init_digests, prefixedDigestSchema } from "./cliOutput-BEhRRYpR.js";

// dist/domain/analysisView/analysisViewShape.js
function assertOwnedView(view, ...kinds) {
	if (!kinds.includes(view.kind)) {
		throw new Error(`Analysis view kind ${JSON.stringify(view.kind)} is not owned by this projector.`);
	}
}
var completeDelivery, summaryDelivery, indexedValueRowSchema, summaryViewSchema, facetViewSchema, indexSelectorSchema, nameSelectorSchema, pathSelectorSchema, nodeIdSelectorSchema, moduleItemViewSchema, sectionOrSymbolItemViewSchema, itemViewSchema, pageViewSchema, nativeViewSchema, ownedView;
function init_analysisViewShape() {
	return (init_analysisViewShape = __esmMin((() => {
		init_digests();
		completeDelivery = () => ({
			detail: z.literal("complete").optional().default("complete"),
			view: z.never().exactOptional()
		});
		summaryDelivery = (view) => ({
			detail: z.literal("summary"),
			view: view.exactOptional()
		});
		indexedValueRowSchema = (value) => z.strictObject({
			source_index: z.int().nonnegative(),
			value
		});
		summaryViewSchema = z.strictObject({ kind: z.literal("summary") });
		facetViewSchema = z.strictObject({
			kind: z.literal("facet"),
			facet: z.enum(["mitigations", "linkage"])
		});
		indexSelectorSchema = z.strictObject({ index: z.int().nonnegative() });
		nameSelectorSchema = z.strictObject({ name: z.string().describe("Exact UTF-8 section or symbol name, matched against retained source bytes. Use index for non-UTF-8 names or unresolved name bytes.") });
		pathSelectorSchema = z.strictObject({ path: z.string().describe("Exact observed module path or original source-map reference from a module page; an empty reference is valid.") });
		nodeIdSelectorSchema = z.strictObject({ node_id: prefixedDigestSchema("jag_node") });
		moduleItemViewSchema = z.strictObject({
			kind: z.literal("item"),
			collection: z.literal("modules"),
			selector: z.union([pathSelectorSchema, nodeIdSelectorSchema])
		});
		sectionOrSymbolItemViewSchema = z.strictObject({
			kind: z.literal("item"),
			collection: z.enum(["sections", "symbols"]),
			selector: z.union([indexSelectorSchema, nameSelectorSchema])
		});
		itemViewSchema = z.discriminatedUnion("collection", [moduleItemViewSchema, sectionOrSymbolItemViewSchema]);
		pageViewSchema = z.strictObject({
			kind: z.literal("page"),
			collection: z.enum([
				"sections",
				"symbols",
				"modules"
			]),
			offset: z.int().nonnegative(),
			limit: z.int().positive()
		});
		nativeViewSchema = z.strictObject({
			kind: z.literal("native"),
			facet: z.enum([
				"procedure",
				"pseudocode",
				"assembly",
				"basic_blocks",
				"comments",
				"callers",
				"callees",
				"incoming_references",
				"outgoing_references",
				"unresolved_calls",
				"referenced_strings",
				"referenced_names",
				"swift_string_literals",
				"swift_string_literal_omissions",
				"native_api",
				"value_flow_summary",
				"value_flow_operations",
				"value_flow_def_use",
				"value_flow_effects",
				"value_flow_parameters",
				"value_flow_parameter_uses"
			]),
			offset: z.int().nonnegative().default(0),
			limit: z.int().positive().default(64)
		});
		ownedView = (view, ...kinds) => kinds.includes(view.kind) ? view : undefined;
	})))();
}

export { assertOwnedView, completeDelivery, facetViewSchema, indexedValueRowSchema, init_analysisViewShape, itemViewSchema, nativeViewSchema, ownedView, pageViewSchema, summaryDelivery, summaryViewSchema };