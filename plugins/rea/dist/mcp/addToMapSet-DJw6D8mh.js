import { t as __esmMin } from "./rolldown-runtime-2uK-DVrA.js";

// dist/domain/addToMapSet.js
var addToMapSet;
function init_addToMapSet() {
	return (init_addToMapSet = __esmMin((() => {
		addToMapSet = (map, key, value) => {
			const values = map.get(key);
			if (values === undefined) map.set(key, new Set([value]));
			else values.add(value);
		};
	})))();
}

export { init_addToMapSet as n, addToMapSet as t };