import { ENTRY_BYTES, textBytes } from "./webNetworkRouteTemplates.js";
import { succeeded, ownMember, at, isObject, markedDeleted, stateValueRetentionBytes, scalarText, } from "./environmentStateRules.js";
import { collectionTarget, entityTarget, itemTarget, } from "./environmentStateWriteChecks.js";
export class UnseenEntities {
    facts;
    #held;
    #unplannedAt = [];
    constructor(initial, facts) {
        this.facts = facts;
        this.#held = new Set(initial.map((entity) => entityTarget(entity.type, entity.collection, entity.id)));
    }
    touched(entity) {
        const key = entityTarget(entity.type, entity.collection, entity.id);
        if (this.#held.has(key))
            return;
        this.facts.io.retain(ENTRY_BYTES + textBytes(key.length));
        this.#held.add(key);
    }
    unplanned(index) {
        this.facts.io.retain(ENTRY_BYTES);
        this.#unplannedAt.push(index);
    }
    adopt(view, read) {
        const { record, index } = read;
        const { state, lastCheck } = this.facts;
        if (!succeeded(record) || !this.#unplannedAt.some((write) => write < index))
            return undefined;
        const { collection, id } = itemTarget(state, view.type, record);
        const key = entityTarget(view.type, collection, id);
        if (this.#held.has(key) || state.entity(view.type, collection, id))
            return undefined;
        const since = Math.max(lastCheck.get(key) ?? -1, lastCheck.get(collectionTarget(view.type, collection)) ?? -1);
        if (!this.#unplannedAt.some((write) => write > since && write < index))
            return undefined;
        const object = this.facts.io.withBody(record.ordinal, (body) => body === undefined || body === null ? undefined : at(body, view.pointer));
        const idField = this.facts.idField(view.type);
        if (!isObject(object) ||
            markedDeleted(object) ||
            idField === undefined ||
            scalarText(ownMember(object, idField)) !== id)
            return undefined;
        const entity = {
            type: view.type,
            collection,
            id,
            fields: object,
            view_fields: [],
            record_ordinals: [],
        };
        this.facts.io.retain(ENTRY_BYTES * 4 +
            textBytes(key.length) +
            stateValueRetentionBytes(object));
        state.put(entity);
        this.#held.add(key);
        return entity;
    }
}
