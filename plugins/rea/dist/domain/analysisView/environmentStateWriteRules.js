import { ownMember, decodedSegment, isParam, normalizedPath, pathSegmentMatches, same, segmentsOf, } from "./environmentStateRules.js";
import { sortedStrings, } from "../environment/environmentStateWriteValues.js";
import { showsFixedWidth, trimmedLike, } from "../environment/environmentStateWriteClockFormats.js";
export const usesWriteClock = (plan) => plan.rules.some((rule) => rule.rule === "clock" ||
    rule.rule === "held-clock" ||
    rule.rule === "nested-clock" ||
    rule.rule === "made-object");
export const siblingTrimmedClocks = (rules, values, ...later) => {
    const trimmed = new Map();
    for (const rule of rules) {
        if (rule.rule !== "clock" ||
            rule.format.kind !== "iso" ||
            rule.format.trimmed !== true)
            continue;
        const format = rule.format;
        const group = `${format.separator}${format.zone}`;
        const widest = trimmed.get(group);
        if (widest === undefined || format.fraction > widest.fraction)
            trimmed.set(group, format);
    }
    if (trimmed.size === 0)
        return [...rules];
    return rules.map((rule) => {
        if (rule.rule !== "clock" || rule.format.kind !== "iso")
            return rule;
        const peer = trimmed.get(`${rule.format.separator}${rule.format.zone}`);
        if (peer === undefined)
            return rule;
        const format = later.some((fields) => showsFixedWidth(rule.format, ownMember(fields, rule.field)))
            ? rule.format
            : trimmedLike(rule.format, peer, ownMember(values, rule.field));
        return format === rule.format ? rule : { ...rule, format };
    });
};
export const alikeRules = (held, later, kept = new Set()) => {
    if (held.rule !== "echo" || later.rule !== "echo")
        return same(held, later) ? held : undefined;
    if ((held.sorted === true) === (later.sorted === true))
        return held;
    if (kept.has(held.field))
        return undefined;
    return held.sorted === true ? held : later;
};
export const keptOrders = (body, stored) => Object.keys(body).filter((member) => sortedStrings(body[member]) !== undefined &&
    same(ownMember(stored, member), body[member]));
const isEmptyContainerSpelling = (value) => value === null ||
    (Array.isArray(value)
        ? value.length === 0
        : typeof value === "object" && Object.keys(value).length === 0);
export const emptySpellings = (left, right) => isEmptyContainerSpelling(left) && isEmptyContainerSpelling(right);
export const isBlankValue = (value) => value === "" || value === false || isEmptyContainerSpelling(value);
export const classifyWrite = (tool, types, documents) => {
    const segments = segmentsOf(tool.path_template);
    const path = normalizedPath(tool.path_template);
    const parent = `/${segments.slice(0, -1).join("/")}`;
    const item = segments.length > 0 && isParam(segments.at(-1));
    if (tool.method === "POST" && types.has(path))
        return { effect: "create", target: path };
    if (item && types.has(parent)) {
        if (tool.method === "DELETE")
            return { effect: "delete", target: parent };
        if (["PUT", "PATCH", "POST"].includes(tool.method))
            return { effect: "update", target: parent };
    }
    const document = documents.get(path);
    if (document !== undefined && ["PUT", "PATCH", "POST"].includes(tool.method))
        return { effect: "document", target: document };
    return { effect: "none", target: null };
};
export const unservedPlan = (tool, effect, target, reason) => ({
    tool,
    effect,
    target,
    served: false,
    reason,
    exemplar_ordinal: null,
    observation: null,
    response: null,
    body: null,
    rules: [],
    collection: null,
    insert: null,
    merge: null,
    checked_record_ordinals: [],
    contradicted_by: null,
});
export const pathParameterKeys = (segments) => {
    const parameters = segments.flatMap((segment, index) => isParam(segment) ? [[index, segment.slice(1, -1)]] : []);
    const repeated = new Set(parameters.map(([, name]) => name)).size !== parameters.length;
    return new Map(parameters.map(([index, name]) => [
        index,
        repeated ? JSON.stringify([index, name]) : name,
    ]));
};
export const pathValuesOf = (template, path) => {
    const pattern = segmentsOf(template);
    const concrete = segmentsOf(path);
    if (pattern.length !== concrete.length)
        return undefined;
    const values = new Map();
    const keys = pathParameterKeys(pattern);
    for (const [index, segment] of pattern.entries()) {
        const value = concrete[index];
        const key = keys.get(index);
        if (key !== undefined)
            values.set(key, decodedSegment(value));
        else if (segment !== value)
            return undefined;
    }
    return values;
};
export const prefixRelated = (left, right) => {
    const a = segmentsOf(left);
    const b = segmentsOf(right);
    const shared = Math.min(a.length, b.length);
    for (let index = 0; index < shared; index += 1)
        if (!isParam(a[index]) &&
            !isParam(b[index]) &&
            !pathSegmentMatches(a[index], b[index]))
            return false;
    return true;
};
