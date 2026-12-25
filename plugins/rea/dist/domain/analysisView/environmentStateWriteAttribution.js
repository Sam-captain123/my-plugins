import { ownMember, renderStateEntity, same, } from "./environmentStateRules.js";
import { collectionTarget, entityTarget, } from "./environmentStateWriteChecks.js";
export const shownFields = (view, volatileOf) => {
    if (view.shape !== "item" && view.shape !== "list")
        return "all";
    const volatile = volatileOf(view.type);
    return new Set(view.fields.filter((field) => !volatile.has(field)));
};
export const overlapsWrite = (until, start) => until === undefined || start === undefined || until > start;
export const interference = (history, read) => {
    const keys = [...read.targets, ...read.unheld];
    const after = (since) => history.lastUnmodelledAt > since;
    const explained = (read.differing ?? []).every((key) => after(Math.max(history.checked.get(key) ?? -1, ...(history.pending.get(key)?.at.values() ?? []))));
    return (tool) => explained &&
        keys.some((key) => {
            if (history.touched.get(key)?.has(tool) !== true)
                return false;
            const at = history.pending.get(key)?.at.get(tool);
            return at !== undefined && after(at);
        });
};
export const runningAt = (pending, key, start) => {
    const held = pending.get(key);
    return held !== undefined && overlapsWrite(held.until, start);
};
export const exercisedBy = (touched, keys, borrowers) => {
    const exercised = new Set();
    for (const key of keys)
        for (const name of touched.get(key)?.keys() ?? [])
            if (!borrowers?.has(name))
                exercised.add(name);
    return exercised;
};
export const touchTarget = (touched, pending, target, write) => {
    const held = pending.get(target);
    pending.set(target, {
        until: write.end === undefined ||
            (held !== undefined && held.until === undefined)
            ? undefined
            : Math.max(held?.until ?? -Infinity, write.end),
        at: (held?.at ?? new Map()).set(write.tool, write.index),
    });
    const tools = touched.get(target) ?? new Map();
    const before = tools.get(write.tool);
    tools.set(write.tool, write.fields === undefined || before === null
        ? null
        : [...new Set([...(before ?? []), ...write.fields])]);
    touched.set(target, tools);
};
const covers = (write, field) => {
    const { fields } = write;
    if (fields === "all" || fields.has(field))
        return true;
    return (write.pointers && [...fields].some((over) => field.startsWith(`${over}/`)));
};
const remaining = (claim, write) => {
    if (write.whole)
        return undefined;
    if (claim === null)
        return null;
    if (write.fields === "all")
        return undefined;
    const left = claim.filter((field) => !covers(write, field));
    return left.length > 0 ? left : undefined;
};
const record = (map, key, whole, changed) => {
    const before = map.get(key);
    return map.set(key, whole || before === null
        ? null
        : [...new Set([...(before ?? []), ...changed])]);
};
export class WriteEffects {
    #changed = new Map();
    #members = new Map();
    checked(key, unseen) {
        for (const byTool of [this.#changed, this.#members])
            if (unseen === undefined)
                byTool.delete(key);
            else
                for (const tool of byTool.get(key)?.keys() ?? [])
                    if (!unseen.has(tool))
                        byTool.get(key).delete(tool);
    }
    removed(touched, gone) {
        const entity = entityTarget(gone.type, gone.collection, gone.id);
        const collection = collectionTarget(gone.type, gone.collection);
        this.#changed.delete(entity);
        const byTool = this.#members.get(collection);
        if (byTool === undefined)
            return;
        for (const [tool, entities] of byTool) {
            if (!entities.delete(entity) || entities.size > 0)
                continue;
            byTool.delete(tool);
            touched.get(collection)?.delete(tool);
        }
    }
    changedOn(key, tool) {
        return this.#changed.get(key)?.get(tool);
    }
    shows(tool, key, fields) {
        const visible = (claim) => fields === "all" ||
            claim === undefined ||
            claim === null ||
            claim.some((field) => fields.has(field));
        const own = this.#changed.get(key);
        if (own !== undefined)
            return visible(own.get(tool));
        const members = this.#members.get(key)?.get(tool);
        return members === undefined || [...members.values()].some(visible);
    }
    supersede(touched, writer, effect) {
        const [entity, collection] = effect.targets;
        const changed = effect.changed?.fields ?? effect.fields ?? [];
        const accumulated = new Set(effect.changed?.accumulated);
        const whole = effect.fields === undefined;
        this.#overwrite(touched, { entity, collection, writer }, {
            whole,
            fields: new Set((effect.overwrites ?? changed).filter((field) => !accumulated.has(field))),
            pointers: effect.pointers === true,
        });
        this.#changed.set(entity, record(this.#changed.get(entity) ?? new Map(), writer, whole, changed));
        if (collection === undefined)
            return;
        const byTool = this.#members.get(collection) ?? new Map();
        byTool.set(writer, record(byTool.get(writer) ?? new Map(), entity, whole, changed));
        this.#members.set(collection, byTool);
    }
    observed(touched, targets) {
        const [entity, collection] = targets;
        this.#overwrite(touched, { entity, collection, writer: undefined }, { whole: false, fields: "all", pointers: false });
    }
    #overwrite(touched, at, write) {
        const own = this.#changed.get(at.entity);
        for (const [tool, claim] of own ?? []) {
            const left = tool === at.writer ? claim : remaining(claim, write);
            if (left !== undefined) {
                own.set(tool, left);
                if (tool !== at.writer) {
                    const tools = touched.get(at.entity);
                    const sent = tools?.get(tool);
                    if (tools !== undefined && sent !== undefined)
                        tools.set(tool, sent !== null && left !== null
                            ? sent.filter((field) => left.includes(field))
                            : left);
                }
            }
            else {
                own.delete(tool);
                touched.get(at.entity)?.delete(tool);
            }
        }
        if (at.collection === undefined)
            return;
        const byTool = this.#members.get(at.collection);
        for (const [tool, entities] of byTool ?? []) {
            const claim = entities.get(at.entity);
            if (tool === at.writer || claim === undefined)
                continue;
            const left = remaining(claim, write);
            if (left !== undefined)
                entities.set(at.entity, left);
            else
                entities.delete(at.entity);
            if (entities.size > 0)
                continue;
            byTool.delete(tool);
            touched.get(at.collection)?.delete(tool);
        }
    }
}
export const shownWrites = (touched, effects, read) => {
    const confirmed = [];
    const unseen = new Map();
    for (const name of read.exercised) {
        let showed = false;
        for (const key of read.keys) {
            if (!touched.get(key)?.has(name))
                continue;
            if (effects.shows(name, key, read.fields)) {
                showed = true;
            }
            else {
                let bucket = unseen.get(key);
                if (bucket === undefined) {
                    bucket = new Set();
                    unseen.set(key, bucket);
                }
                bucket.add(name);
            }
        }
        if (showed)
            confirmed.push(name);
    }
    return { confirmed, unseen };
};
export const forgetChecked = (pending, key, unseen) => {
    const writes = pending.touched.get(key);
    if (unseen === undefined || writes === undefined) {
        pending.touched.delete(key);
        pending.effects.checked(key);
        pending.since.delete(key);
        return;
    }
    const at = pending.since.get(key)?.at;
    for (const name of writes.keys())
        if (!unseen.has(name)) {
            writes.delete(name);
            at?.delete(name);
        }
    pending.effects.checked(key, unseen);
};
export const writtenFieldChecks = (entity, view, observed, check) => {
    const shown = renderStateEntity(entity, view, check.volatile, observed);
    const outcomes = new Map();
    for (const [tool, fields] of check.writes) {
        const compared = (fields ?? []).filter((field) => !check.volatile.has(field) &&
            (Object.hasOwn(observed, field) || Object.hasOwn(shown, field)));
        if (fields === null || compared.length === 0)
            continue;
        outcomes.set(tool, compared.every((field) => same(ownMember(shown, field), ownMember(observed, field))));
    }
    return outcomes;
};
