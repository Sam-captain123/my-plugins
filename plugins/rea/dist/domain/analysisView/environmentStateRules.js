import { appendToMapList } from "../appendToMapList.js";
import { isSuccessfulHttpStatus } from "../httpResponseStatus.js";
import { isRecord } from "../../kernel/isRecord.js";
import { escapeJsonPointerToken, jsonPointerTokens } from "../jsonPointer.js";
import { iterateUrlQueryParameters, parseUrlQueryParameterNames, } from "../recordedTransportUrl.js";
import { compareUnicodeCodePoints } from "../unicodeCodePointOrder.js";
import { equalJsonValues as same } from "../jsonValue.js";
import { respellClock, } from "../environment/environmentStateWriteValues.js";
import { ENTRY_BYTES, textBytes } from "./webNetworkRouteTemplates.js";
import { counterAt, withCounter } from "./environmentStateCounters.js";
export const requestLine = (record) => record.path + (record.query ?? "");
export const requestJson = (body) => body.kind === "json" ? body.value : undefined;
export const STATE_BODY_LIMIT_BYTES = 256 * 1024;
export const isProjectionParameter = (name) => {
    const lower = name.toLowerCase();
    return (lower === "fields" ||
        lower.startsWith("fields[") ||
        lower === "select" ||
        lower === "$select");
};
export const projectsFields = (query) => {
    for (const name of parseUrlQueryParameterNames(query ?? ""))
        if (isProjectionParameter(name))
            return true;
    return false;
};
export const selectsSomeFields = (query) => {
    for (const [name, value] of iterateUrlQueryParameters(query ?? ""))
        if (isProjectionParameter(name) && value !== "*")
            return true;
    return false;
};
export const DELETED_FLAGS = ["deleted", "isDeleted", "is_deleted"];
export const deletedFlag = (object) => isObject(object)
    ? DELETED_FLAGS.find((name) => ownMember(object, name) === true)
    : undefined;
export const markedDeleted = (object) => deletedFlag(object) !== undefined;
export const listsIds = (value, items, field) => Array.isArray(value) &&
    value.length === items.length &&
    items.every((item, index) => {
        const id = ownMember(item, field);
        return id !== undefined && same(value[index], id);
    });
export const listsAll = (view, ordinal) => view.membership === "all" ||
    (view.all_record_ordinals?.includes(ordinal) ?? false);
export const allLines = (view) => view.membership === "all"
    ? view.checked_record_ordinals
    : (view.all_record_ordinals ?? []);
const WRITE_METHODS = new Set(["POST", "PUT", "PATCH", "DELETE"]);
export const isSafeHttpMethod = (method) => method === "GET" ||
    method === "HEAD" ||
    method === "OPTIONS" ||
    method === "TRACE";
export const QUERY_SEGMENTS = new Set([
    "search",
    "query",
    "list",
    "find",
    "fuzzy",
    "lookup",
    "count",
    "aggregate",
    "stats",
    "_search",
    "_count",
    "_msearch",
]);
export const IDENTITY_NAMES = [
    "id",
    "uid",
    "uuid",
    "_id",
    "ID",
    "UID",
    "Id",
    "guid",
    "key",
    "slug",
    "name",
];
const VERSION_SEGMENT = /^v\d+(?:\.\d+)*$/u;
export const segmentsOf = (path) => {
    const segments = path.split("/");
    if (segments[0] === "")
        segments.shift();
    if (segments.at(-1) === "")
        segments.pop();
    return segments;
};
export const isParam = (segment) => segment.startsWith("{") && segment.endsWith("}");
export const isObject = (value) => isRecord(value);
export const scalarText = (value) => typeof value === "string"
    ? value
    : typeof value === "number"
        ? String(value)
        : undefined;
export const ownMember = (object, member) => object !== undefined && Object.hasOwn(object, member)
    ? object[member]
    : undefined;
export const setOwnMember = (object, member, value) => {
    Object.defineProperty(object, member, {
        value,
        enumerable: true,
        configurable: true,
        writable: true,
    });
};
export { same };
export const decodedSegment = (segment) => {
    try {
        return decodeURIComponent(segment);
    }
    catch {
        return segment;
    }
};
export const pathSegmentMatches = (segment, value) => segment === value ||
    decodedSegment(segment) === value ||
    decodedSegment(value) === segment;
export const collectionMatch = (collection, segments) => {
    const held = segmentsOf(collection);
    if (held.length !== segments.length)
        return undefined;
    let verbatim = 0;
    for (const [index, { text, supplied }] of segments.entries()) {
        const segment = held[index];
        if (supplied ? !pathSegmentMatches(segment, text) : segment !== text)
            return undefined;
        if (supplied && segment === text)
            verbatim += 1;
    }
    return verbatim;
};
export const selectedCollection = (segments, candidates) => {
    let chosen;
    let verbatim = -1;
    for (const collection of candidates) {
        const matched = collectionMatch(collection, segments);
        if (matched !== undefined && matched > verbatim) {
            chosen = collection;
            verbatim = matched;
        }
    }
    return (chosen ??
        `/${segments
            .map(({ text, supplied }) => (supplied ? encodeURIComponent(text) : text))
            .join("/")}`);
};
export const lastSegmentValue = (path) => decodedSegment(segmentsOf(path).at(-1) ?? "");
export const normalizedPath = (path) => `/${segmentsOf(path).join("/")}`;
export const collectionPathOf = (record, item) => item
    ? `/${segmentsOf(record.path).slice(0, -1).join("/")}`
    : normalizedPath(record.path);
export const isQueryPost = (method, path) => method === "POST" &&
    segmentsOf(path).some((segment) => QUERY_SEGMENTS.has(segment.toLowerCase()));
export const changesState = (method, path) => WRITE_METHODS.has(method) && !isQueryPost(method, path);
export const succeeded = (record) => isSuccessfulHttpStatus(record.status);
export const isStateWrite = (record) => changesState(record.method, record.path) &&
    (record.status === null || (record.status >= 200 && record.status < 400));
export const writeSpanIndex = (writes, chronology) => {
    const reach = [];
    const starts = [];
    let maximum;
    let unknown = false;
    for (const write of writes) {
        const end = chronology.endMs(write);
        if (end === undefined)
            unknown = true;
        else
            maximum = maximum === undefined ? end : Math.max(maximum, end);
        reach.push(unknown ? undefined : maximum);
        starts.push(chronology.startMs(write));
    }
    return (earlier, later) => {
        const beginning = chronology.startMs(earlier);
        const ending = chronology.endMs(later);
        let low = 0;
        let high = writes.length;
        while (low < high) {
            const middle = (low + high) >>> 1;
            const end = reach[middle];
            if (beginning === undefined || end === undefined || end > beginning)
                high = middle;
            else
                low = middle + 1;
        }
        const start = starts[low];
        return low < writes.length &&
            (ending === undefined || start === undefined || start < ending)
            ? low
            : undefined;
    };
};
export const writeSpanCheck = (writes, chronology) => {
    const index = writeSpanIndex(writes, chronology);
    return (earlier, later) => index(earlier, later) !== undefined;
};
export const apiBaseLengths = (templates) => {
    const groups = new Map();
    for (const template of templates) {
        const segments = segmentsOf(template);
        const first = segments[0] ?? "";
        appendToMapList(groups, first, segments);
    }
    return new Map([...groups.entries()].map(([first, members]) => {
        const head = members[0] ?? [];
        let length = 0;
        while (length < head.length &&
            !isParam(head[length]) &&
            members.every((segments) => segments[length] === head[length]))
            length += 1;
        return [first, length];
    }));
};
export const rootOf = (path, bases) => {
    const segments = segmentsOf(path);
    let end = Math.min(bases.get(segments[0] ?? "") ?? 0, segments.length);
    while (end < segments.length && VERSION_SEGMENT.test(segments[end]))
        end += 1;
    return segments.slice(0, end + 1);
};
export const stateValueRetentionBytes = (value) => {
    if (typeof value === "string")
        return textBytes(value.length);
    if (Array.isArray(value))
        return value.reduce((sum, item) => sum + stateValueRetentionBytes(item), ENTRY_BYTES);
    if (isObject(value))
        return Object.entries(value).reduce((sum, [name, item]) => sum + textBytes(name.length) + stateValueRetentionBytes(item), ENTRY_BYTES);
    return ENTRY_BYTES;
};
export const pointerTo = (name) => `/${escapeJsonPointerToken(name)}`;
const memberOf = (body, name) => isObject(body) ? ownMember(body, name) : undefined;
const soleElement = (value) => Array.isArray(value) && value.length === 1 ? value[0] : undefined;
export const at = (body, pointer) => {
    const [first, second, ...rest] = jsonPointerTokens(pointer);
    if (first === undefined)
        return body;
    if (second !== undefined)
        return second === "0" && rest.length === 0
            ? soleElement(memberOf(body, first))
            : undefined;
    return Array.isArray(body)
        ? first === "0"
            ? soleElement(body)
            : undefined
        : memberOf(body, first);
};
export const replaceAt = (body, pointer, value) => {
    const [first, second] = jsonPointerTokens(pointer);
    if (first === undefined)
        return value;
    if (at(body, pointer) === undefined)
        return body;
    if (!isObject(body))
        return [value];
    const replaced = second === undefined ? value : [value];
    return Object.fromEntries(Object.entries(body).map(([key, item]) => [
        key,
        key === first ? replaced : item,
    ]));
};
const matchingKeys = (object, value) => Object.keys(object).filter((key) => scalarText(object[key]) === value);
export const locateItems = (body, value, idField) => {
    const located = (object, pointer, named = false) => {
        const keys = isObject(object)
            ? matchingKeys(object, value).filter((key) => idField !== undefined
                ? key === idField
                : !named || IDENTITY_NAMES.includes(key))
            : [];
        return keys.length > 0 ? [{ pointer, keys }] : [];
    };
    const members = isObject(body) ? Object.entries(body) : [];
    const tiers = [
        located(body, ""),
        members.flatMap(([name, item]) => located(item, pointerTo(name))),
        located(soleElement(body), "/0", true),
        members.flatMap(([name, item]) => located(soleElement(item), `${pointerTo(name)}/0`, true)),
    ];
    return tiers.find((tier) => tier.length > 0) ?? [];
};
export const locateItem = (body, value, idField) => {
    const candidates = locateItems(body, value, idField);
    return candidates.length === 1 ? candidates[0] : undefined;
};
export const identifies = (items, name) => {
    const seen = new Set();
    for (const item of items) {
        const value = scalarText(ownMember(item, name));
        if (value === undefined || seen.has(value))
            return false;
        seen.add(value);
    }
    return true;
};
const IDENTITY_SUFFIX = /(?:Id|_id)$/u;
const suffixIdentities = (items) => Object.keys(items[0] ?? {}).filter((name) => IDENTITY_SUFFIX.test(name) &&
    !IDENTITY_NAMES.includes(name) &&
    identifies(items, name));
export const identityCandidates = (items) => [
    ...IDENTITY_NAMES.filter((name) => identifies(items, name)),
    ...suffixIdentities(items),
];
export const locateList = (body, idField) => {
    if (Array.isArray(body))
        return body.every(isObject) ? "" : undefined;
    if (!isObject(body) ||
        IDENTITY_NAMES.some((name) => scalarText(ownMember(body, name)) !== undefined))
        return undefined;
    const arrays = Object.entries(body).filter((entry) => Array.isArray(entry[1]) && entry[1].every(isObject));
    const carrying = (test) => arrays.filter(([, items]) => items.length > 0 && test(items));
    const tiers = idField === undefined
        ? [
            carrying((items) => IDENTITY_NAMES.some((name) => identifies(items, name))),
            carrying((items) => items.length > 1 && suffixIdentities(items).length > 0),
            arrays,
        ]
        : [carrying((items) => identifies(items, idField)), arrays];
    const chosen = tiers.find((entries) => entries.length > 0);
    return chosen?.length === 1 ? pointerTo(chosen[0][0]) : undefined;
};
export const listItems = (body, pointer) => {
    const items = at(body, pointer);
    return Array.isArray(items) && items.every(isObject) ? items : undefined;
};
export const recordedItemCount = (value) => {
    if (typeof value === "number")
        return Number.isSafeInteger(value) && value >= 0 ? value : undefined;
    if (typeof value === "string" && /^\d+$/u.test(value)) {
        const number = Number(value);
        return Number.isSafeInteger(number) ? number : undefined;
    }
    return undefined;
};
export const formatItemCount = (count, observed) => typeof observed === "string"
    ? String(count).padStart(observed.length, "0")
    : count;
export const renderStateEntity = (entity, view, volatileFields, observed) => {
    const own = entity.view_fields.find((candidate) => candidate.tool === view.tool)
        ?.fields ?? {};
    const formats = view.clock_formats ?? {};
    const nested = view.nested_fields ?? {};
    const sorted = new Set(view.sorted_arrays);
    return Object.fromEntries(view.fields.flatMap((name) => {
        const source = observed !== undefined && volatileFields.has(name)
            ? observed
            : Object.hasOwn(own, name)
                ? own
                : entity.fields;
        if (!Object.hasOwn(source, name))
            return [];
        const value = source !== entity.fields
            ? source[name]
            : Object.hasOwn(formats, name)
                ? respellClock(source[name], formats[name])
                : Object.hasOwn(nested, name)
                    ? shownKeys(source[name], nested[name])
                    : source[name];
        return [[name, sorted.has(name) ? inSetOrder(value) : value]];
    }));
};
const shownKeys = (value, keys) => isObject(value)
    ? Object.fromEntries(keys.flatMap((key) => Object.hasOwn(value, key) ? [[key, value[key]]] : []))
    : value;
export const isStringArray = (value) => Array.isArray(value) && value.every((item) => typeof item === "string");
const inSetOrder = (value) => isStringArray(value) ? value.toSorted(compareUnicodeCodePoints) : value;
export const missingRequiredFields = (entity, view, volatileFields) => {
    const shown = renderStateEntity(entity, view, volatileFields);
    return view.required_fields.filter((name) => !Object.hasOwn(shown, name));
};
export const renderStateList = (view, base, items, whole = true) => {
    const shown = listItems(base, view.pointer);
    const replaced = replaceAt(base, view.pointer, [...items]);
    if (shown === undefined)
        return replaced;
    const counted = view.counters.reduce((body, name) => {
        const observed = counterAt(base, name);
        return recordedItemCount(observed) === shown.length
            ? withCounter(body, name, formatItemCount(items.length, observed))
            : body;
    }, replaced);
    if (!whole || !isObject(base) || !isObject(counted))
        return counted;
    let body;
    for (const { member, field } of view.listed_ids ?? []) {
        if (!listsIds(ownMember(base, member), shown, field) ||
            !items.every((item) => ownMember(item, field) !== undefined))
            continue;
        body ??= { ...counted };
        setOwnMember(body, member, items.map((item) => ownMember(item, field)));
    }
    return body ?? counted;
};
