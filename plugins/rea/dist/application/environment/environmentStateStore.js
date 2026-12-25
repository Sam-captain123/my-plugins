import { environmentCollectionKey, environmentEntityKey, } from "../../domain/analysisView/environmentStateIdentity.js";
import { markedDeleted, } from "../../domain/analysisView/environmentStateRules.js";
import { nextSequence } from "../../domain/environment/environmentStateWriteValues.js";
import { AnalysisInputError, AnalysisResourceConstraintError, } from "../../domain/analysisErrorCore.js";
import { Budget } from "../../domain/budget.js";
import { jsonByteLength } from "../../domain/jsonSerialization.js";
import { err, ok } from "../../domain/result.js";
import { ENVIRONMENT_SERVE_OPERATION } from "./environmentSource.js";
import { entityKey, parseStateDocument, STATE_INTAKE_LIMIT_BYTES, } from "./environmentStateDocument.js";
const ENVIRONMENT_COLLECTION_HISTORY_LIMIT_BYTES = 1024 * 1024;
const collectionHistoryCost = (state, type, collection) => {
    let sequenceBytes = 0;
    for (const plan of state.writes.values()) {
        if (!plan.served || plan.target !== type)
            continue;
        for (const rule of plan.rules) {
            if (rule.rule === "sequence" && rule.scope === "collection")
                sequenceBytes +=
                    64 +
                        Buffer.byteLength(plan.tool, "utf8") +
                        1 +
                        Buffer.byteLength(rule.field, "utf8") +
                        1 +
                        Buffer.byteLength(collection, "utf8");
            else if (rule.rule === "identity" && rule.generator === "sequence")
                sequenceBytes +=
                    64 +
                        Buffer.byteLength(type, "utf8") +
                        1 +
                        Buffer.byteLength(rule.field, "utf8") +
                        1 +
                        Buffer.byteLength(collection, "utf8");
        }
    }
    return 64 + Buffer.byteLength(collection, "utf8") + sequenceBytes;
};
const itemsBytes = (items) => items.reduce((sum, item) => sum + jsonByteLength(item), 0) +
    Math.max(0, items.length - 1);
const snapshotOf = (state, entities, documents) => ({
    rea_state: {
        version: 1,
        state_evidence_id: state.evidenceId,
        types: state.types,
        entities,
        documents,
    },
});
export const initialStateBytes = (state) => jsonByteLength(snapshotOf(state, [], [])) +
    itemsBytes(state.entities) +
    itemsBytes(state.documents);
export class EnvironmentStateStore {
    state;
    #entities = new Map();
    #storedDeleted = new Map();
    #collections = new Map();
    #typeCollections = new Map();
    #collectionEntityCounts = new Map();
    #documents = new Map();
    #content = { entities: [], documents: [] };
    #entityIds;
    #types;
    #clockStart;
    #bytes = 0;
    #frameBytes;
    #initialBytes;
    #writes = 0;
    #sequences = new Map();
    #started = [];
    #createdTypes = new Set();
    #knownCollections = new Map();
    #collectionHistoryBytes = 0;
    #evidenceCollections = new Map();
    #deleted = new Map();
    #deletedBytes = new Budget(STATE_INTAKE_LIMIT_BYTES);
    constructor(state) {
        this.state = state;
        this.#types = new Map(state.types.map((type) => [type.collection_template, type]));
        this.#clockStart =
            state.writeClock === null ? 0 : Date.parse(state.writeClock);
        this.#frameBytes = jsonByteLength(snapshotOf(state, [], []));
        this.#initialBytes = initialStateBytes(state);
        this.reset();
    }
    reset() {
        this.#install(this.state, this.#initialBytes);
        this.#evidenceCollections = new Map(this.#typeCollections);
        this.#restart();
    }
    replace(document) {
        return this.#replace(document, false);
    }
    replaceOwnedDocument(document) {
        return this.#replace(document, true);
    }
    #replace(document, owned) {
        const content = parseStateDocument(this.state, document, owned);
        if (!content.ok)
            return content;
        const bytes = this.#contentBytes(content.value);
        if (bytes > STATE_INTAKE_LIMIT_BYTES)
            return err(new AnalysisInputError(ENVIRONMENT_SERVE_OPERATION, {
                userMessage: `The state would exceed ${String(STATE_INTAKE_LIMIT_BYTES)} bytes as data/get writes it.`,
            }, [
                {
                    path: [],
                    reason: "out_of_range",
                    message: `would exceed ${String(STATE_INTAKE_LIMIT_BYTES)} bytes as data/get writes it`,
                    maximum: STATE_INTAKE_LIMIT_BYTES,
                },
            ]));
        this.#install(content.value, bytes);
        this.#restart();
        return ok(undefined);
    }
    pendingWrite() {
        const count = this.#writes + 1;
        return { count, clockMs: this.#clockStart + count * 1000 };
    }
    commitWrite(sequences) {
        this.#writes += 1;
        for (const [key, value] of sequences) {
            const taken = this.#sequences.get(key);
            this.#sequences.set(key, taken === undefined ? value : Math.max(taken, value));
        }
    }
    sequenceAfter(key, held) {
        return nextSequence(held, this.#sequences.get(key));
    }
    #restart() {
        this.#writes = 0;
        this.#sequences.clear();
        this.#started = this.#content.entities;
        this.#createdTypes.clear();
        this.#knownCollections.clear();
        this.#collectionHistoryBytes = 0;
        this.#deleted.clear();
        this.#deletedBytes.restore(0);
        for (const [type, collections] of this.#typeCollections)
            for (const collection of collections)
                this.#rememberCollection(type, collection);
        for (const [type, collections] of this.#evidenceCollections)
            for (const collection of collections)
                this.#rememberCollection(type, collection);
    }
    #rememberCollection(type, collection) {
        const known = this.#knownCollections.get(type) ?? new Set();
        known.add(collection);
        this.#knownCollections.set(type, known);
    }
    createdInto(type) {
        return this.#createdTypes.has(type);
    }
    startedWith(type) {
        return this.#started.filter((entity) => entity.type === type);
    }
    ofType(type) {
        return this.#content.entities.filter((entity) => entity.type === type && !markedDeleted(entity.fields));
    }
    insert(entity, index) {
        const key = entityKey(entity);
        const replaced = this.#storedDeleted.get(key);
        const entities = replaced === undefined
            ? this.#content.entities
            : this.#content.entities.filter((held) => held !== replaced);
        const bytes = this.#grown(jsonByteLength(entity) -
            (replaced === undefined ? 0 : jsonByteLength(replaced)) +
            (replaced === undefined && entities.length > 0 ? 1 : 0));
        if (!bytes.ok)
            return bytes;
        const known = this.#knownCollections.get(entity.type);
        const newCollectionBytes = known?.has(entity.collection) === true
            ? 0
            : collectionHistoryCost(this.state, entity.type, entity.collection);
        if (newCollectionBytes > 0) {
            const historyBytes = this.#collectionHistoryBytes + newCollectionBytes;
            if (historyBytes > ENVIRONMENT_COLLECTION_HISTORY_LIMIT_BYTES)
                return err(new AnalysisResourceConstraintError(ENVIRONMENT_SERVE_OPERATION, "capacity", "Served collection history would exceed its deterministic accounting budget", {
                    max_collection_history_bytes: ENVIRONMENT_COLLECTION_HISTORY_LIMIT_BYTES,
                    collection_history_bytes: historyBytes,
                }, {
                    measuredExhaustion: true,
                    retryable: false,
                    remediationAction: "Reset the served state or load a smaller state to clear generated collection history, then use fewer distinct collection paths.",
                }));
        }
        const members = this.inCollection(entity.type, entity.collection);
        const anchor = index < members.length
            ? entities.indexOf(members[index])
            : members.length > 0
                ? entities.indexOf(members.at(-1)) + 1
                : entities.length;
        const nextEntities = [
            ...entities.slice(0, anchor),
            entity,
            ...entities.slice(anchor),
        ];
        if (replaced !== undefined) {
            this.#install({ ...this.#content, entities: nextEntities }, bytes.value);
        }
        else {
            const collKey = environmentCollectionKey(entity.type, entity.collection);
            if (markedDeleted(entity.fields)) {
                this.#storedDeleted.set(key, entity);
            }
            else {
                this.#entities.set(key, entity);
                const nextMembers = index < members.length
                    ? [...members.slice(0, index), entity, ...members.slice(index)]
                    : [...members, entity];
                this.#collections.set(collKey, nextMembers);
            }
            const prevCount = this.#collectionEntityCounts.get(collKey) ?? 0;
            this.#collectionEntityCounts.set(collKey, prevCount + 1);
            if (prevCount === 0) {
                const existing = this.#typeCollections.get(entity.type);
                this.#typeCollections.set(entity.type, existing === undefined
                    ? [entity.collection]
                    : [...existing, entity.collection]);
            }
            this.#content = { ...this.#content, entities: nextEntities };
            this.#entityIds = undefined;
            this.#bytes = bytes.value;
        }
        if (newCollectionBytes > 0) {
            this.#rememberCollection(entity.type, entity.collection);
            this.#collectionHistoryBytes += newCollectionBytes;
        }
        this.#createdTypes.add(entity.type);
        return ok(undefined);
    }
    update(entity) {
        return this.updateAll([entity]);
    }
    updateAll(entities, order = []) {
        const replaced = new Map();
        for (const entity of entities) {
            const held = this.#entities.get(entityKey(entity));
            if (held !== undefined)
                replaced.set(held, entity);
        }
        if (replaced.size === 0)
            return ok(undefined);
        let delta = 0;
        for (const [held, entity] of replaced)
            delta += jsonByteLength(entity) - jsonByteLength(held);
        const bytes = this.#grown(delta);
        if (!bytes.ok)
            return bytes;
        if (order.length > 0) {
            const placed = new Set(order.map(entityKey));
            let next = 0;
            this.#install({
                ...this.#content,
                entities: this.#content.entities.map((candidate) => placed.has(entityKey(candidate))
                    ? order[next++]
                    : (replaced.get(candidate) ?? candidate)),
            }, bytes.value);
            return ok(undefined);
        }
        const touchedCollections = new Set();
        for (const [held, entity] of replaced) {
            const key = entityKey(entity);
            const collKey = environmentCollectionKey(entity.type, entity.collection);
            touchedCollections.add(collKey);
            if (markedDeleted(entity.fields)) {
                this.#entities.delete(key);
                this.#storedDeleted.set(key, entity);
            }
            else {
                this.#entities.set(key, entity);
            }
        }
        for (const collKey of touchedCollections) {
            const current = this.#collections.get(collKey);
            if (current === undefined)
                continue;
            const nextMembers = [];
            for (const member of current) {
                const updated = replaced.get(member) ?? member;
                if (!markedDeleted(updated.fields))
                    nextMembers.push(updated);
            }
            if (nextMembers.length === 0)
                this.#collections.delete(collKey);
            else
                this.#collections.set(collKey, nextMembers);
        }
        this.#content = {
            ...this.#content,
            entities: this.#content.entities.map((candidate) => replaced.get(candidate) ?? candidate),
        };
        this.#entityIds = undefined;
        this.#bytes = bytes.value;
        return ok(undefined);
    }
    remove(entity, keep = false) {
        this.removeAll([entity], keep);
    }
    removeAll(entities, keep = false) {
        const held = new Set(entities.flatMap((entity) => {
            const found = this.#entities.get(entityKey(entity));
            return found === undefined ? [] : [found];
        }));
        if (held.size === 0)
            return;
        const kept = this.#content.entities.filter((candidate) => !held.has(candidate));
        let bytes = this.#bytes;
        const touchedCollections = new Map();
        for (const entity of held) {
            bytes -= jsonByteLength(entity);
            this.#entities.delete(entityKey(entity));
            const collKey = environmentCollectionKey(entity.type, entity.collection);
            const entry = touchedCollections.get(collKey);
            if (entry !== undefined)
                entry.count += 1;
            else
                touchedCollections.set(collKey, {
                    type: entity.type,
                    collection: entity.collection,
                    count: 1,
                });
        }
        bytes -= held.size - (kept.length === 0 ? 1 : 0);
        const typesToReorder = new Set();
        for (const [collKey, { type, collection, count }] of touchedCollections) {
            const current = this.#collections.get(collKey);
            const removedFirst = current !== undefined && current.length > 0 && held.has(current[0]);
            if (current !== undefined) {
                const nextMembers = current.filter((member) => !held.has(member));
                if (nextMembers.length === 0)
                    this.#collections.delete(collKey);
                else
                    this.#collections.set(collKey, nextMembers);
            }
            const nextCount = (this.#collectionEntityCounts.get(collKey) ?? 0) - count;
            if (nextCount <= 0) {
                this.#collectionEntityCounts.delete(collKey);
                const typeColls = this.#typeCollections.get(type);
                if (typeColls !== undefined) {
                    const filtered = typeColls.filter((c) => c !== collection);
                    if (filtered.length === 0)
                        this.#typeCollections.delete(type);
                    else
                        this.#typeCollections.set(type, filtered);
                }
            }
            else {
                this.#collectionEntityCounts.set(collKey, nextCount);
                if (removedFirst && (this.#typeCollections.get(type)?.length ?? 0) > 1)
                    typesToReorder.add(type);
            }
        }
        this.#content = { ...this.#content, entities: kept };
        for (const type of typesToReorder) {
            const seen = new Set();
            const ordered = [];
            for (const candidate of kept) {
                if (candidate.type !== type || seen.has(candidate.collection))
                    continue;
                seen.add(candidate.collection);
                ordered.push(candidate.collection);
            }
            if (ordered.length === 0)
                this.#typeCollections.delete(type);
            else
                this.#typeCollections.set(type, ordered);
        }
        this.#entityIds = undefined;
        this.#bytes = bytes;
        if (keep)
            for (const entity of held)
                this.#keepDeleted(entity);
    }
    deleted(type, collection, id) {
        const key = environmentEntityKey(type, collection, id);
        return this.#entities.has(key)
            ? undefined
            : (this.#storedDeleted.get(key) ?? this.#deleted.get(key));
    }
    #keepDeleted(entity) {
        const key = entityKey(entity);
        const earlier = this.#deleted.get(key);
        if (earlier !== undefined) {
            this.#deleted.delete(key);
            this.#deletedBytes.refund(jsonByteLength(earlier));
        }
        const kept = this.#deletedBytes.chargeEvicting(jsonByteLength(entity), () => {
            const oldest = this.#deleted.entries().next();
            if (oldest.done === true)
                return undefined;
            this.#deleted.delete(oldest.value[0]);
            return jsonByteLength(oldest.value[1]);
        });
        if (kept)
            this.#deleted.set(key, entity);
    }
    entityIds() {
        if (this.#entityIds === undefined) {
            const ids = new Set();
            for (const entity of this.#content.entities)
                ids.add(entity.id);
            this.#entityIds = ids;
        }
        return this.#entityIds;
    }
    setDocument(tool, value) {
        const held = this.#documents.get(tool);
        if (held === undefined)
            return ok(undefined);
        const written = { tool: held.tool, path: held.path, value };
        const bytes = this.#grown(jsonByteLength(written) - jsonByteLength(held));
        if (!bytes.ok)
            return bytes;
        this.#documents.set(tool, written);
        this.#content = {
            ...this.#content,
            documents: this.#content.documents.map((document) => document === held ? written : document),
        };
        this.#bytes = bytes.value;
        return ok(undefined);
    }
    #grown(delta) {
        const bytes = this.#bytes + delta;
        if (delta <= 0 || bytes <= STATE_INTAKE_LIMIT_BYTES)
            return ok(bytes);
        return err(new AnalysisResourceConstraintError(ENVIRONMENT_SERVE_OPERATION, "capacity", "The write would take the served state past the size data/add loads", { max_state_bytes: STATE_INTAKE_LIMIT_BYTES, state_bytes: bytes }, {
            measuredExhaustion: true,
            retryable: false,
            remediationAction: "Delete entities, or restore a smaller state with data/reset or data/add.",
        }));
    }
    type(collectionTemplate) {
        return this.#types.get(collectionTemplate);
    }
    entity(type, collection, id) {
        return this.#entities.get(environmentEntityKey(type, collection, id));
    }
    inCollection(type, collection) {
        return (this.#collections.get(environmentCollectionKey(type, collection)) ?? []);
    }
    collectionsOf(type) {
        return this.#typeCollections.get(type) ?? [];
    }
    knownCollectionsOf(type) {
        const known = new Set();
        for (const collection of this.collectionsOf(type))
            if (this.#collections.has(environmentCollectionKey(type, collection)))
                known.add(collection);
        for (const collection of this.#knownCollections.get(type) ?? [])
            known.add(collection);
        return [...known];
    }
    document(tool) {
        return this.#documents.get(tool);
    }
    snapshot() {
        return snapshotOf(this.state, this.#content.entities, this.#content.documents);
    }
    byteLength() {
        return this.#bytes;
    }
    #contentBytes(content) {
        return (this.#frameBytes +
            itemsBytes(content.entities) +
            itemsBytes(content.documents));
    }
    #install(content, bytes) {
        const entities = new Map();
        const storedDeleted = new Map();
        const collections = new Map();
        const typeCollections = new Map();
        const collectionEntityCounts = new Map();
        const typeCollectionSets = new Map();
        const recordTypeCollection = (type, collection) => {
            let seen = typeCollectionSets.get(type);
            if (seen === undefined) {
                seen = new Set([collection]);
                typeCollectionSets.set(type, seen);
                typeCollections.set(type, [collection]);
                return;
            }
            if (!seen.has(collection)) {
                seen.add(collection);
                typeCollections.get(type).push(collection);
            }
        };
        for (const entity of content.entities) {
            const collKey = environmentCollectionKey(entity.type, entity.collection);
            collectionEntityCounts.set(collKey, (collectionEntityCounts.get(collKey) ?? 0) + 1);
            if (markedDeleted(entity.fields)) {
                storedDeleted.set(entityKey(entity), entity);
                recordTypeCollection(entity.type, entity.collection);
                continue;
            }
            entities.set(entityKey(entity), entity);
            const members = collections.get(collKey);
            if (members !== undefined) {
                members.push(entity);
                continue;
            }
            collections.set(collKey, [entity]);
            recordTypeCollection(entity.type, entity.collection);
        }
        this.#entities = entities;
        this.#storedDeleted = storedDeleted;
        this.#collections = collections;
        this.#typeCollections = typeCollections;
        this.#collectionEntityCounts = collectionEntityCounts;
        this.#documents = new Map(content.documents.map((document) => [document.tool, document]));
        this.#content = content;
        this.#entityIds = undefined;
        this.#bytes = bytes;
    }
}
