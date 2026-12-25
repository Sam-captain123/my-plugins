import { appendToMapList } from "../appendToMapList.js";
import { unescapeJsonPointerToken } from "../jsonPointer.js";
import { collapseWhitespace, isTimestamp } from "./appTask.js";
import { bracketed, insideSteps, selectorOf, } from "./viewSelector.js";
import { isRecord, ownField as own } from "../../kernel/isRecord.js";
/** Parent element of an XML view's child pointer, including named and positional selectors. */
export const xmlParentPointer = (pointer) => /^(?<parent>.+)\/children\/[^/]+$/u.exec(pointer)?.groups?.parent;
/** The conditions in a pointer's last reference token, when it is a selector. */
export const lastSelectorOf = (pointer) => selectorOf(unescapeJsonPointerToken(pointer.slice(pointer.lastIndexOf("/") + 1))) ?? [];
const INDEX = /^(?:0|[1-9][0-9]*)$/u;
/** An element of REA's XML view: its tag name, attributes and children. */
export const isXmlElement = (value) => isRecord(value) &&
    typeof value.name === "string" &&
    isRecord(value.attributes) &&
    Array.isArray(value.children);
/**
 * An element's text as XPath's `string()` reads it from what the view keeps:
 * every text node among its children and its descendants', in document order.
 * With `attribute`, the values of that attribute on it and its descendants
 * instead, in document order, and no text node.
 */
export const elementText = (element, attribute) => {
    const parts = [];
    const pending = [element];
    for (let node = pending.pop(); node !== undefined; node = pending.pop())
        if (typeof node === "string") {
            if (attribute === undefined)
                parts.push(node);
        }
        else if (isXmlElement(node)) {
            const value = attribute === undefined ? undefined : own(node.attributes, attribute);
            if (typeof value === "string")
                parts.push(value);
            for (let index = node.children.length - 1; index >= 0; index -= 1)
                pending.push(node.children[index] ?? null);
        }
    return parts.join("");
};
/** The field a condition reads from a member, when it is a string; what a path inside it reads is none, since several elements may hold one. */
const fieldOf = (member, { prefix, key }) => {
    if (!isRecord(member) || prefix === ">")
        return undefined;
    const fields = prefix === "@" ? own(member, "attributes") : member;
    const value = isRecord(fields) ? own(fields, key) : undefined;
    return typeof value === "string" ? value : undefined;
};
/** An element's text with save-time leaves removed, so a name around a timestamp still matches after the time changes. */
const textWithoutStamps = (node) => {
    if (typeof node === "string")
        return isTimestamp(node) ? "" : node;
    if (!isRecord(node) || !Array.isArray(node.children))
        return "";
    return node.children.map((child) => textWithoutStamps(child)).join("");
};
/** A child's text as a condition reads it: whitespace collapsed, without a nested save time unless it is only a time. */
const conditionText = (child) => {
    const plain = collapseWhitespace(textWithoutStamps(child));
    return plain === "" ? collapseWhitespace(elementText(child)) : plain;
};
/**
 * Whether an element has a child element named the first step that holds
 * `value` along the rest: at the last step its text, whitespace collapsed,
 * or with `NAME@ATTR` its attribute ATTR. Each element on the way is visited once.
 */
const elementHolds = (element, steps, value) => {
    const [step = "", ...rest] = steps;
    const at = rest.length === 0 ? step.indexOf("@") : -1;
    const name = at < 0 ? step : step.slice(0, at);
    return element.children.some((child) => isXmlElement(child) &&
        child.name === name &&
        (rest.length > 0
            ? elementHolds(child, rest, value)
            : at < 0
                ? conditionText(child) === value
                : own(child.attributes, step.slice(at + 1)) === value));
};
/** Whether a `>` condition's path inside a member holds its value: in an XML element as `elementHolds` reads it, in a JSON record the string at those keys. */
const holdsInside = (member, { key, value }, format) => {
    const steps = insideSteps(key) ?? [];
    if (format === "xml")
        return (isXmlElement(member) &&
            (steps.length === 1 && steps[0] === "text()"
                ? collapseWhitespace(elementText(member)) === value
                : elementHolds(member, steps, value)));
    let found = member;
    for (const step of steps)
        found = isRecord(found) ? own(found, step) : undefined;
    return found === value;
};
/** Whether an array member meets every condition; selectors compare strings only. */
const selects = (member, conditions, format) => isRecord(member) &&
    conditions.every((condition) => condition.prefix === ">"
        ? holdsInside(member, condition, format)
        : fieldOf(member, condition) === condition.value);
/** Whether a member meets a selector's conditions, or undefined when the string is no selector. */
export const selectorTest = (selector, format) => {
    const conditions = selectorOf(selector);
    return conditions === undefined
        ? undefined
        : (member) => selects(member, conditions, format);
};
/**
 * Follow an RFC 6901 pointer through a view, where a segment applied to an
 * array may also be a selector: `[KEY=VALUE]` one or more times, naming the one
 * member whose string field KEY equals VALUE, with `@KEY` whose `attributes`
 * hold it, as REA's XML view keeps them, or with `>PATH` that holds it up to
 * three steps inside: a child element KEY of that text, `KEY/SUB` a grandchild,
 * `KEY@ATTR` a child's attribute, or in a JSON record the string at those keys.
 * So `/root/children/[name=Object][@name=Hole]` is the `Object` element named
 * `Hole`, wherever it sits among its siblings. A step is decoded before it is
 * read as a selector, so a path's `/` is written `~1`.
 */
export const locatePointer = (view, pointer, format) => {
    if (pointer === "")
        return { kind: "value", value: view, searched: [], byPosition: [] };
    let current = view;
    let currentFormat = format;
    const segments = pointer.slice(1).split("/");
    const steps = { searched: [], byPosition: [] };
    for (const [position, segment] of segments.entries()) {
        const token = unescapeJsonPointerToken(segment);
        if (Array.isArray(current)) {
            const array = segments
                .slice(0, position)
                .map((part) => `/${part}`)
                .join("");
            if (INDEX.test(token)) {
                const index = Number(token);
                if (index >= current.length)
                    return { kind: "none", ...steps };
                const member = current[index] ?? null;
                if (typeof member === "object" && member !== null)
                    steps.byPosition.push(array);
                current = member;
                continue;
            }
            const conditions = selectorOf(token);
            if (conditions === undefined)
                return bracketed(token)
                    ? {
                        kind: "unresolved",
                        problem: `${token} is not a selector of the form [KEY=VALUE]`,
                        ...steps,
                    }
                    : { kind: "none", ...steps };
            steps.searched.push(array);
            const matched = current.filter((item) => selects(item, conditions, currentFormat));
            if (matched.length > 1)
                return {
                    kind: "unresolved",
                    problem: `${token} matches ${String(matched.length)} members, not one`,
                    ...steps,
                };
            if (matched.length === 0) {
                const reason = `${token} matches no member`;
                return position === segments.length - 1
                    ? { kind: "none", reason, ...steps }
                    : { kind: "unresolved", problem: reason, ...steps };
            }
            current = matched[0] ?? null;
        }
        else if (isRecord(current) && Object.hasOwn(current, token)) {
            // The archive entry is metadata until its view is entered.
            if (format === "zip" &&
                position === 2 &&
                segments[0] === "entries" &&
                token === "view")
                currentFormat =
                    typeof current.format === "string" ? current.format : undefined;
            current = current[token] ?? null;
        }
        else
            return { kind: "none", ...steps };
    }
    return { kind: "value", value: current, ...steps };
};
const readsChild = ({ prefix }) => prefix === ">";
/** Marks selector values several members share, which therefore name none. */
const SHARED = Symbol("shared");
/**
 * A selector's conditions once per field, in field order, so every spelling of
 * one selector reads alike; undefined when two conditions on one field differ,
 * which no member meets.
 */
const normalSelector = (conditions) => {
    const byField = new Map();
    for (const condition of conditions) {
        const field = `${condition.prefix}${condition.key}`;
        const seen = byField.get(field);
        if (seen !== undefined && seen.value !== condition.value)
            return undefined;
        byField.set(field, condition);
    }
    return [...byField.keys()]
        .sort()
        .flatMap((field) => byField.get(field) ?? []);
};
/**
 * The member each selector among `tokens` names alone, found in one pass over
 * the array per set of fields they read, holding only the values they ask for.
 * A selector reading a child's text, which no one field holds, is matched member by member.
 */
const selectedMembers = (items, tokens, format) => {
    const selected = new Map();
    const groups = new Map();
    for (const token of [...tokens]) {
        if (INDEX.test(token))
            continue;
        const parsed = selectorOf(token);
        if (parsed === undefined)
            continue;
        if (parsed.some(readsChild)) {
            const matched = items.filter((item) => selects(item, parsed, format));
            if (matched.length === 1)
                selected.set(token, matched[0] ?? null);
            continue;
        }
        const conditions = normalSelector(parsed);
        if (conditions === undefined)
            continue;
        const fields = JSON.stringify(conditions.map(({ prefix, key }) => [prefix, key]));
        const values = JSON.stringify(conditions.map(({ value }) => value));
        const group = groups.get(fields) ?? { conditions, wanted: new Map() };
        groups.set(fields, group);
        appendToMapList(group.wanted, values, token);
    }
    for (const { conditions, wanted } of groups.values()) {
        const found = new Map();
        for (const item of items) {
            const values = conditions.map((condition) => fieldOf(item, condition));
            if (values.some((value) => value === undefined))
                continue;
            const key = JSON.stringify(values);
            if (wanted.has(key))
                found.set(key, found.has(key) ? SHARED : item);
        }
        for (const [key, member] of found)
            if (member !== SHARED)
                for (const token of wanted.get(key) ?? [])
                    selected.set(token, member);
    }
    return selected;
};
/**
 * What pointer tokens name in one value by the evaluator's rules: an own key,
 * an index, or the one member a selector among `tokens` matches. The selectors
 * are resolved together up front, so many cost one pass per set of fields they
 * read, and what is kept grows with the tokens, not with the array.
 */
export const memberLookup = (value, tokens, format) => {
    if (!Array.isArray(value))
        return (token) => (isRecord(value) ? own(value, token) : undefined);
    const selected = selectedMembers(value, tokens, format);
    return (token) => INDEX.test(token) ? value[Number(token)] : selected.get(token);
};
/** The value a pointer names, or undefined when it names none or a selector on its way is unresolved. */
export const resolvePointer = (view, pointer, format) => {
    const located = locatePointer(view, pointer, format);
    return located.kind === "value" ? located.value : undefined;
};
