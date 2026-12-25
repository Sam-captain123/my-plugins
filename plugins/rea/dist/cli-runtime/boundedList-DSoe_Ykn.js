import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { init_jsonValueByteLength, jsonValueByteLength } from "./cliOutput-BEhRRYpR.js";

// dist/domain/boundedList.js
var boundedList, byteBoundedList, BoundedListCollector, describeBoundedList;
function init_boundedList() {
	return (init_boundedList = __esmMin((() => {
		init_jsonValueByteLength();
		boundedList = (items, maximum, omitted = 0) => ({
			items: items.slice(0, maximum),
			omitted: omitted + Math.max(0, items.length - maximum)
		});
		byteBoundedList = (items, maximumBytes) => {
			let bytes = 2;
			let kept = 0;
			for (const item of items) {
				const added = jsonValueByteLength(item, maximumBytes - bytes) + Number(kept > 0);
				if (bytes + added > maximumBytes) break;
				bytes += added;
				kept += 1;
			}
			return {
				items: items.slice(0, kept),
				omitted: items.length - kept
			};
		};
		BoundedListCollector = class {
			maximum;
			#items = [];
			#omitted = 0;
			constructor(maximum) {
				this.maximum = maximum;
			}
			push(item) {
				if (this.#items.length < this.maximum) this.#items.push(item);
				else this.#omitted += 1;
			}
			/** Whether a retained item equals `item`; omitted items are not kept. */
			retains(item) {
				return this.#items.includes(item);
			}
			toList() {
				return {
					items: [...this.#items],
					omitted: this.#omitted
				};
			}
		};
		describeBoundedList = (list, separator) => {
			if (list.omitted === 0) return list.items.join(separator);
			const rest = `and ${String(list.omitted)} more`;
			return list.items.length === 0 ? rest : `${list.items.join(separator)}${separator}${rest}`;
		};
	})))();
}

export { BoundedListCollector, boundedList, byteBoundedList, describeBoundedList, init_boundedList };