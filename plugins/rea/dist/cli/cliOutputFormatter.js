import { hasUnpairedSurrogate } from "../kernel/hasUnpairedSurrogate.js";
/*
 * The TOON, JSON, YAML and JSON Lines encodings and the Markdown layout are
 * adapted from Incur's Formatter.
 * Copyright (c) 2025-present weth, LLC
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to
 * deal in the Software without restriction, including without limitation the
 * rights to use, copy, modify, merge, publish, distribute, sublicense, and/or
 * sell copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in
 * all copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
 * FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS
 * IN THE SOFTWARE.
 */
import { createRequire } from "node:module";
import { edgeSpan } from "../kernel/trimEdges.js";
import { encode as encodeToon } from "@toon-format/toon";
import { invalidAnalysisInputValue } from "../domain/inputIssueProjection.js";
import { projectAnalysisError } from "../domain/analysisErrorProjection.js";
import { err, ok } from "../domain/result.js";
import { isRecord } from "../kernel/isRecord.js";
export const containsUnpairedSurrogate = (value) => {
    return containsText(value, hasUnpairedSurrogate);
};
export const containsUnrepresentableMarkdown = (value) => containsText(value, (text) => text.includes("\u0000") || hasUnpairedSurrogate(text));
const containsText = (value, predicate) => {
    const pending = [[value][Symbol.iterator]()];
    const seen = new WeakSet();
    while (pending.length > 0) {
        const next = pending.at(-1).next();
        if (next.done === true) {
            pending.pop();
            continue;
        }
        const current = next.value;
        if (typeof current === "string") {
            if (predicate(current))
                return true;
            continue;
        }
        if (typeof current !== "object" || current === null || seen.has(current))
            continue;
        seen.add(current);
        pending.push(outputValues(current));
    }
    return false;
};
function* outputValues(value) {
    if (Array.isArray(value)) {
        yield* value;
        return;
    }
    for (const key of Object.keys(value)) {
        yield key;
        yield value[key];
    }
}
export const formatCliOutput = (value, format, delimited) => {
    if (format === "csv" || format === "tsv") {
        const prepared = prepareDelimitedOutput(value, format, delimited ?? {
            fields: [],
            metadata: {},
        });
        return prepared.ok
            ? [...formatDelimitedOutputParts(prepared.value)].join("")
            : formatDocument(projectAnalysisError(prepared.error), "json");
    }
    return format === "md"
        ? formatMarkdown(value)
        : formatDocument(value, format);
};
const stringifyJson = (value, indent) => JSON.stringify(value, (_key, child) => typeof child === "bigint" ? child.toString() : child, indent);
let yaml;
const loadYaml = () => (yaml ??= createRequire(import.meta.url)("yaml"));
const formatDocument = (value, format) => {
    if (value === undefined)
        return "";
    switch (format) {
        case "json":
            return stringifyJson(value, 2);
        case "yaml":
            return loadYaml().stringify(value);
        case "jsonl":
            return Array.isArray(value)
                ? value.map((item) => stringifyJson(item)).join("\n")
                : stringifyJson(value);
        case "toon":
            return isScalar(value) ? String(value) : encodeToon(value);
    }
};
const DELIMITED_SURROGATE_MESSAGE = "CSV/TSV cannot preserve unpaired UTF-16 surrogates in UTF-8 output; use JSON.";
const DELIMITED_FORMULA_MESSAGE = "CSV/TSV output refuses spreadsheet formula-leading text; JSON retains the exact value.";
export const prepareDelimitedOutput = (rows, format, { fields, metadata }) => {
    const operation = typeof metadata.command === "string" ? metadata.command : undefined;
    const invalid = (path, message) => err(delimitedOutputInputError(path, message, operation));
    if (!isPlainObjectArray(rows))
        return invalid(["--filter-output"], Array.isArray(rows)
            ? "CSV/TSV output requires every selected row to be a plain object."
            : "The selected output path does not contain a row array.");
    if (fields.length === 0)
        return invalid(["--columns"], "CSV/TSV output requires at least one explicitly selected field.");
    const encodedHeaders = [];
    for (const field of fields) {
        if (hasUnpairedSurrogate(field))
            return invalid(["--columns"], DELIMITED_SURROGATE_MESSAGE);
        if (isSpreadsheetFormula(field))
            return invalid(["--columns", field], DELIMITED_FORMULA_MESSAGE);
        encodedHeaders.push(encodeDelimitedScalar(field, format));
    }
    const preparedRows = [];
    for (const record of rows) {
        const preparedRow = [];
        for (const field of fields) {
            const value = Object.hasOwn(record, field) ? record[field] : undefined;
            if (value !== null &&
                value !== undefined &&
                typeof value !== "string" &&
                typeof value !== "boolean" &&
                !(typeof value === "number" && Number.isFinite(value)))
                return invalid(["--columns", field], "CSV/TSV cells must be scalar values; nested objects and arrays are not flattened.");
            if (typeof value === "string" && isSpreadsheetFormula(value))
                return invalid(["--columns", field], DELIMITED_FORMULA_MESSAGE);
            if (typeof value === "string" && hasUnpairedSurrogate(value))
                return invalid(["--columns", field], DELIMITED_SURROGATE_MESSAGE);
            preparedRow.push(value);
        }
        preparedRows.push(preparedRow);
    }
    return ok({
        encodedHeaders,
        rows: preparedRows,
        metadata,
        delimiter: format === "csv" ? "," : "\t",
        lineEnding: format === "csv" ? "\r\n" : "\n",
        format,
    });
};
export const delimitedOutputInputError = (path, message, operation = "render-cli-delimited-output") => invalidAnalysisInputValue(operation, path, message);
export function* formatDelimitedOutputParts({ encodedHeaders, rows, metadata, delimiter, lineEnding, format, }) {
    yield `# rea-delimited-v1 ${JSON.stringify(metadata)}${lineEnding}`;
    yield `${encodedHeaders.join(delimiter)}${lineEnding}`;
    for (const row of rows)
        yield `${row
            .map((value) => encodeDelimitedScalar(value, format))
            .join(delimiter)}${lineEnding}`;
}
const encodeDelimitedScalar = (value, format) => {
    if (value === null || value === undefined)
        return "";
    const text = String(value);
    const needsQuotes = format === "csv" ? /[",\r\n]/u.test(text) : /["\t\r\n]/u.test(text);
    return needsQuotes ? `"${text.replace(/"/gu, '""')}"` : text;
};
const isSpreadsheetFormula = (value) => /^[\u0000-\u0020]*[=+\-@]/u.test(value) || /^[\t\r]/u.test(value);
const isPlainObjectArray = (value) => Array.isArray(value) &&
    value.every((row) => isRecord(row) &&
        (Object.getPrototypeOf(row) === Object.prototype ||
            Object.getPrototypeOf(row) === null));
const isScalar = (value) => value === null || value === undefined || typeof value !== "object";
const isFlatObject = (value) => Object.values(value).every(isScalar);
const isObjectArray = (value) => Array.isArray(value) &&
    value.length > 0 &&
    value.every((item) => isRecord(item)) &&
    value.some((item) => Object.keys(item).length > 0);
const isWordCharacter = (character) => character !== undefined && /[\p{L}\p{N}]/u.test(character);
const escapeInlineSyntax = (match, offset, text) => match.startsWith("_") &&
    isWordCharacter(text[offset - 1]) &&
    isWordCharacter(text[offset + match.length])
    ? match
    : match.replace(/./g, "\\$&");
const markdownTableEntities = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    ":": "&#58;",
};
const escapeTableCell = (value) => value
    .replace(/\u0000|[\ud800-\udfff]/gu, (character) => `\\u${character.charCodeAt(0).toString(16).padStart(4, "0")}`)
    .replace(/[\\|`*[\]~{}#]|_+/g, escapeInlineSyntax)
    // Encode renderer-extension introducers at the same boundary as HTML
    // characters. Generated entities must not themselves be re-escaped.
    .replace(/[&<>:]|;(?=-?[)(])/g, (character) => markdownTableEntities[character] ?? "&#59;")
    .replace(/([xXB8]-)\)/g, "$1&#41;")
    .replace(/\r\n|\r|\n/g, "<br>");
const encodeMarkdownWhitespace = (whitespace) => whitespace.replace(/\s/g, (character) => `&#${character.charCodeAt(0)};`);
const isAsciiInlineSpace = (character) => character === " " || character === "\t";
const encodeMarkdownEdges = (value, predicate) => {
    const { start, end } = edgeSpan(value, predicate);
    return start === 0 && end === value.length
        ? value
        : encodeMarkdownWhitespace(value.slice(0, start)) +
            value.slice(start, end) +
            encodeMarkdownWhitespace(value.slice(end));
};
const escapeMarkdownText = (value) => encodeMarkdownEdges(escapeTableCell(value)
    .replace(/^(\s*)([-+=])/, "$1\\$2")
    .replace(/^(\s*\d{1,9})([.)])(?=\s|$)/, "$1\\$2"), isAsciiInlineSpace);
const markdownHeading = (path) => `## ${escapeMarkdownText(path.join("."))}\n\n`;
const markdownEdgeWhitespace = /[\t \p{Z}\ufeff]/u;
const encodeMarkdownTableCell = (value) => encodeMarkdownEdges(escapeTableCell(value), (character) => markdownEdgeWhitespace.test(character));
const MAX_TABLE_EXPANSION = 4;
const renderTable = (headers, rows) => {
    if (headers.length === 0)
        return "";
    const escapedHeaders = headers.map(encodeMarkdownTableCell);
    const widths = escapedHeaders.map((header) => header.length);
    const lengths = widths.slice();
    for (const row of rows) {
        for (let index = 0; index < escapedHeaders.length; index += 1) {
            const cell = encodeMarkdownTableCell(row[index] ?? "");
            row[index] = cell;
            lengths[index] += cell.length;
            if (cell.length > widths[index])
                widths[index] = cell.length;
        }
    }
    for (const [index, width] of widths.entries())
        if (width * (rows.length + 1) > MAX_TABLE_EXPANSION * lengths[index])
            widths[index] = 1;
    const pad = (value, index) => value.padEnd(widths[index]);
    const renderRow = (row) => `| ${row.map(pad).join(" | ")} |`;
    const separator = `|${widths.map((width) => "-".repeat(width + 2)).join("|")}|`;
    const lines = [renderRow(escapedHeaders), separator];
    for (const row of rows)
        lines.push(renderRow(row));
    return lines.join("\n");
};
const markdownCell = (value) => value !== null && typeof value === "object"
    ? JSON.stringify(value)
    : value === undefined
        ? ""
        : String(value);
const formatKeyValueTable = (value) => renderTable(["Key", "Value"], Object.entries(value).map(([key, child]) => [key, markdownCell(child)]));
const formatObjectTable = (items) => {
    const keys = new Set();
    let fields = 0;
    for (const item of items) {
        const names = Object.keys(item);
        fields += names.length;
        for (const name of names)
            keys.add(name);
    }
    if (keys.size * items.length > MAX_TABLE_EXPANSION * fields)
        return renderTable(["Record"], items.map((item) => [stringifyJson(item)]));
    const headers = [...keys];
    if (headers.length === 0)
        return markdownCell(items);
    return renderTable(headers, items.map((item) => headers.map((key) => markdownCell(Object.hasOwn(item, key) ? item[key] : undefined))));
};
const formatMarkdown = (value, path = []) => {
    const section = (text) => path.length === 0 ? text : `${markdownHeading(path)}${text}`;
    if (value === undefined && path.length === 0)
        return "";
    if (isScalar(value))
        return section(escapeMarkdownText(String(value)));
    if (Array.isArray(value)) {
        if (isObjectArray(value))
            return section(formatObjectTable(value));
        const cell = markdownCell(value);
        return path.length === 0
            ? formatMarkdown(cell)
            : section(escapeMarkdownText(cell));
    }
    const object = value;
    if (isFlatObject(object))
        return section(formatKeyValueTable(object));
    return Object.entries(object)
        .map(([key, child]) => formatMarkdown(child, [...path, key]))
        .join("\n\n");
};
