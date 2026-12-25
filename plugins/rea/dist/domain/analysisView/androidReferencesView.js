import { cachedImmutableJsonIndex } from "../immutableJson.js";
import { completeSummaryView, subjectContext } from "./analysisViewBase.js";
import { z } from "zod";
import { androidResultSchemas } from "../android/androidAnalysis.js";
import { androidReferencesViewSchema } from "../android/androidReferencesQuery.js";
import { boundedList } from "../boundedList.js";
import { ok } from "../result.js";
import { byteBoundedItemsPageOwner, selectByteBoundedViewRows, } from "./byteBoundedViewRows.js";
import { filterSet, pickFields } from "./selectViewRows.js";
import { createReportProjector } from "./analysisViewParent.js";
import { byteBoundedItemsPage } from "./analysisViewCoverage.js";
export const TRACE_ANDROID_REFERENCES_OPERATION = "trace_android_references";
const traceSchema = androidResultSchemas.trace_android_references;
const SUMMARY_PACKAGES = 32;
const count = z.int().nonnegative();
export const androidReferencesSummarySchema = traceSchema
    .omit({ references: true })
    .extend({
    counts: z.strictObject({
        references: count,
        by_kind: z.record(z.string(), count),
        top_classes: count,
        packages: count,
    }),
    packages: z
        .strictObject({
        items: z.array(z.strictObject({ package: z.string(), references: count })),
        omitted: count,
    })
        .describe(`Packages of the using nodes' top_class, most referenced first, at most ${String(SUMMARY_PACKAGES)}; omitted counts the rest`),
});
export const androidReferenceRowSchema = traceSchema.shape.references.element
    .partial()
    .extend({ index: count });
export const androidReferenceTopClassRowSchema = z.strictObject({
    top_class: z.string(),
    package: z.string(),
    references: count,
});
export const androidReferencesTargetSchema = traceSchema.pick({
    target_definition: true,
    reference_scope: true,
    class_name: true,
    method_name: true,
    overload_index: true,
    reported_signature: true,
    dex_descriptor: true,
    total: true,
    direct_invokes_coverage: true,
    coverage: true,
    reference_unit: true,
});
const packageOf = (name) => {
    const dot = name.lastIndexOf(".");
    return dot === -1 ? "" : name.slice(0, dot);
};
const summarize = (trace) => {
    const { references, ...facts } = trace;
    const byKind = {};
    const topClasses = new Set();
    const packages = new Map();
    for (const row of references) {
        byKind[row.kind] = (byKind[row.kind] ?? 0) + 1;
        topClasses.add(row.top_class);
        const name = packageOf(row.top_class);
        packages.set(name, (packages.get(name) ?? 0) + 1);
    }
    const listed = boundedList([...packages]
        .sort(([a, x], [b, y]) => y - x || (a < b ? -1 : a > b ? 1 : 0))
        .map(([name, references]) => ({ package: name, references })), SUMMARY_PACKAGES);
    return {
        ...facts,
        counts: {
            references: references.length,
            by_kind: byKind,
            top_classes: topClasses.size,
            packages: packages.size,
        },
        packages: { items: [...listed.items], omitted: listed.omitted },
    };
};
const buildTopClassGroups = (trace) => {
    const groups = new Map();
    for (const row of trace.references) {
        const kinds = groups.get(row.top_class) ?? new Map();
        kinds.set(row.kind, (kinds.get(row.kind) ?? 0) + 1);
        groups.set(row.top_class, kinds);
    }
    return [...groups]
        .sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0))
        .map(([top_class, kinds]) => {
        let references = 0;
        for (const n of kinds.values())
            references += n;
        return { top_class, package: packageOf(top_class), kinds, references };
    });
};
const cachedTopClassGroups = cachedImmutableJsonIndex(buildTopClassGroups);
const filtersOf = (view) => ({
    kinds: filterSet(view.kinds),
    packages: filterSet(view.packages),
    tops: filterSet(view.top_classes),
});
const matcher = (view) => {
    const { kinds, packages, tops } = filtersOf(view);
    if (kinds === undefined && packages === undefined && tops === undefined)
        return undefined;
    return (row) => (kinds === undefined || kinds.has(row.kind)) &&
        (packages === undefined || packages.has(packageOf(row.top_class))) &&
        (tops === undefined || tops.has(row.top_class));
};
const groupCount = (group, kinds) => {
    if (kinds === undefined)
        return group.references;
    let count = 0;
    for (const [kind, n] of group.kinds)
        if (kinds.has(kind))
            count += n;
    return count;
};
const topClassesPage = (trace, view, owner) => {
    const { kinds, packages, tops } = filtersOf(view);
    const filtered = kinds !== undefined || packages !== undefined || tops !== undefined;
    return selectByteBoundedViewRows(cachedTopClassGroups(trace) ?? buildTopClassGroups(trace), view, {
        matches: filtered
            ? (group) => (packages === undefined || packages.has(group.package)) &&
                (tops === undefined || tops.has(group.top_class)) &&
                groupCount(group, kinds) > 0
            : undefined,
        project: (group) => ({
            top_class: group.top_class,
            package: group.package,
            references: groupCount(group, kinds),
        }),
    }, owner);
};
const referencesPage = (references, view, owner) => {
    const fields = filterSet(view.fields);
    return selectByteBoundedViewRows(references, view, {
        matches: matcher(view),
        project: (row, index) => ({
            index,
            ...(fields === undefined ? row : pickFields(row, fields)),
        }),
    }, owner);
};
export const projectAndroidReferencesView = createReportProjector(traceSchema, ["summary", "android-references"], "Select an android-references or summary view.", (parent, admitted, trace) => {
    const artifactContext = subjectContext(parent, TRACE_ANDROID_REFERENCES_OPERATION, "Android reference views require the recorded APK subject identity.");
    if (!artifactContext.ok)
        return artifactContext;
    const shared = {
        ...artifactContext.value,
        unknowns: [
            "Static using nodes do not establish runtime calls, reflection or dynamic dispatch.",
        ],
    };
    if (admitted.kind === "summary")
        return completeSummaryView(shared, admitted, summarize(trace));
    const view = admitted;
    const { references, engine: _engine, ...target } = trace;
    const context = {
        ...shared,
        kind: "android-references",
        view,
        target,
    };
    const owner = byteBoundedItemsPageOwner(parent.evidenceId, view.facet, {
        ...context,
        facet: view.facet,
    });
    const finish = (header, page) => {
        if (!page.ok)
            return page;
        return ok(byteBoundedItemsPage({ ...context, ...header }, page.value));
    };
    return view.facet === "top-classes"
        ? finish({ facet: view.facet, view }, topClassesPage(trace, view, owner))
        : finish({ facet: view.facet, view }, referencesPage(references, view, owner));
}, "kind");
