import { heldAmpersandSpellings } from "./environmentStateWriteCreateCalls.js";
import { compareUnicodeCodePoints as compare } from "../unicodeCodePointOrder.js";
import { ownMember, isObject, locateItems, pointerTo, same, scalarText, } from "./environmentStateRules.js";
import { emptySpellings, isBlankValue, siblingTrimmedClocks, } from "./environmentStateWriteRules.js";
import { containsDelimited, containsNumber, generatedIntegerDigits, integerOf, isUuid, readClock, sequenceNumber, slugSpellings, sortedStrings, } from "../environment/environmentStateWriteValues.js";
import { composedValue, createdComposer, } from "./environmentStateWriteComposed.js";
import { referenceRule } from "./environmentStateWriteReferences.js";
import { fittedClockFormat, showsFixedWidth, } from "../environment/environmentStateWriteClockFormats.js";
import { COPY_MIN_LENGTH, instantMembers, referencedMembers, storedMembers, strandedCopies, templateRule, } from "./environmentStateWriteCopies.js";
import { unexplainedRenewals, GENERATED, } from "./environmentStateWriteGenerated.js";
import { createdMadeObject, createdNestedClock, createdToken, isClockNear, pairedStamps, pinnedEchoes, } from "./environmentStateWriteStamps.js";
import { changeRule, heldClock, sameSecondClocks, sentRule, slugRule, } from "./environmentStateWriteChanges.js";
const addSlugs = (slugs, member, sent, own = false) => {
    for (const { slug, ampersand } of slugSpellings(sent))
        if ((own || slug !== sent) && !slugs.has(slug))
            slugs.set(slug, {
                from: member,
                ...(ampersand === undefined ? {} : { ampersand }),
            });
};
const indexBody = (body) => {
    const copies = new Map();
    const pending = [
        { value: body, pointer: "" },
    ];
    for (let at = 0; at < pending.length; at += 1) {
        const next = pending[at];
        if (typeof next.value === "string") {
            if (next.value.length >= COPY_MIN_LENGTH && !copies.has(next.value))
                copies.set(next.value, next.pointer);
            continue;
        }
        const children = Array.isArray(next.value)
            ? next.value.map((item, index) => [String(index), item])
            : isObject(next.value)
                ? Object.entries(next.value)
                : [];
        for (const [key, item] of children)
            pending.push({
                value: item,
                pointer: `${next.pointer}${pointerTo(key)}`,
            });
    }
    const slugs = new Map();
    for (const [member, sent] of Object.entries(body))
        if (typeof sent === "string")
            addSlugs(slugs, member, sent);
    return { copies, slugs };
};
export const nextInteger = (members, field, exemplar) => {
    let largest;
    for (const member of members) {
        const value = sequenceNumber(ownMember(member, field), exemplar);
        if (value !== undefined && (largest === undefined || value > largest))
            largest = value;
    }
    return largest === undefined ? undefined : largest + 1;
};
const identityRule = (field, value) => ({
    field,
    rule: "identity",
    generator: integerOf(value) !== undefined
        ? "sequence"
        : isUuid(value)
            ? "uuid"
            : "token",
});
const requestRule = (evidence, index, field, value) => {
    const { body, pathValues } = evidence.call;
    if (Object.hasOwn(body, field) && same(body[field], value))
        return { field, rule: "echo" };
    if (Object.hasOwn(body, field) && same(sortedStrings(body[field]), value))
        return { field, rule: "echo", sorted: true };
    if (typeof value === "string" && value.length >= COPY_MIN_LENGTH) {
        const from = index.copies.get(value);
        if (from !== undefined)
            return { field, rule: "copy", from };
    }
    const text = scalarText(value);
    const paths = [...pathValues].filter(([, value]) => text !== undefined && text === value);
    if (paths.length > 1)
        return "ambiguous-path";
    if (paths.length === 1)
        return { field, rule: "path", from: paths[0][0] };
    const slugged = typeof value === "string" && value.length >= 3;
    const source = slugged ? index.slugs.get(value) : undefined;
    return source === undefined ? undefined : slugRule(field, source);
};
const learnedClockFormat = (format, field, value, type) => {
    let learned = format;
    for (const member of type) {
        const fitted = fittedClockFormat(learned, ownMember(member, field), value);
        if (fitted?.kind === "iso" && fitted.trimmed === true)
            learned = fitted;
    }
    return type.some((member) => showsFixedWidth(format, ownMember(member, field)))
        ? format
        : learned;
};
export const createdInteger = (field, entity, type) => {
    const value = ownMember(entity, field);
    const digits = generatedIntegerDigits(value);
    if (digits === undefined ||
        readClock(value) !== undefined ||
        type.length === 0)
        return undefined;
    const held = new Set([digits]);
    const distinct = type.every((member) => {
        const other = generatedIntegerDigits(ownMember(member, field));
        if (other === undefined ||
            typeof ownMember(member, field) !== typeof value ||
            other.length !== digits.length ||
            held.has(other))
            return false;
        held.add(other);
        return true;
    });
    if (!distinct)
        return undefined;
    return Object.entries(entity).some(([other, kept]) => other !== field &&
        (kept === value ||
            containsNumber(kept, digits) ||
            (typeof kept === "object" &&
                kept !== null &&
                containsDelimited(kept, digits))))
        ? "linked"
        : "independent";
};
const generatedRule = (evidence, field, value) => {
    if (field === evidence.idField)
        return identityRule(field, value);
    const clock = readClock(value);
    if (clock !== undefined && isClockNear(value, evidence.startMs))
        return {
            field,
            rule: "clock",
            format: learnedClockFormat(clock.format, field, value, evidence.type),
        };
    const integer = sequenceNumber(value);
    if (integer !== undefined) {
        if (nextInteger(evidence.collection, field, value) === integer)
            return { field, rule: "sequence", scope: "collection" };
        if (nextInteger(evidence.type, field, value) === integer)
            return { field, rule: "sequence", scope: "type" };
    }
    if ((isUuid(value) &&
        evidence.type.length > 0 &&
        evidence.type.every((member) => ownMember(member, field) !== value)) ||
        createdInteger(field, evidence.entity, evidence.type) === "independent")
        return { field, rule: "unique" };
    if (createdToken(field, evidence.entity, evidence.type) === "independent")
        return { field, rule: "unique" };
    return (createdNestedClock(field, value, evidence) ??
        createdMadeObject(field, value, evidence));
};
const unreferenced = (rules, pinned) => {
    for (const rule of rules)
        if (rule.rule === "reference")
            pinned.delete(rule.member);
    return pinned;
};
const bodyOf = (body, echoed, required) => ({
    accepted: Object.keys(body).filter((member) => echoed.has(member)),
    fixed: Object.entries(body)
        .filter(([member]) => !echoed.has(member))
        .map(([member, sent]) => ({ member, sent })),
    required: [...required],
    identity: null,
    kinds: [],
});
const heldSlugRule = (rule, sent, held) => {
    if (rule?.rule !== "slug")
        return rule;
    const shown = heldAmpersandSpellings(rule, held);
    const source = ownMember(sent, rule.from);
    if (typeof source === "string" && source.includes("&"))
        return shown.has("unknown") ||
            shown.has(rule.ampersand === "and" ? "dropped" : "and")
            ? undefined
            : rule;
    if (shown.has("and") && shown.has("dropped"))
        return undefined;
    return shown.has("and") && !shown.has("unknown")
        ? { ...rule, ampersand: "and" }
        : rule;
};
const spellsMore = (composed, template) => composed.rule === "composed" &&
    template.rule === "template" &&
    composed.parts.some((part) => "from" in part && part.from !== template.from);
export const explainCreate = (evidence) => {
    const ruled = [];
    const unexplained = [];
    const index = indexBody(evidence.call.body);
    const refusedSlugs = new Map();
    let ambiguousPath = false;
    for (const [field, value] of Object.entries(evidence.entity)) {
        const requested = requestRule(evidence, index, field, value);
        if (requested === "ambiguous-path") {
            ambiguousPath = true;
            unexplained.push(field);
            continue;
        }
        const held = heldSlugRule(requested, evidence.call.body, evidence.type);
        if (requested?.rule === "slug" && held === undefined)
            refusedSlugs.set(field, requested.from);
        const rule = held ??
            generatedRule(evidence, field, value) ??
            (evidence.named === undefined
                ? undefined
                : referenceRule(field, value, evidence.call.body, evidence.named));
        if (rule === undefined)
            unexplained.push(field);
        else
            ruled.push(rule);
    }
    const rules = siblingTrimmedClocks(ruled, evidence.entity, ...evidence.type);
    const echoed = new Set(rules.flatMap((rule) => rule.rule === "echo"
        ? [scalarText(ownMember(evidence.entity, rule.field))]
        : []));
    const sources = [
        ...rules.filter((rule) => GENERATED.has(rule.rule)),
        ...rules.filter((rule) => rule.rule === "copy" &&
            !echoed.has(scalarText(ownMember(evidence.entity, rule.field)))),
    ];
    const constants = [];
    const composed = createdComposer(evidence.entity, rules, evidence.type);
    for (const field of unexplained) {
        const hinted = evidence.hints?.find((rule) => rule.field === field &&
            rule.rule === "composed" &&
            composedValue(rule.parts, evidence.entity) ===
                ownMember(evidence.entity, field));
        if (hinted !== undefined) {
            rules.push(hinted);
            continue;
        }
        const template = templateRule(evidence.entity, field, sources);
        const spelled = composed(field);
        const rule = spelled !== undefined &&
            (template === undefined || spellsMore(spelled, template))
            ? spelled
            : template;
        if (rule === undefined)
            constants.push(field);
        else
            rules.push(rule);
    }
    const tokens = [...evidence.call.pathValues.values()].filter((value) => value.length > 0);
    const templates = rules.flatMap((rule) => rule.rule === "template" ? [rule.field] : []);
    const literals = rules.flatMap((rule) => rule.rule === "composed"
        ? rule.parts.flatMap((part) => ("text" in part ? [part.text] : []))
        : []);
    const texts = [...constants, ...templates];
    const stranded = strandedCopies(rules, evidence.entity, texts);
    const referenced = new Set([
        ...referencedMembers(evidence.call.body, evidence.entity, constants, evidence.named ?? (() => [])),
        ...instantMembers(evidence.call.body, evidence.entity, constants),
        ...constants.flatMap((field) => {
            const from = refusedSlugs.get(field);
            return from === undefined ? [] : [from];
        }),
    ]);
    const pinned = unreferenced(rules, pinnedEchoes(evidence.entity, evidence.call.body, evidence.type));
    const stored = storedMembers(rules.filter((rule) => !stranded.has(rule.field)), evidence.entity);
    const blank = Object.entries(evidence.call.body).flatMap(([member, sent]) => isBlankValue(sent) ? [{ member, sent }] : []);
    const shaped = bodyOf(evidence.call.body, new Set([...stored].filter((member) => !referenced.has(member) && !pinned.has(member))), Object.keys(evidence.call.body).filter((member) => !isBlankValue(evidence.call.body[member])));
    return {
        rules,
        body: blank.length === 0 ? shaped : { ...shaped, blank },
        tied: ambiguousPath ||
            [
                ...[...constants, ...templates].map((field) => ownMember(evidence.entity, field)),
                ...literals,
            ].some((text) => tokens.some((token) => containsDelimited(text, token))),
    };
};
const echoedSlugs = (body, echoed) => {
    const slugs = new Map();
    for (const member of echoed) {
        const sent = ownMember(body, member);
        if (typeof sent === "string")
            addSlugs(slugs, member, sent, true);
    }
    return slugs;
};
const keptReference = (evidence, field) => {
    const known = evidence.references?.find((rule) => rule.field === field);
    if (known === undefined || evidence.named === undefined)
        return undefined;
    const shown = referenceRule(field, ownMember(evidence.after, field), evidence.call.body, evidence.named);
    return shown?.member === known.member && shown.type === known.type
        ? known
        : undefined;
};
export const explainUpdate = (evidence) => {
    const { body } = evidence.call;
    const knownEntities = [evidence.before, ...evidence.others];
    const rules = [];
    const echoed = new Set();
    const unexplained = [];
    const defaults = [];
    const generated = new Set();
    let identity = null;
    const held = Object.keys(body).filter((member) => member !== evidence.idField && heldClock(evidence, member, body[member]));
    for (const [member, sent] of Object.entries(body)) {
        if (member === evidence.idField) {
            if (scalarText(sent) === evidence.id)
                identity = member;
            else if (!same(ownMember(evidence.after, member), ownMember(evidence.before, member)))
                unexplained.push(member);
            continue;
        }
        if (!Object.hasOwn(evidence.after, member))
            continue;
        const rule = heldSlugRule(sentRule(evidence, member, held), body, knownEntities);
        if (rule === undefined) {
            unexplained.push(member);
            continue;
        }
        rules.push(rule);
        if (rule.rule === "echo")
            echoed.add(member);
        else if (rule.rule !== "constant")
            generated.add(member);
    }
    if (evidence.readFields !== undefined) {
        const readFields = new Set(evidence.readFields);
        for (const field of Object.keys(evidence.before))
            if (readFields.has(field) && !Object.hasOwn(evidence.after, field))
                unexplained.push(field);
    }
    const shownFields = new Set(evidence.shown);
    const slugs = echoedSlugs(body, echoed);
    for (const field of Object.keys(evidence.after)) {
        if (Object.hasOwn(body, field) ||
            (!Object.hasOwn(evidence.before, field) && !shownFields.has(field)))
            continue;
        if (same(ownMember(evidence.before, field), ownMember(evidence.after, field))) {
            const kept = keptReference(evidence, field);
            if (kept !== undefined)
                rules.push(kept);
            continue;
        }
        if (emptySpellings(ownMember(evidence.before, field), ownMember(evidence.after, field)))
            continue;
        const rule = heldSlugRule(changeRule(evidence, field, slugs), body, knownEntities);
        if (rule !== undefined)
            rules.push(rule);
        else if (evidence.method === "PUT" &&
            isBlankValue(ownMember(evidence.after, field)) &&
            !isBlankValue(ownMember(evidence.before, field)))
            defaults.push({ member: field, value: evidence.after[field] });
        else
            unexplained.push(field);
    }
    rules.push(...pairedStamps(evidence, rules));
    for (const rule of rules)
        if (rule.rule === "reference")
            echoed.add(rule.member);
    unexplained.push(...unexplainedRenewals(rules, evidence));
    const pinned = unreferenced(rules, pinnedEchoes(evidence.after, body));
    const shaped = bodyOf(Object.fromEntries(Object.entries(body).filter(([member]) => member !== identity)), new Set([...echoed, ...generated].filter((member) => !pinned.has(member))), evidence.method === "PUT"
        ? Object.keys(body).filter((member) => member !== identity)
        : []);
    return {
        rules,
        body: {
            ...shaped,
            identity,
            ...(defaults.length === 0 ? {} : { defaults }),
        },
        unexplained,
        unstamped: sameSecondClocks(evidence),
    };
};
export const responseShapeOf = (ordinal, body, empty, entity) => {
    if (empty)
        return { ordinal, shape: "empty", pointer: null };
    if (body === undefined)
        return { ordinal, shape: "recorded", pointer: null };
    const candidates = locateItems(body, entity.id, entity.idField);
    if (candidates.length > 1)
        return { ordinal, shape: "recorded", pointer: null };
    const located = candidates[0];
    if (located !== undefined)
        return { ordinal, shape: "entity", pointer: located.pointer };
    if (scalarText(body) === entity.id)
        return { ordinal, shape: "identity", pointer: "" };
    if (isObject(body)) {
        const members = Object.entries(body).filter(([, value]) => scalarText(value) === entity.id);
        if (members.length === 1)
            return {
                ordinal,
                shape: "identity",
                pointer: pointerTo(members[0][0]),
            };
    }
    return { ordinal, shape: "recorded", pointer: null };
};
const compareClockReadings = (left, right) => left.ms - right.ms || left.subMillisecond - right.subMillisecond;
export const compareValues = (left, right) => {
    const [a, b] = [integerOf(left), integerOf(right)];
    if (a !== undefined && b !== undefined)
        return a - b;
    const [c, d] = [readClock(left), readClock(right)];
    if (c !== undefined && d !== undefined)
        return compareClockReadings(c, d);
    return typeof left === "string" && typeof right === "string"
        ? compare(left, right)
        : undefined;
};
export const orderedBy = (members, field, direction, ties = "reject") => members.every((member, index) => {
    if (index === 0)
        return true;
    const order = compareValues(ownMember(members[index - 1], field), ownMember(member, field));
    return (order !== undefined &&
        ((ties === "allow" && order === 0) ||
            (direction === "ascending" ? order < 0 : order > 0)));
});
const UUID_V4 = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/iu;
export const randomIdentities = (members, idField, clocks) => {
    const ids = members.map((member) => scalarText(ownMember(member, idField)) ?? "");
    if (ids.length > 0 && ids.every((id) => UUID_V4.test(id)))
        return true;
    if (members.length < 2 || clocks.length === 0)
        return false;
    const byId = members.toSorted((left, right) => compareValues(ownMember(left, idField), ownMember(right, idField)) ?? 0);
    return clocks.every((clock) => {
        const values = byId.flatMap((member) => {
            const reading = readClock(ownMember(member, clock));
            return reading === undefined ? [] : [reading];
        });
        return values.some((value, index) => {
            if (index === 0)
                return false;
            return compareClockReadings(values[index - 1], value) > 0;
        });
    });
};
export const insertCandidates = (members, fields, placing = {}) => {
    const sorted = [];
    if (members.length >= 2)
        for (const field of fields)
            for (const direction of ["ascending", "descending"])
                if (orderedBy(members, field, direction))
                    sorted.push({ rule: "sorted", field, direction });
    const byRandom = (rule) => rule.rule === "sorted" && rule.field === placing.random;
    const early = sorted.filter((rule) => !byRandom(rule));
    const { created } = placing;
    const tied = created !== undefined &&
        new Set(early.map((rule) => insertIndex(rule, members, created))).size > 1;
    return [
        ...(tied ? [] : early),
        { rule: "last" },
        ...(tied ? early : []),
        ...sorted.filter(byRandom),
        { rule: "first" },
    ];
};
export const insertIndex = (rule, members, fields) => {
    if (rule.rule !== "sorted")
        return rule.rule === "first" ? 0 : members.length;
    const index = members.findIndex((member) => {
        const order = compareValues(ownMember(fields, rule.field), ownMember(member, rule.field));
        return (order !== undefined &&
            (rule.direction === "ascending" ? order < 0 : order > 0));
    });
    return index < 0 ? members.length : index;
};
export const resortedMembers = (rule, members, writes) => {
    const order = [...members];
    for (const { before, after } of writes) {
        const at = order.findIndex((member) => member.id === before.id);
        if (at < 0)
            continue;
        order.splice(at, 1);
        const moved = !same(ownMember(before.fields, rule.field), ownMember(after.fields, rule.field));
        order.splice(moved
            ? insertIndex(rule, order.map((member) => member.fields), after.fields)
            : at, 0, after);
    }
    return order;
};
export const documentPointerOf = (value, body) => {
    const members = Object.keys(body);
    const candidates = [
        ["", value],
        ...(isObject(value)
            ? Object.entries(value).map(([name, item]) => [
                pointerTo(name),
                item,
            ])
            : []),
    ];
    let best;
    for (const [pointer, candidate] of candidates) {
        if (!isObject(candidate))
            continue;
        const shared = members.filter((member) => Object.hasOwn(candidate, member)).length;
        if (shared > 0 && (best === undefined || shared > best.shared))
            best = { pointer, shared };
    }
    return best?.pointer;
};
