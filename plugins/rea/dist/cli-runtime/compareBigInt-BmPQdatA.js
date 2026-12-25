import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";

// dist/domain/compareBigInt.js
var compareBigInt;
function init_compareBigInt() {
	return (init_compareBigInt = __esmMin((() => {
		compareBigInt = (left, right) => left < right ? -1 : left > right ? 1 : 0;
	})))();
}

export { compareBigInt, init_compareBigInt };