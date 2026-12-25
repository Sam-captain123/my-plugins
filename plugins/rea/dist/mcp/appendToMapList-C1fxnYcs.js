import { t as __esmMin } from "./rolldown-runtime-2uK-DVrA.js";

// dist/domain/appendToMapList.js
var appendToMapList, groupByNonNullKey;
function init_appendToMapList() {
	return (init_appendToMapList = __esmMin((() => {
		appendToMapList = (map, key, value) => {
			const values = map.get(key);
			if (values === undefined) map.set(key, [value]);
			else values.push(value);
		};
		groupByNonNullKey = (items, keyFor) => {
			const groups = new Map();
			for (const item of items) {
				const key = keyFor(item);
				if (key !== null) appendToMapList(groups, key, item);
			}
			return groups;
		};
	})))();
}

export { groupByNonNullKey as n, init_appendToMapList as r, appendToMapList as t };