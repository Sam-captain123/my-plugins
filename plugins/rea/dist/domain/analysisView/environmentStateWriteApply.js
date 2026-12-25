import { groupByNonNullKey } from "../appendToMapList.js";
import { ENTRY_BYTES } from "./webNetworkRouteTemplates.js";
import { boundedList } from "../boundedList.js";
import { ellipsisExcerpt } from "../excerpt.js";
import { jsonPointerTokens } from "../jsonPointer.js";
import { err, ok } from "../result.js";
import { ownMember, setOwnMember, at, isObject, pointerTo, replaceAt, same, scalarText, } from "./environmentStateRules.js";
import { emptySpellings, } from "./environmentStateWriteRules.js";
import { stampProblem, nestedClockValue, } from "./environmentStateWriteStamps.js";
import { composedValue } from "./environmentStateWriteComposed.js";
import { referencedValue, } from "./environmentStateWriteReferences.js";
import { echoed, integerOf, readClock, respellClock, isUuid, replaceDelimited, slugOf, spelledLike, } from "../environment/environmentStateWriteValues.js";
export const renewUuids = (value, pointers, fresh) => {
    const renewed = new Set(pointers);
    const renew = (item, pointer) => {
        if (isUuid(item))
            return renewed.has(pointer) ? fresh(item) : item;
        if (Array.isArray(item))
            return item.map((child) => renew(child, `${pointer}/*`));
        return isObject(item)
            ? Object.fromEntries(Object.entries(item).map(([key, child]) => [
                key,
                renew(child, `${pointer}${pointerTo(key)}`),
            ]))
            : item;
    };
    return renew(value, "");
};
const kindOf = (value) => value === null ? "null" : Array.isArray(value) ? "array" : typeof value;
export const storedKinds = (members, observed, stored) => members.flatMap((member) => {
    const value = ownMember(stored, member);
    return (ownMember(observed, member) ?? null) === null &&
        value !== undefined &&
        value !== null
        ? [{ member, kind: kindOf(value) }]
        : [];
});
const LISTED_MEMBERS = 12;
const LISTED_NAME_CHARS = 120;
const listed = (members) => {
    if (members.length === 0)
        return "none";
    const { items, omitted } = boundedList(members, LISTED_MEMBERS);
    const shown = items
        .map((member) => JSON.stringify(ellipsisExcerpt(member, LISTED_NAME_CHARS)))
        .join(", ");
    return omitted > 0
        ? `${shown}, … (${String(members.length)} members; all in the state Evidence)`
        : shown;
};
const bodyContract = (body) => `accepted members: ${listed(body.accepted)}; members accepted only with their recorded value: ${listed(body.fixed.map(({ member }) => member))}; required: ${listed(body.required)}`;
const SHOWN_VALUE_CHARS = 120;
export const shownValue = (value) => {
    const text = JSON.stringify(value);
    return text.length <= SHOWN_VALUE_CHARS ? text : undefined;
};
export const bodyProblem = (body, call, shapes) => {
    const sent = call.body ?? {};
    const accepted = new Set(body.accepted);
    const blanks = body.blank === undefined
        ? undefined
        : groupByNonNullKey(body.blank, (entry) => entry.member);
    const fixed = new Map(body.fixed.map((entry) => [entry.member, entry.sent]));
    const kinds = new Map(body.kinds.map((entry) => [entry.member, entry.kind]));
    for (const [member, value] of Object.entries(sent)) {
        if (member === body.identity) {
            if (scalarText(value) !== shapes.id)
                return `Member ${member} must repeat the target's identity ${shapes.id ?? ""}.`;
            continue;
        }
        if (fixed.has(member)) {
            if (!same(fixed.get(member), value))
                return `Member ${member} is accepted only with the value the capture sent, ${shownValue(fixed.get(member)) ?? "too long to show here"}, because the application stored it differently or other recorded fields go with it (${bodyContract(body)}).`;
            continue;
        }
        if (!accepted.has(member))
            return `Member ${member} is not one the capture showed stored (${bodyContract(body)}).`;
        if (blanks?.get(member)?.some((entry) => same(entry.sent, value)))
            continue;
        const recorded = ownMember(shapes.entity, member);
        const kind = recorded === undefined || recorded === null
            ? kinds.get(member)
            : kindOf(recorded);
        if (kind !== undefined && kind !== kindOf(value))
            return `Member ${member} must be a JSON ${kind}, as the capture stored it.`;
    }
    const missing = body.required.filter((member) => !Object.hasOwn(sent, member));
    if (missing.length > 0)
        return `The call lacks required members ${listed(missing)} (${bodyContract(body)}).`;
    return undefined;
};
export const valueAt = (body, pointer) => {
    let value = body;
    for (const token of jsonPointerTokens(pointer)) {
        if (Array.isArray(value)) {
            if (!/^(?:0|[1-9]\d*)$/u.test(token))
                return undefined;
            const index = Number(token);
            if (!Number.isSafeInteger(index))
                return undefined;
            value = value[index];
        }
        else if (isObject(value) && Object.hasOwn(value, token))
            value = value[token];
        else
            return undefined;
    }
    return value;
};
const pathValue = (observed, text) => typeof observed === "number" && integerOf(text) !== undefined
    ? Number(text)
    : text;
export const recordedGeneratedValue = (rule, base, value) => {
    if (rule.rule !== "nested-clock")
        return ok(value);
    const clock = isObject(value)
        ? ownMember(value, rule.members[0])
        : undefined;
    if (clock === undefined ||
        JSON.stringify(readClock(clock)?.format) !== JSON.stringify(rule.format))
        return err(`The recorded ${rule.field} has no clock in the plan's format.`);
    const rebuilt = nestedClockValue(base, rule, clock);
    return rebuilt.ok && same(rebuilt.value, value)
        ? rebuilt
        : err(`The recorded ${rule.field} differs from its nested-clock rendering.`);
};
const ruledValue = (rule, observed, call, generate, references) => {
    const body = call.body ?? {};
    switch (rule.rule) {
        case "reference":
            return referencedValue(rule, body, references.referenced, references.blank);
        case "sequence":
            return rule.sent === true && Object.hasOwn(body, rule.field)
                ? ok(body[rule.field])
                : generate(rule);
        case "identity":
        case "unique":
        case "renewed":
        case "clock":
        case "nested-clock":
        case "held-clock":
        case "made-object":
            return generate(rule);
        case "echo":
            return ok(statedValue(rule, body));
        case "copy": {
            const value = valueAt(body, rule.from);
            return value === undefined
                ? err(`The call has no value at ${rule.from} in its body, which ${rule.field} copies.`)
                : ok(value);
        }
        case "path": {
            const value = call.pathValues.get(rule.from);
            return value === undefined
                ? err(`The call names no ${rule.from} path value, which ${rule.field} takes.`)
                : ok(pathValue(ownMember(observed, rule.field), value));
        }
        default:
            return ok(undefined);
    }
};
const templated = (observed, written, rule) => {
    const text = ownMember(observed, rule.field);
    const token = scalarText(ownMember(observed, rule.from));
    const replacement = scalarText(ownMember(written, rule.from));
    return typeof text === "string" &&
        token !== undefined &&
        replacement !== undefined
        ? replaceDelimited(text, token, replacement)
        : undefined;
};
const derive = (rules, observed, written, sent) => {
    for (const rule of rules) {
        if (rule.rule === "slug") {
            const from = ownMember(sent, rule.from);
            if (typeof from === "string")
                setOwnMember(written, rule.field, slugOf(from, rule.ampersand));
        }
        else if (rule.rule === "template") {
            const value = templated(observed, written, rule);
            if (value !== undefined)
                setOwnMember(written, rule.field, value);
        }
        else if (rule.rule === "stamp")
            setOwnMember(written, rule.field, rule.value);
        else if (rule.rule === "derived" && Object.hasOwn(sent, rule.member))
            setOwnMember(written, rule.field, rule.value);
    }
    for (const rule of rules)
        if (rule.rule === "composed") {
            const value = composedValue(rule.parts, written);
            if (value === undefined) {
                const sources = new Set(rule.parts.flatMap((part) => ("from" in part ? [part.from] : [])));
                return err(`The write composes ${JSON.stringify(rule.field)} from ${listed([...sources])}, and the entity holds no value one of them can spell.`);
            }
            setOwnMember(written, rule.field, value);
        }
    return ok(written);
};
const copiedShapes = (rules, observed) => Object.fromEntries(rules.flatMap((rule) => {
    if (rule.rule !== "copy" || !Object.hasOwn(observed, rule.field))
        return [];
    const tokens = jsonPointerTokens(rule.from);
    return tokens.length === 1 ? [[tokens[0], observed[rule.field]]] : [];
}));
const withBlanks = (body, call, unheld) => {
    const given = call.body ?? {};
    const left = (body.blank ?? []).filter(({ member }, index, blank) => !Object.hasOwn(given, member) &&
        !unheld.has(member) &&
        !(body.defaults ?? []).some((entry) => entry.member === member) &&
        blank.findIndex((entry) => entry.member === member) === index);
    return left.length === 0
        ? call
        : {
            ...call,
            body: {
                ...Object.fromEntries(left.map(({ member, sent }) => [member, sent])),
                ...given,
            },
        };
};
export const createdFields = (plan, observed, sentCall, generate, referenced, idField) => {
    if (plan.body === null)
        return err("The tool has no modelled body.");
    const unheld = new Set(plan.rules.flatMap((rule) => rule.rule === "reference" && !Object.hasOwn(observed, rule.field)
        ? [rule.member]
        : []));
    const numbered = new Set(plan.rules.flatMap((rule) => rule.rule === "sequence" && rule.sent === true ? [rule.field] : []));
    const call = withBlanks({
        ...plan.body,
        blank: (plan.body.blank ?? []).filter(({ member }) => !numbered.has(member)),
    }, sentCall, unheld);
    const problem = bodyProblem(plan.body, call, {
        entity: { ...copiedShapes(plan.rules, observed), ...observed },
    });
    if (problem !== undefined)
        return err(problem);
    const written = { ...observed };
    const defaults = new Map((plan.body.defaults ?? []).map(({ member, value }) => [member, value]));
    for (const rule of plan.rules) {
        const value = ruledValue(rule, observed, call, generate, {
            referenced,
            blank: plan.body.blank,
        });
        if (!value.ok)
            return value;
        if (value.value !== undefined)
            setOwnMember(written, rule.field, value.value);
        else if (rule.rule === "echo" && defaults.has(rule.field))
            setOwnMember(written, rule.field, defaults.get(rule.field));
        else if (rule.rule === "echo" || rule.rule === "reference")
            delete written[rule.field];
    }
    ownMadeMembers(plan.rules, written, idField);
    return derive(plan.rules, observed, written, call.body ?? {});
};
const ownMadeMembers = (rules, written, idField) => {
    const identity = idField ?? rules.find((rule) => rule.rule === "identity")?.field;
    const id = identity === undefined ? undefined : ownMember(written, identity);
    if (id === undefined)
        return;
    for (const rule of rules) {
        if (rule.rule !== "made-object" || rule.own.length === 0)
            continue;
        const made = ownMember(written, rule.field);
        if (made === undefined || !isObject(made))
            continue;
        const owned = { ...made };
        for (const member of rule.own)
            setOwnMember(owned, member, spelledIdentity(ownMember(made, member), id));
        setOwnMember(written, rule.field, owned);
    }
};
const spelledIdentity = (exemplar, id) => (typeof exemplar === "string" ? (scalarText(id) ?? id) : id);
const REGENERATED = new Set([
    "clock",
    "nested-clock",
    "held-clock",
    "unique",
]);
const regenerated = (rule) => REGENERATED.has(rule.rule);
const statedValue = (rule, sent) => {
    if (rule.rule === "set")
        return rule.value;
    if (rule.rule !== "echo" && rule.rule !== "constant")
        return undefined;
    if (!Object.hasOwn(sent, rule.field))
        return undefined;
    return rule.rule === "echo" ? echoed(rule, sent[rule.field]) : rule.value;
};
export const updatedFields = (plan, entity, call, generate, referenced) => {
    const { before, observed } = entity;
    if (plan.body === null)
        return err("The tool has no modelled body.");
    const sent = call.body ?? {};
    const problem = bodyProblem(plan.body, call, {
        entity: { ...observed, ...before },
        id: call.id,
    }) ?? stampProblem(plan.rules, before, sent);
    if (problem !== undefined)
        return err(problem);
    const members = Object.keys(sent).filter((member) => member !== plan.body?.identity);
    if (members.length === 0 && plan.address?.by !== "action")
        return err(`The call sends none of the members an update applies (${bodyContract(plan.body)}).`);
    const written = { ...before };
    for (const rule of plan.rules) {
        const stated = statedValue(rule, sent);
        if (stated !== undefined)
            setOwnMember(written, rule.field, stated);
        else if (rule.rule === "toggle") {
            const was = ownMember(before, rule.field);
            if (typeof was !== "boolean")
                return err(`The entity holds no flag ${rule.field} to flip.`);
            setOwnMember(written, rule.field, !was);
        }
        else if (rule.rule === "reference" && Object.hasOwn(sent, rule.member)) {
            const value = referencedValue(rule, sent, referenced, plan.body.blank);
            if (!value.ok)
                return value;
            if (value.value !== undefined)
                setOwnMember(written, rule.field, value.value);
        }
        else if (rule.rule === "increment") {
            const was = integerOf(ownMember(before, rule.field));
            if (was !== undefined)
                setOwnMember(written, rule.field, spelledLike(ownMember(before, rule.field), was + 1));
        }
        else if (regenerated(rule) ||
            (rule.rule === "renewed" && Object.hasOwn(before, rule.field))) {
            const value = generate(rule);
            if (!value.ok)
                return value;
            if (value.value !== undefined)
                setOwnMember(written, rule.field, value.value);
        }
    }
    for (const { member, value } of plan.body.defaults ?? [])
        if (!Object.hasOwn(sent, member) &&
            !plan.rules.some((rule) => rule.rule === "reference" &&
                rule.field === member &&
                Object.hasOwn(sent, rule.member)))
            setOwnMember(written, member, value);
    return derive(plan.rules, observed, written, sent);
};
export const documentBodyProblem = (plan, call, documents) => {
    if (plan.body === null)
        return "The tool has no modelled body.";
    const pointer = plan.observation?.pointer ?? "";
    const members = (value) => {
        const object = value === undefined ? undefined : at(value, pointer);
        return isObject(object) ? object : {};
    };
    return bodyProblem(plan.body, call, {
        entity: { ...members(documents.initial), ...members(documents.current) },
    });
};
export const writtenDocument = (plan, before, call) => {
    const pointer = plan.observation?.pointer ?? "";
    const target = at(before, pointer);
    if (!isObject(target) || call.body === undefined)
        return err("The call's body does not fit the document.");
    const value = plan.merge === "replace" ? { ...call.body } : { ...target, ...call.body };
    return ok(replaceAt(before, pointer, value));
};
export const optionalFields = (plan) => {
    if (plan.effect !== "create" || plan.body === null)
        return [];
    const { required, defaults = [] } = plan.body;
    return plan.rules.flatMap((rule) => (rule.rule === "reference" && !required.includes(rule.member)) ||
        (rule.rule === "echo" &&
            !required.includes(rule.field) &&
            !defaults.some(({ member }) => member === rule.field))
        ? [rule.field]
        : []);
};
export const laterItemFields = (views, entities, type, retain) => {
    const fields = new Set();
    for (const view of views)
        if (view.shape === "item" && view.type === type) {
            const required = new Set(view.required_fields);
            for (const field of view.fields)
                if (!required.has(field) && !fields.has(field)) {
                    retain?.(ENTRY_BYTES);
                    fields.add(field);
                }
        }
    for (const entity of entities)
        if (entity.type === type)
            for (const held of [
                entity.fields,
                ...entity.view_fields.map((view) => view.fields),
            ])
                for (const field of Object.keys(held))
                    fields.delete(field);
    return fields;
};
export const writtenResponse = (response, recorded, written, optional = [], later = new Set()) => {
    if (response.shape === "empty")
        return ok(undefined);
    if (response.shape === "recorded" || recorded === undefined)
        return ok(recorded);
    const pointer = response.pointer ?? "";
    const shown = at(recorded, pointer);
    if (response.shape === "identity")
        return ok(replaceAt(recorded, pointer, typeof shown === "number" && integerOf(written.id) !== undefined
            ? Number(written.id)
            : written.id));
    if (!isObject(shown) || written.fields === undefined)
        return err("The recorded response does not carry the entity.");
    const held = (field) => Object.hasOwn(written.fields, field);
    const missing = Object.keys(shown).filter((field) => !held(field) && !optional.includes(field) && !later.has(field));
    if (missing.length > 0)
        return err(`The state holds no complete entity for this response: it lacks ${missing.join(", ")}.`);
    const fields = [
        ...Object.keys(shown).filter(held),
        ...optional.filter((field) => !Object.hasOwn(shown, field) && held(field)),
    ];
    const entity = Object.fromEntries(fields.map((field) => {
        const value = ownMember(written.fields, field);
        const answered = ownMember(shown, field);
        if (answered !== undefined &&
            written.sent?.includes(field) !== true &&
            emptySpellings(answered, value))
            return [field, answered];
        const clock = written.clocks?.includes(field) === true
            ? readClock(answered)
            : undefined;
        return [
            field,
            clock === undefined ? value : respellClock(value, clock.format),
        ];
    }));
    const answer = (written.unloaded ?? []).reduce((rendered, path) => {
        const tokens = jsonPointerTokens(path);
        const kept = memberAt(shown, tokens);
        if (kept !== undefined)
            return updateMemberAt(rendered, tokens, kept);
        return isObject(memberAt(shown, tokens.slice(0, -1)))
            ? updateMemberAt(rendered, tokens, undefined)
            : rendered;
    }, entity);
    return ok(replaceAt(recorded, pointer, answer));
};
const memberAt = (value, tokens) => tokens.reduce((inner, token) => (isObject(inner) ? ownMember(inner, token) : undefined), value);
const updateMemberAt = (object, tokens, value) => {
    const [first, ...rest] = tokens;
    if (first === undefined || !Object.hasOwn(object, first))
        return object;
    if (rest.length === 0) {
        if (value !== undefined)
            return { ...object, [first]: value };
        const { [first]: _dropped, ...kept } = object;
        return kept;
    }
    const inner = object[first];
    return isObject(inner)
        ? { ...object, [first]: updateMemberAt(inner, rest, value) }
        : object;
};
export const writtenBulkResponse = (response, recorded, written, optional = [], later = new Set()) => {
    if (response.shape === "empty")
        return ok(undefined);
    if (response.shape === "recorded")
        return ok(recorded);
    const [template] = Array.isArray(recorded) ? recorded : [];
    if (template === undefined)
        return err("The recorded response shows no element to render.");
    const elements = [];
    for (const entity of written) {
        const element = writtenResponse({ ...response, pointer: "" }, template, entity, optional, later);
        if (!element.ok)
            return element;
        elements.push(element.value ?? null);
    }
    return ok(elements);
};
export const updatedEntity = (entity, fields) => {
    const changed = new Set(Object.keys(fields).filter((field) => !same(ownMember(entity.fields, field), fields[field])));
    return {
        ...entity,
        fields,
        record_ordinals: [],
        view_fields: entity.view_fields
            .map((view) => ({
            tool: view.tool,
            fields: Object.fromEntries(Object.entries(view.fields).filter(([field]) => !changed.has(field))),
        }))
            .filter((view) => Object.keys(view.fields).length > 0),
    };
};
