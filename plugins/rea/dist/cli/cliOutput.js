import { declaredSensitiveValues, parseCliGlobalArguments, VALUED_OUTPUT_FLAGS, } from "../cliBuiltinArguments.js";
import { PRODUCT_IDENTITY } from "../identity.js";
import { redactExplicitText } from "../domain/explicitSensitiveValues.js";
import { formatCliOutput } from "./cliOutputFormatter.js";
import { parseOutputFilter, } from "./outputFilter.js";
import { jsonOutputParts } from "./jsonOutput.js";
import { jsonLinesErrorRecord } from "./jsonLines.js";
import { versionReport, } from "../domain/versionReport.js";
const UNSUPPORTED_OUTPUT_COMBINATION_MESSAGE = "Token windows cannot preserve structured output. Remove --token-limit/--token-offset and use --filter-output or command pagination.";
export const CLI_DOCUMENT_OUTPUT_FORMATS = [
    "toon",
    "json",
    "yaml",
    "md",
    "jsonl",
];
export const CLI_OUTPUT_FORMATS = [
    ...CLI_DOCUMENT_OUTPUT_FORMATS,
    "csv",
    "tsv",
];
const CLI_OUTPUT_FORMAT_SET = new Set(CLI_OUTPUT_FORMATS);
const isCliOutputFormat = (value) => CLI_OUTPUT_FORMAT_SET.has(value);
export const renderCliDocument = (value, format, stdoutIsTerminal) => format === "json" || format === "jsonl"
    ? [...jsonOutputParts(value, format, stdoutIsTerminal)].join("")
    : `${formatCliOutput(value, format)}\n`;
export const parseCliOutputArguments = (arguments_) => readCliOutputArguments(parseCliGlobalArguments(arguments_));
export const structuredOutputRequested = (controls) => controls.formatExplicit ||
    controls.fullOutput ||
    controls.tokenCount ||
    controls.filterOutput !== undefined;
export const readCliOutputArguments = (global) => {
    const tokens = global.arguments;
    const values = new Set(global.outputValues.map(({ index }) => index));
    const timing = new Set(global.timingIndices);
    const rootVersion = global.flags.has("--version");
    let format = "toon";
    let versionEligible = true;
    let formatExplicit = false;
    let filterOutput;
    let columns;
    let fullOutput = false;
    let missingValue;
    let invalidValue;
    let tokenCount = false;
    let tokenLimit;
    let tokenOffset;
    for (let index = 0; index < tokens.length; index += 1) {
        const argument = tokens[index];
        if (values.has(index) || timing.has(index))
            continue;
        if (argument !== "--version" &&
            argument !== "--json" &&
            argument !== "--format")
            versionEligible = false;
        if (argument === "--json") {
            format = "json";
            formatExplicit = true;
            continue;
        }
        if (argument === "--full-output")
            fullOutput = true;
        if (argument === "--token-count")
            tokenCount = true;
        if (!VALUED_OUTPUT_FLAGS.has(argument))
            continue;
        const value = values.has(index + 1) ? tokens[index + 1] : undefined;
        if (value === undefined || value === "") {
            missingValue ??= argument;
            continue;
        }
        if (argument === "--format") {
            if (isCliOutputFormat(value)) {
                format = value;
                formatExplicit = true;
            }
            else
                invalidValue ??= `Invalid format: "${value}". Expected one of: ${[...CLI_OUTPUT_FORMAT_SET].join(", ")}`;
        }
        else if (argument === "--filter-output") {
            filterOutput = value;
        }
        else if (argument === "--columns") {
            const names = value.split(",").map((column) => column.trim());
            if (names.includes("") || new Set(names).size !== names.length)
                invalidValue ??= `Invalid value for --columns: "${value}". Expected unique, nonempty comma-separated column names.`;
            else
                columns = names;
        }
        else if (argument === "--token-limit" || argument === "--token-offset") {
            const count = /^[0-9]+$/u.test(value) ? Number(value) : Number.NaN;
            if (!Number.isSafeInteger(count))
                invalidValue ??= `Invalid value for ${argument}: "${value}". Expected a nonnegative safe integer.`;
            else if (argument === "--token-limit")
                tokenLimit = count;
            else
                tokenOffset = count;
        }
    }
    const parseError = invalidValue !== undefined;
    const controls = {
        filterOutput,
        filterPaths: filterOutput === undefined ? undefined : parseOutputFilter(filterOutput),
        columns,
        format,
        formatExplicit,
        fullOutput,
        missingValue,
        invalidValue: invalidValue === undefined
            ? undefined
            : redactExplicitText(invalidValue, declaredSensitiveValues(global.command)),
        tokenCount,
        tokenWindow: !parseError && (tokenLimit !== undefined || tokenOffset !== undefined),
        tokenLimit: parseError ? undefined : tokenLimit,
        tokenOffset: parseError ? undefined : tokenOffset,
    };
    return {
        ...controls,
        validation: validateCliOutputControls(controls, rootVersion, global),
        versionReportFormat: rootVersion &&
            versionEligible &&
            !parseError &&
            missingValue === undefined &&
            format !== "csv" &&
            format !== "tsv"
            ? formatExplicit
                ? format
                : "bare"
            : undefined,
    };
};
export const missingCliOutputValueMessage = (flag) => `${flag} requires a value, as in ${flag} <value> or ${flag}=<value>.`;
const discoveryRowFormatFlag = (global) => {
    const { command, flags } = global;
    const help = flags.has("--help") || flags.has("-h");
    if ((flags.has("--update") && !help) || flags.has("--mcp"))
        return undefined;
    if (flags.has("--llms-full"))
        return "--llms-full";
    if (flags.has("--llms"))
        return "--llms";
    if (flags.has("--version") && !help)
        return undefined;
    if (command.length === 0 || help)
        return undefined;
    if (flags.has("--schema"))
        return "--schema";
    return undefined;
};
const validateCliOutputControls = ({ filterOutput, filterPaths, columns, format, missingValue, invalidValue, tokenWindow, tokenCount, }, rootVersion, global) => {
    const reject = (code, message) => ({
        ok: false,
        format: format === "yaml" || format === "jsonl" ? format : "json",
        code,
        message,
    });
    if (invalidValue !== undefined)
        return reject("INVALID_OUTPUT_VALUE", invalidValue);
    if (filterPaths?.ok === false)
        return reject("INVALID_OUTPUT_FILTER", {
            unclosed_slice: "The --filter-output expression has a slice without a closing ]. Close the slice or remove --filter-output.",
            unexpected_slice_close: "The --filter-output expression has a closing ] without a matching [. Remove the extra ] or remove --filter-output.",
            extra_slice_bounds: "The --filter-output expression has a slice with more than two bounds. Use [start,end].",
            invalid_slice_bound: "The --filter-output expression has a nonnumeric slice bound. Use a number or leave the bound empty.",
            invalid_array_index: "The --filter-output expression has an invalid array index. Use a finite integer in [index].",
        }[filterPaths.error.kind]);
    const delimited = format === "csv" || format === "tsv";
    if (missingValue !== undefined && (delimited || missingValue === "--columns"))
        return reject("MISSING_OUTPUT_VALUE", missingCliOutputValueMessage(missingValue));
    const discoveryFlag = delimited ? discoveryRowFormatFlag(global) : undefined;
    if (delimited && discoveryFlag !== undefined)
        return reject("UNSUPPORTED_OUTPUT_COMBINATION", `${discoveryFlag} returns a complete document and does not support --format ${format}. Use --format json, yaml, md, toon, or jsonl; CSV/TSV output is available only for selected row collections.`);
    if (delimited && rootVersion)
        return reject("UNSUPPORTED_OUTPUT_COMBINATION", "CSV/TSV output is available only for selected row collections, not --version.");
    if (delimited && (filterOutput === undefined || columns === undefined))
        return reject("UNSUPPORTED_OUTPUT_COMBINATION", "CSV/TSV output requires --filter-output <row-array-path> and --columns <column,...>; nested Evidence is not flattened.");
    if (!delimited && columns !== undefined)
        return reject("UNSUPPORTED_OUTPUT_COMBINATION", "--columns is available only with --format csv or --format tsv.");
    if (delimited && (tokenWindow || tokenCount))
        return reject("UNSUPPORTED_OUTPUT_COMBINATION", "Token counting and token windows cannot preserve CSV/TSV records or metadata. Remove --token-count/--token-limit/--token-offset.");
    if (tokenWindow &&
        (format === "json" || format === "jsonl" || format === "yaml"))
        return reject("UNSUPPORTED_OUTPUT_COMBINATION", UNSUPPORTED_OUTPUT_COMBINATION_MESSAGE);
    if (missingValue !== undefined)
        return reject("MISSING_OUTPUT_VALUE", missingCliOutputValueMessage(missingValue));
    return { ok: true };
};
export const renderEmptyFilteredCliOutput = ({ filterOutput, format, validation, }) => {
    if (!validation.ok)
        return undefined;
    if (filterOutput &&
        (format === "json" || format === "jsonl" || format === "yaml"))
        return "{}\n";
    return undefined;
};
export const renderCliOutputArgumentError = (error) => {
    const value = {
        ok: false,
        error: { code: error.code, message: error.message },
    };
    if (error.format === "yaml")
        return `ok: false\nerror:\n  code: ${error.code}\n  message: ${JSON.stringify(error.message)}\n`;
    return `${JSON.stringify(error.format === "jsonl" ? jsonLinesErrorRecord(value) : value)}\n`;
};
export const renderVersionReport = ({ versionReportFormat: format }, host, stdoutIsTerminal) => {
    if (format === undefined)
        return undefined;
    if (format === "bare")
        return `${PRODUCT_IDENTITY.packageVersion}\n`;
    return renderCliDocument(versionReport(host), format, stdoutIsTerminal);
};
