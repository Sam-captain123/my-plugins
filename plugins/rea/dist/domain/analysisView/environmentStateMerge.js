import { compareUnicodeCodePoints as compare } from "../unicodeCodePointOrder.js";
import { same, } from "./environmentStateRules.js";
export const compareObservedEntities = (left, right) => compare(left.type, right.type) ||
    compare(left.collection, right.collection) ||
    left.order[0] - right.order[0] ||
    left.order[1] - right.order[1];
export const mergeObservedEntity = (entity) => {
    const latest = new Map();
    for (const observation of entity.observations)
        latest.set(observation.tool, observation);
    const fields = new Map();
    const ranked = [...latest.values()].sort((left, right) => Number(left.item) - Number(right.item) || left.position - right.position);
    for (const observation of ranked)
        for (const [name, value] of Object.entries(observation.object))
            fields.set(name, value);
    return {
        type: entity.type,
        collection: entity.collection,
        id: entity.id,
        fields: Object.fromEntries(fields),
        view_fields: [...latest.values()]
            .map((observation) => ({
            tool: observation.tool,
            fields: Object.fromEntries(Object.entries(observation.object).filter(([name, value]) => !same(fields.get(name), value))),
        }))
            .filter((view) => Object.keys(view.fields).length > 0)
            .sort((left, right) => compare(left.tool, right.tool)),
        record_ordinals: [
            ...new Set(entity.observations
                .toSorted((left, right) => left.position - right.position)
                .map((observation) => observation.ordinal)),
        ],
    };
};
export const classifyEntityChanges = (entities, lineOf, writeBetween) => {
    const rewritten = new Set();
    const volatile = new Map();
    const spans = [];
    const rewrite = (type, earlier, later) => {
        rewritten.add(type);
        spans.push({ type, earlier: earlier.ordinal, later: later.ordinal });
    };
    const changed = (before, after) => Object.keys(after.object).filter((name) => Object.hasOwn(before.object, name) &&
        !same(before.object[name], after.object[name]));
    for (const entity of entities) {
        const timeline = [...entity.observations].sort((left, right) => left.position - right.position);
        const lastOfLine = new Map();
        const lastOfField = new Map();
        timeline.forEach((after) => {
            const line = JSON.stringify(lineOf(after));
            const repeat = lastOfLine.get(line);
            if (repeat !== undefined) {
                if (writeBetween(repeat, after)) {
                    if (!same(repeat.object, after.object))
                        rewrite(entity.type, repeat, after);
                }
                else
                    for (const name of changed(repeat, after))
                        volatile.set(entity.type, (volatile.get(entity.type) ?? new Set()).add(name));
            }
            const sighting = { observation: after, line };
            for (const name of Object.keys(after.object)) {
                const previous = lastOfField.get(name);
                if (previous !== undefined &&
                    previous.line !== line &&
                    !same(previous.observation.object[name], after.object[name]) &&
                    writeBetween(previous.observation, after))
                    rewrite(entity.type, previous.observation, after);
                lastOfField.set(name, sighting);
            }
            lastOfLine.set(line, after);
        });
    }
    return { rewritten, volatile, spans };
};
