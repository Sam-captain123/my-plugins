import { jsonTextCodeUnits } from "../jsonSerialization.js";
import { digestCanonicalValue } from "../canonicalDigest.js";
import { ownMember, same } from "./environmentStateRules.js";
import { storedKinds } from "./environmentStateWriteApply.js";
import { composedValue } from "./environmentStateWriteComposed.js";
import { ampersandSpelled, } from "./environmentStateWriteCreateCalls.js";
import { alikeRules, } from "./environmentStateWriteRules.js";
import { integerOf, slugOf, } from "../environment/environmentStateWriteValues.js";
export const unsentChange = (rule) => rule.rule === "increment" ||
    rule.rule === "slug" ||
    rule.rule === "composed" ||
    rule.rule === "stamp" ||
    rule.rule === "derived" ||
    rule.rule === "set" ||
    rule.rule === "toggle";
export const regenerates = (rule) => rule.rule === "unique" ||
    rule.rule === "renewed" ||
    rule.rule === "nested-clock";
export const keptFields = (before, after) => Object.keys(after).filter((field) => Object.hasOwn(before, field) && same(before[field], after[field]));
export const disagreesWithCall = (rules, call) => rules.some((rule) => (unsentChange(rule) &&
    Object.hasOwn(call.after, rule.field) &&
    !same(ownMember(call.written, rule.field), call.after[rule.field])) ||
    (regenerates(rule) && call.kept.includes(rule.field)));
export const toggledRules = (rules, later, before, steady, earlier) => {
    const byField = new Map();
    for (const rule of rules)
        if (!byField.has(rule.field))
            byField.set(rule.field, rule);
    const flipped = new Set(later.flatMap((rule) => {
        const was = ownMember(before, rule.field);
        const held = byField.get(rule.field);
        return rule.rule === "set" &&
            typeof was === "boolean" &&
            rule.value === !was &&
            !steady.has(rule.field) &&
            earlier.every((call) => call.startedBoolean.has(rule.field)) &&
            ((held?.rule === "set" && held.value === was) ||
                held?.rule === "toggle")
            ? [rule.field]
            : [];
    }));
    const toggle = (rule) => flipped.has(rule.field) ? { field: rule.field, rule: "toggle" } : rule;
    return { rules: rules.map(toggle), later: later.map(toggle) };
};
export const steadyFields = (rules, before, after) => rules.flatMap((rule) => rule.rule === "set" &&
    same(ownMember(before, rule.field), rule.value) &&
    same(ownMember(after, rule.field), rule.value)
    ? [rule.field]
    : []);
const scalars = (object) => new Map(Object.entries(object).filter(([, value]) => value === null || typeof value !== "object"));
const observedValue = (value) => value !== null && typeof value === "object"
    ? { kind: "structured", digest: digestCanonicalValue(value) }
    : { kind: "scalar", value };
const shownScalars = (shown) => Object.fromEntries([...shown].flatMap(([field, observed]) => observed.kind === "scalar" ? [[field, observed.value]] : []));
const sameObserved = (left, right) => left.kind === "structured"
    ? right.kind === "structured" && left.digest === right.digest
    : right.kind === "scalar" && same(left.value, right.value);
export const reconciledUpdateRule = (held, later, kept, spelling) => {
    const alike = alikeRules(held, later, kept);
    if (alike !== undefined)
        return alike;
    if (spelling !== undefined) {
        const spelled = ampersandSpelled(held, { rule: later, entity: spelling.entity }, spelling.ampersands.get(held.field));
        if (spelled !== undefined)
            return spelled;
    }
    for (const [derived, ambiguous] of [
        [held, later],
        [later, held],
    ]) {
        if (derived.rule === "slug" &&
            ambiguous.rule === "echo" &&
            ambiguous.sorted !== true)
            return derived;
        if (derived.rule === "clock" &&
            ambiguous.rule === "held-clock" &&
            same(derived.format, ambiguous.format))
            return derived;
    }
    return undefined;
};
export const contradictsEarlierCalls = (draft, rules) => {
    const ruled = new Map(draft.plan.rules.map((rule) => [rule.field, rule]));
    return rules.some((rule) => {
        const held = ruled.get(rule.field);
        if (!(unsentChange(rule) || regenerates(rule) || rule.rule === "clock") ||
            (held !== undefined &&
                !(rule.rule === "slug" &&
                    (held.rule === "echo" ||
                        (held.rule === "slug" &&
                            held.ampersand === undefined &&
                            rule.ampersand !== undefined)))))
            return false;
        const expected = rule.rule === "set" || rule.rule === "stamp" || rule.rule === "derived"
            ? observedValue(rule.value)
            : undefined;
        return draft.updates.some(({ shown, sent, kept }) => {
            if (regenerates(rule))
                return kept.includes(rule.field);
            const observation = shown.get(rule.field);
            if (observation === undefined)
                return false;
            if (rule.rule === "increment")
                return (observation.kind === "structured" ||
                    integerOf(observation.value) !== undefined);
            if (rule.rule === "set")
                return !sameObserved(observation, expected);
            if (rule.rule === "clock" || rule.rule === "toggle")
                return true;
            if (rule.rule === "stamp")
                return !sameObserved(observation, expected);
            if (rule.rule === "derived")
                return sent.has(rule.member) && !sameObserved(observation, expected);
            if (rule.rule === "composed") {
                const value = composedValue(rule.parts, shownScalars(shown));
                return (value === undefined ||
                    !sameObserved(observation, observedValue(value)));
            }
            const from = rule.rule === "slug" ? sent.get(rule.from) : undefined;
            return (rule.rule === "slug" &&
                (typeof from === "string"
                    ? !sameObserved(observation, observedValue(slugOf(from, rule.ampersand)))
                    : !kept.includes(rule.field)));
        });
    });
};
export const refinedBody = (body, later, values) => {
    const fixed = new Set(body.fixed.map((entry) => entry.member));
    const accepted = later.accepted.filter((member) => !body.accepted.includes(member));
    const held = body.defaults ?? [];
    const defaults = [
        ...held,
        ...(later.defaults ?? []).filter((entry) => !held.some((kept) => kept.member === entry.member)),
    ];
    return {
        ...body,
        ...(defaults.length === 0 ? {} : { defaults }),
        identity: body.identity ?? later.identity,
        accepted: [...body.accepted, ...accepted],
        required: body.required.filter((member) => later.required.includes(member)),
        fixed: [
            ...body.fixed,
            ...later.fixed.filter((entry) => !fixed.has(entry.member)),
        ],
        kinds: [
            ...body.kinds,
            ...storedKinds(accepted, values.observed, values.stored),
        ],
    };
};
export const conflictsWithPlan = (plan, explained, kept, spelling) => {
    const body = plan.body;
    const fixed = new Map(body.fixed.map((entry) => [entry.member, entry.sent]));
    const rules = new Map(plan.rules.map((rule) => [rule.field, rule]));
    const { identity } = explained.body;
    return (explained.body.accepted.some((member) => fixed.has(member)) ||
        explained.body.fixed.some((entry) => body.accepted.includes(entry.member) ||
            entry.member === body.identity ||
            (fixed.has(entry.member) && !same(fixed.get(entry.member), entry.sent))) ||
        (identity !== null && fixed.has(identity)) ||
        explained.rules.some((rule) => {
            const held = rules.get(rule.field);
            return (held !== undefined &&
                reconciledUpdateRule(held, rule, kept, spelling) === undefined);
        }));
};
export const appliedUpdate = (plan, at, before, call) => {
    const { written, body } = call;
    const sent = Object.keys(body).filter((member) => member !== plan.body?.identity);
    const derived = Object.keys(written).filter((field) => !Object.hasOwn(before, field) ||
        !same(written[field], ownMember(before, field)));
    const changed = {
        fields: [...new Set([...sent, ...derived])],
        accumulated: plan.rules.flatMap((rule) => rule.rule === "increment" ? [rule.field] : []),
    };
    return {
        kind: "applied",
        targets: at.targets,
        entity: at.target,
        fields: sent,
        changed,
    };
};
export const defaultsDisagree = (defaults, calls, rules) => {
    const sources = new Map(rules.flatMap((rule) => rule.rule === "reference" ? [[rule.field, rule.member]] : []));
    const supplied = (sent, member) => sent(member) || (sources.has(member) && sent(sources.get(member)));
    return (defaults ?? []).some(({ member, value }) => calls.earlier.some((call) => {
        const stored = call.shown.get(member) ?? call.read.get(member);
        return (!supplied((name) => call.sentMembers.has(name), member) &&
            stored !== undefined &&
            !same(stored, observedValue(value)));
    }) ||
        (calls.sent !== undefined &&
            calls.after !== undefined &&
            !supplied((name) => Object.hasOwn(calls.sent, name), member) &&
            Object.hasOwn(calls.after, member) &&
            !same(calls.after[member], value)));
};
export const rememberCall = (retain, draft, call, sameSecond) => {
    const unstamped = new Set(sameSecond);
    for (const field of unstamped)
        draft.unstamped.add(field);
    const kept = call.kept.filter((field) => !unstamped.has(field));
    const shown = new Map(Object.entries(call.after).map(([field, value]) => [
        field,
        observedValue(value),
    ]));
    for (const field of unstamped)
        shown.delete(field);
    const read = new Map(Object.entries(call.read ?? {})
        .filter(([field]) => !Object.hasOwn(call.after, field))
        .map(([field, value]) => [field, observedValue(value)]));
    const facts = {
        shown,
        read,
        sent: scalars(call.sent),
        sentMembers: new Set(Object.keys(call.sent)),
        kept,
        startedBoolean: new Set(Object.entries(call.before).flatMap(([field, value]) => typeof value === "boolean" ? [field] : [])),
    };
    retain(64 +
        jsonTextCodeUnits([
            ...facts.shown,
            ...facts.read,
            ...facts.sent,
            [...facts.sentMembers],
            kept,
            [...facts.startedBoolean],
        ]) *
            2);
    draft.updates.push(facts);
    for (const field of steadyFields(draft.plan.rules, call.before, call.after))
        draft.steady.add(field);
};
