import { selectViewPageWithSingleRowFallback } from "./byteBoundedViewRows.js";
import { appendToMapList } from "../appendToMapList.js";
import { completeSummaryView } from "./analysisViewBase.js";
import { analysisViewInputError, invalidAnalysisView, } from "./analysisViewErrors.js";
import { immutableJsonSnapshotMember, cachedImmutableJsonIndex, } from "../immutableJson.js";
import { err, ok } from "../result.js";
import { assertOwnedView } from "./analysisViewShape.js";
import { artifactReportContext, boundedViewMessages, completeWithinViewCoverage as completeCoverage, } from "./analysisViewCoverage.js";
const layoutUnknowns = (layout) => {
    const unknowns = [
        "runtime_load_base is unknown",
        "entry_point.execution_status is unknown",
        "relocation_inventory_completeness is unknown",
        "linkage.convenience_maps_completeness is unknown",
        "linkage.runtime_library_paths are unknown",
    ];
    if (layout.mitigations.nx_indicator === null)
        unknowns.push("mitigations.nx_indicator is unknown");
    if (layout.mitigations.relro === null)
        unknowns.push("mitigations.relro is unknown");
    return unknowns;
};
const layoutNameIndex = cachedImmutableJsonIndex((rows) => {
    const built = new Map();
    for (let i = 0; i < rows.length; i += 1) {
        const row = rows[i];
        if (row.name.unknown_reason !== null || row.name.bytes_base64 === null)
            continue;
        appendToMapList(built, row.name.bytes_base64, i);
    }
    return built;
});
const namedRowIndices = (rows, name) => {
    const bytes = Buffer.from(name, "utf8");
    if (bytes.toString("utf8") !== name)
        return [];
    const encoded = bytes.toString("base64");
    const indexed = layoutNameIndex(rows);
    if (indexed !== undefined)
        return indexed.get(encoded) ?? [];
    const matches = [];
    for (let index = 0; index < rows.length; index += 1) {
        const row = rows[index];
        if (row.name.unknown_reason === null && row.name.bytes_base64 === encoded)
            matches.push(index);
    }
    return matches;
};
const selectNamed = (collection, rows, name) => {
    const matches = namedRowIndices(rows, name);
    if (matches.length === 1)
        return ok(rows[matches[0]]);
    if (matches.length === 0)
        return invalidAnalysisView(`No ${collection} named ${JSON.stringify(name)}. Collection has ${String(rows.length)} entries; page it to inspect exact indexes and names.`, "selector", "name");
    return err(analysisViewInputError([
        {
            path: ["view", "selector", "name"],
            reason: "invalid_value",
            message: `Multiple ${collection} named ${JSON.stringify(name)}; select one by index.`,
            expected: matches.map((index) => ({ index })),
        },
    ]));
};
const selectIndexed = (collection, rows, index) => {
    const row = rows[index];
    if (row !== undefined)
        return ok(row);
    if (rows.length === 0)
        return invalidAnalysisView(`No retained ${collection} entries can be selected by index.`, "selector", "index");
    return err(analysisViewInputError([
        {
            path: ["view", "selector", "index"],
            reason: "out_of_range",
            message: `${collection} index ${String(index)} is outside 0..${String(rows.length - 1)} (${String(rows.length)} entries).`,
            minimum: 0,
            maximum: rows.length - 1,
        },
    ]));
};
const parentFields = (parent, layout) => ({
    ...artifactReportContext(parent, "inspect_binary_layout", layout),
    unknowns: boundedViewMessages(layoutUnknowns(layout), parent.evidenceId, "unknowns"),
});
const layoutSummary = (layout) => ({
    bytes: layout.artifact.bytes,
    format: layout.format,
    architecture: layout.architecture,
    image_type: layout.image_type,
    entry: layout.entry_point,
    counts: {
        sections: layout.sections.length,
        segments: layout.segments.length,
        symbols: layout.symbols.length,
        relocations: layout.relocations.length,
    },
    limitation_count: layout.limitations.length,
});
const OTHER_VIEW_REQUIREMENTS = new Map([
    ["native", "Native views require analyze_function Evidence."],
    ["inventory", "Inventory views require artifact Evidence."],
    ["wasm", "WASM views require inspect_wasm_artifact Evidence."],
    ["evm", "EVM views require inspect_evm_interface Evidence."],
]);
export const projectBinaryLayoutView = (parent, layout, view) => {
    const shared = parentFields(parent, layout);
    const requirement = OTHER_VIEW_REQUIREMENTS.get(view.kind);
    if (requirement !== undefined)
        return invalidAnalysisView(requirement);
    if (view.kind === "summary") {
        assertOwnedView(view, "summary");
        const examined = layout.sections.length +
            layout.segments.length +
            layout.symbols.length +
            layout.relocations.length;
        return completeSummaryView(shared, view, layoutSummary(layout), examined);
    }
    if (view.kind === "facet") {
        assertOwnedView(view, "facet");
        return ok({
            kind: "facet",
            view,
            facet: view.facet === "mitigations" ? layout.mitigations : layout.linkage,
            coverage: completeCoverage(1),
            ...shared,
        });
    }
    if (view.kind !== "item" && view.kind !== "page")
        return invalidAnalysisView("Layout views require summary, facet, item or page selections.");
    assertOwnedView(view, "item", "page");
    if (view.collection === "modules")
        return invalidAnalysisView("modules collection applies to analyze_javascript_application Evidence.");
    if (view.kind === "item" && "name" in view.selector)
        immutableJsonSnapshotMember(layout, view.collection);
    const rows = layout[view.collection];
    if (view.kind === "item") {
        const selected = selectLayoutItem(view.collection, rows, view.selector);
        if (!selected.ok)
            return selected;
        return ok({
            kind: "item",
            view,
            item: selected.value,
            coverage: completeCoverage(1),
            ...shared,
        });
    }
    const base = { kind: "page", view, ...shared };
    const page = selectViewPageWithSingleRowFallback(rows, view, { matches: undefined, project: (row) => row }, base, `binary layout ${view.collection}`);
    return ok({ ...base, ...page });
};
const selectLayoutItem = (collection, rows, selector) => {
    if ("index" in selector)
        return selectIndexed(collection, rows, selector.index);
    if ("name" in selector)
        return selectNamed(collection, rows, selector.name);
    return invalidAnalysisView("Section and symbol items are selected by index or exact name.");
};
