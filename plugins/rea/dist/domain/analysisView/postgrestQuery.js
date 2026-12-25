import { equalJsonValues } from "../jsonValue.js";
import { iterateUrlQueryParameters } from "../recordedTransportUrl.js";
export const parsePostgrestInValues = (inner) => {
    if (inner.length === 0)
        return [];
    const values = [];
    let index = 0;
    while (index <= inner.length) {
        if (inner[index] === '"') {
            index += 1;
            let current = "";
            let closed = false;
            while (index < inner.length) {
                const ch = inner[index];
                if (ch === "\\" && index + 1 < inner.length) {
                    current += inner[index + 1];
                    index += 2;
                }
                else if (ch === '"') {
                    if (inner[index + 1] === '"') {
                        current += '"';
                        index += 2;
                    }
                    else {
                        index += 1;
                        closed = true;
                        break;
                    }
                }
                else {
                    current += ch;
                    index += 1;
                }
            }
            if (!closed)
                return undefined;
            values.push(current);
            if (index === inner.length)
                break;
            if (inner[index] !== ",")
                return undefined;
            index += 1;
        }
        else {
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
export const parsePostgrestFilter = (raw) => {
    const negated = raw.startsWith("not.");
    const expr = negated ? raw.slice(4) : raw;
    const dot = expr.indexOf(".");
    if (dot <= 0)
        return undefined;
    const op = expr.slice(0, dot);
    const rest = expr.slice(dot + 1);
    if (op === "eq" || op === "neq")
        return { operator: op, value: rest, negated };
    if (op === "in") {
        if (!rest.startsWith("(") || !rest.endsWith(")"))
            return undefined;
        const values = parsePostgrestInValues(rest.slice(1, -1));
        return values === undefined
            ? undefined
            : { operator: "in", values, negated };
    }
    if (op === "is") {
        const lower = rest.toLowerCase();
        if (lower === "null" ||
            lower === "true" ||
            lower === "false" ||
            lower === "unknown")
            return { operator: "is", value: lower, negated };
        return undefined;
    }
    if (op === "gt" || op === "gte" || op === "lt" || op === "lte") {
        if (rest.length === 0)
            return undefined;
        return { operator: op, value: rest, negated };
    }
    if (op === "like" || op === "ilike") {
        const tokens = parseLikePattern(rest, op === "ilike");
        return tokens === undefined ? undefined : { operator: op, tokens, negated };
    }
    return undefined;
};
const parseLikePattern = (pattern, caseInsensitive) => {
    const normalized = pattern.replaceAll("*", "%");
    const characters = Array.from(caseInsensitive ? normalized.toLowerCase() : normalized);
    const tokens = [];
    for (let i = 0; i < characters.length; i += 1) {
        const character = characters[i];
        if (character === "\\") {
            const escaped = characters[++i];
            if (escaped === undefined)
                return undefined;
            tokens.push({ kind: "literal", value: escaped });
        }
        else if (character === "%") {
            if (tokens.at(-1)?.kind !== "many")
                tokens.push({ kind: "many" });
        }
        else if (character === "_") {
            tokens.push({ kind: "one" });
        }
        else {
            tokens.push({ kind: "literal", value: character });
        }
    }
    return tokens;
};
const matchesLikePattern = (text, tokens, caseInsensitive) => {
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
        }
        else if (token?.kind === "one" ||
            (token?.kind === "literal" && token.value === source[si])) {
            si += 1;
            pi += 1;
        }
        else if (starPi !== -1) {
            pi = starPi + 1;
            si = ++starSi;
        }
        else {
            return false;
        }
    }
    while (tokens[pi]?.kind === "many")
        pi += 1;
    return pi === tokens.length;
};
const parseCanonicalDecimal = (raw) => {
    const match = /^([+-]?)(?:(\d+)(?:\.(\d*))?|\.(\d+))(?:[eE]([+-]?\d+))?$/u.exec(raw.trim());
    if (match === null)
        return undefined;
    const intPart = match[2] ?? "";
    const fracPart = match[3] ?? match[4] ?? "";
    const exp = match[5] === undefined ? 0 : Number.parseInt(match[5], 10);
    if (!Number.isSafeInteger(exp))
        return undefined;
    const allDigits = `${intPart}${fracPart}`;
    const firstNonZero = allDigits.search(/[1-9]/u);
    if (firstNonZero === -1)
        return { sign: 0, normExp: 0, sigDigits: "0" };
    let lastNonZero = allDigits.length - 1;
    while (lastNonZero > firstNonZero && allDigits[lastNonZero] === "0") {
        lastNonZero -= 1;
    }
    const normExp = intPart.length - 1 - firstNonZero + exp;
    if (!Number.isSafeInteger(normExp))
        return undefined;
    return {
        sign: match[1] === "-" ? -1 : 1,
        normExp,
        sigDigits: allDigits.slice(firstNonZero, lastNonZero + 1),
    };
};
const compareCanonicalDecimals = (left, right) => {
    if (left.sign !== right.sign)
        return left.sign - right.sign;
    if (left.sign === 0)
        return 0;
    if (left.normExp !== right.normExp) {
        return (left.normExp - right.normExp) * left.sign;
    }
    if (left.sigDigits === right.sigDigits)
        return 0;
    return (left.sigDigits < right.sigDigits ? -1 : 1) * left.sign;
};
const compareOrderValues = (field, rawTarget) => {
    if (field === undefined || field === null)
        return undefined;
    if (typeof field === "number") {
        const left = parseCanonicalDecimal(String(field));
        const right = parseCanonicalDecimal(rawTarget);
        return left === undefined || right === undefined
            ? undefined
            : compareCanonicalDecimals(left, right);
    }
    if (typeof field === "string")
        return undefined;
    return undefined;
};
const isScalar = (value) => typeof value === "string" ||
    typeof value === "number" ||
    typeof value === "boolean";
const postgrestValueEquals = (field, rawTarget) => {
    if (typeof field === "number") {
        const compared = compareOrderValues(field, rawTarget);
        return compared === undefined ? undefined : compared === 0;
    }
    if (typeof field === "boolean" && !["true", "false"].includes(rawTarget))
        return undefined;
    if (isScalar(field))
        return String(field) === rawTarget;
    const trimmed = rawTarget.trim();
    if (!trimmed.startsWith("[") && !trimmed.startsWith("{"))
        return undefined;
    try {
        const parsed = JSON.parse(trimmed);
        return equalJsonValues(field, parsed);
    }
    catch {
        return undefined;
    }
};
export const evaluatePostgrestFilter = (filter, field) => {
    if (filter.operator === "is") {
        if (filter.value !== "null" &&
            field !== undefined &&
            field !== null &&
            typeof field !== "boolean")
            return undefined;
        const matched = filter.value === "null" || filter.value === "unknown"
            ? field === null || field === undefined
            : filter.value === "true"
                ? field === true
                : field === false;
        return filter.negated ? !matched : matched;
    }
    if (field === undefined || field === null)
        return false;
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
            outcome = matches.includes(undefined)
                ? undefined
                : matches.includes(true);
            break;
        }
        case "gt":
        case "gte":
        case "lt":
        case "lte": {
            const order = compareOrderValues(field, filter.value);
            if (order === undefined)
                outcome = undefined;
            else if (filter.operator === "gt")
                outcome = order > 0;
            else if (filter.operator === "gte")
                outcome = order >= 0;
            else if (filter.operator === "lt")
                outcome = order < 0;
            else
                outcome = order <= 0;
            break;
        }
        case "like":
        case "ilike":
            outcome =
                typeof field === "string"
                    ? matchesLikePattern(field, filter.tokens, filter.operator === "ilike")
                    : undefined;
            break;
    }
    if (outcome === undefined)
        return undefined;
    return filter.negated ? !outcome : outcome;
};
export const POSTGREST_OBSERVED_TYPES = [
    "string",
    "integer",
    "decimal",
    "boolean",
    "array",
    "object",
];
export const postgrestObservedType = (value) => {
    if (value === undefined || value === null)
        return undefined;
    if (typeof value === "number")
        return Number.isInteger(value) ? "integer" : "decimal";
    if (typeof value === "string")
        return "string";
    if (typeof value === "boolean")
        return "boolean";
    return Array.isArray(value) ? "array" : "object";
};
const POSTGREST_TYPE_REPRESENTATIVES = {
    string: "",
    integer: 0,
    decimal: 0.5,
    boolean: false,
    array: [],
    object: {},
};
export const supportsPostgrestFilter = (filter, fields, observedTypes = []) => {
    const types = new Set(observedTypes);
    for (const value of fields) {
        const type = postgrestObservedType(value);
        if (type !== undefined)
            types.add(type);
    }
    const known = [...types].map((type) => POSTGREST_TYPE_REPRESENTATIVES[type]);
    if (filter.operator === "is")
        return (filter.value === "null" ||
            (known.length > 0 && known.every((value) => typeof value === "boolean")));
    if (known.some((value) => typeof value === "number") &&
        !known.some((value) => typeof value === "number" && !Number.isInteger(value)) &&
        !("tokens" in filter)) {
        const targets = filter.operator === "in" ? filter.values : [filter.value];
        if (targets.some((value) => !/^[+-]?\d+$/u.test(value.trim())))
            return false;
    }
    return (known.length > 0 &&
        known.every((value) => evaluatePostgrestFilter(filter, value) !== undefined));
};
export const parsePostgrestOrder = (value) => {
    const match = /^([A-Za-z_][A-Za-z0-9_]*)\.(asc|desc)(?:\.(nullsfirst|nullslast))?$/iu.exec(value);
    if (match === null)
        return undefined;
    const nullModifier = match[3]?.toLowerCase();
    return {
        column: match[1],
        descending: match[2].toLowerCase() === "desc",
        ...(nullModifier === "nullsfirst"
            ? { nulls: "first" }
            : nullModifier === "nullslast"
                ? { nulls: "last" }
                : {}),
    };
};
const pathSegments = (path) => {
    const parts = path.split("/");
    if (parts[0] === "")
        parts.shift();
    if (parts.at(-1) === "")
        parts.pop();
    return parts;
};
export const isPostgrestTablePath = (path) => {
    const segments = pathSegments(path);
    return (segments.length === 3 &&
        segments[0] === "rest" &&
        segments[1] === "v1" &&
        segments[2] !== "rpc");
};
export const isPostgrestRpcPath = (path) => {
    const segments = pathSegments(path);
    return (segments.length === 4 &&
        segments[0] === "rest" &&
        segments[1] === "v1" &&
        segments[2] === "rpc");
};
export const isSupabaseEdgeFunctionPath = (path) => {
    const segments = pathSegments(path);
    return (segments.length >= 3 && segments[0] === "functions" && segments[1] === "v1");
};
export const isPostgrestNamedSegment = (literals, position) => {
    if (position === 2 &&
        literals[0] === "rest" &&
        literals[1] === "v1" &&
        literals[2] !== "rpc")
        return true;
    if (position === 3 &&
        literals[0] === "rest" &&
        literals[1] === "v1" &&
        literals[2] === "rpc")
        return true;
    if (position === 2 && literals[0] === "functions" && literals[1] === "v1")
        return true;
    return false;
};
export const postgrestFilterTargets = (query) => {
    if (query === undefined || query.length === 0)
        return [];
    const targets = [];
    for (const [parameter, rawValue] of iterateUrlQueryParameters(query)) {
        const parsed = parsePostgrestFilter(rawValue);
        if (parsed === undefined || parsed.negated)
            continue;
        if (parsed.operator === "eq")
            targets.push({ parameter, operator: "eq", values: [parsed.value] });
        else if (parsed.operator === "in" && parsed.values.length > 0)
            targets.push({ parameter, operator: "in", values: parsed.values });
    }
    return targets;
};
