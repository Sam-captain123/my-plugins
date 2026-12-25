import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { init_result, ok } from "./cliBuiltinArguments-0yBMiUKC.js";
import { init_analysisViewCoverage, selectedViewPage } from "./analysisViewBase-BjftrRzU.js";
import { analysisViewPageTooLarge, init_analysisViewErrors } from "./analysisViewErrors-CSxe6oNc.js";
import { WIDEST_VIEW_PAGE_COVERAGE, createRowByteBudget, init_analysisViewPageBudget } from "./analysisViewPageBudget-B6So8M6N.js";

// dist/domain/analysisView/selectViewRows.js
var indexedRow, anomalyRow, filterSet, matchingViewFields, orderedViewRowIndices, selectViewRows, pickFields, pickSourceOrderedFields;
function init_selectViewRows() {
	return (init_selectViewRows = __esmMin((() => {
		indexedRow = (row, source_index) => ({
			...row,
			source_index
		});
		anomalyRow = (anomaly, source_index) => ({
			anomaly,
			source_index
		});
		filterSet = (values) => values === undefined ? undefined : new Set(values);
		matchingViewFields = (filters) => {
			const activeFilters = filters.flatMap(([key, values]) => values === undefined ? [] : [[key, new Set(values)]]);
			if (activeFilters.length === 0) return undefined;
			return (row) => {
				for (const [key, selected] of activeFilters) {
					const value = row[key];
					if (typeof value !== "string" || !selected.has(value)) return false;
				}
				return true;
			};
		};
		orderedViewRowIndices = (rowCount, candidateIndices) => {
			const ordered = [];
			for (const index of candidateIndices) {
				if (Number.isInteger(index) && index >= 0 && index < rowCount) ordered.push(index);
			}
			return ordered.sort((left, right) => left - right);
		};
		selectViewRows = (rows, view, matches, project, candidateIndices) => {
			const ordered = candidateIndices !== undefined && "has" in candidateIndices ? orderedViewRowIndices(rows.length, candidateIndices) : candidateIndices;
			const count = ordered?.length ?? rows.length;
			const selected = [];
			if (matches === undefined) {
				const start = Math.max(0, view.offset);
				const end = Math.min(count, start + Math.max(0, view.limit));
				for (let position = start; position < end; position += 1) {
					const index = ordered?.[position] ?? position;
					selected.push(project(rows[index], index));
				}
				return {
					rows: selected,
					total: count
				};
			}
			let total = 0;
			for (let position = 0; position < count; position += 1) {
				const index = ordered?.[position] ?? position;
				const row = rows[index];
				if (!matches(row, index)) continue;
				if (total >= view.offset && selected.length < view.limit) selected.push(project(row, index));
				total++;
			}
			return {
				rows: selected,
				total
			};
		};
		pickFields = (row, fields) => {
			const picked = {};
			for (const field of fields) {
				if (Object.hasOwn(row, field)) picked[field] = row[field];
			}
			return picked;
		};
		pickSourceOrderedFields = (row, fields) => {
			if (fields === undefined) return { ...row };
			const out = {};
			for (const key of Object.keys(row)) if (fields.has(String(key))) out[key] = row[key];
			return out;
		};
	})))();
}

// dist/domain/analysisView/byteBoundedViewRows.js
var PLACEHOLDER_COVERAGE, itemsPageOwner, byteBoundedItemsPageOwner, selectByteBoundedViewRows, selectByteBoundedViewRowsWithSingleRowFallback, selectViewPageWithSingleRowFallback, createByteBoundedFacetSelector;
function init_byteBoundedViewRows() {
	return (init_byteBoundedViewRows = __esmMin((() => {
		init_result();
		init_analysisViewErrors();
		init_analysisViewPageBudget();
		init_analysisViewCoverage();
		init_selectViewRows();
		PLACEHOLDER_COVERAGE = {
			...WIDEST_VIEW_PAGE_COVERAGE,
			status: "page"
		};
		itemsPageOwner = (parentEvidenceId, facet, context) => ({
			parentEvidenceId,
			envelope: {
				...context,
				items: [],
				coverage: PLACEHOLDER_COVERAGE
			},
			facet
		});
		byteBoundedItemsPageOwner = (parentEvidenceId, facet, context) => itemsPageOwner(parentEvidenceId, facet, {
			...context,
			byte_limited: false
		});
		selectByteBoundedViewRows = (rows, view, { matches, project, candidateIndices }, owner) => {
			const tooLarge = () => analysisViewPageTooLarge(owner.parentEvidenceId, `One ${owner.facet} row exceeds the analysis-view page bytes on its own. Complete parent Evidence remains retained; select complete detail or export the Evidence bundle to read it.`, { facet: owner.facet });
			const budget = createRowByteBudget(owner.envelope, "reject");
			if (!budget.envelopeFits) return tooLarge();
			const selected = [];
			let byteLimited = false;
			const admit = (row) => {
				if (!budget.admit(row)) {
					if (selected.length === 0) return false;
					byteLimited = true;
					return true;
				}
				selected.push(row);
				return true;
			};
			const candidates = candidateIndices !== undefined && "has" in candidateIndices ? orderedViewRowIndices(rows.length, candidateIndices) : candidateIndices;
			const count = candidates?.length ?? rows.length;
			let total = count;
			if (matches === undefined) {
				const start = Math.min(view.offset, count);
				const end = Math.min(count, start + view.limit);
				for (let position = start; position < end && !byteLimited; position += 1) {
					const index = candidates?.[position] ?? position;
					if (!admit(project(rows[index], index))) return tooLarge();
				}
			} else {
				total = 0;
				for (let position = 0; position < count; position += 1) {
					const index = candidates?.[position] ?? position;
					const row = rows[index];
					if (!matches(row, index)) continue;
					if (total >= view.offset && selected.length < view.limit && !byteLimited) {
						if (!admit(project(row, index))) return tooLarge();
					}
					total++;
				}
			}
			return ok({
				rows: selected,
				total,
				byte_limited: byteLimited
			});
		};
		selectByteBoundedViewRowsWithSingleRowFallback = (rows, view, selection, owner) => {
			const page = selectByteBoundedViewRows(rows, view, selection, owner);
			if (page.ok) return page.value;
			return {
				...selectViewRows(rows, {
					...view,
					limit: 1
				}, selection.matches, selection.project, selection.candidateIndices),
				byte_limited: true
			};
		};
		selectViewPageWithSingleRowFallback = (rows, view, selection, context, facet, options) => {
			const selected = selectByteBoundedViewRowsWithSingleRowFallback(rows, view, selection, options === undefined ? itemsPageOwner(context.parent_evidence_id, facet, context) : {
				parentEvidenceId: context.parent_evidence_id,
				facet,
				envelope: options.envelope
			});
			return selectedViewPage(view.offset, selected);
		};
		createByteBoundedFacetSelector = (view, envelope, label) => (facet, rows, project) => {
			const selected = selectByteBoundedViewRowsWithSingleRowFallback(rows, view, {
				matches: undefined,
				project
			}, {
				parentEvidenceId: envelope.parent_evidence_id,
				envelope: {
					...envelope,
					page: {
						facet,
						items: []
					},
					coverage: PLACEHOLDER_COVERAGE
				},
				facet: `${label} ${facet}`
			});
			const { items, coverage } = selectedViewPage(view.offset, selected);
			return ok({
				...envelope,
				page: {
					facet,
					items
				},
				coverage
			});
		};
	})))();
}

export { PLACEHOLDER_COVERAGE, anomalyRow, byteBoundedItemsPageOwner, createByteBoundedFacetSelector, filterSet, indexedRow, init_byteBoundedViewRows, init_selectViewRows, itemsPageOwner, matchingViewFields, pickFields, pickSourceOrderedFields, selectByteBoundedViewRows, selectByteBoundedViewRowsWithSingleRowFallback, selectViewPageWithSingleRowFallback, selectViewRows };