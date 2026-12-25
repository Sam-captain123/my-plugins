import { z } from "zod";
import { countValues } from "../valueCounts.js";
import { compareUtf16Strings } from "../canonicalOrdering.js";
export const sortedCountEntries = (counts) => [...counts].sort(([left], [right]) => {
    if (left === null)
        return right === null ? 0 : -1;
    if (right === null)
        return 1;
    return compareUtf16Strings(left, right);
});
export const namedCounts = (names) => Array.from(countValues(names), ([name, count]) => ({ name, count }));
export const namedCountRowsSchema = (name, count) => z.array(z.strictObject({ name, count }));
