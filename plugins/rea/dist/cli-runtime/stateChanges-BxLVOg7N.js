import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { z } from "zod";
import { compositeKey, init_isRecord, init_jsonValue, init_sha256Hex, init_unicodeCodePointOrder, isRecord, jsonValueSchema, ownField, sha256Hex } from "./cliOutput-BEhRRYpR.js";
import { appendToMapList, init_appendToMapList } from "./peSectionHeader-DEa34S86.js";
import { err, init_result, ok } from "./cliBuiltinArguments-0yBMiUKC.js";
import { firstDuplicateIndex, init_canonicalOrdering } from "./canonicalOrdering-CSAABkw8.js";
import { escapeJsonPointerToken, init_jsonPointer, jsonPointerSyntaxProblem, unescapeJsonPointerToken } from "./jsonPointer-CH6Fls3q.js";
import { countValues, init_valueCounts } from "./valueCounts-BZ-b3LwX.js";
import { init_jsonRecord, jsonRecordSchema } from "./jsonRecord-4CToUmNb.js";
import { describeValidationFailure, init_validationFailure } from "./validationFailure-DGzf2P5Y.js";
import { DESKTOP_VIEW_DEFAULTS, desktopViewByteDisplay, detectStateFormat, init_desktopTextSyntax, init_desktopViewPolicy, init_stateFormats, isTextualFormat, textViewLines, textualView } from "./stateFormats-C7BJ7nk9.js";
import { PORTABLE_BUNDLE_NAME_CONSTRAINT, init_portableBundleName, isPortableBundleName } from "./portableBundleName-IGOitjyE.js";

// dist/domain/desktop/viewSelector.js
var MAX_INSIDE_STEPS, insideSteps, spellCondition, bracketed, selectorOf;
function init_viewSelector() {
	return (init_viewSelector = __esmMin((() => {
		MAX_INSIDE_STEPS = 3;
		insideSteps = (key) => {
			const steps = key.split("/");
			return steps.length <= 3 && !steps.includes("") ? steps : undefined;
		};
		spellCondition = ({ prefix, key, value }) => `[${prefix}${key}=${value}]`;
		bracketed = (segment) => segment.length >= 2 && segment.startsWith("[") && segment.endsWith("]");
		selectorOf = (segment) => {
			if (!bracketed(segment)) return undefined;
			const conditions = [];
			for (const part of segment.slice(1, -1).split("][")) {
				const equals = part.indexOf("=");
				const key = equals < 0 ? "" : part.slice(0, equals);
				const prefix = key.startsWith("@") ? "@" : key.startsWith(">") ? ">" : "";
				const name = key.slice(prefix.length);
				if (name === "" || prefix === ">" && insideSteps(name) === undefined) return undefined;
				conditions.push({
					prefix,
					key: name,
					value: part.slice(equals + 1)
				});
			}
			return conditions;
		};
	})))();
}

// dist/domain/desktop/appTask.js
var DRAFT_PROMPT, line, lines, count, where, comparison, table, wholeText, collapseWhitespace, kind, READER_FILE_PLACEHOLDER, readerField, checkSchema, READER_TIMEOUT_S, readerSchema, desktopTaskSchema, READER_KINDS, countComparison, isPointerCheck, isHomePath, ISO_TIMESTAMP, ASCTIME_TIMESTAMP, isTimestamp, expectedValues, pointerProblem, checkProblem, readerProblem, readersProblem, screenProblem, parseDesktopTask;
function init_appTask() {
	return (init_appTask = __esmMin((() => {
		init_portableBundleName();
		init_canonicalOrdering();
		init_jsonRecord();
		init_jsonPointer();
		init_jsonValue();
		init_result();
		init_validationFailure();
		init_viewSelector();
		DRAFT_PROMPT = "REPLACE: what the user asks to have done in the app, in their own words.";
		line = z.string().refine((value) => !value.includes("\n"), "a line cannot hold a line break");
		lines = z.array(line).min(1).max(100);
		count = z.int().min(0);
		where = jsonRecordSchema(jsonValueSchema, z.string().min(1)).refine((columns) => Object.keys(columns).length > 0, "name at least one column");
		comparison = {
			equals: count.optional(),
			at_least: count.optional(),
			at_most: count.optional()
		};
		table = z.string().min(1);
		wholeText = {
			pointer: z.string(),
			value: z.string(),
			normalize_whitespace: z.boolean().optional(),
			text_attribute: z.string().min(1).optional().describe("Read the element's text from this attribute's values on it and its descendants, in document order, instead of from its text nodes.")
		};
		collapseWhitespace = (text) => text.replace(/[ \t\r\n]+/gu, " ").replace(/^ | $/gu, "");
		kind = (name, shape) => z.strictObject({
			id: z.string().min(1).max(64).optional(),
			kind: z.literal(name),
			file: z.string().min(1),
			...shape
		});
		READER_FILE_PLACEHOLDER = "{file}";
		readerField = { reader: z.string().min(1).optional().describe("The id of one of the task's readers: the check reads that reader's view of its file instead of the file's own. Give the reader's file as file.") };
		checkSchema = z.discriminatedUnion("kind", [
			kind("file_present", {}),
			kind("file_absent", {}),
			kind("lines_present", {
				lines,
				...readerField
			}),
			kind("lines_absent", {
				lines,
				...readerField
			}),
			kind("line_count", {
				exact: line.optional(),
				contains: line.optional(),
				...comparison,
				...readerField
			}),
			kind("value_equals", {
				pointer: z.string(),
				value: jsonValueSchema,
				tolerance: z.number().min(0).optional(),
				...readerField
			}),
			kind("value_absent", {
				pointer: z.string(),
				...readerField
			}),
			kind("text_equals", wholeText),
			kind("text_contains", {
				...wholeText,
				value: z.string().min(1)
			}),
			kind("row_present", {
				table,
				where
			}),
			kind("row_absent", {
				table,
				where
			}),
			kind("row_count", {
				table,
				where: where.optional(),
				...comparison
			}),
			kind("member_count", {
				pointer: z.string(),
				matching: z.string().optional().describe("A selector of one or more [KEY=VALUE], [@KEY=VALUE] or [>PATH=VALUE] conditions that a member must meet to count, where PATH is up to three /-separated steps inside the member. For XML, [>text()=VALUE] compares the member's whole text with whitespace collapsed. Every member counts without a selector, text nodes of an XML element's children included."),
				...comparison,
				...readerField
			}),
			z.strictObject({
				id: z.string().min(1).max(64).optional(),
				kind: z.literal("screen_judge"),
				question: z.string().trim().min(1).max(2e3).describe("A yes-or-no question about the app's screen that the task done makes true and the seed makes false, such as Does the display show 8.568?; a model judges it on a screenshot, for state no file shows.")
			})
		]);
		READER_TIMEOUT_S = {
			default: 60,
			max: 300
		};
		readerSchema = z.strictObject({
			id: z.string().regex(/^[a-z0-9][a-z0-9\x2d]{0,63}$/u).describe("Lowercase letters, digits and hyphens; a check names the reader by it."),
			file: z.string().min(1).describe("The file the reader reads, a path under the home such as Documents/poster.xcf."),
			argv: z.array(z.string().min(1)).min(1).max(64).describe(`The app's own headless command, run in the computer on a private copy of the file that ${READER_FILE_PLACEHOLDER} names, in a fresh home without the display; each line it prints starting with "REA " is a line of its view.`),
			stdin: z.string().max(64 * 1024).optional().describe(`Text sent to the command's stdin, where ${READER_FILE_PLACEHOLDER} also names the copy.`),
			output: z.enum(["json", "lines"]).describe("json: the marked lines, joined, are one JSON value that value_equals, value_absent and member_count point into; lines: they are the lines lines_present, lines_absent and line_count read."),
			timeout_s: z.int().min(1).max(READER_TIMEOUT_S.max).optional().describe(`Seconds the command may run, ${String(READER_TIMEOUT_S.default)} when omitted.`),
			display: z.boolean().optional().describe("Run the command with the desktop's display, for an app without a headless mode; off when omitted.")
		});
		desktopTaskSchema = z.strictObject({
			name: z.string().min(1),
			prompt: z.string().trim().min(1),
			checks: z.array(checkSchema).min(1).max(32),
			readers: z.array(readerSchema).min(1).max(8).optional().describe("Commands that read a file REA cannot read itself, such as a binary document, with the app's own headless mode; a check reads one's view by naming it in reader.")
		});
		READER_KINDS = {
			json: [
				"value_equals",
				"value_absent",
				"member_count"
			],
			lines: [
				"lines_present",
				"lines_absent",
				"line_count"
			]
		};
		countComparison = (check) => {
			const given = [
				"equals",
				"at_least",
				"at_most"
			].flatMap((operator) => check[operator] === undefined ? [] : [{
				operator,
				n: check[operator]
			}]);
			return given.length === 1 ? given[0] : undefined;
		};
		isPointerCheck = (check) => check.kind === "value_equals" || check.kind === "value_absent" || check.kind === "text_equals" || check.kind === "text_contains" || check.kind === "member_count";
		isHomePath = (path) => path.split("/").every((segment) => segment !== "" && segment !== "." && segment !== "..");
		ISO_TIMESTAMP = /^\d{4}-\d{2}-\d{2}[T ]\d{2}:\d{2}(?::\d{2}(?:[.,]\d+)?)?(?:Z|[+-]\d{2}:?\d{2})?$/u;
		ASCTIME_TIMESTAMP = /^(?:Mon|Tue|Wed|Thu|Fri|Sat|Sun) (?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) [ 0-3]?\d \d{2}:\d{2}:\d{2} \d{4}$/u;
		isTimestamp = (value) => {
			if (typeof value !== "string") return false;
			const trimmed = value.trim();
			return ISO_TIMESTAMP.test(trimmed) || ASCTIME_TIMESTAMP.test(trimmed);
		};
		expectedValues = (check) => {
			switch (check.kind) {
				case "value_equals":
				case "text_equals":
				case "text_contains": return [check.value];
				case "row_present":
				case "row_absent":
				case "row_count": return Object.values(check.where ?? {});
				default: return [];
			}
		};
		pointerProblem = (check) => {
			if (check.pointer === "") return check.kind === "member_count" ? undefined : "the empty pointer names the whole file; point at the value that changed";
			const syntax = jsonPointerSyntaxProblem(check.pointer);
			if (syntax === "missing-slash") return `pointer ${JSON.stringify(check.pointer)} must start with /`;
			if (syntax === "invalid-escape") return `pointer ${JSON.stringify(check.pointer)} uses an invalid escape; use ~0 or ~1 for ~ or /`;
			return check.kind === "text_contains" && check.normalize_whitespace === true && collapseWhitespace(check.value) === "" ? "text_contains needs a value with more than whitespace in it" : undefined;
		};
		checkProblem = (check) => {
			if (!isHomePath(check.file)) return `file ${JSON.stringify(check.file)} must be a path under the home, such as Documents/todo.txt, without a leading slash, . or .. segments`;
			if (check.kind === "line_count" && check.exact === undefined === (check.contains === undefined)) return "line_count takes exactly one of exact and contains";
			if ((check.kind === "line_count" || check.kind === "row_count" || check.kind === "member_count") && countComparison(check) === undefined) return `${check.kind} takes exactly one of equals, at_least and at_most`;
			const pointed = isPointerCheck(check) ? pointerProblem(check) : undefined;
			if (pointed !== undefined) return pointed;
			if (check.kind === "member_count" && check.matching !== undefined && selectorOf(check.matching) === undefined) return `matching ${JSON.stringify(check.matching)} is not a selector of one or more [KEY=VALUE], [@KEY=VALUE] or [>PATH=VALUE], a PATH of one to three steps`;
			if ((check.kind === "lines_present" || check.kind === "lines_absent") && new Set(check.lines).size !== check.lines.length) return "it lists a line twice";
			if (check.kind === "value_equals" && check.tolerance !== undefined && typeof check.value !== "number") return "tolerance compares numbers, so value must be a number";
			const stamped = expectedValues(check).find(isTimestamp);
			return stamped === undefined ? undefined : `${JSON.stringify(stamped)} looks like a time the app stamps; leave volatile values out of checks`;
		};
		readerProblem = (reader) => {
			if (!isHomePath(reader.file)) return `file ${JSON.stringify(reader.file)} must be a path under the home, such as Documents/poster.xcf, without a leading slash, . or .. segments`;
			return [...reader.argv, reader.stdin ?? ""].some((part) => part.includes("{file}")) ? undefined : `its argv and stdin name no ${READER_FILE_PLACEHOLDER}, the copy of ${reader.file} it reads`;
		};
		readersProblem = (readers, checks) => {
			const ids = readers.map((reader) => reader.id);
			const repeated = firstDuplicateIndex(ids);
			if (repeated !== undefined) return `two readers have the id ${JSON.stringify(ids[repeated])}.`;
			for (const reader of readers) {
				const problem = readerProblem(reader);
				if (problem !== undefined) return `reader ${JSON.stringify(reader.id)}: ${problem}.`;
			}
			for (const check of checks) {
				if (!("reader" in check) || check.reader === undefined) continue;
				const reader = readers.find(({ id }) => id === check.reader);
				if (reader === undefined) return `check ${JSON.stringify(check.id)} names reader ${JSON.stringify(check.reader)}, which the task does not define in readers.`;
				if (check.file !== reader.file) return `check ${JSON.stringify(check.id)} reads ${reader.id}, so its file is ${reader.file}, not ${check.file}.`;
				const kinds = READER_KINDS[reader.output];
				if (!kinds.includes(check.kind)) return `check ${JSON.stringify(check.id)} is ${check.kind}, but reader ${reader.id} reads ${reader.output}, which ${kinds.join(", ").replace(/, (?=[^,]*$)/u, " and ")} check.`;
			}
			const unread = readers.find((reader) => !checks.some((check) => "reader" in check && check.reader === reader.id));
			return unread === undefined ? undefined : `reader ${JSON.stringify(unread.id)} is read by no check; remove it or name it in a check's reader.`;
		};
		screenProblem = (checks, readers) => {
			if (!checks.some(({ kind }) => kind === "screen_judge")) return undefined;
			if (checks.some(({ kind }) => kind !== "screen_judge")) return "a task with screen_judge checks holds only screen_judge checks: they judge state no file shows, so a change a file shows is checked in that file instead.";
			return readers === undefined ? undefined : "a task with screen_judge checks takes no readers.";
		};
		parseDesktopTask = (value) => {
			const parsed = desktopTaskSchema.safeParse(value);
			if (!parsed.success) return err(describeValidationFailure(parsed.error));
			const { name, prompt, checks, readers } = parsed.data;
			if (!isPortableBundleName(name) || name === "smoke") return err(`name ${JSON.stringify(name)} must be a portable bundle name other than smoke: ${PORTABLE_BUNDLE_NAME_CONSTRAINT}.`);
			if (prompt.trim() === "REPLACE: what the user asks to have done in the app, in their own words.") return err("prompt is still the draft's placeholder; write the user's request.");
			const settled = checks.map((check, index) => ({
				...check,
				id: check.id ?? `check-${String(index + 1)}`
			}));
			const ids = settled.map((check) => check.id);
			const repeated = firstDuplicateIndex(ids);
			if (repeated !== undefined) return err(`two checks have the id ${JSON.stringify(ids[repeated])}.`);
			for (const check of settled) {
				const problem = check.kind === "screen_judge" ? undefined : checkProblem(check);
				if (problem !== undefined) return err(`check ${JSON.stringify(check.id)}: ${problem}.`);
			}
			const problem = screenProblem(settled, readers) ?? readersProblem(readers ?? [], settled);
			if (problem !== undefined) return err(problem);
			return ok({
				name,
				prompt: prompt.trim(),
				checks: settled,
				...readers === undefined ? {} : { readers }
			});
		};
	})))();
}

// dist/domain/desktop/attributeRank.js
var isIdentifyingAttribute, VIEW_STATE, isViewStateName, localName, NAME_LIKE, STYLE_NAME, HEX_TOKEN, LONG_TOKEN, isPlaceholder, isRandomCaseId, isGuid, isGeneratedToken, isGeneratedId, isSaveNumberedId, isNameLikeKey, MEASURE, isAutomaticStyle, attributeTier, rankAttributes;
function init_attributeRank() {
	return (init_attributeRank = __esmMin((() => {
		isIdentifyingAttribute = (key) => /^(?:name|id|xid|.+:id)$/iu.test(key);
		VIEW_STATE = /cursor|^select$|selection|selected|current[-_]?(?:layer|frame|view|colou?r|page|tab|tool|index|item|row|column|cell|sheet|slide|object|scene|track)|scroll|zoom|viewport|window|splitter|toplevel|topleft|uidata|namedview|view-?settings|(?:list|tree)-?view|config(?:uration)?-?settings|printer|history|edit(?:ing)?-?(?:time|duration|cycles?)|last-?saved|generator|document-?statistic|preview|thumbnail/iu;
		isViewStateName = (name) => VIEW_STATE.test(name);
		localName = (key) => (key.split(":").at(-1) ?? key).toLowerCase();
		NAME_LIKE = /(?:name|title|label|caption)$/u;
		STYLE_NAME = /(?:style|font|family|class|type)-?name$/u;
		HEX_TOKEN = /^[0-9a-f-]{8,}$/iu;
		LONG_TOKEN = /^(?=.*\d)[A-Za-z0-9+/=_-]{16,}$/u;
		isPlaceholder = (value) => /^\(?(?:null|nil|none|undefined)\)?$/iu.test(value.trim());
		isRandomCaseId = (value) => /^u(?=[^]*[A-Z])(?=[^]*[a-z])[A-Za-z\d]{12}$/u.test(value) && (/\d/u.test(value) || (value.match(/\p{Ll}(?=\p{Lu})|\p{Lu}(?=\p{Ll})/gu)?.length ?? 0) >= 4);
		isGuid = (value) => /^\{?[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}\}?$/iu.test(value);
		isGeneratedToken = (value) => HEX_TOKEN.test(value) || isGuid(value) || LONG_TOKEN.test(value) || isRandomCaseId(value);
		isGeneratedId = (value) => /^[A-Za-z]*[_-]?\d{6,}$/u.test(value) || isGeneratedToken(value);
		isSaveNumberedId = (key, value) => /^(?:xml|draw):id$/iu.test(key) && /^id\d+$/u.test(value);
		isNameLikeKey = (key) => {
			const local = localName(key);
			return NAME_LIKE.test(local) && !STYLE_NAME.test(local);
		};
		MEASURE = /^-?\d+(?:\.\d+)?(?:cm|mm|in|pt|pc|px|em|%)$/u;
		isAutomaticStyle = (key, value) => /style-name$/iu.test(key) && /^[A-Za-z]{1,4}\d+$/u.test(value);
		attributeTier = (key, value) => {
			if (isViewStateName(key) || isAutomaticStyle(key, value) || MEASURE.test(value)) return 3;
			if (isNameLikeKey(key)) return 0;
			if (/\p{L}/u.test(value) && !isGeneratedToken(value)) return 1;
			return /^-?\d{1,5}$/u.test(value) ? 2 : 3;
		};
		rankAttributes = (entries) => entries.map((entry) => ({
			...entry,
			tier: attributeTier(entry.key, entry.value)
		})).toSorted((left, right) => left.tier - right.tier);
	})))();
}

// dist/domain/desktop/viewPointer.js
var xmlParentPointer, lastSelectorOf, INDEX, isXmlElement, elementText, fieldOf, textWithoutStamps, conditionText, elementHolds, holdsInside, selects, selectorTest, locatePointer, readsChild, SHARED, normalSelector, selectedMembers, memberLookup, resolvePointer;
function init_viewPointer() {
	return (init_viewPointer = __esmMin((() => {
		init_appendToMapList();
		init_jsonPointer();
		init_appTask();
		init_viewSelector();
		init_isRecord();
		xmlParentPointer = (pointer) => /^(?<parent>.+)\/children\/[^/]+$/u.exec(pointer)?.groups?.parent;
		lastSelectorOf = (pointer) => selectorOf(unescapeJsonPointerToken(pointer.slice(pointer.lastIndexOf("/") + 1))) ?? [];
		INDEX = /^(?:0|[1-9][0-9]*)$/u;
		isXmlElement = (value) => isRecord(value) && typeof value.name === "string" && isRecord(value.attributes) && Array.isArray(value.children);
		elementText = (element, attribute) => {
			const parts = [];
			const pending = [element];
			for (let node = pending.pop(); node !== undefined; node = pending.pop()) if (typeof node === "string") {
				if (attribute === undefined) parts.push(node);
			} else if (isXmlElement(node)) {
				const value = attribute === undefined ? undefined : ownField(node.attributes, attribute);
				if (typeof value === "string") parts.push(value);
				for (let index = node.children.length - 1; index >= 0; index -= 1) pending.push(node.children[index] ?? null);
			}
			return parts.join("");
		};
		fieldOf = (member, { prefix, key }) => {
			if (!isRecord(member) || prefix === ">") return undefined;
			const fields = prefix === "@" ? ownField(member, "attributes") : member;
			const value = isRecord(fields) ? ownField(fields, key) : undefined;
			return typeof value === "string" ? value : undefined;
		};
		textWithoutStamps = (node) => {
			if (typeof node === "string") return isTimestamp(node) ? "" : node;
			if (!isRecord(node) || !Array.isArray(node.children)) return "";
			return node.children.map((child) => textWithoutStamps(child)).join("");
		};
		conditionText = (child) => {
			const plain = collapseWhitespace(textWithoutStamps(child));
			return plain === "" ? collapseWhitespace(elementText(child)) : plain;
		};
		elementHolds = (element, steps, value) => {
			const [step = "", ...rest] = steps;
			const at = rest.length === 0 ? step.indexOf("@") : -1;
			const name = at < 0 ? step : step.slice(0, at);
			return element.children.some((child) => isXmlElement(child) && child.name === name && (rest.length > 0 ? elementHolds(child, rest, value) : at < 0 ? conditionText(child) === value : ownField(child.attributes, step.slice(at + 1)) === value));
		};
		holdsInside = (member, { key, value }, format) => {
			const steps = insideSteps(key) ?? [];
			if (format === "xml") return isXmlElement(member) && (steps.length === 1 && steps[0] === "text()" ? collapseWhitespace(elementText(member)) === value : elementHolds(member, steps, value));
			let found = member;
			for (const step of steps) found = isRecord(found) ? ownField(found, step) : undefined;
			return found === value;
		};
		selects = (member, conditions, format) => isRecord(member) && conditions.every((condition) => condition.prefix === ">" ? holdsInside(member, condition, format) : fieldOf(member, condition) === condition.value);
		selectorTest = (selector, format) => {
			const conditions = selectorOf(selector);
			return conditions === undefined ? undefined : (member) => selects(member, conditions, format);
		};
		locatePointer = (view, pointer, format) => {
			if (pointer === "") return {
				kind: "value",
				value: view,
				searched: [],
				byPosition: []
			};
			let current = view;
			let currentFormat = format;
			const segments = pointer.slice(1).split("/");
			const steps = {
				searched: [],
				byPosition: []
			};
			for (const [position, segment] of segments.entries()) {
				const token = unescapeJsonPointerToken(segment);
				if (Array.isArray(current)) {
					const array = segments.slice(0, position).map((part) => `/${part}`).join("");
					if (INDEX.test(token)) {
						const index = Number(token);
						if (index >= current.length) return {
							kind: "none",
							...steps
						};
						const member = current[index] ?? null;
						if (typeof member === "object" && member !== null) steps.byPosition.push(array);
						current = member;
						continue;
					}
					const conditions = selectorOf(token);
					if (conditions === undefined) return bracketed(token) ? {
						kind: "unresolved",
						problem: `${token} is not a selector of the form [KEY=VALUE]`,
						...steps
					} : {
						kind: "none",
						...steps
					};
					steps.searched.push(array);
					const matched = current.filter((item) => selects(item, conditions, currentFormat));
					if (matched.length > 1) return {
						kind: "unresolved",
						problem: `${token} matches ${String(matched.length)} members, not one`,
						...steps
					};
					if (matched.length === 0) {
						const reason = `${token} matches no member`;
						return position === segments.length - 1 ? {
							kind: "none",
							reason,
							...steps
						} : {
							kind: "unresolved",
							problem: reason,
							...steps
						};
					}
					current = matched[0] ?? null;
				} else if (isRecord(current) && Object.hasOwn(current, token)) {
					if (format === "zip" && position === 2 && segments[0] === "entries" && token === "view") currentFormat = typeof current.format === "string" ? current.format : undefined;
					current = current[token] ?? null;
				} else return {
					kind: "none",
					...steps
				};
			}
			return {
				kind: "value",
				value: current,
				...steps
			};
		};
		readsChild = ({ prefix }) => prefix === ">";
		SHARED = Symbol("shared");
		normalSelector = (conditions) => {
			const byField = new Map();
			for (const condition of conditions) {
				const field = `${condition.prefix}${condition.key}`;
				const seen = byField.get(field);
				if (seen !== undefined && seen.value !== condition.value) return undefined;
				byField.set(field, condition);
			}
			return [...byField.keys()].sort().flatMap((field) => byField.get(field) ?? []);
		};
		selectedMembers = (items, tokens, format) => {
			const selected = new Map();
			const groups = new Map();
			for (const token of [...tokens]) {
				if (INDEX.test(token)) continue;
				const parsed = selectorOf(token);
				if (parsed === undefined) continue;
				if (parsed.some(readsChild)) {
					const matched = items.filter((item) => selects(item, parsed, format));
					if (matched.length === 1) selected.set(token, matched[0] ?? null);
					continue;
				}
				const conditions = normalSelector(parsed);
				if (conditions === undefined) continue;
				const fields = JSON.stringify(conditions.map(({ prefix, key }) => [prefix, key]));
				const values = JSON.stringify(conditions.map(({ value }) => value));
				const group = groups.get(fields) ?? {
					conditions,
					wanted: new Map()
				};
				groups.set(fields, group);
				appendToMapList(group.wanted, values, token);
			}
			for (const { conditions, wanted } of groups.values()) {
				const found = new Map();
				for (const item of items) {
					const values = conditions.map((condition) => fieldOf(item, condition));
					if (values.some((value) => value === undefined)) continue;
					const key = JSON.stringify(values);
					if (wanted.has(key)) found.set(key, found.has(key) ? SHARED : item);
				}
				for (const [key, member] of found) if (member !== SHARED) for (const token of wanted.get(key) ?? []) selected.set(token, member);
			}
			return selected;
		};
		memberLookup = (value, tokens, format) => {
			if (!Array.isArray(value)) return (token) => isRecord(value) ? ownField(value, token) : undefined;
			const selected = selectedMembers(value, tokens, format);
			return (token) => INDEX.test(token) ? value[Number(token)] : selected.get(token);
		};
		resolvePointer = (view, pointer, format) => {
			const located = locatePointer(view, pointer, format);
			return located.kind === "value" ? located.value : undefined;
		};
	})))();
}

// dist/domain/desktop/zipView.js
var UNREADABLE_ZIP, DAMAGED_ZIP_ENTRY, zipEntryRefusal, unreadZipEntry, entryView, zipEntry, zipView, viewIsCut, entryLeavesOut, zipLeavesOut, zipEntryAt, zipEntryFormatAt, entryWithoutView, viewlessEntryAt, zipLeavesOutAt, zipArrayLeavesOut;
function init_zipView() {
	return (init_zipView = __esmMin((() => {
		init_result();
		init_stateFormats();
		init_viewPointer();
		init_desktopViewPolicy();
		init_isRecord();
		init_sha256Hex();
		UNREADABLE_ZIP = "not a readable zip archive";
		DAMAGED_ZIP_ENTRY = "its compressed data is damaged";
		zipEntryRefusal = (header, spent, policy = DESKTOP_VIEW_DEFAULTS) => {
			if (header.encrypted) return "encrypted, so it is not read";
			if (header.method !== 0 && header.method !== 8) return `compressed with method ${String(header.method)}, which the view does not read`;
			if (header.size > policy.zip_entry_bytes) return `larger than the ${desktopViewByteDisplay(policy.zip_entry_bytes)} an entry's view reads`;
			if (header.size > policy.zip_ratio * header.compressedSize) return `expands more than ${String(policy.zip_ratio)} times, so it is not read`;
			if (spent + header.size > policy.zip_bytes) return `past the ${desktopViewByteDisplay(policy.zip_bytes)} read from one archive`;
			return undefined;
		};
		unreadZipEntry = (header, error) => ({
			name: header.name,
			size: header.size,
			sha256: null,
			format: null,
			view: null,
			view_error: error
		});
		entryView = (format, bytes, policy) => {
			if (isTextualFormat(format)) return textualView(format, bytes, policy);
			switch (format) {
				case "sqlite": return err("a SQLite database inside an archive is not read");
				case "dconf": return err("a dconf database inside an archive is not read");
				case "zip": return err("an archive inside an archive is not read");
				case "binary": return ok(null);
			}
		};
		zipEntry = (header, bytes, policy = DESKTOP_VIEW_DEFAULTS) => {
			const format = detectStateFormat(header.name, bytes, policy);
			const read = entryView(format, bytes, policy);
			return {
				name: header.name,
				size: header.size,
				sha256: sha256Hex(bytes),
				format,
				view: read.ok ? read.value : null,
				view_error: read.ok ? null : read.error
			};
		};
		zipView = (entries, count) => ({
			entries: [...entries],
			entry_count: count,
			truncated: count > entries.length
		});
		viewIsCut = (view) => isRecord(view) && view.truncated === true;
		entryLeavesOut = (entry) => isRecord(entry) && (typeof entry.view_error === "string" || (entry.format === "text" || entry.format === "xml") && viewIsCut(entry.view));
		zipLeavesOut = (view) => isRecord(view) && (view.truncated === true || Array.isArray(view.entries) && view.entries.some(entryLeavesOut));
		zipEntryAt = (view, pointer) => {
			const [first, second] = pointer.slice(1).split("/");
			if (first !== "entries" || second === undefined) return undefined;
			const entry = locatePointer(view, `/entries/${second}`, "zip");
			if (entry.kind !== "value") return "none";
			return isRecord(entry.value) ? entry.value : undefined;
		};
		zipEntryFormatAt = (view, pointer) => {
			const entry = zipEntryAt(view, pointer);
			return typeof entry === "object" && typeof entry.format === "string" ? entry.format : undefined;
		};
		entryWithoutView = (entry) => {
			if (typeof entry.view_error === "string") return `has no view: ${entry.view_error}`;
			if (entry.format === "binary") return "is binary and has no view";
			return typeof entry.format === "string" && isTextualFormat(entry.format) ? undefined : "has no view";
		};
		viewlessEntryAt = (view, pointer) => {
			const entry = zipEntryAt(view, pointer);
			if (typeof entry !== "object" || pointer.split("/")[3] !== "view") return undefined;
			const reason = entryWithoutView(entry);
			return reason === undefined ? undefined : {
				name: typeof entry.name === "string" ? entry.name : "",
				reason,
				unread: typeof entry.view_error === "string"
			};
		};
		zipLeavesOutAt = (view, pointer) => {
			const entry = zipEntryAt(view, pointer);
			if (entry === undefined) return zipLeavesOut(view);
			return entry === "none" ? viewIsCut(view) : entryLeavesOut(entry);
		};
		zipArrayLeavesOut = (view, array) => array === "/entries" ? viewIsCut(view) : zipLeavesOutAt(view, array);
	})))();
}

// dist/domain/desktop/positionalKeys.js
var tagKey, attributesByTag, sequenceStarts, aloneBy, shifted, memberPositionKeys, isPositionalKey, numberedInOrder;
function init_positionalKeys() {
	return (init_positionalKeys = __esmMin((() => {
		init_appendToMapList();
		init_attributeRank();
		init_isRecord();
		tagKey = (tag, key) => `${tag}\u0000${key}`;
		attributesByTag = (items) => {
			const byTag = new Map();
			for (const item of items) {
				if (!isRecord(item) || typeof item.name !== "string") continue;
				const attributes = isRecord(item.attributes) ? item.attributes : {};
				const strings = Object.fromEntries(Object.entries(attributes).filter((entry) => typeof entry[1] === "string"));
				appendToMapList(byTag, item.name, strings);
			}
			return byTag;
		};
		sequenceStarts = (members) => {
			const starts = new Map();
			for (const [key, start] of Object.entries(members[0] ?? {})) {
				if (start !== "0" && start !== "1" || !isIdentifyingAttribute(key)) continue;
				const offset = Number(start);
				if (members.every((member, index) => member[key] === String(offset + index))) starts.set(key, start);
			}
			return starts;
		};
		aloneBy = (members, other) => {
			const indexes = new Map();
			for (const [index, member] of members.entries()) {
				const value = member[other];
				if (value !== undefined) indexes.set(value, indexes.has(value) ? -1 : index);
			}
			for (const [value, index] of indexes) if (index === -1) indexes.delete(value);
			return indexes;
		};
		shifted = (newer, older, key) => {
			const change = newer.length - older.length;
			if (change === 0) return false;
			const others = new Set([...newer, ...older].flatMap((member) => Object.keys(member)));
			others.delete(key);
			const moves = new Map();
			for (const other of others) {
				const before = aloneBy(older, other);
				for (const [value, index] of aloneBy(newer, other)) {
					const old = before.get(value);
					if (old === undefined) continue;
					const move = Number(newer[index]?.[key]) - Number(older[old]?.[key]);
					if ((moves.get(old) ?? move) !== move) return false;
					moves.set(old, move);
				}
			}
			let reached = 0;
			for (const [, move] of [...moves].toSorted(([left], [right]) => left - right)) {
				const size = Math.sign(change) * move;
				if (size < reached || size > Math.abs(change)) return false;
				reached = size;
			}
			return reached > 0;
		};
		memberPositionKeys = (newer, older) => {
			const before = attributesByTag(older);
			const positional = new Set();
			const saved = new Set();
			for (const [tag, members] of attributesByTag(newer)) {
				const old = before.get(tag) ?? [];
				if (old.length === members.length) continue;
				const oldStarts = sequenceStarts(old);
				for (const [key, start] of sequenceStarts(members)) {
					const oldStart = oldStarts.get(key);
					if (oldStart === undefined) continue;
					if (start === "0" && oldStart === "0") saved.add(tagKey(tag, key));
					if (shifted(members, old, key)) positional.add(tagKey(tag, key));
				}
			}
			return {
				positional,
				saved
			};
		};
		isPositionalKey = (keys, tag, key) => keys.has(tagKey(tag, key));
		numberedInOrder = (members, tag, key) => {
			const numbers = (attributesByTag(members).get(tag) ?? []).map((attributes) => Number(/(?<n>\d+)\D*$/u.exec(attributes[key] ?? "")?.groups?.n ?? Number.NaN));
			const [first, second] = numbers;
			if (first === undefined || second === undefined) return false;
			const step = second - first;
			return Math.abs(step) === 1 && numbers.every((number, index) => number === first + step * index);
		};
	})))();
}

// dist/domain/desktop/selectorCandidates.js
var attributesOf, MAX_PAIRED, condition, pairSuffix, MAX_CHILD_TEXT, shortText, stepTag, elementsOf, childTexts, spelledInside, childConditions, childIdConditions, childCandidates, partnersOf, countUnspelledPairs, keptIdentifier, holdsChildren, holdingCondition;
function init_selectorCandidates() {
	return (init_selectorCandidates = __esmMin((() => {
		init_appTask();
		init_attributeRank();
		init_viewSelector();
		init_isRecord();
		attributesOf = (member) => {
			const attributes = isRecord(member) ? ownField(member, "attributes") : undefined;
			return isRecord(attributes) ? attributes : {};
		};
		MAX_PAIRED = 6;
		condition = ({ key, value }) => spellCondition({
			prefix: "@",
			key,
			value
		});
		pairSuffix = (first, second) => first.key < second.key ? `${condition(first)}${condition(second)}` : `${condition(second)}${condition(first)}`;
		MAX_CHILD_TEXT = 64;
		shortText = (element) => {
			let text = "";
			let space = false;
			/** Add a text node's characters, collapsed; false once the text is past the limit, read no further. */
			const append = (node) => {
				for (const character of node) if (" 	\r\n".includes(character)) space = text !== "";
				else {
					text += `${space ? " " : ""}${character}`;
					space = false;
					if (text.length > MAX_CHILD_TEXT) return false;
				}
				return true;
			};
			const pending = [element];
			for (let node = pending.pop(); node !== undefined; node = pending.pop()) if (typeof node === "string") {
				if (isTimestamp(node)) continue;
				if (!append(node)) return undefined;
			} else if (isRecord(node) && Array.isArray(node.children)) for (let index = node.children.length - 1; index >= 0; index -= 1) pending.push(node.children[index] ?? null);
			return text;
		};
		stepTag = (tag) => typeof tag === "string" && tag !== "" && !/[=[\]/@]/u.test(tag);
		elementsOf = (member) => {
			const children = isRecord(member) ? ownField(member, "children") : undefined;
			return Array.isArray(children) ? children.filter(isRecord) : [];
		};
		childTexts = (children) => children.flatMap((child) => {
			const key = ownField(child, "name");
			if (!stepTag(key)) return [];
			const value = shortText(child);
			return value !== undefined && /[\p{L}\d]/u.test(value) && !value.includes("][") && !isTimestamp(value) && !isGeneratedId(value) && !isPlaceholder(value) && !/\d{10}/u.test(value) ? [{
				key,
				value,
				joined: elementsOf(child).length > 0
			}] : [];
		});
		spelledInside = (found) => rankAttributes(found).map(({ key, value }) => spellCondition({
			prefix: ">",
			key,
			value
		}));
		childConditions = (member) => [...new Set(spelledInside(childTexts(elementsOf(member))))];
		childIdConditions = (children) => children.flatMap((child) => {
			const tag = ownField(child, "name");
			const attributes = ownField(child, "attributes");
			return stepTag(tag) && isRecord(attributes) ? Object.entries(attributes).flatMap(([key, value]) => typeof value === "string" && isIdentifyingAttribute(key) && !/[=[\]/@]/u.test(key) && /[\p{L}\d]/u.test(value) && !value.includes("][") && !isTimestamp(value) && !isPlaceholder(value) && !isGeneratedId(value) && !isGuid(value) && !isSaveNumberedId(key, value) ? [spellCondition({
				prefix: ">",
				key: `${tag}@${key}`,
				value
			})] : []) : [];
		});
		childCandidates = (member) => {
			const children = elementsOf(member);
			const texts = childTexts(children);
			return [...new Set([
				...spelledInside(texts.filter(({ joined }) => !joined)),
				...childIdConditions(children),
				...spelledInside(texts.filter(({ joined }) => joined))
			])];
		};
		partnersOf = (versions) => {
			const unpaired = new Map();
			for (const { candidates } of versions) for (const member of candidates) {
				if (member === undefined || member.pairable.length <= 6) continue;
				const keys = unpaired.get(member.number) ?? new Set();
				unpaired.set(member.number, keys);
				for (const key of member.pairable.slice(6)) keys.add(key);
			}
			const partners = new Map();
			for (const { candidates } of versions) for (const member of candidates) {
				const keys = member && unpaired.get(member.number);
				if (member === undefined || keys === undefined) continue;
				const paired = member.pairable.slice(0, 6);
				for (const key of paired.filter((pairs) => keys.has(pairs))) {
					const byKey = partners.get(member.number) ?? new Map();
					partners.set(member.number, byKey);
					const others = byKey.get(key) ?? new Set();
					byKey.set(key, others);
					for (const other of paired.filter((other) => other !== key)) others.add(other);
				}
			}
			return partners;
		};
		countUnspelledPairs = (versions) => {
			const partners = partnersOf(versions);
			if (partners.size === 0) return;
			const spelled = (id) => versions.some(({ counts }) => counts.has(id));
			for (const { members, candidates, counts } of versions) candidates.forEach((member, index) => {
				const item = members[index];
				const attributes = isRecord(item) ? ownField(item, "attributes") : undefined;
				const byKey = member && partners.get(member.number);
				if (member === undefined || byKey === undefined || !isRecord(attributes)) return;
				const unpaired = member.pairable.slice(6);
				const past = new Set(unpaired);
				for (const key of unpaired) for (const other of byKey.get(key) ?? []) {
					const [left, right] = [ownField(attributes, key), ownField(attributes, other)];
					if (typeof left !== "string" || typeof right !== "string" || past.has(other) && other < key) continue;
					const id = `${String(member.number)}${pairSuffix({
						key,
						value: left
					}, {
						key: other,
						value: right
					})}`;
					if (spelled(id)) counts.set(id, (counts.get(id) ?? 0) + 1);
				}
			});
		};
		keptIdentifier = (after, before, name) => {
			const value = after[name];
			return typeof value === "string" && value === before[name] && !/[=[\]]/u.test(name) && !value.includes("][") && !isTimestamp(value) ? condition({
				key: name,
				value
			}) : undefined;
		};
		holdsChildren = (member, nested) => {
			const children = isRecord(member) ? ownField(member, "children") : undefined;
			if (!Array.isArray(children) || children.some((child) => typeof child === "string" && child.trim() !== "")) return false;
			if (nested) return children.some((child) => isRecord(child));
			const tags = children.flatMap((child) => {
				const tag = isRecord(child) ? ownField(child, "name") : undefined;
				return typeof tag === "string" ? [tag] : [];
			});
			return new Set(tags).size < tags.length;
		};
		holdingCondition = (newer, older, nested = false) => {
			if (!holdsChildren(newer, nested)) return undefined;
			const [after, before] = [attributesOf(newer), attributesOf(older)];
			const identifiers = Object.keys(after).filter(isIdentifyingAttribute);
			if (!nested && identifiers.length === 0) return undefined;
			const named = (key) => key.toLowerCase() === "name";
			const theirs = new Set(childConditions(older));
			const children = childConditions(newer).filter((spelled) => theirs.has(spelled) && (!nested || isNameLikeKey(selectorOf(spelled)?.[0]?.key ?? "")));
			const kept = (keys) => keys.flatMap((key) => keptIdentifier(after, before, key) ?? [])[0];
			return kept(identifiers.filter((key) => !named(key))) ?? children[0] ?? kept(identifiers.filter(named));
		};
	})))();
}

// dist/domain/desktop/jsonRecordPairing.js
var ID_FIELD, isRecordIdField, OWN_ID, KIND_FIELD, MAX_NAME, MAX_TALLIES, namesEach, stringAt, isName, namePath, kindOf, tally, spellName, nameOf, pairRecordsById;
function init_jsonRecordPairing() {
	return (init_jsonRecordPairing = __esmMin((() => {
		init_unicodeCodePointOrder();
		init_appTask();
		init_attributeRank();
		init_viewSelector();
		init_isRecord();
		ID_FIELD = /^(?:_?id|uid|uuid|guid|key)$|[_-]id$|[a-z]Id$/u;
		isRecordIdField = (field) => ID_FIELD.test(field) && !/^[@>]|[=[\]]/u.test(field);
		OWN_ID = [
			"uid",
			"uuid",
			"guid",
			"id",
			"_id",
			"key"
		];
		KIND_FIELD = /^(?:type|kind|format|category)$/iu;
		MAX_NAME = 64;
		MAX_TALLIES = 64;
		namesEach = (members, key) => {
			const values = members.map((member) => isRecord(member) ? member[key] : undefined);
			return values.every((value) => typeof value === "string" && value !== "" && !value.includes("][")) && new Set(values).size === values.length;
		};
		stringAt = (record, path) => {
			let found = record;
			for (const key of path) found = isRecord(found) ? ownField(found, key) : undefined;
			return typeof found === "string" ? found : undefined;
		};
		isName = (value) => value.length <= MAX_NAME && /[\p{L}\d]/u.test(value) && !value.includes("][") && !isTimestamp(value) && !isGeneratedId(value) && !isPlaceholder(value);
		namePath = (record, names) => {
			let level = [{
				path: [],
				fields: record
			}];
			for (let depth = 0; depth < 3; depth += 1) {
				const next = [];
				for (const { path, fields } of level) for (const [key, value] of Object.entries(fields)) if (key === "" || /[=[\]/]/u.test(key)) continue;
				else if (isRecord(value)) next.push({
					path: [...path, key],
					fields: value
				});
				else if (typeof value === "string" && isNameLikeKey(key) && isName(value) && names([...path, key])) return [...path, key];
				level = next;
			}
			return undefined;
		};
		kindOf = (record) => Object.keys(record).find((key) => {
			const value = record[key];
			return KIND_FIELD.test(key) && typeof value === "string" && !value.includes("][");
		});
		tally = (members) => {
			const counted = new Map();
			return (kind, path, of) => {
				const held = (member) => {
					const name = stringAt(member, path);
					const sort = kind === undefined ? "" : stringAt(member, [kind]);
					return name === undefined || sort === undefined ? undefined : compositeKey([sort, name]);
				};
				const id = JSON.stringify([kind ?? null, path]);
				let counts = counted.get(id);
				if (counts === undefined) {
					if (counted.size >= MAX_TALLIES) return undefined;
					counts = new Map();
					for (const member of members) {
						const at = held(member);
						if (at !== undefined) counts.set(at, (counts.get(at) ?? 0) + 1);
					}
					counted.set(id, counts);
				}
				const at = held(of);
				return at === undefined ? 0 : counts.get(at) ?? 0;
			};
		};
		spellName = (record, kind, path) => {
			const value = stringAt(record, path);
			if (value === undefined) return undefined;
			const key = path.join("/");
			const prefix = path.length === 1 && !/^[@>]/u.test(key) ? "" : ">";
			const sort = kind === undefined ? "" : spellCondition({
				prefix: "",
				key: kind,
				value: stringAt(record, [kind]) ?? ""
			});
			return `${sort}${spellCondition({
				prefix,
				key,
				value
			})}`;
		};
		nameOf = (record, here, there, partner) => {
			if (!isRecord(record) || partner !== undefined && !isRecord(partner)) return undefined;
			const kind = kindOf(record);
			const path = namePath(record, partner === undefined ? (at) => here(kind, at, record) === 1 && there(kind, at, record) === 0 : (at) => (kind === undefined || stringAt(record, [kind]) === stringAt(partner, [kind])) && stringAt(record, at) === stringAt(partner, at) && here(kind, at, record) === 1 && there(kind, at, partner) === 1);
			return path === undefined ? undefined : spellName(record, kind, path);
		};
		pairRecordsById = (newer, older) => {
			const [first] = [...newer, ...older];
			if (!isRecord(first) || ![...newer, ...older].every(isRecord)) return undefined;
			const key = Object.keys(first ?? {}).filter((field) => isRecordIdField(field) && namesEach(newer, field) && namesEach(older, field)).toSorted((left, right) => {
				const rank = (field) => {
					const own = OWN_ID.indexOf(field.toLowerCase());
					return own < 0 ? OWN_ID.length : own;
				};
				return rank(left) - rank(right);
			})[0];
			if (key === undefined) return undefined;
			const idOf = (member) => isRecord(member) ? String(member[key]) : "";
			const counts = {
				newer: tally(newer),
				older: tally(older)
			};
			const olderById = new Map(older.map((member, index) => [idOf(member), index]));
			const olderPartners = Array(older.length).fill(undefined);
			const newerPartners = newer.map((member, index) => {
				const partner = olderById.get(idOf(member));
				if (partner !== undefined) olderPartners[partner] = index;
				return partner;
			});
			const idKey = (member) => `[${key}=${idOf(member)}]`;
			const generatedSelectors = new Set();
			const newerKeys = newer.map((member, index) => {
				const partner = newerPartners[index];
				if (!isGeneratedId(idOf(member))) return idKey(member);
				if (partner !== undefined) return nameOf(member, counts.newer, counts.older, older[partner] ?? null) ?? idKey(member);
				const selector = nameOf(member, counts.newer, counts.older) ?? String(index);
				generatedSelectors.add(selector);
				return selector;
			});
			const olderKeys = older.map((member, index) => {
				const partner = olderPartners[index];
				if (partner !== undefined) return newerKeys[partner] ?? idKey(member);
				return isGeneratedId(idOf(member)) ? nameOf(member, counts.older, counts.newer) ?? String(index) : idKey(member);
			});
			return {
				newer: {
					keys: newerKeys,
					partners: newerPartners
				},
				older: {
					keys: olderKeys,
					partners: olderPartners
				},
				generatedIds: {
					field: key,
					selectors: generatedSelectors
				}
			};
		};
	})))();
}

// dist/domain/desktop/memberPairing.js
var selectable, attributeName, pairsOf, candidatesOf, pairingOrder, selectorAt, countIds, placesOf, renamedAttribute, renameKeys, pairRenamed, holdsTagOnly, pluralOf, holdTagOnly, pairElements, pairMembers, pairedAtSeed;
function init_memberPairing() {
	return (init_memberPairing = __esmMin((() => {
		init_jsonPointer();
		init_appTask();
		init_attributeRank();
		init_positionalKeys();
		init_selectorCandidates();
		init_jsonRecordPairing();
		init_viewPointer();
		init_viewSelector();
		init_isRecord();
		selectable = (value) => !value.includes("][") && !isTimestamp(value) && !isPlaceholder(value);
		attributeName = (key) => key !== "" && !/[=[\]]/u.test(key);
		pairsOf = (paired) => paired.flatMap((first, index) => paired.slice(index + 1).map((second) => ({
			tier: first.tier + second.tier,
			suffix: pairSuffix(first, second)
		}))).toSorted((left, right) => left.tier - right.tier).map(({ suffix }) => suffix);
		candidatesOf = (member, names, positional, saved, json = false) => {
			if (!isRecord(member)) return undefined;
			const name = ownField(member, "name");
			if (typeof name !== "string" || !selectable(name)) return undefined;
			const attributes = json ? [] : Object.entries(attributesOf(member));
			const usable = attributes.flatMap(([key, value]) => typeof value === "string" && attributeName(key) && selectable(value) && !isPositionalKey(positional, name, key) ? [{
				key,
				value
			}] : []);
			const children = json ? [] : childCandidates(member);
			const placed = children.length === 0 ? [] : usable.filter(({ key }) => isIdentifyingAttribute(key) && isPositionalKey(saved, name, key));
			const numbered = usable.filter(({ key, value }) => isSaveNumberedId(key, value));
			const reserved = new Set([...placed, ...numbered]);
			const generated = usable.filter((field) => !reserved.has(field) && (isIdentifyingAttribute(field.key) && isGeneratedId(field.value) || isGuid(field.value)));
			const generatedFields = new Set(generated);
			const identities = usable.filter((field) => isIdentifyingAttribute(field.key) && !generatedFields.has(field) && !reserved.has(field));
			const named = (key) => key.toLowerCase() === "name";
			const ranked = [...rankAttributes(usable.filter((field) => !isIdentifyingAttribute(field.key) && !generatedFields.has(field))), ...numbered.map((field) => ({
				...field,
				tier: 3
			}))];
			const pairable = ranked.filter(({ tier }) => tier < 3);
			const suffixes = [
				"",
				...[
					...identities.filter(({ key }) => named(key)),
					...identities.filter(({ key }) => !named(key)),
					...pairable
				].map(condition),
				...pairsOf(pairable.slice(0, 6)),
				...ranked.filter(({ tier }) => tier === 3).map(condition)
			];
			suffixes.push(...children, ...placed.map(condition), ...generated.map(condition));
			const number = names.get(name) ?? names.size;
			names.set(name, number);
			const ids = suffixes.map((suffix) => `${String(number)}${suffix}`);
			const choosable = identities.length > 0 ? identities.length + 1 : suffixes.length;
			return {
				name,
				number,
				ids,
				choosable,
				byChild: suffixes.length - children.length - placed.length - generated.length,
				identified: identities.length + 1,
				generated: generated.length,
				pairable: pairable.map(({ key }) => key)
			};
		};
		pairingOrder = ({ ids, choosable, identified, generated }) => {
			const last = ids.length - generated;
			const ranks = Array.from({ length: ids.length }, (_, at) => at);
			return [
				...ranks.slice(0, Math.min(identified, choosable)),
				...ranks.slice(last),
				...ranks.slice(Math.min(identified, choosable), Math.min(choosable, last))
			];
		};
		selectorAt = ({ name, number, ids }, index) => `[name=${name}]${(ids[index] ?? "").slice(String(number).length)}`;
		countIds = (members) => {
			const counts = new Map();
			for (const candidates of members) for (const id of candidates?.ids ?? []) counts.set(id, (counts.get(id) ?? 0) + 1);
			return counts;
		};
		placesOf = (members) => {
			const seen = new Map();
			return members.map((member) => {
				const name = isRecord(member) ? ownField(member, "name") : undefined;
				if (typeof name !== "string") return undefined;
				const before = seen.get(name) ?? 0;
				seen.set(name, before + 1);
				return `${String(before)}^@${name}`;
			});
		};
		renamedAttribute = (newer, older) => {
			if (!isRecord(newer) || !isRecord(older)) return undefined;
			const [after, before] = [ownField(newer, "attributes"), ownField(older, "attributes")];
			if (ownField(newer, "name") !== ownField(older, "name") || !isRecord(after) || !isRecord(before)) return undefined;
			const keys = Object.keys(after);
			const changed = keys.filter((key) => ownField(before, key) !== after[key]);
			const [key] = changed;
			return keys.length === Object.keys(before).length && changed.length === 1 && key !== undefined && Object.hasOwn(before, key) && isIdentifyingAttribute(key) && JSON.stringify(ownField(newer, "children")) === JSON.stringify(ownField(older, "children")) ? {
				key,
				before: before[key],
				after: after[key]
			} : undefined;
		};
		renameKeys = (sides, candidates, id, { key, after, before }) => {
			const { newer, older } = sides;
			const paired = selectorOf(id.slice(String(candidates.number).length))?.[0]?.key;
			if (paired === undefined || !numberedInOrder(newer.members, candidates.name, paired) || !numberedInOrder(older.members, candidates.name, paired)) return undefined;
			const spelled = (side, value) => {
				const suffix = typeof value === "string" ? condition({
					key,
					value
				}) : "";
				return suffix !== "" && side.counts.get(`${String(candidates.number)}${suffix}`) === 1 ? `[name=${candidates.name}]${suffix}` : undefined;
			};
			const [mine, theirs] = [spelled(newer, after), spelled(older, before)];
			return mine === undefined || theirs === undefined ? undefined : {
				newer: mine,
				older: theirs
			};
		};
		pairRenamed = (newer, older) => {
			const unpaired = new Map();
			placesOf(older.members).forEach((place, index) => {
				if (place !== undefined && older.partners[index] === undefined) unpaired.set(place, index);
			});
			placesOf(newer.members).forEach((place, index) => {
				const match = place === undefined ? undefined : unpaired.get(place);
				const candidates = newer.candidates[index];
				const theirs = match === undefined ? undefined : older.candidates[match];
				if (match === undefined || candidates === undefined || theirs === undefined || newer.partners[index] !== undefined) return;
				const attribute = renamedAttribute(newer.members[index] ?? null, older.members[match] ?? null);
				if (attribute === undefined) return;
				const at = candidates.ids.findIndex((id, position) => position >= candidates.choosable && newer.counts.get(id) === 1 && older.counts.get(id) === 1 && theirs.ids.includes(id));
				if (at < 0) return;
				const keys = renameKeys({
					newer,
					older
				}, candidates, candidates.ids[at] ?? "", attribute);
				newer.keys[index] = keys?.newer ?? selectorAt(candidates, at);
				older.keys[match] = keys?.older ?? selectorAt(candidates, at);
				newer.partners[index] = match;
				older.partners[match] = index;
			});
		};
		holdsTagOnly = (list) => {
			const owner = selectorOf(unescapeJsonPointerToken(list.split("/").at(-2) ?? ""))?.find(({ prefix, key }) => prefix === "" && key === "name")?.value;
			return {
				root: /(?:^|\/)root\/children$/u.test(list),
				...owner === undefined ? {} : { owner }
			};
		};
		pluralOf = (owner, tag) => {
			const [list, one] = [owner?.toLowerCase() ?? "", tag.toLowerCase()];
			return list === `${one}s` || list === `${one}es` || one.endsWith("y") && list === `${one.slice(0, -1)}ies`;
		};
		holdTagOnly = (newer, older, place) => {
			newer.partners.forEach((match, index) => {
				const candidates = newer.candidates[index];
				const deep = candidates !== undefined && pluralOf(place.owner, candidates.name);
				if (match === undefined || candidates === undefined || newer.keys[index] !== `[name=${candidates.name}]` || !place.root && !deep) return;
				const held = holdingCondition(newer.members[index] ?? null, older.members[match] ?? null, !place.root);
				if (held !== undefined) newer.keys[index] = older.keys[match] = `[name=${candidates.name}]${held}`;
			});
		};
		pairElements = (newer, older, place, json = false) => {
			const names = new Map();
			const { positional, saved } = memberPositionKeys(newer, older);
			const prepare = (members) => {
				const candidates = members.map((member) => candidatesOf(member, names, positional, saved, json));
				return {
					members,
					candidates,
					counts: countIds(candidates),
					keys: members.map(() => undefined),
					partners: members.map(() => undefined)
				};
			};
			const current = prepare(newer);
			const prior = prepare(older);
			countUnspelledPairs([current, prior]);
			const oldById = new Map();
			prior.candidates.forEach((candidates, index) => {
				for (const at of candidates === undefined ? [] : pairingOrder(candidates)) {
					const id = candidates?.ids[at] ?? "";
					if (prior.counts.get(id) === 1) oldById.set(id, index);
				}
			});
			current.candidates.forEach((candidates, index) => {
				if (candidates === undefined) return;
				for (const at of pairingOrder(candidates)) {
					const id = candidates.ids[at] ?? "";
					const match = current.counts.get(id) === 1 ? oldById.get(id) : undefined;
					if (match === undefined || prior.partners[match] !== undefined) continue;
					current.keys[index] = prior.keys[match] = selectorAt(candidates, at);
					current.partners[index] = match;
					prior.partners[match] = index;
					return;
				}
			});
			pairRenamed(current, prior);
			if (place !== undefined) holdTagOnly(current, prior, place);
			/**
			* The first selector naming a member alone in its version and nothing in
			* the other; by a child's text only where the list's length changed, since
			* otherwise a member whose naming child an edit changed is that member.
			*/
			const unmatched = (candidates, here, there) => {
				if (candidates === undefined) return undefined;
				const last = newer.length === older.length ? candidates.byChild : candidates.choosable;
				const at = candidates.ids.slice(0, Math.min(candidates.choosable, last)).findIndex((id) => here.get(id) === 1 && !there.has(id));
				return at < 0 ? undefined : selectorAt(candidates, at);
			};
			for (const [here, there] of [[current, prior], [prior, current]]) here.candidates.forEach((candidates, index) => {
				here.keys[index] ??= unmatched(candidates, here.counts, there.counts);
			});
			for (let index = 0; index < Math.min(newer.length, older.length); index += 1) if (current.keys[index] === undefined && prior.keys[index] === undefined) {
				current.partners[index] = index;
				prior.partners[index] = index;
			}
			const side = ({ keys, partners }) => ({
				keys: keys.map((key, index) => key ?? String(index)),
				partners
			});
			return {
				newer: side(current),
				older: side(prior)
			};
		};
		pairMembers = (newer, older, place, format) => (format === "xml" ? undefined : pairRecordsById(newer, older)) ?? pairElements(newer, older, place, format !== "xml");
		pairedAtSeed = (ends, member) => {
			const list = /^(?<list>.*\/children)\/[^/]+$/u.exec(member)?.groups?.list;
			const newer = list === undefined ? undefined : resolvePointer(ends.final, list, "xml");
			const older = list === undefined ? undefined : resolvePointer(ends.baseline, list, "xml");
			const element = resolvePointer(ends.final, member, "xml");
			if (list === undefined || !Array.isArray(newer) || !Array.isArray(older)) return undefined;
			const index = newer.indexOf(element ?? null);
			const partner = index < 0 ? undefined : pairMembers(newer, older, holdsTagOnly(list), "xml").newer.partners[index];
			return partner === undefined ? undefined : older[partner];
		};
	})))();
}

// dist/domain/desktop/stateChanges.js
var MAX_LISTED, MAX_LISTED_POINTER, found, countListed, pointerOf, note, ownEntry, keyedMembers, walk, compareTrees, listedDifference, compareMaps, lineDifference, keyEntries, keyEntryPointer, tablesOf, unreadTables, sqliteKeyIndexes, sqliteRowKey, rowEntries, truncatedView, diffStateViews, namedOrPositional, compareViews, diffNamedMembers, archiveFormat;
function init_stateChanges() {
	return (init_stateChanges = __esmMin((() => {
		init_jsonPointer();
		init_valueCounts();
		init_memberPairing();
		init_viewPointer();
		init_zipView();
		init_desktopTextSyntax();
		init_isRecord();
		MAX_LISTED = 100;
		MAX_LISTED_POINTER = 4096;
		found = () => ({
			listed: [],
			count: 0
		});
		countListed = (into, value, count = 1) => {
			into.count += count;
			for (let i = 0; i < count && into.listed.length < MAX_LISTED; i += 1) into.listed.push(value);
		};
		pointerOf = (path) => path.segments.map((segment) => `/${segment}`).join("");
		note = (into, path) => {
			into.count += 1;
			if (into.listed.length < MAX_LISTED && path.length <= MAX_LISTED_POINTER) into.listed.push(pointerOf(path));
		};
		ownEntry = (value) => {
			if (Array.isArray(value)) return "[]";
			return isRecord(value) ? "{}" : JSON.stringify(value);
		};
		keyedMembers = (from, other, at) => {
			const others = Array.isArray(other) ? other : [];
			if (Array.isArray(other) && at.format !== at.otherFormat && at.format != null && at.otherFormat != null) return from.map((_item, index) => ({
				key: String(index),
				counterpart: others[index]
			}));
			const hold = holdsTagOnly(at.list);
			const pairing = at.older ? pairMembers(others, from, hold, at.format) : pairMembers(from, others, hold, at.format);
			const older = at.older;
			const side = older ? pairing.older : pairing.newer;
			const lookup = memberLookup(other, [], at.otherFormat);
			return side.keys.map((key, index) => {
				const partner = side.partners[index];
				if (!Array.isArray(other)) return {
					key,
					counterpart: lookup(key)
				};
				return {
					key,
					counterpart: partner === undefined ? undefined : others[partner]
				};
			});
		};
		walk = (from, other, path, into) => {
			if (other === undefined) {
				note(into.missing, path);
				if (into.outermost === true) return;
			} else if (into.changed !== undefined && ownEntry(from) !== ownEntry(other)) note(into.changed, path);
			const visit = (key, item, counterpart) => {
				const segment = escapeJsonPointerToken(key);
				path.segments.push(segment);
				path.length += segment.length + 1;
				walk(item, counterpart, path, into);
				path.segments.pop();
				path.length -= segment.length + 1;
			};
			if (Array.isArray(from) && into.keyed === true) {
				const list = pointerOf(path);
				const members = keyedMembers(from, other, {
					older: into.older === true,
					list,
					format: into.format?.(list, into.older === true),
					otherFormat: into.format?.(list, into.older !== true)
				});
				from.forEach((item, index) => {
					const member = members[index];
					if (member !== undefined) visit(member.key, item, member.counterpart);
				});
			} else if (Array.isArray(from) || isRecord(from)) {
				const lookup = memberLookup(other, Array.isArray(from) ? [] : Object.keys(from), into.format?.(pointerOf(path), into.older !== true));
				if (Array.isArray(from)) from.forEach((item, index) => visit(String(index), item, lookup(String(index))));
				else for (const [key, item] of Object.entries(from)) visit(key, item, lookup(key));
			}
		};
		compareTrees = (before, after, options = {}) => {
			const [added, removed, changed] = [
				found(),
				found(),
				found()
			];
			const start = () => ({
				segments: [],
				length: 0
			});
			walk(after, before, start(), {
				...options,
				missing: added,
				changed
			});
			walk(before, after, start(), {
				...options,
				missing: removed,
				older: true
			});
			return listedDifference("values", added, removed, changed);
		};
		listedDifference = (kind, added, removed, changed) => ({
			kind,
			added: added.listed,
			removed: removed.listed,
			changed: changed.listed,
			added_count: added.count,
			removed_count: removed.count,
			changed_count: changed.count,
			complete: true
		});
		compareMaps = (kind, before, after) => {
			const [added, removed, changed] = [
				found(),
				found(),
				found()
			];
			for (const [key, value] of after) {
				const previous = before.get(key);
				if (previous === undefined) countListed(added, key);
				else if (previous !== value) countListed(changed, key);
			}
			for (const key of before.keys()) if (!after.has(key)) countListed(removed, key);
			return listedDifference(kind, added, removed, changed);
		};
		lineDifference = (before, after) => {
			const counts = countValues(textViewLines(before));
			for (const line of textViewLines(after)) counts.set(line, (counts.get(line) ?? 0) - 1);
			const [added, removed] = [found(), found()];
			for (const [line, count] of counts) countListed(count > 0 ? removed : added, line, Math.abs(count));
			return listedDifference("lines", added, removed, found());
		};
		keyEntries = (view) => {
			const entries = new Map();
			const groups = isRecord(view) && isRecord(view.groups) ? view.groups : {};
			for (const [group, keys] of Object.entries(groups)) if (isRecord(keys)) for (const [key, value] of Object.entries(keys)) entries.set(`${group}/${escapeJsonPointerToken(key)}`, JSON.stringify(value));
			return entries;
		};
		keyEntryPointer = (entry) => {
			const separator = entry.lastIndexOf("/");
			const group = escapeJsonPointerToken(entry.slice(0, separator));
			return `/groups/${group}${entry.slice(separator)}`;
		};
		tablesOf = (view) => isRecord(view) && isRecord(view.tables) ? view.tables : {};
		unreadTables = (view) => Object.entries(tablesOf(view)).filter(([, table]) => isRecord(table) && typeof table.error === "string").map(([name]) => name);
		sqliteKeyIndexes = (columns, key) => {
			if (key.length < 64) return key.map((column) => columns.indexOf(column));
			const remaining = new Set(key);
			const positions = new Map();
			for (let index = 0; index < columns.length && remaining.size > 0; index += 1) {
				if (!(index in columns)) continue;
				const column = columns[index];
				if (remaining.delete(column) && !Number.isNaN(column)) positions.set(column, index);
			}
			return key.map((column) => positions.get(column) ?? -1);
		};
		sqliteRowKey = (columns, key) => {
			if (key.length === 0) return () => undefined;
			const indexes = sqliteKeyIndexes(columns, key);
			if (indexes.includes(-1)) return () => undefined;
			return (row) => indexes.every((index) => row[index] !== null && row[index] !== undefined) ? JSON.stringify(indexes.map((index) => row[index])) : undefined;
		};
		rowEntries = (view, skipped) => {
			const entries = new Map();
			for (const [name, table] of Object.entries(tablesOf(view))) {
				if (skipped.has(name) || !isRecord(table) || !Array.isArray(table.rows)) continue;
				const columns = Array.isArray(table.columns) ? table.columns : [];
				const keyColumns = Array.isArray(table.primary_key) ? table.primary_key : [];
				const keyOf = sqliteRowKey(columns, keyColumns);
				const seen = new Map();
				for (const row of table.rows) {
					if (!Array.isArray(row)) continue;
					const value = JSON.stringify(row);
					const identity = keyOf(row) ?? value;
					const occurrence = seen.get(identity) ?? 0;
					seen.set(identity, occurrence + 1);
					entries.set(`${name}:${identity}${occurrence === 0 ? "" : `#${String(occurrence)}`}`, value);
				}
			}
			return entries;
		};
		truncatedView = (view) => {
			if (!isRecord(view)) return false;
			if (view.truncated === true || view.tables_truncated === true) return true;
			return Object.values(tablesOf(view)).some((table) => isRecord(table) && (typeof table.error === "string" || table.truncated === true));
		};
		diffStateViews = (format, before, after, options = {}) => {
			const difference = (format === "xml" || format === "json") && options.named === true ? namedOrPositional(before, after, format) : compareViews(format, before, after);
			const flagged = format === "text" || format === "xml" || format === "sqlite";
			const partial = format === "zip" ? zipLeavesOut(before) || zipLeavesOut(after) : flagged && (truncatedView(before) || truncatedView(after));
			return partial ? {
				...difference,
				complete: false
			} : difference;
		};
		namedOrPositional = (before, after, format) => {
			const named = compareTrees(before, after, {
				keyed: true,
				format: () => format
			});
			return named.added_count + named.removed_count + named.changed_count > 0 ? named : compareTrees(before, after);
		};
		compareViews = (format, before, after) => {
			switch (format) {
				case "text": return lineDifference(before, after);
				case "json":
				case "xml": return compareTrees(before, after);
				case "zip": return compareTrees(before, after, {
					keyed: true,
					format: archiveFormat(after, before)
				});
				case "keyfile":
				case "dconf": return compareMaps("keys", keyEntries(before), keyEntries(after));
				case "sqlite": {
					const unread = new Set([...unreadTables(before), ...unreadTables(after)]);
					return compareMaps("rows", rowEntries(before, unread), rowEntries(after, unread));
				}
				case "binary": return compareMaps("content", new Map(), new Map());
			}
		};
		diffNamedMembers = (before, after, format = "xml") => compareTrees(before, after, {
			keyed: true,
			outermost: true,
			format: format === "zip" ? archiveFormat(after, before) : () => format
		});
		archiveFormat = (after, before) => (pointer, older) => zipEntryFormatAt(older ? before : after, pointer);
	})))();
}

export { DAMAGED_ZIP_ENTRY, DRAFT_PROMPT, KIND_FIELD, READER_TIMEOUT_S, UNREADABLE_ZIP, VIEW_STATE, attributeTier, childConditions, collapseWhitespace, countComparison, desktopTaskSchema, diffNamedMembers, diffStateViews, elementText, entryWithoutView, holdsTagOnly, init_appTask, init_attributeRank, init_jsonRecordPairing, init_memberPairing, init_positionalKeys, init_selectorCandidates, init_stateChanges, init_viewPointer, init_viewSelector, init_zipView, isAutomaticStyle, isGeneratedId, isIdentifyingAttribute, isNameLikeKey, isPlaceholder, isPointerCheck, isPositionalKey, isRecordIdField, isSaveNumberedId, isTimestamp, isViewStateName, isXmlElement, keyEntryPointer, lastSelectorOf, locatePointer, memberPositionKeys, numberedInOrder, pairMembers, pairRecordsById, pairedAtSeed, parseDesktopTask, rankAttributes, resolvePointer, selectorOf, selectorTest, spellCondition, sqliteRowKey, unreadZipEntry, viewlessEntryAt, xmlParentPointer, zipArrayLeavesOut, zipEntry, zipEntryAt, zipEntryFormatAt, zipEntryRefusal, zipLeavesOutAt, zipView };