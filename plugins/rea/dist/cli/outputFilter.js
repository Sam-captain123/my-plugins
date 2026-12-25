import { appendAll } from "../domain/appendAll.js";
import { err, ok } from "../domain/result.js";
const splitPaths = (expression) => {
    const paths = [];
    let current = "";
    let inSlice = false;
    let unexpectedClose = false;
    for (const character of expression) {
        if (character === "[")
            inSlice = true;
        else if (character === "]") {
            unexpectedClose ||= !inSlice;
            inSlice = false;
        }
        if (character === "," && !inSlice) {
            paths.push(current);
            current = "";
        }
        else
            current += character;
    }
    if (current !== "")
        paths.push(current);
    return { paths, unexpectedClose };
};
const keySegments = (text) => text
    .split(".")
    .filter((key) => key !== "")
    .map((key) => ({ key }));
const parsePath = (text) => {
    const segments = [];
    let remaining = text;
    while (remaining.length > 0) {
        const open = remaining.indexOf("[");
        if (open === -1) {
            appendAll(segments, keySegments(remaining));
            break;
        }
        const close = remaining.indexOf("]", open);
        if (close === -1)
            return err({ kind: "unclosed_slice" });
        appendAll(segments, keySegments(remaining.slice(0, open)));
        const bounds = remaining.slice(open + 1, close).split(",");
        if (bounds.length > 2)
            return err({ kind: "extra_slice_bounds" });
        const [rawStart = "", rawEnd] = bounds;
        const decimalBound = (value) => /^-?(?:[0-9]+(?:\.[0-9]*)?|\.[0-9]+)$/u.test(value.trim())
            ? Number(value.trim())
            : undefined;
        const start = rawStart.trim() === "" ? 0 : decimalBound(rawStart);
        const end = rawEnd === undefined || rawEnd.trim() === ""
            ? Infinity
            : decimalBound(rawEnd);
        const legacyStart = rawStart.startsWith("[") && !Number.isNaN(Number(rawStart.slice(1)));
        const invalidStart = start === undefined && !legacyStart;
        const invalidEnd = rawEnd !== undefined && rawEnd.trim() !== "" && end === undefined;
        if (invalidStart || invalidEnd)
            return err({ kind: "invalid_slice_bound" });
        const isIndex = bounds.length === 1 && rawStart.trim() !== "";
        if (isIndex && !legacyStart && !Number.isInteger(start))
            return err({ kind: "invalid_array_index" });
        segments.push(isIndex
            ? { index: start ?? Number.NaN }
            : {
                start: start ?? Number.NaN,
                end: rawEnd === undefined || rawEnd.trim() === ""
                    ? Infinity
                    : (end ?? Number.NaN),
            });
        remaining = remaining.slice(close + 1);
        if (remaining.startsWith("."))
            remaining = remaining.slice(1);
    }
    return ok(segments);
};
export const parseOutputFilter = (expression) => {
    const { paths: texts, unexpectedClose } = splitPaths(expression);
    const paths = [];
    for (const text of texts) {
        const path = parsePath(text);
        if (!path.ok)
            return path;
        paths.push(path.value);
    }
    return unexpectedClose ? err({ kind: "unexpected_slice_close" }) : ok(paths);
};
