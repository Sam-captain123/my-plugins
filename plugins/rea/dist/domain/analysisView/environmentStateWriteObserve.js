import { succeeded, ownMember, at, collectionPathOf, isObject, lastSegmentValue, listItems, pointerTo, projectsFields, same, scalarText, } from "./environmentStateRules.js";
import { queryValues, replayReason } from "./environmentStateVariants.js";
import { readClock } from "../environment/environmentStateWriteValues.js";
export const respelledInstant = (left, right) => {
    const [a, b] = [readClock(left), readClock(right)];
    if (a?.format.kind !== "iso" || b?.format.kind !== "iso")
        return false;
    const [fine, coarse] = a.format.fraction >= b.format.fraction ? [a, b] : [b, a];
    if (coarse.format.kind !== "iso")
        return false;
    const unit = 10 ** (9 - coarse.format.fraction);
    const fraction = (clock) => (((clock.ms % 1000) + 1000) % 1000) * 1_000_000 + clock.subMillisecond;
    return (Math.floor(fine.ms / 1000) === Math.floor(coarse.ms / 1000) &&
        Math.floor(fraction(fine) / unit) * unit === fraction(coarse));
};
const ZERO_TIME = /^0001-01-01T00:00:00(?:\.0+)?(?:Z|[+-]00:?00)$/u;
const unloaded = (value) => value === null ||
    value === "" ||
    value === 0 ||
    value === false ||
    (typeof value === "string" && ZERO_TIME.test(value)) ||
    (Array.isArray(value)
        ? value.length === 0
        : isObject(value) && Object.keys(value).length === 0);
export const loadedLater = (response, read) => same(response, read) ||
    respelledInstant(response, read) ||
    (read !== undefined && unloaded(response)) ||
    (isObject(response) &&
        isObject(read) &&
        Object.keys(response).every((key) => loadedLater(response[key], ownMember(read, key))));
export const unloadedPointers = (response, read, prefix = "") => [
    ...Object.entries(response).flatMap(([key, value]) => {
        const loaded = ownMember(read, key);
        const pointer = `${prefix}${pointerTo(key)}`;
        if (loaded === undefined || same(value, loaded))
            return [];
        if (isObject(value) && isObject(loaded) && Object.keys(value).length > 0)
            return unloadedPointers(value, loaded, pointer);
        return unloaded(value) ? [pointer] : [];
    }),
    ...(prefix === ""
        ? []
        : Object.keys(read)
            .filter((key) => !Object.hasOwn(response, key))
            .map((key) => `${prefix}${pointerTo(key)}`)),
];
export const withRead = (response, read, shape) => shape === "item" ? { ...response, ...read } : { ...read, ...response };
const entitySlots = (body) => {
    const members = isObject(body) ? Object.entries(body) : [];
    const elements = Array.isArray(body) && body.length === 1 ? [["/0", body[0]]] : [];
    for (const [name, item] of members)
        if (Array.isArray(item) && item.length === 1)
            elements.push([`${pointerTo(name)}/0`, item[0]]);
    return [
        [["", body]],
        members.map(([name, item]) => [pointerTo(name), item]),
        elements,
    ];
};
export const newEntityIn = (ordinal, body, idField, held) => {
    if (body === undefined)
        return undefined;
    for (const tier of entitySlots(body)) {
        const found = tier.flatMap(([pointer, object]) => {
            const id = isObject(object)
                ? scalarText(ownMember(object, idField))
                : undefined;
            return isObject(object) &&
                id !== undefined &&
                !held(id) &&
                Object.keys(object).some((key) => key !== idField)
                ? [{ ordinal, pointer, object, id }]
                : [];
        });
        if (found.length > 0)
            return found.length === 1 ? found[0] : undefined;
    }
    return undefined;
};
export const viewFields = (view) => view?.shape === "item" || view?.shape === "list" ? view.fields : undefined;
export const shownBefore = (viewOf, entity, ordinal) => {
    const view = viewOf(ordinal);
    const shown = entity.record_ordinals.some((earlier) => viewOf(earlier)?.tool === view?.tool);
    return (shown ? viewFields(view) : undefined) ?? [];
};
export const projectedRead = (view, record, io) => {
    if (view.shape !== "item" && view.shape !== "list")
        return false;
    if (!succeeded(record))
        return false;
    if (replayReason(view, queryValues(record.query), io.queryOf) !== undefined)
        return true;
    if (!projectsFields(record.query))
        return false;
    return io.withBody(record.ordinal, (body) => {
        const objects = body === undefined || body === null
            ? []
            : view.shape === "item"
                ? [at(body, view.pointer)]
                : (listItems(body, view.pointer) ?? []);
        return objects.some((object) => !isObject(object) ||
            view.required_fields.some((field) => !Object.hasOwn(object, field)));
    });
};
export const laterObservation = (search, target) => {
    const { records } = search;
    const source = records[search.from];
    if (search.overlapsWrite(source, source.ordinal))
        return undefined;
    for (let index = search.from + 1; index < records.length; index++) {
        const record = records[index];
        if (target.isWrite(record))
            return undefined;
        if (!search.chronology.completedBefore(source, record) ||
            search.overlapsWrite(record))
            continue;
        const view = search.viewOf(record.ordinal);
        if (!succeeded(record) ||
            (view?.shape !== "item" && view?.shape !== "list") ||
            view.type !== target.type ||
            projectedRead(view, record, search))
            continue;
        if (target.covers !== undefined && !target.covers(view))
            continue;
        const found = view.shape === "item"
            ? itemObservation(search, record, view.pointer, target)
            : listObservation(search, record, view.pointer, target);
        if (found !== undefined)
            return found;
    }
    return undefined;
};
const itemObservation = (search, record, pointer, target) => {
    const pathId = lastSegmentValue(record.path);
    const named = target.sameItem?.(record) ??
        (collectionPathOf(record, true) === target.collection &&
            (target.id === undefined ? !target.held(pathId) : pathId === target.id));
    if (!named)
        return undefined;
    const id = target.id ?? pathId;
    return search.withBody(record.ordinal, (body) => {
        const object = body === undefined
            ? undefined
            : entitySlots(body)
                .flat()
                .find(([at]) => at === pointer)?.[1];
        return isObject(object) &&
            scalarText(ownMember(object, target.idField)) === id
            ? { ordinal: record.ordinal, pointer, object, id }
            : undefined;
    });
};
const listObservation = (search, record, pointer, target) => {
    if (collectionPathOf(record, false) !== target.collection)
        return undefined;
    return search.withBody(record.ordinal, (body) => {
        const items = body === undefined ? undefined : listItems(body, pointer);
        const unheld = (items ?? [])
            .map((object, index) => ({
            object,
            index,
            id: scalarText(ownMember(object, target.idField)),
        }))
            .filter((entry) => entry.id !== undefined &&
            !target.held(entry.id) &&
            (target.id === undefined || entry.id === target.id));
        return unheld.length === 1
            ? {
                ordinal: record.ordinal,
                pointer: `${pointer}/${String(unheld[0].index)}`,
                object: unheld[0].object,
                id: unheld[0].id,
            }
            : undefined;
    });
};
