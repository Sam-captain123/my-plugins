import { z } from "zod";
export const analysisViewPageFields = (kind) => ({
    kind: z.literal(kind),
    offset: z.int().nonnegative().default(0),
    limit: z.int().positive().default(64),
});
export const facetPage = (facet, items) => z.strictObject({ facet: z.literal(facet), items });
export const nameFilter = (description) => z.array(z.string().min(1)).min(1).optional().describe(description);
