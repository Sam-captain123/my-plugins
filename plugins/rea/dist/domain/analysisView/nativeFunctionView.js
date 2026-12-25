import { viewParentIdentity } from "./viewParentIdentity.js";
import { invalidAnalysisViewSubject, invalidAnalysisView, } from "./analysisViewErrors.js";
import { byteBoundedTextItemView } from "./analysisViewText.js";
import { completeSummaryView } from "./analysisViewBase.js";
import { uniqueSorted } from "../canonicalOrdering.js";
import { jsonValueSchema } from "../jsonValue.js";
import { ok } from "../result.js";
import { createRowByteBudget, WIDEST_VIEW_PAGE_COVERAGE, } from "./analysisViewPageBudget.js";
import { ownedView, } from "./analysisViewShape.js";
import { completeWithinViewCoverage, pageViewCoverage, } from "./analysisViewCoverage.js";
const parentFields = (parent, dossier, artifact) => {
    const flow = dossier.native_value_flow;
    const api = dossier.native_api;
    const unknowns = [];
    if (flow === null)
        unknowns.push("native_value_flow was not recorded");
    else if (!flow.available)
        unknowns.push("native_value_flow unavailable: " + flow.reason);
    else if (flow.truncated)
        unknowns.push("native_value_flow is truncated; omitted observations remain unknown");
    if (api === null)
        unknowns.push("native_api was not recorded");
    else if (!api.available)
        unknowns.push("native_api unavailable: " + api.reason, ...api.residual_unknowns);
    return {
        ...viewParentIdentity(parent, "analyze_function"),
        procedure_address: dossier.procedure.address,
        artifact,
        limitations: uniqueSorted([
            ...parent.limitations,
            ...dossier.limitations,
            ...(flow?.limitations ?? []),
            ...(api?.available ? api.limitations : []),
        ]),
        unknowns: uniqueSorted(unknowns),
    };
};
const nativeRows = (dossier, facet) => {
    const sourceFlow = dossier.native_value_flow;
    const flow = sourceFlow?.available ? sourceFlow : undefined;
    if (facet === "value_flow_operations")
        return flow?.operations;
    if (facet === "value_flow_def_use")
        return flow?.def_use;
    if (facet === "value_flow_effects")
        return flow?.effects;
    if (facet === "value_flow_parameters")
        return flow?.parameters;
    if (facet === "value_flow_parameter_uses")
        return flow?.parameter_uses;
    return dossier[facet];
};
const facetAvailabilityKeys = {
    incoming_references: "references",
    outgoing_references: "references",
    referenced_strings: "strings_names",
    referenced_names: "strings_names",
    basic_blocks: "cfg",
};
const facetAvailability = (dossier, facet) => dossier.facet_availability?.[facetAvailabilityKeys[facet] ?? facet];
const unavailableFacetUnknowns = (dossier) => {
    const availability = dossier.facet_availability;
    if (availability === undefined)
        return [];
    return Object.entries(availability).flatMap(([facet, status]) => status.available ? [] : [`${facet} unavailable: ${status.reason}`]);
};
const optionalFacets = [
    "unresolved_calls",
    "swift_string_literals",
    "swift_string_literal_omissions",
];
const unrecordedFacetUnknowns = (dossier) => optionalFacets.flatMap((facet) => dossier[facet] === undefined ? [`${facet} not recorded`] : []);
const summarizeDossier = (dossier) => {
    const sourceFlow = dossier.native_value_flow;
    const flow = sourceFlow?.available ? sourceFlow : undefined;
    const count = (facet) => facetAvailability(dossier, facet)?.available === false
        ? null
        : (nativeRows(dossier, facet)?.length ?? null);
    return {
        procedure: {
            name: dossier.procedure.name,
            address: dossier.procedure.address,
        },
        pseudocode: {
            available: dossier.facet_availability?.pseudocode?.available ??
                dossier.pseudocode.length > 0,
            code_units: dossier.pseudocode.length,
        },
        value_flow: {
            available: flow !== undefined,
            truncated: flow === undefined ? null : flow.truncated,
        },
        facet_availability: dossier.facet_availability ?? null,
        counts: {
            assembly: count("assembly"),
            basic_blocks: count("basic_blocks"),
            comments: count("comments"),
            callers: count("callers"),
            callees: count("callees"),
            incoming_references: count("incoming_references"),
            outgoing_references: count("outgoing_references"),
            unresolved_calls: dossier.unresolved_calls?.length ?? null,
            referenced_strings: count("referenced_strings"),
            referenced_names: count("referenced_names"),
            swift_string_literals: dossier.swift_string_literals?.length ?? null,
            swift_string_literal_omissions: dossier.swift_string_literal_omissions?.length ?? null,
            prototype_conflicts: dossier.native_api?.available
                ? (dossier.native_api.prototype_conflicts?.length ?? null)
                : null,
            value_flow_operations: flow?.operations.length ?? null,
            value_flow_def_use: flow?.def_use.length ?? null,
            value_flow_effects: flow?.effects.length ?? null,
            value_flow_parameters: flow?.parameters.length ?? null,
            value_flow_parameter_uses: flow?.parameter_uses.length ?? null,
        },
        limitation_count: dossier.limitations.length,
    };
};
const valueFlowStatus = (flow) => {
    if (flow === null)
        return { available: false, reason: "not recorded" };
    if (!flow.available)
        return { available: false, reason: flow.reason };
    return {
        available: true,
        provenance: flow.provenance,
        truncated: flow.truncated,
        omitted_operations_lower_bound: flow.omitted_operations_lower_bound,
        known_omitted_inputs: flow.known_omitted_inputs,
        known_omitted_edges: flow.known_omitted_edges,
        operations: flow.operations.length,
        def_use: flow.def_use.length,
        effects: flow.effects.length,
        parameters: flow.parameters.length,
        parameter_uses: flow.parameter_uses.length,
    };
};
const nativeRowPage = (view, rows, common) => {
    const envelope = {
        kind: "native",
        view,
        item: [],
        coverage: WIDEST_VIEW_PAGE_COVERAGE,
        ...common,
    };
    const budget = createRowByteBudget(envelope, "retain");
    const items = [];
    const start = Math.min(view.offset, rows.length);
    const end = Math.min(rows.length, start + view.limit);
    for (let index = start; index < end && budget.canAdmitMore(); index += 1) {
        const item = jsonValueSchema.parse(rows[index]);
        if (budget.admit(item))
            items.push(item);
    }
    return ok({
        kind: "native",
        view,
        item: items,
        coverage: pageViewCoverage(view.offset, items.length, rows.length),
        ...common,
    });
};
export const projectNativeFunctionView = (parent, dossier, admitted) => {
    const view = ownedView(admitted, "summary", "native");
    if (view === undefined)
        return invalidAnalysisView("analyze_function Evidence requires a native or summary view.");
    const artifact = parent.artifact;
    if (!artifact)
        return invalidAnalysisViewSubject("Native function Evidence requires an artifact-bound subject.");
    const common = parentFields(parent, dossier, artifact);
    if (view.kind === "summary") {
        const summary = summarizeDossier(dossier);
        const unknowns = uniqueSorted([
            ...common.unknowns,
            ...unavailableFacetUnknowns(dossier),
            ...unrecordedFacetUnknowns(dossier),
        ]);
        return completeSummaryView({ ...common, unknowns }, view, summary);
    }
    const availability = facetAvailability(dossier, view.facet);
    if (availability?.available === false)
        common.unknowns = uniqueSorted([...common.unknowns, availability.reason]);
    const facetPage = (item, coverage = completeWithinViewCoverage(1)) => ok({
        kind: "native",
        view,
        item: jsonValueSchema.parse(item),
        coverage,
        ...common,
    });
    if (availability?.available === false)
        return facetPage(availability);
    const flow = dossier.native_value_flow;
    if (view.facet === "procedure" ||
        view.facet === "native_api" ||
        view.facet === "value_flow_summary") {
        if (view.offset !== 0)
            return invalidAnalysisView("Singleton native facets require offset 0.");
        if (view.facet === "procedure")
            return facetPage(dossier.procedure);
        if (view.facet === "native_api")
            return facetPage(dossier.native_api ?? { available: false, reason: "not recorded" });
        return facetPage(valueFlowStatus(flow));
    }
    if (view.facet === "pseudocode")
        return byteBoundedTextItemView(dossier.pseudocode, {
            kind: "native",
            view,
            ...common,
        });
    const rows = nativeRows(dossier, view.facet);
    if (rows === undefined)
        return facetPage({
            available: false,
            reason: view.facet.startsWith("value_flow_") && flow?.available === false
                ? flow.reason
                : "not recorded",
        });
    return nativeRowPage(view, rows, common);
};
