import { ownMember, at, isObject, locateItem, missingRequiredFields, renderStateEntity, same, scalarText, } from "./environmentStateRules.js";
import { writtenFieldChecks, } from "./environmentStateWriteAttribution.js";
import { entityTarget, itemTarget, } from "./environmentStateWriteChecks.js";
import { ENTRY_BYTES } from "./webNetworkRouteTemplates.js";
const EMBED_MATCH_MIN_LENGTH = 3;
const EMBED_SHORT_ID_MATCH_LENGTH = 8;
export class FailedReadBlame {
    #facts;
    #created = [];
    #rebased = new Map();
    constructor(facts) {
        this.#facts = facts;
    }
    inserted(entity, tool) {
        this.#facts.io.retain(ENTRY_BYTES);
        this.#created.push({ ...entity, tool });
    }
    rebased(target, index) {
        if (!this.#rebased.has(target))
            this.#facts.io.retain(ENTRY_BYTES);
        this.#rebased.set(target, index);
    }
    of(failed) {
        const item = this.#item(failed.view, failed.record);
        const contradicted = new Set(this.#embedding(item, failed.exercised));
        if (failed.exercised.size > 0) {
            const blame = this.#fields(item, failed.exercised);
            for (const name of blame?.contradicted ?? failed.exercised)
                contradicted.add(name);
            return { contradicted, confirmed: blame?.confirmed ?? [] };
        }
        const rebased = item === undefined ? -1 : (this.#rebased.get(item.target) ?? -1);
        const create = rebased > failed.since
            ? this.#facts.inserted.get(item.target)
            : undefined;
        if (create !== undefined && this.#lacksFields(item))
            contradicted.add(create);
        return { contradicted, confirmed: [] };
    }
    #item(view, record) {
        if (view.shape !== "item")
            return undefined;
        const { state, io } = this.#facts;
        const { collection, id } = itemTarget(state, view.type, record);
        const object = io.withBody(record.ordinal, (body) => body === undefined || body === null ? undefined : at(body, view.pointer));
        return {
            view,
            target: entityTarget(view.type, collection, id),
            entity: state.entity(view.type, collection, id),
            object: isObject(object) ? object : undefined,
        };
    }
    #fields(item, exercised) {
        if (item?.entity === undefined || item.object === undefined)
            return undefined;
        const { touched, pending, effects, records } = this.#facts;
        const partial = new Map();
        const responses = new Map();
        for (const name of exercised) {
            const sent = touched.get(item.target)?.get(name);
            if (sent === undefined || sent === null)
                continue;
            const changed = effects.changedOn(item.target, name);
            partial.set(name, Array.isArray(changed) ? changed : sent);
            const call = pending.get(item.target)?.at.get(name);
            const response = call === undefined
                ? undefined
                : this.#responseObject(records[call], item.entity);
            if (response !== undefined)
                responses.set(name, response);
        }
        return fieldBlame({
            entity: item.entity,
            view: item.view,
            object: item.object,
            volatile: this.#facts.volatileOf(item.view.type),
        }, { exercised, partial, responses });
    }
    #responseObject(record, entity) {
        return this.#facts.io.withBody(record.ordinal, (body) => {
            const located = body === undefined
                ? undefined
                : locateItem(body, entity.id, this.#facts.idField(entity.type));
            const object = located === undefined ? undefined : at(body, located.pointer);
            return isObject(object) ? object : undefined;
        });
    }
    #embedding(item, exercised) {
        if (item?.object === undefined)
            return [];
        const { state, idField } = this.#facts;
        return embeddingCreates({ object: item.object, entity: item.entity, type: item.view.type }, this.#created.filter((created) => !exercised.has(created.tool)), (created) => {
            const held = state.entity(created.type, created.collection, created.id);
            const field = idField(created.type);
            return held === undefined || field === undefined
                ? undefined
                : { fields: held.fields, idField: field };
        });
    }
    #lacksFields(item) {
        return (item.entity !== undefined &&
            missingRequiredFields(item.entity, item.view, this.#facts.volatileOf(item.view.type)).length > 0);
    }
}
const fieldBlame = (read, writes) => {
    const whole = [...writes.exercised].filter((name) => !writes.partial.has(name));
    if (writes.partial.size === 0 || whole.length === 0)
        return undefined;
    const written = new Set([...writes.partial.values()].flat());
    const shown = renderStateEntity(read.entity, read.view, read.volatile);
    if (Object.keys(read.object).some((field) => Object.hasOwn(shown, field) &&
        !read.volatile.has(field) &&
        !written.has(field) &&
        !same(shown[field], read.object[field])))
        return undefined;
    const outcomes = writtenFieldChecks(read.entity, read.view, read.object, {
        volatile: read.volatile,
        writes: writes.partial,
    });
    const answered = (name) => {
        const response = writes.responses.get(name);
        const others = new Set([...writes.partial]
            .filter(([other]) => other !== name)
            .flatMap(([, fields]) => fields));
        return (response === undefined ||
            Object.keys(response).every((field) => !Object.hasOwn(read.object, field) ||
                read.volatile.has(field) ||
                others.has(field) ||
                same(response[field], ownMember(read.object, field))));
    };
    const lacking = lackingFields(read, shown, writes);
    const confirmed = [...writes.partial.keys()].filter((name) => outcomes.get(name) === true &&
        answered(name) &&
        !lacking.unruled.has(name));
    const owned = lacking.fields > 0 &&
        !lacking.unowned &&
        [...writes.partial.keys()].every((name) => confirmed.includes(name) || lacking.unruled.has(name));
    return {
        contradicted: [...writes.exercised].filter((name) => !confirmed.includes(name) &&
            !lacking.unruled.has(name) &&
            !(owned && !writes.partial.has(name))),
        confirmed,
    };
};
const lackingFields = (read, shown, writes) => {
    const fields = Object.keys(read.object).filter((field) => !Object.hasOwn(shown, field) && !read.volatile.has(field));
    const unruled = new Set();
    let unowned = false;
    for (const field of fields) {
        const value = ownMember(read.object, field) ?? null;
        const owners = [...writes.partial.keys()].filter((name) => {
            const response = writes.responses.get(name);
            return (value !== null &&
                response !== undefined &&
                same(ownMember(response, field), value));
        });
        if (owners.length === 0)
            unowned = true;
        for (const name of owners)
            if (!writes.partial.get(name).includes(field))
                unruled.add(name);
    }
    return { fields: fields.length, unowned, unruled };
};
const names = (item, entity, idField, id) => {
    const length = id.length < EMBED_SHORT_ID_MATCH_LENGTH
        ? EMBED_SHORT_ID_MATCH_LENGTH
        : EMBED_MATCH_MIN_LENGTH;
    return (scalarText(ownMember(item, idField)) === id &&
        Object.entries(item).some(([key, member]) => key !== idField &&
            typeof member === "string" &&
            member.length >= length &&
            ownMember(entity, key) === member));
};
const eachObject = (value, visit) => {
    const pending = value === undefined ? [] : [value];
    for (let item = pending.pop(); item !== undefined; item = pending.pop()) {
        if (isObject(item))
            visit(item);
        const children = Array.isArray(item)
            ? item
            : isObject(item)
                ? Object.values(item)
                : [];
        for (const child of children)
            pending.push(child);
    }
};
const embeds = (value, entity, idField) => {
    const id = scalarText(ownMember(entity, idField));
    let found = false;
    if (id !== undefined)
        eachObject(value, (item) => {
            found ||= names(item, entity, idField, id);
        });
    return found;
};
const embeddingCreates = (read, created, heldOf) => {
    const byId = new Map();
    const idFields = new Set();
    for (const entity of created) {
        if (entity.type === read.type && entity.id === read.entity?.id)
            continue;
        const held = heldOf(entity);
        const id = held === undefined
            ? undefined
            : scalarText(ownMember(held.fields, held.idField));
        if (held === undefined || id === undefined)
            continue;
        idFields.add(held.idField);
        const key = `${held.idField}\u0000${id}`;
        byId.set(key, [
            ...(byId.get(key) ?? []),
            { tool: entity.tool, fields: held.fields, id },
        ]);
    }
    const tools = new Set();
    if (byId.size === 0)
        return [];
    for (const [field, value] of Object.entries(read.object)) {
        const before = ownMember(read.entity?.fields, field);
        if (same(before, value))
            continue;
        eachObject(value, (item) => {
            for (const idField of idFields) {
                const id = scalarText(ownMember(item, idField));
                for (const entity of id === undefined
                    ? []
                    : (byId.get(`${idField}\u0000${id}`) ?? []))
                    if (!tools.has(entity.tool) &&
                        names(item, entity.fields, idField, entity.id) &&
                        !embeds(before, entity.fields, idField))
                        tools.add(entity.tool);
            }
        });
    }
    return [...tools];
};
