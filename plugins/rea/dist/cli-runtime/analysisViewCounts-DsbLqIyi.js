import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { z } from "zod";
import { compareUtf16Strings, init_canonicalOrdering } from "./canonicalOrdering-CSAABkw8.js";
import { countValues, init_valueCounts } from "./valueCounts-BZ-b3LwX.js";

// dist/domain/analysisView/analysisViewCounts.js
var sortedCountEntries, namedCounts, namedCountRowsSchema;
function init_analysisViewCounts() {
	return (init_analysisViewCounts = __esmMin((() => {
		init_valueCounts();
		init_canonicalOrdering();
		sortedCountEntries = (counts) => [...counts].sort(([left], [right]) => {
			if (left === null) return right === null ? 0 : -1;
			if (right === null) return 1;
			return compareUtf16Strings(left, right);
		});
		namedCounts = (names) => Array.from(countValues(names), ([name, count]) => ({
			name,
			count
		}));
		namedCountRowsSchema = (name, count) => z.array(z.strictObject({
			name,
			count
		}));
	})))();
}

export { init_analysisViewCounts, namedCountRowsSchema, namedCounts, sortedCountEntries };