import { completeSummaryView } from "./analysisViewBase.js";
import { z } from "zod";
import { erlangBeamSchema } from "../erlang/beam.js";
import { ok } from "../result.js";
import { completeDelivery, summaryDelivery, ownedView, } from "./analysisViewShape.js";
import { invalidAnalysisView } from "./analysisViewErrors.js";
import { createAnalysisViewResultReader } from "./analysisViewParent.js";
import { artifactReportContext, unavailableViewCoverage, } from "./analysisViewCoverage.js";
import { filterSet, matchingViewFields, pickSourceOrderedFields, } from "./selectViewRows.js";
import { PLACEHOLDER_COVERAGE, selectViewPageWithSingleRowFallback, } from "./byteBoundedViewRows.js";
const atom = erlangBeamSchema.shape.atoms.unwrap().element;
const exported = erlangBeamSchema.shape.exports.unwrap().element;
const imported = erlangBeamSchema.shape.imports.unwrap().element;
const lambda = erlangBeamSchema.shape.lambdas.unwrap().element;
const chunk = erlangBeamSchema.shape.chunks.element;
const page = {
    kind: z.literal("beam"),
    names: z.array(z.string()).optional(),
    indices: z.array(z.int().nonnegative()).optional(),
    offset: z.int().nonnegative().default(0),
    limit: z.int().positive().default(64),
};
const collectionRequest = (collection, fields) => z.strictObject({
    ...page,
    collection: z.literal(collection),
    fields: z.array(fields).optional(),
});
export const erlangBeamViewRequestSchema = z.discriminatedUnion("collection", [
    collectionRequest("atoms", atom.keyof()),
    collectionRequest("exports", exported.keyof()),
    z.strictObject({
        ...page,
        collection: z.literal("imports"),
        modules: z.array(z.string()).optional(),
        fields: z.array(imported.keyof()).optional(),
    }),
    collectionRequest("lambdas", lambda.keyof()),
    collectionRequest("chunks", chunk.keyof()),
]);
const index = { source_index: z.int().nonnegative() };
const collectionPage = (collection, item) => z.strictObject({ collection: z.literal(collection), items: z.array(item) });
export const erlangBeamViewPageSchema = z.discriminatedUnion("collection", [
    collectionPage("atoms", atom.partial().extend(index)),
    collectionPage("exports", exported.partial().extend(index)),
    collectionPage("imports", imported.partial().extend(index)),
    collectionPage("lambdas", lambda.partial().extend(index)),
    collectionPage("chunks", chunk.partial().extend(index)),
]);
const count = z.int().nonnegative();
export const erlangBeamSummarySchema = erlangBeamSchema
    .omit({
    chunks: true,
    atoms: true,
    exports: true,
    imports: true,
    lambdas: true,
    limitations: true,
})
    .extend({
    counts: z.strictObject({
        chunks: count,
        atoms: count.nullable(),
        exports: count.nullable(),
        imports: count.nullable(),
        lambdas: count.nullable(),
    }),
    limitation_count: count,
});
export const erlangBeamCompleteDeliveryShape = completeDelivery();
export const erlangBeamSummaryDeliveryShape = summaryDelivery(erlangBeamViewRequestSchema);
const readReport = createAnalysisViewResultReader(erlangBeamSchema);
export const projectErlangBeamView = (parent, admitted) => {
    const view = ownedView(admitted, "summary", "beam");
    if (view === undefined)
        return invalidAnalysisView("BEAM Evidence supports summary and beam views.");
    const parsed = readReport(parent);
    if (!parsed.ok)
        return parsed;
    const { atoms, exports, imports, lambdas, chunks, limitations, ...identity } = parsed.value;
    const summary = {
        ...identity,
        counts: {
            atoms: atoms?.length ?? null,
            exports: exports?.length ?? null,
            imports: imports?.length ?? null,
            lambdas: lambdas?.length ?? null,
            chunks: chunks.length,
        },
        limitation_count: limitations.length,
    };
    const shared = {
        ...artifactReportContext(parent, "inspect_erlang_beam", parsed.value),
        unknowns: Object.entries(summary.counts)
            .filter(([, count]) => count === null)
            .map(([key]) => `No ${key} table was decoded; runtime absence is not established.`),
    };
    if (view.kind === "summary")
        return completeSummaryView(shared, view, summary, summary.counts.chunks);
    const page = { collection: view.collection, items: [] };
    const envelope = {
        ...shared,
        kind: "beam",
        view,
        beam: summary,
        page,
    };
    const rows = parsed.value[view.collection];
    if (rows === null)
        return ok({ ...envelope, coverage: unavailableViewCoverage() });
    const indices = filterSet(view.indices);
    const fields = filterSet(view.fields);
    const project = (row, source_index) => Object.assign(pickSourceOrderedFields(row, fields), { source_index });
    const nameKey = view.collection === "atoms" || view.collection === "chunks"
        ? "name"
        : "function";
    const matches = matchingViewFields([
        [nameKey, view.names],
        ["module", view.collection === "imports" ? view.modules : undefined],
    ]);
    const { items, coverage } = selectViewPageWithSingleRowFallback(rows, view, { matches, project, candidateIndices: indices }, envelope, `BEAM ${view.collection}`, { envelope: { ...envelope, coverage: PLACEHOLDER_COVERAGE } });
    return ok({ ...envelope, page: { ...page, items }, coverage });
};
