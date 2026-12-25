import { escapeJsonPointerToken } from "../../domain/jsonPointer.js";
import { isUuid } from "../../domain/environment/environmentStateWriteValues.js";
import { isRecord } from "../../kernel/isRecord.js";
export const ID_FIELD = /^(id|uuid|guid)$|(_id|Id|ID|_uuid|Uuid)$/u;
const isScalarId = (value) => (typeof value === "string" && value !== "") ||
    (typeof value === "number" && Number.isFinite(value));
export const IDENTITY_FIELD = /^(id|uuid|guid)$/u;
export class IdMap {
    #toEnv = new Map();
    #toLive = new Map();
    #scoped = new Map();
    #envValues = new Set();
    #stateReferenceFields = new Map();
    #ambiguousEnvValues = new Set();
    #conflicts = 0;
    learn(live, env, scope, stateReferenceField) {
        const liveKey = String(live);
        const envKey = String(env);
        if (scope !== undefined && !this.#pairScoped(scope, liveKey, env, envKey))
            return;
        if (scope !== undefined && liveKey === envKey)
            return;
        const known = this.#toEnv.get(liveKey);
        if (known !== undefined) {
            if (String(known) !== envKey) {
                this.#conflicts += 1;
                if (liveKey === envKey)
                    this.#ambiguousEnvValues.add(String(known));
            }
            else if (stateReferenceField !== undefined)
                this.#noteStateReference(liveKey, stateReferenceField);
            return;
        }
        const knownLive = this.#toLive.get(envKey);
        if (knownLive !== undefined) {
            this.#conflicts += 1;
            if (String(knownLive) === envKey || liveKey === envKey)
                this.#ambiguousEnvValues.add(envKey);
            return;
        }
        this.#toEnv.set(liveKey, env);
        this.#toLive.set(envKey, live);
        this.#envValues.add(envKey);
        if (stateReferenceField !== undefined)
            this.#noteStateReference(liveKey, stateReferenceField);
    }
    #pairScoped(scope, liveKey, env, envKey) {
        const scoped = this.#scoped.get(scope) ?? new Map();
        const known = scoped.get(liveKey);
        if (known !== undefined) {
            if (String(known) !== envKey)
                this.#conflicts += 1;
            return false;
        }
        for (const value of scoped.values()) {
            if (String(value) === envKey) {
                this.#conflicts += 1;
                return false;
            }
        }
        scoped.set(liveKey, env);
        this.#scoped.set(scope, scoped);
        this.#envValues.add(envKey);
        return true;
    }
    env(live, scope) {
        const liveKey = String(live);
        const scoped = scope === undefined ? undefined : this.#scoped.get(scope)?.get(liveKey);
        if (scoped !== undefined)
            return scoped;
        const global = this.#toEnv.get(liveKey);
        return global !== undefined && !this.#ambiguousEnvValues.has(String(global))
            ? global
            : undefined;
    }
    hasLive(value) {
        const key = String(value);
        return (this.#toEnv.has(key) ||
            [...this.#scoped.values()].some((scoped) => scoped.has(key)));
    }
    hasEnv(value) {
        return this.#envValues.has(String(value));
    }
    #noteStateReference(value, field) {
        const fields = this.#stateReferenceFields.get(value) ?? new Set();
        fields.add(field);
        this.#stateReferenceFields.set(value, fields);
    }
    isStateReference(value, field) {
        return this.#stateReferenceFields.get(String(value))?.has(field) ?? false;
    }
    get size() {
        return [...this.#toEnv].filter(([live, env]) => live !== String(env) && !this.#ambiguousEnvValues.has(String(env))).length;
    }
    get conflicts() {
        return this.#conflicts;
    }
}
const keyCandidates = (items) => {
    const candidates = new Set();
    const first = items[0];
    if (first === undefined)
        return candidates;
    for (const key of Object.keys(first)) {
        if (ID_FIELD.test(key))
            continue;
        const values = items.map((item) => item[key]);
        if (values.every((value) => typeof value === "string" && value !== "") &&
            new Set(values).size === values.length)
            candidates.add(key);
    }
    return candidates;
};
const pairing = (live, env) => {
    const byPosition = (by) => ({
        pairs: Array.from({ length: Math.min(live.length, env.length) }, (_, index) => [index, index]),
        by,
    });
    if (!live.every(isRecord) || !env.every(isRecord))
        return byPosition("position");
    const liveItems = live;
    const envItems = env;
    const envKeys = keyCandidates(envItems);
    const shared = [...keyCandidates(liveItems)].filter((key) => envKeys.has(key));
    let best = [];
    for (const key of shared.sort()) {
        const envIndex = new Map(envItems.map((item, index) => [item[key], index]));
        const pairs = [];
        for (const [index, item] of liveItems.entries()) {
            const match = envIndex.get(item[key]);
            if (match !== undefined)
                pairs.push([index, match]);
        }
        if (pairs.length > best.length)
            best = pairs;
    }
    if (best.length > 0)
        return { pairs: best, by: "key" };
    return byPosition(shared.length > 0 ? "unmatched" : "position");
};
export const pairElements = (live, env) => pairing(live, env).pairs;
const keyedByIds = (entries) => entries.every(([key, value]) => /^\d+$/u.test(key) ||
    isUuid(key) ||
    (isRecord(value) &&
        Object.entries(value).some(([field, held]) => IDENTITY_FIELD.test(field) &&
            isScalarId(held) &&
            String(held) === key)));
export const keyedByLearnedIds = (live, env, map) => {
    const entries = Object.entries(live);
    if (!entries.some(([key]) => map.hasLive(key)))
        return false;
    return entries.some(([key]) => Object.hasOwn(env, key))
        ? keyedByIds(entries)
        : entries.every(([, value]) => isRecord(value)) || keyedByIds(entries);
};
const learnKeyedEntries = (live, env, context, own, at) => {
    const liveEntries = Object.entries(live);
    const envEntries = Object.entries(env);
    const shared = liveEntries.filter(([key]) => Object.hasOwn(env, key)).length;
    if (liveEntries.length === 0 ||
        envEntries.length === 0 ||
        shared === liveEntries.length ||
        !liveEntries.every(([, value]) => isRecord(value)) ||
        !envEntries.every(([, value]) => isRecord(value)))
        return false;
    const paired = pairing(liveEntries.map(([, value]) => value), envEntries.map(([, value]) => value));
    if (paired.by !== "key" ||
        (shared > 0 &&
            (paired.pairs.length !== liveEntries.length ||
                !keyedByIds(liveEntries) ||
                !keyedByIds(envEntries))))
        return false;
    for (const [left, right] of paired.pairs) {
        const [liveKey, liveValue] = liveEntries[left];
        const [envKey, envValue] = envEntries[right];
        context.map.learn(liveKey, envKey, own ? context.scope : undefined);
        learnAt(liveValue, envValue, context, {
            at: childPointer(at, liveKey),
            own,
        });
    }
    return true;
};
const childPointer = (at, key) => `${at}/${escapeJsonPointerToken(String(key))}`;
const learnAt = (live, env, context, place) => {
    if (Array.isArray(live) && Array.isArray(env)) {
        const paired = pairing(live, env);
        if (paired.by === "unmatched" ||
            (paired.by === "position" && live.length !== env.length))
            return;
        for (const [left, right] of paired.pairs)
            learnAt(live[left], env[right], context, {
                at: childPointer(place.at, left),
                own: place.at === context.entityAt,
            });
        return;
    }
    if (!isRecord(live) || !isRecord(env)) {
        if (context.identity &&
            place.at === context.entityAt &&
            isScalarId(live) &&
            isScalarId(env))
            context.map.learn(live, env, context.scope);
        return;
    }
    const own = place.own || place.at === context.entityAt;
    if (learnKeyedEntries(live, env, context, own, place.at))
        return;
    for (const [key, value] of Object.entries(live)) {
        if (!Object.hasOwn(env, key))
            continue;
        const other = env[key];
        if (isScalarId(value) && isScalarId(other)) {
            const identifierField = ID_FIELD.test(key);
            if (identifierField ||
                (typeof value === "string" &&
                    typeof other === "string" &&
                    context.heldIds.has(other))) {
                context.map.learn(value, other, own && IDENTITY_FIELD.test(key) ? context.scope : undefined, identifierField ? undefined : key);
                continue;
            }
        }
        learnAt(value, other, context, {
            at: childPointer(place.at, key),
            own: false,
        });
    }
};
export const learnIds = (live, env, map, known) => learnAt(live, env, {
    map,
    heldIds: known.heldIds,
    scope: known.scope,
    entityAt: known.entityAt ?? "",
    identity: known.identity === true,
}, { at: "", own: false });
const translateScalarId = (value, map, scope) => {
    if (!isScalarId(value))
        return value;
    const env = map.env(value, scope);
    if (env === undefined)
        return value;
    return typeof value === "string"
        ? String(env)
        : typeof env === "number"
            ? env
            : value;
};
export const translateValue = (value, map) => {
    if (Array.isArray(value))
        return value.map((item) => translateValue(item, map));
    if (isRecord(value))
        return Object.fromEntries(Object.entries(value).map(([key, item]) => [
            key,
            translateValue(item, map),
        ]));
    return translateScalarId(value, map);
};
const translateBulkBody = (body, map, bulk) => {
    const { address, idField, scope } = bulk;
    const id = (value) => translateScalarId(value, map, scope);
    const entries = (value) => Array.isArray(value)
        ? value.map((entry) => address.by === "ids"
            ? id(entry)
            : isRecord(entry) && Object.hasOwn(entry, idField)
                ? {
                    ...translateValue(entry, map),
                    [idField]: id(entry[idField]),
                }
                : translateValue(entry, map))
        : translateValue(value, map);
    if (address.member === null)
        return entries(body);
    return isRecord(body)
        ? Object.fromEntries(Object.entries(body).map(([key, value]) => [
            key,
            key === address.member ? entries(value) : translateValue(value, map),
        ]))
        : translateValue(body, map);
};
export const environmentArguments = (call, map, bulk) => Object.fromEntries(Object.entries(call.args).map(([name, value]) => [
    name,
    call.pathArguments.includes(name) || call.pagingArguments.includes(name)
        ? value
        : bulk !== undefined && name === bulk.body
            ? translateBulkBody(value, map, bulk)
            : translateValue(value, map),
]));
export const translatePath = (path, map, scopeAt = () => undefined, literalAt = () => false) => path
    .split("/")
    .map((segment, index) => {
    const position = index - 1;
    if (literalAt(position))
        return segment;
    let decoded = segment;
    try {
        decoded = decodeURIComponent(segment);
    }
    catch {
        return segment;
    }
    const env = decoded === "" ? undefined : map.env(decoded, scopeAt(position));
    return env === undefined ? segment : encodeURIComponent(String(env));
})
    .join("/");
