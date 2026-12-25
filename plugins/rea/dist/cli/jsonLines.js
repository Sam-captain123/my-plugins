import { err, ok } from "../domain/result.js";
import { AnalysisInputError } from "../domain/analysisErrorCore.js";
import { jsonValueType } from "../domain/jsonShape.js";
import { isRecord } from "../kernel/isRecord.js";
import { jsonLineParts } from "./jsonOutput.js";
export const JSON_LINES_PROTOCOL = "jsonl/v1";
const COLLECTION_KEYS = ["rows", "items", "records", "occurrences"];
const RECORD_BOUNDARIES = "JSON Lines needs a top-level array, or exactly one rows, items, records, or occurrences array directly in the result, under page, or under normalized_result.";
const RECORD_BOUNDARY_PATHS = [
    [],
    ["page"],
    ["normalized_result"],
    ["normalized_result", "page"],
];
const JSON_LINES_SELECTION_REMEDIATION = "Use --format json for the complete document, or select one record collection with --filter-output.";
const atPath = (value, path) => {
    for (const key of path) {
        if (!isRecord(value) || !Object.hasOwn(value, key))
            return undefined;
        value = value[key];
    }
    return value;
};
const examineBoundaries = (value, fullOutput) => {
    const prefix = fullOutput ? ["data"] : [];
    const data = atPath(value, prefix);
    const found = [];
    const rejected = [];
    for (const boundary of RECORD_BOUNDARY_PATHS) {
        const object = atPath(data, boundary);
        const path = [...prefix, ...boundary];
        if (Array.isArray(object) && boundary.at(-1) !== "page")
            found.push({ records: object, path });
        if (!isRecord(object))
            continue;
        for (const key of COLLECTION_KEYS) {
            if (!Object.hasOwn(object, key))
                continue;
            const records = object[key];
            if (Array.isArray(records))
                found.push({ records, path: [...path, key] });
            else
                rejected.push(observe([...path, key], records));
        }
    }
    return { found, rejected };
};
const shapeOf = (value) => {
    const type = jsonValueType(value);
    if (type !== "object" || typeof value === "object")
        return type;
    return typeof value === "bigint" ? "number" : "absent";
};
const observe = (path, value) => ({ path, shape: shapeOf(value) });
const describe = ({ path, shape }) => `${path.length === 0 ? "the result" : path.join(".")} is ${shape === "absent" || shape === "null"
    ? shape
    : shape === "array" || shape === "object"
        ? `an ${shape}`
        : `a ${shape}`}`;
const selectionPaths = (paths) => {
    const selected = new Map();
    for (const path of paths ?? []) {
        const keys = [];
        for (const segment of path) {
            if (!("key" in segment))
                break;
            keys.push(segment.key);
        }
        selected.set(JSON.stringify(keys), keys);
    }
    return [...selected.values()];
};
const withoutRecords = (source, selected, path, filtered) => {
    if (path.length === 0 || !isRecord(source))
        return undefined;
    const context = { ...source };
    const selectedObject = isRecord(selected) ? selected : undefined;
    if (filtered &&
        Object.hasOwn(source, "evidence_id") &&
        typeof source.evidence_id === "string" &&
        Object.hasOwn(source, "normalized_result")) {
        if (selectedObject && Object.hasOwn(selectedObject, "raw_result"))
            context.raw_result = selectedObject.raw_result;
        else
            delete context.raw_result;
    }
    const [key, ...rest] = path;
    if (key === undefined)
        return context;
    if (rest.length === 0)
        delete context[key];
    else
        context[key] = withoutRecords(source[key], selectedObject?.[key], rest, filtered);
    return context;
};
const selectCollection = (selected, source, options, { found, rejected }) => {
    const prefix = options.fullOutput === true ? ["data"] : [];
    const filtered = options.filter !== undefined;
    const selections = selectionPaths(options.filterPaths).filter((path) => path.length > 0);
    const subject = filtered && selections.length > 0
        ? `The --filter-output selection ${selections.map((path) => path.join(".")).join(", ")}`
        : "The command result";
    const refuse = (statement, observed, rule) => {
        const observation = `${subject} ${statement}: ${observed.map(describe).join("; ")}.`;
        return err(new AnalysisInputError(options.command, {
            userMessage: `${observation} ${rule}`,
            remediationAction: JSON_LINES_SELECTION_REMEDIATION,
        }, [
            {
                path: [filtered ? "filter-output" : "format"],
                reason: "invalid_value",
                message: observation,
                observed: observed.map(({ path, shape }) => ({
                    path: [...path],
                    shape,
                })),
            },
        ]));
    };
    if (found.length > 1)
        return refuse("is not one JSON Lines record collection", found.map(({ path }) => observe(path, [])), "Select one with --filter-output.");
    const [collection] = found;
    if (collection === undefined) {
        const [selection] = selections;
        const observed = rejected.length > 0
            ? rejected
            : [
                selections.length === 1 && selection !== undefined
                    ? observe([...prefix, ...selection], atPath(atPath(source, prefix), selection))
                    : observe(prefix, atPath(selected, prefix)),
            ];
        return refuse("is not a JSON Lines record collection", observed, RECORD_BOUNDARIES);
    }
    for (const [index, record] of collection.records.entries()) {
        if (isRecord(record) && Object.hasOwn(record, "$rea"))
            return refuse("uses the field JSON Lines reserves for control records", [observe([...collection.path, index, "$rea"], record.$rea)], "Nested $rea values are ordinary data.");
    }
    return ok(collection);
};
export const prepareJsonLines = (selected, options) => {
    const fullOutput = options.fullOutput === true;
    const examination = examineBoundaries(selected, fullOutput);
    const source = Object.hasOwn(options, "source") ? options.source : selected;
    const chosen = selectCollection(selected, source, options, examination);
    if (!chosen.ok)
        return chosen;
    const collection = chosen.value;
    const originalRecords = atPath(source, collection.path);
    const sourceMatches = Array.isArray(originalRecords);
    let context = withoutRecords(sourceMatches ? source : selected, selected, collection.path, options.filter !== undefined);
    if (options.filter !== undefined && sourceMatches) {
        for (const peer of examineBoundaries(source, fullOutput).found) {
            if (peer.path.join(".") !== collection.path.join("."))
                context = withoutRecords(context, selected, peer.path, true);
        }
    }
    return ok({
        ...collection,
        context,
        sourceRecords: sourceMatches ? originalRecords.length : null,
        filter: options.filter,
    });
};
export const jsonLinesErrorRecord = (result) => ({
    $rea: JSON_LINES_PROTOCOL,
    type: "error",
    ok: false,
    result,
});
export function* jsonLinesParts(plan) {
    for (const record of jsonLinesRecords(plan)) {
        yield* jsonLineParts(record);
    }
}
export function* jsonLinesRecords(plan) {
    yield* plan.records;
    if (plan.context !== undefined || plan.path.length > 0) {
        const metadata = {
            $rea: JSON_LINES_PROTOCOL,
            type: "metadata",
            records: {
                path: plan.path,
                emitted: plan.records.length,
                source: plan.sourceRecords,
                ...(plan.filter === undefined ? {} : { filter: plan.filter }),
            },
            context: plan.context ?? null,
        };
        yield metadata;
    }
}
