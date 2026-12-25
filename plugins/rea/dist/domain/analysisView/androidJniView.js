import { z } from "zod";
import { androidResultSchemas } from "../android/androidAnalysis.js";
import { androidJniBindingSchema, androidJniCandidateSchema, androidJniDeclarationSchema, androidJniLibrarySchema, } from "../android/androidJniBindings.js";
import { androidJniViewItemsSchema, androidJniViewRequestSchema, } from "../android/androidJniQuery.js";
import { boundedList } from "../boundedList.js";
import { jsonValueByteLength } from "../jsonValueByteLength.js";
import { ok } from "../result.js";
import { assertOwnedView, } from "./analysisViewShape.js";
import { ANALYSIS_VIEW_PAGE_BYTES as PAGE_BYTES, analysisViewPageTooLarge, invalidAnalysisView, } from "./analysisViewErrors.js";
import { createAnalysisViewResultReader } from "./analysisViewParent.js";
import { viewParentIdentity } from "./viewParentIdentity.js";
import { boundedViewLimitations, boundedViewMessages, pageViewCoverage, analysisViewCoverageSchema, } from "./analysisViewCoverage.js";
import { filterSet, matchingViewFields, pickSourceOrderedFields, } from "./selectViewRows.js";
import { itemsPageOwner, selectByteBoundedViewRows, } from "./byteBoundedViewRows.js";
const reportSchema = androidResultSchemas.inspect_android_jni_bindings;
const readReport = createAnalysisViewResultReader(reportSchema);
export const androidJniSummarySchema = reportSchema
    .pick({
    engine: true,
    apk: true,
    selection: true,
    native_inventory: true,
    library_inventory: true,
})
    .extend({
    counts: z.strictObject({
        declarations: z.int().nonnegative(),
        selected_declarations: z.int().nonnegative(),
        libraries: z.int().nonnegative(),
        candidates: z.int().nonnegative(),
        bindings: z.int().nonnegative(),
        matched: z.int().nonnegative(),
        unmatched: z.int().nonnegative(),
        ambiguous: z.int().nonnegative(),
        unknown: z.int().nonnegative(),
    }),
    bindings: z.array(androidJniBindingSchema),
    declarations: z.array(androidJniDeclarationSchema),
    candidates: z.array(androidJniCandidateSchema),
    libraries: z.array(androidJniLibrarySchema),
    library_coverage: analysisViewCoverageSchema,
    selected_declaration_ids: z.array(z.string()),
    declaration_coverage: analysisViewCoverageSchema,
});
const SUMMARY_PREVIEW = 16;
const PREVIEW_BYTES = { relations: 16 * 1024, libraries: 8 * 1024 };
const rowBytes = (row) => jsonValueByteLength(row);
const previewRows = (rows, admit) => {
    const preview = [];
    for (const row of boundedList(rows, SUMMARY_PREVIEW).items) {
        if (!admit(row))
            break;
        preview.push(row);
    }
    return preview;
};
const previewRelations = (report) => {
    const declarations = new Map(report.declarations.map((row) => [row.declaration_id, row]));
    const candidates = new Map(report.candidates.map((row) => [row.candidate_id, row]));
    const declarationIds = new Set();
    const candidateIds = new Set();
    let used = 0;
    const admit = (row, newCandidates, newDeclarations) => {
        let added = rowBytes(row);
        const addedCandidates = newCandidates.filter((id) => !candidateIds.has(id));
        for (const id of addedCandidates) {
            const candidate = candidates.get(id);
            if (candidate !== undefined)
                added += rowBytes(candidate);
        }
        const addedDeclarations = new Set([
            ...newDeclarations,
            ...addedCandidates.flatMap((id) => candidates.get(id)?.declaration_ids ?? []),
        ].filter((id) => !declarationIds.has(id)));
        for (const id of addedDeclarations) {
            const declaration = declarations.get(id);
            if (declaration !== undefined)
                added += rowBytes(declaration);
        }
        if (used + added > PREVIEW_BYTES.relations)
            return false;
        used += added;
        for (const id of addedCandidates)
            candidateIds.add(id);
        for (const id of addedDeclarations)
            declarationIds.add(id);
        return true;
    };
    const selectedIds = previewRows(report.selected_declaration_ids, (id) => admit({ id }, [], [id]));
    const bindings = previewRows(report.bindings, (binding) => admit(binding, binding.candidate_ids, [binding.declaration_id]));
    return {
        selectedIds,
        bindings,
        candidates: report.candidates.filter((row) => candidateIds.has(row.candidate_id)),
        declarations: report.declarations.filter((row) => declarationIds.has(row.declaration_id)),
    };
};
export const projectAndroidJniView = (parent, view) => {
    if (parent.operation !== "inspect_android_jni_bindings" ||
        (view.kind !== "summary" && view.kind !== "android-jni"))
        return invalidAnalysisView("JNI Evidence supports summary or android-jni collection pages.");
    assertOwnedView(view, "summary", "android-jni");
    const parsed = readReport(parent);
    if (!parsed.ok)
        return parsed;
    const report = parsed.value;
    const shared = {
        ...viewParentIdentity(parent, parent.operation),
        artifact: report.apk,
        limitations: boundedViewLimitations(parent),
        unknowns: boundedViewMessages(report.unknowns, parent.evidenceId, "unknowns"),
    };
    const overBudget = (value) => jsonValueByteLength(value, PAGE_BYTES - 128) >
        PAGE_BYTES - 128;
    const budgetError = () => analysisViewPageTooLarge(parent.evidenceId, "JNI view exceeds its 1 MiB serialized allowance.");
    if (view.kind === "summary") {
        const { selectedIds, bindings, candidates, declarations } = previewRelations(report);
        let libraryBytes = 0;
        const libraries = previewRows(report.libraries, (row) => {
            libraryBytes += rowBytes(row);
            return libraryBytes <= PREVIEW_BYTES.libraries;
        });
        const counts = {
            declarations: report.declarations.length,
            selected_declarations: report.selected_declaration_ids.length,
            libraries: report.libraries.length,
            candidates: report.candidates.length,
            bindings: report.bindings.length,
            matched: 0,
            unmatched: 0,
            ambiguous: 0,
            unknown: 0,
        };
        for (const binding of report.bindings)
            counts[binding.status]++;
        const summary = {
            ...shared,
            kind: "summary",
            view,
            coverage: pageViewCoverage(0, bindings.length, report.bindings.length),
            summary: {
                engine: report.engine,
                apk: report.apk,
                selection: report.selection,
                native_inventory: report.native_inventory,
                library_inventory: report.library_inventory,
                counts,
                bindings,
                candidates,
                declarations,
                libraries,
                library_coverage: pageViewCoverage(0, libraries.length, report.libraries.length),
                selected_declaration_ids: selectedIds,
                declaration_coverage: pageViewCoverage(0, selectedIds.length, report.selected_declaration_ids.length),
            },
        };
        if (overBudget(summary))
            return budgetError();
        return ok(summary);
    }
    else {
        const indices = filterSet(view.indices);
        const fields = filterSet(view.fields);
        const project = (row, index) => ({
            ...pickSourceOrderedFields(row, fields),
            row_index: index,
        });
        const envelope = {
            ...shared,
            kind: "android-jni",
            view,
            source: {
                native_inventory: report.native_inventory,
                library_inventory: report.library_inventory,
                selection: report.selection,
            },
        };
        const pick = (source, matches) => {
            const selected = selectByteBoundedViewRows(source, view, {
                matches,
                project,
                candidateIndices: indices,
            }, itemsPageOwner(parent.evidenceId, `JNI ${view.collection}`, envelope));
            if (!selected.ok)
                return selected;
            const { rows, total } = selected.value;
            return ok({
                ...envelope,
                items: androidJniViewItemsSchema.parse(rows),
                coverage: pageViewCoverage(view.offset, rows.length, total),
            });
        };
        switch (view.collection) {
            case "declarations":
                return pick(report.declarations, matchingViewFields([
                    ["class_name", view.class_names],
                    ["method_name", view.method_names],
                    ["declaration_id", view.declaration_ids],
                    ["descriptor", view.descriptors],
                ]));
            case "libraries":
                return pick(report.libraries, matchingViewFields([
                    ["library_id", view.library_ids],
                    ["abi", view.abis],
                ]));
            case "candidates": {
                const ids = filterSet(view.declaration_ids), libs = filterSet(view.library_ids), candidates = filterSet(view.candidate_ids);
                return pick(report.candidates, (row) => (ids === undefined ||
                    row.declaration_ids.some((id) => ids.has(id))) &&
                    (libs === undefined || libs.has(row.library_id)) &&
                    (candidates === undefined || candidates.has(row.candidate_id)));
            }
            case "bindings":
                return pick(report.bindings, matchingViewFields([
                    ["declaration_id", view.declaration_ids],
                    ["abi", view.abis],
                    ["status", view.statuses],
                ]));
        }
    }
};
