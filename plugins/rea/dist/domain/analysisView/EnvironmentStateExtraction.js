import { appendToMapList } from "../appendToMapList.js";
import { StateRecordChronology, } from "../environment/StateRecordChronology.js";
import { jsonByteLength } from "../jsonSerialization.js";
import { compareUnicodeCodePoints as compare } from "../unicodeCodePointOrder.js";
import { environmentCollectionKey, environmentEntityKey, } from "./environmentStateIdentity.js";
import { succeeded, ownMember, apiBaseLengths, at, collectionPathOf, deletedFlag, identifies, IDENTITY_NAMES, identityCandidates, isObject, isQueryPost, isSafeHttpMethod, stateValueRetentionBytes, lastSegmentValue, STATE_BODY_LIMIT_BYTES, listItems, markedDeleted, locateItem, locateList, projectsFields, rootOf, selectsSomeFields, same, scalarText, writeSpanCheck, requestJson, requestLine, } from "./environmentStateRules.js";
import { ENTRY_BYTES, textBytes } from "./webNetworkRouteTemplates.js";
import { classifyEntityChanges, compareObservedEntities, mergeObservedEntity, } from "./environmentStateMerge.js";
import { orderByWholeLines } from "./environmentStateInitialOrder.js";
import { rewriteCuts } from "./environmentStateRewrites.js";
import { checkItemPlan, checkListPlan, } from "./environmentStateGate.js";
import { StateWriteCutoffs } from "./environmentStateWriteCutoffs.js";
import { createdIdsOf, creationLimit, readType, respondedIds, } from "./environmentStateWriteLinks.js";
import { extractWrites } from "./environmentStateWrites.js";
import { dropObservations, lineShapes, shapesOtherwise, withoutVariants, } from "./environmentStateVariants.js";
import { stateWritesOf } from "./environmentStateQueryCalls.js";
import { declaredMembers, envelopeMembers, mintedFor, perResponseMembers, } from "./environmentStateResponseMembers.js";
class StateBudgetExhausted extends Error {
}
const memberNames = (body, pointer) => {
    const object = at(body, pointer);
    return isObject(object) ? Object.keys(object) : [];
};
export class EnvironmentStateExtraction {
    #tools;
    #records;
    #chronology;
    #budget;
    #byOrdinal;
    #readOnly = new Set();
    #writes = [];
    #writeWithin = () => false;
    #bases;
    #writeCutoffs;
    #initLimits = new Map();
    #created;
    #identity = new Map();
    #views = new Map();
    #plans = [];
    #entities = new Map();
    #volatile = new Map();
    #rewritten = new Set();
    #spans = [];
    #cuts = new Map();
    #minted;
    #merged = new Map();
    #collections;
    constructor(input) {
        this.#tools = input.tools;
        this.#records = input.records;
        this.#chronology = new StateRecordChronology(input.records, input.timeline);
        this.#budget = input.budget;
        this.#byOrdinal = new Map(input.records.map((record) => [record.ordinal, record]));
        this.#bases = apiBaseLengths(input.tools.map((tool) => tool.path_template));
    }
    #findWrites() {
        const release = this.#budget.checkpoint();
        ({ readOnly: this.#readOnly, writes: this.#writes } = stateWritesOf(this.#tools, this.#records, {
            withBody: (ordinal, use) => this.#withBody(ordinal, use),
            request: (ordinal) => this.#requestBody(ordinal),
            retain: (bytes) => this.#retain(bytes),
        }, this.#chronology));
        release();
        this.#writeWithin = writeSpanCheck(this.#writes, this.#chronology);
    }
    run() {
        try {
            this.#findWrites();
            if (this.#writes.length > 0) {
                this.#writeCutoffs = new StateWriteCutoffs(this.#writes, this.#bases, (left, right) => this.#chronology.positions.get(left.ordinal) <
                    this.#chronology.positions.get(right.ordinal), (bytes) => this.#retain(bytes));
                this.#creations();
            }
            const release = this.#budget.checkpoint();
            let candidates = this.#plan();
            if (this.#cutRewrites()) {
                release();
                candidates = this.#plan();
            }
            const gate = this.#gateContext();
            for (const plan of this.#plans)
                if (this.#rewritten.has(plan.type))
                    this.#recorded(plan.tool, "fields-differ");
                else
                    this.#views.set(plan.tool.name, plan.item ? checkItemPlan(gate, plan) : checkListPlan(gate, plan));
            return this.#withWrites(this.#result(this.#documents(candidates)));
        }
        catch (cause) {
            if (cause instanceof StateBudgetExhausted)
                return null;
            throw cause;
        }
    }
    #plan() {
        const candidates = this.#candidates();
        for (const candidate of candidates.filter((entry) => entry.item))
            this.#planItem(candidate);
        for (const candidate of candidates.filter((entry) => !entry.item))
            this.#planList(candidate);
        for (const plan of this.#plans)
            this.#observePlan(plan);
        this.#dropVariants();
        orderByWholeLines(this.#entities.values(), (ordinal) => this.#byOrdinal.get(ordinal)?.query);
        this.#classifyChanges();
        this.#merge();
        return candidates;
    }
    #dropVariants() {
        const shapes = lineShapes(this.#entities.values(), (bytes) => this.#retain(bytes));
        const dropped = new Set();
        for (const [index, plan] of this.#plans.entries()) {
            const split = withoutVariants(plan, {
                shapeOf: (record) => shapes.get(record.ordinal),
                queryOf: (ordinal) => {
                    const record = this.#byOrdinal.get(ordinal);
                    return record !== undefined && succeeded(record)
                        ? record.query
                        : undefined;
                },
                position: (ordinal) => this.#chronology.positions.get(ordinal),
                retain: (bytes) => this.#retain(bytes),
                checkpoint: () => this.#budget.checkpoint(),
            });
            if (split === undefined)
                continue;
            this.#retain(ENTRY_BYTES * (split.dropped.size + 2));
            this.#plans[index] = split.plan;
            dropObservations(this.#entities, split.dropped);
            for (const ordinal of split.dropped)
                dropped.add(ordinal);
        }
        this.#spans = this.#spans.filter((span) => !dropped.has(span.later));
    }
    #cutRewrites() {
        this.#cuts = rewriteCuts(this.#spans.filter((span) => this.#rewritten.has(span.type)), this.#writes, this.#byOrdinal, this.#chronology);
        if (this.#cuts.size === 0)
            return false;
        for (const map of [this.#initLimits, this.#identity, this.#views])
            map.clear();
        for (const map of [this.#entities, this.#volatile, this.#merged])
            map.clear();
        this.#rewritten.clear();
        this.#plans.length = 0;
        this.#spans = [];
        this.#collections = undefined;
        return true;
    }
    #withWrites(state) {
        return {
            ...state,
            ...extractWrites(state, {
                tools: this.#tools,
                records: this.#records,
                readOnly: this.#readOnly,
                chronology: this.#chronology,
                volatileOf: (type) => this.#volatileOf(type),
                io: {
                    withBody: (ordinal, use) => this.#withBody(ordinal, use),
                    requestBody: (ordinal) => this.#parsedRequestBody(ordinal),
                    withRequestBody: (ordinal, use) => this.#withRequestBody(ordinal, use),
                    emptyResponse: (ordinal) => this.#budget.emptyResponse(ordinal),
                    retain: (bytes) => this.#retain(bytes),
                    queryOf: (ordinal) => {
                        const record = this.#byOrdinal.get(ordinal);
                        return record !== undefined && succeeded(record)
                            ? record.query
                            : undefined;
                    },
                },
            }),
        };
    }
    #withRequestBody(ordinal, use) {
        const value = this.#budget.withRequestBody(ordinal, use);
        if (value === null)
            throw new StateBudgetExhausted();
        return value;
    }
    #parsedRequestBody(ordinal) {
        return this.#withRequestBody(ordinal, (body) => body);
    }
    #requestBody(ordinal) {
        return requestJson(this.#parsedRequestBody(ordinal));
    }
    #retain(bytes) {
        if (!this.#budget.retain(bytes))
            throw new StateBudgetExhausted();
    }
    #withBody(ordinal, use) {
        try {
            const parsed = this.#budget.body(ordinal);
            if (parsed === null)
                throw new StateBudgetExhausted();
            return use(parsed.kind === "json" ? parsed.value : undefined);
        }
        finally {
            this.#budget.release();
        }
    }
    #recorded(tool, reason) {
        this.#views.set(tool.name, { tool: tool.name, shape: "recorded", reason });
    }
    #candidates() {
        const candidates = [];
        for (const tool of this.#tools) {
            if (isQueryPost(tool.method, tool.path_template) ||
                this.#readOnly.has(tool.name))
                this.#recorded(tool, "query-body");
            else if (tool.method !== "GET" && isSafeHttpMethod(tool.method))
                this.#recorded(tool, "method-replay");
            if (tool.method !== "GET")
                continue;
            candidates.push({ tool, ...readType(tool.path_template) });
        }
        return candidates;
    }
    #initLimit(template) {
        if (this.#writeCutoffs === undefined)
            return undefined;
        if (this.#initLimits.has(template))
            return this.#initLimits.get(template);
        const first = this.#writeCutoffs.first(rootOf(template, this.#bases));
        const bound = creationLimit(this.#creations(), {
            type: template,
            chronology: this.#chronology,
            tools: this.#tools,
            records: this.#byOrdinal,
            position: (record) => this.#chronology.positions.get(record.ordinal),
            withBody: (ordinal, use) => this.#withBody(ordinal, use),
            retain: (bytes) => this.#retain(bytes),
        }, first) ?? first;
        const cut = this.#cuts.get(template);
        const limit = cut !== undefined &&
            (bound === undefined ||
                this.#chronology.positions.get(cut.ordinal) <
                    this.#chronology.positions.get(bound.ordinal))
            ? cut
            : bound;
        this.#retain(ENTRY_BYTES + textBytes(template.length));
        this.#initLimits.set(template, limit);
        return limit;
    }
    #creations() {
        this.#created ??= createdIdsOf(this.#writes, (ordinal) => {
            const ids = this.#withBody(ordinal, respondedIds);
            this.#retain(ENTRY_BYTES + textBytes(ids.join("").length));
            return ids;
        });
        return this.#created;
    }
    #beforeInitLimit(record, limit) {
        return (limit === undefined ||
            (this.#chronology.positions.get(record.ordinal) <
                this.#chronology.positions.get(limit.ordinal) &&
                this.#chronology.completedBefore(record, limit)));
    }
    #initRecordings(tool, template) {
        const limit = this.#initLimit(template);
        return tool.record_ordinals
            .map((ordinal) => this.#byOrdinal.get(ordinal))
            .filter((record) => record !== undefined &&
            succeeded(record) &&
            this.#beforeInitLimit(record, limit))
            .sort((left, right) => this.#chronology.positions.get(left.ordinal) -
            this.#chronology.positions.get(right.ordinal));
    }
    #latestPerLine(recordings) {
        const latest = new Map();
        for (const record of recordings) {
            latest.delete(requestLine(record));
            latest.set(requestLine(record), record);
        }
        return [...latest.values()];
    }
    #initRecordingsOf(candidate) {
        const recordings = this.#initRecordings(candidate.tool, candidate.type);
        if (recordings.length > 0)
            return recordings;
        this.#recorded(candidate.tool, "no-init-recording");
        return undefined;
    }
    #addPlan(candidate, pointer, recordings, replayed = {}) {
        this.#plans.push({
            ...candidate,
            pointer,
            recordings,
            latest: this.#latestPerLine(recordings),
            projected: replayed.projected ?? [],
            late: replayed.late ?? [],
            ...(replayed.laterFields === undefined ||
                replayed.laterFields.length === 0
                ? {}
                : { laterFields: replayed.laterFields }),
            ...(replayed.deletedFlag === undefined
                ? {}
                : { deletedFlag: replayed.deletedFlag }),
        });
    }
    #laterFields(tool, type, entity) {
        const limit = this.#initLimit(type);
        const names = [];
        const seen = new Set();
        let flag;
        if (limit === undefined)
            return { laterFields: names };
        for (const ordinal of tool.record_ordinals) {
            const record = this.#byOrdinal.get(ordinal);
            if (record === undefined || !succeeded(record))
                continue;
            const later = (record.query ?? "") === "" && !this.#beforeInitLimit(record, limit);
            if (!later && flag !== undefined)
                continue;
            this.#withBody(ordinal, (body) => {
                const object = body === undefined ? undefined : at(body, entity.pointer);
                if (!isObject(object) || ownMember(object, entity.field) === undefined)
                    return;
                flag ??= deletedFlag(object);
                if (!later)
                    return;
                for (const name of Object.keys(object))
                    if (!seen.has(name)) {
                        seen.add(name);
                        names.push(name);
                        this.#retain(ENTRY_BYTES + textBytes(name.length));
                    }
            });
        }
        if (flag === undefined)
            return { laterFields: names };
        if (!seen.has(flag))
            names.push(flag);
        return { laterFields: names, deletedFlag: flag };
    }
    #addLateProjections(tool, type, projected) {
        const limit = this.#initLimit(type);
        const late = [];
        if (limit === undefined)
            return late;
        for (const ordinal of tool.record_ordinals) {
            const record = this.#byOrdinal.get(ordinal);
            if (record === undefined ||
                !succeeded(record) ||
                this.#beforeInitLimit(record, limit))
                continue;
            const projecting = projectsFields(record.query);
            const selecting = selectsSomeFields(record.query);
            const shaping = shapesOtherwise(record.query);
            if (!projecting && !shaping)
                continue;
            const line = this.#withBody(ordinal, (body) => {
                if (body === undefined)
                    return undefined;
                const located = locateItem(body, lastSegmentValue(record.path));
                if (located === undefined)
                    return projecting ? null : undefined;
                if (!selecting && !shaping)
                    return undefined;
                const names = memberNames(body, located.pointer);
                this.#retain(ENTRY_BYTES * (2 + names.length) +
                    names.reduce((bytes, name) => bytes + textBytes(name.length), 0));
                return { record, members: new Set(names), projecting: selecting };
            });
            if (line === null) {
                this.#retain(ENTRY_BYTES);
                projected.push(ordinal);
            }
            else if (line !== undefined)
                late.push(line);
        }
        return late;
    }
    #planItem(candidate) {
        const { tool, type } = candidate;
        const recordings = this.#initRecordingsOf(candidate);
        if (recordings === undefined)
            return;
        let pointer;
        let keys;
        const kept = [];
        const projected = [];
        for (const record of recordings) {
            const located = this.#withBody(record.ordinal, (body) => body === undefined
                ? null
                : locateItem(body, lastSegmentValue(record.path)));
            if (located === null) {
                this.#recorded(tool, "body-unusable");
                return;
            }
            if (located === undefined && projectsFields(record.query)) {
                this.#retain(ENTRY_BYTES);
                projected.push(record.ordinal);
                continue;
            }
            kept.push(record);
            if (located === undefined ||
                (pointer ?? located.pointer) !== located.pointer) {
                this.#recorded(tool, "no-identity");
                return;
            }
            pointer = located.pointer;
            if (keys === undefined)
                keys = located.keys;
            else {
                const matching = new Set(located.keys);
                keys = keys.filter((key) => matching.has(key));
            }
        }
        const field = IDENTITY_NAMES.find((name) => keys?.includes(name) === true) ?? keys?.[0];
        const known = this.#identity.get(type);
        if (field === undefined ||
            pointer === undefined ||
            (known !== undefined && known.field !== field)) {
            this.#recorded(tool, "no-identity");
            return;
        }
        this.#identity.set(type, { field, basis: "path-parameter" });
        const late = this.#addLateProjections(tool, type, projected);
        projected.sort((left, right) => this.#chronology.positions.get(left) -
            this.#chronology.positions.get(right));
        const later = this.#laterFields(tool, type, { field, pointer });
        this.#addPlan(candidate, pointer, kept, { projected, late, ...later });
    }
    #planList(candidate) {
        const { tool, type } = candidate;
        const initial = this.#initRecordingsOf(candidate);
        if (initial === undefined)
            return;
        const whole = [];
        const projected = [];
        for (const record of initial) {
            if (selectsSomeFields(record.query))
                projected.push(record.ordinal);
            else
                whole.push(record);
        }
        const recordings = whole.length > 0 ? whole : initial;
        const proved = this.#identity.get(type)?.field;
        const fieldsOf = (items) => proved === undefined
            ? identityCandidates(items)
            : identifies(items, proved)
                ? [proved]
                : [];
        let pointer;
        let names;
        const shown = new Set();
        for (const record of recordings) {
            const found = this.#withBody(record.ordinal, (body) => {
                if (body === undefined)
                    return null;
                const located = locateList(body, proved);
                if (pointer !== undefined && located !== pointer)
                    return undefined;
                const items = located === undefined ? undefined : listItems(body, located);
                if (items === undefined)
                    return undefined;
                pointer = located;
                return items.length === 0
                    ? true
                    : { fields: fieldsOf(items), several: items.length > 1 };
            });
            if (found === undefined)
                return;
            if (found === null) {
                this.#recorded(tool, "body-unusable");
                return;
            }
            if (found === true)
                continue;
            if (names === undefined)
                names = found.fields;
            else {
                const matching = new Set(found.fields);
                names = names.filter((name) => matching.has(name));
            }
            if (found.several)
                for (const name of found.fields)
                    shown.add(name);
        }
        const field = (names ?? (proved === undefined ? [] : [proved])).find((name) => name === proved || IDENTITY_NAMES.includes(name) || shown.has(name));
        if (field === undefined || pointer === undefined)
            return;
        if (!this.#identity.has(type))
            this.#identity.set(type, { field, basis: "field-name" });
        this.#retain(ENTRY_BYTES * (initial.length - recordings.length));
        this.#addPlan(candidate, pointer, recordings, {
            projected: whole.length > 0 ? projected : [],
        });
    }
    #observePlan(plan) {
        const memberships = !plan.item &&
            this.#writeWithin(plan.recordings[0], plan.recordings.at(-1))
            ? new Map()
            : undefined;
        for (const record of plan.recordings)
            this.#withBody(record.ordinal, (body) => {
                const located = body === undefined ? undefined : at(body, plan.pointer);
                const objects = plan.item
                    ? isObject(located)
                        ? [located]
                        : []
                    : body === undefined
                        ? []
                        : (listItems(body, plan.pointer) ?? []);
                if (memberships !== undefined)
                    this.#observeMembership(plan, record, objects, memberships);
                objects.forEach((object, index) => this.#observe(plan, record, object, index));
            });
    }
    #observeMembership(plan, record, objects, memberships) {
        const line = requestLine(record);
        let previous = memberships.get(line);
        const earlier = previous?.record;
        if (previous === undefined) {
            this.#retain(ENTRY_BYTES * 2 + textBytes(line.length));
            previous = { record, ids: new Set(), capacity: 0 };
            memberships.set(line, previous);
        }
        if (objects.length > previous.capacity) {
            this.#retain((objects.length - previous.capacity) * ENTRY_BYTES * 4);
            previous.capacity = objects.length;
        }
        const field = this.#identity.get(plan.type).field;
        let changed = previous.ids.size !== objects.length;
        for (const object of objects)
            if (!previous.ids.delete(scalarText(ownMember(object, field))))
                changed = true;
        if (previous.ids.size > 0)
            changed = true;
        if (earlier !== undefined &&
            changed &&
            this.#writeWithin(earlier, record)) {
            this.#retain(ENTRY_BYTES * 4);
            this.#spans.push({
                type: plan.type,
                earlier: earlier.ordinal,
                later: record.ordinal,
            });
        }
        previous.ids.clear();
        for (const object of objects)
            previous.ids.add(scalarText(ownMember(object, field)));
        previous.record = record;
    }
    #observe(plan, record, object, index) {
        const field = this.#identity.get(plan.type).field;
        const id = scalarText(ownMember(object, field));
        if (id === undefined)
            return;
        const collection = collectionPathOf(record, plan.item);
        const key = environmentEntityKey(plan.type, collection, id);
        const position = this.#chronology.positions.get(record.ordinal);
        let entity = this.#entities.get(key);
        if (entity === undefined) {
            this.#retain(ENTRY_BYTES * 4 + textBytes(key.length));
            entity = {
                type: plan.type,
                collection,
                id,
                order: [position, index],
                observations: [],
            };
            this.#entities.set(key, entity);
        }
        else {
            const [first, at] = entity.order;
            if (position < first || (position === first && index < at))
                entity.order = [position, index];
        }
        this.#retain(ENTRY_BYTES + stateValueRetentionBytes(object));
        entity.observations.push({
            position,
            index,
            ordinal: record.ordinal,
            tool: plan.tool.name,
            item: plan.item,
            object,
        });
    }
    #classifyChanges() {
        const recordOf = (observation) => this.#byOrdinal.get(observation.ordinal);
        const changes = classifyEntityChanges(this.#entities.values(), (observation) => [observation.tool, requestLine(recordOf(observation))], (earlier, later) => this.#writeWithin(recordOf(earlier), recordOf(later)));
        this.#retain(ENTRY_BYTES * 4 * changes.spans.length);
        for (const span of changes.spans)
            this.#spans.push(span);
        for (const { type } of this.#spans)
            this.#rewritten.add(type);
        for (const [type, names] of changes.volatile)
            this.#volatile.set(type, names);
    }
    #merge() {
        for (const entity of [...this.#entities.values()].sort(compareObservedEntities))
            this.#merged.set(environmentEntityKey(entity.type, entity.collection, entity.id), mergeObservedEntity(entity));
    }
    #gateContext() {
        this.#minted ??= perResponseMembers({
            records: this.#records,
            withBody: (ordinal, use) => this.#withBody(ordinal, use),
            writeWithin: this.#writeWithin,
            retain: (bytes) => this.#retain(bytes),
            checkpoint: () => this.#budget.checkpoint(),
        });
        return {
            minted: this.#minted,
            withBody: (ordinal, use) => this.#withBody(ordinal, use),
            retain: (bytes) => this.#retain(bytes),
            entity: (type, collection, id) => this.#merged.get(environmentEntityKey(type, collection, id)),
            inCollection: (type, collection) => this.#inCollection(type, collection),
            heldFields: (type) => {
                const fields = new Set();
                for (const entity of this.#merged.values())
                    if (entity.type === type) {
                        for (const name of Object.keys(entity.fields))
                            fields.add(name);
                        for (const view of entity.view_fields)
                            for (const name of Object.keys(view.fields))
                                fields.add(name);
                    }
                return fields;
            },
            volatileOf: (type) => this.#volatileOf(type),
            idField: (type) => this.#identity.get(type).field,
            queryOf: (ordinal) => {
                const record = this.#byOrdinal.get(ordinal);
                return record !== undefined && succeeded(record)
                    ? record.query
                    : undefined;
            },
        };
    }
    #volatileOf(type) {
        return this.#volatile.get(type) ?? new Set();
    }
    #inCollection(type, collection) {
        if (this.#collections === undefined) {
            this.#retain(ENTRY_BYTES * (this.#merged.size + 1));
            this.#collections = new Map();
            for (const entity of this.#merged.values()) {
                if (markedDeleted(entity.fields))
                    continue;
                const key = environmentCollectionKey(entity.type, entity.collection);
                appendToMapList(this.#collections, key, entity);
            }
        }
        return (this.#collections.get(environmentCollectionKey(type, collection)) ?? []);
    }
    #documents(candidates) {
        const documents = [];
        for (const { tool, item } of candidates) {
            if (item || this.#views.has(tool.name))
                continue;
            const recordings = this.#initRecordings(tool, tool.path_template);
            const latest = this.#latestPerLine(recordings);
            if (latest.length !== 1) {
                const paths = new Set(latest.map((record) => record.path));
                this.#recorded(tool, latest.length === 0
                    ? "no-init-recording"
                    : paths.size > 1
                        ? "path-varies"
                        : "query-varies");
                continue;
            }
            const record = latest[0];
            if (recordings.some((after, index) => index > 0 &&
                this.#writeWithin(recordings[index - 1], after) &&
                this.#withBody(recordings[index - 1].ordinal, (before) => this.#withBody(after.ordinal, (body) => !same(before, body))))) {
                this.#recorded(tool, "fields-differ");
                continue;
            }
            const value = this.#withBody(record.ordinal, (body) => body);
            if (value === undefined) {
                this.#recorded(tool, "body-unusable");
                continue;
            }
            if (jsonByteLength(value) > STATE_BODY_LIMIT_BYTES) {
                this.#recorded(tool, "rendered-oversize");
                continue;
            }
            this.#retain(ENTRY_BYTES +
                stateValueRetentionBytes(value) +
                textBytes(record.path.length));
            documents.push({
                tool: tool.name,
                path: record.path,
                value,
                record_ordinal: record.ordinal,
            });
            const minted = mintedFor(this.#minted ?? new Map(), [record]);
            this.#views.set(tool.name, {
                tool: tool.name,
                shape: "document",
                checked_record_ordinals: [record.ordinal],
                ...declaredMembers(envelopeMembers(value, minted), (bytes) => this.#retain(bytes)),
            });
        }
        return documents.sort((left, right) => compare(left.tool, right.tool));
    }
    #result(documents) {
        const backed = new Set();
        const backedTypes = new Set();
        for (const view of this.#views.values())
            if (view.shape === "item" || view.shape === "list") {
                this.#retain(ENTRY_BYTES);
                backed.add(view.tool);
                if (!backedTypes.has(view.type)) {
                    this.#retain(ENTRY_BYTES);
                    backedTypes.add(view.type);
                }
            }
        const types = [...this.#identity.entries()]
            .filter(([type]) => backedTypes.has(type))
            .map(([type, { field, basis }]) => ({
            collection_template: type,
            id_field: field,
            id_basis: basis,
            init_before_ordinal: this.#initLimit(type)?.ordinal ?? null,
            volatile_fields: [...this.#volatileOf(type)].sort(compare),
        }))
            .sort((left, right) => compare(left.collection_template, right.collection_template));
        const typed = new Set(types.map((type) => type.collection_template));
        return {
            types,
            entities: [...this.#merged.values()]
                .filter((entity) => typed.has(entity.type))
                .map((entity) => ({
                ...entity,
                view_fields: entity.view_fields.filter((view) => backed.has(view.tool)),
            })),
            documents,
            views: this.#tools.flatMap((tool) => {
                const view = this.#views.get(tool.name);
                return view === undefined ? [] : [view];
            }),
        };
    }
}
