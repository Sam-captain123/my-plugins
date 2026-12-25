import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { init_partitionPoint, partitionPoint } from "./peSectionHeader-DEa34S86.js";

// dist/kernel/lowerBoundNumber.js
var lowerBoundNumber;
function init_lowerBoundNumber() {
	return (init_lowerBoundNumber = __esmMin((() => {
		init_partitionPoint();
		lowerBoundNumber = (values, target) => {
			return partitionPoint(values.length, (middle) => values[middle] < target);
		};
	})))();
}

export { init_lowerBoundNumber, lowerBoundNumber };