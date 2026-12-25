import { t as __esmMin } from "./rolldown-runtime-2uK-DVrA.js";

// dist/domain/appendAll.js
var appendAll;
function init_appendAll() {
	return (init_appendAll = __esmMin((() => {
		appendAll = (target, items) => {
			const source = target === items ? [...items] : items;
			for (const item of source) target.push(item);
			return target;
		};
	})))();
}

export { init_appendAll as n, appendAll as t };