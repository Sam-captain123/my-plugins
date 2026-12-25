import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { z } from "zod";
import { filterSet, init_selectViewRows } from "./byteBoundedViewRows-CmVxU_lo.js";

// dist/domain/analysisView/namePrefixFilter.js
var namePrefixesSchema, startsWithAny, nameFilter;
function init_namePrefixFilter() {
	return (init_namePrefixFilter = __esmMin((() => {
		init_selectViewRows();
		namePrefixesSchema = (rows) => z.array(z.string().min(1)).optional().describe(`Name prefixes for ${rows}; a row matches when its name starts with any listed prefix, case-sensitively. With names, both must match. Omitted includes all names; [] matches none. coverage.total counts every match, so limit 1 returns the count.`);
		startsWithAny = (name, prefixes) => prefixes.some((prefix) => name.startsWith(prefix));
		nameFilter = (names, prefixes) => {
			if (names === undefined && prefixes === undefined) return undefined;
			const exact = names !== undefined && "has" in names ? names : filterSet(names);
			return (name) => name !== null && (exact === undefined || exact.has(name)) && (prefixes === undefined || startsWithAny(name, prefixes));
		};
	})))();
}

export { init_namePrefixFilter, nameFilter, namePrefixesSchema };