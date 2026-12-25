import { appendToMapList } from "../appendToMapList.js";
import { uniqueSorted } from "../canonicalOrdering.js";
import { compareUnicodeCodePoints as compare } from "../unicodeCodePointOrder.js";
import { literalSubstringPredicate } from "../analysisSearch.js";
import { directionOf, orderRole } from "./environmentStateOrderParameters.js";
import { evaluatePostgrestFilter, parsePostgrestFilter, parsePostgrestOrder, supportsPostgrestFilter, } from "./postgrestQuery.js";
import { ownMember, isObject, recordedItemCount, formatItemCount, renderStateList, scalarText, } from "./environmentStateRules.js";
import { counterAt, withCounter } from "./environmentStateCounters.js";
const LIMIT = new Set([
    "count",
    "itemsperpage",
    "limit",
    "max_results",
    "maxresults",
    "maxsize",
    "page_size",
    "pagesize",
    "per_page",
    "perpage",
    "size",
    "take",
]);
const OFFSET = new Set(["_start", "offset", "skip", "start"]);
const SEARCH = new Set([
    "keyword",
    "keywords",
    "q",
    "query",
    "search",
    "search_term",
    "searchterm",
    "term",
]);
const IDENTIFYING = ["id", "slug", "name"];
const MAX_COMBINATIONS = 256;
const MAX_QUERY_NAMES = 12;
const plainSearch = (value) => !/[:#"()[\]{}<>|*?\\]/u.test(value) &&
    !/(?:^|\s)(?:AND|OR|NOT)(?:\s|$)/u.test(value) &&
    !/(?:^|\s)[+-]\S/u.test(value);
const textOf = (value) => typeof value === "boolean" ? String(value) : scalarText(value);
const holds = (field, value) => {
    const names = (item) => isObject(item) &&
        IDENTIFYING.some((key) => textOf(ownMember(item, key)) === value);
    return Array.isArray(field)
        ? field.some((item) => textOf(item) === value || names(item))
        : textOf(field) === value || names(field);
};
const contains = (fields, term) => {
    if (term === "")
        return () => true;
    const matches = literalSubstringPredicate(term, false);
    return (entity) => fields.some((field) => {
        const value = ownMember(entity.fields, field);
        return typeof value === "string" && matches(value);
    });
};
const normalized = (name) => name.toLowerCase().replace(/[^a-z0-9]/gu, "");
const sortKey = (value, names) => {
    const field = (spelled) => {
        if (names.includes(spelled))
            return spelled;
        const found = names.filter((name) => normalized(name) === normalized(spelled));
        return found.length === 1 ? found[0] : undefined;
    };
    if (names.includes(value))
        return { field: value, descending: false };
    if (value.startsWith("-")) {
        const named = field(value.slice(1));
        return named === undefined ? undefined : { field: named, descending: true };
    }
    const whole = field(value);
    if (whole !== undefined)
        return { field: whole, descending: false };
    const postgrestOrder = parsePostgrestOrder(value);
    if (postgrestOrder !== undefined) {
        const named = field(postgrestOrder.column);
        if (named !== undefined)
            return {
                field: named,
                descending: postgrestOrder.descending,
                ...(postgrestOrder.nulls === undefined
                    ? {}
                    : { nulls: postgrestOrder.nulls }),
            };
    }
    const suffixed = /^(.+?)[\s:_-](asc|desc)$/iu.exec(value);
    const named = suffixed === null ? undefined : field(suffixed[1]);
    return named === undefined
        ? undefined
        : { field: named, descending: suffixed[2].toLowerCase() === "desc" };
};
const ascending = (left, right) => {
    const absent = (value) => value === undefined || value === null;
    if (absent(left) || absent(right))
        return absent(left) ? (absent(right) ? 0 : 1) : -1;
    if (typeof left === "number" && typeof right === "number")
        return left - right;
    const a = textOf(left) ?? JSON.stringify(left);
    const b = textOf(right) ?? JSON.stringify(right);
    return compare(a.toLowerCase(), b.toLowerCase());
};
const compareSortValues = (left, right, descending, nulls) => {
    const absentLeft = left === undefined || left === null;
    const absentRight = right === undefined || right === null;
    if (absentLeft || absentRight) {
        if (absentLeft && absentRight)
            return 0;
        const effectiveNulls = nulls ?? (descending ? "first" : "last");
        return absentLeft
            ? effectiveNulls === "first"
                ? -1
                : 1
            : effectiveNulls === "first"
                ? 1
                : -1;
    }
    return (descending ? -1 : 1) * ascending(left, right);
};
const integer = (value) => {
    const number = Number(value);
    return /^-?\d+$/u.test(value) && Number.isSafeInteger(number)
        ? number
        : undefined;
};
const PAGING_ROLES = new Set(["sort", "direction", "limit", "offset", "page"]);
const readCall = (parameters, values) => {
    const call = { selections: [], postgrestFilters: [], offset: 0 };
    const taken = new Set();
    for (const [name, value] of values) {
        const parameter = Object.hasOwn(parameters, name)
            ? parameters[name]
            : undefined;
        const number = integer(value);
        if (parameter === undefined || taken.has(parameter.role))
            return undefined;
        if (PAGING_ROLES.has(parameter.role))
            taken.add(parameter.role);
        if (parameter.role === "filter") {
            if (parameter.syntax === "postgrest") {
                const parsed = parsePostgrestFilter(value);
                if (parsed === undefined)
                    return undefined;
                call.postgrestFilters.push({
                    field: parameter.field,
                    filter: parsed,
                    observedTypes: parameter.observed_types ?? [],
                });
                call.selections.push((entity) => evaluatePostgrestFilter(parsed, ownMember(entity.fields, parameter.field)) === true);
            }
            else {
                call.selections.push((entity) => holds(ownMember(entity.fields, parameter.field), value));
            }
        }
        else if (parameter.role === "search") {
            if (!plainSearch(value))
                return undefined;
            call.selections.push(contains(parameter.fields, value));
        }
        else if (parameter.role === "sort") {
            call.sort = value;
            call.sortSyntax = parameter.syntax;
        }
        else if (parameter.role === "direction") {
            const direction = directionOf(value);
            if (direction === undefined)
                return undefined;
            call.direction = direction;
        }
        else if (parameter.role === "inert") {
            if (!parameter.values.includes(value))
                return undefined;
        }
        else if (number === undefined)
            return undefined;
        else if (parameter.role === "limit")
            call.limit = number > 0 ? number : undefined;
        else if (parameter.role === "offset" && number >= 0)
            call.offset = number;
        else if (parameter.role === "page" && number >= parameter.first)
            call.page = { index: number, first: parameter.first };
        else
            return undefined;
    }
    return call.direction !== undefined && call.sort === undefined
        ? undefined
        : call;
};
const sorted = (matched, entities, call) => {
    if (call.sort === undefined || matched.length === 0)
        return { entities: matched, positional: "all" };
    const names = new Set();
    for (const entity of entities)
        for (const name of Object.keys(entity.fields))
            names.add(name);
    const order = call.sortSyntax === "postgrest"
        ? parsePostgrestOrder(call.sort)
        : undefined;
    const key = call.sortSyntax === "postgrest"
        ? order !== undefined && names.has(order.column)
            ? {
                field: order.column,
                descending: order.descending,
                ...(order.nulls === undefined ? {} : { nulls: order.nulls }),
            }
            : undefined
        : sortKey(call.sort, [...names]);
    if (key === undefined)
        return undefined;
    if (call.sortSyntax === "postgrest" &&
        entities.some((entity) => {
            const value = ownMember(entity.fields, key.field);
            return value !== undefined && value !== null && typeof value !== "number";
        }))
        return undefined;
    const descending = call.direction === undefined ? key.descending : call.direction === "desc";
    matched.sort((left, right) => compareSortValues(ownMember(left.fields, key.field), ownMember(right.fields, key.field), descending, key.nulls));
    const tied = (left, right) => left !== undefined &&
        right !== undefined &&
        compareSortValues(ownMember(left.fields, key.field), ownMember(right.fields, key.field), descending, key.nulls) === 0;
    return {
        entities: matched,
        positional: matched.filter((entity, index) => tied(matched[index - 1], entity) || tied(entity, matched[index + 1])),
    };
};
export const evaluateQuery = (parameters, values, entities) => {
    const call = readCall(parameters, values);
    if (call === undefined)
        return undefined;
    for (const { field, filter, observedTypes } of call.postgrestFilters)
        if (!supportsPostgrestFilter(filter, entities.map((entity) => ownMember(entity.fields, field)), observedTypes))
            return undefined;
    const selection = sorted(entities.filter((entity) => call.selections.every((selects) => selects(entity))), entities, call);
    if (selection === undefined)
        return undefined;
    const matched = selection.entities;
    let { offset } = call;
    const { limit, page } = call;
    if (page !== undefined && page.index > page.first) {
        if (limit === undefined)
            return undefined;
        offset += (page.index - page.first) * limit;
    }
    return {
        page: matched.slice(offset, limit === undefined ? undefined : offset + limit),
        total: matched.length,
        positional: selection.positional,
    };
};
export const answerQuery = (query, values, entities) => {
    const result = evaluateQuery(query.parameters, values, entities);
    return result === undefined
        ? undefined
        : {
            ...result,
            whole: result.page.length === result.total &&
                [...values.keys()].every((name) => PAGING_ROLES.has(query.parameters[name].role)),
        };
};
const filterFields = (items, name, value, preferPostgrest = false) => {
    if (items.length === 0)
        return [];
    const byNameSimilarity = (left, right) => Number(normalized(right) === normalized(name)) -
        Number(normalized(left) === normalized(name));
    const literal = Object.keys(items[0])
        .filter((field) => items.every((item) => holds(ownMember(item, field), value)))
        .sort(byNameSimilarity)
        .slice(0, 4)
        .map((field) => ({ field }));
    const postgrest = parsePostgrestFilter(value);
    const operators = postgrest === undefined
        ? []
        : Object.keys(items[0])
            .filter((field) => items.every((item) => evaluatePostgrestFilter(postgrest, ownMember(item, field)) ===
            true))
            .sort(byNameSimilarity)
            .slice(0, 4)
            .map((field) => ({ field, syntax: "postgrest" }));
    return preferPostgrest
        ? [...operators, ...literal]
        : [...literal, ...operators];
};
const isUrl = (value) => /^[a-z][a-z0-9+.-]*:\/\//iu.test(value);
const searchFields = (items, term) => {
    if (term === "")
        return [];
    const matchesTerm = literalSubstringPredicate(term, false);
    const fields = new Set();
    for (const item of items) {
        const matching = Object.keys(item).filter((field) => {
            const value = item[field];
            return typeof value === "string" && matchesTerm(value);
        });
        const plain = matching.filter((field) => !isUrl(item[field]));
        for (const field of plain.length > 0 ? plain : matching)
            fields.add(field);
    }
    return [...fields].sort(compare);
};
const choicesFor = (name, value, items, preferPostgrest = false) => {
    const key = name.toLowerCase();
    const choices = [];
    const number = integer(value);
    if (((LIMIT.has(key) || OFFSET.has(key) || key === "page") &&
        (number === undefined ||
            ((OFFSET.has(key) || key === "page") && number < 0))) ||
        (SEARCH.has(key) && !plainSearch(value)))
        return [];
    const order = orderRole(name, value);
    if (order !== undefined) {
        if (order === "none")
            return [];
        if (order === "sort" && preferPostgrest)
            return parsePostgrestOrder(value) === undefined
                ? []
                : [{ role: "sort", syntax: "postgrest" }];
        return [{ role: order }];
    }
    if (LIMIT.has(key))
        choices.push({ role: "limit" });
    else if (OFFSET.has(key))
        choices.push({ role: "offset" });
    else if (key === "page")
        choices.push({ role: "page", first: 1 }, { role: "page", first: 0 });
    else if (SEARCH.has(key)) {
        const fields = searchFields(items, value);
        if (fields.length > 0)
            choices.push({ role: "search", fields });
    }
    if (choices.length === 0 || SEARCH.has(key))
        for (const candidate of filterFields(items, name, value, preferPostgrest))
            choices.push(candidate.syntax === undefined
                ? { role: "filter", field: candidate.field }
                : {
                    role: "filter",
                    field: candidate.field,
                    syntax: candidate.syntax,
                });
    choices.push({ role: "inert", values: [value] });
    return choices;
};
export const lineChoices = (values, items, preferPostgrest = false) => values.size > MAX_QUERY_NAMES
    ? []
    : [...values].map(([name, value]) => [
        name,
        choicesFor(name, value, items, preferPostgrest),
    ]);
const listsAsRecorded = (line, parameters) => {
    const result = evaluateQuery(parameters, line.values, line.entities);
    return (result !== undefined &&
        result.page.length === line.listed.length &&
        result.page.every((entity, index) => entity.id === line.listed[index]));
};
const withoutIdleFilters = (line, chosen) => Object.fromEntries(Object.entries(chosen).map(([name, role]) => {
    const value = line.values.get(name);
    if (role.role !== "filter")
        return [name, role];
    if (role.syntax === "postgrest") {
        const parsed = parsePostgrestFilter(value);
        if (parsed !== undefined && namedLike(role.field, name))
            return [name, role];
        return parsed !== undefined &&
            line.entities.every((entity) => evaluatePostgrestFilter(parsed, ownMember(entity.fields, role.field)) === true)
            ? [name, { role: "inert", values: [value] }]
            : [name, role];
    }
    return line.entities.every((entity) => holds(ownMember(entity.fields, role.field), value))
        ? [name, { role: "inert", values: [value] }]
        : [name, role];
}));
export const explainLine = (line) => {
    const options = line.choices;
    let tried = 0;
    const search = (index, chosen) => {
        if (index === options.length) {
            tried += 1;
            return listsAsRecorded(line, chosen)
                ? withoutIdleFilters(line, chosen)
                : undefined;
        }
        const [name, choices] = options[index];
        for (const choice of choices) {
            if (tried >= MAX_COMBINATIONS)
                return undefined;
            const found = search(index + 1, { ...chosen, [name]: choice });
            if (found !== undefined)
                return found;
        }
        return undefined;
    };
    const found = search(0, {});
    if (found === undefined)
        return undefined;
    for (const [name, role] of Object.entries(found)) {
        if (role.role !== "page")
            continue;
        for (const candidate of line.choices.find(([key]) => key === name)?.[1] ??
            []) {
            if (candidate.role !== "page" || candidate.first === role.first)
                continue;
            if (tried >= MAX_COMBINATIONS)
                return undefined;
            tried++;
            if (listsAsRecorded(line, { ...found, [name]: candidate }))
                return undefined;
        }
    }
    return found;
};
const mergeRoles = (explained) => {
    const roles = new Map();
    for (const parameters of explained)
        for (const [name, role] of Object.entries(parameters)) {
            appendToMapList(roles, name, role);
        }
    const merged = [];
    for (const [name, seen] of roles) {
        if (seen.every((role) => role.role === "inert")) {
            merged.push([
                name,
                {
                    role: "inert",
                    values: uniqueSorted(seen.flatMap((role) => role.values)),
                },
            ]);
            continue;
        }
        const active = seen.filter((role) => role.role !== "inert");
        const [first] = active;
        if (first.role === "search") {
            if (active.every((role) => role.role === "search"))
                merged.push([
                    name,
                    {
                        role: "search",
                        fields: uniqueSorted(active.flatMap((role) => role.fields)),
                    },
                ]);
            continue;
        }
        const firstJson = JSON.stringify(first);
        if (active.every((role) => JSON.stringify(role) === firstJson))
            merged.push([name, first]);
    }
    return Object.fromEntries(merged);
};
const namedLike = (field, name) => {
    const [left, right] = [normalized(field), normalized(name)];
    return left === right || right === `${left}id` || left === `${right}id`;
};
const trustedRoles = (parameters, explained) => Object.fromEntries(Object.entries(parameters).filter(([name, role]) => {
    if (role.role !== "filter" || namedLike(role.field, name))
        return true;
    const values = new Set(explained
        .filter((entry) => ownMember(entry.parameters, name)?.role === "filter")
        .map((entry) => entry.line.values.get(name)));
    return values.size >= 2;
}));
export const learnQuery = (lines) => {
    const explained = lines.flatMap((line) => {
        const parameters = explainLine(line);
        return parameters === undefined ? [] : [{ line, parameters }];
    });
    if (explained.length === 0)
        return undefined;
    const parameters = trustedRoles(mergeRoles(explained.map((entry) => entry.parameters)), explained);
    const record_ordinals = lines
        .filter((line) => listsAsRecorded(line, parameters))
        .map((line) => line.ordinal);
    return record_ordinals.length === 0
        ? undefined
        : { parameters, record_ordinals };
};
export const queryTotalCount = (value) => {
    const count = recordedItemCount(value);
    return count !== undefined &&
        (typeof value !== "string" || String(count) === value)
        ? count
        : undefined;
};
export const renderQueryList = (view, base, items, total) => view.query.totals.reduce((body, name) => {
    const recorded = counterAt(base, name);
    return queryTotalCount(recorded) === undefined
        ? body
        : withCounter(body, name, formatItemCount(total, recorded));
}, renderStateList(view, base, items, total === items.length));
