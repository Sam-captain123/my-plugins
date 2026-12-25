import { err, ok } from "../result.js";
import { ownMember, setOwnMember, IDENTITY_NAMES, isObject, same, scalarText, } from "./environmentStateRules.js";
import { laterObservation, } from "./environmentStateWriteObserve.js";
import { singleQueryValues } from "../recordedTransportUrl.js";
import { queryKey } from "./environmentStateCheckedLines.js";
import { containsDelimited, isUuid, readClock, formatClock, sequenceNumber, spelledLike, } from "../environment/environmentStateWriteValues.js";
const CLOCK_WINDOW_MS = 10 * 60_000;
const NESTED_WINDOW_MS = 2_000;
const TRUNCATION_MS = 1_000;
const OPAQUE_TOKEN = /^[A-Za-z0-9_-]{16,64}$/u;
const CHANGED_BY = new Set([
    "modified",
    "updated",
    "edited",
    "changed",
]);
const REFERENCE_WORDS = new Set(["id", "ids", "name"]);
const DERIVED_TEXT_MIN = 8;
const STATE_WORD = /^[a-z][a-z_-]{0,23}$/u;
export const isClockNear = (value, startMs) => {
    const clock = readClock(value);
    return (clock !== undefined &&
        startMs !== undefined &&
        Math.abs(clock.ms - startMs) <= CLOCK_WINDOW_MS);
};
export const isOpaqueToken = (value, exemplar) => typeof value === "string" &&
    OPAQUE_TOKEN.test(value) &&
    /[0-9]/u.test(value) &&
    /[A-Za-z]/u.test(value) &&
    (exemplar === undefined ||
        (typeof exemplar === "string" && exemplar.length === value.length)) &&
    !isUuid(value) &&
    readClock(value) === undefined;
export const envelopeOf = (body) => {
    if (!isObject(body))
        return undefined;
    const members = Object.keys(body);
    const wrapped = members.length === 1 ? ownMember(body, members[0]) : undefined;
    return Array.isArray(wrapped) && wrapped.length === 1 && isObject(wrapped[0])
        ? { member: members[0], object: wrapped[0] }
        : undefined;
};
export const unenveloped = (body, envelope) => {
    if (envelope === undefined)
        return body;
    const wrapped = envelopeOf(body);
    return wrapped?.member === envelope ? wrapped.object : undefined;
};
export const plannedBody = (body, plan, knownField) => {
    const wrapped = plan.built ? undefined : envelopeOf(body);
    const envelope = plan.built
        ? plan.envelope
        : wrapped !== undefined && !knownField(wrapped.member)
            ? wrapped.member
            : undefined;
    const object = unenveloped(body, envelope);
    return object !== undefined && isObject(object)
        ? { object, ...(envelope === undefined ? {} : { envelope }) }
        : undefined;
};
export const sameQuery = (left, right) => {
    const key = queryKey(left);
    return key !== undefined && key === queryKey(right);
};
export const validatePinnedQuery = (recorded, call) => {
    const values = singleQueryValues(recorded ?? undefined);
    if (values !== undefined &&
        [...call].every(([name, value]) => values.get(name) === value))
        return ok(undefined);
    const spelled = [...(values ?? [])]
        .map(([name, value]) => `${name}=${value}`)
        .join("&");
    return err(`takes only the query its recording sent (${spelled === "" ? "none" : spelled}).`);
};
const sharedBesides = (field, object, members, others) => {
    const held = others.flatMap((other) => {
        const value = ownMember(other, field);
        return value !== undefined && isObject(value) ? [value] : [];
    });
    return (held.length > 0 &&
        held.every((other) => [...new Set([...Object.keys(other), ...Object.keys(object)])].every((key) => members.includes(key)
            ? readClock(ownMember(other, key)) !== undefined &&
                !same(ownMember(other, key), ownMember(object, key))
            : same(ownMember(other, key), ownMember(object, key)))));
};
const nestedRule = (field, object, members, others) => {
    const formats = new Set(members.map((key) => JSON.stringify(readClock(ownMember(object, key))?.format)));
    return members.length > 0 &&
        formats.size === 1 &&
        sharedBesides(field, object, members, others)
        ? {
            field,
            rule: "nested-clock",
            members: [...members],
            format: readClock(ownMember(object, members[0])).format,
        }
        : undefined;
};
export const nestedClockRule = (field, values, evidence) => {
    const { before, after } = values;
    if (before === undefined || !isObject(before) || !isObject(after))
        return undefined;
    const changed = [
        ...new Set([...Object.keys(before), ...Object.keys(after)]),
    ].filter((key) => !same(ownMember(before, key), ownMember(after, key)));
    return changed.every((key) => Object.hasOwn(after, key) && isClockNear(after[key], evidence.startMs))
        ? nestedRule(field, after, changed, evidence.others)
        : undefined;
};
export const createdNestedClock = (field, value, evidence) => {
    const { startMs } = evidence;
    if (!isObject(value) || startMs === undefined)
        return undefined;
    const members = Object.keys(value).filter((key) => readClock(value[key]) !== undefined);
    const stamped = members.every((key) => {
        const ms = readClock(ownMember(value, key)).ms;
        return ms >= startMs - TRUNCATION_MS && ms <= startMs + NESTED_WINDOW_MS;
    });
    return stamped ? nestedRule(field, value, members, evidence.type) : undefined;
};
export const readSpellsCoarser = (written, read) => {
    const [value, stored] = [readClock(written), readClock(read)];
    return (value?.format.kind === "iso" &&
        stored?.format.kind === "iso" &&
        stored.format.fraction < value.format.fraction &&
        same({ ...stored.format, fraction: 0 }, { ...value.format, fraction: 0 }));
};
export const readSpelledClocks = (rules, written, read) => {
    if (read === undefined)
        return written;
    const fields = { ...written };
    for (const rule of rules) {
        if (rule.rule !== "clock")
            continue;
        const answered = ownMember(written, rule.field);
        const shown = ownMember(read, rule.field);
        if (!readSpellsCoarser(answered, shown))
            continue;
        const clock = readClock(answered);
        const spelled = formatClock(clock.ms, readClock(shown).format, clock.subMillisecond);
        if (spelled !== undefined)
            setOwnMember(fields, rule.field, spelled);
    }
    return fields;
};
export const stampedBy = (value, format, startMs) => {
    const clock = readClock(value);
    return (clock !== undefined &&
        startMs !== undefined &&
        same(clock.format, format) &&
        clock.ms >= startMs - TRUNCATION_MS &&
        clock.ms <= startMs + NESTED_WINDOW_MS);
};
const largestAt = (objects, member, exemplar) => {
    let largest;
    for (const object of objects) {
        const value = sequenceNumber(ownMember(object, member), exemplar);
        if (value !== undefined && (largest === undefined || value > largest))
            largest = value;
    }
    return largest;
};
export const heldObjects = (entities, field) => entities.flatMap((entity) => {
    const value = ownMember(entity, field);
    return value !== undefined && isObject(value) ? [value] : [];
});
export const nextMadeCount = (objects, count, exemplar) => {
    const largest = largestAt(objects, count.member, exemplar);
    return Math.max(largest === undefined ? count.start : largest + 1, count.start);
};
export const createdMadeObject = (field, value, evidence) => {
    const { startMs } = evidence;
    if (!isObject(value) || startMs === undefined)
        return undefined;
    const keys = Object.keys(value);
    const clocks = keys.filter((key) => {
        const ms = readClock(value[key])?.ms;
        return (ms !== undefined &&
            ms >= startMs - TRUNCATION_MS &&
            ms <= startMs + NESTED_WINDOW_MS);
    });
    const format = clocks.length === 0 ? undefined : readClock(value[clocks[0]]).format;
    if (format === undefined ||
        clocks.some((key) => !same(readClock(value[key]).format, format)))
        return undefined;
    const id = scalarText(ownMember(evidence.entity, evidence.idField));
    const own = keys.filter((key) => !clocks.includes(key) &&
        id !== undefined &&
        scalarText(value[key]) === id);
    const held = heldObjects(evidence.type, field);
    const counts = keys.flatMap((key) => {
        if (clocks.includes(key) || own.includes(key))
            return [];
        const integer = sequenceNumber(value[key]);
        const largest = largestAt(held, key, value[key]);
        return integer !== undefined &&
            largest !== undefined &&
            integer === largest + 1
            ? [{ member: key, start: integer }]
            : [];
    });
    const varying = new Set([
        ...clocks,
        ...own,
        ...counts.map(({ member }) => member),
    ]);
    const alike = held.every((object) => [...new Set([...Object.keys(object), ...keys])].every((key) => varying.has(key) || same(ownMember(object, key), ownMember(value, key))));
    return alike
        ? { field, rule: "made-object", clocks, format, own, counts }
        : undefined;
};
export const madeObjectValue = (base, rule, clock, next) => {
    if (base === undefined || !isObject(base))
        return err(`The plan holds no ${rule.field} object to make.`);
    const made = { ...base };
    for (const member of rule.clocks)
        setOwnMember(made, member, clock);
    for (const count of rule.counts)
        setOwnMember(made, count.member, spelledLike(ownMember(base, count.member) ?? "", next(count)));
    return ok(made);
};
export const nestedClockValue = (base, rule, clock) => base !== undefined && isObject(base)
    ? ok({
        ...base,
        ...Object.fromEntries(rule.members.map((member) => [member, clock])),
    })
    : err(`The entity holds no ${rule.field} object for the write to stamp.`);
export const createdToken = (field, entity, type) => {
    const value = ownMember(entity, field);
    if (!isOpaqueToken(value) ||
        type.length === 0 ||
        !type.every((member) => ownMember(member, field) !== value &&
            isOpaqueToken(ownMember(member, field), value)))
        return undefined;
    if (Object.entries(entity).some(([other, held]) => other !== field &&
        (held === value ||
            (typeof held === "object" &&
                held !== null &&
                containsDelimited(held, value)))))
        return "linked";
    return "independent";
};
export const freshToken = (evidence, field) => {
    const before = ownMember(evidence.before, field);
    const after = ownMember(evidence.after, field);
    return (isOpaqueToken(after, before) &&
        isOpaqueToken(before) &&
        before !== after &&
        !containsDelimited(evidence.call.body, after) &&
        !Object.entries(evidence.after).some(([name, value]) => name !== field && containsDelimited(value, after)) &&
        !evidence.others.some((other) => containsDelimited(other, after)));
};
const wordsOf = (name) => name
    .replace(/([a-z0-9])([A-Z])/gu, "$1 $2")
    .toLowerCase()
    .split(/[^a-z0-9]+/u)
    .filter((word) => word.length > 0);
const referentOf = (name) => {
    const words = wordsOf(name);
    while (words.length > 1 && REFERENCE_WORDS.has(words.at(-1)))
        words.pop();
    return words.join(" ");
};
const creatorOf = (field) => {
    const words = wordsOf(field);
    const at = words[0] === "last" ? 1 : 0;
    return CHANGED_BY.has(words[at] ?? "") && words[at + 1] === "by"
        ? ["created", ...words.slice(at + 1)].join(" ")
        : undefined;
};
export const stampRule = (evidence, field) => {
    const after = ownMember(evidence.after, field);
    const creator = creatorOf(field);
    if (typeof after !== "string" || after.length === 0 || creator === undefined)
        return undefined;
    if (Object.keys(evidence.call.body).some((member) => referentOf(member) === referentOf(field)))
        return undefined;
    return Object.entries(evidence.before).some(([other, value]) => value === after && wordsOf(other).join(" ") === creator)
        ? { field, rule: "stamp", value: after }
        : undefined;
};
export const pairedStamps = (evidence, rules) => {
    const ruled = new Set(rules.map((rule) => rule.field));
    return rules.flatMap((rule) => rule.rule === "stamp"
        ? Object.keys(evidence.after).flatMap((sibling) => {
            const value = evidence.after[sibling] ?? null;
            const creator = creatorOf(sibling);
            return !ruled.has(sibling) &&
                value !== null &&
                creator !== undefined &&
                referentOf(sibling) === referentOf(rule.field) &&
                Object.entries(evidence.before).some(([other, held]) => same(held, value) && wordsOf(other).join(" ") === creator)
                ? [{ field: sibling, rule: "stamp", value }]
                : [];
        })
        : []);
};
const textOf = (value) => typeof value === "string"
    ? value
        .replace(/<[^>]*>/gu, " ")
        .replace(/\s+/gu, " ")
        .trim()
    : undefined;
export const derivedRule = (evidence, field) => {
    const after = ownMember(evidence.after, field);
    if (after === undefined || readClock(after) !== undefined)
        return undefined;
    const { body } = evidence.call;
    const unstored = Object.keys(body).filter((member) => !Object.hasOwn(evidence.after, member) &&
        !Object.hasOwn(evidence.before, member));
    const text = unstored.length === 1 ? textOf(ownMember(body, unstored[0])) : undefined;
    const shown = typeof after === "string" ? after : JSON.stringify(after);
    return text !== undefined &&
        text.length >= DERIVED_TEXT_MIN &&
        shown.includes(text)
        ? {
            field,
            rule: "derived",
            value: after,
            from: ownMember(evidence.before, field) ?? null,
            member: unstored[0],
        }
        : undefined;
};
export const stampProblem = (rules, before, sent) => {
    for (const rule of rules) {
        if (rule.rule === "derived" &&
            Object.hasOwn(sent, rule.member) &&
            !same(ownMember(before, rule.field) ?? null, rule.from))
            return `Member ${rule.member} is accepted only on an entity whose ${rule.field} is as the recorded call found it, since the application derives ${rule.field} from it.`;
        if (rule.rule === "held-clock" && !Object.hasOwn(sent, rule.field))
            return `Member ${rule.field} must be sent with the value the entity holds, as the recorded call did.`;
        if (rule.rule === "held-clock" &&
            !same(ownMember(sent, rule.field), ownMember(before, rule.field)))
            return `Member ${rule.field} must repeat the value the entity holds, as the recorded call did.`;
    }
    return undefined;
};
const nestedIdentities = (entity) => {
    const index = new Map();
    for (const [field, nested] of Object.entries(entity)) {
        if (!isObject(nested))
            continue;
        const texts = IDENTITY_NAMES.flatMap((name) => {
            const text = scalarText(ownMember(nested, name));
            return text === undefined ? [] : [text];
        });
        if (texts.length === 0)
            continue;
        const stem = referentOf(field);
        index.set(stem, new Set([...(index.get(stem) ?? []), ...texts]));
    }
    return index;
};
const stateOf = (entity, member, value, type) => {
    if (typeof value !== "string" || !STATE_WORD.test(value))
        return false;
    const held = type.flatMap((other) => Object.hasOwn(other, member) ? [JSON.stringify(other[member])] : []);
    if (new Set(held).size === held.length)
        return false;
    const others = type.filter((other) => Object.hasOwn(other, member) && !same(other[member], value));
    const unset = (held) => (held ?? null) === null;
    return (others.length > 0 &&
        Object.keys(entity).some((field) => field !== member &&
            others.every((other) => unset(ownMember(other, field)) !== unset(ownMember(entity, field)))));
};
export const pinnedEchoes = (entity, body, type) => {
    const nested = nestedIdentities(entity);
    const namesNested = (member, value) => {
        const text = scalarText(value);
        return (text !== undefined && nested.get(referentOf(member))?.has(text) === true);
    };
    return new Set(Object.entries(body).flatMap(([member, value]) => namesNested(member, value) ||
        (type !== undefined && stateOf(entity, member, value, type))
        ? [member]
        : []));
};
export const restampedFields = (search, target, shown, rules) => {
    const nested = rules.flatMap((rule) => rule.rule === "nested-clock" ? [rule] : []);
    if (nested.length === 0)
        return shown;
    const later = laterObservation(search, target);
    const fields = { ...shown };
    for (const rule of nested) {
        const read = storedRestamp(ownMember(shown, rule.field), ownMember(later?.object, rule.field), rule.members);
        if (read !== undefined)
            setOwnMember(fields, rule.field, read);
    }
    return fields;
};
export const storedRestamp = (own, read, members) => {
    if (own === undefined || read === undefined)
        return undefined;
    if (!isObject(own) || !isObject(read))
        return undefined;
    for (const key of new Set([...Object.keys(own), ...Object.keys(read)])) {
        if (!members.includes(key)) {
            if (!same(ownMember(own, key), ownMember(read, key)))
                return undefined;
            continue;
        }
        const [written, stored] = [
            readClock(ownMember(own, key)),
            readClock(ownMember(read, key)),
        ];
        if (written === undefined ||
            stored === undefined ||
            Math.abs(written.ms - stored.ms) > NESTED_WINDOW_MS)
            return undefined;
    }
    return read;
};
