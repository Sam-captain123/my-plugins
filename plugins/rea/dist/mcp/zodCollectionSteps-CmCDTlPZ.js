import { t as __esmMin } from "./rolldown-runtime-2uK-DVrA.js";
import { i as init_canonicalOrdering, r as firstNonIncreasingIndex } from "./canonicalOrdering-DX_Y2CD_.js";
import { z } from "zod";

// dist/domain/textSchemas.js
var nonEmptyTextSchema;
function init_textSchemas() {
	return (init_textSchemas = __esmMin((() => {
		nonEmptyTextSchema = z.string().min(1);
	})))();
}

// dist/domain/zodCollectionSteps.js
/** Elements validated between yields, in the issues and paths a whole-array parse reports. */
function* parseElementSteps(element, values, path, issues, isPrevalidated) {
	const parsed = [];
	for (const [index, value] of values.entries()) {
		if (index % 64 === 0) yield;
		if (isPrevalidated?.(value) === true) {
			parsed.push(value);
			continue;
		}
		const result = element.safeParse(value);
		if (result.success) parsed.push(result.data);
		else issues.push(...result.error.issues.map((issue) => ({
			...issue,
			path: [
				...path,
				index,
				...issue.path
			]
		})));
	}
	return parsed;
}
var addSortedUniqueIssue, arrayContainerSchema;
function init_zodCollectionSteps() {
	return (init_zodCollectionSteps = __esmMin((() => {
		init_canonicalOrdering();
		addSortedUniqueIssue = (values, path, label, context, orderingSuffix = " by Unicode code point") => {
			const index = firstNonIncreasingIndex(values);
			if (index !== undefined) context.addIssue({
				code: "custom",
				path: [...path, index],
				message: `${label} must be sorted and unique${orderingSuffix}`
			});
		};
		arrayContainerSchema = (array) => array.clone({
			...array.def,
			element: z.unknown()
		});
	})))();
}

export { init_textSchemas as a, parseElementSteps as i, arrayContainerSchema as n, nonEmptyTextSchema as o, init_zodCollectionSteps as r, addSortedUniqueIssue as t };