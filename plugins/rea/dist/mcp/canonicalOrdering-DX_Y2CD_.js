import { t as __esmMin } from "./rolldown-runtime-2uK-DVrA.js";
import { E as compareUnicodeCodePoints, O as init_unicodeCodePointOrder } from "./jsonSerialization-6957i1gK.js";

// dist/domain/canonicalOrdering.js
var sameOrderedStrings, uniqueSorted, sortByStringKey, firstNonIncreasingIndex, firstDuplicateIndex, uniqueSortedBy, compareUtf16Strings, isSortedUniqueAscii;
function init_canonicalOrdering() {
	return (init_canonicalOrdering = __esmMin((() => {
		init_unicodeCodePointOrder();
		sameOrderedStrings = (left, right) => {
			if (left.length !== right.length) return false;
			for (let index = 0; index < left.length; index += 1) if (left[index] !== right[index]) return false;
			return true;
		};
		uniqueSorted = (values) => [...new Set(values)].sort(compareUnicodeCodePoints);
		sortByStringKey = (rows, key) => rows.sort((left, right) => compareUnicodeCodePoints(left[key], right[key]));
		firstNonIncreasingIndex = (values) => {
			for (let index = 1; index < values.length; index += 1) if (compareUnicodeCodePoints(values[index - 1] ?? "", values[index] ?? "") >= 0) return index;
			return undefined;
		};
		firstDuplicateIndex = (values) => {
			const seen = new Set();
			const index = values.findIndex((value) => {
				if (seen.has(value)) return true;
				seen.add(value);
				return false;
			});
			return index < 0 ? undefined : index;
		};
		uniqueSortedBy = (values, key, retain = "last") => {
			const byKey = new Map();
			for (const value of values) {
				const identity = key(value);
				if (retain === "last" || !byKey.has(identity)) byKey.set(identity, value);
			}
			return [...byKey].sort(([left], [right]) => compareUnicodeCodePoints(left, right)).map(([, value]) => value);
		};
		compareUtf16Strings = (left, right) => left < right ? -1 : left > right ? 1 : 0;
		isSortedUniqueAscii = (values) => values.every((value, index) => index === 0 || compareUtf16Strings(values[index - 1] ?? "", value) < 0);
	})))();
}

export { sameOrderedStrings as a, uniqueSortedBy as c, init_canonicalOrdering as i, firstDuplicateIndex as n, sortByStringKey as o, firstNonIncreasingIndex as r, uniqueSorted as s, compareUtf16Strings as t };