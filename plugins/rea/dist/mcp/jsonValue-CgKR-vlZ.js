import { t as __esmMin } from "./rolldown-runtime-2uK-DVrA.js";
import { c as err, l as init_result, u as ok } from "./errorMessage-B_Z4p8KG.js";
import { isAbsolute, relative, sep } from "node:path";
import { z } from "zod";
import { types } from "node:util";
import { isProxy } from "node:util/types";

// dist/domain/coverage.js
var coverageStatusSchema, knownCoverageStatusSchema, completeOrUnknownCoverageSchema, joinCoverageStatus;
function init_coverage() {
	return (init_coverage = __esmMin((() => {
		coverageStatusSchema = z.enum([
			"complete",
			"partial",
			"unknown"
		]);
		knownCoverageStatusSchema = coverageStatusSchema.exclude(["unknown"]);
		completeOrUnknownCoverageSchema = coverageStatusSchema.exclude(["partial"]);
		joinCoverageStatus = (parts) => parts.includes("unknown") ? "unknown" : parts.includes("partial") ? "partial" : "complete";
	})))();
}

// dist/kernel/hasUnpairedSurrogate.js
var UNPAIRED_SURROGATE, isHighSurrogate, isLowSurrogate, splitsSurrogatePair, hasUnpairedSurrogate, unpairedSurrogateIndex;
function init_hasUnpairedSurrogate() {
	return (init_hasUnpairedSurrogate = __esmMin((() => {
		UNPAIRED_SURROGATE = /[\uD800-\uDFFF]/u;
		isHighSurrogate = (unit) => unit >= 55296 && unit <= 56319;
		isLowSurrogate = (unit) => unit >= 56320 && unit <= 57343;
		splitsSurrogatePair = (text, offset) => offset > 0 && offset < text.length && isHighSurrogate(text.charCodeAt(offset - 1)) && isLowSurrogate(text.charCodeAt(offset));
		hasUnpairedSurrogate = (value) => UNPAIRED_SURROGATE.test(value);
		unpairedSurrogateIndex = (value) => value.search(UNPAIRED_SURROGATE);
	})))();
}

// dist/domain/schemaAnnotations.js
var annotations, schemaAnnotations, presentRootDiscriminator, presentCompleteObservation, annotatePatternDeclaration, presentObjectRoot;
function init_schemaAnnotations() {
	return (init_schemaAnnotations = __esmMin((() => {
		annotations = z.registry();
		schemaAnnotations = (schema) => annotations.get(schema);
		presentRootDiscriminator = (schema, discriminator) => {
			annotations.add(schema, {
				...annotations.get(schema),
				rootDiscriminator: discriminator
			});
			return schema;
		};
		presentCompleteObservation = (schema) => {
			const annotated = schema.clone();
			annotations.add(annotated, { completeObservation: true });
			return annotated;
		};
		annotatePatternDeclaration = (schema, relation) => {
			annotations.add(schema, {
				...annotations.get(schema),
				patternDeclaration: relation
			});
			return schema;
		};
		presentObjectRoot = (schema) => {
			annotations.add(schema, {
				...annotations.get(schema),
				objectRoot: true
			});
			return schema;
		};
	})))();
}

// dist/domain/schemaConstraints.js
var distinctItems, excludedValues, maxCodePoints, declarePresence, requirePresence, declaredPattern, declaredCheckedPattern, declaredByPatterns, jsonDocumentText;
function init_schemaConstraints() {
	return (init_schemaConstraints = __esmMin((() => {
		init_schemaAnnotations();
		distinctItems = (schema, message) => schema.refine((items) => new Set(items).size === items.length, { message }).meta({ uniqueItems: true });
		excludedValues = (schema, values, message) => schema.refine((value) => !values.includes(value), { message }).meta({ not: { enum: [...values] } });
		maxCodePoints = (schema, maximum, message) => schema.refine((value) => {
			const characters = value[Symbol.iterator]();
			for (let count = 0; count <= maximum; count += 1) if (characters.next().done) return true;
			return false;
		}, {
			message,
			abort: true
		}).meta({ maxLength: maximum });
		declarePresence = (rules) => {
			const dependentRequired = {};
			const conditionals = [];
			for (const rule of rules) {
				if (rule.equals === undefined && rule.requiresValue === undefined) {
					(dependentRequired[rule.when] ??= []).push(rule.requires);
					continue;
				}
				conditionals.push({
					if: {
						...rule.equals === undefined ? {} : { properties: { [rule.when]: { const: rule.equals } } },
						required: [rule.when]
					},
					then: {
						required: [rule.requires],
						...rule.requiresValue === undefined ? {} : { properties: { [rule.requires]: { const: rule.requiresValue } } }
					}
				});
			}
			return {
				...Object.keys(dependentRequired).length === 0 ? {} : { dependentRequired },
				...conditionals.length === 1 ? conditionals[0] : conditionals.length > 1 ? { allOf: conditionals } : {}
			};
		};
		requirePresence = (schema, rules) => schema.superRefine((parsed, context) => {
			const value = parsed;
			for (const rule of rules) {
				const trigger = value[rule.when];
				if (trigger === undefined || rule.equals !== undefined && trigger !== rule.equals || (rule.requiresValue === undefined ? value[rule.requires] !== undefined : value[rule.requires] === rule.requiresValue)) continue;
				context.addIssue({
					code: "custom",
					path: [rule.path ?? rule.when],
					message: rule.message
				});
			}
		}).meta(declarePresence(rules));
		declaredPattern = (expression) => {
			if (expression.flags !== "" && expression.flags !== "u") throw new TypeError(`Pattern /${expression.source}/${expression.flags} has flags JSON Schema cannot declare`);
			return expression.source;
		};
		declaredCheckedPattern = (schema, pattern) => schema.meta({ pattern: declaredPattern(pattern) });
		declaredByPatterns = (schema, predicate, declaration, check) => {
			const allOf = [...(declaration.matches ?? []).map((expression) => ({ pattern: declaredPattern(expression) })), ...(declaration.excludes ?? []).map((expression) => ({ not: { pattern: declaredPattern(expression) } }))];
			if (allOf.length === 0) throw new TypeError("A pattern declaration needs at least one pattern");
			return annotatePatternDeclaration(schema.refine(predicate, check).meta({ allOf }), declaration.relation);
		};
		jsonDocumentText = (schema, contentSchema) => schema.meta({
			contentMediaType: "application/json",
			...contentSchema === undefined ? {} : { contentSchema }
		});
	})))();
}

// dist/domain/stringPatterns.js
var IDENTIFIER_PATTERN, NON_BLANK_PATTERN, NON_BLANK_MESSAGE, STABLE_IDENTIFIER_PATTERN, BASE64_QUARTET_LENGTH_PATTERN, INVALID_BASE64_CHARACTER_PATTERN, INVALID_BASE64_PADDING_PATTERN, INVALID_CANONICAL_BASE64_PAD_BITS_PATTERN, rejectUnpairedSurrogates, isPaddedBase64, isCanonicalBase64, canonicalBase64Schema;
function init_stringPatterns() {
	return (init_stringPatterns = __esmMin((() => {
		init_hasUnpairedSurrogate();
		init_schemaConstraints();
		IDENTIFIER_PATTERN = /^[A-Za-z][A-Za-z0-9._\x2d]*$/u;
		NON_BLANK_PATTERN = /\S/u;
		NON_BLANK_MESSAGE = "must contain a non-whitespace character";
		STABLE_IDENTIFIER_PATTERN = /^[A-Za-z][A-Za-z0-9._:\x2f\x2d]*$/u;
		BASE64_QUARTET_LENGTH_PATTERN = /^(?:....)*$/;
		INVALID_BASE64_CHARACTER_PATTERN = /[^A-Za-z0-9+\x2f=]/;
		INVALID_BASE64_PADDING_PATTERN = /(?:=[^=]|===)/;
		INVALID_CANONICAL_BASE64_PAD_BITS_PATTERN = /(?:[^AQgw]==$|[BCDFGHJKLNOPRSTVWXZabdefhijlmnpqrtuvxyz1235679+\x2f]=$)/;
		rejectUnpairedSurrogates = (schema, message) => schema.superRefine((value, context) => {
			if (hasUnpairedSurrogate(value)) context.addIssue({
				code: "invalid_format",
				format: "regex",
				message,
				input: value
			});
		});
		isPaddedBase64 = (value) => value.length % 4 === 0 && !INVALID_BASE64_CHARACTER_PATTERN.test(value) && !INVALID_BASE64_PADDING_PATTERN.test(value);
		isCanonicalBase64 = (value) => isPaddedBase64(value) && !INVALID_CANONICAL_BASE64_PAD_BITS_PATTERN.test(value);
		canonicalBase64Schema = declaredByPatterns(z.string(), isCanonicalBase64, {
			matches: [BASE64_QUARTET_LENGTH_PATTERN],
			excludes: [
				INVALID_BASE64_CHARACTER_PATTERN,
				INVALID_BASE64_PADDING_PATTERN,
				INVALID_CANONICAL_BASE64_PAD_BITS_PATTERN
			],
			relation: "exact"
		}, {
			message: "Expected canonical padded base64",
			abort: true
		});
	})))();
}

// dist/domain/localPath.js
var NUL_PATH_MESSAGE, UNPAIRED_SURROGATE_PATH_MESSAGE, nulFreeStringSchema, localPathStringSchema, windowsAbsolutePathPattern, absoluteNulFreePathPattern, absoluteLocalPathStringSchema, isPathWithinRoot;
function init_localPath() {
	return (init_localPath = __esmMin((() => {
		init_stringPatterns();
		NUL_PATH_MESSAGE = "Local filesystem paths cannot contain NUL";
		UNPAIRED_SURROGATE_PATH_MESSAGE = "Local filesystem paths must contain well-formed Unicode";
		nulFreeStringSchema = z.string().regex(/^[^\x00]*$/u, NUL_PATH_MESSAGE);
		localPathStringSchema = rejectUnpairedSurrogates(nulFreeStringSchema.min(1), UNPAIRED_SURROGATE_PATH_MESSAGE);
		windowsAbsolutePathPattern = /^(?:[\x5C\x2F]|[A-Za-z]:[\x5C\x2F])/u;
		absoluteNulFreePathPattern = new RegExp(`${windowsAbsolutePathPattern.source}[^\\x00]*$`, "u");
		absoluteLocalPathStringSchema = rejectUnpairedSurrogates(z.string().superRefine((value, context) => {
			if (value.includes("\0")) context.addIssue({
				code: "invalid_format",
				format: "regex",
				message: NUL_PATH_MESSAGE,
				input: value,
				continue: false
			});
		}).min(1).regex(absoluteNulFreePathPattern, {
			message: "must be an absolute local filesystem path",
			abort: true
		}), UNPAIRED_SURROGATE_PATH_MESSAGE).superRefine((value, context) => {
			if (!isAbsolute(value)) context.addIssue({
				code: "invalid_format",
				format: "regex",
				message: "must be an absolute local filesystem path",
				input: value
			});
		});
		isPathWithinRoot = (root, path) => {
			const value = relative(root, path);
			return value === "" || value !== ".." && !value.startsWith(`..${sep}`) && !isAbsolute(value);
		};
	})))();
}

// dist/domain/parseFailure.js
var reportedParseLimit, ParseFailureError, failureWith, unrecognizedInput, malformedInput, truncatedInput, unsupportedInput, decodeLimit, HOST_CAPACITY_MESSAGES, HOST_CAPACITY_CODES, hostRangeErrorKind, isHostLimitFailure, parseFailureFromCause, captureParseFailure;
function init_parseFailure() {
	return (init_parseFailure = __esmMin((() => {
		init_result();
		reportedParseLimit = ({ name, maximum, required }) => ({
			boundary: name,
			maximum,
			...required === undefined ? {} : { required: typeof required === "bigint" ? String(required) : required }
		});
		ParseFailureError = class extends Error {
			failure;
			_tag = "ParseFailureError";
			constructor(failure, options) {
				super(failure.detail, options);
				this.failure = failure;
				this.name = "ParseFailureError";
			}
			get kind() {
				return this.failure.kind;
			}
		};
		failureWith = (failure, cause) => new ParseFailureError(failure, cause === undefined ? undefined : { cause });
		unrecognizedInput = (format, detail, { cause, ...at } = {}) => failureWith({
			kind: "unrecognized",
			format,
			detail,
			...at
		}, cause);
		malformedInput = (format, detail, { cause, ...at } = {}) => failureWith({
			kind: "malformed",
			format,
			detail,
			...at
		}, cause);
		truncatedInput = (format, detail, { cause, extent, ...at } = {}) => failureWith({
			kind: "truncated",
			format,
			detail,
			...at,
			...extent === undefined ? {} : { extent }
		}, cause);
		unsupportedInput = (format, detail, { cause, undecodedContent = false, ...at } = {}) => failureWith({
			kind: "unsupported",
			format,
			detail,
			...at,
			undecodedContent
		}, cause);
		decodeLimit = (format, detail, limit, { cause, ...at } = {}) => failureWith({
			kind: "limit",
			format,
			detail,
			...at,
			limit
		}, cause);
		HOST_CAPACITY_MESSAGES = new Set([
			"Invalid string length",
			"Array buffer allocation failed",
			"Invalid array length"
		]);
		HOST_CAPACITY_CODES = new Set(["ERR_STRING_TOO_LONG", "ERR_BUFFER_TOO_LARGE"]);
		hostRangeErrorKind = (cause) => {
			if (!(cause instanceof Error)) return undefined;
			const code = "code" in cause ? String(cause.code) : undefined;
			if (code !== undefined && HOST_CAPACITY_CODES.has(code)) return "host-capacity";
			if (!(cause instanceof RangeError)) return undefined;
			if (cause.message === "Maximum call stack size exceeded") return "stack-overflow";
			if (HOST_CAPACITY_MESSAGES.has(cause.message) || cause.message.startsWith("Invalid typed array length")) return "host-capacity";
			return undefined;
		};
		isHostLimitFailure = (cause) => {
			const kind = hostRangeErrorKind(cause);
			return kind === "stack-overflow" || kind === "host-capacity";
		};
		parseFailureFromCause = (cause) => {
			if (cause instanceof ParseFailureError) return cause;
			return undefined;
		};
		captureParseFailure = (read) => {
			try {
				return ok(read());
			} catch (cause) {
				const failure = parseFailureFromCause(cause);
				if (failure === undefined) throw cause;
				return err(failure);
			}
		};
	})))();
}

// dist/kernel/isRecord.js
function isRecord(value) {
	return typeof value === "object" && value !== null && !Array.isArray(value);
}
var asRecord, copyOwnRecord, ownField;
function init_isRecord() {
	return (init_isRecord = __esmMin((() => {
		asRecord = (value) => isRecord(value) ? value : undefined;
		copyOwnRecord = (value) => isRecord(value) ? Object.fromEntries(Object.entries(value)) : undefined;
		ownField = (record, key) => Object.hasOwn(record, key) ? record[key] : undefined;
	})))();
}

// dist/kernel/setJsonProperty.js
var setJsonProperty;
function init_setJsonProperty() {
	return (init_setJsonProperty = __esmMin((() => {
		setJsonProperty = (target, key, value) => {
			if (key === "__proto__") {
				Object.defineProperty(target, key, {
					value,
					enumerable: true,
					configurable: true,
					writable: true
				});
			} else {
				target[key] = value;
			}
		};
	})))();
}

// dist/domain/immutableJson.js
/**
* Seal exclusively owned JSON in bounded steps, authenticating only completion.
* Abandonment or failure can leave the provisional input partly frozen.
*/
function* freezeOwnedJsonSnapshotSteps(value) {
	const pending = [{
		value,
		exiting: false
	}];
	const visited = new Set();
	const ancestors = new Set();
	let examined = 0;
	try {
		while (pending.length > 0) {
			if (examined++ === 4096) {
				examined = 0;
				yield;
			}
			const entry = pending.pop();
			if (entry === undefined) break;
			const item = visitSnapshotEntry(entry, pending, ancestors, visited);
			if (item !== undefined && !entry.exiting) Object.freeze(item);
		}
		if (typeof value === "object" && value !== null) immutableSnapshots.add(value);
		return value;
	} finally {
		pending.length = 0;
		visited.clear();
		ancestors.clear();
	}
}
var immutableSnapshots, isImmutableJsonSnapshot, cachedImmutableJsonIndex, isArrayIndex, immutableJsonSnapshotMember, canBorrowParsedJsonSnapshot, visitSnapshotEntry, freezeJsonSnapshot, freezeOwnedJsonTreeSnapshot, pushSnapshotChildren;
function init_immutableJson() {
	return (init_immutableJson = __esmMin((() => {
		immutableSnapshots = new WeakSet();
		isImmutableJsonSnapshot = (value) => value === null || typeof value === "string" || typeof value === "boolean" || typeof value === "number" && Number.isFinite(value) || typeof value === "object" && immutableSnapshots.has(value);
		cachedImmutableJsonIndex = (build) => {
			const indexes = new WeakMap();
			return (snapshot) => {
				if (!isImmutableJsonSnapshot(snapshot)) return undefined;
				let index = indexes.get(snapshot);
				if (index === undefined) {
					index = build(snapshot);
					indexes.set(snapshot, index);
				}
				return index;
			};
		};
		isArrayIndex = (key, length) => {
			const index = Number(key);
			return Number.isInteger(index) && index >= 0 && index < length && String(index) === key;
		};
		immutableJsonSnapshotMember = (snapshot, key) => {
			if (typeof snapshot !== "object" || snapshot === null || !immutableSnapshots.has(snapshot)) return undefined;
			const descriptor = Object.getOwnPropertyDescriptor(snapshot, key);
			if (descriptor === undefined || !Object.hasOwn(descriptor, "value")) return undefined;
			if (!descriptor.enumerable || Array.isArray(snapshot) && !isArrayIndex(key, snapshot.length)) return undefined;
			const member = descriptor.value;
			if (typeof member === "object" && member !== null) immutableSnapshots.add(member);
			return member;
		};
		canBorrowParsedJsonSnapshot = (source, parsed) => {
			if (!isImmutableJsonSnapshot(source)) return false;
			if (Object.is(source, parsed)) return true;
			const pending = [source, parsed];
			const compared = new Map();
			const sources = new Map();
			while (pending.length > 0) {
				const right = pending.pop();
				const left = pending.pop();
				if (typeof left !== "object" || left === null || typeof right !== "object" || right === null) {
					if (!Object.is(left, right)) return false;
					continue;
				}
				if (isProxy(right) || Array.isArray(left) !== Array.isArray(right) || Object.getPrototypeOf(left) !== Object.getPrototypeOf(right)) return false;
				const previous = compared.get(left);
				if (previous !== undefined) {
					if (previous !== right) return false;
					continue;
				}
				if (sources.has(right)) return false;
				compared.set(left, right);
				sources.set(right, left);
				const keys = Reflect.ownKeys(left);
				if (keys.length !== Reflect.ownKeys(right).length) return false;
				for (const key of keys) {
					if (typeof key !== "string") return false;
					const a = Object.getOwnPropertyDescriptor(left, key);
					const b = Object.getOwnPropertyDescriptor(right, key);
					if (a === undefined || b === undefined || !Object.hasOwn(a, "value") || !Object.hasOwn(b, "value") || a.enumerable !== b.enumerable) return false;
					pending.push(a.value, b.value);
				}
			}
			return true;
		};
		visitSnapshotEntry = (entry, pending, ancestors, visited) => {
			const item = entry.value;
			if (entry.exiting && typeof item === "object" && item !== null) {
				ancestors.delete(item);
				visited.add(item);
				return item;
			}
			if (isImmutableJsonSnapshot(item)) return undefined;
			if (typeof item !== "object" || item === null) throw new TypeError("Immutable JSON snapshots require JSON values");
			if (ancestors.has(item)) throw new TypeError("Immutable JSON snapshots cannot contain circular references");
			if (visited.has(item)) return undefined;
			ancestors.add(item);
			pending.push({
				value: item,
				exiting: true
			});
			pushSnapshotChildren(item, pending);
			return item;
		};
		freezeJsonSnapshot = (value) => {
			const pending = [{
				value,
				exiting: false
			}];
			const visited = new Set();
			const ancestors = new Set();
			const objects = [];
			while (pending.length > 0) {
				const entry = pending.pop();
				if (entry === undefined) break;
				const item = visitSnapshotEntry(entry, pending, ancestors, visited);
				if (item !== undefined && entry.exiting) objects.push(item);
			}
			for (const item of objects) Object.freeze(item);
			if (typeof value === "object" && value !== null) immutableSnapshots.add(value);
			return value;
		};
		freezeOwnedJsonTreeSnapshot = (value) => {
			const frames = [];
			const ancestors = new Set();
			const completed = new WeakSet();
			const enter = (item) => {
				if (isImmutableJsonSnapshot(item)) return;
				if (typeof item === "object" && item !== null && completed.has(item)) return;
				if (typeof item !== "object" || item === null) throw new TypeError("Immutable JSON snapshots require JSON values");
				if (isProxy(item)) throw new TypeError("Immutable JSON snapshots cannot contain proxies");
				if (ancestors.has(item)) throw new TypeError("Immutable JSON snapshots cannot contain circular references");
				const isArray = Array.isArray(item);
				const prototype = Object.getPrototypeOf(item);
				if (!isArray && prototype !== Object.prototype && prototype !== null) throw new TypeError("Immutable JSON snapshots require ordinary objects");
				ancestors.add(item);
				if (isArray) frames.push({
					kind: "array",
					value: item,
					index: 0
				});
				else frames.push({
					kind: "object",
					value: item,
					keys: Object.keys(item),
					index: 0
				});
			};
			enter(value);
			while (frames.length > 0) {
				const frame = frames[frames.length - 1];
				if (frame.kind === "array") {
					if (frame.index < frame.value.length) {
						const descriptor = Object.getOwnPropertyDescriptor(frame.value, frame.index);
						if (descriptor === undefined || !Object.hasOwn(descriptor, "value")) throw new TypeError("Owned JSON trees require dense data arrays");
						frame.index += 1;
						enter(descriptor.value);
					} else {
						Object.freeze(frame.value);
						ancestors.delete(frame.value);
						completed.add(frame.value);
						frames.pop();
					}
				} else if (frame.index < frame.keys.length) {
					const key = frame.keys[frame.index];
					const descriptor = Object.getOwnPropertyDescriptor(frame.value, key);
					if (descriptor === undefined || !Object.hasOwn(descriptor, "value")) throw new TypeError("Immutable JSON snapshots cannot contain accessors");
					frame.index += 1;
					enter(descriptor.value);
				} else {
					Object.freeze(frame.value);
					ancestors.delete(frame.value);
					completed.add(frame.value);
					frames.pop();
				}
			}
			if (typeof value === "object" && value !== null) immutableSnapshots.add(value);
			return value;
		};
		pushSnapshotChildren = (item, pending) => {
			if (isProxy(item)) throw new TypeError("Immutable JSON snapshots cannot contain proxies");
			const prototype = Object.getPrototypeOf(item);
			if (!Array.isArray(item) && prototype !== Object.prototype && prototype !== null) throw new TypeError("Immutable JSON snapshots require ordinary objects");
			if (Array.isArray(item)) {
				for (let index = 0; index < item.length; index += 1) if (!Object.hasOwn(item, index)) throw new TypeError("Immutable JSON snapshots cannot contain sparse arrays");
			}
			for (const key of Object.getOwnPropertyNames(item)) {
				const descriptor = Object.getOwnPropertyDescriptor(item, key);
				if (descriptor === undefined || !Object.hasOwn(descriptor, "value")) throw new TypeError("Immutable JSON snapshots cannot contain accessors");
				const child = descriptor.value;
				pending.push({
					value: child,
					exiting: false
				});
			}
		};
	})))();
}

// dist/domain/jsonValue.js
/** Validate JSON in bounded steps; cache only authenticated immutable roots. */
function* jsonValueValidationSteps(root, options = {}) {
	const immutable = typeof root === "object" && root !== null && isImmutableJsonSnapshot(root) ? root : undefined;
	if (immutable !== undefined && immutableValidation.has(immutable)) return immutableValidation.get(immutable);
	const finish = (issue) => {
		if (immutable !== undefined) immutableValidation.set(immutable, issue);
		return issue;
	};
	const pending = [];
	let value = root;
	let depth = 0;
	let inspect = true;
	let examined = 0;
	for (;;) {
		if (inspect) {
			if (examined++ === 4096) {
				examined = 0;
				yield;
			}
			if (depth > 1e3) return finish(`JSON value exceeds maximum nesting depth of ${MAX_JSON_DEPTH}. This release has no runtime override.`);
			if (typeof value === "object" && value !== null && types.isProxy(value)) return finish("JSON values cannot contain proxies");
			if (value === null || typeof value === "string" || typeof value === "boolean") {
				inspect = false;
			} else if (typeof value === "number") {
				if (!Number.isFinite(value)) return finish("JSON numbers must be finite");
				inspect = false;
			} else if (Array.isArray(value)) {
				pending.push({
					kind: "array",
					value,
					depth,
					index: 0
				});
				inspect = false;
			} else if (isRecord(value)) {
				const prototype = Object.getPrototypeOf(value);
				if (prototype !== Object.prototype && prototype !== null) return finish("JSON objects require ordinary data properties");
				for (const key of Object.getOwnPropertySymbols(value)) if (Object.getOwnPropertyDescriptor(value, key)?.enumerable === true) return finish("JSON object keys must be strings");
				pending.push({
					kind: "object",
					value,
					depth,
					keys: Object.keys(value),
					index: 0
				});
				inspect = false;
			} else return finish("Invalid JSON value");
			continue;
		}
		const frame = pending[pending.length - 1];
		if (frame === undefined) return finish(undefined);
		if (frame.kind === "array") {
			if (frame.index >= frame.value.length) {
				pending.pop();
				continue;
			}
			const index = frame.index++;
			const descriptor = Object.getOwnPropertyDescriptor(frame.value, index);
			if (descriptor === undefined || !Object.hasOwn(descriptor, "value")) return finish("JSON arrays require dense data properties without accessors");
			value = descriptor.value;
			depth = frame.depth + 1;
			inspect = true;
			continue;
		}
		if (frame.index >= frame.keys.length) {
			pending.pop();
			continue;
		}
		const key = frame.keys[frame.index++];
		const descriptor = Object.getOwnPropertyDescriptor(frame.value, key);
		if (descriptor?.enumerable !== true) continue;
		if (!Object.hasOwn(descriptor, "value")) return finish("JSON objects cannot contain accessors");
		if (options.omitUndefinedMembers === true && descriptor.value === undefined) continue;
		value = descriptor.value;
		depth = frame.depth + 1;
		inspect = true;
	}
}
var MAX_JSON_DEPTH, equalJsonValues, jsonTokenUnit, countJsonValues, immutableValidation, jsonValueValidationIssue, jsonValueExceedsDepth, copyJsonValue, preserveJsonValue, detachJsonValue, validatedJsonValue, jsonValueSchema, serializedJsonValueSchema, detachedJsonValueSchema, ownedJsonValueSchema, objectValidation, objectProjection, jsonObjectSchema, detachedJsonObjectSchema, ownedJsonObjectSchema;
function init_jsonValue() {
	return (init_jsonValue = __esmMin((() => {
		init_immutableJson();
		init_isRecord();
		init_setJsonProperty();
		MAX_JSON_DEPTH = 1e3;
		equalJsonValues = (left, right) => {
			if (left === right) return true;
			if (left === null || right === null || typeof left !== "object" || typeof right !== "object") return false;
			if (Array.isArray(left)) {
				if (!Array.isArray(right) || left.length !== right.length) return false;
				for (let index = 0; index < left.length; index++) if (!equalJsonValues(left[index], right[index])) return false;
				return true;
			}
			if (Array.isArray(right)) return false;
			const keys = Object.keys(left);
			if (keys.length !== Object.keys(right).length) return false;
			for (const key of keys) if (!Object.prototype.propertyIsEnumerable.call(right, key) || !equalJsonValues(left[key], right[key])) return false;
			return true;
		};
		jsonTokenUnit = (code) => code >= 48 && code <= 57 || code >= 65 && code <= 90 || code >= 97 && code <= 122 || code === 43 || code === 45 || code === 46;
		countJsonValues = (source, limit) => {
			let values = 0;
			let inString = false;
			let inToken = false;
			for (let index = 0; index < source.length; index++) {
				const code = source.charCodeAt(index);
				if (inString) {
					if (code === 92) index++;
					else if (code === 34) inString = false;
					continue;
				}
				if (jsonTokenUnit(code)) {
					if (inToken) continue;
					inToken = true;
				} else {
					inToken = false;
					if (code === 34) inString = true;
					else if (code !== 123 && code !== 91) continue;
				}
				values++;
				if (values > limit) return values;
			}
			return values;
		};
		immutableValidation = new WeakMap();
		jsonValueValidationIssue = (root, options = {}) => {
			const steps = jsonValueValidationSteps(root, options);
			for (;;) {
				const step = steps.next();
				if (step.done) return step.value;
			}
		};
		jsonValueExceedsDepth = (root, limit) => {
			const frames = [];
			let value = root;
			let depth = 0;
			let inspect = true;
			for (;;) {
				if (inspect) {
					if (depth > limit) return true;
					if (Array.isArray(value)) {
						if (value.length > 0) frames.push({
							kind: "array",
							value,
							index: 0
						});
					} else if (isRecord(value)) {
						const keys = Object.keys(value);
						if (keys.length > 0) frames.push({
							kind: "object",
							value,
							keys,
							index: 0
						});
					}
					inspect = false;
					continue;
				}
				const frame = frames[frames.length - 1];
				if (frame === undefined) return false;
				if (frame.kind === "array") {
					if (frame.index >= frame.value.length) {
						frames.pop();
						continue;
					}
					value = frame.value[frame.index++];
					depth = frames.length;
					inspect = true;
					continue;
				}
				if (frame.index >= frame.keys.length) {
					frames.pop();
					continue;
				}
				value = frame.value[frame.keys[frame.index++]];
				depth = frames.length;
				inspect = true;
			}
		};
		copyJsonValue = (value, borrowImmutable, omitUndefinedMembers = false) => {
			const immutableCandidate = value;
			if (borrowImmutable && isImmutableJsonSnapshot(immutableCandidate)) return value;
			if (Array.isArray(value)) {
				const length = value.length;
				const copy = new Array(length);
				for (let index = 0; index < length; index += 1) copy[index] = copyJsonValue(value[index], borrowImmutable, omitUndefinedMembers);
				return copy;
			}
			if (value !== null && typeof value === "object") {
				const copy = {};
				const keys = Object.keys(value);
				for (let index = 0; index < keys.length; index += 1) {
					const key = keys[index];
					const member = value[key];
					if (member === undefined && omitUndefinedMembers) continue;
					const copied = copyJsonValue(member, borrowImmutable, omitUndefinedMembers);
					setJsonProperty(copy, key, copied);
				}
				return copy;
			}
			return value;
		};
		preserveJsonValue = (value) => copyJsonValue(value, true);
		detachJsonValue = (value) => copyJsonValue(value, false);
		validatedJsonValue = z.unknown().superRefine((value, context) => {
			const issue = jsonValueValidationIssue(value);
			if (issue !== undefined) context.addIssue({
				code: "custom",
				message: issue,
				continue: false
			});
		}).transform((value) => value);
		validatedJsonValue._zod.toJSONSchema = () => ({});
		jsonValueSchema = z.unknown().nonoptional().pipe(validatedJsonValue).transform(preserveJsonValue);
		jsonValueSchema._zod.toJSONSchema = () => ({});
		serializedJsonValueSchema = z.unknown().nonoptional().superRefine((value, context) => {
			const issue = jsonValueValidationIssue(value, { omitUndefinedMembers: true });
			if (issue !== undefined) context.addIssue({
				code: "custom",
				message: issue,
				continue: false
			});
		}).transform((value) => copyJsonValue(value, true, true));
		serializedJsonValueSchema._zod.toJSONSchema = () => ({});
		detachedJsonValueSchema = z.unknown().nonoptional().pipe(validatedJsonValue).transform(detachJsonValue);
		detachedJsonValueSchema._zod.toJSONSchema = () => ({});
		ownedJsonValueSchema = z.unknown().nonoptional().pipe(validatedJsonValue);
		ownedJsonValueSchema._zod.toJSONSchema = () => ({});
		objectValidation = z.custom(isRecord, "Expected JSON object");
		objectProjection = () => ({
			type: "object",
			additionalProperties: {}
		});
		objectValidation._zod.toJSONSchema = objectProjection;
		jsonObjectSchema = jsonValueSchema.pipe(objectValidation);
		jsonObjectSchema._zod.toJSONSchema = objectProjection;
		detachedJsonObjectSchema = detachedJsonValueSchema.pipe(objectValidation);
		detachedJsonObjectSchema._zod.toJSONSchema = objectProjection;
		ownedJsonObjectSchema = ownedJsonValueSchema.pipe(objectValidation);
		ownedJsonObjectSchema._zod.toJSONSchema = objectProjection;
	})))();
}

export { STABLE_IDENTIFIER_PATTERN as $, ParseFailureError as A, unrecognizedInput as B, init_setJsonProperty as C, completeOrUnknownCoverageSchema as Ct, init_isRecord as D, knownCoverageStatusSchema as Dt, copyOwnRecord as E, joinCoverageStatus as Et, isHostLimitFailure as F, localPathStringSchema as G, absoluteLocalPathStringSchema as H, malformedInput as I, INVALID_BASE64_CHARACTER_PATTERN as J, nulFreeStringSchema as K, parseFailureFromCause as L, decodeLimit as M, hostRangeErrorKind as N, isRecord as O, init_parseFailure as P, NON_BLANK_PATTERN as Q, reportedParseLimit as R, isImmutableJsonSnapshot as S, unpairedSurrogateIndex as St, asRecord as T, init_coverage as Tt, init_localPath as U, unsupportedInput as V, isPathWithinRoot as W, INVALID_CANONICAL_BASE64_PAD_BITS_PATTERN as X, INVALID_BASE64_PADDING_PATTERN as Y, NON_BLANK_MESSAGE as Z, freezeJsonSnapshot as _, hasUnpairedSurrogate as _t, equalJsonValues as a, declaredByPatterns as at, immutableJsonSnapshotMember as b, isLowSurrogate as bt, jsonValueExceedsDepth as c, excludedValues as ct, jsonValueValidationSteps as d, requirePresence as dt, canonicalBase64Schema as et, ownedJsonObjectSchema as f, init_schemaAnnotations as ft, canBorrowParsedJsonSnapshot as g, schemaAnnotations as gt, cachedImmutableJsonIndex as h, presentRootDiscriminator as ht, detachedJsonValueSchema as i, rejectUnpairedSurrogates as it, captureParseFailure as j, ownField as k, jsonValueSchema as l, init_schemaConstraints as lt, serializedJsonValueSchema as m, presentObjectRoot as mt, countJsonValues as n, isCanonicalBase64 as nt, init_jsonValue as o, declaredCheckedPattern as ot, ownedJsonValueSchema as p, presentCompleteObservation as pt, IDENTIFIER_PATTERN as q, detachedJsonObjectSchema as r, isPaddedBase64 as rt, jsonObjectSchema as s, distinctItems as st, MAX_JSON_DEPTH as t, init_stringPatterns as tt, jsonValueValidationIssue as u, maxCodePoints as ut, freezeOwnedJsonSnapshotSteps as v, init_hasUnpairedSurrogate as vt, setJsonProperty as w, coverageStatusSchema as wt, init_immutableJson as x, splitsSurrogatePair as xt, freezeOwnedJsonTreeSnapshot as y, isHighSurrogate as yt, truncatedInput as z };