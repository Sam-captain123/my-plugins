import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";

// dist/domain/valueCounts.js
var incrementCount, countValues, consumeCount;
function init_valueCounts() {
	return (init_valueCounts = __esmMin((() => {
		incrementCount = (counts, key) => {
			counts.set(key, (counts.get(key) ?? 0) + 1);
		};
		countValues = (values) => {
			const counts = new Map();
			for (const value of values) incrementCount(counts, value);
			return counts;
		};
		consumeCount = (counts, key) => {
			const remaining = counts.get(key) ?? 0;
			if (remaining === 0) return false;
			if (remaining === 1) counts.delete(key);
			else counts.set(key, remaining - 1);
			return true;
		};
	})))();
}

export { consumeCount, countValues, incrementCount, init_valueCounts };