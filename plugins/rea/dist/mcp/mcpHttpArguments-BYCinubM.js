import { t as __esmMin } from "./rolldown-runtime-2uK-DVrA.js";
import { z } from "zod";
import { createRequire } from "node:module";
import { encode } from "@toon-format/toon";
import { constants } from "node:buffer";
import { a as supportsJavaScriptRuntime, i as reportedRuntimeVersion, n as init_runtimeVersion, r as javaScriptRuntime, t as SUPPORTED_NODE_VERSION_RANGE } from "./runtimeVersion-y6tfGHov.js";
import { _ as init_analysisErrorCore, o as AnalysisInputError } from "./analysisErrorCore-b9O9_YS5.js";
import { c as err, l as init_result, u as ok } from "./errorMessage-B_Z4p8KG.js";
import { D as init_isRecord, O as isRecord, _t as hasUnpairedSurrogate, vt as init_hasUnpairedSurrogate } from "./jsonValue-CgKR-vlZ.js";
import { a as init_jsonSerialization, n as bufferedJsonParts, s as jsonParts } from "./jsonSerialization-6957i1gK.js";
import { n as init_appendAll, t as appendAll } from "./appendAll-DVjAniCR.js";
import { a as projectAnalysisError, r as init_analysisErrorProjection } from "./analysisErrorProjection-B_fsiI7B.js";
import { i as invalidAnalysisInputValue, r as init_inputIssueProjection } from "./inputIssueProjection-BHgDQgxf.js";
import { i as jsonValueType, n as init_jsonShape, o as edgeSpan, s as init_trimEdges } from "./jsonShape-j3uZCwKZ.js";
import { a as mcpHttpListenerPortSchema, i as mcpAllowedHostsTextSchema, n as MCP_HTTP_PORT_CONSTRAINT, o as mcpHttpPortSchema, r as init_mcpHttpEndpoint, t as MCP_ALLOWED_HOSTS_FLAG_CONSTRAINT } from "./mcpHttpEndpoint-DR1RJ7fa.js";
import { m as redactExplicitText, r as init_identity, t as PRODUCT_IDENTITY, u as init_explicitSensitiveValues } from "./identity-PuwaOkLN.js";

// dist/cliBuiltinArguments.js
var VALUED_OUTPUT_FLAGS, spacedOutputValue, OUTPUT_SWITCHES, CLI_BUILTIN_FLAGS, cliTimingFlagValue, normalizeCliArguments, parseCliGlobalArguments, readMcpAddArguments, classifyMcpAddDiscovery, isProjectScopedAmpRegistration, productionMcpDoctorArguments, FLAGS, declaredSensitiveValues, CLI_COMPLETION_SHELLS, cliCompletionShell, invalidMcpHttpCommand, MCP_HTTP_VALUED_FLAGS, MCP_HTTP_HELP_FLAGS, readMcpHttpOption, readMcpHttpCommand, classifyCliEntrypoint;
function init_cliBuiltinArguments() {
	return (init_cliBuiltinArguments = __esmMin((() => {
		init_result();
		VALUED_OUTPUT_FLAGS = new Set([
			"--format",
			"--filter-output",
			"--columns",
			"--token-limit",
			"--token-offset"
		]);
		spacedOutputValue = (flag, next) => VALUED_OUTPUT_FLAGS.has(flag) ? next : undefined;
		OUTPUT_SWITCHES = new Set([
			"--json",
			"--full-output",
			"--token-count",
			"--timings",
			"--no-retain"
		]);
		CLI_BUILTIN_FLAGS = new Set([
			"--full-output",
			"--llms",
			"--llms-full",
			"--mcp",
			"--help",
			"-h",
			"--update",
			"--incur-update-check",
			"--schema",
			"--json",
			"--token-count",
			"--timings",
			"--no-retain"
		]);
		cliTimingFlagValue = (token) => token === "--timings" ? true : token === "--no-timings" ? false : token.startsWith("--timings=") ? token.slice("--timings=".length) === "true" : undefined;
		normalizeCliArguments = (arguments_) => {
			const normalized = [];
			const updates = new Set();
			let rootUpdate = true;
			for (let index = 0; index < arguments_.length; index += 1) {
				const argument = arguments_[index];
				const outputValue = spacedOutputValue(argument, arguments_[index + 1]);
				if (outputValue !== undefined) {
					normalized.push(argument, outputValue);
					index += 1;
					continue;
				}
				const separator = argument.indexOf("=");
				const flag = argument.slice(0, separator);
				if (separator >= 0 && VALUED_OUTPUT_FLAGS.has(flag)) normalized.push(flag, argument.slice(separator + 1));
				else {
					if (argument === "--update") updates.add(normalized.length);
					else if (!OUTPUT_SWITCHES.has(argument) && cliTimingFlagValue(argument) === undefined) rootUpdate = false;
					normalized.push(argument);
				}
			}
			return rootUpdate && updates.size > 0 ? ["update", ...normalized.filter((_, index) => !updates.has(index))] : normalized;
		};
		parseCliGlobalArguments = (arguments_) => {
			const normalized = normalizeCliArguments(arguments_);
			const command = [];
			const commandIndices = [];
			const flags = new Set();
			const outputValues = [];
			for (let index = 0; index < normalized.length; index += 1) {
				const argument = normalized[index];
				const next = normalized[index + 1];
				if (CLI_BUILTIN_FLAGS.has(argument) && argument !== "--timings" || argument === "--version" && (next === undefined || next.startsWith("-"))) {
					flags.add(argument);
					continue;
				}
				if (spacedOutputValue(argument, next) !== undefined) {
					outputValues.push({
						flag: argument,
						index: index + 1
					});
					index += 1;
					continue;
				}
				command.push(argument);
				commandIndices.push(index);
			}
			let globalsEnded = false;
			let timings = false;
			const remaining = [];
			const remainingIndices = [];
			const timingIndices = [];
			command.forEach((token, position) => {
				if (token === "--") globalsEnded = true;
				const value = globalsEnded ? undefined : cliTimingFlagValue(token);
				if (value === undefined) {
					remaining.push(token);
					remainingIndices.push(commandIndices[position]);
					return;
				}
				flags.add(token);
				timings = value;
				timingIndices.push(commandIndices[position]);
			});
			return {
				arguments: normalized,
				command: remaining,
				commandIndices: remainingIndices,
				flags,
				outputValues,
				timingIndices,
				timings
			};
		};
		readMcpAddArguments = (command) => {
			const agents = [];
			let commandText;
			let global = true;
			let missing;
			let unexpected;
			for (let index = 0; index < command.length; index += 1) {
				const token = command[index];
				const flag = token.split("=", 1)[0];
				if (flag === "--agent" || flag === "--command" || flag === "-c") {
					const equals = token.indexOf("=");
					const value = equals < 0 ? command[++index] : token.slice(equals + 1);
					if (value === undefined || value === "" || equals < 0 && value.startsWith("-")) missing ??= {
						kind: "missing_value",
						flag,
						field: flag === "--agent" ? "agent" : "command"
					};
					if (flag === "--agent" && value) agents.push(value);
					if (flag === "--command" || flag === "-c") commandText = value;
				} else if (token === "--no-global") global = false;
				else unexpected ??= {
					kind: "unexpected_argument",
					token
				};
			}
			const failure = missing ?? unexpected;
			return {
				agents,
				commandText,
				global,
				validation: failure === undefined ? ok(undefined) : err(failure)
			};
		};
		classifyMcpAddDiscovery = (flags) => {
			if (flags.has("--help") || flags.has("-h") || flags.has("--llms") || flags.has("--llms-full") || flags.has("--mcp") || flags.has("--update") || flags.has("--incur-update-check")) return "bypass";
			if (flags.has("--version")) return "version";
			if (flags.has("--schema")) return "schema";
			return undefined;
		};
		isProjectScopedAmpRegistration = ({ command, flags }) => {
			if (command[0] !== "mcp" || command[1] !== "add") return false;
			if (classifyMcpAddDiscovery(flags) !== undefined) return false;
			const rest = command.slice(2);
			const { agents, global, validation } = readMcpAddArguments(rest);
			return validation.ok && !global && (agents.length === 0 || agents.includes("amp"));
		};
		productionMcpDoctorArguments = (arguments_) => {
			const global = parseCliGlobalArguments(arguments_);
			if (global.command[0] !== "mcp" || global.command[1] !== "doctor" || global.flags.has("--mcp")) return undefined;
			const removed = new Set([
				global.commandIndices[0],
				global.commandIndices[1],
				...global.timingIndices
			]);
			return {
				arguments: global.arguments.filter((_, index) => !removed.has(index)),
				timings: global.timings
			};
		};
		FLAGS = ["--sensitive-value", "--sensitiveValue"];
		declaredSensitiveValues = (command) => {
			const values = new Set();
			for (let index = 0; index < command.length; index += 1) {
				const token = command[index];
				const flag = FLAGS.find((candidate) => token === candidate || token.startsWith(`${candidate}=`));
				if (flag === undefined) continue;
				if (token !== flag) values.add(token.slice(flag.length + 1));
				else if (index + 1 < command.length) {
					values.add(command[index + 1]);
					index += 1;
				}
			}
			values.delete("");
			return [...values];
		};
		CLI_COMPLETION_SHELLS = [
			"bash",
			"zsh",
			"fish",
			"nushell"
		];
		cliCompletionShell = (environment) => CLI_COMPLETION_SHELLS.find((shell) => shell === environment.COMPLETE);
		invalidMcpHttpCommand = (message) => ({
			kind: "invalid",
			message
		});
		MCP_HTTP_VALUED_FLAGS = new Set([
			"--host",
			"--port",
			"--allowed-hosts"
		]);
		MCP_HTTP_HELP_FLAGS = new Set(["--help", "-h"]);
		readMcpHttpOption = (argument, next) => {
			const separator = argument.indexOf("=");
			return separator === -1 ? {
				flag: argument,
				inline: false,
				value: next?.startsWith("-") ? undefined : next
			} : {
				flag: argument.slice(0, separator),
				inline: true,
				value: argument.slice(separator + 1)
			};
		};
		readMcpHttpCommand = (arguments_) => {
			let transportFlag;
			const values = new Map();
			const allowedHosts = [];
			let problem;
			for (let index = 0; index < arguments_.length; index += 1) {
				const argument = arguments_[index];
				if (MCP_HTTP_HELP_FLAGS.has(argument)) {
					problem ??= { kind: "help" };
					continue;
				}
				if (argument === "--http") {
					transportFlag = "--http";
					continue;
				}
				const next = arguments_[index + 1];
				const { flag, inline, value } = readMcpHttpOption(argument, next);
				if (MCP_HTTP_VALUED_FLAGS.has(flag)) {
					transportFlag ??= flag;
					if (value === undefined) {
						problem ??= invalidMcpHttpCommand(`Missing value for ${flag}`);
					} else {
						if (flag === "--allowed-hosts") allowedHosts.push(value);
						else values.set(flag, value);
						if (!inline) index += 1;
					}
					continue;
				}
				problem ??= invalidMcpHttpCommand(`Unknown mcp --http argument: ${argument}`);
				if (!argument.startsWith("-") || argument === "--") break;
				if (!inline && spacedOutputValue(flag, next) !== undefined) index += 1;
			}
			if (transportFlag === undefined) return undefined;
			if (problem !== undefined) return problem;
			if (transportFlag !== "--http") return invalidMcpHttpCommand(`${transportFlag} requires --http`);
			return {
				kind: "listen",
				host: values.get("--host"),
				port: values.get("--port"),
				allowedHosts
			};
		};
		classifyCliEntrypoint = (arguments_, environment) => {
			if (cliCompletionShell(environment) !== undefined) return { kind: "cli" };
			const entry = arguments_[0];
			if (entry === "mcp" || entry === "--mcp") {
				if (arguments_.length === 1) return { kind: "mcp-stdio" };
				const command = readMcpHttpCommand(arguments_.slice(1));
				if (command !== undefined) return {
					kind: "mcp-http",
					command
				};
			}
			const doctor = productionMcpDoctorArguments(arguments_);
			return doctor === undefined ? { kind: "cli" } : {
				kind: "mcp-doctor",
				...doctor
			};
		};
	})))();
}

// dist/cli/cliOutputFormatter.js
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
function* formatDelimitedOutputParts({ encodedHeaders, rows, metadata, delimiter, lineEnding, format }) {
	yield `# rea-delimited-v1 ${JSON.stringify(metadata)}${lineEnding}`;
	yield `${encodedHeaders.join(delimiter)}${lineEnding}`;
	for (const row of rows) yield `${row.map((value) => encodeDelimitedScalar(value, format)).join(delimiter)}${lineEnding}`;
}
var containsUnpairedSurrogate, containsUnrepresentableMarkdown, containsText, formatCliOutput, stringifyJson, yaml, loadYaml, formatDocument, DELIMITED_SURROGATE_MESSAGE, DELIMITED_FORMULA_MESSAGE, prepareDelimitedOutput, delimitedOutputInputError, encodeDelimitedScalar, isSpreadsheetFormula, isPlainObjectArray, isScalar, isFlatObject, isObjectArray, isWordCharacter, escapeInlineSyntax, markdownTableEntities, escapeTableCell, encodeMarkdownWhitespace, isAsciiInlineSpace, encodeMarkdownEdges, escapeMarkdownText, markdownHeading, markdownEdgeWhitespace, encodeMarkdownTableCell, MAX_TABLE_EXPANSION, renderTable, markdownCell, formatKeyValueTable, formatObjectTable, formatMarkdown;
function init_cliOutputFormatter() {
	return (init_cliOutputFormatter = __esmMin((() => {
		init_hasUnpairedSurrogate();
		init_trimEdges();
		init_inputIssueProjection();
		init_analysisErrorProjection();
		init_result();
		init_isRecord();
		containsUnpairedSurrogate = (value) => {
			return containsText(value, hasUnpairedSurrogate);
		};
		containsUnrepresentableMarkdown = (value) => containsText(value, (text) => text.includes("\0") || hasUnpairedSurrogate(text));
		containsText = (value, predicate) => {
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
					if (predicate(current)) return true;
					continue;
				}
				if (typeof current !== "object" || current === null || seen.has(current)) continue;
				seen.add(current);
				pending.push(outputValues(current));
			}
			return false;
		};
		formatCliOutput = (value, format, delimited) => {
			if (format === "csv" || format === "tsv") {
				const prepared = prepareDelimitedOutput(value, format, delimited ?? {
					fields: [],
					metadata: {}
				});
				return prepared.ok ? [...formatDelimitedOutputParts(prepared.value)].join("") : formatDocument(projectAnalysisError(prepared.error), "json");
			}
			return format === "md" ? formatMarkdown(value) : formatDocument(value, format);
		};
		stringifyJson = (value, indent) => JSON.stringify(value, (_key, child) => typeof child === "bigint" ? child.toString() : child, indent);
		;
		loadYaml = () => yaml ??= createRequire(new URL("../cli/cliOutputFormatter.js", import.meta.url).href)("yaml");
		formatDocument = (value, format) => {
			if (value === undefined) return "";
			switch (format) {
				case "json": return stringifyJson(value, 2);
				case "yaml": return loadYaml().stringify(value);
				case "jsonl": return Array.isArray(value) ? value.map((item) => stringifyJson(item)).join("\n") : stringifyJson(value);
				case "toon": return isScalar(value) ? String(value) : encode(value);
			}
		};
		DELIMITED_SURROGATE_MESSAGE = "CSV/TSV cannot preserve unpaired UTF-16 surrogates in UTF-8 output; use JSON.";
		DELIMITED_FORMULA_MESSAGE = "CSV/TSV output refuses spreadsheet formula-leading text; JSON retains the exact value.";
		prepareDelimitedOutput = (rows, format, { fields, metadata }) => {
			const operation = typeof metadata.command === "string" ? metadata.command : undefined;
			const invalid = (path, message) => err(delimitedOutputInputError(path, message, operation));
			if (!isPlainObjectArray(rows)) return invalid(["--filter-output"], Array.isArray(rows) ? "CSV/TSV output requires every selected row to be a plain object." : "The selected output path does not contain a row array.");
			if (fields.length === 0) return invalid(["--columns"], "CSV/TSV output requires at least one explicitly selected field.");
			const encodedHeaders = [];
			for (const field of fields) {
				if (hasUnpairedSurrogate(field)) return invalid(["--columns"], DELIMITED_SURROGATE_MESSAGE);
				if (isSpreadsheetFormula(field)) return invalid(["--columns", field], DELIMITED_FORMULA_MESSAGE);
				encodedHeaders.push(encodeDelimitedScalar(field, format));
			}
			const preparedRows = [];
			for (const record of rows) {
				const preparedRow = [];
				for (const field of fields) {
					const value = Object.hasOwn(record, field) ? record[field] : undefined;
					if (value !== null && value !== undefined && typeof value !== "string" && typeof value !== "boolean" && !(typeof value === "number" && Number.isFinite(value))) return invalid(["--columns", field], "CSV/TSV cells must be scalar values; nested objects and arrays are not flattened.");
					if (typeof value === "string" && isSpreadsheetFormula(value)) return invalid(["--columns", field], DELIMITED_FORMULA_MESSAGE);
					if (typeof value === "string" && hasUnpairedSurrogate(value)) return invalid(["--columns", field], DELIMITED_SURROGATE_MESSAGE);
					preparedRow.push(value);
				}
				preparedRows.push(preparedRow);
			}
			return ok({
				encodedHeaders,
				rows: preparedRows,
				metadata,
				delimiter: format === "csv" ? "," : "	",
				lineEnding: format === "csv" ? "\r\n" : "\n",
				format
			});
		};
		delimitedOutputInputError = (path, message, operation = "render-cli-delimited-output") => invalidAnalysisInputValue(operation, path, message);
		encodeDelimitedScalar = (value, format) => {
			if (value === null || value === undefined) return "";
			const text = String(value);
			const needsQuotes = format === "csv" ? /[",\r\n]/u.test(text) : /["\t\r\n]/u.test(text);
			return needsQuotes ? `"${text.replace(/"/gu, "\"\"")}"` : text;
		};
		isSpreadsheetFormula = (value) => /^[\u0000-\u0020]*[=+\-@]/u.test(value) || /^[\t\r]/u.test(value);
		isPlainObjectArray = (value) => Array.isArray(value) && value.every((row) => isRecord(row) && (Object.getPrototypeOf(row) === Object.prototype || Object.getPrototypeOf(row) === null));
		isScalar = (value) => value === null || value === undefined || typeof value !== "object";
		isFlatObject = (value) => Object.values(value).every(isScalar);
		isObjectArray = (value) => Array.isArray(value) && value.length > 0 && value.every((item) => isRecord(item)) && value.some((item) => Object.keys(item).length > 0);
		isWordCharacter = (character) => character !== undefined && /[\p{L}\p{N}]/u.test(character);
		escapeInlineSyntax = (match, offset, text) => match.startsWith("_") && isWordCharacter(text[offset - 1]) && isWordCharacter(text[offset + match.length]) ? match : match.replace(/./g, "\\$&");
		markdownTableEntities = {
			"&": "&amp;",
			"<": "&lt;",
			">": "&gt;",
			":": "&#58;"
		};
		escapeTableCell = (value) => value.replace(/\u0000|[\ud800-\udfff]/gu, (character) => `\\u${character.charCodeAt(0).toString(16).padStart(4, "0")}`).replace(/[\\|`*[\]~{}#]|_+/g, escapeInlineSyntax).replace(/[&<>:]|;(?=-?[)(])/g, (character) => markdownTableEntities[character] ?? "&#59;").replace(/([xXB8]-)\)/g, "$1&#41;").replace(/\r\n|\r|\n/g, "<br>");
		encodeMarkdownWhitespace = (whitespace) => whitespace.replace(/\s/g, (character) => `&#${character.charCodeAt(0)};`);
		isAsciiInlineSpace = (character) => character === " " || character === "	";
		encodeMarkdownEdges = (value, predicate) => {
			const { start, end } = edgeSpan(value, predicate);
			return start === 0 && end === value.length ? value : encodeMarkdownWhitespace(value.slice(0, start)) + value.slice(start, end) + encodeMarkdownWhitespace(value.slice(end));
		};
		escapeMarkdownText = (value) => encodeMarkdownEdges(escapeTableCell(value).replace(/^(\s*)([-+=])/, "$1\\$2").replace(/^(\s*\d{1,9})([.)])(?=\s|$)/, "$1\\$2"), isAsciiInlineSpace);
		markdownHeading = (path) => `## ${escapeMarkdownText(path.join("."))}\n\n`;
		markdownEdgeWhitespace = /[\t \p{Z}\ufeff]/u;
		encodeMarkdownTableCell = (value) => encodeMarkdownEdges(escapeTableCell(value), (character) => markdownEdgeWhitespace.test(character));
		MAX_TABLE_EXPANSION = 4;
		renderTable = (headers, rows) => {
			if (headers.length === 0) return "";
			const escapedHeaders = headers.map(encodeMarkdownTableCell);
			const widths = escapedHeaders.map((header) => header.length);
			const lengths = widths.slice();
			for (const row of rows) {
				for (let index = 0; index < escapedHeaders.length; index += 1) {
					const cell = encodeMarkdownTableCell(row[index] ?? "");
					row[index] = cell;
					lengths[index] += cell.length;
					if (cell.length > widths[index]) widths[index] = cell.length;
				}
			}
			for (const [index, width] of widths.entries()) if (width * (rows.length + 1) > MAX_TABLE_EXPANSION * lengths[index]) widths[index] = 1;
			const pad = (value, index) => value.padEnd(widths[index]);
			const renderRow = (row) => `| ${row.map(pad).join(" | ")} |`;
			const separator = `|${widths.map((width) => "-".repeat(width + 2)).join("|")}|`;
			const lines = [renderRow(escapedHeaders), separator];
			for (const row of rows) lines.push(renderRow(row));
			return lines.join("\n");
		};
		markdownCell = (value) => value !== null && typeof value === "object" ? JSON.stringify(value) : value === undefined ? "" : String(value);
		formatKeyValueTable = (value) => renderTable(["Key", "Value"], Object.entries(value).map(([key, child]) => [key, markdownCell(child)]));
		formatObjectTable = (items) => {
			const keys = new Set();
			let fields = 0;
			for (const item of items) {
				const names = Object.keys(item);
				fields += names.length;
				for (const name of names) keys.add(name);
			}
			if (keys.size * items.length > MAX_TABLE_EXPANSION * fields) return renderTable(["Record"], items.map((item) => [stringifyJson(item)]));
			const headers = [...keys];
			if (headers.length === 0) return markdownCell(items);
			return renderTable(headers, items.map((item) => headers.map((key) => markdownCell(Object.hasOwn(item, key) ? item[key] : undefined))));
		};
		formatMarkdown = (value, path = []) => {
			const section = (text) => path.length === 0 ? text : `${markdownHeading(path)}${text}`;
			if (value === undefined && path.length === 0) return "";
			if (isScalar(value)) return section(escapeMarkdownText(String(value)));
			if (Array.isArray(value)) {
				if (isObjectArray(value)) return section(formatObjectTable(value));
				const cell = markdownCell(value);
				return path.length === 0 ? formatMarkdown(cell) : section(escapeMarkdownText(cell));
			}
			const object = value;
			if (isFlatObject(object)) return section(formatKeyValueTable(object));
			return Object.entries(object).map(([key, child]) => formatMarkdown(child, [...path, key])).join("\n\n");
		};
	})))();
}

// dist/cli/outputFilter.js
var splitPaths, keySegments, parsePath, parseOutputFilter;
function init_outputFilter() {
	return (init_outputFilter = __esmMin((() => {
		init_appendAll();
		init_result();
		splitPaths = (expression) => {
			const paths = [];
			let current = "";
			let inSlice = false;
			let unexpectedClose = false;
			for (const character of expression) {
				if (character === "[") inSlice = true;
				else if (character === "]") {
					unexpectedClose ||= !inSlice;
					inSlice = false;
				}
				if (character === "," && !inSlice) {
					paths.push(current);
					current = "";
				} else current += character;
			}
			if (current !== "") paths.push(current);
			return {
				paths,
				unexpectedClose
			};
		};
		keySegments = (text) => text.split(".").filter((key) => key !== "").map((key) => ({ key }));
		parsePath = (text) => {
			const segments = [];
			let remaining = text;
			while (remaining.length > 0) {
				const open = remaining.indexOf("[");
				if (open === -1) {
					appendAll(segments, keySegments(remaining));
					break;
				}
				const close = remaining.indexOf("]", open);
				if (close === -1) return err({ kind: "unclosed_slice" });
				appendAll(segments, keySegments(remaining.slice(0, open)));
				const bounds = remaining.slice(open + 1, close).split(",");
				if (bounds.length > 2) return err({ kind: "extra_slice_bounds" });
				const [rawStart = "", rawEnd] = bounds;
				const decimalBound = (value) => /^-?(?:[0-9]+(?:\.[0-9]*)?|\.[0-9]+)$/u.test(value.trim()) ? Number(value.trim()) : undefined;
				const start = rawStart.trim() === "" ? 0 : decimalBound(rawStart);
				const end = rawEnd === undefined || rawEnd.trim() === "" ? Infinity : decimalBound(rawEnd);
				const legacyStart = rawStart.startsWith("[") && !Number.isNaN(Number(rawStart.slice(1)));
				const invalidStart = start === undefined && !legacyStart;
				const invalidEnd = rawEnd !== undefined && rawEnd.trim() !== "" && end === undefined;
				if (invalidStart || invalidEnd) return err({ kind: "invalid_slice_bound" });
				const isIndex = bounds.length === 1 && rawStart.trim() !== "";
				if (isIndex && !legacyStart && !Number.isInteger(start)) return err({ kind: "invalid_array_index" });
				segments.push(isIndex ? { index: start ?? Number.NaN } : {
					start: start ?? Number.NaN,
					end: rawEnd === undefined || rawEnd.trim() === "" ? Infinity : end ?? Number.NaN
				});
				remaining = remaining.slice(close + 1);
				if (remaining.startsWith(".")) remaining = remaining.slice(1);
			}
			return ok(segments);
		};
		parseOutputFilter = (expression) => {
			const { paths: texts, unexpectedClose } = splitPaths(expression);
			const paths = [];
			for (const text of texts) {
				const path = parsePath(text);
				if (!path.ok) return path;
				paths.push(path.value);
			}
			return unexpectedClose ? err({ kind: "unexpected_slice_close" }) : ok(paths);
		};
	})))();
}

// dist/cli/jsonOutput.js
function* jsonLineParts(record) {
	yield* jsonParts(record);
	yield "\n";
}
function* jsonOutputParts(value, format, pretty = true) {
	if (format === "jsonl" && Array.isArray(value)) {
		for (const item of value) yield* jsonLineParts(item);
		return;
	}
	yield* jsonParts(value, pretty && format === "json");
	yield "\n";
}
var writeJsonOutput, writeOutputParts, isTerminalOutput, jsonTextForTokenCount, writeOutputText;
function init_jsonOutput() {
	return (init_jsonOutput = __esmMin((() => {
		init_jsonSerialization();
		init_result();
		writeJsonOutput = async (value, destination, format = "json") => {
			await writeOutputParts(destination, jsonOutputParts(value, format, isTerminalOutput(destination)));
		};
		writeOutputParts = async (destination, parts) => {
			for (const part of bufferedJsonParts(parts)) await writeOutputText(destination, part);
		};
		isTerminalOutput = (destination) => "isTTY" in destination && destination.isTTY === true;
		jsonTextForTokenCount = (parts) => {
			let characters = 0;
			let first = "";
			for (const part of bufferedJsonParts(parts())) {
				if (characters === 0) first = part;
				characters += part.length;
			}
			if (characters > constants.MAX_STRING_LENGTH) return err(characters);
			if (first.length === characters) return ok(first);
			let text = "";
			for (const part of parts()) text += part;
			return ok(text);
		};
		writeOutputText = (destination, part) => new Promise((resolve, reject) => {
			const onClose = () => {
				destination.off("error", onError);
				reject(new Error("Output closed before the write was acknowledged"));
			};
			const onError = (cause) => {
				destination.off("close", onClose);
				reject(cause);
			};
			destination.once("close", onClose);
			destination.once("error", onError);
			try {
				destination.write(part, (cause) => {
					destination.off("close", onClose);
					if (cause) {
						setImmediate(() => destination.off("error", onError));
						reject(cause);
					} else {
						destination.off("error", onError);
						resolve();
					}
				});
			} catch (cause) {
				destination.off("close", onClose);
				destination.off("error", onError);
				reject(cause);
			}
		});
	})))();
}

// dist/cli/jsonLines.js
function* jsonLinesParts(plan) {
	for (const record of jsonLinesRecords(plan)) {
		yield* jsonLineParts(record);
	}
}
function* jsonLinesRecords(plan) {
	yield* plan.records;
	if (plan.context !== undefined || plan.path.length > 0) {
		const metadata = {
			$rea: JSON_LINES_PROTOCOL,
			type: "metadata",
			records: {
				path: plan.path,
				emitted: plan.records.length,
				source: plan.sourceRecords,
				...plan.filter === undefined ? {} : { filter: plan.filter }
			},
			context: plan.context ?? null
		};
		yield metadata;
	}
}
var JSON_LINES_PROTOCOL, COLLECTION_KEYS, RECORD_BOUNDARIES, RECORD_BOUNDARY_PATHS, JSON_LINES_SELECTION_REMEDIATION, atPath, examineBoundaries, shapeOf, observe, describe, selectionPaths, withoutRecords, selectCollection, prepareJsonLines, jsonLinesErrorRecord;
function init_jsonLines() {
	return (init_jsonLines = __esmMin((() => {
		init_result();
		init_analysisErrorCore();
		init_jsonShape();
		init_isRecord();
		init_jsonOutput();
		JSON_LINES_PROTOCOL = "jsonl/v1";
		COLLECTION_KEYS = [
			"rows",
			"items",
			"records",
			"occurrences"
		];
		RECORD_BOUNDARIES = "JSON Lines needs a top-level array, or exactly one rows, items, records, or occurrences array directly in the result, under page, or under normalized_result.";
		RECORD_BOUNDARY_PATHS = [
			[],
			["page"],
			["normalized_result"],
			["normalized_result", "page"]
		];
		JSON_LINES_SELECTION_REMEDIATION = "Use --format json for the complete document, or select one record collection with --filter-output.";
		atPath = (value, path) => {
			for (const key of path) {
				if (!isRecord(value) || !Object.hasOwn(value, key)) return undefined;
				value = value[key];
			}
			return value;
		};
		examineBoundaries = (value, fullOutput) => {
			const prefix = fullOutput ? ["data"] : [];
			const data = atPath(value, prefix);
			const found = [];
			const rejected = [];
			for (const boundary of RECORD_BOUNDARY_PATHS) {
				const object = atPath(data, boundary);
				const path = [...prefix, ...boundary];
				if (Array.isArray(object) && boundary.at(-1) !== "page") found.push({
					records: object,
					path
				});
				if (!isRecord(object)) continue;
				for (const key of COLLECTION_KEYS) {
					if (!Object.hasOwn(object, key)) continue;
					const records = object[key];
					if (Array.isArray(records)) found.push({
						records,
						path: [...path, key]
					});
					else rejected.push(observe([...path, key], records));
				}
			}
			return {
				found,
				rejected
			};
		};
		shapeOf = (value) => {
			const type = jsonValueType(value);
			if (type !== "object" || typeof value === "object") return type;
			return typeof value === "bigint" ? "number" : "absent";
		};
		observe = (path, value) => ({
			path,
			shape: shapeOf(value)
		});
		describe = ({ path, shape }) => `${path.length === 0 ? "the result" : path.join(".")} is ${shape === "absent" || shape === "null" ? shape : shape === "array" || shape === "object" ? `an ${shape}` : `a ${shape}`}`;
		selectionPaths = (paths) => {
			const selected = new Map();
			for (const path of paths ?? []) {
				const keys = [];
				for (const segment of path) {
					if (!("key" in segment)) break;
					keys.push(segment.key);
				}
				selected.set(JSON.stringify(keys), keys);
			}
			return [...selected.values()];
		};
		withoutRecords = (source, selected, path, filtered) => {
			if (path.length === 0 || !isRecord(source)) return undefined;
			const context = { ...source };
			const selectedObject = isRecord(selected) ? selected : undefined;
			if (filtered && Object.hasOwn(source, "evidence_id") && typeof source.evidence_id === "string" && Object.hasOwn(source, "normalized_result")) {
				if (selectedObject && Object.hasOwn(selectedObject, "raw_result")) context.raw_result = selectedObject.raw_result;
				else delete context.raw_result;
			}
			const [key, ...rest] = path;
			if (key === undefined) return context;
			if (rest.length === 0) delete context[key];
			else context[key] = withoutRecords(source[key], selectedObject?.[key], rest, filtered);
			return context;
		};
		selectCollection = (selected, source, options, { found, rejected }) => {
			const prefix = options.fullOutput === true ? ["data"] : [];
			const filtered = options.filter !== undefined;
			const selections = selectionPaths(options.filterPaths).filter((path) => path.length > 0);
			const subject = filtered && selections.length > 0 ? `The --filter-output selection ${selections.map((path) => path.join(".")).join(", ")}` : "The command result";
			const refuse = (statement, observed, rule) => {
				const observation = `${subject} ${statement}: ${observed.map(describe).join("; ")}.`;
				return err(new AnalysisInputError(options.command, {
					userMessage: `${observation} ${rule}`,
					remediationAction: JSON_LINES_SELECTION_REMEDIATION
				}, [{
					path: [filtered ? "filter-output" : "format"],
					reason: "invalid_value",
					message: observation,
					observed: observed.map(({ path, shape }) => ({
						path: [...path],
						shape
					}))
				}]));
			};
			if (found.length > 1) return refuse("is not one JSON Lines record collection", found.map(({ path }) => observe(path, [])), "Select one with --filter-output.");
			const [collection] = found;
			if (collection === undefined) {
				const [selection] = selections;
				const observed = rejected.length > 0 ? rejected : [selections.length === 1 && selection !== undefined ? observe([...prefix, ...selection], atPath(atPath(source, prefix), selection)) : observe(prefix, atPath(selected, prefix))];
				return refuse("is not a JSON Lines record collection", observed, RECORD_BOUNDARIES);
			}
			for (const [index, record] of collection.records.entries()) {
				if (isRecord(record) && Object.hasOwn(record, "$rea")) return refuse("uses the field JSON Lines reserves for control records", [observe([
					...collection.path,
					index,
					"$rea"
				], record.$rea)], "Nested $rea values are ordinary data.");
			}
			return ok(collection);
		};
		prepareJsonLines = (selected, options) => {
			const fullOutput = options.fullOutput === true;
			const examination = examineBoundaries(selected, fullOutput);
			const source = Object.hasOwn(options, "source") ? options.source : selected;
			const chosen = selectCollection(selected, source, options, examination);
			if (!chosen.ok) return chosen;
			const collection = chosen.value;
			const originalRecords = atPath(source, collection.path);
			const sourceMatches = Array.isArray(originalRecords);
			let context = withoutRecords(sourceMatches ? source : selected, selected, collection.path, options.filter !== undefined);
			if (options.filter !== undefined && sourceMatches) {
				for (const peer of examineBoundaries(source, fullOutput).found) {
					if (peer.path.join(".") !== collection.path.join(".")) context = withoutRecords(context, selected, peer.path, true);
				}
			}
			return ok({
				...collection,
				context,
				sourceRecords: sourceMatches ? originalRecords.length : null,
				filter: options.filter
			});
		};
		jsonLinesErrorRecord = (result) => ({
			$rea: JSON_LINES_PROTOCOL,
			type: "error",
			ok: false,
			result
		});
	})))();
}

// dist/domain/versionReport.js
var versionReportSchema, versionReport;
function init_versionReport() {
	return (init_versionReport = __esmMin((() => {
		init_runtimeVersion();
		versionReportSchema = z.strictObject({
			name: z.string(),
			version: z.string(),
			runtime: z.discriminatedUnion("id", [z.strictObject({
				id: z.literal("node"),
				version: z.string()
			}), z.strictObject({
				id: z.literal("bun"),
				version: z.string(),
				node_compatibility_version: z.string()
			})]),
			platform: z.string(),
			architecture: z.string(),
			supported_runtime: z.strictObject({
				range: z.string(),
				satisfied: z.boolean()
			})
		});
		versionReport = (host) => {
			const runtime = javaScriptRuntime(host.versions);
			return {
				name: host.packageName,
				version: host.packageVersion,
				runtime: reportedRuntimeVersion(runtime),
				platform: host.platform,
				architecture: host.architecture,
				supported_runtime: {
					range: SUPPORTED_NODE_VERSION_RANGE,
					satisfied: supportsJavaScriptRuntime(runtime)
				}
			};
		};
	})))();
}

// dist/cli/cliOutput.js
var UNSUPPORTED_OUTPUT_COMBINATION_MESSAGE, CLI_DOCUMENT_OUTPUT_FORMATS, CLI_OUTPUT_FORMATS, CLI_OUTPUT_FORMAT_SET, isCliOutputFormat, renderCliDocument, parseCliOutputArguments, structuredOutputRequested, readCliOutputArguments, missingCliOutputValueMessage, discoveryRowFormatFlag, validateCliOutputControls, renderEmptyFilteredCliOutput, renderCliOutputArgumentError, renderVersionReport;
function init_cliOutput() {
	return (init_cliOutput = __esmMin((() => {
		init_cliBuiltinArguments();
		init_identity();
		init_explicitSensitiveValues();
		init_cliOutputFormatter();
		init_outputFilter();
		init_jsonOutput();
		init_jsonLines();
		init_versionReport();
		UNSUPPORTED_OUTPUT_COMBINATION_MESSAGE = "Token windows cannot preserve structured output. Remove --token-limit/--token-offset and use --filter-output or command pagination.";
		CLI_DOCUMENT_OUTPUT_FORMATS = [
			"toon",
			"json",
			"yaml",
			"md",
			"jsonl"
		];
		CLI_OUTPUT_FORMATS = [
			...CLI_DOCUMENT_OUTPUT_FORMATS,
			"csv",
			"tsv"
		];
		CLI_OUTPUT_FORMAT_SET = new Set(CLI_OUTPUT_FORMATS);
		isCliOutputFormat = (value) => CLI_OUTPUT_FORMAT_SET.has(value);
		renderCliDocument = (value, format, stdoutIsTerminal) => format === "json" || format === "jsonl" ? [...jsonOutputParts(value, format, stdoutIsTerminal)].join("") : `${formatCliOutput(value, format)}\n`;
		parseCliOutputArguments = (arguments_) => readCliOutputArguments(parseCliGlobalArguments(arguments_));
		structuredOutputRequested = (controls) => controls.formatExplicit || controls.fullOutput || controls.tokenCount || controls.filterOutput !== undefined;
		readCliOutputArguments = (global) => {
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
				if (values.has(index) || timing.has(index)) continue;
				if (argument !== "--version" && argument !== "--json" && argument !== "--format") versionEligible = false;
				if (argument === "--json") {
					format = "json";
					formatExplicit = true;
					continue;
				}
				if (argument === "--full-output") fullOutput = true;
				if (argument === "--token-count") tokenCount = true;
				if (!VALUED_OUTPUT_FLAGS.has(argument)) continue;
				const value = values.has(index + 1) ? tokens[index + 1] : undefined;
				if (value === undefined || value === "") {
					missingValue ??= argument;
					continue;
				}
				if (argument === "--format") {
					if (isCliOutputFormat(value)) {
						format = value;
						formatExplicit = true;
					} else invalidValue ??= `Invalid format: "${value}". Expected one of: ${[...CLI_OUTPUT_FORMAT_SET].join(", ")}`;
				} else if (argument === "--filter-output") {
					filterOutput = value;
				} else if (argument === "--columns") {
					const names = value.split(",").map((column) => column.trim());
					if (names.includes("") || new Set(names).size !== names.length) invalidValue ??= `Invalid value for --columns: "${value}". Expected unique, nonempty comma-separated column names.`;
					else columns = names;
				} else if (argument === "--token-limit" || argument === "--token-offset") {
					const count = /^[0-9]+$/u.test(value) ? Number(value) : Number.NaN;
					if (!Number.isSafeInteger(count)) invalidValue ??= `Invalid value for ${argument}: "${value}". Expected a nonnegative safe integer.`;
					else if (argument === "--token-limit") tokenLimit = count;
					else tokenOffset = count;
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
				invalidValue: invalidValue === undefined ? undefined : redactExplicitText(invalidValue, declaredSensitiveValues(global.command)),
				tokenCount,
				tokenWindow: !parseError && (tokenLimit !== undefined || tokenOffset !== undefined),
				tokenLimit: parseError ? undefined : tokenLimit,
				tokenOffset: parseError ? undefined : tokenOffset
			};
			return {
				...controls,
				validation: validateCliOutputControls(controls, rootVersion, global),
				versionReportFormat: rootVersion && versionEligible && !parseError && missingValue === undefined && format !== "csv" && format !== "tsv" ? formatExplicit ? format : "bare" : undefined
			};
		};
		missingCliOutputValueMessage = (flag) => `${flag} requires a value, as in ${flag} <value> or ${flag}=<value>.`;
		discoveryRowFormatFlag = (global) => {
			const { command, flags } = global;
			const help = flags.has("--help") || flags.has("-h");
			if (flags.has("--update") && !help || flags.has("--mcp")) return undefined;
			if (flags.has("--llms-full")) return "--llms-full";
			if (flags.has("--llms")) return "--llms";
			if (flags.has("--version") && !help) return undefined;
			if (command.length === 0 || help) return undefined;
			if (flags.has("--schema")) return "--schema";
			return undefined;
		};
		validateCliOutputControls = ({ filterOutput, filterPaths, columns, format, missingValue, invalidValue, tokenWindow, tokenCount }, rootVersion, global) => {
			const reject = (code, message) => ({
				ok: false,
				format: format === "yaml" || format === "jsonl" ? format : "json",
				code,
				message
			});
			if (invalidValue !== undefined) return reject("INVALID_OUTPUT_VALUE", invalidValue);
			if (filterPaths?.ok === false) return reject("INVALID_OUTPUT_FILTER", {
				unclosed_slice: "The --filter-output expression has a slice without a closing ]. Close the slice or remove --filter-output.",
				unexpected_slice_close: "The --filter-output expression has a closing ] without a matching [. Remove the extra ] or remove --filter-output.",
				extra_slice_bounds: "The --filter-output expression has a slice with more than two bounds. Use [start,end].",
				invalid_slice_bound: "The --filter-output expression has a nonnumeric slice bound. Use a number or leave the bound empty.",
				invalid_array_index: "The --filter-output expression has an invalid array index. Use a finite integer in [index]."
			}[filterPaths.error.kind]);
			const delimited = format === "csv" || format === "tsv";
			if (missingValue !== undefined && (delimited || missingValue === "--columns")) return reject("MISSING_OUTPUT_VALUE", missingCliOutputValueMessage(missingValue));
			const discoveryFlag = delimited ? discoveryRowFormatFlag(global) : undefined;
			if (delimited && discoveryFlag !== undefined) return reject("UNSUPPORTED_OUTPUT_COMBINATION", `${discoveryFlag} returns a complete document and does not support --format ${format}. Use --format json, yaml, md, toon, or jsonl; CSV/TSV output is available only for selected row collections.`);
			if (delimited && rootVersion) return reject("UNSUPPORTED_OUTPUT_COMBINATION", "CSV/TSV output is available only for selected row collections, not --version.");
			if (delimited && (filterOutput === undefined || columns === undefined)) return reject("UNSUPPORTED_OUTPUT_COMBINATION", "CSV/TSV output requires --filter-output <row-array-path> and --columns <column,...>; nested Evidence is not flattened.");
			if (!delimited && columns !== undefined) return reject("UNSUPPORTED_OUTPUT_COMBINATION", "--columns is available only with --format csv or --format tsv.");
			if (delimited && (tokenWindow || tokenCount)) return reject("UNSUPPORTED_OUTPUT_COMBINATION", "Token counting and token windows cannot preserve CSV/TSV records or metadata. Remove --token-count/--token-limit/--token-offset.");
			if (tokenWindow && (format === "json" || format === "jsonl" || format === "yaml")) return reject("UNSUPPORTED_OUTPUT_COMBINATION", UNSUPPORTED_OUTPUT_COMBINATION_MESSAGE);
			if (missingValue !== undefined) return reject("MISSING_OUTPUT_VALUE", missingCliOutputValueMessage(missingValue));
			return { ok: true };
		};
		renderEmptyFilteredCliOutput = ({ filterOutput, format, validation }) => {
			if (!validation.ok) return undefined;
			if (filterOutput && (format === "json" || format === "jsonl" || format === "yaml")) return "{}\n";
			return undefined;
		};
		renderCliOutputArgumentError = (error) => {
			const value = {
				ok: false,
				error: {
					code: error.code,
					message: error.message
				}
			};
			if (error.format === "yaml") return `ok: false\nerror:\n  code: ${error.code}\n  message: ${JSON.stringify(error.message)}\n`;
			return `${JSON.stringify(error.format === "jsonl" ? jsonLinesErrorRecord(value) : value)}\n`;
		};
		renderVersionReport = ({ versionReportFormat: format }, host, stdoutIsTerminal) => {
			if (format === undefined) return undefined;
			if (format === "bare") return `${PRODUCT_IDENTITY.packageVersion}\n`;
			return renderCliDocument(versionReport(host), format, stdoutIsTerminal);
		};
	})))();
}

// dist/cli/optionFields.js
var optionFlagName, optionKeysByFlag, declaredOptionType, isCountOption;
function init_optionFields() {
	return (init_optionFields = __esmMin((() => {
		optionFlagName = (key) => key === "evidence_output" ? key : key.replaceAll("_", "-").replaceAll(/[A-Z]/gu, (letter) => `-${letter.toLowerCase()}`);
		optionKeysByFlag = (keys) => {
			const flags = new Map(keys.map((key) => [optionFlagName(key), key]));
			for (const key of keys) if (key.includes("_") && !flags.has(key)) flags.set(key, key);
			return flags;
		};
		declaredOptionType = (field) => {
			let current = field;
			for (let inner = Reflect.get(current.def, "innerType"); inner instanceof z.ZodType; inner = Reflect.get(current.def, "innerType")) current = inner;
			return current;
		};
		isCountOption = (field) => field.meta()?.count === true;
	})))();
}

// dist/cli/help.js
var CLI_CUSTOM_GLOBAL_OPTIONS, commandGlobalOptions, alignedRows, typeName, shownDefault, fieldDescription, fields, optionRow, optionRows, synopsis, globalOptionRows, globalOptionsLines, title, formatCommandHelp, formatRegisteredCommandHelp, formatCommandListHelp;
function init_help() {
	return (init_help = __esmMin((() => {
		init_cliOutput();
		init_optionFields();
		CLI_CUSTOM_GLOBAL_OPTIONS = z.object({ timings: z.boolean().default(false).describe("Write measured command timing to stderr.") });
		commandGlobalOptions = {
			formats: CLI_OUTPUT_FORMATS,
			custom: CLI_CUSTOM_GLOBAL_OPTIONS
		};
		alignedRows = (rows, padEmptyDescriptions = true) => {
			const width = Math.max(...rows.map(({ name }) => name.length));
			return rows.map(({ name, description }) => !padEmptyDescriptions && !description ? `  ${name}` : `  ${name}${" ".repeat(width - name.length)}  ${description ?? ""}`);
		};
		typeName = (field) => {
			const type = declaredOptionType(field);
			if (type instanceof z.ZodString) return "string";
			if (type instanceof z.ZodNumber) return "number";
			if (type instanceof z.ZodBoolean) return "boolean";
			if (type instanceof z.ZodArray) return "array";
			if (type instanceof z.ZodEnum) return type.options.map((value) => String(value)).join("|");
			if (type instanceof z.ZodUnion && type.options.every((option) => option instanceof z.ZodLiteral)) return type.options.map((option) => String(option.value)).join("|");
			return "value";
		};
		shownDefault = (field, type) => {
			const metadata = field.meta();
			const value = metadata !== undefined && Object.hasOwn(metadata, "default") ? metadata.default : field instanceof z.ZodDefault ? field.def.defaultValue : field instanceof z.ZodOptional ? shownDefault(field.unwrap(), type) : undefined;
			if (Array.isArray(value) && value.length === 0) return undefined;
			if (type === "boolean" && value === false) return undefined;
			return value;
		};
		fieldDescription = (field, type) => {
			const defaultValue = shownDefault(field, type);
			const description = field.description ?? "";
			return defaultValue === undefined ? description : `${description} (default: ${String(defaultValue)})`;
		};
		fields = (schema) => Object.entries(schema?.shape ?? {}).map(([key, field]) => ({
			key,
			field,
			type: typeName(field)
		}));
		optionRow = (flag, description) => ({
			name: `--${flag}`,
			description
		});
		optionRows = (options, alias) => fields(options).map(({ key, field, type }) => {
			const short = alias?.[key];
			const value = type === "boolean" ? "" : ` <${type}>`;
			const label = `${optionFlagName(key)}${short === undefined ? "" : `, -${short}`}${value}`;
			const description = fieldDescription(field, type);
			return optionRow(label, type === "array" && !/repeat/i.test(field.description ?? "") ? `${description}${description === "" ? "" : " "}(repeat the flag for each value)` : description);
		});
		synopsis = (name, args) => [name, ...args.map(({ key, field, type }) => {
			const label = (type.includes("|") ? type : key) + (type === "array" ? "..." : "");
			return field._zod.optout === "optional" ? `[${label}]` : `<${label}>`;
		})].join(" ");
		globalOptionRows = ({ formats, root }) => [
			optionRow("filter-output <keys>", "Filter output by key paths (e.g. foo,bar.baz,a[0,3])"),
			optionRow(`format <${formats.join("|")}>`, "Output format"),
			...formats.some((format) => format === "csv" || format === "tsv") ? [optionRow("columns <fields>", "Comma-separated row fields for --format csv or tsv, in output order")] : [],
			optionRow("help", "Show help"),
			optionRow("json", "Shorthand for --format json"),
			optionRow("llms, --llms-full", "Print LLM-readable manifest"),
			optionRow("schema", "Show JSON Schema for command"),
			optionRow("token-count", "Print token count of output (instead of output)"),
			optionRow("token-limit <n>", "Limit output to n tokens"),
			optionRow("token-offset <n>", "Skip first n tokens of output"),
			optionRow("full-output", "Show full output envelope"),
			optionRow("no-retain", "Write no over-budget result to the retained-Evidence cache"),
			...root === undefined ? [] : [
				optionRow("mcp", "Start as MCP stdio server"),
				optionRow("update", "Update to latest version"),
				optionRow("version", "Show version")
			]
		].sort((left, right) => left.name.localeCompare(right.name));
		globalOptionsLines = (help) => {
			if (help === undefined) return [];
			const lines = [];
			if (help.root !== undefined) lines.push("", "Integrations:", ...alignedRows(help.root.integrations, false));
			const custom = optionRows(help.custom, undefined);
			if (custom.length > 0) lines.push("", "Custom Global Options:", ...alignedRows(custom));
			lines.push("", "Global Options:", ...alignedRows(globalOptionRows(help)));
			return lines;
		};
		title = (name, help) => {
			const heading = help.version === undefined ? name : `${name}@${help.version}`;
			return help.description === undefined ? heading : `${heading} — ${help.description}`;
		};
		formatCommandHelp = (name, help) => {
			const args = fields(help.args);
			const lines = [
				title(name, help),
				"",
				`Usage: ${synopsis(name, args)}${help.options === undefined ? "" : " [options]"}`
			];
			const argumentRows = args.map(({ key, field, type }) => ({
				name: key,
				description: fieldDescription(field, type)
			}));
			if (argumentRows.length > 0) lines.push("", "Arguments:", ...alignedRows(argumentRows));
			const options = optionRows(help.options, help.alias);
			if (options.length > 0) lines.push("", "Options:", ...alignedRows(options));
			if (help.hint !== undefined) lines.push("", help.hint);
			lines.push(...globalOptionsLines(help.globalOptions));
			return lines.join("\n");
		};
		formatRegisteredCommandHelp = (cli, { name, definition }) => formatCommandHelp(`${cli} ${name}`, {
			description: definition.description,
			args: definition.args,
			options: definition.options,
			alias: definition.alias,
			globalOptions: commandGlobalOptions
		});
		formatCommandListHelp = (name, help) => {
			const lines = [
				title(name, help),
				"",
				`Usage: ${name} <command>`
			];
			if (help.commands.length > 0) lines.push("", "Commands:", ...alignedRows(help.commands, false));
			lines.push(...globalOptionsLines(help.globalOptions));
			return lines.join("\n");
		};
	})))();
}

// dist/main/mcpHttpArguments.js
var MCP_HTTP_OPTIONS, MCP_HTTP_ALIAS, MCP_HTTP_COMMAND, MCP_HTTP_DESCRIPTION, renderMcpHttpHelp, invalid, validateMcpHttpCommand;
function init_mcpHttpArguments() {
	return (init_mcpHttpArguments = __esmMin((() => {
		init_help();
		init_mcpHttpEndpoint();
		MCP_HTTP_OPTIONS = z.object({
			http: z.boolean().describe("Serve the MCP catalog over streamable HTTP at /mcp, not stdio"),
			host: z.string().min(1).optional().describe("Listener address; default MCP_HOST, else 127.0.0.1"),
			port: mcpHttpListenerPortSchema.optional().describe("Listener port; default MCP_PORT, else 0 for an ephemeral port"),
			allowedHosts: z.array(z.string()).optional().describe("Host/Origin names a non-loopback bind may serve; repeat or separate names with commas; default MCP_ALLOWED_HOSTS, else the bind is refused"),
			help: z.boolean().optional().describe("Show help")
		});
		MCP_HTTP_ALIAS = { help: "h" };
		MCP_HTTP_COMMAND = "rea mcp --http";
		MCP_HTTP_DESCRIPTION = "Serve the MCP server over streamable HTTP for one local client";
		renderMcpHttpHelp = () => formatCommandHelp(MCP_HTTP_COMMAND, {
			description: MCP_HTTP_DESCRIPTION,
			options: MCP_HTTP_OPTIONS,
			alias: MCP_HTTP_ALIAS,
			hint: "This entry accepts only the options above. The bound URL is logged as one JSON line on stderr."
		});
		invalid = (message) => ({
			ok: false,
			help: false,
			message
		});
		validateMcpHttpCommand = (command) => {
			if (command.kind === "help") return {
				ok: false,
				help: true
			};
			if (command.kind === "invalid") return invalid(command.message);
			const host = command.host?.trim();
			if (host !== undefined && host.length === 0) return invalid("--host must be a non-empty host name or IP address");
			const portText = command.port;
			const port = portText === undefined ? undefined : mcpHttpPortSchema.safeParse(portText);
			if (port !== undefined && !port.success) return invalid(`Invalid --port: ${MCP_HTTP_PORT_CONSTRAINT}`);
			const allowedHostsText = command.allowedHosts.length === 0 ? undefined : command.allowedHosts.join(",");
			const allowedHosts = allowedHostsText === undefined ? undefined : mcpAllowedHostsTextSchema.safeParse(allowedHostsText);
			if (allowedHosts !== undefined && !allowedHosts.success) return invalid(`Invalid --allowed-hosts: ${MCP_ALLOWED_HOSTS_FLAG_CONSTRAINT}`);
			return {
				ok: true,
				...host === undefined ? {} : { host },
				...port === undefined ? {} : { port: port.data },
				...allowedHosts === undefined ? {} : { allowedHosts: allowedHosts.data }
			};
		};
	})))();
}

init_mcpHttpArguments();
export { renderMcpHttpHelp, validateMcpHttpCommand };