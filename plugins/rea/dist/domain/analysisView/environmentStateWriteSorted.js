import { compareUnicodeCodePoints as compare } from "../unicodeCodePointOrder.js";
import { ownMember, setOwnMember, at, isObject, isStringArray, listItems, replaceAt, scalarText, } from "./environmentStateRules.js";
import { entityTarget, } from "./environmentStateWriteChecks.js";
import { ENTRY_BYTES, textBytes } from "./webNetworkRouteTemplates.js";
const inOrder = (values) => values.every((value, index) => index === 0 || compare(values[index - 1], value) <= 0);
const ordered = (value) => value !== undefined && isStringArray(value) && new Set(value).size >= 2;
const listedSorted = (shown, field) => shown.every((object) => {
    const value = ownMember(object, field);
    return !ordered(value) || inOrder(value);
});
const shownBy = (entity, tool, field) => {
    const own = entity.view_fields.find((candidate) => candidate.tool === tool)?.fields;
    return own !== undefined && Object.hasOwn(own, field)
        ? own[field]
        : ownMember(entity.fields, field);
};
export const sortableFields = (view, entities) => view.fields.filter((field) => {
    let distinct = false;
    for (const entity of entities) {
        const value = shownBy(entity, view.tool, field);
        if (value === undefined || value === null)
            continue;
        if (!isStringArray(value) || !inOrder(value))
            return false;
        distinct ||= new Set(value).size >= 2;
    }
    return distinct;
});
const creationOrderFits = (shown, written, existing) => {
    const firstNew = shown.findIndex((value) => !existing.has(value));
    const fresh = written.filter((value) => !existing.has(value));
    return (firstNew < 0 ||
        (shown.slice(firstNew).every((value) => !existing.has(value)) &&
            shown.slice(firstNew).every((value, index) => value === fresh[index])));
};
export class SortedArrays {
    facts;
    #candidates = new Map();
    #adopted = new Map();
    #retired = new Map();
    #existing = new Map();
    constructor(views, entities, facts) {
        this.facts = facts;
        for (const view of views) {
            if (view.shape !== "item" && view.shape !== "list")
                continue;
            const own = entities.filter((entity) => entity.type === view.type);
            const fields = sortableFields(view, own);
            if (fields.length === 0)
                continue;
            this.#candidates.set(view.tool, { type: view.type, fields });
            for (const field of fields)
                this.#noteExisting(view.type, field, own);
            facts.io.retain(ENTRY_BYTES +
                fields.reduce((bytes, field) => bytes + textBytes(field.length), 0));
        }
    }
    view(view) {
        if (view.shape !== "item" && view.shape !== "list")
            return view;
        if (this.#retired.has(view.tool))
            return {
                tool: view.tool,
                shape: "recorded",
                reason: view.shape === "item" ? "fields-differ" : "list-differs",
            };
        return this.comparisonView(view);
    }
    comparisonView(view) {
        if (view.shape !== "item" && view.shape !== "list")
            return view;
        const fields = this.#retired.get(view.tool) ?? this.#adopted.get(view.tool);
        return fields === undefined ? view : { ...view, sorted_arrays: fields };
    }
    retry(view, read, check, blocked) {
        if (view.shape !== "item" && view.shape !== "list")
            return read.outcome;
        const retired = this.#retired.get(view.tool);
        if (retired !== undefined)
            return read.outcome.pass
                ? read.outcome
                : (check({ ...view, sorted_arrays: retired }, (body) => this.#comparisonBody(view, retired, body)) ?? read.outcome);
        if (!this.#candidates.has(view.tool) && !this.#adopted.has(view.tool))
            return read.outcome;
        const shown = this.#shown(view, read.record);
        this.#ruleOut(view.tool, shown);
        const adopted = this.#adopted.get(view.tool) ?? [];
        if (this.#unlearn(view.tool, shown))
            return (check({ ...view, sorted_arrays: adopted }, (body) => this.#comparisonBody(view, adopted, body)) ?? read.outcome);
        const current = view;
        const failed = read.outcome;
        const candidates = this.#candidates.get(view.tool)?.fields;
        if (failed.pass || candidates === undefined)
            return failed;
        const passing = (fields) => {
            const outcome = check({
                ...current,
                sorted_arrays: [...(current.sorted_arrays ?? []), ...fields],
            });
            return outcome?.pass === true &&
                !blocked([...outcome.targets, ...outcome.unheld])
                ? outcome
                : undefined;
        };
        let outcome = passing(candidates);
        if (outcome === undefined)
            return failed;
        let needed = candidates;
        for (const field of candidates) {
            const fewer = needed.filter((name) => name !== field);
            const retried = fewer.length === 0 ? undefined : passing(fewer);
            if (retried !== undefined)
                [needed, outcome] = [fewer, retried];
        }
        const targets = new Set(outcome.targets);
        if (!needed.every((field) => this.#telling(view, shown, field, targets)))
            return failed;
        this.#adopt(view.type, needed);
        return outcome;
    }
    #comparisonBody(view, fields, body) {
        const normalize = (value) => {
            if (!isObject(value))
                return value;
            const object = { ...value };
            for (const field of fields) {
                const array = ownMember(object, field);
                if (array !== undefined && isStringArray(array))
                    setOwnMember(object, field, array.toSorted(compare));
            }
            return object;
        };
        const value = at(body, view.pointer);
        if (value === undefined)
            return body;
        return replaceAt(body, view.pointer, view.shape === "list" && Array.isArray(value)
            ? value.map(normalize)
            : normalize(value));
    }
    #shown(view, record) {
        return this.facts.io.withBody(record.ordinal, (body) => {
            if (body === undefined || body === null)
                return [];
            if (view.shape === "list")
                return (listItems(body, view.pointer) ?? []).filter(isObject);
            const object = at(body, view.pointer);
            return isObject(object) ? [object] : [];
        });
    }
    #ruleOut(tool, shown) {
        const entry = this.#candidates.get(tool);
        if (entry === undefined)
            return;
        const left = entry.fields.filter((field) => listedSorted(shown, field));
        if (left.length === 0)
            this.#candidates.delete(tool);
        else if (left.length < entry.fields.length)
            this.#candidates.set(tool, { ...entry, fields: left });
    }
    #unlearn(tool, shown) {
        const adopted = this.#adopted.get(tool) ?? [];
        const kept = adopted.filter((field) => listedSorted(shown, field));
        if (kept.length === adopted.length)
            return false;
        this.#retired.set(tool, adopted);
        this.#adopted.delete(tool);
        this.#candidates.delete(tool);
        return true;
    }
    #telling(view, shown, field, targets) {
        const idField = this.facts.idField(view.type) ?? "";
        const existing = this.#existing.get(`${view.type}\u0000${field}`);
        return shown.some((object) => {
            const value = ownMember(object, field);
            const id = scalarText(ownMember(object, idField));
            if (!ordered(value) || id === undefined)
                return false;
            return this.facts.state.named(id).some((entity) => {
                const written = ownMember(entity.fields, field);
                return (targets.has(entityTarget(entity.type, entity.collection, entity.id)) &&
                    written !== undefined &&
                    isStringArray(written) &&
                    written.length === value.length &&
                    written.some((item, index) => item !== value[index]) &&
                    !creationOrderFits(value, written, existing));
            });
        });
    }
    #adopt(type, fields) {
        const adopting = new Set(fields);
        for (const [tool, entry] of this.#candidates) {
            if (entry.type !== type)
                continue;
            const taken = [];
            const left = [];
            for (const field of entry.fields)
                (adopting.has(field) ? taken : left).push(field);
            if (taken.length === 0)
                continue;
            this.#adopted.set(tool, [...(this.#adopted.get(tool) ?? []), ...taken]);
            if (left.length === 0)
                this.#candidates.delete(tool);
            else
                this.#candidates.set(tool, { ...entry, fields: left });
        }
    }
    #noteExisting(type, field, entities) {
        const key = `${type}\u0000${field}`;
        let values = this.#existing.get(key);
        if (values === undefined)
            this.#existing.set(key, (values = new Set()));
        const held = entities.flatMap((entity) => [
            ownMember(entity.fields, field),
            ...entity.view_fields.map((view) => ownMember(view.fields, field)),
        ].flatMap((value) => value !== undefined && value !== null && isStringArray(value)
            ? value
            : []));
        for (const item of held)
            if (!values.has(item)) {
                this.facts.io.retain(textBytes(item.length));
                values.add(item);
            }
    }
}
