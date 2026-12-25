import { isObject, ownMember, same, scalarText, } from "./environmentStateRules.js";
import { storedKinds } from "./environmentStateWriteApply.js";
import { fittedClockFormat } from "../environment/environmentStateWriteClockFormats.js";
import { composedValue } from "./environmentStateWriteComposed.js";
import { emptyReference } from "./environmentStateWriteReferences.js";
import { alikeRules, isBlankValue, } from "./environmentStateWriteRules.js";
import { containsDelimited, replaceDelimited, sequenceNumber, slugOf, } from "../environment/environmentStateWriteValues.js";
const agreeing = (held, later, values) => {
    const alike = alikeRules(held, later, values.earlier.kept);
    if (alike !== undefined)
        return alike;
    if (held.rule === "made-object" && later.rule === "made-object")
        return madeAlike(held, later, ownMember(values.exemplar, values.field), values.earlier);
    const spelled = ampersandSpelled(held, { rule: later, entity: values.laterEntity }, values.earlier.ampersands?.get(values.field));
    if (spelled !== undefined)
        return spelled;
    if (held.rule !== "clock" || later.rule !== "clock")
        return undefined;
    const format = fittedClockFormat(held.format, values.later, values.earlier.clockOf(values.field));
    return format === undefined ? undefined : { ...held, format };
};
const madeAlike = (held, later, exemplar, earlier) => {
    if (!same(held.clocks, later.clocks) ||
        !same(held.own, later.own) ||
        !same(held.format, later.format))
        return undefined;
    const incoming = new Set(later.counts.map(({ member }) => member));
    const prior = new Map();
    for (const count of held.counts) {
        if (!incoming.has(count.member))
            return undefined;
        if (!prior.has(count.member))
            prior.set(count.member, count);
    }
    const counts = [];
    for (const { member } of later.counts) {
        const kept = prior.get(member);
        if (kept === undefined && (earlier.createCollections ?? []).length > 1)
            return undefined;
        const start = kept?.start ??
            sequenceNumber(isObject(exemplar) ? ownMember(exemplar, member) : undefined);
        if (start === undefined)
            return undefined;
        counts.push({ member, start });
    }
    return { ...held, counts };
};
const unspelled = (rule) => {
    if (rule.rule === "slug") {
        const { ampersand: _ampersand, ...plain } = rule;
        return plain;
    }
    if (rule.rule !== "composed")
        return rule;
    return {
        ...rule,
        parts: rule.parts.map((part) => "as" in part && part.as === "slug"
            ? { from: part.from, as: "slug" }
            : part),
    };
};
const showsAmpersand = (rule, entity) => (rule.rule === "slug"
    ? [rule.from]
    : rule.rule === "composed"
        ? rule.parts.flatMap((part) => "as" in part && part.as === "slug" ? [part.from] : [])
        : []).some((field) => {
    const value = ownMember(entity, field);
    return typeof value === "string" && value.includes("&");
});
export const ampersandSpelled = (held, later, shown) => {
    const plainHeld = unspelled(held);
    if (!same(plainHeld, unspelled(later.rule)))
        return undefined;
    const heldSpells = !same(held, plainHeld);
    if (heldSpells === !same(later.rule, unspelled(later.rule)))
        return undefined;
    if (heldSpells)
        return showsAmpersand(later.rule, later.entity) ? undefined : held;
    return shown === "dropped" || shown === "unknown" ? undefined : later.rule;
};
const slugSpelling = (rule) => {
    if (rule.rule === "slug")
        return rule.ampersand ?? "dropped";
    if (rule.rule !== "composed")
        return undefined;
    for (const part of rule.parts)
        if ("as" in part && part.as === "slug")
            return part.ampersand ?? "dropped";
    return undefined;
};
export const noteAmpersands = (ampersands, rules, entity) => {
    for (const rule of rules) {
        const spelling = slugSpelling(rule);
        if (spelling !== undefined && showsAmpersand(rule, entity))
            ampersands.set(rule.field, spelling);
    }
};
export const heldAmpersandSpellings = (rule, held) => {
    const observed = new Set();
    if (slugSpelling(rule) === undefined)
        return observed;
    const plain = unspelled(rule);
    for (const entity of held) {
        if (!showsAmpersand(rule, entity))
            continue;
        const stored = ownMember(entity, rule.field);
        if (stored === undefined)
            continue;
        const source = rule.rule === "slug" ? ownMember(entity, rule.from) : undefined;
        const spelled = (spelling) => rule.rule === "slug"
            ? typeof source === "string"
                ? slugOf(source, spelling)
                : undefined
            : plain.rule === "composed"
                ? composedValue(plain.parts.map((part) => "as" in part && part.as === "slug" && spelling !== undefined
                    ? { ...part, ampersand: spelling }
                    : part), entity)
                : undefined;
        observed.add(spelled(undefined) === stored
            ? "dropped"
            : spelled("and") === stored
                ? "and"
                : "unknown");
    }
    return observed;
};
export const noteHeldAmpersands = (ampersands, rules, held) => {
    for (const rule of rules) {
        const observed = heldAmpersandSpellings(rule, held);
        const known = ampersands.get(rule.field);
        if (observed.has("dropped"))
            ampersands.set(rule.field, "dropped");
        else if (observed.has("unknown") && known !== "dropped")
            ampersands.set(rule.field, "unknown");
        else if (observed.has("and") && known === undefined)
            ampersands.set(rule.field, "and");
    }
};
const joinedDefaults = (held, added) => {
    const joined = new Map(held.map((entry) => [entry.member, entry.value]));
    for (const { member, value } of added) {
        if (joined.has(member) && !same(joined.get(member), value))
            return undefined;
        joined.set(member, value);
    }
    return [...joined].map(([member, value]) => ({ member, value }));
};
const spellsExemplar = (field, rule, calls) => {
    const value = ownMember(calls.exemplar, field);
    if (rule.rule === "composed")
        return value !== undefined &&
            composedValue(rule.parts, calls.exemplar) === value
            ? rule
            : undefined;
    if (rule.rule === "template") {
        const token = scalarText(ownMember(calls.exemplar, rule.from));
        const next = scalarText(ownMember(calls.later.entity, rule.from));
        return typeof value === "string" &&
            token !== undefined &&
            next !== undefined &&
            containsDelimited(value, token) &&
            replaceDelimited(value, token, next) ===
                ownMember(calls.later.entity, field)
            ? rule
            : undefined;
    }
    if (rule.rule !== "sequence")
        return undefined;
    const start = calls.earlier.startOf?.(field);
    const collections = calls.earlier.createCollections ?? [];
    if ((rule.scope === "type" && collections.length > 1) ||
        (rule.scope === "collection" &&
            new Set(collections).size !== collections.length))
        return undefined;
    return start !== undefined && sequenceNumber(value) === start
        ? { ...rule, start }
        : undefined;
};
const addedReference = (field, added, calls) => {
    const { after, later } = calls;
    if (!Object.hasOwn(later.entity, field))
        return Object.hasOwn(later.body, added.member)
            ? undefined
            : { rule: added };
    if (after === undefined &&
        emptyReference(later.body[added.member], later.entity[field]))
        return { rule: added };
    const rule = after === undefined
        ? undefined
        : agreeing(added, after, {
            field,
            later: later.entity[field],
            earlier: calls.earlier,
            exemplar: calls.exemplar,
            laterEntity: later.entity,
        });
    return rule === undefined ? undefined : { rule };
};
const shownAlone = (inExemplar, calls) => {
    const own = inExemplar ? calls.before : calls.after;
    if (own?.rule !== "reference")
        return undefined;
    const sent = inExemplar
        ? Object.hasOwn(calls.later.body, own.member)
        : calls.sentBefore.has(own.member);
    return sent ? undefined : { rule: own };
};
const sentOrNumbered = (before, after, field, calls, agree) => {
    const laterSent = Object.hasOwn(calls.later.body, field);
    if (before.rule === "echo") {
        const numbered = sequenceNumber(ownMember(calls.later.entity, field));
        const largest = after.rule === "sequence"
            ? calls.earlier.sentLargest?.(field, after.scope)
            : undefined;
        return after.rule === "sequence" &&
            !laterSent &&
            !calls.defaulted.has(field) &&
            (largest === undefined || (numbered !== undefined && numbered > largest))
            ? { ...after, sent: true }
            : undefined;
    }
    if (before.rule !== "sequence")
        return undefined;
    if (after.rule === "echo")
        return before.sent === true || !calls.sentBefore.has(field)
            ? { ...before, sent: true }
            : undefined;
    if (before.sent !== true || after.rule !== "sequence" || laterSent)
        return undefined;
    const { sent: _sent, ...numbered } = before;
    const merged = agree(numbered);
    return merged?.rule === "sequence" ? { ...merged, sent: true } : undefined;
};
const mergedField = (field, calls) => {
    const { before, after, exemplar, later } = calls;
    const inExemplar = Object.hasOwn(exemplar, field);
    if (!inExemplar && before?.rule === "reference")
        return addedReference(field, before, calls);
    if (!inExemplar || !Object.hasOwn(later.entity, field))
        return shownAlone(inExemplar, calls);
    if (before !== undefined && after !== undefined) {
        const values = {
            field,
            later: later.entity[field],
            earlier: calls.earlier,
            exemplar,
            laterEntity: later.entity,
        };
        const rule = agreeing(before, after, values) ??
            sentOrNumbered(before, after, field, calls, (held) => agreeing(held, after, values));
        return rule === undefined ? undefined : { rule };
    }
    if (before?.rule === "reference" &&
        after === undefined &&
        emptyReference(later.body[before.member], later.entity[field]))
        return { rule: before };
    if (before === undefined &&
        after?.rule === "reference" &&
        emptyReference(calls.pinned.get(after.member), exemplar[field]))
        return { rule: after };
    if (before !== undefined)
        return before.rule === "echo" && !Object.hasOwn(later.body, field)
            ? {
                rule: before,
                default: { member: field, value: later.entity[field] },
            }
            : undefined;
    if (before === undefined && after !== undefined) {
        const rule = spellsExemplar(field, after, calls);
        if (rule !== undefined)
            return { rule };
    }
    if (after !== undefined)
        return after.rule === "echo" && !calls.required.includes(field)
            ? {
                rule: after,
                default: { member: field, value: ownMember(exemplar, field) },
            }
            : undefined;
    return same(ownMember(exemplar, field), later.entity[field]) ? {} : undefined;
};
export const mergedCreatePlan = (plan, exemplar, later, earlier = {
    kept: new Set(),
    clockOf: (field) => ownMember(exemplar, field),
}) => {
    const held = new Map(plan.rules.map((rule) => [rule.field, rule]));
    const shown = new Map(later.rules.map((rule) => [rule.field, rule]));
    const sentBefore = new Set([
        ...plan.body.accepted,
        ...plan.body.fixed.map(({ member }) => member),
        ...plan.body.required,
    ]);
    const pinned = new Map([
        ...(plan.body.blank ?? []).map(({ member, sent }) => [
            member,
            sent,
        ]),
        ...plan.body.fixed.map(({ member, sent }) => [
            member,
            sent,
        ]),
    ]);
    const merged = new Map();
    const defaults = [];
    for (const field of new Set([
        ...Object.keys(exemplar),
        ...Object.keys(later.entity),
        ...held.keys(),
    ])) {
        const outcome = mergedField(field, {
            before: held.get(field),
            after: shown.get(field),
            exemplar,
            later,
            sentBefore,
            pinned,
            defaulted: new Set((plan.body.defaults ?? []).map(({ member }) => member)),
            required: plan.body.required,
            earlier,
        });
        if (outcome === undefined)
            return undefined;
        if (outcome.rule !== undefined)
            merged.set(field, outcome.rule);
        if (outcome.default !== undefined)
            defaults.push(outcome.default);
    }
    const read = new Set([...merged.values()].flatMap((rule) => rule.rule === "reference" ? [rule.member] : []));
    const body = mergedBody(released(plan.body, read), {
        ...later,
        contract: released(later.contract, read),
    }, exemplar);
    const joined = body === undefined
        ? undefined
        : joinedDefaults(plan.body.defaults ?? [], defaults);
    if (body === undefined || joined === undefined)
        return undefined;
    return {
        rules: [
            ...plan.rules.flatMap((rule) => {
                const kept = merged.get(rule.field);
                return kept === undefined ? [] : [kept];
            }),
            ...[...merged.values()].filter((rule) => !held.has(rule.field)),
        ],
        body: joined.length === 0 ? body : { ...body, defaults: joined },
    };
};
const joinedBlanks = (held, added) => {
    const blank = [...held];
    for (const entry of added)
        if (!blank.some(({ member, sent }) => member === entry.member && same(sent, entry.sent)))
            blank.push(entry);
    return blank;
};
const released = (body, read) => {
    const freed = body.fixed.filter(({ member, sent }) => read.has(member) && emptyReference(sent, sent));
    if (freed.length === 0)
        return body;
    return {
        ...body,
        fixed: body.fixed.filter((entry) => !freed.includes(entry)),
        blank: [
            ...(body.blank ?? []),
            ...freed.filter(({ member }) => !body.blank?.some((entry) => entry.member === member)),
        ],
        accepted: [
            ...body.accepted,
            ...freed
                .map(({ member }) => member)
                .filter((member) => !body.accepted.includes(member)),
        ],
    };
};
const mergedBody = (body, later, exemplar) => {
    const fixed = new Map(body.fixed.map((entry) => [entry.member, entry.sent]));
    const { contract } = later;
    if (contract.accepted.some((member) => fixed.has(member)) ||
        contract.fixed.some((entry) => body.accepted.includes(entry.member) ||
            (fixed.has(entry.member) && !same(fixed.get(entry.member), entry.sent))) ||
        contract.envelope !== body.envelope)
        return undefined;
    const added = contract.accepted.filter((member) => !body.accepted.includes(member));
    const blank = joinedBlanks(body.blank ?? [], contract.blank ?? []);
    return {
        ...body,
        accepted: [...body.accepted, ...added],
        fixed: [
            ...body.fixed,
            ...contract.fixed.filter((entry) => !fixed.has(entry.member)),
        ],
        required: body.required.filter((member) => Object.hasOwn(later.body, member) && !isBlankValue(later.body[member])),
        identity: body.identity ?? contract.identity,
        kinds: [...body.kinds, ...storedKinds(added, exemplar, later.entity)],
        ...(blank.length === 0 ? {} : { blank }),
    };
};
