import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { appendAll, compareUnicodeCodePoints, compositeKey, equalJsonValues, init_appendAll, init_jsonValue, init_unicodeCodePointOrder } from "./cliOutput-BEhRRYpR.js";
import { appendToMapList, init_appendToMapList } from "./peSectionHeader-DEa34S86.js";
import { init_recordedTransportUrl, iterateUrlQueryParameters } from "./recordedTransportUrl-BO7KZMBJ.js";

// dist/domain/analysisView/environmentManifestSpelling.js
var FIXED_LENGTH_MINIMUM, SPELLED_LENGTH_LIMIT, identifierCharacterClasses, characterClasses, shapeOf, spellingSummary, spelledLikeObserved;
function init_environmentManifestSpelling() {
	return (init_environmentManifestSpelling = __esmMin((() => {
		init_unicodeCodePointOrder();
		FIXED_LENGTH_MINIMUM = 8;
		SPELLED_LENGTH_LIMIT = 128;
		identifierCharacterClasses = (text) => {
			const classes = new Set();
			for (const character of text) classes.add(character >= "0" && character <= "9" ? "0" : character >= "a" && character <= "z" ? "a" : character >= "A" && character <= "Z" ? "A" : character);
			return classes;
		};
		characterClasses = (text) => text.length > SPELLED_LENGTH_LIMIT ? undefined : [...identifierCharacterClasses(text)].sort(compareUnicodeCodePoints).join("");
		shapeOf = (length, classes) => compositeKey([length, classes]);
		spellingSummary = (observed) => {
			const shapes = new Set();
			const lengths = new Set();
			const classes = new Set();
			for (const value of observed) {
				lengths.add(value.length);
				const kinds = characterClasses(value);
				if (kinds === undefined) continue;
				shapes.add(shapeOf(value.length, kinds));
				for (const kind of kinds) classes.add(kind);
			}
			const [length] = lengths;
			return {
				shapes,
				family: lengths.size === 1 && length >= FIXED_LENGTH_MINIMUM && length <= SPELLED_LENGTH_LIMIT ? {
					length,
					classes
				} : undefined
			};
		};
		spelledLikeObserved = (value, observed) => {
			const classes = characterClasses(value);
			if (classes === undefined) return false;
			const { family } = observed;
			if (family !== undefined && value.length === family.length && [...classes].every((kind) => family.classes.has(kind))) return true;
			return /\d/u.test(value) && observed.shapes.has(shapeOf(value.length, classes));
		};
	})))();
}

// dist/domain/analysisView/postgrestQuery.js
var parsePostgrestInValues, parsePostgrestFilter, parseLikePattern, matchesLikePattern, parseCanonicalDecimal, compareCanonicalDecimals, compareOrderValues, isScalar, postgrestValueEquals, evaluatePostgrestFilter, POSTGREST_OBSERVED_TYPES, postgrestObservedType, POSTGREST_TYPE_REPRESENTATIVES, supportsPostgrestFilter, parsePostgrestOrder, pathSegments, isPostgrestTablePath, isPostgrestRpcPath, isSupabaseEdgeFunctionPath, isPostgrestNamedSegment, postgrestFilterTargets;
function init_postgrestQuery() {
	return (init_postgrestQuery = __esmMin((() => {
		init_jsonValue();
		init_recordedTransportUrl();
		parsePostgrestInValues = (inner) => {
			if (inner.length === 0) return [];
			const values = [];
			let index = 0;
			while (index <= inner.length) {
				if (inner[index] === "\"") {
					index += 1;
					let current = "";
					let closed = false;
					while (index < inner.length) {
						const ch = inner[index];
						if (ch === "\\" && index + 1 < inner.length) {
							current += inner[index + 1];
							index += 2;
						} else if (ch === "\"") {
							if (inner[index + 1] === "\"") {
								current += "\"";
								index += 2;
							} else {
								index += 1;
								closed = true;
								break;
							}
						} else {
							current += ch;
							index += 1;
						}
					}
					if (!closed) return undefined;
					values.push(current);
					if (index === inner.length) break;
					if (inner[index] !== ",") return undefined;
					index += 1;
				} else {
					const comma = inner.indexOf(",", index);
					if (comma === -1) {
						values.push(inner.slice(index));
						break;
					}
					values.push(inner.slice(index, comma));
					index = comma + 1;
				}
			}
			return values;
		};
		parsePostgrestFilter = (raw) => {
			const negated = raw.startsWith("not.");
			const expr = negated ? raw.slice(4) : raw;
			const dot = expr.indexOf(".");
			if (dot <= 0) return undefined;
			const op = expr.slice(0, dot);
			const rest = expr.slice(dot + 1);
			if (op === "eq" || op === "neq") return {
				operator: op,
				value: rest,
				negated
			};
			if (op === "in") {
				if (!rest.startsWith("(") || !rest.endsWith(")")) return undefined;
				const values = parsePostgrestInValues(rest.slice(1, -1));
				return values === undefined ? undefined : {
					operator: "in",
					values,
					negated
				};
			}
			if (op === "is") {
				const lower = rest.toLowerCase();
				if (lower === "null" || lower === "true" || lower === "false" || lower === "unknown") return {
					operator: "is",
					value: lower,
					negated
				};
				return undefined;
			}
			if (op === "gt" || op === "gte" || op === "lt" || op === "lte") {
				if (rest.length === 0) return undefined;
				return {
					operator: op,
					value: rest,
					negated
				};
			}
			if (op === "like" || op === "ilike") {
				const tokens = parseLikePattern(rest, op === "ilike");
				return tokens === undefined ? undefined : {
					operator: op,
					tokens,
					negated
				};
			}
			return undefined;
		};
		parseLikePattern = (pattern, caseInsensitive) => {
			const normalized = pattern.replaceAll("*", "%");
			const characters = Array.from(caseInsensitive ? normalized.toLowerCase() : normalized);
			const tokens = [];
			for (let i = 0; i < characters.length; i += 1) {
				const character = characters[i];
				if (character === "\\") {
					const escaped = characters[++i];
					if (escaped === undefined) return undefined;
					tokens.push({
						kind: "literal",
						value: escaped
					});
				} else if (character === "%") {
					if (tokens.at(-1)?.kind !== "many") tokens.push({ kind: "many" });
				} else if (character === "_") {
					tokens.push({ kind: "one" });
				} else {
					tokens.push({
						kind: "literal",
						value: character
					});
				}
			}
			return tokens;
		};
		matchesLikePattern = (text, tokens, caseInsensitive) => {
			const source = Array.from(caseInsensitive ? text.toLowerCase() : text);
			let si = 0;
			let pi = 0;
			let starPi = -1;
			let starSi = 0;
			while (si < source.length) {
				const token = tokens[pi];
				if (token?.kind === "many") {
					starPi = pi++;
					starSi = si;
				} else if (token?.kind === "one" || token?.kind === "literal" && token.value === source[si]) {
					si += 1;
					pi += 1;
				} else if (starPi !== -1) {
					pi = starPi + 1;
					si = ++starSi;
				} else {
					return false;
				}
			}
			while (tokens[pi]?.kind === "many") pi += 1;
			return pi === tokens.length;
		};
		parseCanonicalDecimal = (raw) => {
			const match = /^([+-]?)(?:(\d+)(?:\.(\d*))?|\.(\d+))(?:[eE]([+-]?\d+))?$/u.exec(raw.trim());
			if (match === null) return undefined;
			const intPart = match[2] ?? "";
			const fracPart = match[3] ?? match[4] ?? "";
			const exp = match[5] === undefined ? 0 : Number.parseInt(match[5], 10);
			if (!Number.isSafeInteger(exp)) return undefined;
			const allDigits = `${intPart}${fracPart}`;
			const firstNonZero = allDigits.search(/[1-9]/u);
			if (firstNonZero === -1) return {
				sign: 0,
				normExp: 0,
				sigDigits: "0"
			};
			let lastNonZero = allDigits.length - 1;
			while (lastNonZero > firstNonZero && allDigits[lastNonZero] === "0") {
				lastNonZero -= 1;
			}
			const normExp = intPart.length - 1 - firstNonZero + exp;
			if (!Number.isSafeInteger(normExp)) return undefined;
			return {
				sign: match[1] === "-" ? -1 : 1,
				normExp,
				sigDigits: allDigits.slice(firstNonZero, lastNonZero + 1)
			};
		};
		compareCanonicalDecimals = (left, right) => {
			if (left.sign !== right.sign) return left.sign - right.sign;
			if (left.sign === 0) return 0;
			if (left.normExp !== right.normExp) {
				return (left.normExp - right.normExp) * left.sign;
			}
			if (left.sigDigits === right.sigDigits) return 0;
			return (left.sigDigits < right.sigDigits ? -1 : 1) * left.sign;
		};
		compareOrderValues = (field, rawTarget) => {
			if (field === undefined || field === null) return undefined;
			if (typeof field === "number") {
				const left = parseCanonicalDecimal(String(field));
				const right = parseCanonicalDecimal(rawTarget);
				return left === undefined || right === undefined ? undefined : compareCanonicalDecimals(left, right);
			}
			if (typeof field === "string") return undefined;
			return undefined;
		};
		isScalar = (value) => typeof value === "string" || typeof value === "number" || typeof value === "boolean";
		postgrestValueEquals = (field, rawTarget) => {
			if (typeof field === "number") {
				const compared = compareOrderValues(field, rawTarget);
				return compared === undefined ? undefined : compared === 0;
			}
			if (typeof field === "boolean" && !["true", "false"].includes(rawTarget)) return undefined;
			if (isScalar(field)) return String(field) === rawTarget;
			const trimmed = rawTarget.trim();
			if (!trimmed.startsWith("[") && !trimmed.startsWith("{")) return undefined;
			try {
				const parsed = JSON.parse(trimmed);
				return equalJsonValues(field, parsed);
			} catch {
				return undefined;
			}
		};
		evaluatePostgrestFilter = (filter, field) => {
			if (filter.operator === "is") {
				if (filter.value !== "null" && field !== undefined && field !== null && typeof field !== "boolean") return undefined;
				const matched = filter.value === "null" || filter.value === "unknown" ? field === null || field === undefined : filter.value === "true" ? field === true : field === false;
				return filter.negated ? !matched : matched;
			}
			if (field === undefined || field === null) return false;
			let outcome;
			switch (filter.operator) {
				case "eq":
					outcome = postgrestValueEquals(field, filter.value);
					break;
				case "neq": {
					const equal = postgrestValueEquals(field, filter.value);
					outcome = equal === undefined ? undefined : !equal;
					break;
				}
				case "in": {
					const matches = filter.values.map((value) => postgrestValueEquals(field, value));
					outcome = matches.includes(undefined) ? undefined : matches.includes(true);
					break;
				}
				case "gt":
				case "gte":
				case "lt":
				case "lte": {
					const order = compareOrderValues(field, filter.value);
					if (order === undefined) outcome = undefined;
					else if (filter.operator === "gt") outcome = order > 0;
					else if (filter.operator === "gte") outcome = order >= 0;
					else if (filter.operator === "lt") outcome = order < 0;
					else outcome = order <= 0;
					break;
				}
				case "like":
				case "ilike":
					outcome = typeof field === "string" ? matchesLikePattern(field, filter.tokens, filter.operator === "ilike") : undefined;
					break;
			}
			if (outcome === undefined) return undefined;
			return filter.negated ? !outcome : outcome;
		};
		POSTGREST_OBSERVED_TYPES = [
			"string",
			"integer",
			"decimal",
			"boolean",
			"array",
			"object"
		];
		postgrestObservedType = (value) => {
			if (value === undefined || value === null) return undefined;
			if (typeof value === "number") return Number.isInteger(value) ? "integer" : "decimal";
			if (typeof value === "string") return "string";
			if (typeof value === "boolean") return "boolean";
			return Array.isArray(value) ? "array" : "object";
		};
		POSTGREST_TYPE_REPRESENTATIVES = {
			string: "",
			integer: 0,
			decimal: .5,
			boolean: false,
			array: [],
			object: {}
		};
		supportsPostgrestFilter = (filter, fields, observedTypes = []) => {
			const types = new Set(observedTypes);
			for (const value of fields) {
				const type = postgrestObservedType(value);
				if (type !== undefined) types.add(type);
			}
			const known = [...types].map((type) => POSTGREST_TYPE_REPRESENTATIVES[type]);
			if (filter.operator === "is") return filter.value === "null" || known.length > 0 && known.every((value) => typeof value === "boolean");
			if (known.some((value) => typeof value === "number") && !known.some((value) => typeof value === "number" && !Number.isInteger(value)) && !("tokens" in filter)) {
				const targets = filter.operator === "in" ? filter.values : [filter.value];
				if (targets.some((value) => !/^[+-]?\d+$/u.test(value.trim()))) return false;
			}
			return known.length > 0 && known.every((value) => evaluatePostgrestFilter(filter, value) !== undefined);
		};
		parsePostgrestOrder = (value) => {
			const match = /^([A-Za-z_][A-Za-z0-9_]*)\.(asc|desc)(?:\.(nullsfirst|nullslast))?$/iu.exec(value);
			if (match === null) return undefined;
			const nullModifier = match[3]?.toLowerCase();
			return {
				column: match[1],
				descending: match[2].toLowerCase() === "desc",
				...nullModifier === "nullsfirst" ? { nulls: "first" } : nullModifier === "nullslast" ? { nulls: "last" } : {}
			};
		};
		pathSegments = (path) => {
			const parts = path.split("/");
			if (parts[0] === "") parts.shift();
			if (parts.at(-1) === "") parts.pop();
			return parts;
		};
		isPostgrestTablePath = (path) => {
			const segments = pathSegments(path);
			return segments.length === 3 && segments[0] === "rest" && segments[1] === "v1" && segments[2] !== "rpc";
		};
		isPostgrestRpcPath = (path) => {
			const segments = pathSegments(path);
			return segments.length === 4 && segments[0] === "rest" && segments[1] === "v1" && segments[2] === "rpc";
		};
		isSupabaseEdgeFunctionPath = (path) => {
			const segments = pathSegments(path);
			return segments.length >= 3 && segments[0] === "functions" && segments[1] === "v1";
		};
		isPostgrestNamedSegment = (literals, position) => {
			if (position === 2 && literals[0] === "rest" && literals[1] === "v1" && literals[2] !== "rpc") return true;
			if (position === 3 && literals[0] === "rest" && literals[1] === "v1" && literals[2] === "rpc") return true;
			if (position === 2 && literals[0] === "functions" && literals[1] === "v1") return true;
			return false;
		};
		postgrestFilterTargets = (query) => {
			if (query === undefined || query.length === 0) return [];
			const targets = [];
			for (const [parameter, rawValue] of iterateUrlQueryParameters(query)) {
				const parsed = parsePostgrestFilter(rawValue);
				if (parsed === undefined || parsed.negated) continue;
				if (parsed.operator === "eq") targets.push({
					parameter,
					operator: "eq",
					values: [parsed.value]
				});
				else if (parsed.operator === "in" && parsed.values.length > 0) targets.push({
					parameter,
					operator: "in",
					values: parsed.values
				});
			}
			return targets;
		};
	})))();
}

// dist/domain/analysisView/environmentManifestRules.js
var TEMPLATE_RULES, OPAQUE_TOKEN, VERSION_TOKEN, STOP_WORDS, SIBLING_VARIANCE_SEGMENT_LIMIT, SEGMENT_LIMITED_RULES, OPT_IN_RULES, param, partKey, withParts, earliest, mergeGroups, rebucket, templateAfterUidLiteral, literalNames, templateOpaqueTokens, literalAt, identifierLikeSiblings, optInParamAt, mergeLiteralSiblings, mergeSiblings, mergeSiblingPositions, mergeSiblingVariance, SIBLING_PAIR_MINIMUM, pairCandidate, mergePairBucket, mergeSiblingPairs, nameKey, prefixKey, isShared, sharedPositions, donorFor, sharedShape, mergePrefixVariance, withinSegmentLimit, applyTemplateRules;
function init_environmentManifestRules() {
	return (init_environmentManifestRules = __esmMin((() => {
		init_appendToMapList();
		init_unicodeCodePointOrder();
		init_environmentManifestSpelling();
		init_postgrestQuery();
		init_appendAll();
		TEMPLATE_RULES = [
			"after-uid-literal",
			"opaque-token",
			"sibling-variance",
			"sibling-pair-variance",
			"prefix-variance"
		];
		OPAQUE_TOKEN = /^(?=.*\d)(?=.*[a-z])[a-z0-9]{12,}$/u;
		VERSION_TOKEN = /^v\d/u;
		STOP_WORDS = new Set([
			"search",
			"settings",
			"errors",
			"list",
			"members",
			"versions",
			"health",
			"merged",
			"usage",
			"checks",
			"dto",
			"markdown"
		]);
		SIBLING_VARIANCE_SEGMENT_LIMIT = 32;
		SEGMENT_LIMITED_RULES = [
			"sibling-variance",
			"sibling-pair-variance",
			"prefix-variance"
		];
		OPT_IN_RULES = new Set(TEMPLATE_RULES);
		param = (rule, values) => ({
			kind: "param",
			rule,
			values: new Set(values)
		});
		partKey = (part) => part.kind === "literal" ? part.value : ["param", part.rule];
		withParts = (group, parts) => ({
			...group,
			parts
		});
		earliest = (groups) => groups.reduce((best, group) => (group.positions[0] ?? Infinity) < (best.positions[0] ?? Infinity) ? group : best);
		mergeGroups = (groups, shape) => {
			if (groups.length === 1) return groups[0];
			const primary = earliest(groups);
			return {
				method: primary.method,
				origin: primary.origin,
				api_surface_template: primary.api_surface_template,
				parts: shape.parts.map((part, index) => part.kind === "literal" ? part : {
					...part,
					values: new Set(groups.flatMap((group) => {
						const sibling = group.parts[index];
						if (sibling === undefined) return [];
						return sibling.kind === "param" ? [...sibling.values] : [sibling.value];
					}))
				}),
				positions: groups.flatMap((group) => group.positions).sort((left, right) => left - right),
				statuses: new Set(groups.flatMap((group) => [...group.statuses])),
				contentTypes: new Set(groups.flatMap((group) => [...group.contentTypes])),
				queryNames: new Set(groups.flatMap((group) => [...group.queryNames])),
				bodyShape: primary.bodyShape
			};
		};
		rebucket = (groups, keyOf = partKey, shapeOf = earliest) => {
			const buckets = new Map();
			for (const group of groups) {
				const key = compositeKey([
					group.method,
					group.origin,
					...group.parts.map(keyOf)
				]);
				appendToMapList(buckets, key, group);
			}
			return [...buckets.values()].map((bucket) => mergeGroups(bucket, shapeOf(bucket)));
		};
		templateAfterUidLiteral = (parts) => parts.map((part, index) => {
			const previous = parts[index - 1];
			return part.kind === "literal" && previous?.kind === "literal" && previous.value === "uid" && !STOP_WORDS.has(part.value) ? param("after-uid-literal", [part.value]) : part;
		});
		literalNames = (parts) => parts.map((part) => part.kind === "literal" ? part.value : undefined);
		templateOpaqueTokens = (parts) => {
			const literals = literalNames(parts);
			return parts.map((part, index) => part.kind === "literal" && OPAQUE_TOKEN.test(part.value) && !VERSION_TOKEN.test(part.value) && !isPostgrestNamedSegment(literals, index) ? param("opaque-token", [part.value]) : part);
		};
		literalAt = (group, position) => {
			const part = group.parts[position];
			return part?.kind === "literal" ? part.value : "";
		};
		identifierLikeSiblings = (literal, position) => {
			const eligible = new Set();
			const sampleParts = literal[0]?.parts;
			if (sampleParts !== undefined && isPostgrestNamedSegment(literalNames(sampleParts), position)) return eligible;
			const previous = sampleParts?.[position - 1];
			const plural = previous?.kind === "literal" && previous.value.endsWith("s");
			const hyphenated = [];
			for (const group of literal) {
				const value = literalAt(group, position);
				if (STOP_WORDS.has(value)) continue;
				if (/[\d:]/u.test(value)) eligible.add(group);
				if (plural && value.includes("-")) hyphenated.push(group);
			}
			if (hyphenated.length >= 3) for (const group of hyphenated) eligible.add(group);
			return eligible;
		};
		optInParamAt = (group, position) => {
			const part = group.parts[position];
			return part?.kind === "param" && OPT_IN_RULES.has(part.rule);
		};
		mergeLiteralSiblings = (literal, position) => {
			const eligible = identifierLikeSiblings(literal, position);
			if (eligible.size < 2) return [...literal];
			const groups = [...eligible];
			const first = earliest(groups);
			const shape = withParts(first, first.parts.map((part, index) => index === position ? param("sibling-variance", []) : part));
			return [mergeGroups(groups, shape), ...literal.filter((group) => !eligible.has(group))];
		};
		mergeSiblings = (bucket, position) => {
			if (bucket.length < 2) return [...bucket];
			const templated = bucket.filter((group) => group.parts[position]?.kind === "param");
			const literal = bucket.filter((group) => group.parts[position]?.kind === "literal");
			const targets = templated.filter((group) => optInParamAt(group, position));
			if (targets.length === 0) return [...templated, ...mergeLiteralSiblings(literal, position)];
			const target = earliest(targets);
			const foldable = new Set(literal.filter((group) => !STOP_WORDS.has(literalAt(group, position))));
			return [
				mergeGroups([target, ...foldable], target),
				...templated.filter((group) => group !== target),
				...literal.filter((group) => !foldable.has(group))
			];
		};
		mergeSiblingPositions = (groups, width, mergeBucket, eligible) => {
			let current = [...groups];
			const longest = Math.max(0, ...current.map((group) => group.parts.length));
			for (let position = 2; position + width <= longest; position += 1) {
				const buckets = new Map();
				const output = [];
				const end = position + width;
				for (const group of current) {
					if (end > group.parts.length || eligible?.(group, position) === false) {
						output.push(group);
						continue;
					}
					const key = compositeKey([
						group.method,
						group.origin,
						group.parts.length,
						...group.parts.map((part, index) => index >= position && index < end ? null : partKey(part))
					]);
					appendToMapList(buckets, key, group);
				}
				for (const bucket of buckets.values()) appendAll(output, mergeBucket(bucket, position));
				current = output;
			}
			return current;
		};
		mergeSiblingVariance = (groups) => mergeSiblingPositions(groups, 1, mergeSiblings);
		SIBLING_PAIR_MINIMUM = 3;
		pairCandidate = (group, position) => {
			const previous = group.parts[position - 1];
			const first = group.parts[position];
			const second = group.parts[position + 1];
			return previous?.kind === "literal" && previous.value.endsWith("s") && !STOP_WORDS.has(previous.value) && first?.kind === "literal" && second?.kind === "literal" && group.parts[position + 2]?.kind === "literal" && [first.value, second.value].every((value) => !STOP_WORDS.has(value) && !VERSION_TOKEN.test(value));
		};
		mergePairBucket = (bucket, position) => {
			const pairs = new Set(bucket.map((group) => compositeKey([literalAt(group, position), literalAt(group, position + 1)])));
			const firsts = new Set(bucket.map((group) => literalAt(group, position)));
			const seconds = new Set(bucket.map((group) => literalAt(group, position + 1)));
			if (pairs.size < 3 || firsts.size < 2 || seconds.size < 2) return [...bucket];
			const first = earliest(bucket);
			const shape = withParts(first, first.parts.map((part, index) => index === position || index === position + 1 ? {
				...param("sibling-pair-variance", []),
				pairRole: index === position ? "namespace" : "name"
			} : part));
			return [mergeGroups(bucket, shape)];
		};
		mergeSiblingPairs = (groups) => mergeSiblingPositions(groups, 2, mergePairBucket, pairCandidate);
		nameKey = (part) => part.kind === "literal" ? part.value : [
			"param",
			part.rule === "prefix-variance" ? part.sharedRule : part.rule,
			part.pairRole ?? null
		];
		prefixKey = (group, position) => compositeKey([group.origin, ...group.parts.slice(0, position).map(nameKey)]);
		isShared = (part) => part?.kind === "param" && part.rule !== "prefix-variance" && OPT_IN_RULES.has(part.rule);
		sharedPositions = (groups, position, inRecordOrder) => {
			const donors = new Map();
			for (const index of inRecordOrder) {
				const group = groups[index];
				const part = group.parts[position];
				if (!isShared(part)) continue;
				const key = prefixKey(group, position);
				const byRule = donors.get(key) ?? new Map();
				donors.set(key, byRule);
				const rule = compositeKey([nameKey(part)]);
				const known = byRule.get(rule);
				if (known === undefined) byRule.set(rule, {
					part,
					values: new Set(part.values)
				});
				else for (const value of part.values) known.values.add(value);
			}
			return new Map([...donors].map(([key, byRule]) => [key, [...byRule.values()].map((donor) => ({
				...donor,
				spelling: spellingSummary(donor.values)
			}))]));
		};
		donorFor = (value, donors) => value === "" || STOP_WORDS.has(value) || VERSION_TOKEN.test(value) ? undefined : donors.find((donor) => donor.values.has(value)) ?? donors.find((donor) => spelledLikeObserved(value, donor.spelling));
		sharedShape = (bucket) => {
			const first = earliest(bucket);
			return withParts(first, first.parts.map((part, index) => part.kind === "param" && part.rule === "prefix-variance" ? bucket.map((group) => group.parts[index]).find(isShared) ?? part : part));
		};
		mergePrefixVariance = (groups) => {
			let current = [...groups];
			const inRecordOrder = groups.map((_, index) => index).sort((left, right) => (groups[left].positions[0] ?? 0) - (groups[right].positions[0] ?? 0));
			const longest = groups.reduce((length, group) => Math.max(length, group.parts.length), 0);
			for (let position = 0; position < longest; position += 1) {
				const shared = sharedPositions(current, position, inRecordOrder);
				if (shared.size === 0) continue;
				current = current.map((group) => {
					const part = group.parts[position];
					const donors = part?.kind === "literal" ? shared.get(prefixKey(group, position)) : undefined;
					const known = part?.kind === "literal" && donors !== undefined ? donorFor(part.value, donors) : undefined;
					if (part?.kind !== "literal" || known === undefined) return group;
					const templated = {
						...known.part,
						rule: "prefix-variance",
						sharedRule: known.part.rule,
						values: new Set([part.value])
					};
					return withParts(group, group.parts.map((other, index) => index === position ? templated : other));
				});
			}
			return rebucket(current, nameKey, sharedShape);
		};
		withinSegmentLimit = (groups, pass) => [...pass(groups.filter((group) => group.parts.length <= 32)), ...groups.filter((group) => group.parts.length > 32)];
		applyTemplateRules = (groups, rules) => {
			let current = [...groups];
			if (rules.has("after-uid-literal")) current = current.map((group) => withParts(group, templateAfterUidLiteral(group.parts)));
			if (rules.has("opaque-token")) current = current.map((group) => withParts(group, templateOpaqueTokens(group.parts)));
			current = rebucket(current);
			if (rules.has("sibling-pair-variance")) current = withinSegmentLimit(current, mergeSiblingPairs);
			if (rules.has("sibling-variance")) current = withinSegmentLimit(current, mergeSiblingVariance);
			if (rules.has("prefix-variance")) current = withinSegmentLimit(current, mergePrefixVariance);
			return current;
		};
	})))();
}

export { POSTGREST_OBSERVED_TYPES, SEGMENT_LIMITED_RULES, TEMPLATE_RULES, VERSION_TOKEN, applyTemplateRules, evaluatePostgrestFilter, identifierCharacterClasses, init_environmentManifestRules, init_environmentManifestSpelling, init_postgrestQuery, isPostgrestRpcPath, isPostgrestTablePath, isSupabaseEdgeFunctionPath, parsePostgrestFilter, parsePostgrestOrder, postgrestFilterTargets, postgrestObservedType, supportsPostgrestFilter };