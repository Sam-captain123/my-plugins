import { t as __esmMin } from "./rolldown-runtime-2uK-DVrA.js";
import { D as init_safeJson, O as safeParseJson } from "./appleBundleTypes-uuQCYmRH.js";
import { c as err, l as init_result, u as ok } from "./errorMessage-B_Z4p8KG.js";
import { D as init_isRecord, O as isRecord } from "./jsonValue-CgKR-vlZ.js";
import { E as compareUnicodeCodePoints, O as init_unicodeCodePointOrder, j as jsonStringByteLength, k as init_jsonStringByteLength } from "./jsonSerialization-6957i1gK.js";
import { n as jsonValueByteLength, t as init_jsonValueByteLength } from "./jsonValueByteLength-BXgP5t-5.js";
import { n as decodeUtf8PreservingBomOrNull, r as init_strictUtf8 } from "./strictUtf8-bdAA0iEo.js";
import { z } from "zod";

// dist/kernel/trimEdges.js
var edgeSpan, trimTrailing, trimEdges;
function init_trimEdges() {
	return (init_trimEdges = __esmMin((() => {
		edgeSpan = (value, predicate) => {
			let start = 0;
			let end = value.length;
			while (start < end && predicate(value[start])) start += 1;
			while (end > start && predicate(value[end - 1])) end -= 1;
			return {
				start,
				end
			};
		};
		trimTrailing = (value, predicate) => {
			let end = value.length;
			while (end > 0 && predicate(value[end - 1])) end -= 1;
			return end === value.length ? value : value.slice(0, end);
		};
		trimEdges = (value, predicate) => {
			const { start, end } = edgeSpan(value, predicate);
			return start === 0 && end === value.length ? value : value.slice(start, end);
		};
	})))();
}

// dist/domain/jsonShape.js
/** Keep traversal scratch proportional to nesting rather than a wide input array. */
function* shapeChildren(value) {
	if (Array.isArray(value)) {
		for (const item of value) yield [arrayElementKey, item];
	} else if (isRecord(value)) {
		for (const key in value) if (Object.hasOwn(value, key)) yield [key, value[key]];
	}
}
var jsonValueTypeSchema, jsonShapePathSegmentSchema, jsonShapeSchema, arrayElementKey, propertyBaseBytes, digits, inferJsonShape, parseJsonObject, jsonValueType, orderedChildren;
function init_jsonShape() {
	return (init_jsonShape = __esmMin((() => {
		init_unicodeCodePointOrder();
		init_safeJson();
		init_jsonStringByteLength();
		init_jsonValueByteLength();
		init_result();
		init_strictUtf8();
		init_isRecord();
		jsonValueTypeSchema = z.enum([
			"object",
			"array",
			"string",
			"number",
			"boolean",
			"null"
		]);
		jsonShapePathSegmentSchema = z.discriminatedUnion("kind", [z.object({
			kind: z.literal("property"),
			name: z.string()
		}), z.object({ kind: z.literal("array-element") })]);
		jsonShapeSchema = z.object({
			root_type: jsonValueTypeSchema,
			node_count: z.int().min(1),
			max_depth_observed: z.int().min(0),
			properties: z.array(z.object({
				path: z.array(jsonShapePathSegmentSchema).min(1),
				types: z.array(jsonValueTypeSchema).min(1),
				observations: z.int().min(1)
			}))
		});
		arrayElementKey = Symbol("array-element");
		propertyBaseBytes = jsonValueByteLength({
			path: [],
			types: [],
			observations: 0
		});
		digits = (value) => String(value).length;
		inferJsonShape = (source, maximumBytes) => {
			if (!Number.isSafeInteger(maximumBytes) || maximumBytes < 0) throw new RangeError("JSON shape byte allowance must be a non-negative safe integer");
			const text = typeof source === "string" ? source : decodeUtf8PreservingBomOrNull(source);
			if (text === null) return err({ kind: "invalid-json" });
			const parsed = safeParseJson(text);
			if (!parsed.ok) return err({ kind: "invalid-json" });
			const root = parsed.value;
			const rootType = jsonValueType(root);
			let serializedBytes = jsonValueByteLength({
				root_type: rootType,
				node_count: 0,
				max_depth_observed: 0,
				properties: []
			});
			const capacity = () => err({
				kind: "capacity",
				maximumBytes,
				requiredBytesAtLeast: serializedBytes
			});
			const reserve = (bytes) => {
				serializedBytes += bytes;
				return serializedBytes <= maximumBytes;
			};
			if (serializedBytes > maximumBytes) return capacity();
			const rootShape = {
				depth: 0,
				pathBytes: 2,
				types: new Set(),
				observations: 0
			};
			let propertyCount = 0;
			const childShape = (parent, key) => {
				const existing = parent.children?.get(key);
				if (existing !== undefined) return existing;
				const segment = typeof key === "string" ? {
					kind: "property",
					name: key
				} : { kind: "array-element" };
				const segmentBytes = jsonValueByteLength(segment, maximumBytes - serializedBytes);
				const pathBytes = parent.pathBytes + segmentBytes + (parent.depth === 0 ? 0 : 1);
				if (!reserve(propertyBaseBytes - 2 + pathBytes + (propertyCount === 0 ? 0 : 1))) return undefined;
				const node = {
					parent,
					segment,
					depth: parent.depth + 1,
					pathBytes,
					types: new Set(),
					observations: 0
				};
				(parent.children ??= new Map()).set(key, node);
				propertyCount++;
				return node;
			};
			const pending = [{
				value: root,
				shape: rootShape
			}];
			let nodeCount = 0;
			let maxDepthObserved = 0;
			while (pending.length > 0) {
				const current = pending.at(-1);
				if (current.children === undefined) {
					const nextCount = nodeCount + 1;
					const nextDepth = Math.max(maxDepthObserved, current.shape.depth);
					if (!reserve(digits(nextCount) - digits(nodeCount) + digits(nextDepth) - digits(maxDepthObserved))) return capacity();
					nodeCount = nextCount;
					maxDepthObserved = nextDepth;
					if (current.shape.parent !== undefined) {
						const type = jsonValueType(current.value);
						const newType = !current.shape.types.has(type);
						const nextObservations = current.shape.observations + 1;
						const typeBytes = newType ? jsonStringByteLength(type) + (current.shape.types.size === 0 ? 0 : 1) : 0;
						if (!reserve(typeBytes + digits(nextObservations) - digits(current.shape.observations))) return capacity();
						current.shape.types.add(type);
						current.shape.observations = nextObservations;
					}
					current.children = shapeChildren(current.value);
				}
				const next = current.children.next();
				if (next.done) {
					pending.pop();
					continue;
				}
				const [key, value] = next.value;
				const shape = childShape(current.shape, key);
				if (shape === undefined) return capacity();
				pending.push({
					value,
					shape
				});
			}
			const properties = [];
			const shapes = orderedChildren(rootShape);
			while (shapes.length > 0) {
				const shape = shapes.pop();
				const path = [];
				let ancestor = shape;
				while (ancestor.parent !== undefined && ancestor.segment !== undefined) {
					path.push({ ...ancestor.segment });
					ancestor = ancestor.parent;
				}
				path.reverse();
				properties.push({
					path,
					types: [...shape.types].sort(),
					observations: shape.observations
				});
				for (const child of orderedChildren(shape)) shapes.push(child);
			}
			return ok({
				shape: {
					root_type: rootType,
					node_count: nodeCount,
					max_depth_observed: maxDepthObserved,
					properties
				},
				serializedBytes
			});
		};
		parseJsonObject = (text) => {
			const parsed = safeParseJson(text);
			return parsed.ok && isRecord(parsed.value) ? parsed.value : null;
		};
		jsonValueType = (value) => {
			if (value === null) return "null";
			if (Array.isArray(value)) return "array";
			const type = typeof value;
			return type === "string" || type === "number" || type === "boolean" ? type : "object";
		};
		orderedChildren = (node) => [...node.children ?? []].sort(([left], [right]) => left === right ? 0 : left === arrayElementKey ? 1 : right === arrayElementKey ? -1 : compareUnicodeCodePoints(right, left)).map(([, child]) => child);
	})))();
}

export { parseJsonObject as a, trimEdges as c, jsonValueType as i, trimTrailing as l, init_jsonShape as n, edgeSpan as o, jsonShapeSchema as r, init_trimEdges as s, inferJsonShape as t };