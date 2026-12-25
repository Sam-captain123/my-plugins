import { t as __esmMin } from "./rolldown-runtime-2uK-DVrA.js";
import { z } from "zod";

// dist/domain/analysisView/analysisViewPageFields.js
var analysisViewPageFields, facetPage, nameFilter;
function init_analysisViewPageFields() {
	return (init_analysisViewPageFields = __esmMin((() => {
		analysisViewPageFields = (kind) => ({
			kind: z.literal(kind),
			offset: z.int().nonnegative().default(0),
			limit: z.int().positive().default(64)
		});
		facetPage = (facet, items) => z.strictObject({
			facet: z.literal(facet),
			items
		});
		nameFilter = (description) => z.array(z.string().min(1)).min(1).optional().describe(description);
	})))();
}

export { nameFilter as i, facetPage as n, init_analysisViewPageFields as r, analysisViewPageFields as t };