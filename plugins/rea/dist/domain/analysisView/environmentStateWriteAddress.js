import { succeeded, ownMember, at, requestJson, isObject, isParam, locateItem, normalizedPath, scalarText, segmentsOf, } from "./environmentStateRules.js";
import { entityTarget } from "./environmentStateWriteChecks.js";
import { pathValuesOf, pathParameterKeys, } from "./environmentStateWriteRules.js";
const BULK_DELETE_SEGMENTS = new Set(["delete", "remove", "destroy"]);
const sameSegment = (left, right) => left.toLowerCase() === right.toLowerCase();
const namesCollection = (segment, types) => [...types].some((type) => {
    const last = segmentsOf(type).at(-1);
    return last !== undefined && sameSegment(last, segment);
});
export const itemAction = (tool, facts) => {
    if (!["POST", "PUT", "PATCH"].includes(tool.method))
        return undefined;
    const segments = segmentsOf(tool.path_template);
    const [item, segment] = segments.slice(-2);
    if (segments.length < 3 ||
        item === undefined ||
        segment === undefined ||
        !isParam(item) ||
        isParam(segment) ||
        BULK_DELETE_SEGMENTS.has(segment.toLowerCase()) ||
        namesCollection(segment, facts.types))
        return undefined;
    const target = normalizedPath(`/${segments.slice(0, -2).join("/")}`);
    const idField = facts.idField(target);
    if (!facts.types.has(target) ||
        idField === undefined ||
        facts.calls.length === 0)
        return undefined;
    const views = facts.itemViews(target);
    const itemKey = pathParameterKeys(segments).get(segments.length - 2);
    const showsEntity = (record) => {
        const id = pathValuesOf(tool.path_template, record.path)?.get(itemKey);
        if (id === undefined || record.status === 201)
            return false;
        if (facts.emptyResponse(record.ordinal))
            return true;
        return facts.withBody(record.ordinal, (body) => {
            if (body === undefined || body === null)
                return true;
            const located = locateItem(body, id, idField);
            const object = located === undefined ? undefined : at(body, located.pointer);
            return (located !== undefined &&
                isObject(object) &&
                views.some((view) => (view.pointer === located.pointer || located.pointer === "") &&
                    view.required.every((field) => Object.hasOwn(object, field))));
        });
    };
    return facts.calls.every(showsEntity)
        ? { effect: "update", target, address: { by: "action", segment } }
        : undefined;
};
const collectionType = (segments, types) => {
    const path = normalizedPath(`/${segments.join("/")}`);
    if (types.has(path))
        return path;
    const last = segments.at(-1);
    if (last === undefined || isParam(last))
        return undefined;
    const other = last.endsWith("s") ? last.slice(0, -1) : `${last}s`;
    const counterpart = normalizedPath(`/${[...segments.slice(0, -1), other].join("/")}`);
    return other.length > 0 && types.has(counterpart) ? counterpart : undefined;
};
export const addressOf = (body, idField) => {
    const form = (value, member) => {
        if (!Array.isArray(value) || value.length === 0)
            return undefined;
        const kinds = new Set(value.map((entry) => typeof entry));
        const [kind] = kinds;
        if (kinds.size === 1 &&
            (kind === "string" || kind === "number") &&
            (member === null || /ids?$/i.test(member)))
            return { by: "ids", member, kind };
        return value.every((entry) => isObject(entry) && scalarText(ownMember(entry, idField)) !== undefined)
            ? { by: "elements", member }
            : undefined;
    };
    if (Array.isArray(body))
        return form(body, null);
    if (!isObject(body))
        return undefined;
    const arrays = Object.entries(body).filter(([, value]) => Array.isArray(value));
    if (arrays.length !== 1)
        return undefined;
    const [[member, value]] = arrays;
    const found = form(value, member);
    return found?.by === "elements" && Object.keys(body).length > 1
        ? undefined
        : found;
};
export const bulkWrite = (tool, facts) => {
    const segments = segmentsOf(tool.path_template);
    const last = segments.at(-1) ?? "";
    const verb = tool.method === "POST" && BULK_DELETE_SEGMENTS.has(last);
    const effect = tool.method === "DELETE" || verb
        ? "delete"
        : ["PUT", "PATCH"].includes(tool.method)
            ? "update"
            : undefined;
    if (effect === undefined)
        return undefined;
    const target = collectionType(verb ? segments.slice(0, -1) : segments, facts.types);
    const idField = target === undefined ? undefined : facts.idField(target);
    if (target === undefined || idField === undefined)
        return undefined;
    const forms = facts.calls.map((record) => addressOf(requestJson(facts.requestBody(record.ordinal)), idField));
    const [first] = forms;
    if (first === undefined)
        return undefined;
    const firstJson = JSON.stringify(first);
    if (forms.some((form) => JSON.stringify(form) !== firstJson))
        return undefined;
    if (effect === "update" && first.by === "ids" && first.member === null)
        return undefined;
    return { effect, target, address: first };
};
export const namedEntities = (address, body, idField) => {
    const found = addressOf(body, idField);
    if (found === undefined ||
        found.by !== address.by ||
        found.member !== address.member ||
        (found.by === "ids" && address.by === "ids" && found.kind !== address.kind))
        return undefined;
    const entries = (address.member === null
        ? body
        : ownMember(body, address.member));
    const shared = address.member === null || !isObject(body)
        ? undefined
        : Object.fromEntries(Object.entries(body).filter(([member]) => member !== address.member));
    const named = entries.map((entry) => address.by === "ids"
        ? { id: scalarText(entry), body: shared }
        : {
            id: scalarText(ownMember(entry, idField)),
            body: entry,
        });
    return new Set(named.map(({ id }) => id)).size === named.length
        ? named
        : undefined;
};
export const bulkCollectionOf = (target, segments, spelled) => {
    const typed = segmentsOf(target);
    const collection = segments.slice(0, typed.length);
    const last = typed.at(-1);
    if (!isParam(last))
        collection[typed.length - 1] = spelled(last);
    return collection;
};
export const actionItemPath = (path) => `/${segmentsOf(path).slice(0, -1).join("/")}`;
export const addressedWrite = (tool, input) => {
    const ordinals = new Set(tool.record_ordinals);
    const views = [...input.views];
    const facts = {
        types: input.types,
        idField: input.idField,
        itemViews: (type) => views.flatMap((view) => view.shape === "item" && view.type === type
            ? [{ pointer: view.pointer, required: view.required_fields }]
            : []),
        calls: input.records.filter((record) => ordinals.has(record.ordinal) && succeeded(record)),
        withBody: input.io.withBody,
        requestBody: input.io.requestBody,
        emptyResponse: input.io.emptyResponse,
    };
    return itemAction(tool, facts) ?? bulkWrite(tool, facts);
};
export const observationNeeds = (plan, named, pending) => {
    const { address } = plan;
    const clocks = plan.rules.flatMap((rule) => rule.rule === "clock" ? [rule.field] : []);
    if (address === undefined)
        return { required: clocks, borrow: true, action: false };
    if (address.by !== "action")
        return {
            required: [
                ...clocks,
                ...Object.keys(named.body ?? {}).filter((member) => member !== named.idField),
            ],
            borrow: true,
            action: false,
        };
    return {
        required: clocks,
        borrow: !pending(entityTarget(named.type, named.collection, named.id)),
        action: true,
    };
};
