import { ok } from "../result.js";
import { analysisViewPageTooLarge } from "./analysisViewErrors.js";
import { createRowByteBudget, WIDEST_VIEW_PAGE_COVERAGE, } from "./analysisViewPageBudget.js";
import { selectedViewPage } from "./analysisViewCoverage.js";
import { orderedViewRowIndices, selectViewRows } from "./selectViewRows.js";
export const PLACEHOLDER_COVERAGE = {
    ...WIDEST_VIEW_PAGE_COVERAGE,
    status: "page",
};
export const itemsPageOwner = (parentEvidenceId, facet, context) => ({
    parentEvidenceId,
    envelope: {
        ...context,
        items: [],
        coverage: PLACEHOLDER_COVERAGE,
    },
    facet,
});
export const byteBoundedItemsPageOwner = (parentEvidenceId, facet, context) => itemsPageOwner(parentEvidenceId, facet, { ...context, byte_limited: false });
export const selectByteBoundedViewRows = (rows, view, { matches, project, candidateIndices }, owner) => {
    const tooLarge = () => analysisViewPageTooLarge(owner.parentEvidenceId, `One ${owner.facet} row exceeds the analysis-view page bytes on its own. Complete parent Evidence remains retained; select complete detail or export the Evidence bundle to read it.`, { facet: owner.facet });
    const budget = createRowByteBudget(owner.envelope, "reject");
    if (!budget.envelopeFits)
        return tooLarge();
    const selected = [];
    let byteLimited = false;
    const admit = (row) => {
        if (!budget.admit(row)) {
            if (selected.length === 0)
                return false;
            byteLimited = true;
            return true;
        }
        selected.push(row);
        return true;
    };
    const candidates = candidateIndices !== undefined && "has" in candidateIndices
        ? orderedViewRowIndices(rows.length, candidateIndices)
        : candidateIndices;
    const count = candidates?.length ?? rows.length;
    let total = count;
    if (matches === undefined) {
        const start = Math.min(view.offset, count);
        const end = Math.min(count, start + view.limit);
        for (let position = start; position < end && !byteLimited; position += 1) {
            const index = candidates?.[position] ?? position;
            if (!admit(project(rows[index], index)))
                return tooLarge();
        }
    }
    else {
        total = 0;
        for (let position = 0; position < count; position += 1) {
            const index = candidates?.[position] ?? position;
            const row = rows[index];
            if (!matches(row, index))
                continue;
            if (total >= view.offset && selected.length < view.limit && !byteLimited)
                if (!admit(project(row, index)))
                    return tooLarge();
            total++;
        }
    }
    return ok({ rows: selected, total, byte_limited: byteLimited });
};
export const selectByteBoundedViewRowsWithSingleRowFallback = (rows, view, selection, owner) => {
    const page = selectByteBoundedViewRows(rows, view, selection, owner);
    if (page.ok)
        return page.value;
    return {
        ...selectViewRows(rows, { ...view, limit: 1 }, selection.matches, selection.project, selection.candidateIndices),
        byte_limited: true,
    };
};
export const selectViewPageWithSingleRowFallback = (rows, view, selection, context, facet, options) => {
    const selected = selectByteBoundedViewRowsWithSingleRowFallback(rows, view, selection, options === undefined
        ? itemsPageOwner(context.parent_evidence_id, facet, context)
        : {
            parentEvidenceId: context.parent_evidence_id,
            facet,
            envelope: options.envelope,
        });
    return selectedViewPage(view.offset, selected);
};
export const createByteBoundedFacetSelector = (view, envelope, label) => (facet, rows, project) => {
    const selected = selectByteBoundedViewRowsWithSingleRowFallback(rows, view, { matches: undefined, project }, {
        parentEvidenceId: envelope.parent_evidence_id,
        envelope: {
            ...envelope,
            page: { facet, items: [] },
            coverage: PLACEHOLDER_COVERAGE,
        },
        facet: `${label} ${facet}`,
    });
    const { items, coverage } = selectedViewPage(view.offset, selected);
    return ok({ ...envelope, page: { facet, items }, coverage });
};
