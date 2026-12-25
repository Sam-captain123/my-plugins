import { t as __esmMin } from "./rolldown-runtime-2uK-DVrA.js";
import { j as jsonStringByteLength, k as init_jsonStringByteLength } from "./jsonSerialization-6957i1gK.js";

// dist/domain/jsonValueByteLength.js
var rememberedByteLengths, rememberJsonValueByteLength, measureJsonValueBytes, jsonValueByteLength;
function init_jsonValueByteLength() {
	return (init_jsonValueByteLength = __esmMin((() => {
		init_jsonStringByteLength();
		rememberedByteLengths = new WeakMap();
		rememberJsonValueByteLength = (frozenRoot, bytes) => {
			rememberedByteLengths.set(frozenRoot, bytes);
		};
		measureJsonValueBytes = (value, budget) => {
			if (typeof value === "string") return jsonStringByteLength(value, budget);
			if (Array.isArray(value)) {
				let bytes = 2 + Math.max(0, value.length - 1);
				for (let index = 0; index < value.length && bytes <= budget; index++) {
					bytes += measureJsonValueBytes(value[index], budget - bytes);
				}
				return bytes;
			}
			if (value !== null && typeof value === "object") {
				const keys = Object.keys(value);
				let bytes = 2 + Math.max(0, keys.length - 1);
				for (const key of keys) {
					if (bytes > budget) break;
					bytes += jsonStringByteLength(key, budget - bytes) + 1;
					if (bytes <= budget) bytes += measureJsonValueBytes(value[key], budget - bytes);
				}
				return bytes;
			}
			return typeof value === "number" && !Number.isFinite(value) ? 4 : String(value).length;
		};
		jsonValueByteLength = (value, budget = Number.POSITIVE_INFINITY) => (typeof value === "object" && value !== null ? rememberedByteLengths.get(value) : undefined) ?? measureJsonValueBytes(value, budget);
	})))();
}

export { jsonValueByteLength as n, rememberJsonValueByteLength as r, init_jsonValueByteLength as t };