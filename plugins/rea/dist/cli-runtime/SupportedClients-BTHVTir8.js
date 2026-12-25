import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { AnalysisCancelledError, ConfigurationError, DEFAULT_GHIDRA_STARTUP_TIMEOUT_MS, DEFAULT_HOPPER_STARTUP_TIMEOUT_MS, HOST_PLATFORM, PRODUCT_IDENTITY, cancelledBy, carriedReason, compareUnicodeCodePoints, decodeStrictUtf8, errorMessage, init_HostPlatform, init_analysisErrorCore, init_analysisResourceLimits, init_configurationErrors, init_errorMessage, init_identity, init_isRecord, init_localPath, init_strictUtf8, init_unicodeCodePointOrder, isAborted, isPathWithinRoot, isRecord } from "./cliOutput-BEhRRYpR.js";
import { basename, dirname, isAbsolute, join, posix, relative, resolve, sep, win32 } from "node:path";
import { fileURLToPath } from "node:url";
import { existsSync, lstatSync, opendirSync, readFileSync, readdirSync, realpathSync, statSync } from "node:fs";
import { absoluteCallerPath, appendCallerPath, hasParentTraversal, init_callerPath, isQualifiedCallerPath } from "./peSectionHeader-DEa34S86.js";
import { err, init_result, ok } from "./cliBuiltinArguments-0yBMiUKC.js";
import { lstat, realpath, stat } from "node:fs/promises";
import { Alias, Document, Pair, Schema, YAMLMap, isAlias, isMap, isNode, isScalar, isSeq, parseDocument as parseDocument$1, visit } from "yaml";
import { isDeepStrictEqual } from "node:util";
import { parse } from "smol-toml";
import { z } from "zod";
import { init_snapshotEnvironment, mergeEnvironmentOverrides, snapshotEnvironment } from "./snapshotEnvironment-B12-ZiB4.js";
import { applyEdits, createScanner, format, getNodeValue, parseTree, printParseErrorCode } from "jsonc-parser";
import { canonicalCallerPath, init_canonicalCallerPath } from "./canonicalCallerPath-DtKFQNCt.js";
import { RegularFileCleanupFailure, init_OwnedRegularFile } from "./resources-CK9M-Lve.js";
import { init_isMissingPathError, isMissingPathError } from "./isMissingPathError-D5ysq5cU.js";
import { init_MsixPackageStorage, windowsAppDataRoots } from "./MsixPackageStorage-BsWje2Ll.js";
import { init_ClientConfigPath, isEnoentError } from "./ClientConfigPath-B2n9f_yC.js";
import { init_analysisSettings, inspectAnalysisSettingSeeds, launchAnalysisSetting } from "./analysisSettings-B1wNPwo8.js";
import { init_environment, parseEnvironment, parseEnvironmentValues } from "./environment-BwK0OwyI.js";
import { init_ghidraCancelGrace, init_ghidraCheckpointSaveWait, inspectGhidraCancelGrace, inspectGhidraCheckpointSaveWait } from "./ghidraCheckpointSaveWait-C36QeI-6.js";
import { countValues, init_valueCounts } from "./valueCounts-BZ-b3LwX.js";
import { init_UserConfigurationLocation, mergeRegistrationEnvironment } from "./UserConfigurationLocation-CdXXX3Z7.js";
import { MCP_STARTUP_POLICY, init_mcpStartupPolicy, mcpProviderDeadlineAllowanceMs, mcpProviderDeadlineControl, recommendedMcpToolTimeoutMs } from "./mcpStartupPolicy-BoGrVudN.js";
import { init_gregorianCalendar, isGregorianCalendarDay } from "./gregorianCalendar-DvkaphP_.js";
import { init_RegularFileRead, readRegularFile, readRegularFileText } from "./RegularFileRead-CAu4HnYU.js";
import { analysisErrorWithCancellation, init_analysisErrorCancellation } from "./analysisErrorCancellation-DcM_k8HB.js";
import { ExecFileOutputCancelledError, ProviderStartupDeadline, execFileBytes, init_ExecFileOutput, init_ProviderDeadline } from "./ProviderDeadline-Cp2LTS8R.js";
import { findWindowsExecutable, init_WindowsExecutable } from "./WindowsExecutable-CbTcMG39.js";
import { userInfo } from "node:os";
import { parse as parse$2, parseBinary } from "plist";

// dist/application/ClientConfigRoots.js
var xdgConfigHomeOrDefault, absoluteXdgConfigHome, mcporterExpandHome, mcporterXdgConfigHome, vscodeUserDirectory, joinClientPath, clientPathDependence, absoluteClientRoot;
function init_ClientConfigRoots() {
	return (init_ClientConfigRoots = __esmMin((() => {
		init_result();
		init_callerPath();
		init_HostPlatform();
		init_MsixPackageStorage();
		xdgConfigHomeOrDefault = ({ home, env, platform = "linux" }) => {
			return env.XDG_CONFIG_HOME || joinClientPath(home, platform, ".config");
		};
		absoluteXdgConfigHome = ({ home, env }) => {
			const value = env.XDG_CONFIG_HOME;
			return value !== undefined && posix.isAbsolute(value) ? value : posix.join(home, ".config");
		};
		mcporterExpandHome = (value, home, platform = HOST_PLATFORM.platform) => {
			const pathApi = platform === "win32" ? win32 : posix;
			return value === "~" ? home : value.startsWith("~/") || value.startsWith("~\\") ? pathApi.join(home, value.slice(2)) : value;
		};
		mcporterXdgConfigHome = ({ home, platform, env }) => {
			const value = mcporterExpandHome(env.XDG_CONFIG_HOME?.trim() ?? "", home, platform);
			return (platform === "win32" ? win32 : posix).isAbsolute(value) ? value : undefined;
		};
		vscodeUserDirectory = ({ home, platform, env }, dataFolder = "Code") => {
			const pathApi = platform === "win32" ? win32 : posix;
			const joinDataPath = (root, ...parts) => env.VSCODE_CWD && isQualifiedCallerPath(env.VSCODE_CWD, platform) && !pathApi.isAbsolute(root) ? pathApi.join(root, ...parts) : joinClientPath(root, platform, ...parts);
			const userData = env.VSCODE_PORTABLE && dataFolder === "Code" ? joinDataPath(env.VSCODE_PORTABLE, "user-data") : env.VSCODE_APPDATA ? joinDataPath(env.VSCODE_APPDATA, dataFolder) : platform === "win32" ? joinDataPath(windowsAppDataRoots(home, env).roaming, dataFolder) : platform === "darwin" ? joinDataPath(home, "Library", "Application Support", dataFolder) : joinDataPath(xdgConfigHomeOrDefault({
				home,
				env
			}), dataFolder);
			let absoluteUserData;
			if (isQualifiedCallerPath(userData, platform)) {
				absoluteUserData = pathApi.resolve(userData);
			} else {
				const cwd = env.VSCODE_CWD || process.cwd();
				absoluteUserData = isQualifiedCallerPath(cwd, platform) ? pathApi.resolve(cwd, userData) : resolve(cwd, userData);
			}
			return joinClientPath(absoluteUserData, platform, "User");
		};
		joinClientPath = (base, platform, ...segments) => isQualifiedCallerPath(base, platform) ? (platform === "win32" ? win32 : posix).join(base, ...segments) : join(base, ...segments);
		clientPathDependence = (path, platform) => {
			if (isQualifiedCallerPath(path, platform)) return undefined;
			return platform === "win32" && win32.isAbsolute(path) ? "driveless" : "relative";
		};
		absoluteClientRoot = (path, variable, client, platform) => {
			const dependence = clientPathDependence(path, platform);
			return dependence === undefined ? ok(path) : err({
				path,
				message: dependence === "relative" ? `${variable} is relative, so the location ${client} reads depends on its working directory. Set an absolute ${variable} before configuring ${client}.` : `${variable} has no drive, so the location ${client} reads depends on its current drive. Set ${variable} to a path with a drive letter or a UNC path before configuring ${client}.`
			});
		};
	})))();
}

// dist/application/McpRegistrationLocations.js
var selectedPath, rootContext, present$1, fixedProjectLocation;
function init_McpRegistrationLocations() {
	return (init_McpRegistrationLocations = __esmMin((() => {
		init_configurationErrors();
		init_result();
		init_callerPath();
		init_ClientConfigPath();
		selectedPath = (path, context) => absoluteCallerPath(path, {
			cwd: context.cwd,
			platform: context.platform
		});
		rootContext = ({ home, platform, environment }) => ({
			home,
			platform,
			env: environment
		});
		present$1 = async (path) => {
			try {
				await lstat(path);
				return ok(true);
			} catch (cause) {
				if (isEnoentError(cause)) return ok(false);
				return err(new ConfigurationError(`Cannot determine the registration location at ${path}. Repair its access or path before registering.`, { cause }));
			}
		};
		fixedProjectLocation = (candidates) => async (context) => {
			for (const candidate of candidates) {
				const configPath = selectedPath(candidate, context);
				const exists = await present$1(configPath);
				if (!exists.ok) return exists;
				if (exists.value) return ok({
					configPath,
					projectRoot: context.cwd
				});
			}
			return ok({
				configPath: selectedPath(candidates[0], context),
				projectRoot: context.cwd
			});
		};
	})))();
}

// dist/application/YamlSequenceAnnotations.js
var retainYamlSequenceAnnotations;
function init_YamlSequenceAnnotations() {
	return (init_YamlSequenceAnnotations = __esmMin((() => {
		retainYamlSequenceAnnotations = (previous, next, valueOf, retain, ownsComments) => {
			const sourceCounts = new Map();
			const targets = new Map();
			for (const item of previous.items) {
				const value = valueOf(item);
				if (typeof value === "string") sourceCounts.set(value, (sourceCounts.get(value) ?? 0) + 1);
			}
			next.items.forEach((item, index) => {
				const value = valueOf(item);
				if (typeof value !== "string" || !isNode(item)) return;
				targets.set(value, targets.has(value) ? undefined : index);
			});
			const orphaned = [];
			for (const source of previous.items) {
				if (!isNode(source)) continue;
				const value = valueOf(source);
				const index = typeof value === "string" && sourceCounts.get(value) === 1 ? targets.get(value) : undefined;
				const target = index === undefined ? undefined : next.items[index];
				if (index !== undefined && isNode(target)) next.items[index] = retain(source, target);
				else if (ownsComments(source)) {
					for (const comment of [source.commentBefore, source.comment]) if (typeof comment === "string") orphaned.push(comment);
				}
			}
			if (orphaned.length > 0) next.commentBefore = [next.commentBefore, ...orphaned].filter((comment) => typeof comment === "string").join("\n");
		};
	})))();
}

// dist/application/DshCordisYaml.js
var CordisDocumentError, CordisExpression, DshCordisYaml;
function init_DshCordisYaml() {
	return (init_DshCordisYaml = __esmMin((() => {
		init_YamlSequenceAnnotations();
		init_configurationErrors();
		CordisDocumentError = class extends ConfigurationError {};
		CordisExpression = class {
			source;
			kind = "cordis-expression";
			constructor(source) {
				this.source = source;
			}
		};
		DshCordisYaml = class {
			document;
			#values = new Map();
			#visiting = new Set();
			constructor(text) {
				this.document = parseDocument$1(text, {
					customTags: [{
						tag: "tag:yaml.org,2002:js",
						resolve: (source) => source
					}],
					logLevel: "error"
				});
				if (this.document.errors.length > 0 || this.document.warnings.length > 0) throw new CordisDocumentError("Invalid or unsupported Cordis YAML", { cause: this.document.errors[0] ?? this.document.warnings[0] });
				if (this.document.contents === null) this.document.contents = this.document.createNode([]);
				if (!isSeq(this.document.contents)) throw new CordisDocumentError("Cordis patches must be a YAML operation list");
				this.value(this.document.contents);
				try {
					this.document.toJS();
				} catch (cause) {
					throw new CordisDocumentError("Unsafe Cordis YAML alias expansion", { cause });
				}
			}
			resolve(node) {
				if (!isAlias(node)) return node;
				const resolved = node.resolve(this.document);
				if (resolved === undefined) throw new CordisDocumentError("Cordis YAML contains an unresolved alias");
				return resolved;
			}
			value(node) {
				const resolved = this.resolve(node);
				if (!isNode(resolved)) return resolved;
				if (this.#values.has(resolved)) return this.#values.get(resolved);
				if (this.#visiting.has(resolved)) throw new CordisDocumentError("Cyclic Cordis YAML cannot be safely edited");
				this.#visiting.add(resolved);
				let value;
				if (isScalar(resolved)) value = resolved.tag === "tag:yaml.org,2002:js" ? new CordisExpression(String(resolved.value)) : resolved.value;
				else if (isSeq(resolved)) value = resolved.items.map((item) => this.value(item));
				else if (isMap(resolved)) {
					const entries = [];
					for (const pair of resolved.items) {
						entries.push([this.key(pair.key), this.value(pair.value)]);
					}
					value = Object.fromEntries(entries);
				}
				this.#visiting.delete(resolved);
				this.#values.set(resolved, value);
				return value;
			}
			key(node) {
				const key = this.value(node);
				if (typeof key === "object" && key !== null) throw new CordisDocumentError("Cordis YAML mapping keys must be literal scalars");
				return key === null ? "" : String(key);
			}
			renameKey(map, pair, key) {
				const existing = map.items.find((item) => item !== pair && this.key(item.key) === key);
				const replacement = existing ?? pair;
				const carry = (source, target) => {
					if (!isNode(source) || !isNode(target) || source === target) return;
					for (const name of ["comment", "commentBefore"]) {
						const values = [target[name], source[name]].filter((value) => value !== undefined);
						if (values.length > 0) target[name] = [...new Set(values)].join("\n");
					}
				};
				if (existing !== undefined) {
					carry(pair.key, existing.key);
					carry(pair.value, existing.value);
					map.items = map.items.filter((item) => item !== pair);
				} else if (this.key(pair.key) !== key) {
					const renamed = this.document.createNode(key);
					carry(pair.key, renamed);
					replacement.key = renamed;
				}
			}
			field(map, key) {
				return map?.items.findLast((pair) => this.key(pair.key) === key)?.value;
			}
			setValue(map, key, value) {
				const pair = map.items.findLast((item) => this.key(item.key) === key);
				const original = pair?.value;
				if (isDeepStrictEqual(this.value(original), value)) return;
				const replacement = this.document.createNode(value);
				if (isNode(original) && isNode(replacement)) {
					if (original.comment !== undefined) replacement.comment = original.comment;
					if (original.commentBefore !== undefined) replacement.commentBefore = original.commentBefore;
				}
				if (isSeq(original) && isSeq(replacement)) {
					retainYamlSequenceAnnotations(original, replacement, (node) => this.value(node), (source, target) => {
						if (source.commentBefore !== undefined) target.commentBefore = source.commentBefore;
						if (source.comment !== undefined) target.comment = source.comment;
						if (source.spaceBefore !== undefined) target.spaceBefore = source.spaceBefore;
						return target;
					}, () => true);
				}
				if (pair === undefined) map.set(key, replacement);
				else pair.value = replacement;
			}
			copy(node, invalidated) {
				if (isAlias(node)) {
					const target = this.resolve(node);
					if (invalidated !== undefined && (!isNode(target) || !invalidated.has(target))) return node.clone();
					const materialized = this.copy(target);
					if (isNode(materialized)) {
						for (const name of ["commentBefore", "comment"]) {
							const annotation = node[name];
							if (annotation === undefined) continue;
							const existing = materialized[name];
							materialized[name] = existing === undefined ? annotation : `${existing}\n${annotation}`;
						}
						if (node.spaceBefore !== undefined) materialized.spaceBefore = node.spaceBefore;
					}
					return materialized;
				}
				if (!isNode(node)) return node;
				const copied = node.clone();
				if ((invalidated === undefined || invalidated.has(node)) && (isScalar(copied) || isMap(copied) || isSeq(copied))) delete copied.anchor;
				if (isSeq(node) && isSeq(copied)) copied.items = node.items.map((item) => this.copy(item, invalidated));
				if (isMap(node) && isMap(copied)) copied.items.forEach((pair, index) => {
					pair.key = this.copy(node.items[index].key, invalidated);
					pair.value = this.copy(node.items[index].value, invalidated);
				});
				return copied;
			}
			/** Replacing an anchor must not change untouched consumers of its old value. */
			detach(node, invalidated) {
				const copied = this.copy(node, invalidated);
				if (isNode(copied)) visit(copied, {
					Pair: (_key, pair) => {
						if (isAlias(pair.key)) pair.key = this.copy(pair.key);
					},
					Value: (_key, value) => {
						delete value.anchor;
					}
				});
				return copied;
			}
			anchors(node) {
				if (!isNode(node)) return [];
				const anchors = [];
				visit(node, { Value: (_key, value) => {
					if (value.anchor) anchors.push(value);
				} });
				return anchors;
			}
		};
	})))();
}

// dist/application/ClientConfigurationValues.js
var clientConfigurationRecordSchema, clientConfigurationValuesEqual, normalizeConfigurationValue, isEmptyClientConfigurationText;
function init_ClientConfigurationValues() {
	return (init_ClientConfigurationValues = __esmMin((() => {
		init_unicodeCodePointOrder();
		clientConfigurationRecordSchema = z.custom((value) => {
			if (typeof value !== "object" || value === null) return false;
			const prototype = Object.getPrototypeOf(value);
			return prototype === null || prototype === Object.prototype;
		}).transform((value) => Object.fromEntries(Object.entries(value)));
		clientConfigurationValuesEqual = (left, right) => isDeepStrictEqual(normalizeConfigurationValue(left), normalizeConfigurationValue(right));
		normalizeConfigurationValue = (value) => {
			if (Array.isArray(value)) return value.map(normalizeConfigurationValue);
			if (typeof value !== "object" || value === null || value instanceof Date) return value;
			return Object.fromEntries(Object.entries(value).sort(([left], [right]) => compareUnicodeCodePoints(left, right)).map(([key, nested]) => [key, normalizeConfigurationValue(nested)]));
		};
		isEmptyClientConfigurationText = (text) => text.replace(/^\uFEFF/, "").trim() === "";
	})))();
}

// dist/application/ClientConfigurationToml.js
var INT64_MIN, INT64_MAX, parseClientToml, TOML_HEX4_PATTERN, TOML_HEX8_PATTERN, TOML_BASIC_ESCAPES, skipHorizontalSpace, decodeBasicEscape, parseQuotedKey, parseBareKey, parseTomlTableHeader, tomlStringModeAfter, closeMultiline, isBlankOrComment, looksLikeTomlHeader, isTomlServerTable, parseKeyPath, parseAssignment, skipWsAndComments, endOfTomlValue, tomlSourceLayout, tomlAssignmentSpan, endOfContainer, tomlBasicString, tomlInlineKey, tomlInlineValue, stringifyToml, readTrivia, commasOutsideComments, hasSeparatorComma, rebuildDelimitedEntries, tomlStringValue, editDelimitedServerEntries, disabledServerListReplacement, withoutTrailingLineFeeds, finishTomlEdit, tomlCommentLines, upsertTomlServerSection, tomlServerEntry, serializeGrokConfiguration, withoutEmptyServerTable, serializeCodexConfiguration, tomlTextHolds;
function init_ClientConfigurationToml() {
	return (init_ClientConfigurationToml = __esmMin((() => {
		init_identity();
		init_ClientConfigurationValues();
		INT64_MIN = -(2n ** 63n);
		INT64_MAX = 2n ** 63n - 1n;
		parseClientToml = (text) => {
			const parsed = parse(text, { integersAsBigInt: true });
			const pending = [parsed];
			for (let value = pending.pop(); value !== undefined; value = pending.pop()) {
				if (typeof value === "bigint") {
					if (value < INT64_MIN || value > INT64_MAX) throw new SyntaxError(`Invalid TOML document: integer ${String(value)} is outside the signed 64-bit range`);
				} else if (typeof value === "object" && value !== null && !(value instanceof Date)) for (const nested of Object.values(value)) pending.push(nested);
			}
			return parsed;
		};
		TOML_HEX4_PATTERN = /^[0-9A-Fa-f]{4}$/u;
		TOML_HEX8_PATTERN = /^[0-9A-Fa-f]{8}$/u;
		TOML_BASIC_ESCAPES = {
			b: "\b",
			t: "	",
			n: "\n",
			f: "\f",
			r: "\r",
			e: "\x1B",
			"\"": "\"",
			"\\": "\\"
		};
		skipHorizontalSpace = (line, index) => {
			let next = index;
			while (line[next] === " " || line[next] === "	") next += 1;
			return next;
		};
		decodeBasicEscape = (line, slash) => {
			const escape = line[slash + 1];
			if (escape === undefined) return undefined;
			const simple = TOML_BASIC_ESCAPES[escape];
			if (simple !== undefined) return {
				value: simple,
				next: slash + 2
			};
			if (escape === "x") {
				const hex = line.slice(slash + 2, slash + 4);
				if (!/^[0-9A-Fa-f]{2}$/u.test(hex)) return undefined;
				return {
					value: String.fromCodePoint(Number.parseInt(hex, 16)),
					next: slash + 4
				};
			}
			if (escape !== "u" && escape !== "U") return undefined;
			const length = escape === "u" ? 4 : 8;
			const hex = line.slice(slash + 2, slash + 2 + length);
			const pattern = escape === "u" ? TOML_HEX4_PATTERN : TOML_HEX8_PATTERN;
			if (!pattern.test(hex)) return undefined;
			const code = Number.parseInt(hex, 16);
			if (code > 1114111 || code >= 55296 && code <= 57343) return undefined;
			return {
				value: String.fromCodePoint(code),
				next: slash + 2 + length
			};
		};
		parseQuotedKey = (line, start) => {
			const quote = line[start];
			if (quote !== "\"" && quote !== "'" || line.startsWith(quote === "\"" ? "\"\"\"" : "'''", start)) return undefined;
			if (quote === "'") {
				const end = line.indexOf("'", start + 1);
				if (end < 0 || line.slice(start + 1, end).includes("\n")) return undefined;
				return {
					value: line.slice(start + 1, end),
					next: end + 1
				};
			}
			let value = "";
			let index = start + 1;
			while (index < line.length) {
				const char = line[index];
				if (char === "\n" || char === "\r") return undefined;
				if (char === "\"") return {
					value,
					next: index + 1
				};
				if (char !== "\\") {
					value += char ?? "";
					index += 1;
					continue;
				}
				const decoded = decodeBasicEscape(line, index);
				if (decoded === undefined) return undefined;
				value += decoded.value;
				index = decoded.next;
			}
			return undefined;
		};
		parseBareKey = (line, start) => {
			let index = start;
			while (/[A-Za-z0-9_-]/u.test(line[index] ?? "")) index += 1;
			if (index === start) return undefined;
			return {
				value: line.slice(start, index),
				next: index
			};
		};
		parseTomlTableHeader = (line) => {
			const start = skipHorizontalSpace(line, 0);
			const array = line.startsWith("[[", start);
			if (!array && line[start] !== "[") return undefined;
			const key = parseKeyPath(line, start + (array ? 2 : 1));
			if (key === undefined) return undefined;
			const close = array ? "]]" : "]";
			if (!line.startsWith(close, key.next)) return undefined;
			const end = skipHorizontalSpace(line, key.next + close.length);
			if (end < line.length && line[end] !== "#") return undefined;
			return {
				path: key.segments,
				array
			};
		};
		tomlStringModeAfter = (line, mode, start = 0) => {
			if (mode === "ml-basic" || mode === "ml-literal") {
				const delimiter = mode === "ml-basic" ? "\"\"\"" : "'''";
				const closed = closeMultiline(line, start, delimiter, mode === "ml-basic");
				if (closed === undefined) return mode;
				return tomlStringModeAfter(line, "none", closed);
			}
			let index = start;
			while (index < line.length) {
				if (line[index] === "#") return "none";
				if (line.startsWith("\"\"\"", index)) {
					const closed = closeMultiline(line, index + 3, "\"\"\"", true);
					if (closed === undefined) return "ml-basic";
					index = closed;
					continue;
				}
				if (line.startsWith("'''", index)) {
					const closed = closeMultiline(line, index + 3, "'''", false);
					if (closed === undefined) return "ml-literal";
					index = closed;
					continue;
				}
				const quote = line[index];
				if (quote === "\"" || quote === "'") {
					const quoted = parseQuotedKey(line, index);
					if (quoted === undefined) return "none";
					index = quoted.next;
					continue;
				}
				index += 1;
			}
			return "none";
		};
		closeMultiline = (line, start, delimiter, escapes) => {
			let index = start;
			while (index < line.length) {
				if (escapes && line[index] === "\\") {
					if (line[index + 1] === undefined) return undefined;
					index += 2;
					continue;
				}
				if (line.startsWith(delimiter, index)) {
					let end = index + delimiter.length;
					const quote = delimiter[0];
					let extra = 0;
					while (extra < 2 && line[end] === quote) {
						extra += 1;
						end += 1;
					}
					return end;
				}
				index += 1;
			}
			return undefined;
		};
		isBlankOrComment = (line) => {
			const trimmed = line.trimStart();
			return trimmed === "" || trimmed.startsWith("#");
		};
		looksLikeTomlHeader = (line) => line.trimStart().startsWith("[");
		isTomlServerTable = (path, serverKey) => path[0] === "mcp_servers" && path[1] === serverKey;
		parseKeyPath = (text, start) => {
			const segments = [];
			let index = start;
			for (;;) {
				index = skipHorizontalSpace(text, index);
				const current = text[index];
				if (current === undefined || current === "\n" || current === "\r") return undefined;
				const key = current === "\"" || current === "'" ? parseQuotedKey(text, index) : parseBareKey(text, index);
				if (key === undefined) return undefined;
				segments.push(key.value);
				index = skipHorizontalSpace(text, key.next);
				if (text[index] !== ".") return {
					segments,
					next: index
				};
				index += 1;
			}
		};
		parseAssignment = (line) => {
			const key = parseKeyPath(line, 0);
			if (key === undefined || line[key.next] !== "=") return undefined;
			return {
				segments: key.segments,
				equals: key.next
			};
		};
		skipWsAndComments = (text, start) => {
			let index = start;
			while (index < text.length) {
				const char = text[index];
				if (char === " " || char === "	" || char === "\n" || char === "\r") {
					index += 1;
					continue;
				}
				if (char === "#") {
					while (index < text.length && text[index] !== "\n") index += 1;
					continue;
				}
				return index;
			}
			return index;
		};
		endOfTomlValue = (text, start) => {
			const index = skipWsAndComments(text, start);
			if (index >= text.length) return index;
			if (text.startsWith("\"\"\"", index)) {
				const closed = closeMultiline(text, index + 3, "\"\"\"", true);
				return closed ?? text.length;
			}
			if (text.startsWith("'''", index)) {
				const closed = closeMultiline(text, index + 3, "'''", false);
				return closed ?? text.length;
			}
			const quote = text[index];
			if (quote === "\"" || quote === "'") {
				const quoted = parseQuotedKey(text, index);
				return quoted === undefined ? text.length : quoted.next;
			}
			if (quote === "{" || quote === "[") return endOfContainer(text, index);
			let cursor = index;
			while (cursor < text.length) {
				const char = text[cursor];
				if (char === "\n" || char === "#" || char === "," || char === "}" || char === "]") break;
				cursor += 1;
			}
			return cursor;
		};
		tomlSourceLayout = (originalText) => {
			const source = originalText.replace(/^\uFEFF/u, "");
			const crlf = source.includes("\r\n") && !source.replaceAll("\r\n", "").includes("\n");
			const lines = source.split("\n");
			const lineStarts = [];
			let cursor = 0;
			for (const line of lines) {
				lineStarts.push(cursor);
				cursor += line.length + 1;
			}
			return {
				source,
				lines,
				lineStarts,
				crlf
			};
		};
		tomlAssignmentSpan = (text, lineStarts, lineIndex, equals) => {
			const lineStart = lineStarts[lineIndex] ?? 0;
			const valueOffset = lineStart + equals + 1;
			const valueEnd = endOfTomlValue(text, valueOffset);
			let statementEnd = valueEnd;
			while (statementEnd < text.length && text[statementEnd] !== "\n") statementEnd += 1;
			const lastOffset = Math.max(statementEnd - 1, lineStart);
			let endLine = lineIndex;
			while (endLine + 1 < lineStarts.length && (lineStarts[endLine + 1] ?? 0) <= lastOffset) endLine += 1;
			return {
				lineStart,
				valueOffset,
				valueEnd,
				statementEnd,
				endLine
			};
		};
		endOfContainer = (text, open) => {
			const closers = [text[open] === "{" ? "}" : "]"];
			let index = open + 1;
			while (index < text.length && closers.length > 0) {
				if (text.startsWith("\"\"\"", index)) {
					const closed = closeMultiline(text, index + 3, "\"\"\"", true);
					if (closed === undefined) return text.length;
					index = closed;
					continue;
				}
				if (text.startsWith("'''", index)) {
					const closed = closeMultiline(text, index + 3, "'''", false);
					if (closed === undefined) return text.length;
					index = closed;
					continue;
				}
				const quote = text[index];
				if (quote === "\"" || quote === "'") {
					const quoted = parseQuotedKey(text, index);
					if (quoted === undefined) return text.length;
					index = quoted.next;
					continue;
				}
				if (quote === "#") {
					while (index < text.length && text[index] !== "\n") index += 1;
					continue;
				}
				if (quote === "{" || quote === "[") {
					closers.push(quote === "{" ? "}" : "]");
					index += 1;
					continue;
				}
				if (quote === closers[closers.length - 1]) {
					closers.pop();
					index += 1;
					continue;
				}
				index += 1;
			}
			return index;
		};
		tomlBasicString = (value) => JSON.stringify(value).replaceAll("", "\\u007f");
		tomlInlineKey = (key) => /^[A-Za-z0-9_-]+$/u.test(key) ? key : tomlBasicString(key);
		tomlInlineValue = (value) => {
			if (typeof value === "string") return tomlBasicString(value);
			if (typeof value === "boolean") return value ? "true" : "false";
			if (typeof value === "number") {
				if (Number.isNaN(value)) return "nan";
				if (value === Infinity) return "inf";
				if (value === -Infinity) return "-inf";
				if (Object.is(value, -0)) return "-0.0";
				return Number.isInteger(value) ? value.toFixed(1) : String(value);
			}
			if (value instanceof Date) return value.toISOString();
			if (typeof value === "bigint") return String(value);
			if (Array.isArray(value)) return `[${value.map((item) => tomlInlineValue(item)).join(", ")}]`;
			if (typeof value === "object" && value !== null) {
				const body = Object.entries(value).map(([key, nested]) => `${tomlInlineKey(key)} = ${tomlInlineValue(nested)}`).join(", ");
				return `{ ${body} }`;
			}
			throw new TypeError("Unsupported TOML inline value");
		};
		stringifyToml = (table, path = "") => {
			const fields = [];
			const sections = [];
			for (const [name, value] of Object.entries(table)) {
				const key = tomlInlineKey(name);
				if (value !== null && typeof value === "object" && !Array.isArray(value) && !(value instanceof Date)) sections.push(stringifyToml(value, path === "" ? key : `${path}.${key}`));
				else fields.push(`${key} = ${tomlInlineValue(value)}`);
			}
			if (path !== "" && (fields.length > 0 || sections.length === 0)) fields.unshift(`[${path}]`);
			if (fields.length > 0) sections.unshift(`${fields.join("\n")}\n`);
			return sections.join("\n");
		};
		readTrivia = (text, start, limit) => {
			let index = start;
			while (index < limit) {
				const char = text[index];
				if (char === " " || char === "	" || char === "\n" || char === "\r" || char === ",") {
					index += 1;
					continue;
				}
				if (char === "#") {
					while (index < limit && text[index] !== "\n") index += 1;
					continue;
				}
				break;
			}
			return {
				text: text.slice(start, index),
				next: index
			};
		};
		commasOutsideComments = (trivia) => trivia.split("\n").map((part) => {
			const comment = part.indexOf("#");
			if (comment < 0) return part.replaceAll(",", "");
			return `${part.slice(0, comment).replaceAll(",", "")}${part.slice(comment)}`;
		}).join("\n");
		hasSeparatorComma = (trivia) => trivia.split("\n").some((part) => {
			const comment = part.indexOf("#");
			const code = comment < 0 ? part : part.slice(0, comment);
			return code.includes(",");
		});
		rebuildDelimitedEntries = (pairs, trailing, insertion, open, close) => {
			const parts = [open];
			let emitted = false;
			let separatorPending = false;
			for (const pair of pairs) {
				if (pair.drop) {
					if (!pair.leading.includes("#")) continue;
					const dropped = !emitted || separatorPending ? commasOutsideComments(pair.leading) : pair.leading;
					parts.push(dropped);
					separatorPending = separatorPending || hasSeparatorComma(dropped);
					continue;
				}
				const kept = emitted ? pair.leading : commasOutsideComments(pair.leading);
				parts.push(separatorPending ? commasOutsideComments(kept) : kept);
				if (emitted && !separatorPending && !pair.leading.includes(",")) parts.push(", ");
				separatorPending = false;
				parts.push(pair.text);
				emitted = true;
			}
			if (insertion !== undefined) {
				if (!(emitted && separatorPending)) parts.push(emitted ? ", " : " ");
				parts.push(insertion);
				emitted = true;
			}
			if (!emitted) {
				const retained = `${parts.slice(1).join("")}${commasOutsideComments(trailing)}`;
				return retained.includes("#") ? `${open}${retained}${close}` : `${open}${close}`;
			}
			const tail = commasOutsideComments(trailing);
			parts.push(tail);
			if (tail === "" && open === "{") parts.push(" ");
			parts.push(close);
			return parts.join("");
		};
		tomlStringValue = (text) => {
			try {
				const value = parseClientToml(`value = ${text}`)["value"];
				return typeof value === "string" ? value : undefined;
			} catch (cause) {
				void cause;
				return undefined;
			}
		};
		editDelimitedServerEntries = (text, open, serverKey, entry) => {
			if (!text.startsWith(open)) return undefined;
			const table = open === "{";
			const close = table ? "}" : "]";
			const end = endOfContainer(text, 0);
			if (text[end - 1] !== close || !table && end !== text.length) return undefined;
			const pairs = [];
			const comments = [];
			let index = 1;
			let trailing = "";
			while (index < end - 1) {
				const trivia = readTrivia(text, index, end - 1);
				if (trivia.next >= end - 1) {
					trailing = trivia.text;
					break;
				}
				let valueStart = trivia.next;
				let drop = false;
				if (table) {
					const key = parseKeyPath(text, trivia.next);
					if (key === undefined) return undefined;
					const equals = skipWsAndComments(text, key.next);
					if (text[equals] !== "=") return undefined;
					valueStart = equals + 1;
					drop = key.segments[0] === serverKey;
				}
				const valueEnd = endOfTomlValue(text, valueStart);
				if (valueEnd > end - 1) return undefined;
				const pairText = text.slice(trivia.next, valueEnd);
				if (!table) drop = tomlStringValue(pairText) === serverKey;
				else if (drop) for (const comment of tomlCommentLines(pairText)) comments.push(comment);
				pairs.push({
					leading: trivia.text,
					text: pairText,
					drop
				});
				index = valueEnd;
			}
			const insertion = !table || entry === undefined ? undefined : `${tomlInlineKey(serverKey)} = ${tomlInlineValue(entry)}`;
			if (insertion === undefined && pairs.every((pair) => !pair.drop)) return {
				text,
				comments
			};
			return {
				text: rebuildDelimitedEntries(pairs, trailing, insertion, open, close),
				comments
			};
		};
		disabledServerListReplacement = (text, { lineStart, valueEnd, statementEnd }, open, serverKey) => {
			const arrayText = text.slice(open, valueEnd);
			const edited = editDelimitedServerEntries(arrayText, "[", serverKey);
			if (edited === undefined || edited.text === arrayText) return undefined;
			const suffix = text.slice(valueEnd, statementEnd);
			if (edited.text === "[]") {
				const hash = suffix.indexOf("#");
				return hash < 0 ? [] : [suffix.slice(hash)];
			}
			return `${text.slice(lineStart, open)}${edited.text}${suffix}`.split("\n");
		};
		withoutTrailingLineFeeds = (text) => {
			let end = text.length;
			while (end > 0 && text.charCodeAt(end - 1) === 10) end -= 1;
			return text.slice(0, end);
		};
		finishTomlEdit = (kept, originalText, crlf, appendedTable) => {
			let body = kept.join("\n");
			if (body.endsWith("\r")) body += "\n";
			if (appendedTable !== undefined) {
				let fragment = withoutTrailingLineFeeds(appendedTable);
				if (crlf) fragment = fragment.replaceAll("\n", "\r\n");
				const nl = crlf ? "\r\n" : "\n";
				const endedWithNewline = body.endsWith("\n");
				const base = withoutTrailingLineFeeds(body);
				const trimmed = endedWithNewline && base.endsWith("\r") ? base.slice(0, -1) : base;
				body = trimmed.length === 0 ? `${fragment}${nl}` : `${trimmed}${nl}${nl}${fragment}${nl}`;
			}
			if (originalText.endsWith("\n") && !body.endsWith("\n")) body += originalText.endsWith("\r\n") ? "\r\n" : "\n";
			return originalText.startsWith("﻿") ? `\uFEFF${body}` : body;
		};
		tomlCommentLines = (text) => {
			const comments = [];
			let index = 0;
			while (index < text.length) {
				if (text.startsWith("\"\"\"", index) || text.startsWith("'''", index)) {
					const basic = text[index] === "\"";
					index = closeMultiline(text, index + 3, basic ? "\"\"\"" : "'''", basic) ?? text.length;
				} else if (text[index] === "\"" || text[index] === "'") {
					index = parseQuotedKey(text, index)?.next ?? text.length;
				} else if (text[index] === "#") {
					const end = text.indexOf("\n", index);
					comments.push(text.slice(index, end < 0 ? text.length : end));
					index = end < 0 ? text.length : end + 1;
				} else index += 1;
			}
			return comments;
		};
		upsertTomlServerSection = (originalText, serverKey, entry, format) => {
			const { source: text, lines, lineStarts, crlf } = tomlSourceLayout(originalText);
			const kept = [];
			const pending = [];
			let skipping = false;
			let inlineServerTable = false;
			let mode = "none";
			let tablePath = [];
			const discardPending = () => {
				pending.length = 0;
			};
			const appendLines = (lines) => {
				for (const line of lines) kept.push(line);
			};
			const flushPending = () => {
				appendLines(pending);
				pending.length = 0;
			};
			let lineIndex = 0;
			while (lineIndex < lines.length) {
				const physical = lines[lineIndex] ?? "";
				const line = physical.endsWith("\r") ? physical.slice(0, -1) : physical;
				if (mode !== "none") {
					mode = tomlStringModeAfter(line, mode);
					if (skipping) discardPending();
					else kept.push(physical);
					lineIndex += 1;
					continue;
				}
				const header = parseTomlTableHeader(line);
				if (header !== undefined) {
					tablePath = header.path;
					if (isTomlServerTable(header.path, serverKey)) {
						discardPending();
						appendLines(tomlCommentLines(physical));
						skipping = true;
						lineIndex += 1;
						continue;
					}
					skipping = false;
					flushPending();
					kept.push(physical);
					lineIndex += 1;
					continue;
				}
				const assignment = parseAssignment(line);
				if (assignment !== undefined) {
					const span = tomlAssignmentSpan(text, lineStarts, lineIndex, assignment.equals);
					const { lineStart, valueOffset, valueEnd, statementEnd, endLine } = span;
					if (skipping) {
						discardPending();
						appendLines(tomlCommentLines(text.slice(lineStart, statementEnd)));
						lineIndex = endLine + 1;
						mode = "none";
						continue;
					}
					const open = skipWsAndComments(text, valueOffset);
					if (format === "grok" && entry !== undefined && tablePath.length === 0 && assignment.segments.length === 1 && assignment.segments[0] === "disabled_mcp_servers" && text[open] === "[") {
						const replacement = disabledServerListReplacement(text, span, open, serverKey);
						flushPending();
						appendLines(replacement ?? lines.slice(lineIndex, endLine + 1));
						lineIndex = endLine + 1;
						mode = "none";
						continue;
					}
					const absolute = [...tablePath, ...assignment.segments];
					const closesServerTable = absolute.length === 1 && absolute[0] === "mcp_servers" && text[open] === "{";
					if (closesServerTable || isTomlServerTable(absolute, serverKey)) {
						if (closesServerTable) {
							flushPending();
							const edited = editDelimitedServerEntries(text.slice(open, valueEnd), "{", serverKey, entry);
							const prefix = text.slice(lineStart, open);
							const suffix = text.slice(valueEnd, statementEnd);
							const replacement = edited === undefined ? text.slice(lineStart, statementEnd) : `${prefix}${edited.text}${suffix}`;
							appendLines(replacement.split("\n"));
							if (edited !== undefined) appendLines(edited.comments);
							inlineServerTable = true;
						} else {
							discardPending();
							appendLines(tomlCommentLines(text.slice(lineStart, statementEnd)));
						}
					} else {
						flushPending();
						for (let index = lineIndex; index <= endLine; index += 1) kept.push(lines[index] ?? "");
					}
					lineIndex = endLine + 1;
					mode = "none";
					continue;
				}
				if (isBlankOrComment(line)) {
					if (line.trimStart().startsWith("#")) {
						flushPending();
						kept.push(physical);
					} else pending.push(physical);
					lineIndex += 1;
					continue;
				}
				mode = tomlStringModeAfter(line, "none");
				if (skipping) {
					if (looksLikeTomlHeader(line)) {
						flushPending();
						skipping = false;
						tablePath = ["\0"];
						kept.push(physical);
					} else discardPending();
				} else {
					flushPending();
					kept.push(physical);
				}
				lineIndex += 1;
			}
			if (!skipping) flushPending();
			return finishTomlEdit(kept, originalText, crlf, entry !== undefined && !inlineServerTable ? stringifyToml({ mcp_servers: { [serverKey]: entry } }) : undefined);
		};
		tomlServerEntry = (document, serverKey) => {
			const servers = clientConfigurationRecordSchema.safeParse(document.mcp_servers);
			if (!servers.success || !Object.hasOwn(servers.data, serverKey)) return undefined;
			return servers.data[serverKey];
		};
		serializeGrokConfiguration = (document, originalText) => {
			const entry = tomlServerEntry(document, PRODUCT_IDENTITY.mcpServerKey);
			if (originalText === undefined) return stringifyToml(document);
			return upsertTomlServerSection(originalText, PRODUCT_IDENTITY.mcpServerKey, entry, "grok");
		};
		withoutEmptyServerTable = (document) => {
			const servers = clientConfigurationRecordSchema.safeParse(document.mcp_servers);
			if (!servers.success || Object.keys(servers.data).length > 0) return document;
			const { mcp_servers: empty, ...rest } = document;
			void empty;
			return rest;
		};
		serializeCodexConfiguration = (document, originalText) => {
			if (originalText === undefined || isEmptyClientConfigurationText(originalText)) return stringifyToml(document);
			const edited = upsertTomlServerSection(originalText, PRODUCT_IDENTITY.mcpServerKey, tomlServerEntry(document, PRODUCT_IDENTITY.mcpServerKey), "toml");
			return tomlTextHolds(edited, document, withoutEmptyServerTable) ? edited : stringifyToml(document);
		};
		tomlTextHolds = (text, document, normalize) => {
			try {
				return clientConfigurationValuesEqual(normalize(clientConfigurationRecordSchema.parse(parseClientToml(text))), normalize(document));
			} catch (cause) {
				void cause;
				return false;
			}
		};
	})))();
}

// dist/application/VibeConfigurationToml.js
function* orderedVibeEntries(entry) {
	const keys = Object.keys(entry);
	const leading = VIBE_ENTRY_FIELD_ORDER.filter((key) => Object.hasOwn(entry, key));
	const rest = keys.filter((key) => !VIBE_ENTRY_FIELD_ORDER.includes(key));
	for (const key of [...leading, ...rest]) yield [key, entry[key]];
}
var VibeConfigurationEditError, VIBE_ENTRY_FIELD_ORDER, isPlainTomlObject, isTomlTableArray, stripCarriageReturn, stringifyVibeTableArray, stringifyVibeSection, stringifyVibeToml, vibeServerEntries, vibeServerSection, vibeSectionRange, vibeBlockServerName, vibeInlineEntryName, editInlineVibeServerArray, formatVibeEntryLines, flushPending, appendVibeLines, editVibeTargetSection, handleVibeServerSection, handleVibeAssignment, upsertVibeServerSection, withoutEmptyVibeServerArray, serializeVibeConfiguration;
function init_VibeConfigurationToml() {
	return (init_VibeConfigurationToml = __esmMin((() => {
		init_configurationErrors();
		init_identity();
		init_ClientConfigurationValues();
		init_ClientConfigurationToml();
		VibeConfigurationEditError = class extends ConfigurationError {};
		VIBE_ENTRY_FIELD_ORDER = [
			"name",
			"transport",
			"command",
			"args"
		];
		isPlainTomlObject = (value) => value !== null && typeof value === "object" && !Array.isArray(value) && !(value instanceof Date);
		isTomlTableArray = (value) => Array.isArray(value) && value.length > 0 && value.every((item) => clientConfigurationRecordSchema.safeParse(item).success);
		stripCarriageReturn = (line) => line.endsWith("\r") ? line.slice(0, -1) : line;
		stringifyVibeTableArray = (items, path) => items.map((item) => stringifyVibeSection(orderedVibeEntries(item), path, true)).join("\n");
		stringifyVibeSection = (entries, path, arrayEntry = false) => {
			const fields = [];
			const sections = [];
			for (const [name, value] of entries) {
				const key = tomlInlineKey(name);
				const childPath = path === "" ? key : `${path}.${key}`;
				if (isPlainTomlObject(value)) sections.push(stringifyVibeToml(value, childPath));
				else if (isTomlTableArray(value)) sections.push(stringifyVibeTableArray(value, childPath));
				else fields.push(`${key} = ${tomlInlineValue(value)}`);
			}
			if (arrayEntry) fields.unshift(`[[${path}]]`);
			else if (path !== "" && (fields.length > 0 || sections.length === 0)) fields.unshift(`[${path}]`);
			if (fields.length > 0) sections.unshift(`${fields.join("\n")}\n`);
			return sections.join("\n");
		};
		stringifyVibeToml = (table, path = "") => stringifyVibeSection(Object.entries(table), path);
		vibeServerEntries = (document, serverKey) => {
			if (!Array.isArray(document.mcp_servers)) return [];
			const matches = [];
			for (const item of document.mcp_servers) {
				const parsed = clientConfigurationRecordSchema.safeParse(item);
				if (parsed.success && parsed.data.name === serverKey) matches.push(parsed.data);
			}
			return matches;
		};
		vibeServerSection = ({ array, path }) => {
			if (path[0] !== "mcp_servers") return undefined;
			if (path.length > 1) return "subtable";
			return array ? "entry" : undefined;
		};
		vibeSectionRange = (lines, startIndex) => {
			let index = startIndex + 1;
			let mode = "none";
			while (index < lines.length) {
				const line = stripCarriageReturn(lines[index] ?? "");
				if (mode !== "none") {
					mode = tomlStringModeAfter(line, mode);
					index += 1;
					continue;
				}
				if (parseTomlTableHeader(line) !== undefined) break;
				mode = tomlStringModeAfter(line, "none");
				index += 1;
			}
			let end = index;
			while (end > startIndex + 1 && isBlankOrComment(stripCarriageReturn(lines[end - 1] ?? ""))) end -= 1;
			return end;
		};
		vibeBlockServerName = (blockText) => {
			try {
				const parsed = parseClientToml(blockText);
				const list = parsed.mcp_servers;
				if (!Array.isArray(list) || list.length === 0) return undefined;
				const entry = clientConfigurationRecordSchema.safeParse(list[0]);
				return entry.success && typeof entry.data.name === "string" ? entry.data.name : undefined;
			} catch (cause) {
				void cause;
				return undefined;
			}
		};
		vibeInlineEntryName = (elementText) => {
			try {
				const value = parseClientToml(`value = ${elementText}`).value;
				const parsed = clientConfigurationRecordSchema.safeParse(value);
				return parsed.success && typeof parsed.data.name === "string" ? parsed.data.name : undefined;
			} catch (cause) {
				void cause;
				return undefined;
			}
		};
		editInlineVibeServerArray = (arrayText, serverKey, entry) => {
			if (!arrayText.startsWith("[")) return undefined;
			const end = endOfContainer(arrayText, 0);
			if (arrayText[end - 1] !== "]") return undefined;
			const pairs = [];
			const comments = [];
			let index = 1;
			let trailing = "";
			const insertion = entry === undefined ? undefined : tomlInlineValue(entry);
			let replaced = false;
			while (index < end - 1) {
				const trivia = readTrivia(arrayText, index, end - 1);
				if (trivia.next >= end - 1) {
					trailing = trivia.text;
					break;
				}
				const valueEnd = endOfTomlValue(arrayText, trivia.next);
				if (valueEnd > end - 1) return undefined;
				const itemText = arrayText.slice(trivia.next, valueEnd);
				const matches = vibeInlineEntryName(itemText) === serverKey;
				if (matches) {
					for (const comment of tomlCommentLines(itemText)) comments.push(comment);
					if (insertion !== undefined && !replaced) {
						pairs.push({
							leading: trivia.text,
							text: insertion,
							drop: false
						});
						replaced = true;
					} else {
						pairs.push({
							leading: trivia.text,
							text: itemText,
							drop: true
						});
					}
				} else {
					pairs.push({
						leading: trivia.text,
						text: itemText,
						drop: false
					});
				}
				index = valueEnd;
			}
			const trailingInsertion = replaced ? undefined : insertion;
			if (trailingInsertion === undefined && !replaced && pairs.every((pair) => !pair.drop)) return {
				text: arrayText,
				comments
			};
			return {
				text: rebuildDelimitedEntries(pairs, trailing, trailingInsertion, "[", "]"),
				comments
			};
		};
		formatVibeEntryLines = (entry, crlf) => {
			const fragment = withoutTrailingLineFeeds(stringifyVibeTableArray([entry], "mcp_servers"));
			return fragment.split("\n").map((line) => crlf ? `${line}\r` : line);
		};
		flushPending = (state) => {
			for (const line of state.pending) state.kept.push(line);
			state.pending.length = 0;
		};
		appendVibeLines = (kept, lines, crlf) => {
			for (const line of lines) kept.push(crlf && !line.endsWith("\r") ? `${line}\r` : line);
		};
		editVibeTargetSection = (blockText, replacement, { state, crlf }) => {
			const comments = tomlCommentLines(blockText);
			if (replacement === undefined && comments.length === 0) {
				state.pending.length = 0;
				return;
			}
			flushPending(state);
			appendVibeLines(state.kept, comments, crlf);
			if (replacement !== undefined) {
				for (const line of formatVibeEntryLines(replacement, crlf)) state.kept.push(line);
				state.replaced = true;
			}
		};
		handleVibeServerSection = (lineIndex, kind, context) => {
			const { lines, serverKey, entry, state } = context;
			const endIndex = vibeSectionRange(lines, lineIndex);
			const blockLines = lines.slice(lineIndex, endIndex);
			if (kind === "entry" || state.currentServerIsTarget) {
				const blockText = blockLines.map(stripCarriageReturn).join("\n");
				if (kind === "entry") state.currentServerIsTarget = vibeBlockServerName(blockText) === serverKey;
				if (state.currentServerIsTarget) {
					const replacement = kind === "entry" && !state.replaced ? entry : undefined;
					editVibeTargetSection(blockText, replacement, context);
					return endIndex;
				}
			}
			flushPending(state);
			for (const line of blockLines) state.kept.push(line);
			return endIndex;
		};
		handleVibeAssignment = (lineIndex, assignment, context) => {
			const { source, lines, lineStarts, tablePath, serverKey, entry, crlf, state } = context;
			const span = tomlAssignmentSpan(source, lineStarts, lineIndex, assignment.equals);
			const open = skipWsAndComments(source, span.valueOffset);
			const isRootInlineServers = tablePath.length === 0 && assignment.segments.length === 1 && assignment.segments[0] === "mcp_servers" && source[open] === "[";
			flushPending(state);
			if (isRootInlineServers) {
				const edited = editInlineVibeServerArray(source.slice(open, span.valueEnd), serverKey, entry);
				const replacement = edited === undefined ? source.slice(span.lineStart, span.statementEnd) : `${source.slice(span.lineStart, open)}${edited.text}${source.slice(span.valueEnd, span.statementEnd)}`;
				for (const piece of replacement.split("\n")) state.kept.push(piece);
				if (edited !== undefined) appendVibeLines(state.kept, edited.comments, crlf);
				state.inlineArray = true;
				state.replaced = true;
			} else {
				for (let i = lineIndex; i <= span.endLine; i += 1) state.kept.push(lines[i] ?? "");
			}
			return span.endLine + 1;
		};
		upsertVibeServerSection = (originalText, serverKey, entry) => {
			const { source, lines, lineStarts, crlf } = tomlSourceLayout(originalText);
			const state = {
				kept: [],
				pending: [],
				replaced: false,
				inlineArray: false,
				currentServerIsTarget: false
			};
			const context = {
				lines,
				serverKey,
				entry,
				crlf,
				state
			};
			let mode = "none";
			let tablePath = [];
			let lineIndex = 0;
			while (lineIndex < lines.length) {
				const physical = lines[lineIndex] ?? "";
				const line = stripCarriageReturn(physical);
				if (mode !== "none") {
					mode = tomlStringModeAfter(line, mode);
					state.kept.push(physical);
					lineIndex += 1;
					continue;
				}
				const header = parseTomlTableHeader(line);
				if (header !== undefined) {
					tablePath = header.path;
					const section = vibeServerSection(header);
					if (section !== undefined) {
						lineIndex = handleVibeServerSection(lineIndex, section, context);
						continue;
					}
					flushPending(state);
					state.kept.push(physical);
					lineIndex += 1;
					continue;
				}
				const assignment = parseAssignment(line);
				if (assignment !== undefined) {
					lineIndex = handleVibeAssignment(lineIndex, assignment, {
						...context,
						source,
						lineStarts,
						tablePath
					});
					mode = "none";
					continue;
				}
				if (isBlankOrComment(line)) {
					if (line.trimStart().startsWith("#")) {
						flushPending(state);
						state.kept.push(physical);
					} else state.pending.push(physical);
					lineIndex += 1;
					continue;
				}
				mode = tomlStringModeAfter(line, "none");
				flushPending(state);
				state.kept.push(physical);
				lineIndex += 1;
			}
			flushPending(state);
			return finishTomlEdit(state.kept, originalText, crlf, entry !== undefined && !state.replaced && !state.inlineArray ? stringifyVibeTableArray([entry], "mcp_servers") : undefined);
		};
		withoutEmptyVibeServerArray = (document) => {
			if (!Array.isArray(document.mcp_servers) || document.mcp_servers.length > 0) return document;
			const { mcp_servers: empty, ...rest } = document;
			void empty;
			return rest;
		};
		serializeVibeConfiguration = (document, originalText) => {
			if (originalText === undefined || isEmptyClientConfigurationText(originalText)) return stringifyVibeToml(document);
			const edited = upsertVibeServerSection(originalText, PRODUCT_IDENTITY.mcpServerKey, vibeServerEntries(document, PRODUCT_IDENTITY.mcpServerKey).at(-1));
			if (!tomlTextHolds(edited, document, withoutEmptyVibeServerArray)) throw new VibeConfigurationEditError("Mistral Vibe CLI config.toml could not be edited in place without altering unrelated settings or comments; update the file manually instead.");
			return edited;
		};
	})))();
}

// dist/application/YamlConfigurationAliases.js
var resolveYamlEditPath, copyAliasComments, aliasTarget, validateAliasValue, newAnchorName, survivingAlias, copyAliasValue, preserveYamlAliasValues, copyYamlAliasSource;
function init_YamlConfigurationAliases() {
	return (init_YamlConfigurationAliases = __esmMin((() => {
		init_configurationErrors();
		resolveYamlEditPath = (document, path) => {
			const resolved = [];
			let current = document.contents;
			for (const name of path) {
				if (isAlias(current)) current = current.resolve(document);
				if (!isMap(current)) {
					resolved.push(name);
					current = undefined;
					continue;
				}
				const matches = current.items.filter((pair) => {
					const key = isAlias(pair.key) ? pair.key.resolve(document) : pair.key;
					return isScalar(key) && key.value === name;
				});
				if (matches.length > 1) throw new ConfigurationError(`YAML mapping contains more than one key resolving to ${JSON.stringify(name)}.`);
				const pair = matches[0];
				resolved.push(pair !== undefined && isNode(pair.key) ? pair.key : name);
				current = pair?.value;
			}
			return resolved;
		};
		copyAliasComments = (source, copy) => {
			for (const key of ["commentBefore", "comment"]) {
				const comment = source[key];
				if (comment === undefined) continue;
				copy[key] = copy[key] === undefined ? comment : `${copy[key]}\n${comment}`;
			}
			return copy;
		};
		aliasTarget = (source, context) => {
			const target = context.targets.get(source);
			if (target === undefined) throw new TypeError("Cannot preserve an unresolved YAML alias");
			return target;
		};
		validateAliasValue = (source, context) => {
			if (context.validated.has(source)) return;
			if (context.visiting.has(source)) throw new TypeError("Cannot preserve cyclic YAML aliases");
			context.visiting.add(source);
			visit(source, { Alias: (_key, node) => validateAliasValue(aliasTarget(node, context), context) });
			context.visiting.delete(source);
			context.validated.add(source);
		};
		newAnchorName = (anchor, context) => {
			let index = 1;
			let name = `${anchor}_rea_preserved`;
			while (context.names.has(name)) name = `${anchor}_rea_preserved_${index++}`;
			context.names.add(name);
			return name;
		};
		survivingAlias = (target, context) => {
			if (isAlias(target) || target.anchor === undefined) throw new TypeError("Invalid YAML alias target");
			if (!context.reusedNames.has(target.anchor)) return new Alias(target.anchor);
			let name = context.survivingNames.get(target);
			if (name === undefined) {
				name = newAnchorName(target.anchor, context);
				context.survivingNames.set(target, name);
			}
			return new Alias(name);
		};
		copyAliasValue = (source, context, cloned) => {
			if (isAlias(source)) {
				const target = aliasTarget(source, context);
				return copyAliasComments(source, context.removed.has(target) ? copyAliasValue(target, context) : survivingAlias(target, context));
			}
			if (context.visiting.has(source)) throw new TypeError("Cannot preserve cyclic YAML aliases");
			const retained = context.retained.get(source);
			if (retained !== undefined && !isAlias(retained) && retained.anchor !== undefined) return new Alias(retained.anchor);
			const copy = cloned ?? source.clone();
			if (!isNode(copy) || isAlias(copy)) throw new TypeError("Invalid YAML value copy");
			context.copied.add(source);
			if (source.anchor !== undefined) {
				copy.anchor = newAnchorName(source.anchor, context);
				context.retained.set(source, copy);
			}
			context.visiting.add(source);
			const child = (value, copied) => isNode(value) ? copyAliasValue(value, context, isNode(copied) ? copied : undefined) : copied;
			if (isMap(source) && isMap(copy)) {
				for (const [index, pair] of source.items.entries()) {
					const copied = copy.items[index];
					if (copied === undefined) continue;
					copied.key = child(pair.key, copied.key);
					copied.value = child(pair.value, copied.value);
				}
			} else if (isSeq(source) && isSeq(copy)) {
				copy.items = source.items.map((value, index) => child(value, copy.items[index]));
			}
			context.visiting.delete(source);
			return copy;
		};
		preserveYamlAliasValues = (document, previous) => {
			const roots = previous.filter(isNode);
			const removed = new Set();
			for (const root of roots) visit(root, { Value: (_key, node) => {
				if (node.anchor !== undefined) removed.add(node);
			} });
			if (removed.size === 0) return new Set();
			const targets = new Map();
			const anchors = new Map();
			const reusedNames = new Set();
			visit(document, {
				Alias: (_key, node) => {
					targets.set(node, anchors.get(node.source));
				},
				Value: (_key, node) => {
					if (node.anchor === undefined) return;
					if (anchors.has(node.anchor)) reusedNames.add(node.anchor);
					anchors.set(node.anchor, node);
				}
			});
			const context = {
				targets,
				removed,
				retained: new Map(),
				copied: new Set(),
				survivingNames: new Map(),
				visiting: new Set(),
				validated: new Set(),
				names: new Set(anchors.keys()),
				reusedNames
			};
			const replacements = new Map();
			visit(document, { Alias: (_key, node, path) => {
				if (!roots.some((root) => path.includes(root))) {
					const target = targets.get(node);
					if (target === undefined || !removed.has(target)) return;
					validateAliasValue(target, context);
					replacements.set(node, copyAliasComments(node, copyAliasValue(target, context)));
				}
			} });
			for (const [target, name] of context.survivingNames) if (!isAlias(target)) target.anchor = name;
			visit(document, { Alias: (_key, node) => {
				const replacement = replacements.get(node);
				if (replacement !== undefined) return replacement;
				const target = targets.get(node);
				const name = target === undefined ? undefined : context.survivingNames.get(target);
				return name === undefined ? undefined : copyAliasComments(node, new Alias(name));
			} });
			return context.copied;
		};
		copyYamlAliasSource = (source, document, visiting = new Set()) => {
			const node = isAlias(source) ? source.resolve(document) : source;
			if (isAlias(source) && node === undefined) throw new TypeError("Cannot edit an unresolved YAML alias");
			if (!isNode(node)) return node;
			if (visiting.has(node)) throw new TypeError("Cannot edit cyclic YAML aliases");
			visiting.add(node);
			const copied = node.clone();
			if (isScalar(copied) || isMap(copied) || isSeq(copied)) delete copied.anchor;
			if (isSeq(node) && isSeq(copied)) copied.items = node.items.map((item) => copyYamlAliasSource(item, document, visiting));
			else if (isMap(node) && isMap(copied)) copied.items.forEach((pair, index) => {
				const original = node.items[index];
				if (original === undefined) return;
				pair.key = copyYamlAliasSource(original.key, document, visiting);
				pair.value = copyYamlAliasSource(original.value, document, visiting);
			});
			if (isAlias(source)) {
				delete copied.commentBefore;
				delete copied.comment;
				if (source.commentBefore !== undefined) copied.commentBefore = source.commentBefore;
				if (source.comment !== undefined) copied.comment = source.comment;
			}
			visiting.delete(node);
			return copied;
		};
	})))();
}

// dist/application/YamlConfigurationSource.js
var yamlNumericValuesEqual, normalizeYamlInteger, isEmptyYamlRoot, yamlConfigurationValue, initializeEmptyYamlMapping, containsRetainedSource, yamlAliasValues, materializeUnresolvedYamlAliases, editYamlConfigurationMember, retainYamlConfigurationSource, retainYamlSequenceSource, resolvedStringKeys, retainYamlMapSource, isYamlMergeKey, retainYamlMergeSources, retainProjectedYamlKeys, sameResolvedScalarValue, retainYamlScalarSource;
function init_YamlConfigurationSource() {
	return (init_YamlConfigurationSource = __esmMin((() => {
		init_configurationErrors();
		init_valueCounts();
		init_YamlConfigurationAliases();
		init_YamlSequenceAnnotations();
		yamlNumericValuesEqual = (left, right) => {
			if (typeof left === "bigint" && typeof right === "bigint") return left === right;
			if (typeof left === "number" && typeof right === "number") return left === right || Number.isNaN(left) && Number.isNaN(right);
			const integer = typeof left === "bigint" ? left : right;
			const number = typeof left === "number" ? left : right;
			return Number.isFinite(number) && Number.isInteger(number) && BigInt(number) === integer;
		};
		normalizeYamlInteger = (_key, value) => typeof value === "bigint" && Number.isSafeInteger(Number(value)) ? Number(value) : value;
		isEmptyYamlRoot = (root) => root === null || isScalar(root) && root.value === null && root.source === "" && root.tag === undefined && root.anchor === undefined;
		yamlConfigurationValue = (document) => isEmptyYamlRoot(document.contents) ? {} : document.toJS({ reviver: normalizeYamlInteger });
		initializeEmptyYamlMapping = (document) => {
			const root = document.contents;
			if (isEmptyYamlRoot(root)) {
				const map = document.createNode({});
				if (isScalar(root)) map.commentBefore = [root.commentBefore, root.comment].filter((comment) => comment !== undefined).join("\n");
				document.contents = map;
			}
		};
		containsRetainedSource = (roots, retainedSources) => {
			if (retainedSources.size === 0) return false;
			let found = false;
			for (const root of roots) {
				if (!isNode(root)) continue;
				visit(root, { Value: (_key, node) => {
					if (retainedSources.has(node)) found = true;
				} });
			}
			return found;
		};
		yamlAliasValues = (root, document) => {
			const bindings = new Map();
			if (!isNode(root)) return bindings;
			visit(root, { Alias: (_key, alias) => {
				const target = alias.resolve(document);
				if (target !== undefined) bindings.set(alias, {
					target,
					value: target.toJS(document)
				});
			} });
			return bindings;
		};
		materializeUnresolvedYamlAliases = (document, bindings) => {
			if (bindings.size === 0) return;
			visit(document, { Alias: (_key, alias) => {
				const binding = bindings.get(alias);
				if (binding === undefined || alias.resolve(document) === binding.target) return undefined;
				const replacement = document.createNode(binding.value);
				if (alias.comment !== undefined) replacement.comment = alias.comment;
				if (alias.commentBefore !== undefined) replacement.commentBefore = alias.commentBefore;
				if (alias.spaceBefore !== undefined) replacement.spaceBefore = alias.spaceBefore;
				return replacement;
			} });
		};
		editYamlConfigurationMember = (document, sourcePath, value) => {
			const previous = document.getIn(sourcePath, true);
			const parent = value === undefined ? document.getIn(sourcePath.slice(0, -1), true) : undefined;
			const removedKey = isMap(parent) ? parent.items.find((pair) => pair.key === sourcePath.at(-1))?.key : undefined;
			const aliasValues = yamlAliasValues(previous, document);
			const retained = preserveYamlAliasValues(document, [previous, removedKey]);
			if (value === undefined) return document.deleteIn(sourcePath);
			document.setIn(sourcePath, isMap(previous) || isSeq(previous) ? retainYamlConfigurationSource(previous, document.createNode(value), retained, document) : value);
			materializeUnresolvedYamlAliases(document, aliasValues);
			return true;
		};
		retainYamlConfigurationSource = (previous, next, retainedSources, document) => {
			if ((isMap(previous) || isSeq(previous)) && (isMap(previous) && isMap(next) || isSeq(previous) && isSeq(next))) {
				if (!containsRetainedSource([previous], retainedSources) && isDeepStrictEqual(previous.toJS(document, { reviver: normalizeYamlInteger }), next.toJS(document, { reviver: normalizeYamlInteger }))) return previous;
			}
			if (isScalar(previous) && isScalar(next) && (previous.value === next.value || typeof previous.value === "bigint" && typeof next.value === "number" && yamlNumericValuesEqual(previous.value, next.value))) {
				if (!retainedSources.has(previous)) return previous;
				const copied = previous.clone();
				if (!isScalar(copied)) throw new TypeError("Invalid YAML scalar copy");
				delete copied.anchor;
				delete copied.comment;
				delete copied.commentBefore;
				delete copied.spaceBefore;
				return copied;
			}
			if (isNode(previous) && !retainedSources.has(previous)) {
				if (previous.comment !== undefined) next.comment = previous.comment;
				if (previous.commentBefore !== undefined) next.commentBefore = previous.commentBefore;
				if (previous.spaceBefore !== undefined) next.spaceBefore = previous.spaceBefore;
			}
			if (isMap(previous) && isMap(next)) {
				retainYamlMapSource(previous, next, retainedSources, document);
			} else if (isSeq(previous) && isSeq(next)) {
				retainYamlSequenceSource(previous, next, retainedSources, document);
			}
			return next;
		};
		retainYamlSequenceSource = (previous, next, retainedSources, document) => {
			const retain = (source, target) => retainYamlConfigurationSource(source, target, retainedSources, document);
			const stringItems = (items) => items.every((item) => isScalar(item) && typeof item.value === "string");
			if (stringItems(previous.items) && stringItems(next.items)) {
				retainYamlSequenceAnnotations(previous, next, (item) => isScalar(item) ? item.value : undefined, retain, (source) => !retainedSources.has(source));
				return;
			}
			next.items = next.items.map((item, index) => isNode(item) ? retain(previous.items[index], item) : item);
		};
		resolvedStringKeys = (map, document) => {
			const resolved = new Map();
			const aliased = new Map();
			for (const pair of map.items) {
				if (isScalar(pair.key) && typeof pair.key.value === "string") resolved.set(pair, pair.key.value);
				else if (isAlias(pair.key)) {
					const target = pair.key.resolve(document);
					if (isScalar(target) && typeof target.value === "string") aliased.set(pair, target.value);
				}
			}
			const counts = countValues([...resolved.values(), ...aliased.values()]);
			for (const [pair, key] of aliased) if (counts.get(key) === 1) resolved.set(pair, key);
			return resolved;
		};
		retainYamlMapSource = (previous, next, retainedSources, document) => {
			const hasMerges = retainYamlMergeSources(previous, next, document);
			const { hasSourceOnlyKeys, entries } = retainProjectedYamlKeys(previous, next, retainedSources, document);
			const matched = new Map();
			for (const pair of next.items) {
				if (previous.items.includes(pair)) continue;
				const key = isScalar(pair.key) ? pair.key.value : undefined;
				const prior = typeof key === "string" ? entries.get(key) : undefined;
				if (prior === undefined) continue;
				matched.set(pair, prior);
				pair.key = isAlias(prior.key) ? prior.key : isNode(pair.key) ? retainYamlConfigurationSource(prior.key, pair.key, retainedSources, document) : prior.key;
				if (isNode(pair.value)) pair.value = retainYamlConfigurationSource(prior.value, pair.value, retainedSources, document);
			}
			if (hasSourceOnlyKeys || hasMerges) {
				const positions = new Map(previous.items.map((pair, index) => [pair, index]));
				const position = (pair) => {
					const key = isScalar(pair.key) ? pair.key.value : undefined;
					const original = positions.has(pair) ? pair : matched.get(pair) ?? (typeof key === "string" ? entries.get(key) : undefined);
					return original === undefined ? Infinity : positions.get(original) ?? Infinity;
				};
				next.items.sort((left, right) => position(left) - position(right));
			}
		};
		isYamlMergeKey = (key) => isScalar(key) && typeof key.value === "symbol" && key.source === "<<";
		retainYamlMergeSources = (previous, next, document) => {
			const merges = previous.items.filter((pair) => isYamlMergeKey(pair.key));
			if (merges.length === 0) return false;
			const inherited = new YAMLMap(document.schema);
			inherited.items = merges;
			const direct = new YAMLMap(document.schema);
			direct.items = previous.items.filter((pair) => !isYamlMergeKey(pair.key));
			const project = (map) => map.toJS(document, { reviver: normalizeYamlInteger });
			const inheritedValues = project(inherited);
			const directValues = project(direct);
			const desired = project(next);
			const inheritedUnchanged = new Set();
			for (const [key, value] of Object.entries(inheritedValues)) {
				if (!Object.hasOwn(desired, key)) throw new ConfigurationError(`Cannot remove inherited YAML setting ${JSON.stringify(key)} while retaining its merge.`);
				if (Object.hasOwn(directValues, key)) continue;
				if (isDeepStrictEqual(value, desired[key])) inheritedUnchanged.add(key);
			}
			next.items = [...merges, ...next.items.filter((pair) => {
				const key = isScalar(pair.key) ? pair.key.value : undefined;
				return typeof key !== "string" || !inheritedUnchanged.has(key);
			})];
			return true;
		};
		retainProjectedYamlKeys = (previous, next, retainedSources, document) => {
			const groups = new Map();
			const sourceOnlyGroups = new Map();
			const entries = new Map();
			const stringKeys = resolvedStringKeys(previous, document);
			for (const pair of previous.items) {
				if (isYamlMergeKey(pair.key)) continue;
				let key;
				const stringKey = stringKeys.get(pair);
				if (stringKey !== undefined) {
					key = stringKey;
					entries.set(key, pair);
				} else {
					const singleton = new YAMLMap(document.schema);
					singleton.items.push(new Pair(pair.key, null));
					const projected = singleton.toJS(document);
					if (typeof projected !== "object" || projected === null) throw new ConfigurationError("YAML mapping key could not be resolved safely");
					const [projectedKey] = Object.keys(projected);
					if (projectedKey === undefined || Object.keys(projected).length !== 1) throw new ConfigurationError("YAML mapping key could not be resolved safely");
					key = projectedKey;
				}
				const group = groups.get(key) ?? [];
				group.push(pair);
				groups.set(key, group);
				if (stringKey === undefined) sourceOnlyGroups.set(key, group);
			}
			if (sourceOnlyGroups.size > 0) {
				const oldValue = previous.toJS(document, { reviver: normalizeYamlInteger });
				const newValue = next.toJS(document, { reviver: normalizeYamlInteger });
				if (typeof oldValue !== "object" || oldValue === null || typeof newValue !== "object" || newValue === null) throw new ConfigurationError("YAML mapping could not be compared safely");
				const oldProperties = oldValue;
				const newProperties = newValue;
				for (const [key, group] of sourceOnlyGroups) {
					if (!Object.hasOwn(newProperties, key) || !isDeepStrictEqual(oldProperties[key], newProperties[key])) throw new ConfigurationError(`Cannot safely change YAML mapping key ${JSON.stringify(key)} because its source identity is not a plain string key.`);
					if (containsRetainedSource(group.flatMap((pair) => [pair.key, pair.value]), retainedSources)) throw new ConfigurationError(`Cannot safely preserve YAML mapping key ${JSON.stringify(key)} while its anchor is moved.`);
				}
				next.items = next.items.flatMap((pair) => {
					const key = isScalar(pair.key) ? pair.key.value : undefined;
					const replacement = typeof key === "string" ? sourceOnlyGroups.get(key) : undefined;
					return replacement ?? [pair];
				});
			}
			return {
				hasSourceOnlyKeys: sourceOnlyGroups.size > 0,
				entries
			};
		};
		sameResolvedScalarValue = (left, right) => Object.is(left, right) || left instanceof Date && right instanceof Date && left.getTime() === right.getTime();
		retainYamlScalarSource = (tag) => {
			if (typeof tag === "string" || tag.collection !== undefined) return tag;
			const { stringify } = tag;
			if (stringify === undefined) return tag;
			return {
				...tag,
				stringify: (item, context, ...rest) => {
					const { source } = item;
					if (source === undefined) return stringify(item, context, ...rest);
					const reader = context.doc.schema.tags.find((candidate) => candidate.default === true && candidate.test?.test(source) === true);
					const read = reader?.resolve(source, () => undefined, context.doc.options);
					return sameResolvedScalarValue(isScalar(read) ? read.value : read, item.value) ? source : stringify(item, context, ...rest);
				}
			};
		};
	})))();
}

// dist/application/GooseConfigurationYaml.js
var nativeIntegerSyntax, leadingZeroDigits, finiteFloatSyntax, nativeFloatSyntax, minimumI64, maximumU64, minimumI128, maximumU128, nativeGooseInteger, nativeGooseFloat, implicitGooseNumber, gooseScalarTags, gooseYamlOptions, GooseConfigurationYamlError, GooseDuplicateMemberError, duplicatePath, parseGooseDocument, gooseDocumentValue, parseGooseConfigurationYaml, stringifyGooseConfigurationYaml, editGooseConfigurationYaml;
function init_GooseConfigurationYaml() {
	return (init_GooseConfigurationYaml = __esmMin((() => {
		init_configurationErrors();
		init_YamlConfigurationAliases();
		init_YamlConfigurationSource();
		nativeIntegerSyntax = /^[+-]?(?:0|[1-9][0-9]*|0b[01]+|0o[0-7]+|0x[0-9a-fA-F]+)$/;
		leadingZeroDigits = /^[+-]?0[0-9]+$/;
		finiteFloatSyntax = /^[+-]?(?:[0-9]+(?:\.[0-9]*)?|\.[0-9]+)(?:[eE][+-]?[0-9]+)?$/;
		nativeFloatSyntax = /^(?![+-]?0[0-9]+$)(?:[+-]?(?:[0-9]+(?:\.[0-9]*)?|\.[0-9]+)(?:[eE][+-]?[0-9]+)?|[+-]?\.(?:inf|Inf|INF)|\.(?:nan|NaN|NAN))$/;
		minimumI64 = -(1n << 63n);
		maximumU64 = (1n << 64n) - 1n;
		minimumI128 = -(1n << 127n);
		maximumU128 = (1n << 128n) - 1n;
		nativeGooseInteger = (source) => {
			if (!nativeIntegerSyntax.test(source)) return undefined;
			const negative = source.startsWith("-");
			const unsigned = source.replace(/^[+-]/, "");
			const prefix = /^0[box]/.exec(unsigned)?.[0] ?? "";
			const radix = prefix === "0b" ? 2 : prefix === "0o" ? 8 : prefix === "0x" ? 16 : 10;
			const digits = unsigned.slice(prefix.length).replace(/^0+/, "") || "0";
			const maximumMagnitude = negative ? -minimumI128 : maximumU128;
			if (digits.length > maximumMagnitude.toString(radix).length) return undefined;
			const magnitude = BigInt(`${prefix}${digits}`);
			const value = negative ? -magnitude : magnitude;
			if (value < minimumI128 || value > maximumU128) return undefined;
			if (value < minimumI64 || value > maximumU64) throw new TypeError("Goose serde_yaml Value cannot represent an i128/u128 integer");
			return value;
		};
		nativeGooseFloat = (source) => {
			if (/^[+]?\.(?:inf|Inf|INF)$/.test(source)) return Infinity;
			if (/^-\.(?:inf|Inf|INF)$/.test(source)) return -Infinity;
			if (/^\.(?:nan|NaN|NAN)$/.test(source)) return NaN;
			if (!finiteFloatSyntax.test(source)) return undefined;
			const value = Number(source);
			return Number.isFinite(value) ? value : undefined;
		};
		implicitGooseNumber = (source) => {
			const integer = nativeGooseInteger(source);
			if (integer !== undefined) return integer;
			if (leadingZeroDigits.test(source)) return source;
			return nativeGooseFloat(source) ?? source;
		};
		gooseScalarTags = (tags) => {
			const scalar = (name) => {
				const tag = tags.find((candidate) => typeof candidate !== "string" && candidate.collection === undefined && candidate.tag === `tag:yaml.org,2002:${name}` && candidate.format === undefined);
				if (tag === undefined) throw new Error(`Missing YAML core ${name} scalar tag`);
				return tag;
			};
			const integer = scalar("int");
			const float = scalar("float");
			const explicit = (tag, resolve) => {
				const { test: _test, ...rest } = tag;
				return {
					...rest,
					default: false,
					resolve
				};
			};
			return [
				...tags.filter((tag) => typeof tag === "string" || tag.tag !== integer.tag && tag.tag !== float.tag),
				retainYamlScalarSource({
					...integer,
					test: nativeIntegerSyntax,
					resolve: implicitGooseNumber
				}),
				retainYamlScalarSource({
					...float,
					test: nativeFloatSyntax,
					resolve: implicitGooseNumber
				}),
				explicit(integer, (source) => {
					const value = nativeGooseInteger(source);
					if (value === undefined) throw new TypeError("Invalid Goose integer scalar");
					return value;
				}),
				explicit(float, (source) => {
					const value = nativeGooseFloat(source);
					if (value === undefined) throw new TypeError("Invalid Goose float scalar");
					return value;
				}),
				explicit(scalar("bool"), (source) => {
					if (/^(?:true|True|TRUE)$/.test(source)) return true;
					if (/^(?:false|False|FALSE)$/.test(source)) return false;
					throw new TypeError("Invalid Goose boolean scalar");
				}),
				explicit(scalar("null"), (source) => {
					if (/^(?:null|Null|NULL|~)$/.test(source)) return null;
					throw new TypeError("Invalid Goose null scalar");
				})
			];
		};
		gooseYamlOptions = {
			version: "1.2",
			schema: "core",
			intAsBigInt: true,
			logLevel: "error",
			customTags: gooseScalarTags
		};
		GooseConfigurationYamlError = class extends ConfigurationError {};
		GooseDuplicateMemberError = class extends GooseConfigurationYamlError {
			path;
			kind = "shadowed_member";
			constructor(path, cause) {
				super(`Goose YAML contains a duplicate mapping member at ${path.join(".") || "the document root"}`, { cause });
				this.path = path;
			}
		};
		duplicatePath = (node, offset, path = []) => {
			if (isMap(node)) {
				for (const pair of node.items) {
					const key = isScalar(pair.key) ? pair.key : undefined;
					const next = key === undefined ? path : [...path, String(key.value)];
					if (key?.range?.[0] === offset) return next;
					const nested = duplicatePath(pair.value, offset, next);
					if (nested !== undefined) return nested;
				}
			} else if (isSeq(node)) {
				for (const [index, item] of node.items.entries()) {
					const nested = duplicatePath(item, offset, [...path, String(index)]);
					if (nested !== undefined) return nested;
				}
			}
			return undefined;
		};
		parseGooseDocument = (text) => {
			const document = parseDocument$1(text, gooseYamlOptions);
			const failure = document.errors[0] ?? document.warnings[0];
			if (failure?.code === "DUPLICATE_KEY") throw new GooseDuplicateMemberError(duplicatePath(document.contents, failure.pos[0]) ?? [], failure);
			if (failure !== undefined) throw new GooseConfigurationYamlError("Invalid or unsupported Goose YAML", { cause: failure });
			return document;
		};
		gooseDocumentValue = (document) => {
			try {
				return yamlConfigurationValue(document);
			} catch (cause) {
				throw new GooseConfigurationYamlError("Goose YAML values could not be resolved", { cause });
			}
		};
		parseGooseConfigurationYaml = (text) => gooseDocumentValue(parseGooseDocument(text));
		stringifyGooseConfigurationYaml = (document) => new Document(document, gooseYamlOptions).toString({ lineWidth: 0 });
		editGooseConfigurationYaml = (text, path, value) => {
			const document = parseGooseDocument(text);
			gooseDocumentValue(document);
			initializeEmptyYamlMapping(document);
			if (!isMap(document.contents)) throw new GooseConfigurationYamlError("Goose configuration root must be a mapping");
			for (let length = 1; length < path.length; length++) {
				const parent = resolveYamlEditPath(document, path.slice(0, length));
				let previous = document.getIn(parent, true);
				if (isAlias(previous)) {
					previous = copyYamlAliasSource(previous, document);
					document.setIn(parent, previous);
				}
				if (previous === undefined && !document.hasIn(parent)) {
					if (value === undefined) return text;
					document.setIn(parent, document.createNode({}));
				} else if (!isMap(previous)) throw new GooseConfigurationYamlError(`Goose configuration ${path.slice(0, length).join(".")} must be a mapping`);
			}
			const sourcePath = resolveYamlEditPath(document, path);
			if (!editYamlConfigurationMember(document, sourcePath, value)) return text;
			return document.toString({ lineWidth: 0 });
		};
	})))();
}

// dist/application/RegistrationEnvironmentValidation.js
var validateRegistrationEnvironment;
function init_RegistrationEnvironmentValidation() {
	return (init_RegistrationEnvironmentValidation = __esmMin((() => {
		init_analysisSettings();
		init_ghidraCancelGrace();
		init_ghidraCheckpointSaveWait();
		init_environment();
		init_configurationErrors();
		init_result();
		init_snapshotEnvironment();
		validateRegistrationEnvironment = (values, expressionSettings, validation, platform) => {
			const runtimeEnvironment = snapshotEnvironment(values, platform);
			const unresolvedSettings = new Set(Object.keys(snapshotEnvironment(Object.fromEntries([...expressionSettings].map((name) => [name, ""])), platform)));
			const validated = validation === "fragment" ? parseEnvironmentValues(runtimeEnvironment, unresolvedSettings) : parseEnvironment(runtimeEnvironment, unresolvedSettings);
			if (!validated.ok) return validated;
			const seedIssues = [
				...inspectAnalysisSettingSeeds(runtimeEnvironment, unresolvedSettings),
				...inspectGhidraCancelGrace(runtimeEnvironment, unresolvedSettings),
				...inspectGhidraCheckpointSaveWait(runtimeEnvironment, unresolvedSettings)
			];
			if (seedIssues.length > 0) return err(new ConfigurationError("Invalid REA environment configuration", { settings: seedIssues }));
			return ok({
				configuration: validated.value,
				runtimeEnvironment,
				unresolvedSettings
			});
		};
	})))();
}

// dist/application/ClientDeadlines.js
var unitMs, CLIENT_DEADLINE_EXPRESSION, readDeadline, requiredDeadlineMs, planClientDeadlines, formatValue, coverage, clientDeadlineAdvisories;
function init_ClientDeadlines() {
	return (init_ClientDeadlines = __esmMin((() => {
		init_mcpStartupPolicy();
		unitMs = (setting) => setting.unit === "seconds" ? 1e3 : 1;
		CLIENT_DEADLINE_EXPRESSION = Symbol("client deadline expression");
		readDeadline = (deadline, entry) => {
			const setting = deadline.settings.find(({ key }) => entry[key] !== undefined);
			if (setting === undefined) return deadline.defaultMs === undefined ? { kind: "unset" } : {
				kind: "default",
				ms: deadline.defaultMs
			};
			const value = entry[setting.key];
			if (value === CLIENT_DEADLINE_EXPRESSION) return {
				kind: "expression",
				setting
			};
			const number = typeof value === "bigint" || typeof value === "number" ? Number(value) : Number.NaN;
			if (!(Number.isFinite(number) && number > 0)) return { kind: "unset" };
			const ms = number * unitMs(setting);
			return {
				kind: "configured",
				setting,
				ms: deadline.maximumMs === undefined ? ms : Math.min(ms, deadline.maximumMs)
			};
		};
		requiredDeadlineMs = (deadline, inputs) => deadline.covers === "startup" ? MCP_STARTUP_POLICY.clientStartupTimeoutMs : Math.max(recommendedMcpToolTimeoutMs(inputs), deadline.covers === "startup_and_tool_call" ? MCP_STARTUP_POLICY.clientStartupTimeoutMs : 0);
		planClientDeadlines = (deadlines, entry, inputs) => deadlines.map((deadline) => {
			const current = readDeadline(deadline, entry);
			const requiredMs = requiredDeadlineMs(deadline, inputs);
			if (deadline.progressResets === true || current.kind === "expression") return {
				deadline,
				current,
				requiredMs
			};
			const currentMs = current.kind === "unset" ? undefined : current.ms;
			if (currentMs !== undefined && currentMs >= requiredMs) return {
				deadline,
				current,
				requiredMs
			};
			const [setting] = deadline.settings;
			const targetMs = Math.min(requiredMs, deadline.maximumMs ?? requiredMs);
			const value = Math.ceil(targetMs / unitMs(setting));
			const writtenMs = value * unitMs(setting);
			const write = currentMs === undefined || writtenMs > currentMs ? {
				setting,
				value
			} : undefined;
			const resultMs = write === undefined ? currentMs : writtenMs;
			return {
				deadline,
				current,
				requiredMs,
				...write === undefined ? {} : { write },
				...resultMs < requiredMs ? { shortfallMs: resultMs } : {}
			};
		});
		formatValue = (ms, setting) => setting.unit === "seconds" ? `${String(Math.ceil(ms / 1e3))} seconds` : `${String(ms)} ms`;
		coverage = (deadline) => deadline.covers === "startup" ? "startup" : deadline.covers === "tool_call" ? "tool-call" : "startup and tool-call";
		clientDeadlineAdvisories = (clientName, plans, inputs) => plans.flatMap((plan) => {
			const { deadline, current, requiredMs, write, shortfallMs } = plan;
			if (current.kind === "expression") return [`The effective timeout is unknown because ${current.setting.key} is a caller-owned expression.`];
			if (write === undefined && shortfallMs === undefined) return [];
			const [setting] = deadline.settings;
			const observed = current.kind === "configured" ? `The configured ${current.setting.key} (${formatValue(current.ms, current.setting)})` : current.kind === "default" ? `${clientName}'s built-in ${coverage(deadline)} timeout (${formatValue(current.ms, setting)}, used while ${setting.key} is unset)` : `${setting.key} is unset, so the ${coverage(deadline)} timeout`;
			const need = deadline.covers === "startup" ? `REA's ${formatValue(requiredMs, setting)} client startup recommendation` : `the ${formatValue(requiredMs, setting)} REA recommends: its known provider allowance (${String(mcpProviderDeadlineAllowanceMs(inputs))} ms) plus ${formatValue(MCP_STARTUP_POLICY.toolOperationHeadroomMs, setting)} of operation headroom`;
			const repair = write === undefined ? "" : ` Setup writes ${setting.key} = ${String(write.value)}; it never lowers a longer value.`;
			const limit = shortfallMs === undefined || deadline.maximumMs === undefined ? "" : ` ${clientName} caps ${setting.key} at ${formatValue(deadline.maximumMs, setting)}, so lower ${mcpProviderDeadlineControl(inputs)} or split long work into smaller calls.`;
			return [`${observed} is shorter than ${need}.${repair}${limit}`];
		});
	})))();
}

// dist/application/DshCordisPatch.js
var DSH_ENTRY_ID, DSH_CLIENT_PACKAGE, LAUNCHER_KEYS, PATCH_ROUTING_KEYS, isPatchRecord, DshCordisDocument, DshCordisEdit, dshDocument, parseDshCordisDocument, editDshDocument, serializeDshDocument, dshDeadlineValue, dshClientRegistrationEntry;
function init_DshCordisPatch() {
	return (init_DshCordisPatch = __esmMin((() => {
		init_RegistrationEnvironmentValidation();
		init_configurationErrors();
		init_result();
		init_DshCordisYaml();
		init_UserConfigurationLocation();
		init_isRecord();
		init_ClientDeadlines();
		DSH_ENTRY_ID = "rea-mcp";
		DSH_CLIENT_PACKAGE = "@deepseek-ai/dsh-mcp-client";
		LAUNCHER_KEYS = new Set([
			"serverName",
			"transport",
			"command",
			"args"
		]);
		PATCH_ROUTING_KEYS = new Set([
			"id",
			"name",
			"insert"
		]);
		isPatchRecord = (value) => isRecord(value) && !(value instanceof CordisExpression);
		DshCordisDocument = class {
			#yaml;
			#operations;
			#fields = new Map();
			#entryNode;
			#insertions;
			#unknownSelector = false;
			#unknownStructure = false;
			#malformedStructure = false;
			#editabilityError;
			config;
			constructor(text) {
				this.#yaml = new DshCordisYaml(text);
				const root = this.#yaml.document.contents;
				if (!isSeq(root)) throw new CordisDocumentError("Cordis patches must be a list");
				const operations = [];
				let insertions = 0;
				let groupOwnership;
				for (const source of root.items) {
					const map = this.#map(source);
					if (map === undefined) {
						if (this.#yaml.value(source) instanceof CordisExpression) this.#unknownStructure = true;
						else this.#malformedStructure = true;
						continue;
					}
					const insertionSource = this.#yaml.field(map, "insert");
					const inserted = this.#yaml.resolve(insertionSource);
					const targetId = this.#id(map);
					const direct = !isSeq(inserted) && targetId === "rea-mcp";
					const inspected = isSeq(inserted) ? this.#inspectInsertion(inserted, insertionSource) : undefined;
					const insertion = inspected?.insertion;
					this.#unknownStructure ||= inspected?.unknownStructure === true;
					this.#malformedStructure ||= inspected?.malformedStructure === true;
					const insertedValue = this.#yaml.value(inserted);
					if (insertedValue instanceof CordisExpression) this.#unknownStructure = true;
					else if (insertedValue != null && !isSeq(inserted)) this.#malformedStructure = true;
					operations.push({
						source,
						map,
						insertion,
						direct
					});
					if (insertion !== undefined) {
						if (targetId !== undefined) groupOwnership = "targets a group with unknown activity";
						else if (insertion.groups.size > 0) groupOwnership ??= "is nested in a group";
						for (const entry of insertion.ownedRows.values()) {
							insertions += 1;
							this.#entryNode = entry;
							this.#fields.clear();
							this.#unknownSelector = false;
							this.#readFields(entry);
						}
					} else if (direct) {
						if (insertions === 0) continue;
						const selector = this.#yaml.value(this.#yaml.field(map, "name"));
						if (selector instanceof CordisExpression || selector && this.#field("name") instanceof CordisExpression) {
							this.#unknownSelector = true;
							continue;
						}
						if (selector && selector !== this.#field("name")) continue;
						this.#readFields(map, new Set(["id", "name"]));
					}
				}
				this.#operations = operations;
				this.#insertions = insertions;
				this.#editabilityError = this.#unknownStructure ? new CordisDocumentError("Expression-backed Cordis patches have unknown structure; use literal patches before setup") : this.#malformedStructure ? new CordisDocumentError("Malformed Cordis patches cannot be edited safely; use mapping entries and insert lists before setup") : groupOwnership !== undefined ? new CordisDocumentError(`Cordis REA insertion ${groupOwnership}; use a direct insertion before setup`) : this.#unknownSelector ? new CordisDocumentError("Expression-backed Cordis name selectors have unknown applicability; use literal selectors before setup", { settings: [{
					setting: "name",
					constraint: "Use literal selectors before setup"
				}] }) : undefined;
				const config = this.#field("config");
				this.config = insertions === 0 ? undefined : isPatchRecord(config) ? config : {};
			}
			#map(node) {
				const map = this.#yaml.resolve(node);
				return isMap(map) ? map : undefined;
			}
			#inspectInsertion(list, source) {
				let unknownStructure = false;
				let malformedStructure = false;
				const ownedRows = new Map();
				const groups = new Map();
				for (const [index, source] of list.items.entries()) {
					const row = this.#map(source);
					if (row === undefined) {
						if (this.#yaml.value(source) instanceof CordisExpression) unknownStructure = true;
						else malformedStructure = true;
						continue;
					}
					if (this.#id(row) === "rea-mcp") {
						ownedRows.set(index, row);
						continue;
					}
					const group = this.#yaml.value(this.#yaml.field(row, "group"));
					if (group !== true && !(group instanceof CordisExpression)) continue;
					const configSource = this.#yaml.field(row, "config");
					const config = this.#yaml.resolve(configSource);
					if (!isSeq(config)) {
						if (isScalar(config) && this.#yaml.value(config) instanceof CordisExpression) unknownStructure = true;
						continue;
					}
					const nested = this.#inspectInsertion(config, configSource);
					unknownStructure ||= nested.unknownStructure;
					if (group === true) {
						malformedStructure ||= nested.malformedStructure;
						if (nested.insertion !== undefined) groups.set(index, nested.insertion);
					} else {
						unknownStructure ||= nested.insertion !== undefined;
					}
				}
				return {
					insertion: ownedRows.size > 0 || groups.size > 0 ? {
						source,
						list,
						ownedRows,
						groups
					} : undefined,
					unknownStructure,
					malformedStructure
				};
			}
			#id(map) {
				const id = this.#yaml.value(this.#yaml.field(map, "id"));
				if (id instanceof CordisExpression) throw new CordisDocumentError("Expression-backed Cordis IDs have unknown ownership; use literal IDs before changing registrations");
				return id;
			}
			#field(key) {
				return this.#yaml.value(this.#fields.get(key));
			}
			#readFields(map, omitted = new Set()) {
				for (const pair of map.items) {
					const key = this.#yaml.value(pair.key);
					if (typeof key === "string" && !omitted.has(key)) this.#fields.set(key, pair.value);
				}
			}
			get carriesEntry() {
				return this.#operations.some((op) => op.direct || op.insertion !== undefined);
			}
			get hasUnknownStructure() {
				return this.#unknownStructure;
			}
			get editabilityError() {
				return this.#editabilityError;
			}
			get ready() {
				const disabled = this.#field("disabled");
				return this.#insertions === 1 && this.#editabilityError === undefined && this.#field("name") === "@deepseek-ai/dsh-mcp-client" && (disabled === undefined || disabled === false);
			}
			environment(overrides, validation, platform) {
				const config = this.#field("config");
				if (config instanceof CordisExpression) return err(new ConfigurationError("Expression-backed Cordis config cannot be safely edited", { settings: [{
					setting: "config",
					constraint: "Use a literal mapping to preserve caller fields during setup"
				}] }));
				if (config !== undefined && !isPatchRecord(config)) return err(new ConfigurationError("Cordis REA config must be a mapping", { settings: [{
					setting: "config",
					constraint: "Use a literal mapping before setup"
				}] }));
				const raw = this.config?.env;
				if (raw !== undefined && !isPatchRecord(raw)) return err(new ConfigurationError("Cordis server environment must be a mapping"));
				const literals = Object.create(null);
				const unresolvedSettings = new Set();
				const { values: sourceValues } = mergeRegistrationEnvironment(raw ?? {}, overrides, platform);
				for (const [key, value] of Object.entries(sourceValues)) {
					if (value instanceof CordisExpression) {
						unresolvedSettings.add(key);
						continue;
					}
					if (typeof value !== "string") return err(new ConfigurationError("Invalid Cordis server environment", { settings: [{
						setting: `env.${key}`,
						constraint: "Environment values must be strings or Cordis expressions"
					}] }));
					literals[key] = value;
				}
				const validated = validateRegistrationEnvironment(literals, unresolvedSettings, validation, platform);
				return validated.ok ? ok({
					values: literals,
					sourceValues,
					...validated.value
				}) : validated;
			}
			desired(command, overrides, platform, deadlines) {
				if (this.#editabilityError !== undefined) return err(this.#editabilityError);
				const environment = this.environment(overrides, "effective", platform);
				if (!environment.ok) return environment;
				const env = environment.value.sourceValues;
				const desired = {
					...this.config,
					...dshClientRegistrationEntry(command)
				};
				delete desired.env;
				if (Object.keys(env).length > 0) desired.env = env;
				if (deadlines !== undefined) {
					for (const { write } of planClientDeadlines(deadlines.declared, Object.fromEntries(Object.entries(this.config ?? {}).map(([key, value]) => [key, dshDeadlineValue(value)])), deadlines.inputs)) if (write !== undefined) desired[write.setting.key] = write.value;
				}
				return ok(desired);
			}
			serialize(edit) {
				const desired = edit?.desired;
				if (this.#editabilityError !== undefined && (this.#unknownStructure || desired !== undefined)) throw this.#editabilityError;
				const root = this.#yaml.document.contents;
				if (!isSeq(root)) throw new CordisDocumentError("Cordis patches must be a list");
				const replacements = new Map();
				const invalidated = new Set(this.#operations.flatMap((op) => op.direct || op.insertion !== undefined ? this.#yaml.anchors(op.source) : []));
				let carried = false;
				for (const op of this.#operations) {
					if (op.direct) {
						replacements.set(op.source, undefined);
						continue;
					}
					if (op.insertion === undefined) continue;
					const copy = this.#detachContainer(op.source, invalidated);
					if (!isMap(copy)) throw new CordisDocumentError("Cordis operation is not a mapping");
					const inserted = this.#detachContainer(op.insertion.source, invalidated);
					if (!isSeq(inserted)) throw new CordisDocumentError("Cordis insertion is not a list");
					copy.set("insert", inserted);
					this.#editInsertion(inserted, op.insertion, invalidated, () => {
						if (carried || edit === undefined) return undefined;
						carried = true;
						return this.#entry(edit.desired, edit.platform, invalidated);
					});
					const kept = inserted.items.length > 0 || this.#id(op.map) !== "rea-mcp" && copy.items.some((pair) => !PATCH_ROUTING_KEYS.has(this.#yaml.key(pair.key)));
					replacements.set(op.source, kept ? copy : undefined);
				}
				const output = this.#yaml.document.clone();
				const outputRoot = output.contents;
				if (!isSeq(outputRoot)) throw new CordisDocumentError("Cordis patches must be a list");
				outputRoot.items = root.items.flatMap((source) => {
					const copy = replacements.has(source) ? replacements.get(source) : this.#yaml.copy(source, invalidated);
					return copy === undefined ? [] : [copy];
				});
				if (!carried && desired !== undefined) outputRoot.items.push(output.createNode({ insert: [{
					id: DSH_ENTRY_ID,
					name: DSH_CLIENT_PACKAGE,
					config: desired
				}] }));
				return output.toString({ lineWidth: 0 });
			}
			#detachContainer(source, invalidated) {
				const copy = this.#yaml.detach(this.#yaml.resolve(source), invalidated);
				if (isAlias(source) && isNode(copy)) {
					const comments = [
						source.commentBefore,
						source.comment,
						copy.commentBefore
					].filter((comment) => comment !== undefined);
					if (comments.length > 0) copy.commentBefore = comments.join("\n");
					if (source.spaceBefore !== undefined) copy.spaceBefore = source.spaceBefore;
				}
				return copy;
			}
			#editInsertion(copy, insertion, invalidated, replaceOwned) {
				copy.items = copy.items.flatMap((entry, index) => {
					if (insertion.ownedRows.has(index)) {
						const replacement = replaceOwned?.();
						return replacement === undefined ? [] : [replacement];
					}
					const nested = insertion.groups.get(index);
					if (nested === undefined) return [entry];
					const source = insertion.list.items[index];
					const group = isAlias(source) ? this.#detachContainer(source, invalidated) : entry;
					if (!isMap(group)) throw new CordisDocumentError("Cordis group is not a mapping");
					const config = this.#detachContainer(nested.source, invalidated);
					if (!isSeq(config)) throw new CordisDocumentError("Cordis group config is not a list");
					this.#editInsertion(config, nested, invalidated);
					group.set("config", config);
					return [group];
				});
			}
			#entry(desired, platform, invalidated) {
				const entry = this.#yaml.detach(this.#entryNode, invalidated);
				if (!isMap(entry)) throw new CordisDocumentError("Cordis entry is not a mapping");
				this.#yaml.setValue(entry, "id", DSH_ENTRY_ID);
				this.#yaml.setValue(entry, "name", DSH_CLIENT_PACKAGE);
				entry.delete("disabled");
				for (const [key, value] of this.#fields) {
					if ([
						"id",
						"name",
						"config",
						"disabled"
					].includes(key)) continue;
					entry.set(key, this.#yaml.detach(value, invalidated));
				}
				const sourceConfig = this.#map(this.#fields.get("config"));
				const config = sourceConfig === undefined ? this.#yaml.document.createNode({}) : this.#yaml.detach(sourceConfig, invalidated);
				if (!isMap(config)) throw new CordisDocumentError("Cordis registration config is not a mapping");
				for (const key of LAUNCHER_KEYS) this.#yaml.setValue(config, key, desired[key]);
				if (typeof desired.toolCallTimeoutMs === "number") this.#yaml.setValue(config, "toolCallTimeoutMs", desired.toolCallTimeoutMs);
				const env = this.#map(this.#yaml.field(sourceConfig, "env"));
				const desiredEnv = desired.env;
				if (isPatchRecord(desiredEnv)) {
					const nextEnv = env === undefined ? this.#yaml.document.createNode({}) : this.#yaml.detach(env, invalidated);
					if (!isMap(nextEnv)) throw new CordisDocumentError("Cordis environment is not a mapping");
					for (const pair of [...nextEnv.items]) {
						const key = this.#yaml.key(pair.key);
						if (Object.hasOwn(desiredEnv, key)) {
							this.#yaml.renameKey(nextEnv, pair, key);
							continue;
						}
						const alias = platform === "win32" ? Object.keys(desiredEnv).find((name) => name.toUpperCase() === key.toUpperCase()) : undefined;
						if (alias === undefined) nextEnv.delete(pair.key);
						else this.#yaml.renameKey(nextEnv, pair, alias);
					}
					for (const [key, value] of Object.entries(desiredEnv)) {
						this.#yaml.setValue(nextEnv, key, value);
					}
					config.set("env", nextEnv);
				} else config.delete("env");
				entry.set("config", config);
				return entry;
			}
		};
		DshCordisEdit = class {
			source;
			registration;
			constructor(source, registration) {
				this.source = source;
				this.registration = registration;
			}
		};
		dshDocument = (document) => {
			if (!(document.cordis instanceof DshCordisDocument)) throw new CordisDocumentError("Missing Cordis document owner");
			return document.cordis;
		};
		parseDshCordisDocument = (text) => {
			const source = new DshCordisDocument(text);
			return {
				document: { cordis: source },
				servers: source.config === undefined ? {} : { rea: source.config },
				serversPath: [],
				dialect: "dsh",
				environmentKey: "env",
				legacyServers: {}
			};
		};
		editDshDocument = (parsed, registration) => ({ cordis: new DshCordisEdit(dshDocument(parsed.document), registration) });
		serializeDshDocument = (document) => {
			if (!(document.cordis instanceof DshCordisEdit)) throw new CordisDocumentError("Missing Cordis edit plan");
			return document.cordis.source.serialize(document.cordis.registration);
		};
		dshDeadlineValue = (value) => value instanceof CordisExpression ? CLIENT_DEADLINE_EXPRESSION : value;
		dshClientRegistrationEntry = (command, environment = {}) => {
			const [executable = "rea", ...args] = command;
			return {
				serverName: "rea",
				transport: "stdio",
				command: executable,
				args,
				...Object.keys(environment).length === 0 ? {} : { env: { ...environment } }
			};
		};
	})))();
}

// dist/application/HermesConfigurationYaml.js
var SOURCE_SCALAR_TAGS, timestampTag, timestampSource, hermesTimestampImplicit, floorDivide, civilDay, parseHermesTimestamp, numericValue, createHermesYamlOptions, stringifyHermesConfigurationYaml, parseHermesDocument, projectedYamlValue, projectedYamlPathExists, HermesConfigurationEditError, inheritedRegistrationRemovalError, inheritedYamlValue, inheritedYamlMapOverride, parseHermesConfigurationYaml, editHermesConfigurationYaml;
function init_HermesConfigurationYaml() {
	return (init_HermesConfigurationYaml = __esmMin((() => {
		init_gregorianCalendar();
		init_configurationErrors();
		init_YamlConfigurationAliases();
		init_YamlConfigurationSource();
		init_isRecord();
		SOURCE_SCALAR_TAGS = new Set([
			"tag:yaml.org,2002:int",
			"tag:yaml.org,2002:float",
			"tag:yaml.org,2002:timestamp"
		]);
		timestampTag = new Schema({ schema: "yaml-1.1" }).tags.find((tag) => tag.tag === "tag:yaml.org,2002:timestamp" && tag.collection === undefined);
		if (timestampTag === undefined) throw new Error("The YAML 1.1 schema must provide its timestamp tag");
		timestampSource = /^(\d{4})-(\d{1,2})-(\d{1,2})(?:(?:[Tt]|[ \t]+)(\d{1,2}):(\d{2}):(\d{2})(?:\.([0-9]*))?(?:[ \t]*(Z|([-+])(\d{1,2})(?::(\d{2}))?))?)?$/;
		hermesTimestampImplicit = /^(?:\d{4}-\d{2}-\d{2}|\d{4}-\d{1,2}-\d{1,2}(?:[Tt]|[ \t]+)\d{1,2}:\d{2}:\d{2}(?:\.[0-9]*)?(?:[ \t]*(?:Z|[-+]\d{1,2}(?::\d{2})?))?)$/;
		floorDivide = (value, divisor) => Math.floor(value / divisor);
		civilDay = (year, month, day) => {
			const adjustedYear = year - (month <= 2 ? 1 : 0);
			const era = floorDivide(adjustedYear, 400);
			const yearOfEra = adjustedYear - era * 400;
			const adjustedMonth = month + (month > 2 ? -3 : 9);
			const dayOfYear = floorDivide(153 * adjustedMonth + 2, 5) + day - 1;
			const dayOfEra = yearOfEra * 365 + floorDivide(yearOfEra, 4) - floorDivide(yearOfEra, 100) + dayOfYear;
			return era * 146097 + dayOfEra - 719468;
		};
		parseHermesTimestamp = (source) => {
			const match = timestampSource.exec(source);
			if (match === null) return undefined;
			const [, yearText, monthText, dayText, hourText, minuteText, secondText, fraction, zone, sign, zoneHourText, zoneMinuteText] = match;
			if (yearText === undefined || monthText === undefined || dayText === undefined) return undefined;
			const year = Number(yearText);
			const month = Number(monthText);
			const dayOfMonth = Number(dayText);
			if (year < 1 || year > 9999 || !isGregorianCalendarDay(year, month, dayOfMonth)) return undefined;
			const date = `${yearText}-${monthText.padStart(2, "0")}-${dayText.padStart(2, "0")}`;
			const day = civilDay(year, month, dayOfMonth);
			if (hourText === undefined) {
				const micros = BigInt(day) * 86400000000n;
				return {
					key: `date:${date}`,
					value: new Date(Number(micros / 1000n))
				};
			}
			const hour = Number(hourText);
			const minute = Number(minuteText);
			const second = Number(secondText);
			if (hour > 23 || minute > 59 || second > 59) return undefined;
			const zoneHour = Number(zoneHourText ?? 0);
			const zoneMinute = Number(zoneMinuteText ?? 0);
			if (zoneHour > 23 || zoneMinute > 59) return undefined;
			let microseconds = 0;
			if (fraction !== undefined && fraction.length > 0) {
				microseconds = Number((fraction.slice(0, 6) + "000000").slice(0, 6));
				if (fraction.length > 6 && Number(fraction[6]) > 4) microseconds += 1;
			}
			const wholeSeconds = hour * 3600 + minute * 60 + second;
			if (year === 9999 && month === 12 && dayOfMonth === 31 && wholeSeconds === 86399 && microseconds === 1e6) return undefined;
			let micros = BigInt(day) * 86400000000n + BigInt(wholeSeconds) * 1000000n + BigInt(microseconds);
			if (zone !== undefined && zone !== "Z") {
				const offset = (zoneHour * 60 + zoneMinute) * (sign === "+" ? 1 : -1);
				micros -= BigInt(offset) * 60000000n;
			}
			return {
				key: zone === undefined ? `datetime-local:${micros}` : `datetime-utc:${micros}`,
				value: new Date(Number(micros / 1000n - (micros % 1000n < 0n ? 1n : 0n)))
			};
		};
		numericValue = (value) => {
			if (typeof value === "boolean") return value ? 1n : 0n;
			if (typeof value === "bigint" || typeof value === "number") return value;
			return undefined;
		};
		createHermesYamlOptions = () => {
			const timestamps = new Map();
			const timestampFacts = (source) => {
				if (timestamps.has(source)) return timestamps.get(source);
				const facts = parseHermesTimestamp(source);
				timestamps.set(source, facts);
				return facts;
			};
			const hermesTimestampTag = {
				...timestampTag,
				test: hermesTimestampImplicit,
				resolve: (source) => {
					const facts = timestampFacts(source);
					if (facts === undefined) throw new Error(`Invalid Hermes YAML timestamp: ${source}`);
					return facts.value;
				}
			};
			const keyFacts = new WeakMap();
			const hermesKey = (node) => {
				const cached = keyFacts.get(node);
				if (cached !== undefined) return cached;
				if (!isScalar(node)) return {
					kind: "other",
					value: node
				};
				const numeric = numericValue(node.value);
				const key = numeric !== undefined ? {
					kind: "numeric",
					value: numeric
				} : node.value instanceof Date ? {
					kind: "timestamp",
					value: timestampFacts(node.source ?? "")?.key ?? `invalid:${node.source ?? ""}`
				} : {
					kind: "other",
					value: node.value
				};
				keyFacts.set(node, key);
				return key;
			};
			const hermesKeysEqual = (leftNode, rightNode) => {
				const left = hermesKey(leftNode);
				const right = hermesKey(rightNode);
				if (left.kind !== right.kind) return false;
				if (left.kind === "numeric" && right.kind === "numeric") return yamlNumericValuesEqual(left.value, right.value);
				return left.value === right.value;
			};
			return {
				version: "1.1",
				intAsBigInt: true,
				customTags: (tags) => {
					const hasTimestamp = tags.some((tag) => typeof tag !== "string" && tag.tag === timestampTag.tag);
					const withHermesTimestamp = hasTimestamp ? tags.map((tag) => typeof tag !== "string" && tag.tag === timestampTag.tag ? hermesTimestampTag : tag) : [...tags, hermesTimestampTag];
					return withHermesTimestamp.map((tag) => typeof tag !== "string" && SOURCE_SCALAR_TAGS.has(tag.tag) ? retainYamlScalarSource(tag) : tag);
				},
				uniqueKeys: hermesKeysEqual
			};
		};
		stringifyHermesConfigurationYaml = (document) => new Document(document, createHermesYamlOptions()).toString({ lineWidth: 0 });
		parseHermesDocument = (text) => {
			const document = parseDocument$1(text, createHermesYamlOptions());
			const error = document.errors[0];
			if (error !== undefined) throw error;
			return document;
		};
		projectedYamlValue = (document, path) => {
			let current = document.toJS();
			for (const segment of path) {
				if (typeof current !== "object" || current === null || !Object.hasOwn(current, segment)) return "absent";
				current = current[segment];
			}
			return { value: current };
		};
		projectedYamlPathExists = (document, path) => projectedYamlValue(document, path) !== "absent";
		HermesConfigurationEditError = class extends ConfigurationError {};
		inheritedRegistrationRemovalError = () => new HermesConfigurationEditError("The registration is inherited from a YAML merge. Remove it at the shared source before rerunning uninstall");
		inheritedYamlValue = (document, source, name, visiting = new Set()) => {
			const node = isAlias(source) ? source.resolve(document) : source;
			if (!isMap(node) || visiting.has(node)) return undefined;
			visiting.add(node);
			try {
				const matches = node.items.filter((pair) => {
					const key = isAlias(pair.key) ? pair.key.resolve(document) : pair.key;
					return isScalar(key) && key.value === name;
				});
				if (matches.length > 1) throw new HermesConfigurationEditError(`YAML mapping contains more than one key resolving to ${JSON.stringify(name)}`);
				if (matches[0] !== undefined) return matches[0].value;
				for (const pair of node.items) {
					if (!isScalar(pair.key) || typeof pair.key.value !== "symbol" || pair.key.source !== "<<") continue;
					const merged = isAlias(pair.value) ? pair.value.resolve(document) : pair.value;
					const sources = isSeq(merged) ? merged.items : [merged];
					for (const candidate of sources) {
						const found = inheritedYamlValue(document, candidate, name, visiting);
						if (found !== undefined) return found;
					}
				}
				return undefined;
			} finally {
				visiting.delete(node);
			}
		};
		inheritedYamlMapOverride = (document, parent, name) => {
			const owner = parent.length === 1 ? document.contents : document.getIn(parent.slice(0, -1), true);
			let inherited = inheritedYamlValue(document, owner, name);
			if (isAlias(inherited)) inherited = inherited.resolve(document);
			if (!isMap(inherited)) throw new HermesConfigurationEditError(`Inherited YAML setting ${JSON.stringify(name)} is not a mapping`);
			const mergeDocument = parseHermesDocument("<<: {}\n");
			if (!isMap(mergeDocument.contents) || mergeDocument.contents.items[0] === undefined) throw new HermesConfigurationEditError("Cannot create a YAML merge key");
			const alias = document.createAlias(inherited, "rea_inherited");
			const override = new YAMLMap(document.schema);
			override.items.push(new Pair(mergeDocument.contents.items[0].key, alias));
			document.setIn(parent, override);
			if (alias.resolve(document) !== inherited) throw new HermesConfigurationEditError("The inherited YAML anchor is shadowed; edit its shared source before rerunning setup");
		};
		parseHermesConfigurationYaml = (text) => yamlConfigurationValue(parseHermesDocument(text));
		editHermesConfigurationYaml = (text, path, value) => {
			const document = parseHermesDocument(text);
			initializeEmptyYamlMapping(document);
			for (let length = 1; length < path.length; length++) {
				const parent = resolveYamlEditPath(document, path.slice(0, length));
				const previous = document.getIn(parent, true);
				if (isAlias(previous)) {
					const copied = copyYamlAliasSource(previous, document);
					if (isMap(copied)) {
						document.setIn(parent, copied);
					}
				} else if (value !== undefined && !document.hasIn(parent)) {
					if (projectedYamlPathExists(document, path.slice(0, length))) {
						inheritedYamlMapOverride(document, parent, path[length - 1]);
						continue;
					}
					document.setIn(parent, document.createNode({}));
				}
			}
			const inheritedSourcePath = resolveYamlEditPath(document, path);
			const inheritedRegistration = document.hasIn(inheritedSourcePath) ? "absent" : projectedYamlValue(document, path);
			if (isRecord(value) && inheritedRegistration !== "absent" && typeof inheritedRegistration.value === "object" && inheritedRegistration.value !== null && Object.keys(inheritedRegistration.value).every((key) => Object.hasOwn(value, key))) inheritedYamlMapOverride(document, inheritedSourcePath, path.at(-1));
			const sourcePath = resolveYamlEditPath(document, path);
			if (value === undefined && !document.hasIn(sourcePath) && projectedYamlPathExists(document, path)) throw inheritedRegistrationRemovalError();
			if (!editYamlConfigurationMember(document, sourcePath, value)) return text;
			if (value === undefined && projectedYamlPathExists(document, path)) throw inheritedRegistrationRemovalError();
			return document.toString({
				lineWidth: 0,
				...document.directives?.yaml.version === "1.2" ? {
					defaultStringType: "QUOTE_DOUBLE",
					defaultKeyType: "QUOTE_DOUBLE"
				} : {}
			});
		};
	})))();
}

// dist/application/ClientConfigurationDocument.js
var MUSE_SETTINGS_SCHEMA_VERSION, clientConfigurationEnvironmentKey, clientServerRowsReplace, clientConfigurationHasRequiredVersion, clientConfigurationServersKey, JSONC_READER, STRICT_JSON_REPAIRED_READER, STRICT_JSON_READER, CLIENT_CONFIGURATION_READERS, clientConfigurationReader, clientConfigurationSyntaxName, parseDocument, ClientConfigurationShapeError, requireObject, parseZcodeFallbackConfiguration, OPENCODE_V2_MCP_SETTINGS, fxConfigurationServersKey, readClientDocument, isNativeDocumentError, parseClientConfiguration, openCodeDisabled, effectiveClientServer, clientServerForEdit, parseVibeConfigurationDocument, withClientServers, withVibeServers, valueAt, grokServerListedDisabled, OMP_DISABLED_SERVERS_KEY, ompServerListedDisabled, OMP_ENABLED_SERVERS_KEY, clientServerForcedEnabled, clientServerListedDisabled, JSON_COMMA, nextJsoncToken, isJsonMember, effectiveJsonProperty, effectiveJsonObject, NO_SHADOWED_SERVERS, JSON_STRING, JSON_EOF, hasRepeatedJsonString, shadowedJsonMembers, shadowedClientServers, applyFormattedJsonEdit, jsonChildRemovalEdits, deleteJsonMembers, jsonValueEdits, JSON_CLOSE_BRACE, JSON_CLOSE_BRACKET, JSON_LINE_COMMENT, JSON_BLOCK_COMMENT, strictJsonSyntax, editJsonMember, editClientDocument, serializeClientConfiguration, clientServerPath, legacyClientServerPath, serializeHermesConfiguration, clientRegistrationLauncherEntry, clientRegistrationEntry, parseGeminiMcpPolicy, normalizeGeminiServerName, geminiServerPolicyBlock;
function init_ClientConfigurationDocument() {
	return (init_ClientConfigurationDocument = __esmMin((() => {
		init_DshCordisYaml();
		init_ClientConfigurationToml();
		init_VibeConfigurationToml();
		init_GooseConfigurationYaml();
		init_DshCordisPatch();
		init_HermesConfigurationYaml();
		init_result();
		init_errorMessage();
		init_identity();
		init_ClientConfigurationValues();
		MUSE_SETTINGS_SCHEMA_VERSION = 1;
		clientConfigurationEnvironmentKey = (dialect) => dialect === "opencode" || dialect === "opencode_v2" || dialect === "fx" || dialect === "kilo" ? "environment" : dialect === "goose" ? "envs" : "env";
		clientServerRowsReplace = (dialect) => dialect === "opencode_v2" || dialect === "mastracode";
		clientConfigurationHasRequiredVersion = ({ dialect, document }) => dialect !== "muse" || document.schema_version === 1;
		clientConfigurationServersKey = (format) => {
			switch (format) {
				case "toml":
				case "grok":
				case "vibe":
				case "hermes": return "mcp_servers";
				case "opencode":
				case "zcode":
				case "kilo": return "mcp";
				case "amp": return "amp.mcpServers";
				case "zed": return "context_servers";
				case "goose": return "extensions";
				case "vscode": return "servers";
				default: return "mcpServers";
			}
		};
		JSONC_READER = {
			syntax: "json",
			native: "jsonc",
			bom: "accept",
			emptyFile: "no-settings"
		};
		STRICT_JSON_REPAIRED_READER = {
			syntax: "json",
			native: "json",
			repairsJsonc: true,
			bom: "accept",
			emptyFile: "no-settings"
		};
		STRICT_JSON_READER = {
			syntax: "json",
			native: "json",
			bom: "reject",
			emptyFile: "no-settings"
		};
		CLIENT_CONFIGURATION_READERS = {
			json: JSONC_READER,
			vscode: JSONC_READER,
			opencode: JSONC_READER,
			commandcode: JSONC_READER,
			omp: JSONC_READER,
			amp: JSONC_READER,
			zed: JSONC_READER,
			kilo: JSONC_READER,
			copilot_cli: STRICT_JSON_REPAIRED_READER,
			copilot_cli_project: STRICT_JSON_REPAIRED_READER,
			fx: STRICT_JSON_REPAIRED_READER,
			claude_code: {
				...STRICT_JSON_READER,
				bom: "accept"
			},
			muse: STRICT_JSON_READER,
			kimi: STRICT_JSON_READER,
			lm_studio: STRICT_JSON_READER,
			mastracode: STRICT_JSON_READER,
			zcode: STRICT_JSON_READER,
			pi: {
				...STRICT_JSON_READER,
				emptyFile: "reject"
			},
			zcode_fallback: {
				...STRICT_JSON_READER,
				emptyFile: "reject"
			},
			toml: { syntax: "toml" },
			grok: { syntax: "toml" },
			vibe: { syntax: "toml" },
			goose: {
				syntax: "yaml",
				parse: parseGooseConfigurationYaml
			},
			hermes: {
				syntax: "yaml",
				parse: parseHermesConfigurationYaml
			},
			dsh: { syntax: "yaml" }
		};
		clientConfigurationReader = (format) => CLIENT_CONFIGURATION_READERS[format];
		clientConfigurationSyntaxName = (format) => {
			const reader = clientConfigurationReader(format);
			if (reader.syntax === "toml") return "TOML";
			if (reader.syntax === "yaml") return "YAML";
			return reader.native === "json" && reader.repairsJsonc !== true ? "JSON" : "JSONC";
		};
		parseDocument = (text, format, root = "The configuration root") => {
			const reader = clientConfigurationReader(format);
			if (reader.syntax === "toml") return { document: requireObject(parseClientToml(text), root) };
			const repair = reader.syntax === "json" && reader.repairsJsonc === true;
			if ((reader.syntax === "yaml" || reader.emptyFile === "no-settings") && isEmptyClientConfigurationText(text)) return repair ? {
				document: {},
				requiresRewrite: true
			} : { document: {} };
			if (reader.syntax === "yaml") {
				if (reader.parse === undefined) throw new TypeError(`${format} configuration has a dedicated parser`);
				return { document: requireObject(reader.parse(text), root) };
			}
			if (reader.native === "json") {
				const input = !repair && reader.bom === "accept" ? text.replace(/^\uFEFF/, "") : text;
				try {
					return { document: requireObject(JSON.parse(input), root) };
				} catch (cause) {
					if (!repair || !(cause instanceof SyntaxError)) throw cause;
				}
			}
			const errors = [];
			const jsonText = text.startsWith("﻿") ? ` ${text.slice(1)}` : text;
			const tree = parseTree(jsonText, errors, { allowTrailingComma: true });
			const firstError = errors[0];
			if (firstError !== undefined) throw new SyntaxError(`Invalid JSON/JSONC at offset ${firstError.offset}: ${printParseErrorCode(firstError.error)}`);
			return {
				document: requireObject(tree === undefined ? undefined : getNodeValue(tree), root),
				...repair ? { requiresRewrite: true } : {}
			};
		};
		ClientConfigurationShapeError = class extends TypeError {};
		requireObject = (value, description) => {
			const parsed = clientConfigurationRecordSchema.safeParse(value);
			if (parsed.success) return parsed.data;
			throw new ClientConfigurationShapeError(`${description} must be an object`, { cause: parsed.error });
		};
		parseZcodeFallbackConfiguration = (text) => {
			const { document } = parseDocument(text, "zcode_fallback", "ZCode fallback root");
			return {
				document,
				servers: document.mcpServers === undefined ? {} : requireObject(document.mcpServers, "ZCode fallback mcpServers"),
				serversPath: ["mcpServers"],
				dialect: "zcode_fallback",
				environmentKey: "env",
				legacyServers: {}
			};
		};
		OPENCODE_V2_MCP_SETTINGS = new Set(["servers", "timeout"]);
		fxConfigurationServersKey = (document) => {
			const legacy = Object.hasOwn(document, "mcp");
			if (legacy && Object.hasOwn(document, "mcpServers")) throw new ClientConfigurationShapeError("Fx profile contains both \"mcp\" and \"mcpServers\". Consolidate these into one server table before registering so existing servers remain visible.");
			return legacy ? "mcp" : "mcpServers";
		};
		readClientDocument = (text, format, ambiguity = "refuse") => {
			if (format === "zcode_fallback") return parseZcodeFallbackConfiguration(text);
			if (format === "dsh") return parseDshCordisDocument(text);
			const { document, requiresRewrite } = parseDocument(text, format);
			if (format === "vibe") return parseVibeConfigurationDocument(document);
			if (format === "copilot_cli_project" && !Object.hasOwn(document, "mcpServers")) {
				const serverLike = (value) => {
					const entry = clientConfigurationRecordSchema.safeParse(value);
					return entry.success && [
						"command",
						"url",
						"type"
					].some((key) => typeof entry.data[key] === "string");
				};
				const wrapper = clientConfigurationRecordSchema.safeParse(document.servers);
				if (wrapper.success && !serverLike(wrapper.data) && Object.values(wrapper.data).some(serverLike)) throw new ClientConfigurationShapeError("Copilot CLI reads mcpServers or a bare server map, not the VS Code \"servers\" wrapper. Select --agent vscode for that document.");
				const entries = Object.values(document);
				if (entries.length > 0 && entries.every(serverLike)) return {
					document,
					...requiresRewrite === undefined ? {} : { requiresRewrite },
					servers: document,
					serversPath: [],
					dialect: format,
					environmentKey: "env",
					legacyServers: {}
				};
			}
			const environmentKey = clientConfigurationEnvironmentKey(format);
			const serversKey = format === "fx" ? fxConfigurationServersKey(document) : format === "muse" && document.mcpServers === undefined && document.mcp_servers !== undefined ? "mcp_servers" : clientConfigurationServersKey(format);
			if (format === "muse" && ambiguity === "refuse" && document.mcpServers !== undefined && document.mcp_servers !== undefined) throw new ClientConfigurationShapeError(`Muse Code holds both "mcpServers" and the legacy "mcp_servers"; it disables MCP for the session when both exist, so REA will not choose one. Keep a single table (preferably "mcpServers") and run setup again.`);
			if (format === "muse" && ambiguity === "refuse" && Object.hasOwn(document, "schema_version") && document.schema_version !== 1) throw new ClientConfigurationShapeError(`Muse Code requires "schema_version": 1, and this settings file stores ${JSON.stringify(document.schema_version)}. Set it to 1 and run setup again.`);
			const value = document[serversKey];
			const servers = value === undefined ? {} : requireObject(value, `"${serversKey}"`);
			if (format === "zcode") {
				const nested = servers.servers;
				return {
					document,
					servers: nested === undefined ? {} : requireObject(nested, `"${serversKey}.servers"`),
					serversPath: [serversKey, "servers"],
					dialect: format,
					environmentKey,
					legacyServers: {}
				};
			}
			const native = servers.servers;
			if (format !== "opencode" || native === undefined || typeof native === "object" && native !== null && "type" in native && typeof native.type === "string") {
				const legacyRows = format === "muse" && ambiguity === "preserve" && serversKey !== "mcp_servers" ? document.mcp_servers : undefined;
				return {
					document,
					...requiresRewrite === undefined ? {} : { requiresRewrite },
					servers,
					serversPath: [serversKey],
					dialect: format,
					environmentKey,
					legacyServers: legacyRows === undefined ? {} : requireObject(legacyRows, "\"mcp_servers\""),
					...legacyRows === undefined ? {} : { legacyServersKey: "mcp_servers" }
				};
			}
			return {
				document,
				servers: requireObject(native, `"${serversKey}.servers"`),
				serversPath: [serversKey, "servers"],
				dialect: "opencode_v2",
				environmentKey,
				legacyServersKey: serversKey,
				legacyServers: Object.fromEntries(Object.entries(servers).filter(([name]) => !OPENCODE_V2_MCP_SETTINGS.has(name)))
			};
		};
		isNativeDocumentError = (cause) => cause instanceof CordisDocumentError || cause instanceof GooseConfigurationYamlError || cause instanceof HermesConfigurationEditError || cause instanceof VibeConfigurationEditError;
		parseClientConfiguration = (text, format, ambiguity = "refuse") => {
			if (format === undefined || format === "unsupported") return err({
				kind: "unsupported",
				detail: "client does not have a supported MCP config format"
			});
			try {
				return ok(readClientDocument(text, format, ambiguity));
			} catch (cause) {
				if (isNativeDocumentError(cause)) return err({
					kind: "document",
					detail: cause.message,
					cause
				});
				return err({
					kind: cause instanceof ClientConfigurationShapeError ? "shape" : "syntax",
					detail: errorMessage(cause),
					cause
				});
			}
		};
		openCodeDisabled = ({ enabled, disabled }, dialect) => dialect === "opencode" && enabled !== undefined ? typeof enabled === "boolean" ? !enabled : enabled : disabled;
		effectiveClientServer = (parsed, name) => {
			const native = Object.hasOwn(parsed.servers, name);
			const value = native ? parsed.servers[name] : Object.hasOwn(parsed.legacyServers, name) ? parsed.legacyServers[name] : undefined;
			if (parsed.dialect !== "opencode" && parsed.dialect !== "opencode_v2" || typeof value !== "object" || value === null || Array.isArray(value)) return value;
			const entry = value;
			const disabled = openCodeDisabled(entry, parsed.dialect === "opencode_v2" && native ? "opencode_v2" : "opencode");
			const { enabled: _enabled, disabled: _disabled, ...registration } = entry;
			return disabled === undefined ? registration : {
				...registration,
				disabled
			};
		};
		clientServerForEdit = (parsed, name) => Object.hasOwn(parsed.servers, name) ? parsed.servers[name] : parsed.dialect === "opencode_v2" ? effectiveClientServer(parsed, name) : undefined;
		parseVibeConfigurationDocument = (document) => {
			if (document.enable_mcp !== undefined && typeof document.enable_mcp !== "boolean") throw new ClientConfigurationShapeError("Mistral Vibe CLI setting \"enable_mcp\" must be a boolean");
			const raw = document.mcp_servers;
			const servers = Object.create(null);
			const duplicates = Object.create(null);
			if (raw !== undefined) {
				if (!Array.isArray(raw)) throw new ClientConfigurationShapeError("\"mcp_servers\" must be an array of tables");
				for (const entry of raw) {
					const table = requireObject(entry, "Each \"mcp_servers\" entry");
					if (typeof table.name !== "string" || table.name.trim().length === 0) throw new ClientConfigurationShapeError("Each \"mcp_servers\" entry must define a non-empty string \"name\"");
					if (Object.hasOwn(servers, table.name)) (duplicates[table.name] ??= []).push(servers[table.name]);
					servers[table.name] = table;
				}
			}
			return {
				document,
				servers,
				serversPath: ["mcp_servers"],
				dialect: "vibe",
				environmentKey: "env",
				legacyServers: {},
				...Object.keys(duplicates).length === 0 ? {} : { duplicateServers: duplicates }
			};
		};
		withClientServers = (parsed, servers, platform, removeLegacy) => {
			if (parsed.dialect === "dsh") return Object.hasOwn(servers, PRODUCT_IDENTITY.mcpServerKey) ? editDshDocument(parsed, {
				desired: clientConfigurationRecordSchema.parse(servers[PRODUCT_IDENTITY.mcpServerKey]),
				platform
			}) : editDshDocument(parsed);
			if (parsed.dialect === "vibe") return withVibeServers(parsed.document, servers);
			if (parsed.serversPath.length === 0) return { ...servers };
			const [key = "", nested] = parsed.serversPath;
			const outerValue = parsed.document[key];
			const outer = outerValue === undefined ? {} : clientConfigurationRecordSchema.parse(outerValue);
			const document = {
				...parsed.document,
				[key]: nested === undefined ? servers : {
					...outer,
					[nested]: servers
				}
			};
			const legacyKey = parsed.legacyServersKey;
			if (removeLegacy !== undefined && legacyKey !== undefined && Object.hasOwn(parsed.legacyServers, removeLegacy)) {
				const legacy = clientConfigurationRecordSchema.parse(document[legacyKey]);
				delete legacy[removeLegacy];
				document[legacyKey] = legacy;
			}
			return document;
		};
		withVibeServers = (document, servers) => {
			const key = PRODUCT_IDENTITY.mcpServerKey;
			const existing = Array.isArray(document.mcp_servers) ? document.mcp_servers : [];
			const next = [];
			let inserted = false;
			const desired = Object.hasOwn(servers, key) ? servers[key] : undefined;
			for (const item of existing) {
				const table = clientConfigurationRecordSchema.safeParse(item);
				if (table.success && table.data.name === key) {
					if (desired !== undefined && !inserted) {
						next.push(desired);
						inserted = true;
					}
					continue;
				}
				next.push(item);
			}
			if (desired !== undefined && !inserted) next.push(desired);
			if (next.length === 0) {
				const { mcp_servers: removed, ...rest } = document;
				void removed;
				return rest;
			}
			return {
				...document,
				mcp_servers: next
			};
		};
		valueAt = (document, path) => {
			let current = document;
			for (const key of path) {
				const object = clientConfigurationRecordSchema.safeParse(current);
				if (!object.success || !Object.hasOwn(object.data, key)) return undefined;
				current = object.data[key];
			}
			return current;
		};
		grokServerListedDisabled = (document, serverKey) => Array.isArray(document.disabled_mcp_servers) && document.disabled_mcp_servers.includes(serverKey);
		OMP_DISABLED_SERVERS_KEY = "disabledServers";
		ompServerListedDisabled = (document, serverKey) => {
			const listed = document[OMP_DISABLED_SERVERS_KEY];
			return Array.isArray(listed) && listed.includes(serverKey);
		};
		OMP_ENABLED_SERVERS_KEY = "enabledServers";
		clientServerForcedEnabled = (parsed, serverKey) => {
			if (parsed.dialect !== "omp") return false;
			const listed = parsed.document[OMP_ENABLED_SERVERS_KEY];
			return Array.isArray(listed) && listed.includes(serverKey);
		};
		clientServerListedDisabled = (parsed, serverKey) => parsed.dialect === "grok" && grokServerListedDisabled(parsed.document, serverKey) || parsed.dialect === "omp" && ompServerListedDisabled(parsed.document, serverKey);
		JSON_COMMA = 5;
		nextJsoncToken = (text, offset) => {
			const scanner = createScanner(text, true);
			scanner.setPosition(offset);
			const kind = scanner.scan();
			return {
				kind,
				offset: scanner.getTokenOffset()
			};
		};
		isJsonMember = (property, key) => property.children?.length === 2 && property.children[0]?.value === key;
		effectiveJsonProperty = (object, key) => object.children?.findLast((property) => isJsonMember(property, key));
		effectiveJsonObject = (root, path) => {
			let node = root;
			for (const key of path) {
				if (node?.type !== "object") return undefined;
				node = effectiveJsonProperty(node, key)?.children?.[1];
			}
			return node?.type === "object" ? node : undefined;
		};
		NO_SHADOWED_SERVERS = Object.freeze({
			servers: [],
			legacyServers: []
		});
		JSON_STRING = 10;
		JSON_EOF = 17;
		hasRepeatedJsonString = (text, name) => {
			const scanner = createScanner(text, true);
			let matches = 0;
			for (let token = scanner.scan(); token !== JSON_EOF; token = scanner.scan()) {
				if (token === JSON_STRING && scanner.getTokenValue() === name) {
					matches += 1;
					if (matches === 2) return true;
				}
			}
			return false;
		};
		shadowedJsonMembers = (object, name) => (object?.children ?? []).filter((property) => isJsonMember(property, name)).slice(0, -1).map((property) => {
			const value = property.children?.[1];
			return value === undefined ? undefined : getNodeValue(value);
		});
		shadowedClientServers = (text, parsed, name) => {
			if (parsed.dialect === "vibe") return {
				servers: parsed.duplicateServers?.[name] ?? [],
				legacyServers: []
			};
			if (parsed.dialect === "toml" || parsed.dialect === "grok" || parsed.dialect === "hermes" || parsed.dialect === "dsh" || !hasRepeatedJsonString(text, name)) return NO_SHADOWED_SERVERS;
			const root = parseTree(text, [], { allowTrailingComma: true });
			return {
				servers: shadowedJsonMembers(effectiveJsonObject(root, parsed.serversPath), name),
				legacyServers: parsed.legacyServersKey !== undefined && Object.hasOwn(parsed.legacyServers, name) ? shadowedJsonMembers(effectiveJsonObject(root, [parsed.legacyServersKey]), name) : []
			};
		};
		applyFormattedJsonEdit = (text, edit) => {
			const edited = applyEdits(text, [edit]);
			let begin = edit.offset;
			let end = edit.offset + edit.content.length;
			if (edit.length === 0) {
				while (begin > 0 && !"\r\n".includes(edited.charAt(begin - 1))) begin -= 1;
				while (end < edited.length && !"\r\n".includes(edited.charAt(end))) end += 1;
			}
			return applyEdits(edited, format(edited, {
				offset: begin,
				length: end - begin
			}, {
				insertSpaces: true,
				tabSize: 2,
				eol: "\n",
				keepLines: false
			}));
		};
		jsonChildRemovalEdits = (text, object, properties) => {
			const siblings = object.children ?? [];
			const removed = new Set(properties);
			const anyKept = siblings.some((member) => !removed.has(member));
			const separators = siblings.map((member) => nextJsoncToken(text, member.offset + member.length));
			const whitespaceOnly = (from, to) => /^[\t\n\r ]*$/u.test(text.slice(from, to));
			const edits = [];
			let earlierKept = false;
			for (const [index, member] of siblings.entries()) {
				const separator = separators[index];
				const next = siblings[index + 1];
				if (separator.kind !== JSON_COMMA && next !== undefined) throw new TypeError("JSON property separator was not found");
				if (removed.has(member)) {
					const gapStart = index === 0 ? object.offset + 1 : separators[index - 1].offset + 1;
					const memberEnd = member.offset + member.length;
					const start = whitespaceOnly(gapStart, member.offset) ? gapStart : member.offset;
					const closing = separator.kind === JSON_COMMA && next === undefined ? nextJsoncToken(text, separator.offset + 1).offset : separator.offset;
					const end = !anyKept && next === undefined && whitespaceOnly(memberEnd, separator.offset) && whitespaceOnly(separator.kind === JSON_COMMA ? separator.offset + 1 : closing, closing) ? closing : memberEnd;
					edits.push({
						offset: start,
						length: end - start,
						content: ""
					});
					if (end > separator.offset) continue;
				} else earlierKept = true;
				const keepSeparator = next === undefined ? anyKept : earlierKept && !removed.has(next);
				if (separator.kind === JSON_COMMA && !keepSeparator) edits.push({
					offset: separator.offset,
					length: 1,
					content: ""
				});
			}
			return edits;
		};
		deleteJsonMembers = (text, object, properties) => applyEdits(text, jsonChildRemovalEdits(text, object, properties));
		jsonValueEdits = (text, node, value) => {
			if (node.type === "object") {
				const record = clientConfigurationRecordSchema.safeParse(value);
				if (record.success) {
					const members = node.children ?? [];
					const effective = new Map();
					const removed = [];
					for (const member of members) {
						const key = member.children?.[0]?.value;
						if (typeof key !== "string") continue;
						if (!Object.hasOwn(record.data, key) || record.data[key] === undefined) {
							removed.push(member);
							continue;
						}
						const child = member.children?.[1];
						if (child !== undefined) effective.set(key, child);
					}
					const edits = jsonChildRemovalEdits(text, node, removed);
					const added = [];
					for (const [key, next] of Object.entries(record.data)) {
						if (next === undefined) continue;
						const child = effective.get(key);
						if (child === undefined) added.push(`${JSON.stringify(key)}:${JSON.stringify(next)}`);
						else edits.push(...jsonValueEdits(text, child, next));
					}
					if (added.length > 0) edits.push({
						offset: node.offset + 1,
						length: 0,
						content: added.join(",") + (members.some((member) => !removed.includes(member)) ? "," : "")
					});
					return edits;
				}
			}
			if (node.type === "array" && Array.isArray(value)) {
				const children = node.children ?? [];
				const edits = jsonChildRemovalEdits(text, node, children.slice(value.length));
				for (const [index, child] of children.slice(0, value.length).entries()) edits.push(...jsonValueEdits(text, child, value[index] ?? null));
				if (value.length > children.length) {
					const previous = children.at(-1);
					edits.push({
						offset: previous === undefined ? node.offset + 1 : previous.offset + previous.length,
						length: 0,
						content: (previous === undefined ? "" : ",") + value.slice(children.length).map((entry) => JSON.stringify(entry ?? null)).join(",")
					});
				}
				return edits;
			}
			return Object.is(node.value, value) ? [] : [{
				offset: node.offset,
				length: node.length,
				content: JSON.stringify(value)
			}];
		};
		JSON_CLOSE_BRACE = 2;
		JSON_CLOSE_BRACKET = 4;
		JSON_LINE_COMMENT = 12;
		JSON_BLOCK_COMMENT = 13;
		strictJsonSyntax = (source) => {
			const text = source.startsWith("﻿") ? source.slice(1) : source;
			const scanner = createScanner(text, false);
			const edits = [];
			for (let token = scanner.scan(); token !== JSON_EOF; token = scanner.scan()) {
				const offset = scanner.getTokenOffset();
				if (token === JSON_LINE_COMMENT || token === JSON_BLOCK_COMMENT) edits.push({
					offset,
					length: scanner.getTokenLength(),
					content: " "
				});
				else if (token === JSON_COMMA) {
					const next = nextJsoncToken(text, offset + 1);
					if (next.kind === JSON_CLOSE_BRACE || next.kind === JSON_CLOSE_BRACKET) edits.push({
						offset,
						length: 1,
						content: ""
					});
				}
			}
			return applyEdits(text, edits);
		};
		editJsonMember = (text, path, value, removeShadowedMembers) => {
			let object = parseTree(text, [], { allowTrailingComma: true });
			for (const [index, key] of path.entries()) {
				if (object?.type !== "object") throw new TypeError("JSON edit parent is not an object");
				const property = effectiveJsonProperty(object, key);
				const member = property?.children?.[1];
				if (property === undefined || member === undefined) {
					if (value === undefined) return ok(text);
					const content = `${JSON.stringify(key)}: ${JSON.stringify(path.slice(index + 1).reduceRight((nested, name) => ({ [name]: nested }), value))}`;
					const previous = object.children?.at(-1);
					return ok(applyFormattedJsonEdit(text, previous === undefined ? {
						offset: object.offset + 1,
						length: 0,
						content
					} : {
						offset: previous.offset + previous.length,
						length: 0,
						content: `,${content}`
					}));
				}
				if (index < path.length - 1) {
					object = member;
					continue;
				}
				if (value !== undefined) return ok(applyEdits(text, jsonValueEdits(text, member, value)));
				if (object.children?.some((sibling) => sibling !== property && isJsonMember(sibling, key))) return removeShadowedMembers ? ok(deleteJsonMembers(text, object, (object.children ?? []).filter((sibling) => isJsonMember(sibling, key)))) : err({
					kind: "shadowed_member",
					path
				});
				return ok(deleteJsonMembers(text, object, [property]));
			}
			throw new TypeError("JSON edit path is empty");
		};
		editClientDocument = (document, format, originalText, editedPaths, options = {}) => {
			if (format === undefined || format === "unsupported") throw new TypeError("client does not have a supported MCP config format");
			if (format === "toml") return ok(serializeCodexConfiguration(document, originalText));
			if (format === "grok") return ok(serializeGrokConfiguration(document, originalText));
			if (format === "vibe") return ok(serializeVibeConfiguration(document, originalText));
			if (format === "hermes") return ok(serializeHermesConfiguration(document, originalText));
			if (format === "goose") {
				if (originalText === undefined || editedPaths === undefined) return ok(stringifyGooseConfigurationYaml(document));
				let text = originalText;
				for (const path of editedPaths) text = editGooseConfigurationYaml(text, path, valueAt(document, path));
				return ok(text);
			}
			if (format === "dsh") return ok(serializeDshDocument(document));
			if (originalText === undefined || isEmptyClientConfigurationText(originalText)) return ok(`${JSON.stringify(document, null, 2)}\n`);
			let text = originalText;
			if (editedPaths === undefined) {
				const root = parseTree(text, [], { allowTrailingComma: true });
				if (root === undefined) throw new TypeError("JSON document is missing");
				text = applyEdits(text, jsonValueEdits(text, root, document));
			}
			for (const path of editedPaths ?? []) {
				const edited = editJsonMember(text, path, valueAt(document, path), options.removeShadowedMembersAt?.some((allowed) => allowed.length === path.length && allowed.every((key, index) => key === path[index])) ?? false);
				if (!edited.ok) return edited;
				text = edited.value;
			}
			const reader = clientConfigurationReader(format);
			return ok(reader.syntax === "json" && reader.repairsJsonc === true ? strictJsonSyntax(text) : text);
		};
		serializeClientConfiguration = (...args) => {
			try {
				return editClientDocument(...args);
			} catch (cause) {
				return isNativeDocumentError(cause) ? err({
					kind: "document",
					detail: cause.message,
					cause
				}) : err({
					kind: "serialize",
					cause
				});
			}
		};
		clientServerPath = (parsed, name) => [...parsed.serversPath, name];
		legacyClientServerPath = (parsed, name) => parsed.legacyServersKey !== undefined && Object.hasOwn(parsed.legacyServers, name) ? [parsed.legacyServersKey, name] : undefined;
		serializeHermesConfiguration = (document, originalText) => {
			if (originalText === undefined || isEmptyClientConfigurationText(originalText)) return stringifyHermesConfigurationYaml(document);
			const serversKey = clientConfigurationServersKey("hermes");
			const servers = document[serversKey];
			const entry = typeof servers === "object" && servers !== null ? servers[PRODUCT_IDENTITY.mcpServerKey] : undefined;
			return editHermesConfigurationYaml(originalText, [serversKey, PRODUCT_IDENTITY.mcpServerKey], entry);
		};
		clientRegistrationLauncherEntry = (format, command) => {
			const [executable = "rea", ...args] = command;
			switch (format) {
				case "opencode":
				case "opencode_v2":
				case "fx":
				case "kilo": return {
					type: "local",
					command: [...command]
				};
				case "goose": return {
					type: "stdio",
					cmd: executable,
					args
				};
				case "muse": return {
					type: "stdio",
					command: executable,
					args
				};
				case "vscode":
				case "omp":
				case "pi":
				case "copilot_cli":
				case "copilot_cli_project": return {
					type: "stdio",
					command: executable,
					args
				};
				case "commandcode": return {
					transport: "stdio",
					command: executable,
					args
				};
				case "vibe": return {
					name: PRODUCT_IDENTITY.mcpServerKey,
					transport: "stdio",
					command: executable,
					args
				};
				default: return {
					command: executable,
					args
				};
			}
		};
		clientRegistrationEntry = (format, command, environment) => {
			if (format === "dsh") return dshClientRegistrationEntry(command, environment);
			const defaults = format === "opencode_v2" ? { disabled: false } : format === "copilot_cli" ? { tools: ["*"] } : format === "goose" ? {
				name: PRODUCT_IDENTITY.mcpServerKey,
				description: "",
				envs: {},
				enabled: true
			} : [
				"opencode",
				"commandcode",
				"hermes",
				"fx",
				"kilo"
			].includes(format) ? { enabled: true } : {};
			const environmentKey = clientConfigurationEnvironmentKey(format);
			return {
				...clientRegistrationLauncherEntry(format, command),
				...defaults,
				...Object.keys(environment).length === 0 ? {} : { [environmentKey]: { ...environment } }
			};
		};
		parseGeminiMcpPolicy = (parsed) => z.object({
			allowed: z.array(z.string()).optional(),
			excluded: z.array(z.string()).optional()
		}).passthrough().parse(parsed.document.mcp ?? {});
		normalizeGeminiServerName = (name) => name.toLowerCase().trim();
		geminiServerPolicyBlock = (policies, serverKey) => {
			const key = normalizeGeminiServerName(serverKey);
			if (policies.some(({ excluded }) => excluded?.some((name) => normalizeGeminiServerName(name) === key))) return `Gemini mcp.excluded blocks ${serverKey}. Review the selected settings policies before rerunning setup.`;
			const allowlists = policies.flatMap(({ allowed }) => allowed === undefined ? [] : [allowed]);
			const allowed = allowlists.reduce((previous, current) => {
				if (previous === undefined) return current;
				const normalized = new Set(current.map(normalizeGeminiServerName));
				return previous.filter((name) => normalized.has(normalizeGeminiServerName(name)));
			}, undefined);
			if (allowed !== undefined && allowed.length > 0 && !allowed.some((name) => normalizeGeminiServerName(name) === key)) return `Gemini mcp.allowed does not include ${serverKey}. Review the selected settings policies before rerunning setup.`;
			return undefined;
		};
	})))();
}

// dist/application/KiloClientLocation.js
var KILO_GLOBAL_FILES, KILO_DIRECTORY_FILES, observedFiles, kiloRoot, kiloHomePaths, kiloHomeDirectories, directoryFiles, kiloExplicitFile, kiloExplicitDirectory, kiloInlineConfiguration, kiloExtensionStorage, kiloDefaultLocation, kiloGlobalLocation;
function init_KiloClientLocation() {
	return (init_KiloClientLocation = __esmMin((() => {
		init_ClientConfigRoots();
		init_McpRegistrationLocations();
		init_result();
		init_configurationErrors();
		init_ClientConfigurationDocument();
		KILO_GLOBAL_FILES = [
			"config.json",
			"kilo.json",
			"kilo.jsonc",
			"opencode.json",
			"opencode.jsonc"
		];
		KILO_DIRECTORY_FILES = [
			"kilo.jsonc",
			"kilo.json",
			"opencode.jsonc",
			"opencode.json"
		];
		observedFiles = async (directory, names, authority) => {
			const files = [];
			for (const name of names) {
				const path = join(directory, name);
				const exists = await present$1(path);
				if (!exists.ok) return exists;
				if (exists.value) files.push({
					path,
					authority
				});
			}
			return ok(files);
		};
		kiloRoot = ({ root, path }) => {
			const joinPath = root.platform === "win32" ? win32.join : posix.join;
			const xdg = root.env.XDG_CONFIG_HOME;
			return xdg ? joinPath(path(xdg), "kilo") : joinPath(path(root.home), ".config", "kilo");
		};
		kiloHomePaths = ({ root, path }) => {
			const home = path(root.home);
			const joinPath = root.platform === "win32" ? win32.join : posix.join;
			return [joinPath(home, ".kilocode"), joinPath(home, ".kilo")];
		};
		kiloHomeDirectories = async (context) => {
			const directories = [];
			for (const directory of kiloHomePaths(context)) {
				const exists = await present$1(directory);
				if (!exists.ok) return exists;
				if (exists.value) directories.push({
					path: directory,
					authority: "global"
				});
			}
			return ok(directories);
		};
		directoryFiles = async (directories, custom, planned) => {
			const seen = new Set();
			const layers = [];
			for (const directory of directories) {
				if (seen.has(directory.path)) continue;
				seen.add(directory.path);
				if (!directory.path.endsWith(".kilo") && !directory.path.endsWith(".kilocode") && directory.path !== custom) continue;
				if (planned !== undefined && dirname(planned.path) === directory.path) layers.push(planned);
				const files = await observedFiles(directory.path, KILO_DIRECTORY_FILES, directory.authority);
				if (!files.ok) return files;
				layers.push(...files.value);
			}
			return ok(layers);
		};
		kiloExplicitFile = ({ root, path }) => root.env.KILO_CONFIG ? path(root.env.KILO_CONFIG) : undefined;
		kiloExplicitDirectory = ({ root, path }) => root.env.KILO_CONFIG_DIR ? path(root.env.KILO_CONFIG_DIR) : undefined;
		kiloInlineConfiguration = (root) => {
			const text = root.env.KILO_CONFIG_CONTENT;
			if (!text) return ok(undefined);
			const parsed = parseClientConfiguration(text, "kilo");
			return parsed.ok ? ok({
				origin: "KILO_CONFIG_CONTENT",
				documents: [parsed.value]
			}) : err(new ConfigurationError("KILO_CONFIG_CONTENT cannot be admitted as Kilo configuration. Repair that selected inline configuration; no settings were written.", { cause: parsed.error.cause }));
		};
		kiloExtensionStorage = (root) => joinClientPath(vscodeUserDirectory(root), root.platform, "globalStorage", "kilocode.kilo-code");
		kiloDefaultLocation = (context) => {
			const root = kiloRoot(context);
			const explicit = kiloExplicitFile(context);
			const custom = kiloExplicitDirectory(context);
			const homes = kiloHomePaths(context);
			const pathApi = context.root.platform === "win32" ? win32 : posix;
			return {
				configPath: pathApi.join(root, "kilo.json"),
				configPaths: [
					...KILO_GLOBAL_FILES.map((name) => pathApi.join(root, name)),
					...explicit === undefined ? [] : [explicit],
					...[...homes, ...custom === undefined ? [] : [custom]].flatMap((directory) => KILO_DIRECTORY_FILES.map((name) => pathApi.join(directory, name)))
				],
				markerPath: root,
				discoveryPaths: [
					root,
					...homes,
					...explicit === undefined ? [] : [explicit],
					...custom === undefined ? [] : [custom],
					kiloExtensionStorage(context.root)
				]
			};
		};
		kiloGlobalLocation = async (context) => {
			const root = kiloRoot(context);
			const global = await observedFiles(root, KILO_GLOBAL_FILES, "global");
			if (!global.ok) return global;
			const layers = global.value;
			const explicit = kiloExplicitFile(context);
			if (explicit !== undefined) {
				const exists = await present$1(explicit);
				if (!exists.ok) return exists;
				layers.push({
					path: explicit,
					authority: "global"
				});
			}
			const custom = kiloExplicitDirectory(context);
			const homes = await kiloHomeDirectories(context);
			if (!homes.ok) return homes;
			const directories = [{
				path: root,
				authority: "global"
			}, ...homes.value];
			if (custom !== undefined) directories.push({
				path: custom,
				authority: "global"
			});
			const files = await directoryFiles(directories, custom);
			if (!files.ok) return files;
			const observed = files.value;
			let configPath = observed.at(-1)?.path ?? layers.at(-1)?.path;
			if (custom !== undefined && ![...layers, ...observed].some((layer) => dirname(layer.path) === custom)) {
				const exists = await present$1(custom);
				if (!exists.ok) return exists;
				configPath = join(custom, "kilo.json");
				const planned = await directoryFiles(directories, custom, {
					path: configPath,
					authority: "global"
				});
				if (!planned.ok) return planned;
				layers.push(...planned.value);
			} else layers.push(...observed);
			configPath ??= join(root, "kilo.json");
			const inline = kiloInlineConfiguration(context.root);
			if (!inline.ok) return inline;
			const inlineConfiguration = inline.value;
			return ok({
				configPath,
				configPaths: layers.length === 0 ? [configPath] : layers.map((layer) => layer.path),
				...inlineConfiguration === undefined ? {} : { inlineConfiguration },
				markerPath: root,
				discoveryPaths: [kiloExtensionStorage(context.root)]
			});
		};
	})))();
}

// dist/application/SupportedClientLocations.js
var OMP_PROFILE_NAME, OMP_RESERVED_PROFILE, ompAgentDirectory, piAgentDirectory, piProjectSettings, MASTRA_CODE_CONFIGURATION_PATH, gitAncestorDirectories, gitProjectConfigurationPaths, isKiroAgentConfigurationPath, kiroAgentConfigurationFiles, kiroProjectConfigurationPaths, AMP_SETTINGS_FILES, mayHaveAmpSettings, ampWorkspaceSettingsPath, devinProjectConfigurationPaths, clientProjectConfigurationPaths, copilotDirectory, commandCodeDirectory, openCodeOverrideDirectory, resolveForPlatformIfQualified, opencodeDirectory, openCodeExplicitConfigPath, openCodeDirectoryConfigPaths, openCodeSystemConfigPaths, openCodeManagedPreferencePaths, openCodeUserOverridePaths, openCodeConfigurationPaths, existingOpenCodeConfigPath, geminiSettings, devinDirectory, clineSettingsDirectory, ZED_FLATPAK_CONFIG, clientPathPresent, sameDirectory, zedLocation, mcporterLocation, MCPORTER_URL_FIELDS, MCPORTER_STDIO_INCOMPATIBILITIES, ampLocation, fxLocation, kiroLocation, vibeLocation, junieLocation, gooseUserConfigPath, gooseAdditionalConfigFiles, gooseLocation, gooseConfigPaths, freebuffProfileDirectory, kiloTableContext, KiloPathDependenceError, kiloPathFailure, kiloLocation, kiloLayeredLocation, kiloPathList, kiloCandidatePaths, kiloDiscoveryPaths;
function init_SupportedClientLocations() {
	return (init_SupportedClientLocations = __esmMin((() => {
		init_HostPlatform();
		init_isMissingPathError();
		init_ClientConfigPath();
		init_result();
		init_unicodeCodePointOrder();
		init_callerPath();
		init_ClientConfigRoots();
		init_KiloClientLocation();
		init_MsixPackageStorage();
		init_errorMessage();
		OMP_PROFILE_NAME = /^[a-z0-9][a-z0-9._-]{0,63}$/u;
		OMP_RESERVED_PROFILE = /^(?:CON|PRN|AUX|NUL|COM[0-9]|LPT[0-9])(?:\..*)?$/iu;
		ompAgentDirectory = (context) => {
			const pathApi = context.platform === "win32" ? win32 : posix;
			const root = pathApi.join(context.home, context.env.PI_CONFIG_DIR || ".omp");
			const profile = (context.env.OMP_PROFILE ?? context.env.PI_PROFILE)?.trim();
			if (profile !== undefined && profile !== "" && profile !== "default") {
				if (!OMP_PROFILE_NAME.test(profile) || profile.endsWith(".") || OMP_RESERVED_PROFILE.test(profile)) return err({
					path: root,
					message: `Invalid OMP profile ${JSON.stringify(profile)}: names must match ^[a-z0-9][a-z0-9._-]{0,63}$, cannot end with ".", and cannot be a Windows reserved device name (CON, PRN, AUX, NUL, COM0-9, LPT0-9, including extensions). Repair OMP_PROFILE or PI_PROFILE before configuring OMP.`
				});
				return ok(pathApi.join(root, "profiles", profile, "agent"));
			}
			const override = context.env.PI_CODING_AGENT_DIR;
			return ok(override ? pathApi.isAbsolute(override) ? pathApi.resolve(override) : resolve(override) : pathApi.join(root, "agent"));
		};
		piAgentDirectory = ({ home, platform, env }) => {
			const paths = platform === "win32" ? win32 : posix;
			let directory = env.PI_CODING_AGENT_DIR;
			if (!directory) return paths.join(home, ".pi", "agent");
			if (platform === "win32" && directory.startsWith("/") && !directory.startsWith("//") && !directory.includes("\\")) {
				const drive = /^\/(?:mnt\/|cygdrive\/)?([a-z])(?:\/(.*))?$/iu.exec(directory);
				if (drive !== null) directory = `${drive[1]?.toUpperCase()}:\\${drive[2]?.replaceAll("/", "\\") ?? ""}`;
			}
			if (directory === "~") return home;
			if (directory.startsWith("~/") || platform === "win32" && directory.startsWith("~\\")) return paths.join(home, directory.slice(2));
			if (directory.startsWith("file://")) return fileURLToPath(directory, { windows: platform === "win32" });
			return directory;
		};
		piProjectSettings = (context) => {
			const paths = context.platform === "win32" ? win32 : posix;
			const agentDirectory = piAgentDirectory(context);
			return {
				trustPath: paths.join(agentDirectory, "trust.json"),
				settingsPath: paths.join(agentDirectory, "settings.json")
			};
		};
		MASTRA_CODE_CONFIGURATION_PATH = [".mastracode", "mcp.json"];
		gitAncestorDirectories = (projectDirectory, paths, clientLabel) => {
			const directories = [projectDirectory];
			let current = projectDirectory;
			for (;;) {
				const marker = paths.join(current, ".git");
				try {
					lstatSync(marker);
					return ok(directories.reverse());
				} catch (cause) {
					if (!isEnoentError(cause)) return err({
						kind: "unknown_project_root",
						scope: "project",
						path: marker,
						detail: `${clientLabel}'s repository root could not be established because ${marker} could not be inspected: ${errorMessage(cause)}.`
					});
				}
				const parent = paths.dirname(current);
				if (parent === current) return ok([projectDirectory]);
				current = parent;
				directories.push(current);
			}
		};
		gitProjectConfigurationPaths = (projectDirectory, paths, clientLabel, relativeFiles) => {
			const directories = gitAncestorDirectories(projectDirectory, paths, clientLabel);
			return directories.ok ? ok(directories.value.flatMap((directory) => relativeFiles.map((file) => paths.join(directory, file)))) : directories;
		};
		isKiroAgentConfigurationPath = (path, platform) => {
			const paths = platform === "win32" ? win32 : posix;
			const parent = paths.basename(paths.dirname(path));
			const name = paths.basename(path);
			const agents = platform === "win32" ? parent.toLowerCase() === "agents" : parent === "agents";
			const json = platform === "win32" ? name.toLowerCase().endsWith(".json") : name.endsWith(".json");
			return agents && json;
		};
		kiroAgentConfigurationFiles = (directory, platform) => {
			const paths = platform === "win32" ? win32 : posix;
			const listed = (() => {
				try {
					return ok(readdirSync(directory, { withFileTypes: true }));
				} catch (cause) {
					if (isEnoentError(cause)) return ok(undefined);
					return err({
						kind: "unknown_project_root",
						scope: "project",
						path: directory,
						detail: `Kiro agent configuration in ${directory} could not be inspected: ${errorMessage(cause)}.`
					});
				}
			})();
			if (!listed.ok) return listed;
			if (listed.value === undefined) return ok([]);
			const jsonName = (name) => platform === "win32" ? name.toLowerCase().endsWith(".json") : name.endsWith(".json");
			return ok(listed.value.flatMap((entry) => !entry.isFile() && !entry.isSymbolicLink() || !jsonName(entry.name) ? [] : [entry.name]).sort(compareUnicodeCodePoints).map((name) => paths.join(directory, name)));
		};
		kiroProjectConfigurationPaths = (projectDirectory, platform, markerPath) => {
			const paths = platform === "win32" ? win32 : posix;
			const workspaceAgents = kiroAgentConfigurationFiles(paths.join(projectDirectory, ".kiro", "agents"), platform);
			if (!workspaceAgents.ok) return workspaceAgents;
			const userAgents = markerPath === undefined ? ok([]) : kiroAgentConfigurationFiles(paths.join(markerPath, "agents"), platform);
			if (!userAgents.ok) return userAgents;
			return ok([
				paths.join(projectDirectory, ".kiro", "settings", "mcp.json"),
				...userAgents.value,
				...workspaceAgents.value
			]);
		};
		AMP_SETTINGS_FILES = ["settings.json", "settings.jsonc"];
		mayHaveAmpSettings = (path) => {
			try {
				lstatSync(path);
				return true;
			} catch (cause) {
				return !isMissingPathError(cause);
			}
		};
		ampWorkspaceSettingsPath = (projectDirectory, paths) => {
			const settingsIn = (directory) => AMP_SETTINGS_FILES.map((name) => paths.join(directory, ".amp", name)).find(mayHaveAmpSettings);
			const workingSettings = settingsIn(projectDirectory);
			const fallback = paths.join(projectDirectory, ".amp", AMP_SETTINGS_FILES[0]);
			let nearest = workingSettings;
			let current = projectDirectory;
			for (;;) {
				const marker = paths.join(current, ".git");
				try {
					lstatSync(marker);
					return ok([nearest ?? fallback]);
				} catch (cause) {
					if (!isMissingPathError(cause)) return err({
						kind: "unknown_project_root",
						scope: "project",
						path: marker,
						detail: `Amp's repository root could not be established because ${marker} could not be inspected: ${errorMessage(cause)}.`
					});
				}
				const parent = paths.dirname(current);
				if (parent === current) return ok([workingSettings ?? fallback]);
				current = parent;
				nearest ??= settingsIn(current);
			}
		};
		devinProjectConfigurationPaths = (projectDirectory, paths) => {
			const filesIn = (directory) => ["mcp_config.json", "mcp_config.local.json"].map((name) => paths.join(directory, ".devin", name));
			const directories = [projectDirectory];
			let current = projectDirectory;
			for (;;) {
				for (const marker of [".git", ".jj"]) {
					const path = paths.join(current, marker);
					try {
						lstatSync(path);
						return ok(directories.reverse().flatMap(filesIn));
					} catch (cause) {
						if (!isMissingPathError(cause)) return err({
							kind: "unknown_project_root",
							scope: "project",
							path,
							detail: `Devin's project boundary at ${path} could not be inspected: ${errorMessage(cause)}.`
						});
					}
				}
				const parent = paths.dirname(current);
				if (parent === current) return ok(filesIn(projectDirectory));
				current = parent;
				directories.push(current);
			}
		};
		clientProjectConfigurationPaths = (client, projectDirectory, platform, purpose = "registration") => {
			if (!isQualifiedCallerPath(projectDirectory, platform)) return ok([]);
			const paths = platform === "win32" ? win32 : posix;
			if (client.format === "amp") return ampWorkspaceSettingsPath(projectDirectory, paths);
			if (client.format === "pi") return ok([paths.join(projectDirectory, ".pi", "mcp.json")]);
			if (client.name === "devin") return devinProjectConfigurationPaths(projectDirectory, paths);
			if (client.name === "antigravity") return gitProjectConfigurationPaths(projectDirectory, paths, "Antigravity", [".agents/mcp_config.json"]);
			if (client.format === "mastracode" && purpose !== "uninstall") return ok([...purpose === "discovery" ? [] : [paths.join(projectDirectory, ".mcp.json")], paths.join(projectDirectory, ...MASTRA_CODE_CONFIGURATION_PATH)]);
			if (client.name === "copilot_cli") return gitProjectConfigurationPaths(projectDirectory, paths, "GitHub Copilot CLI", [".github/mcp.json", ".mcp.json"]);
			if (client.name === "codex") return gitProjectConfigurationPaths(projectDirectory, paths, "Codex", [".codex/config.toml"]);
			if (client.name === "kiro") return kiroProjectConfigurationPaths(projectDirectory, platform, client.markerPath);
			if (client.format !== "opencode") return ok([]);
			const directories = [];
			let current = projectDirectory;
			for (;;) {
				directories.push(current);
				const parent = paths.dirname(current);
				if (current === parent) break;
				current = parent;
			}
			directories.reverse();
			const names = ["opencode.json", "opencode.jsonc"];
			return ok([...directories.flatMap((directory) => names.map((name) => paths.join(directory, name))), ...directories.flatMap((directory) => names.map((name) => paths.join(directory, ".opencode", name)))]);
		};
		copilotDirectory = ({ home, platform, env }) => env.COPILOT_HOME || (platform === "win32" ? win32 : posix).join(home, ".copilot");
		commandCodeDirectory = ({ home, platform }) => (platform === "win32" ? win32 : posix).join(home, ".commandcode");
		openCodeOverrideDirectory = (env) => {
			const directory = env.OPENCODE_CONFIG_DIR;
			return directory === undefined || directory === "" ? undefined : directory;
		};
		resolveForPlatformIfQualified = (base, platform, ...segments) => {
			const pathApi = platform === "win32" ? win32 : posix;
			return isQualifiedCallerPath(base, platform) ? pathApi.resolve(base, ...segments) : resolve(base, ...segments);
		};
		opencodeDirectory = (context) => openCodeOverrideDirectory(context.env) ?? joinClientPath(xdgConfigHomeOrDefault(context), context.platform, "opencode");
		openCodeExplicitConfigPath = ({ platform, env }) => env.OPENCODE_CONFIG ? resolveForPlatformIfQualified(env.OPENCODE_CONFIG, platform) : undefined;
		openCodeDirectoryConfigPaths = (directory, platform) => [resolveForPlatformIfQualified(directory, platform, "opencode.json"), resolveForPlatformIfQualified(directory, platform, "opencode.jsonc")];
		openCodeSystemConfigPaths = (context) => {
			const directory = context.systemPaths?.openCodeSystemDirectory ?? (context.platform === "win32" ? win32.join(context.env.PROGRAMDATA || "C:\\ProgramData", "opencode") : context.platform === "darwin" ? "/Library/Application Support/opencode" : "/etc/opencode");
			return openCodeDirectoryConfigPaths(directory, context.platform);
		};
		openCodeManagedPreferencePaths = (context, user) => {
			if (context.platform !== "darwin") return [];
			const directory = context.systemPaths?.openCodeManagedPreferencesDirectory ?? "/Library/Managed Preferences";
			const file = "ai.opencode.managed.plist";
			return [...user === undefined ? [] : [posix.join(directory, user, file)], posix.join(directory, file)];
		};
		openCodeUserOverridePaths = (context) => {
			const file = openCodeExplicitConfigPath(context);
			const directory = openCodeOverrideDirectory(context.env);
			return [...file === undefined ? [] : [file], ...directory === undefined ? [] : openCodeDirectoryConfigPaths(directory, context.platform)];
		};
		openCodeConfigurationPaths = (context) => {
			const directory = joinClientPath(xdgConfigHomeOrDefault(context), context.platform, "opencode");
			const paths = [
				resolveForPlatformIfQualified(directory, context.platform, "config.json"),
				...openCodeDirectoryConfigPaths(directory, context.platform),
				...openCodeUserOverridePaths(context)
			];
			return paths;
		};
		existingOpenCodeConfigPath = (context) => {
			const overrideDirectory = openCodeOverrideDirectory(context.env);
			const explicitPath = openCodeExplicitConfigPath(context);
			const candidates = overrideDirectory !== undefined ? openCodeDirectoryConfigPaths(overrideDirectory, context.platform) : explicitPath !== undefined ? [explicitPath] : openCodeDirectoryConfigPaths(opencodeDirectory(context), context.platform);
			return [...candidates].reverse().find((path) => {
				try {
					lstatSync(path);
					return true;
				} catch (cause) {
					return !isEnoentError(cause);
				}
			}) ?? resolveForPlatformIfQualified(overrideDirectory !== undefined ? joinClientPath(overrideDirectory, context.platform, "opencode.json") : explicitPath ?? joinClientPath(opencodeDirectory(context), context.platform, "opencode.json"), context.platform);
		};
		geminiSettings = ({ home, platform, env }) => {
			const pathApi = platform === "win32" ? win32 : posix;
			const system = env.GEMINI_CLI_SYSTEM_SETTINGS_PATH || (platform === "darwin" ? "/Library/Application Support/GeminiCli/settings.json" : platform === "win32" ? "C:\\ProgramData\\gemini-cli\\settings.json" : "/etc/gemini-cli/settings.json");
			const trustOverride = env.GEMINI_RESTRICTED_MODE === "true" || env.GEMINI_CLI_TRUST_WORKSPACE === "false" ? false : env.GEMINI_CLI_TRUST_WORKSPACE === "true" ? true : undefined;
			return {
				systemPath: system,
				defaultsPath: env.GEMINI_CLI_SYSTEM_DEFAULTS_PATH || pathApi.join(pathApi.dirname(system), "system-defaults.json"),
				workspaceDirectory: process.cwd(),
				trustedFoldersPath: env.GEMINI_CLI_TRUSTED_FOLDERS_PATH || pathApi.join(env.GEMINI_CLI_HOME || home, ".gemini", "trustedFolders.json"),
				...trustOverride === undefined ? {} : { trustOverride },
				platform
			};
		};
		devinDirectory = ({ home, platform, env }) => platform === "win32" ? joinClientPath(windowsAppDataRoots(home, env).roaming, platform, "devin") : posix.join(xdgConfigHomeOrDefault({
			home,
			env
		}), "devin");
		clineSettingsDirectory = (dataFolder) => (context) => {
			const userDir = vscodeUserDirectory(context, dataFolder);
			return joinClientPath(userDir, context.platform, "globalStorage", "saoudrizwan.claude-dev", "settings");
		};
		ZED_FLATPAK_CONFIG = [
			".var",
			"app",
			"dev.zed.Zed",
			"config"
		];
		clientPathPresent = (path, client) => {
			try {
				lstatSync(path);
				return ok(true);
			} catch (cause) {
				if (isEnoentError(cause)) return ok(false);
				return err({
					path,
					message: `Cannot determine whether ${path} exists: ${errorMessage(cause)}. Repair its access before configuring ${client}.`
				});
			}
		};
		sameDirectory = (first, second) => {
			const identities = [];
			for (const path of [first, second]) {
				try {
					const { dev, ino } = statSync(path, { bigint: true });
					identities.push({
						dev,
						ino
					});
				} catch (cause) {
					return err({
						path,
						message: `Cannot resolve ${path}: ${errorMessage(cause)}. Repair it before configuring Zed.`
					});
				}
			}
			const [a, b] = identities;
			return ok(a !== undefined && b !== undefined && a.dev === b.dev && a.ino === b.ino);
		};
		zedLocation = ({ home, platform, env }) => {
			const pathApi = platform === "win32" ? win32 : posix;
			const at = (directory) => ({
				configPath: pathApi.join(directory, "settings.json"),
				markerPath: directory
			});
			if (platform === "darwin") return ok(at(pathApi.join(home, ".config", "zed")));
			if (platform === "win32") return ok(at(join(windowsAppDataRoots(home, env).roaming, "Zed")));
			const flatpakOverride = env.FLATPAK_XDG_CONFIG_HOME;
			if (flatpakOverride) {
				const selected = absoluteClientRoot(flatpakOverride, "FLATPAK_XDG_CONFIG_HOME", "Zed", platform);
				return selected.ok ? ok(at(pathApi.join(selected.value, "zed"))) : selected;
			}
			const native = pathApi.join(absoluteXdgConfigHome({
				home,
				env
			}), "zed");
			const sandboxed = pathApi.join(home, ...ZED_FLATPAK_CONFIG, "zed");
			const flatpak = clientPathPresent(sandboxed, "Zed");
			if (!flatpak.ok) return flatpak;
			if (!flatpak.value) return ok(at(native));
			const nativePresent = clientPathPresent(native, "Zed");
			if (!nativePresent.ok) return nativePresent;
			if (!nativePresent.value) return ok(at(sandboxed));
			const same = sameDirectory(native, sandboxed);
			if (!same.ok) return same;
			return same.value ? ok(at(native)) : err({
				path: sandboxed,
				message: `Both ${native} and the Flatpak Zed folder ${sandboxed} exist, so REA cannot tell which Zed you use. Remove the configuration of the Zed you no longer use, then configure Zed again.`
			});
		};
		mcporterLocation = ({ home, platform, env }) => {
			const pathApi = platform === "win32" ? win32 : posix;
			const legacy = pathApi.join(home, ".mcporter");
			const selected = env.MCPORTER_CONFIG?.trim();
			if (selected) {
				const path = mcporterExpandHome(selected, home, platform);
				const absolute = absoluteClientRoot(path, "MCPORTER_CONFIG", "MCPorter", platform);
				return absolute.ok ? ok({
					configPath: pathApi.resolve(absolute.value),
					markerPath: pathApi.resolve(absolute.value)
				}) : absolute;
			}
			const configHome = mcporterXdgConfigHome({
				home,
				platform,
				env
			});
			const base = configHome === undefined ? legacy : pathApi.join(configHome, "mcporter");
			const candidates = [base, ...base === legacy ? [] : [legacy]].flatMap((directory) => [pathApi.join(directory, "mcporter.json"), pathApi.join(directory, "mcporter.jsonc")]);
			for (const candidate of candidates) {
				const present = clientPathPresent(candidate, "MCPorter");
				if (!present.ok) return present;
				if (present.value) return ok({
					configPath: candidate,
					markerPath: pathApi.dirname(candidate)
				});
			}
			return ok({
				configPath: pathApi.join(base, "mcporter.json"),
				markerPath: base
			});
		};
		MCPORTER_URL_FIELDS = [
			"baseUrl",
			"base_url",
			"url",
			"serverUrl",
			"server_url"
		];
		MCPORTER_STDIO_INCOMPATIBILITIES = [...MCPORTER_URL_FIELDS.map((field) => ({
			kind: "invalid-string",
			field
		})), ...MCPORTER_URL_FIELDS.map((field, index) => index === 0 ? {
			kind: "truthy",
			field
		} : {
			kind: "all",
			conditions: [...MCPORTER_URL_FIELDS.slice(0, index).map((prior) => ({
				kind: "nullish",
				field: prior
			})), {
				kind: "truthy",
				field
			}]
		})];
		ampLocation = ({ home, platform }) => {
			const pathApi = platform === "win32" ? win32 : posix;
			const directory = pathApi.join(home, ".config", "amp");
			const candidates = AMP_SETTINGS_FILES.map((name) => pathApi.join(directory, name));
			const present = [];
			for (const candidate of candidates) {
				const found = clientPathPresent(candidate, "Amp");
				if (!found.ok) return found;
				if (found.value) present.push(candidate);
			}
			if (present.length > 1) return err({
				path: directory,
				message: `Both ${candidates[0]} and ${candidates[1]} exist, and Amp does not document which one it reads. Merge them into one file before configuring Amp.`
			});
			return ok({
				configPath: present[0] ?? pathApi.join(directory, "settings.json"),
				markerPath: directory
			});
		};
		fxLocation = ({ home, platform, env }) => {
			const value = env.FX_HOME;
			const pathApi = platform === "win32" ? win32 : posix;
			if (!value) {
				const directory = pathApi.join(home, ".fx");
				return ok({
					configPath: pathApi.join(directory, "mcp.json"),
					markerPath: directory
				});
			}
			const trailingSeparators = platform === "win32" ? /[\\/]+$/u : /\/+$/u;
			const trimmed = value.replace(trailingSeparators, "");
			const dotSegment = trimmed.split(/[\\/]/u).some((segment) => segment === "." || segment === "..");
			const normalizedTarget = platform === "win32" ? pathApi.normalize(trimmed) : trimmed;
			const normalizedHome = (platform === "win32" ? pathApi.normalize(home) : home).replace(trailingSeparators, "");
			if (!pathApi.isAbsolute(value) || trimmed.length === 0 || dotSegment || pathApi.parse(trimmed).root === trimmed || normalizedTarget === normalizedHome) return err({
				path: value,
				message: "FX_HOME must be an absolute path without . or .. segments, other than the root and home folders. Repair FX_HOME before configuring fx; no settings were written."
			});
			return ok({
				configPath: pathApi.join(normalizedTarget, "mcp.json"),
				markerPath: normalizedTarget
			});
		};
		kiroLocation = ({ home, platform, env }) => {
			const pathApi = platform === "win32" ? win32 : posix;
			const at = (directory) => ({
				configPath: appendCallerPath(directory, "settings/mcp.json", platform),
				markerPath: directory
			});
			const fallback = at(appendCallerPath(home, ".kiro", platform));
			const value = env.KIRO_HOME;
			if (!value || clientPathDependence(value, platform) !== undefined) return ok(fallback);
			const normalized = platform === "win32" ? win32.normalize(value) : absoluteCallerPath(value, { platform });
			const root = pathApi.parse(normalized).root;
			const selected = normalized.length > root.length && normalized.endsWith(pathApi.sep) ? normalized.slice(0, -1) : normalized;
			const isRoot = (directory) => directory === pathApi.parse(directory).root || platform === "win32" && /^\\\\\?\\UNC\\[^\\]+\\[^\\]+\\?$/iu.test(directory);
			const isHomeOrAncestor = (directory, userHome) => {
				const relativeHome = pathApi.relative(directory, userHome);
				return relativeHome !== ".." && !relativeHome.startsWith(`..${pathApi.sep}`) && !pathApi.isAbsolute(relativeHome);
			};
			const canCompareLexically = platform === "win32" || !hasParentTraversal(selected) && !hasParentTraversal(home);
			if (isRoot(selected) || canCompareLexically && isHomeOrAncestor(selected, home)) return ok(fallback);
			if (platform === HOST_PLATFORM.platform) {
				let inspecting = selected;
				try {
					const physicalDirectory = realpathSync.native(selected);
					if (isRoot(physicalDirectory)) return ok(fallback);
					inspecting = home;
					const physicalHome = realpathSync.native(home);
					if (isHomeOrAncestor(physicalDirectory, physicalHome)) return ok(fallback);
				} catch (cause) {
					if (!isEnoentError(cause)) return err({
						path: inspecting,
						message: `Could not verify the Kiro profile path ${inspecting}: ${errorMessage(cause)}`
					});
				}
			}
			return ok(at(selected));
		};
		vibeLocation = ({ home, platform, env }) => {
			const override = env.VIBE_HOME?.trim();
			const selected = override !== undefined && override.length > 0 ? absoluteClientRoot(mcporterExpandHome(override, home, platform), "VIBE_HOME", "Mistral Vibe CLI", platform) : ok(appendCallerPath(home, ".vibe", platform));
			return selected.ok ? ok({
				configPath: appendCallerPath(selected.value, "config.toml", platform),
				markerPath: selected.value
			}) : selected;
		};
		junieLocation = ({ home, platform, env }) => {
			const pathApi = platform === "win32" ? win32 : posix;
			const selected = env.JUNIE_HOME ? absoluteClientRoot(env.JUNIE_HOME, "JUNIE_HOME", "Junie", platform) : ok(pathApi.join(home, ".junie"));
			return selected.ok ? ok({
				configPath: pathApi.join(selected.value, "mcp", "mcp.json"),
				markerPath: selected.value
			}) : selected;
		};
		gooseUserConfigPath = ({ home, platform, env }) => {
			const root = env.GOOSE_PATH_ROOT;
			if (root !== undefined && isQualifiedCallerPath(root, platform)) return appendCallerPath(root, "config/config.yaml", platform);
			return platform === "win32" ? win32.join(windowsAppDataRoots(home, env).roaming, "Block", "goose", "config", "config.yaml") : appendCallerPath(absoluteXdgConfigHome({
				home,
				env
			}), "goose/config.yaml", platform);
		};
		gooseAdditionalConfigFiles = ({ platform, env }) => {
			const value = env.GOOSE_ADDITIONAL_CONFIG_FILES ?? "";
			if (platform !== "win32") return value.split(":").filter((path) => path.length > 0);
			const paths = [];
			let current = "";
			let quoted = false;
			for (const character of value) {
				if (character === "\"") quoted = !quoted;
				else if (character === ";" && !quoted) {
					paths.push(current);
					current = "";
				} else current += character;
			}
			paths.push(current);
			return paths.filter((path) => path.length > 0);
		};
		gooseLocation = (context) => {
			const configPath = gooseUserConfigPath(context);
			for (const path of gooseAdditionalConfigFiles(context)) {
				const dependence = clientPathDependence(path, context.platform);
				if (dependence === "relative") return err({
					path,
					message: `GOOSE_ADDITIONAL_CONFIG_FILES names the relative path ${path}, which Goose resolves against its own working directory. Use absolute paths before configuring Goose.`
				});
				if (dependence === "driveless") return err({
					path,
					message: `GOOSE_ADDITIONAL_CONFIG_FILES names ${path}, which has no drive, so the file Goose reads depends on its current drive. Use a path with a drive letter or a UNC path before configuring Goose.`
				});
			}
			return ok({
				configPath,
				markerPath: configPath
			});
		};
		gooseConfigPaths = (context) => [
			context.systemPaths?.gooseSystemConfig ?? (context.platform === "win32" ? win32.join(context.env.PROGRAMDATA || "C:\\ProgramData", "goose", "config.yaml") : "/etc/goose/config.yaml"),
			...gooseAdditionalConfigFiles(context),
			gooseUserConfigPath(context)
		];
		freebuffProfileDirectory = ({ home }) => join(home, ".config", "freebuff-desktop");
		kiloTableContext = (context) => ({
			root: context,
			path: (path) => {
				const dependence = clientPathDependence(path, context.platform);
				if (dependence === undefined) return absoluteCallerPath(path, { platform: context.platform });
				throw new KiloPathDependenceError(path, dependence);
			}
		});
		KiloPathDependenceError = class extends Error {
			path;
			constructor(path, dependence) {
				super(dependence === "relative" ? `Kilo's configuration path ${path} is relative, so the file Kilo reads depends on its working directory. Set an absolute path before configuring Kilo.` : `Kilo's configuration path ${path} has no drive, so the file Kilo reads depends on its current drive. Set a path with a drive letter or a UNC path before configuring Kilo.`);
				this.path = path;
			}
		};
		kiloPathFailure = (cause) => {
			if (cause instanceof KiloPathDependenceError) return {
				path: cause.path,
				message: cause.message
			};
			throw cause;
		};
		kiloLocation = (context) => {
			try {
				const { configPath, markerPath } = kiloDefaultLocation(kiloTableContext(context));
				return ok({
					configPath,
					markerPath
				});
			} catch (cause) {
				return err(kiloPathFailure(cause));
			}
		};
		kiloLayeredLocation = async (context) => {
			const kilo = kiloTableContext(context);
			try {
				const location = await kiloGlobalLocation(kilo);
				if (!location.ok) return err({
					path: kiloDefaultLocation(kilo).markerPath,
					message: location.error.message,
					failure: location.error
				});
				const { configPath, configPaths, inlineConfiguration } = location.value;
				return ok({
					configPath,
					configPaths,
					...inlineConfiguration === undefined ? {} : { inlineConfiguration }
				});
			} catch (cause) {
				return err(kiloPathFailure(cause));
			}
		};
		kiloPathList = (field) => (context) => {
			try {
				return kiloDefaultLocation(kiloTableContext(context))[field];
			} catch (cause) {
				kiloPathFailure(cause);
				return [];
			}
		};
		kiloCandidatePaths = kiloPathList("configPaths");
		kiloDiscoveryPaths = kiloPathList("discoveryPaths");
	})))();
}

// dist/application/ClientRegistrationSource.js
var clientRegistrationSource, gooseEnvironmentField;
function init_ClientRegistrationSource() {
	return (init_ClientRegistrationSource = __esmMin((() => {
		init_configurationErrors();
		init_result();
		init_ClientConfigurationValues();
		clientRegistrationSource = (value, profile) => {
			const parsed = clientConfigurationRecordSchema.safeParse(value);
			if (!parsed.success) return {
				source: undefined,
				connection: undefined,
				nested: false
			};
			if (profile?.connection.kind === "cline") {
				const transport = clientConfigurationRecordSchema.safeParse(parsed.data.transport);
				if (transport.success) return {
					source: parsed.data,
					connection: transport.data,
					nested: true
				};
			}
			return {
				source: parsed.data,
				connection: parsed.data,
				nested: false
			};
		};
		gooseEnvironmentField = (connection) => {
			if (connection === undefined || !Object.hasOwn(connection, "env")) return ok("envs");
			if (Object.hasOwn(connection, "envs")) return err(new ConfigurationError("Goose environment is ambiguous: keep only envs or its env alias, not both.", { settings: [{
				setting: "envs",
				constraint: "env and envs declare the same native field"
			}] }));
			return ok("env");
		};
	})))();
}

// dist/application/ClientRegistrationEnvironment.js
var TIMEOUT_INPUT_SETTINGS, environmentSchema, ClientRegistrationEnvironmentShapeError, VAR_EXPANDING_CLIENTS, expressionSettings, readRecordedEnvironment, clientRegistrationCommandLookup, clientRegistrationEnvironment, clientRegistrationEnvironmentDetails, recordedProviderSettings, registrationRecordsSetting, clientRegistrationEnvironmentDetailsWithBudget, validatedDetails, admittedTimeout, registrationTimeoutInputs, environmentDetails, validatedBudget;
function init_ClientRegistrationEnvironment() {
	return (init_ClientRegistrationEnvironment = __esmMin((() => {
		init_RegistrationEnvironmentValidation();
		init_ClientRegistrationSource();
		init_HostPlatform();
		init_analysisSettings();
		init_analysisResourceLimits();
		init_configurationErrors();
		init_result();
		init_ClientConfigurationDocument();
		init_ClientConfigurationValues();
		init_identity();
		init_unicodeCodePointOrder();
		init_snapshotEnvironment();
		init_DshCordisPatch();
		init_UserConfigurationLocation();
		TIMEOUT_INPUT_SETTINGS = new Set([
			"REA_ANALYSIS_PROVIDER",
			"REA_GHIDRA_DECOMPILE_TIMEOUT_SECONDS",
			"REA_GHIDRA_STARTUP_TIMEOUT_MS",
			"REA_HOPPER_STARTUP_TIMEOUT_MS",
			"REA_JEB_MCP_TIMEOUT_MS"
		]);
		environmentSchema = clientConfigurationRecordSchema.transform((values, context) => {
			const entries = [];
			for (const [key, value] of Object.entries(values)) {
				if (typeof value === "string") entries.push([key, value]);
				else context.addIssue({
					code: "custom",
					path: [key],
					message: "Environment values must be strings"
				});
			}
			return Object.fromEntries(entries);
		});
		ClientRegistrationEnvironmentShapeError = class extends ConfigurationError {
			invalidKeys;
			constructor(field, invalidKeys) {
				super("Invalid REA server environment", { settings: (invalidKeys.length === 0 ? [field] : invalidKeys.map((key) => `${field}.${key}`)).map((setting) => ({
					setting,
					constraint: "Server environment must be an object containing only string values"
				})) });
				this.invalidKeys = invalidKeys;
			}
		};
		VAR_EXPANDING_CLIENTS = new Set(["qwen_code"]);
		expressionSettings = (clientName, values) => clientName !== undefined && VAR_EXPANDING_CLIENTS.has(clientName) ? new Set(Object.entries(values).filter(([, value]) => /\$(?:[A-Za-z_][A-Za-z0-9_]*|\{[A-Za-z_][A-Za-z0-9_]*\})/u.test(value)).map(([name]) => name)) : new Set();
		readRecordedEnvironment = (registration, profile, key) => {
			const source = clientRegistrationSource(registration, profile);
			const field = key === "envs" ? gooseEnvironmentField(source.connection) : ok(key);
			if (!field.ok) return field;
			const raw = source.connection?.[field.value];
			const existing = environmentSchema.safeParse(raw === undefined ? {} : raw);
			if (!existing.success) return err(new ClientRegistrationEnvironmentShapeError(source.nested ? `transport.${field.value}` : field.value, existing.error.issues.flatMap(({ path: [key] }) => typeof key === "string" ? [key] : [])));
			return ok(existing.data);
		};
		clientRegistrationCommandLookup = (value, client, inherited = process.env, key) => {
			if (client.format === "unsupported") return { unresolvedPath: true };
			const recorded = readRecordedEnvironment(value, client.registrationProfile, key ?? clientConfigurationEnvironmentKey(client.format ?? "json"));
			if (!recorded.ok) return { unresolvedPath: true };
			const platform = HOST_PLATFORM.platform;
			return {
				environment: mergeEnvironmentOverrides(inherited, recorded.value, platform),
				unresolvedPath: [...expressionSettings(client.name, recorded.value)].some((name) => platform === "win32" ? name.toLowerCase() === "path" : name === "PATH")
			};
		};
		clientRegistrationEnvironment = (parsed, client, platform, overrides = {}, validation = "effective") => {
			const details = clientRegistrationEnvironmentDetails(parsed, client, platform, overrides, validation);
			return details.ok ? ok(details.value.values) : details;
		};
		clientRegistrationEnvironmentDetails = (parsed, client, platform, overrides = {}, validation = "effective") => {
			if (parsed?.dialect === "dsh") {
				const environment = dshDocument(parsed.document).environment(overrides, validation, platform);
				if (!environment.ok) return environment;
				return ok(environmentDetails(environment.value.values, environment.value));
			}
			const registration = parsed === undefined ? undefined : effectiveClientServer(parsed, PRODUCT_IDENTITY.mcpServerKey);
			const existing = readRecordedEnvironment(registration, client?.registrationProfile, parsed?.environmentKey ?? "env");
			if (!existing.ok) return existing;
			const merged = mergeRegistrationEnvironment(existing.value, overrides, platform);
			const validated = validatedDetails(merged.values, validation, platform, expressionSettings(client?.name, merged.values));
			return validated.ok && merged.configHomeFallbackApplied === true ? ok({
				...validated.value,
				configHomeFallbackApplied: true
			}) : validated;
		};
		recordedProviderSettings = (parsed, client, selected, platform, owns, observe) => {
			const selection = mergeEnvironmentOverrides({}, selected, platform);
			const names = Object.keys(selection).sort(compareUnicodeCodePoints);
			const identity = (name) => platform === "win32" ? name.toUpperCase() : name;
			if (names.length === 0) return undefined;
			const details = clientRegistrationEnvironmentDetails(parsed, client, platform, {}, "fragment");
			if (!details.ok) return {
				unrecorded: [],
				differing: [],
				unresolved: names
			};
			const { runtimeEnvironment: recorded, unresolvedSettings } = details.value;
			const isUnresolved = (name) => unresolvedSettings.has(identity(name));
			for (const name of names) {
				const value = recorded[identity(name)];
				if (value !== undefined && !isUnresolved(name)) observe?.(name, value);
			}
			const facts = {
				unrecorded: names.filter((name) => recorded[identity(name)] === undefined && !isUnresolved(name)),
				differing: names.filter((name) => !isUnresolved(name) && recorded[identity(name)] !== undefined && recorded[identity(name)] !== selection[name]),
				unresolved: names.filter(isUnresolved)
			};
			const owned = names.filter((name) => {
				const value = recorded[identity(name)];
				return value !== undefined && owns?.(name, value) === true;
			});
			return facts.unrecorded.length + facts.differing.length + facts.unresolved.length + owned.length === 0 ? undefined : {
				...facts,
				...owned.length === 0 ? {} : { owned }
			};
		};
		registrationRecordsSetting = (parsed, client, setting, platform) => {
			const details = clientRegistrationEnvironmentDetails(parsed, client, platform, {}, "fragment");
			if (!details.ok) return undefined;
			return details.value.runtimeEnvironment[setting] !== undefined || details.value.unresolvedSettings.has(setting);
		};
		clientRegistrationEnvironmentDetailsWithBudget = async (parsed, client, overrides, validation, resolveProviderRequestBudget, platform) => {
			const details = clientRegistrationEnvironmentDetails(parsed, client, platform, overrides, validation);
			if (!details.ok) return details;
			const { timeoutInputs, runtimeEnvironment } = details.value;
			const budgetSettings = timeoutInputs === undefined ? undefined : resolveProviderRequestBudget?.budgetSettings?.(timeoutInputs.analysisProvider, runtimeEnvironment);
			const unresolved = [...details.value.unresolvedSettings].filter((setting) => TIMEOUT_INPUT_SETTINGS.has(setting) || timeoutInputs !== undefined && resolveProviderRequestBudget !== undefined && (budgetSettings === undefined || budgetSettings.has(setting)));
			if (timeoutInputs === undefined || unresolved.length > 0) return err(new ConfigurationError("Cannot derive a provider request budget from expression-backed settings", { settings: unresolved.map((setting) => ({
				setting,
				constraint: "Resolve this setting to a literal before deriving a request budget"
			})) }));
			const resolved = {
				...details.value,
				timeoutInputs
			};
			if (resolveProviderRequestBudget === undefined) return ok(resolved);
			return validatedBudget(resolved, resolveProviderRequestBudget);
		};
		validatedDetails = (environment, validation, platform, expressionSettings) => {
			const validated = validateRegistrationEnvironment(environment, expressionSettings, validation, platform);
			return validated.ok ? ok(environmentDetails(environment, validated.value)) : validated;
		};
		admittedTimeout = (id, environment, fallback) => {
			const parsed = launchAnalysisSetting(id, environment);
			return parsed.ok && parsed.value.value !== null ? parsed.value.value : fallback;
		};
		registrationTimeoutInputs = (environment) => {
			const decompile = launchAnalysisSetting("ghidra.decompile_timeout_seconds", environment);
			const jeb = launchAnalysisSetting("jeb.mcp_timeout_ms", environment);
			return {
				ghidraStartupTimeoutMs: admittedTimeout("ghidra.startup_timeout_ms", environment, DEFAULT_GHIDRA_STARTUP_TIMEOUT_MS),
				hopperStartupTimeoutMs: admittedTimeout("hopper.startup_timeout_ms", environment, DEFAULT_HOPPER_STARTUP_TIMEOUT_MS),
				...decompile.ok && decompile.value.source === "setting" && decompile.value.value !== null ? { ghidraDecompileTimeoutMs: decompile.value.value * 1e3 } : {},
				...jeb.ok && jeb.value.source === "setting" && jeb.value.value !== null && environment.REA_JEB_MCP_TIMEOUT_MS !== undefined ? { jebMcpTimeoutMs: jeb.value.value } : {}
			};
		};
		environmentDetails = (environment, { configuration, runtimeEnvironment, unresolvedSettings }) => ({
			values: Object.fromEntries(Object.entries(environment).sort(([left], [right]) => compareUnicodeCodePoints(left, right))),
			runtimeEnvironment,
			unresolvedSettings,
			timeoutInputs: [...unresolvedSettings].some((setting) => TIMEOUT_INPUT_SETTINGS.has(setting)) ? undefined : {
				analysisProvider: configuration.REA_ANALYSIS_PROVIDER,
				...registrationTimeoutInputs(runtimeEnvironment)
			}
		});
		validatedBudget = async (details, resolveProviderRequestBudget) => {
			const providerBudget = await resolveProviderRequestBudget(details.timeoutInputs.analysisProvider, details.runtimeEnvironment);
			if (!providerBudget.ok) return providerBudget;
			return ok({
				...details,
				timeoutInputs: {
					...details.timeoutInputs,
					...providerBudget.value === undefined ? {} : { providerRequestTimeoutMs: providerBudget.value }
				}
			});
		};
	})))();
}

// dist/application/McpRegistrationGit.js
var GIT_METADATA_BYTES, gitFailure, GIT_METADATA_TIMEOUT_MS, windowsGit, gitOutput, gitPath, gitWorktreeRootOrCwd, nearestGitDirectory, primaryRoot, directoryPath, failWithCancellation, resolveKiloRegistrationWorktree;
function init_McpRegistrationGit() {
	return (init_McpRegistrationGit = __esmMin((() => {
		init_analysisErrorCore();
		init_analysisErrorCancellation();
		init_configurationErrors();
		init_localPath();
		init_result();
		init_strictUtf8();
		init_callerPath();
		init_ExecFileOutput();
		init_ProviderDeadline();
		init_WindowsExecutable();
		init_ClientConfigPath();
		GIT_METADATA_BYTES = 1024 * 1024;
		gitFailure = (cause) => cause instanceof ExecFileOutputCancelledError ? cancelledBy("Kilo project root discovery", carriedReason(cause.cause)) : new ConfigurationError("Kilo project root could not be established by read-only Git metadata. Repair Git or repository access, or register globally; no client settings were written.", { cause });
		GIT_METADATA_TIMEOUT_MS = 1e4;
		windowsGit = async (context) => {
			const deadline = new ProviderStartupDeadline(GIT_METADATA_TIMEOUT_MS, context.signal);
			try {
				const located = await findWindowsExecutable("git", context.environment, {
					signal: deadline.signal,
					relativeEntries: "skip"
				});
				if (located.ok) return ok(located.value);
				const failure = located.error;
				if (failure.kind === "interrupted") {
					if (deadline.interruption === "cancelled") return err(cancelledBy("Kilo project root discovery", carriedReason(context.signal?.reason)));
					return err(new ConfigurationError("Kilo project root could not be established because locating Git on PATH exceeded the metadata deadline. No client settings were written."));
				}
				if (failure.kind === "inspection") return err(new ConfigurationError(`Kilo project root could not be established because ${failure.path} could not be inspected. No client settings were written.`, { cause: failure.cause }));
				if (failure.kind === "invalid_extension") return err(new ConfigurationError(`Kilo project root could not be established because PATHEXT contains an invalid filename extension (${failure.extension}). Correct PATHEXT and retry. No client settings were written.`));
				return err(new ConfigurationError("Kilo project root could not be established because Git was not found on PATH. No client settings were written."));
			} finally {
				deadline.dispose();
			}
		};
		gitOutput = async (context, cwd, arguments_) => {
			const command = context.platform === "win32" ? await windowsGit(context) : ok("git");
			if (!command.ok) return command;
			let observation;
			try {
				observation = await execFileBytes(command.value, arguments_, {
					cwd,
					env: context.environment,
					timeout: GIT_METADATA_TIMEOUT_MS,
					maxBuffer: GIT_METADATA_BYTES,
					stopSignal: "SIGTERM",
					windowsHide: true,
					...context.signal === undefined ? {} : { signal: context.signal }
				});
			} catch (cause) {
				return err(gitFailure(cause));
			}
			try {
				return ok(decodeStrictUtf8(observation.stdout, "strip-signature"));
			} catch {
				return err(gitFailure(new Error("Git did not provide a complete UTF-8 metadata observation.", { cause: observation })));
			}
		};
		gitPath = async (context, cwd, field) => {
			const output = await gitOutput(context, cwd, ["rev-parse", field]);
			if (!output.ok) return output;
			const text = output.value;
			if (!text.endsWith("\n")) return err(new ConfigurationError("Git metadata path has no protocol terminator; Kilo project root remains unknown."));
			let value = text.slice(0, -1);
			if (context.platform === "win32" && value.endsWith("\r")) value = value.slice(0, -1);
			if (value.length === 0) return err(new ConfigurationError("Git returned an empty path; Kilo project root remains unknown."));
			return ok(absoluteCallerPath(value, {
				cwd,
				platform: context.platform
			}));
		};
		gitWorktreeRootOrCwd = async (context, cwd) => {
			const operation = "Mastra Code project root discovery";
			const root = await gitPath(context, cwd, "--show-toplevel");
			if (!root.ok && root.error instanceof AnalysisCancelledError) throw cancelledBy(operation, root.error);
			if (isAborted(context.signal)) throw cancelledBy(operation, context.signal);
			return root.ok ? root.value : cwd;
		};
		nearestGitDirectory = async (cwd) => {
			let directory = cwd;
			while (true) {
				try {
					await lstat(`${directory}${directory.endsWith(sep) ? "" : sep}.git`);
					return directory;
				} catch (cause) {
					if (!isEnoentError(cause)) throw cause;
				}
				const parent = dirname(directory);
				if (parent === directory) return undefined;
				directory = parent;
			}
		};
		primaryRoot = async (context, root, gitDirectory, commonDirectory) => {
			if (gitDirectory === commonDirectory) return ok(root);
			const output = await gitOutput(context, root, [
				"worktree",
				"list",
				"--porcelain",
				"-z"
			]);
			if (!output.ok) return output;
			const listing = output.value;
			const record = listing.split("\0\0", 1)[0]?.split("\0");
			const field = record?.find((item) => item.startsWith("worktree "));
			if (field === undefined) return err(new ConfigurationError("Kilo primary worktree is unknown; no project settings were written."));
			const value = field.slice("worktree ".length);
			if (value.length === 0 || !listing.includes("\0\0")) return err(new ConfigurationError("Git returned incomplete worktree metadata; no project settings were written."));
			if (record?.includes("bare")) return ok(undefined);
			return directoryPath(absoluteCallerPath(value, {
				cwd: root,
				platform: context.platform
			}));
		};
		directoryPath = async (path) => {
			const resolved = await realpath(path);
			if (!(await lstat(resolved)).isDirectory()) return err(new ConfigurationError("Git metadata did not identify a directory; repair repository access or register globally. No settings were written."));
			return ok(resolved);
		};
		failWithCancellation = (context, failure) => {
			if (context.signal?.aborted === true) analysisErrorWithCancellation(failure, cancelledBy("Kilo project root discovery", context.signal));
			return err(failure);
		};
		resolveKiloRegistrationWorktree = async (context) => {
			try {
				const activeDirectory = await directoryPath(absoluteCallerPath(context.cwd, { platform: context.platform }));
				if (!activeDirectory.ok) return failWithCancellation(context, activeDirectory.error);
				const gitCwd = await nearestGitDirectory(activeDirectory.value);
				if (gitCwd === undefined) return failWithCancellation(context, new ConfigurationError("Kilo project registration needs a verified Git worktree boundary. Open a repository or register globally; no client settings were written."));
				const toplevel = await gitPath(context, gitCwd, "--show-toplevel");
				if (!toplevel.ok) return failWithCancellation(context, toplevel.error);
				const root = await directoryPath(toplevel.value);
				if (!root.ok) return failWithCancellation(context, root.error);
				const rawGitDir = await gitPath(context, gitCwd, "--git-dir");
				if (!rawGitDir.ok) return failWithCancellation(context, rawGitDir.error);
				const gitDirectory = await directoryPath(rawGitDir.value);
				if (!gitDirectory.ok) return failWithCancellation(context, gitDirectory.error);
				const rawCommonDir = await gitPath(context, gitCwd, "--git-common-dir");
				if (!rawCommonDir.ok) return failWithCancellation(context, rawCommonDir.error);
				const commonDirectory = await directoryPath(rawCommonDir.value);
				if (!commonDirectory.ok) return failWithCancellation(context, commonDirectory.error);
				if (!isPathWithinRoot(root.value, activeDirectory.value)) return failWithCancellation(context, new ConfigurationError("Git's worktree does not contain the selected directory; Kilo project scope remains unknown."));
				const primary = await primaryRoot(context, root.value, gitDirectory.value, commonDirectory.value);
				if (!primary.ok) return failWithCancellation(context, primary.error);
				return ok({
					activeDirectory: activeDirectory.value,
					root: root.value,
					primaryRoot: primary.value
				});
			} catch (cause) {
				return failWithCancellation(context, gitFailure(cause));
			}
		};
	})))();
}

// dist/application/ClientConfigurationFiles.js
var invalidEnvironment, throwCleanupFailure, configurationEnvironmentFailure, readConfigurationText, readConfigurationFile, readClientConfigurationFiles, inlineSources, inlineCaution, reachedReadOnlyFile, reachedReadOnlyFileDetail, currentUpperLayers, readUserConfigurationSources, admitClientConfigurationCandidate, mergeConfigurationValue, clientWriteDialect, clientConfigurationForWrite, effectiveClientConfiguration, inlineRegistrationOrigins, upperLayerCaution, readOnlySourcePath, overridingFileFact, ambiguousOpenCodeUpperRow, declaresActivation, inlineRegistrationOverride, inlineRegistrationEnvironment, launchedRegistrationEntry, mergeClientConfigurationDocuments, hasProjectRegistrationContribution, resolveClientProjectConfiguration, supportsProjectConfigurationWalk, readEffectiveClientRegistrationConfiguration, projectRegistration, projectViewOfUserRegistration, selectKiroAgentConfigurationPath, readEffectiveUserConfiguration, filesystemPathKey, projectDocumentFormat, codexProjectDirectory, codexTrustedDirectoryKeys, codexTrustedProjectLayers, presentProjectSources, readPiTrustDocument, isPiProjectTrusted, declaresLauncher, serverDeclarations, activeDeclarations, contributingRegistrationSource, contributingEnvironmentSource, replacedServerConfiguration, isPiPartialServerOverride, piProjectOverride, withPiOverride;
function init_ClientConfigurationFiles() {
	return (init_ClientConfigurationFiles = __esmMin((() => {
		init_SupportedClientLocations();
		init_result();
		init_OwnedRegularFile();
		init_RegularFileRead();
		init_ClientConfigurationDocument();
		init_ClientConfigurationValues();
		init_ClientRegistrationEnvironment();
		init_configurationErrors();
		init_snapshotEnvironment();
		init_identity();
		init_isRecord();
		init_errorMessage();
		init_callerPath();
		init_canonicalCallerPath();
		init_isMissingPathError();
		init_ClientConfigPath();
		init_McpRegistrationGit();
		invalidEnvironment = (path, error, overrides, platform) => {
			const constraints = error.settings.map(({ setting, constraint }) => `${setting}: ${constraint}`).join("; ");
			const overrideNames = new Set(Object.keys(overrides ?? {}).map((name) => platform === "win32" ? name.toUpperCase() : name));
			const overrideSettings = error.settings.map(({ setting }) => setting).filter((setting) => overrideNames.has(platform === "win32" ? setting.toUpperCase() : setting));
			const location = overrideSettings.length > 0 ? `The proposed registration environment includes launch overrides (${overrideSettings.join(", ")}) that do not satisfy the effective REA configuration constraints` : overrideNames.size > 0 ? `The effective REA server environment for ${path} is invalid; check the client configuration and proposed launch overrides` : `Configuration ${path} has an invalid REA server environment`;
			return {
				kind: "malformed",
				path,
				detail: `${location}: ${constraints}${constraints.endsWith(".") ? "" : "."} ${overrideNames.size === 0 ? "Repair it" : "Check the launch environment and any existing registration settings"} before retrying.`
			};
		};
		throwCleanupFailure = (error, resources) => {
			if (resources === undefined && error.cleanupFailure !== undefined) throw error.cleanupFailure;
		};
		configurationEnvironmentFailure = (client, platform, { path, document, validation, overrides }) => {
			const environment = clientRegistrationEnvironment(document, client, platform, overrides, validation);
			return environment.ok ? undefined : invalidEnvironment(path, environment.error, overrides, platform);
		};
		readConfigurationText = async (path, resources) => {
			try {
				return ok(await readRegularFileText(path, resources === undefined ? {} : { resources }));
			} catch (cause) {
				if (isEnoentError(cause)) return ok(undefined);
				return err({
					kind: "unreadable",
					path,
					detail: `Configuration ${path} could not be read: ${errorMessage(cause)}`,
					...cause instanceof RegularFileCleanupFailure ? { cleanupFailure: cause } : {}
				});
			}
		};
		readConfigurationFile = async (path, format, resources) => {
			const source = await readConfigurationText(path, resources);
			if (!source.ok) return source;
			const content = source.value;
			if (content === undefined) return ok(undefined);
			const parsed = parseClientConfiguration(content, format);
			return parsed.ok ? parsed : err({
				kind: "malformed",
				path,
				detail: `Configuration ${path} is malformed: ${parsed.error.detail}`
			});
		};
		readClientConfigurationFiles = async (client, resources, platform, { writeOverrides, targetDocument } = {}) => {
			const validateFragment = (path, document) => configurationEnvironmentFailure(client, platform, {
				path,
				document,
				validation: "fragment",
				overrides: path === client.configPath ? writeOverrides : undefined
			});
			const deferFragmentValidation = client.format === "opencode" || client.name === "kiro";
			const documents = await readUserConfigurationSources(client, resources, targetDocument, deferFragmentValidation ? undefined : (path, document) => path === client.configPath || client.readOnlyLowerLayers !== true ? validateFragment(path, document) : undefined);
			if (!documents.ok) return documents;
			const effective = mergeClientConfigurationDocuments(documents.value, platform, client.name === "kiro");
			const upperAmbiguity = ambiguousOpenCodeUpperRow(effective, documents.value);
			if (upperAmbiguity !== undefined) return err(upperAmbiguity);
			if (deferFragmentValidation) {
				const replacesRows = client.name === "kiro" || clientServerRowsReplace(effective?.dialect);
				const writing = targetDocument !== undefined || writeOverrides !== undefined;
				for (const source of documents.value) {
					const path = source.sourcePath;
					if (path === undefined || replacesRows && !(writing && path === client.configPath)) continue;
					const failure = validateFragment(path, source);
					if (failure !== undefined) return err(failure);
				}
			}
			const failure = configurationEnvironmentFailure(client, platform, {
				path: client.configPath,
				document: effective,
				validation: "effective",
				overrides: writeOverrides
			});
			return failure === undefined ? documents : err(failure);
		};
		inlineSources = ({ inlineConfiguration }) => inlineConfiguration?.documents.map((document) => ({
			...document,
			inlineOrigin: inlineConfiguration.origin,
			...inlineConfiguration.caution === undefined ? {} : { caution: inlineConfiguration.caution }
		})) ?? [];
		inlineCaution = ({ inlineConfiguration }) => inlineConfiguration?.caution === undefined ? "" : ` ${inlineConfiguration.caution}`;
		reachedReadOnlyFile = async (paths, readOnlyFiles, platform) => {
			const destination = (path) => canonicalCallerPath(path).catch(() => path);
			const identity = (path) => stat(path, { bigint: true }).catch(() => undefined);
			const protectedFiles = await Promise.all(readOnlyFiles.map(async (path) => ({
				path,
				destination: await destination(path),
				identity: await identity(path)
			})));
			for (const path of paths) {
				const canonical = await destination(path);
				const stat = await identity(path);
				const matched = protectedFiles.find((file) => filesystemPathKey(file.destination, platform) === filesystemPathKey(canonical, platform) || stat !== undefined && stat.ino !== 0n && file.identity?.ino === stat.ino && file.identity.dev === stat.dev);
				if (matched !== undefined) return {
					path,
					readOnlyFile: matched.path
				};
			}
			return undefined;
		};
		reachedReadOnlyFileDetail = ({ path, readOnlyFile }) => `${path} reaches the system configuration file ${readOnlyFile}, which REA does not edit. Select a file that does not reach it.`;
		currentUpperLayers = async (client, resources) => {
			if (client.readUpperLayers === undefined) return ok(client);
			const read = await client.readUpperLayers(resources);
			if (!read.ok) return err({
				kind: "unreadable",
				path: read.error.path,
				detail: read.error.message
			});
			const { inlineConfiguration: _selected, ...rest } = client;
			return ok({
				...rest,
				...read.value === undefined ? {} : { inlineConfiguration: read.value }
			});
		};
		readUserConfigurationSources = async (client, resources, targetDocument, validate) => {
			if (client.configPathError !== undefined) return err({
				kind: "unreadable",
				path: client.configPath,
				detail: client.configPathError
			});
			const paths = client.configPaths ?? [client.configPath];
			if (targetDocument !== undefined && !paths.includes(client.configPath)) return err({
				kind: "unreadable",
				path: client.configPath,
				detail: "The selected configuration is missing from the native load order."
			});
			const documents = [];
			for (const path of paths) {
				const document = path === client.configPath && targetDocument !== undefined ? ok(targetDocument) : await readConfigurationFile(path, client.format, resources);
				if (!document.ok) return document;
				if (document.value === undefined) continue;
				const failure = validate?.(path, document.value);
				if (failure !== undefined) return err(failure);
				documents.push({
					...document.value,
					sourcePath: path
				});
			}
			const upper = await currentUpperLayers(client, resources);
			if (!upper.ok) return upper;
			documents.push(...inlineSources(upper.value));
			return ok(documents);
		};
		admitClientConfigurationCandidate = (client, sources, candidate, platform) => {
			const path = client.configPath;
			const fragment = configurationEnvironmentFailure(client, platform, {
				path,
				document: candidate,
				validation: "fragment"
			});
			if (fragment !== undefined) return err(fragment);
			const effective = mergeClientConfigurationDocuments(sources.map((source) => source.sourcePath === path ? candidate : source), platform);
			const failure = configurationEnvironmentFailure(client, platform, {
				path,
				document: effective,
				validation: "effective"
			});
			return failure === undefined ? ok(effective) : err(failure);
		};
		mergeConfigurationValue = (previous, next) => {
			if (!isRecord(previous) || !isRecord(next)) return next;
			return Object.fromEntries([...new Set([...Object.keys(previous), ...Object.keys(next)])].map((key) => [key, Object.hasOwn(next, key) ? mergeConfigurationValue(previous[key], next[key]) : previous[key]]));
		};
		clientWriteDialect = (dialect, sources) => dialect === "opencode" && sources.some(({ dialect }) => dialect === "opencode_v2") ? "opencode_v2" : dialect;
		clientConfigurationForWrite = (parsed, sources) => {
			if (parsed.dialect === "muse" && !Object.hasOwn(parsed.document, "schema_version")) return ok({
				...parsed,
				requiresRewrite: true,
				document: {
					...parsed.document,
					schema_version: 1
				}
			});
			if (parsed.dialect !== "opencode" || clientWriteDialect(parsed.dialect, sources) !== "opencode_v2") return ok(parsed);
			if (Object.hasOwn(parsed.servers, "servers")) return err(new ConfigurationError("A legacy OpenCode server named servers conflicts with the effective native server table. Repair this ambiguity before rerunning setup."));
			return ok({
				...parsed,
				dialect: "opencode_v2",
				serversPath: ["mcp", "servers"],
				servers: {},
				legacyServers: parsed.servers,
				legacyServersKey: "mcp"
			});
		};
		effectiveClientConfiguration = (sources, target, platform) => {
			const documents = target === undefined ? sources : [...(target.client.configPaths ?? [target.client.configPath]).flatMap((path) => {
				const document = path === target.client.configPath ? target.document : sources.find(({ sourcePath }) => sourcePath === path);
				return document === undefined ? [] : [document];
			}), ...sources.filter(({ inlineOrigin }) => inlineOrigin !== undefined)];
			return mergeClientConfigurationDocuments(documents, platform);
		};
		inlineRegistrationOrigins = (client) => {
			const inline = client.inlineConfiguration;
			const name = PRODUCT_IDENTITY.mcpServerKey;
			return inline !== undefined && inline.documents.some(({ servers, legacyServers }) => Object.hasOwn(servers, name) || Object.hasOwn(legacyServers, name)) ? [inline.origin] : [];
		};
		upperLayerCaution = (sources) => {
			const caution = sources.find(({ inlineOrigin }) => inlineOrigin !== undefined);
			return caution?.inlineOrigin !== undefined && caution.caution !== undefined ? { upperLayerCaution: caution.caution } : {};
		};
		readOnlySourcePath = (source) => source !== undefined && "readOnlyPath" in source && typeof source.readOnlyPath === "string" ? source.readOnlyPath : undefined;
		overridingFileFact = (active) => {
			const path = readOnlySourcePath(active.at(-1)?.source);
			if (path === undefined) return {};
			const launcher = readOnlySourcePath(active.findLast(declaresLauncher)?.source);
			const activation = readOnlySourcePath(active.findLast(declaresActivation)?.source);
			return {
				overridingConfigPath: path,
				...launcher === undefined ? {} : { overridingLauncherPath: launcher },
				...activation === undefined ? {} : { overridingActivationPath: activation }
			};
		};
		ambiguousOpenCodeUpperRow = (document, sources) => {
			if (document?.dialect !== "opencode") return undefined;
			const selected = serverDeclarations(sources).at(-1);
			const path = readOnlySourcePath(selected?.source);
			if (selected === undefined || path === undefined || !declaresLauncher(selected)) return undefined;
			const merged = effectiveClientServer(document, PRODUCT_IDENTITY.mcpServerKey);
			if (clientConfigurationValuesEqual(merged, selected.entry)) return undefined;
			return {
				kind: "unresolved",
				path,
				detail: `OpenCode V1 and V2 select different MCP settings from these legacy rows. Confirm the running OpenCode version and use its native server layout before changing the REA registration. The highest row is in ${path}.`
			};
		};
		declaresActivation = ({ entry }) => isRecord(entry) && [
			"disabled",
			"enabled",
			"enable"
		].some((key) => Object.hasOwn(entry, key));
		inlineRegistrationOverride = (client, sources, desired, platform, target) => {
			const name = PRODUCT_IDENTITY.mcpServerKey;
			const inline = sources.filter(({ inlineOrigin }) => inlineOrigin !== undefined);
			const declaring = inline.findLast((layer) => Object.hasOwn(layer.servers, name) || Object.hasOwn(layer.legacyServers, name));
			if (declaring?.inlineOrigin === undefined) return undefined;
			const files = sources.filter(({ sourcePath }) => sourcePath !== undefined);
			const written = effectiveClientConfiguration(files, {
				client,
				document: {
					...target ?? declaring,
					servers: { [name]: desired },
					legacyServers: {}
				}
			}, platform);
			const effective = mergeClientConfigurationDocuments([...written === undefined ? [] : [written], ...inline], platform);
			const launched = (document) => document === undefined ? undefined : launchedRegistrationEntry(effectiveClientServer(document, name), document.environmentKey, platform);
			return clientConfigurationValuesEqual(launched(written), launched(effective)) ? undefined : declaring.inlineOrigin;
		};
		inlineRegistrationEnvironment = (sources, platform) => {
			const upper = sources.filter(({ inlineOrigin }) => inlineOrigin !== undefined);
			const document = mergeClientConfigurationDocuments(upper, platform);
			if (document === undefined) return {};
			const entry = effectiveClientServer(document, PRODUCT_IDENTITY.mcpServerKey);
			const environment = isRecord(entry) ? entry[document.environmentKey] : undefined;
			return isRecord(environment) ? Object.fromEntries(Object.entries(environment).filter((setting) => typeof setting[1] === "string")) : {};
		};
		launchedRegistrationEntry = (entry, environmentKey, platform) => {
			if (platform !== "win32" || !isRecord(entry)) return entry;
			const environment = entry[environmentKey];
			if (!isRecord(environment)) return entry;
			return {
				...entry,
				[environmentKey]: Object.fromEntries(Object.entries(mergeEnvironmentOverrides({}, environment, platform)).map(([key, value]) => [key.toUpperCase(), value]))
			};
		};
		mergeClientConfigurationDocuments = (documents, platform, replaceRows = false) => {
			const last = documents.at(-1);
			if (last === undefined) return undefined;
			if (documents.length === 1) return last;
			const dialect = clientWriteDialect(last.dialect, documents);
			if (replaceRows || clientServerRowsReplace(dialect)) return replacedServerConfiguration(documents);
			const servers = Object.create(null);
			for (const document of documents) {
				const names = new Set([...Object.keys(document.legacyServers), ...Object.keys(document.servers)]);
				for (const name of names) {
					const previous = servers[name];
					const next = effectiveClientServer(document, name);
					const goose = document.dialect === "goose";
					const merged = goose ? isRecord(previous) && isRecord(next) ? {
						...previous,
						...next
					} : next : mergeConfigurationValue(previous, next);
					const key = document.environmentKey;
					if (!goose && name === PRODUCT_IDENTITY.mcpServerKey && isRecord(merged) && isRecord(merged[key])) {
						const before = isRecord(previous) && isRecord(previous[key]) ? previous[key] : {};
						const after = isRecord(next) && isRecord(next[key]) ? next[key] : {};
						servers[name] = {
							...merged,
							[key]: mergeEnvironmentOverrides(before, after, platform)
						};
					} else servers[name] = merged;
				}
			}
			return {
				...last,
				dialect,
				servers,
				legacyServers: {}
			};
		};
		hasProjectRegistrationContribution = ({ declarations }) => declarations.some(({ source }) => source.scope === "project");
		resolveClientProjectConfiguration = async (client, cwd, context) => {
			if (cwd === undefined) return undefined;
			const projectDirectory = client.format === "mastracode" && isQualifiedCallerPath(cwd, context.platform) ? await gitWorktreeRootOrCwd(context, cwd) : cwd;
			return { projectDirectory };
		};
		supportsProjectConfigurationWalk = (client) => client.format === "opencode" || client.format === "pi" || client.format === "mastracode" || client.name === "antigravity" || client.format === "amp" || client.name === "devin" || client.name === "copilot_cli" || client.name === "codex" || client.name === "kiro";
		readEffectiveClientRegistrationConfiguration = async (client, resources, platform, project) => {
			if (project === undefined || !supportsProjectConfigurationWalk(client)) return readEffectiveUserConfiguration(client, resources, platform);
			if (client.configPathError !== undefined) return readEffectiveUserConfiguration(client, resources, platform);
			if (!isQualifiedCallerPath(project.projectDirectory, platform)) return err({
				kind: "unreadable",
				path: project.projectDirectory,
				scope: "project",
				detail: "Project configuration inspection requires an absolute directory."
			});
			const paths = await presentProjectSources(client, project.projectDirectory, platform, project.writeTarget);
			if (!paths.ok) return paths;
			const target = project.writeTarget;
			if (target !== undefined || project.mode === "ownership") {
				const reached = await reachedReadOnlyFile([...target === undefined ? [] : [target.path, target.transactionPath], ...paths.value.flatMap(({ path, userPath }) => userPath === undefined ? [path] : [])], client.readOnlyFiles ?? [], platform);
				if (reached !== undefined) return err({
					kind: "unreadable",
					path: reached.path,
					scope: "project",
					detail: reachedReadOnlyFileDetail(reached)
				});
			}
			if (target !== undefined) {
				const selected = paths.value.find(({ path }) => path === target.path);
				if (selected?.userPath !== undefined) return err({
					kind: "unreadable",
					path: target.path,
					scope: "project",
					detail: `Project configuration ${target.path} aliases the user configuration at ${selected.userPath}. Select a project-only file.`
				});
				if (selected?.aliasesWriteTarget !== true) return err({
					kind: "unreadable",
					path: target.path,
					scope: "project",
					detail: "The selected file could not be verified in the native project configuration load order."
				});
			}
			const candidates = new Map();
			const userOverrides = new Set(client.openCodeUserOverridePaths);
			const layers = paths.value.filter(({ userPath }) => userPath === undefined || client.name === "devin" || client.name === "kiro" || client.format === "mastracode" || userOverrides.has(userPath));
			const userAliasPaths = new Map(project.mode === "ownership" ? paths.value.flatMap(({ path, userPath }) => userPath === undefined ? [] : [[path, userPath]]) : []);
			const admitted = new Set(layers.flatMap(({ path, userPath }) => userPath === undefined ? [path] : []));
			for (const candidate of project.candidates ?? []) {
				const { path } = candidate;
				if (candidates.has(path)) return err({
					kind: "unreadable",
					path,
					scope: "project",
					detail: "A proposed project file appears more than once."
				});
				if (!admitted.has(path)) return err({
					kind: "unreadable",
					path,
					scope: "project",
					detail: "The selected file is missing from the native project configuration load order."
				});
				candidates.set(path, candidate);
			}
			const publication = target === undefined ? undefined : candidates.get(target.path);
			if (publication !== undefined) for (const { path, userPath, aliasesWriteTarget } of layers) {
				if (aliasesWriteTarget && userPath === undefined) candidates.set(path, publication);
			}
			if (layers.length === 0 && userAliasPaths.size === 0) return readEffectiveUserConfiguration(client, resources, platform);
			if (client.format === "pi" && layers.length > 0) {
				const trust = await isPiProjectTrusted(client.piSettings, project.projectDirectory, platform, resources);
				if (!trust.ok) return err({
					...trust.error,
					scope: "project"
				});
				if (!trust.value) {
					const replacementPath = candidates.keys().next().value;
					if (replacementPath !== undefined) return err({
						kind: "unreadable",
						path: replacementPath,
						scope: "project",
						detail: "Pi does not load MCP configuration from this untrusted project."
					});
					const user = await readEffectiveUserConfiguration(client, resources, platform);
					return user.ok ? ok(projectViewOfUserRegistration(user.value, "untrusted")) : user;
				}
			}
			const user = await readUserConfigurationSources(client, resources);
			if (!user.ok) return user;
			const selectedLayers = await codexTrustedProjectLayers(client, user.value, layers, platform);
			if (!selectedLayers.ok) return selectedLayers;
			if (client.name === "codex") {
				for (const path of candidates.keys()) if (!selectedLayers.value.some((layer) => layer.path === path)) {
					const directory = codexProjectDirectory(path, platform);
					return err({
						kind: "unreadable",
						path,
						scope: "project",
						detail: directory === undefined ? `Codex project configuration ${path} is not a .codex/config.toml file.` : `Codex has not trusted ${directory}. Set trust_level = "trusted" for that directory in ${client.configPath} before changing its project registration.`
					});
				}
			}
			const userByPath = new Map(user.value.map((source) => [source.sourcePath, source]));
			const userAliases = [...userAliasPaths].flatMap(([path, userPath]) => {
				const source = userByPath.get(userPath);
				return source === undefined ? [] : [{
					path,
					source
				}];
			});
			const sources = user.value.filter(({ inlineOrigin }) => inlineOrigin === undefined);
			const upper = user.value.filter(({ inlineOrigin }) => inlineOrigin !== undefined);
			const projectSources = new Map();
			for (const { path, userPath } of selectedLayers.value) {
				if (userPath !== undefined) {
					const source = userByPath.get(userPath);
					if (source?.sourcePath !== undefined) sources.push(client.name === "devin" ? {
						...source,
						sourcePath: path,
						scope: "project"
					} : source);
					continue;
				}
				let source = projectSources.get(path);
				if (!projectSources.has(path)) {
					const original = candidates.get(path)?.original;
					const configuration = original === undefined ? await readConfigurationFile(path, projectDocumentFormat(client), resources) : ok(original);
					if (!configuration.ok) return err({
						...configuration.error,
						scope: "project"
					});
					if (configuration.value !== undefined) source = {
						...configuration.value,
						sourcePath: path,
						scope: "project"
					};
				}
				projectSources.delete(path);
				projectSources.set(path, source);
				if (source === undefined) continue;
				sources.push(source);
			}
			sources.push(...upper);
			if (client.name === "kiro" && project.mode !== "ownership") {
				const agent = selectKiroAgentConfigurationPath(sources, client, platform);
				if (!agent.ok) return agent;
			}
			const original = projectRegistration(sources, client, platform);
			if (!original.ok) return original;
			const proposed = candidates.size === 0 ? original : projectRegistration(sources.map((source) => {
				if (source.scope !== "project" || source.sourcePath === undefined) return source;
				const candidate = candidates.get(source.sourcePath)?.replacement;
				return candidate === undefined ? source : {
					...source,
					...candidate
				};
			}), client, platform);
			if (!proposed.ok) return proposed;
			const { active, document } = proposed.value;
			const last = active.at(-1);
			const baseline = original.value.document;
			const preservesOriginalRegistration = candidates.size > 0 && baseline !== undefined && document !== undefined && last !== undefined && baseline.dialect === document.dialect && original.value.active.at(-1)?.source.sourcePath === last.source.sourcePath && clientConfigurationValuesEqual(effectiveClientServer(baseline, PRODUCT_IDENTITY.mcpServerKey), effectiveClientServer(document, PRODUCT_IDENTITY.mcpServerKey));
			const environment = clientRegistrationEnvironment(document, client, platform);
			let environmentError;
			if (!environment.ok) {
				const source = contributingEnvironmentSource(active, environment.error, platform) ?? last?.source;
				environmentError = {
					...invalidEnvironment(source?.sourcePath ?? client.configPath, environment.error, undefined, platform),
					...source?.scope === "project" ? { scope: "project" } : {}
				};
				if (project.mode !== "ownership") return err(environmentError);
			}
			const projectFacts = {
				...overridingFileFact(active),
				...upperLayerCaution(upper),
				declarations: active,
				projectInspection: "evaluated",
				...project.mode === "ownership" ? { projectSources: [...projectSources.values()].filter((source) => source !== undefined) } : {},
				...preservesOriginalRegistration ? { preservesOriginalRegistration: true } : {},
				...environmentError === undefined ? {} : { environmentError },
				...userAliases.length === 0 ? {} : { projectUserAliases: userAliases }
			};
			if (last === undefined) return ok(projectViewOfUserRegistration({
				document,
				configPath: client.configPath,
				...projectFacts
			}, "evaluated"));
			const launcher = active.findLast(declaresLauncher) ?? last;
			const activation = active.findLast(declaresActivation) ?? last;
			return ok({
				document,
				configPath: last.source.sourcePath ?? client.configPath,
				scope: last.source.scope ?? "user",
				launcherScope: launcher.source.scope ?? "user",
				launcherConfigPath: launcher.source.sourcePath ?? client.configPath,
				activationScope: activation.source.scope ?? "user",
				activationConfigPath: activation.source.sourcePath ?? client.configPath,
				...projectFacts
			});
		};
		projectRegistration = (sources, client, platform) => {
			const declarations = serverDeclarations(sources);
			const winning = declarations.at(-1);
			if (client.format === "pi" && winning?.source.scope === "project" && isPiPartialServerOverride(winning.entry)) {
				const active = activeDeclarations(declarations, false);
				const override = piProjectOverride(active, winning);
				return override.ok ? ok({
					document: withPiOverride(sources, active),
					active
				}) : override;
			}
			const document = client.format === "opencode" ? mergeClientConfigurationDocuments(sources, platform) : replacedServerConfiguration(sources);
			const upperAmbiguity = ambiguousOpenCodeUpperRow(document, sources);
			if (upperAmbiguity !== undefined) return err(upperAmbiguity);
			return ok({
				active: activeDeclarations(declarations, client.format !== "opencode" || clientServerRowsReplace(document?.dialect)),
				document
			});
		};
		projectViewOfUserRegistration = (user, projectInspection) => {
			const source = user.declarations.at(-1)?.source.sourcePath;
			const launcher = user.declarations.findLast(declaresLauncher)?.source.sourcePath;
			return {
				...user,
				scope: "user",
				configPath: source ?? user.configPath,
				projectInspection,
				...launcher === undefined ? {} : {
					launcherScope: "user",
					launcherConfigPath: launcher
				}
			};
		};
		selectKiroAgentConfigurationPath = (sources, client, platform) => {
			const distinctAgents = [...new Set(sources.flatMap((source) => {
				if (source.sourcePath === undefined || !isKiroAgentConfigurationPath(source.sourcePath, platform)) return [];
				return effectiveClientServer(source, PRODUCT_IDENTITY.mcpServerKey) === undefined ? [] : [source.sourcePath];
			}))];
			if (distinctAgents.length <= 1) return ok(distinctAgents[0]);
			return err({
				kind: "malformed",
				path: distinctAgents[0] ?? client.configPath,
				scope: "user",
				detail: `Kiro defines ${PRODUCT_IDENTITY.mcpServerKey} in more than one agent file (${distinctAgents.join(", ")}). Kiro loads the selected agent, so the registration stays unchanged until one agent file defines it.`
			});
		};
		readEffectiveUserConfiguration = async (client, resources, platform) => {
			const nativeSources = await readClientConfigurationFiles(client, resources, platform);
			if (!nativeSources.ok) return nativeSources;
			if (client.name === "kiro") {
				const agent = selectKiroAgentConfigurationPath(nativeSources.value, client, platform);
				if (!agent.ok) return agent;
			}
			const nativeDocument = mergeClientConfigurationDocuments(nativeSources.value, platform, client.name === "kiro");
			const declarations = activeDeclarations(serverDeclarations(nativeSources.value), client.name === "kiro" || clientServerRowsReplace(nativeDocument?.dialect));
			const native = {
				...overridingFileFact(declarations),
				...upperLayerCaution(nativeSources.value),
				document: nativeDocument,
				configPath: client.configPath,
				declarations
			};
			const fallbackPath = client.format === "zcode" ? client.zcodeFallbackPath : undefined;
			if (fallbackPath === undefined || nativeDocument !== undefined && Object.keys(nativeDocument.servers).length > 0) return ok(native);
			const fallbackClient = {
				...client,
				configPath: fallbackPath,
				configPaths: [fallbackPath],
				format: "zcode_fallback"
			};
			const fallbackSources = await readClientConfigurationFiles(fallbackClient, resources, platform);
			if (!fallbackSources.ok) return fallbackSources;
			const document = mergeClientConfigurationDocuments(fallbackSources.value, platform);
			return ok(document === undefined ? native : {
				document,
				configPath: fallbackPath,
				declarations: activeDeclarations(serverDeclarations(fallbackSources.value), false)
			});
		};
		filesystemPathKey = (path, platform) => platform === "win32" ? win32.normalize(path).toLowerCase() : posix.normalize(path);
		projectDocumentFormat = (client) => client.name === "copilot_cli" ? "copilot_cli_project" : client.format;
		codexProjectDirectory = (configPath, platform) => {
			const paths = platform === "win32" ? win32 : posix;
			if (paths.basename(configPath) !== "config.toml") return undefined;
			const folder = paths.dirname(configPath);
			if (paths.basename(folder) !== ".codex") return undefined;
			return paths.dirname(folder);
		};
		codexTrustedDirectoryKeys = async (sources, configPath, candidateKeys, platform) => {
			const projects = sources.find((source) => source.sourcePath === configPath)?.document.projects;
			if (projects === undefined) return ok(new Set());
			if (!isRecord(projects)) return err({
				kind: "malformed",
				path: configPath,
				scope: "user",
				detail: `Codex project trust in ${configPath} must be a [projects] table.`
			});
			const trusted = new Set();
			for (const [directory, entry] of Object.entries(projects)) {
				if (!isRecord(entry)) return err({
					kind: "malformed",
					path: configPath,
					scope: "user",
					detail: `Codex project trust for ${directory} in ${configPath} must be a table.`
				});
				if (entry.trust_level !== "trusted") continue;
				if (!isQualifiedCallerPath(directory, platform)) continue;
				const lexicalKey = filesystemPathKey(directory, platform);
				trusted.add(lexicalKey);
				if (candidateKeys.size === 0 || candidateKeys.has(lexicalKey)) continue;
				try {
					trusted.add(filesystemPathKey(await realpath(directory), platform));
				} catch {}
			}
			return ok(trusted);
		};
		codexTrustedProjectLayers = async (client, sources, layers, platform) => {
			if (client.name !== "codex") return ok(layers);
			const layerEntries = [];
			const candidateKeys = new Set();
			for (const layer of layers) {
				if (layer.userPath !== undefined) {
					layerEntries.push({ layer });
					continue;
				}
				const directory = codexProjectDirectory(layer.path, platform);
				if (directory === undefined) continue;
				const keys = [filesystemPathKey(directory, platform)];
				try {
					keys.push(filesystemPathKey(await realpath(directory), platform));
				} catch (cause) {
					if (!isEnoentError(cause)) return err({
						kind: "unreadable",
						path: directory,
						scope: "project",
						detail: `Codex project directory ${directory} could not be inspected: ${errorMessage(cause)}.`
					});
				}
				for (const key of keys) candidateKeys.add(key);
				layerEntries.push({
					layer,
					keys
				});
			}
			const trusted = await codexTrustedDirectoryKeys(sources, client.configPath, candidateKeys, platform);
			if (!trusted.ok) return trusted;
			const selected = [];
			for (const { layer, keys } of layerEntries) {
				if (keys === undefined || keys.some((key) => trusted.value.has(key))) selected.push(layer);
			}
			return ok(selected);
		};
		presentProjectSources = async (client, projectDirectory, platform, writeTarget) => {
			const physicalPath = writeTarget === undefined ? realpath : canonicalCallerPath;
			const keyOf = async (path) => filesystemPathKey(await physicalPath(path).catch(() => path), platform);
			const targetKey = writeTarget === undefined ? undefined : filesystemPathKey(writeTarget.transactionPath, platform);
			const userPaths = client.configPaths ?? [client.configPath];
			const user = new Map();
			const userKeys = await Promise.all(userPaths.map(async (path) => {
				try {
					return {
						path,
						key: filesystemPathKey(await physicalPath(path), platform)
					};
				} catch (cause) {
					if (writeTarget?.allowMissing === true && !(cause instanceof Error && "code" in cause && cause.code === "ENOTDIR")) return {
						path,
						cause
					};
					return {
						path,
						key: filesystemPathKey(path, platform)
					};
				}
			}));
			for (const { path, key, cause } of userKeys) {
				if (key === undefined) return err({
					kind: "unreadable",
					path,
					scope: "user",
					detail: `User configuration path ${path} could not be verified before creating project settings: ${errorMessage(cause)}.`
				});
				user.set(key, path);
			}
			const nativePaths = clientProjectConfigurationPaths(client, projectDirectory, platform);
			if (!nativePaths.ok) return nativePaths;
			const project = new Map();
			for (const candidate of new Set(nativePaths.value)) {
				try {
					await lstat(candidate);
				} catch (cause) {
					if (!isMissingPathError(cause)) return err({
						kind: "unreadable",
						path: candidate,
						scope: "project",
						detail: `Project configuration ${candidate} could not be inspected: ${errorMessage(cause)}`
					});
					if (writeTarget?.allowMissing !== true || candidate !== writeTarget.path) continue;
				}
				const key = await keyOf(candidate);
				const userPath = user.get(key);
				project.set(candidate, {
					path: candidate,
					...userPath === undefined ? {} : { userPath },
					...key === targetKey ? { aliasesWriteTarget: true } : {}
				});
			}
			return ok(nativePaths.value.flatMap((path) => {
				const source = project.get(path);
				return source === undefined ? [] : [source];
			}));
		};
		readPiTrustDocument = async (path, resources) => {
			const text = await readConfigurationText(path, resources);
			if (!text.ok) return text;
			if (text.value === undefined) return ok(undefined);
			try {
				const parsed = JSON.parse(text.value.replace(/^\uFEFF/u, ""));
				if (isRecord(parsed)) return ok(parsed);
				throw new TypeError("expected a JSON object");
			} catch (cause) {
				return err({
					kind: "malformed",
					path,
					scope: "project",
					detail: `Pi trust configuration in ${path} is malformed: ${errorMessage(cause)}`
				});
			}
		};
		isPiProjectTrusted = async (settings, projectDirectory, platform, resources) => {
			if (settings === undefined) return ok(false);
			const trust = await readPiTrustDocument(settings.trustPath, resources);
			if (!trust.ok) return trust;
			const paths = platform === "win32" ? win32 : posix;
			let current = await realpath(projectDirectory).catch(() => projectDirectory);
			if (trust.value !== undefined) {
				const records = Object.entries(trust.value);
				for (;;) {
					const identity = filesystemPathKey(current, platform);
					const entry = records.find(([path, decision]) => typeof decision === "boolean" && isQualifiedCallerPath(path, platform) && filesystemPathKey(path, platform) === identity);
					if (entry !== undefined) return ok(entry[1] === true);
					const parent = paths.dirname(current);
					if (parent === current) break;
					current = parent;
				}
			}
			const configuration = await readPiTrustDocument(settings.settingsPath, resources);
			return configuration.ok ? ok(configuration.value?.defaultProjectTrust === "always") : configuration;
		};
		declaresLauncher = ({ entry }) => isRecord(entry) && (Object.hasOwn(entry, "command") || Object.hasOwn(entry, "url"));
		serverDeclarations = (sources) => sources.flatMap((source) => {
			const entry = effectiveClientServer(source, PRODUCT_IDENTITY.mcpServerKey);
			return entry === undefined ? [] : [{
				source,
				entry
			}];
		});
		activeDeclarations = (declarations, wholeRows) => wholeRows ? declarations.slice(-1) : declarations.slice(Math.max(0, declarations.findLastIndex(({ entry }) => !isRecord(entry))));
		contributingRegistrationSource = ({ declarations }, error) => {
			const last = declarations.at(-1);
			if (last === undefined || !isRecord(last.entry)) return last?.source;
			const fields = new Set(error.settings.map(({ setting }) => setting.split(".")[0]));
			return (declarations.findLast(({ entry }) => isRecord(entry) && Object.keys(entry).some((key) => fields.has(key))) ?? declarations.findLast(declaresLauncher) ?? last).source;
		};
		contributingEnvironmentSource = (declarations, error, platform) => {
			const normalize = (name) => platform === "win32" ? name.toUpperCase() : name;
			const keys = error instanceof ClientRegistrationEnvironmentShapeError ? error.invalidKeys : error.settings.map(({ setting }) => setting);
			const rejected = new Set(keys.map(normalize));
			const invalidMap = error instanceof ClientRegistrationEnvironmentShapeError && keys.length === 0;
			return declarations.findLast(({ source, entry }) => {
				if (!isRecord(entry) || !Object.hasOwn(entry, source.environmentKey)) return false;
				if (invalidMap) return true;
				const environment = entry[source.environmentKey];
				return isRecord(environment) && Object.keys(environment).some((key) => rejected.has(normalize(key)));
			})?.source;
		};
		replacedServerConfiguration = (sources) => {
			const last = sources.at(-1);
			if (last === undefined) return undefined;
			const servers = Object.fromEntries(sources.flatMap((source) => [...new Set([...Object.keys(source.legacyServers), ...Object.keys(source.servers)])].map((name) => [name, effectiveClientServer(source, name)])));
			return {
				...last,
				dialect: clientWriteDialect(last.dialect, sources),
				servers,
				legacyServers: {}
			};
		};
		isPiPartialServerOverride = (entry) => isRecord(entry) && ![
			"command",
			"url",
			"type"
		].some((key) => Object.hasOwn(entry, key));
		piProjectOverride = (active, project) => {
			if (!isRecord(project.entry) || project.source.sourcePath === undefined) return ok(undefined);
			const allowed = [
				"enabled",
				"exposure",
				"toolExposure"
			];
			const invalid = Object.keys(project.entry).filter((key) => !allowed.includes(key));
			let reason;
			if (invalid.length > 0) reason = `a flags-only override may only set ${allowed.join(", ")}; found ${invalid.join(", ")}`;
			else if (!isRecord(active.at(-2)?.entry)) reason = "a flags-only override requires an existing user-level server";
			if (reason === undefined) return ok(undefined);
			return err({
				kind: "malformed",
				path: project.source.sourcePath,
				scope: "project",
				detail: `Invalid Pi project REA server in ${project.source.sourcePath}: ${reason}.`
			});
		};
		withPiOverride = (sources, declarations) => {
			const document = replacedServerConfiguration(sources);
			if (document === undefined) return document;
			const base = declarations.at(-2)?.entry;
			const project = declarations.at(-1)?.entry;
			if (!isRecord(base) || !isRecord(project)) return document;
			return {
				...document,
				servers: {
					...document.servers,
					[PRODUCT_IDENTITY.mcpServerKey]: {
						...base,
						...project
					}
				}
			};
		};
	})))();
}

// dist/application/OpenCodeManagedPreferences.js
var currentUser, decode, readOpenCodeManagedPreferences;
function init_OpenCodeManagedPreferences() {
	return (init_OpenCodeManagedPreferences = __esmMin((() => {
		init_OwnedRegularFile();
		init_errorMessage();
		init_ClientConfigPath();
		init_result();
		init_RegularFileRead();
		init_ClientConfigurationDocument();
		init_SupportedClientLocations();
		currentUser = () => {
			try {
				return userInfo().username;
			} catch {
				return undefined;
			}
		};
		decode = (bytes) => JSON.stringify(bytes.subarray(0, 6).toString("latin1") === "bplist" ? parseBinary(bytes) : parse$2(bytes.toString("utf8")));
		readOpenCodeManagedPreferences = async (context) => {
			for (const path of openCodeManagedPreferencePaths(context, currentUser())) {
				let text;
				try {
					const { resources } = context;
					text = decode(await readRegularFile(path, resources === undefined ? {} : { resources }));
				} catch (cause) {
					if (isEnoentError(cause)) continue;
					if (cause instanceof RegularFileCleanupFailure && context.resources === undefined) throw cause;
					return err({
						path,
						message: `Managed preferences ${path} could not be read: ${errorMessage(cause)}`
					});
				}
				const parsed = parseClientConfiguration(text, "opencode");
				return parsed.ok ? ok({
					path,
					document: parsed.value
				}) : err({
					path,
					message: `Managed preferences ${path} are malformed: ${parsed.error.detail}`
				});
			}
			return ok(undefined);
		};
	})))();
}

// dist/application/OpenCodeSystemLocation.js
var readUpperLayers, openCodeLayeredLocation;
function init_OpenCodeSystemLocation() {
	return (init_OpenCodeSystemLocation = __esmMin((() => {
		init_identity();
		init_result();
		init_ClientConfigurationFiles();
		init_OpenCodeManagedPreferences();
		init_SupportedClientLocations();
		readUpperLayers = async (context) => {
			const documents = [];
			let declaring;
			let last;
			const add = (path, document) => {
				documents.push({
					...document,
					readOnlyPath: path
				});
				last = path;
				const name = PRODUCT_IDENTITY.mcpServerKey;
				if (Object.hasOwn(document.servers, name) || Object.hasOwn(document.legacyServers, name)) declaring = path;
			};
			for (const path of openCodeSystemConfigPaths(context)) {
				const read = await readConfigurationFile(path, "opencode", context.resources);
				if (!read.ok) {
					throwCleanupFailure(read.error, context.resources);
					return err({
						path,
						message: read.error.detail
					});
				}
				if (read.value !== undefined) add(path, read.value);
			}
			const system = documents.map(({ readOnlyPath }) => readOnlyPath);
			const caution = context.platform === "win32" && system.length > 0 ? `On Windows any local account can create files under %ProgramData% by default, so confirm an administrator owns ${system.join(" and ")} before trusting these settings.` : undefined;
			const managed = await readOpenCodeManagedPreferences(context);
			if (!managed.ok) return managed;
			if (managed.value !== undefined) add(managed.value.path, managed.value.document);
			const origin = declaring ?? last;
			return ok(origin === undefined ? undefined : {
				origin,
				path: origin,
				documents,
				...caution === undefined ? {} : { caution }
			});
		};
		openCodeLayeredLocation = async (context) => {
			const configPath = existingOpenCodeConfigPath(context);
			const configPaths = openCodeConfigurationPaths(context);
			const system = openCodeSystemConfigPaths(context);
			const readOnlyFiles = [...system, ...openCodeManagedPreferencePaths(context, currentUser())];
			const reached = await reachedReadOnlyFile([configPath, ...configPaths], readOnlyFiles, context.platform);
			if (reached !== undefined) return err({
				path: reached.path,
				message: reachedReadOnlyFileDetail(reached)
			});
			const upper = await readUpperLayers(context);
			if (!upper.ok) return upper;
			return ok({
				configPath,
				configPaths,
				readUpperLayers: (resources) => {
					const { resources: _selection, ...rest } = context;
					return readUpperLayers(resources === undefined ? rest : {
						...rest,
						resources
					});
				},
				readOnlyFiles,
				...upper.value === undefined ? {} : { inlineConfiguration: upper.value }
			});
		};
	})))();
}

// dist/application/HermesClientHome.js
var HermesClientPathError, defaultDirectory, expandedDirectory, physicalPath, PROFILE_MARKERS, RESERVED_PROFILES, liveProfile, resolveHermesClientHome;
function init_HermesClientHome() {
	return (init_HermesClientHome = __esmMin((() => {
		init_callerPath();
		init_strictUtf8();
		HermesClientPathError = class extends Error {
			path;
			constructor(path, message, options) {
				super(message, options);
				this.path = path;
				this.name = "HermesClientPathError";
			}
		};
		defaultDirectory = (home, platform, env) => {
			const suffix = env.HERMES_DATA_DIR_SUFFIX ?? "";
			return platform === "win32" ? join(env.LOCALAPPDATA?.trim() || join(home, "AppData", "Local"), `hermes${suffix}`) : appendCallerPath(home, `.hermes${suffix}`, platform);
		};
		expandedDirectory = (home, platform, env) => {
			const override = env.HERMES_HOME?.trim();
			if (!override) return undefined;
			const variables = override.replace(/\$(\w+|\{[^}]*\})/gu, (match, variable) => {
				const key = variable.startsWith("{") ? variable.slice(1, -1) : variable;
				return env[key] ?? match;
			});
			const expanded = platform === "win32" ? variables.replace(/%([^%]+)%/gu, (match, variable) => env[variable] ?? match) : variables;
			if (expanded === "~") return home;
			if (expanded.startsWith("~/") || platform === "win32" && expanded.startsWith("~\\")) return absoluteCallerPath(appendCallerPath(home, expanded.slice(2), platform), { platform });
			if (expanded.startsWith("~")) {
				if (platform !== "win32") {
					const separator = expanded.indexOf("/");
					const username = expanded.slice(1, separator < 0 ? undefined : separator);
					let account;
					try {
						account = userInfo();
					} catch {
						throw new HermesClientPathError(override, "Cannot resolve the OS account for this named Hermes home. Set an absolute HERMES_HOME before configuring Hermes.");
					}
					if (account.username === username && isAbsolute(account.homedir)) return separator < 0 ? account.homedir : absoluteCallerPath(appendCallerPath(account.homedir, expanded.slice(separator + 1)));
				}
				throw new HermesClientPathError(override, "Cannot resolve this named Hermes home. Set an absolute HERMES_HOME before configuring Hermes.");
			}
			return absoluteCallerPath(expanded);
		};
		physicalPath = (path) => {
			let ancestor = absoluteCallerPath(path);
			const missing = [];
			try {
				while (true) {
					try {
						return join(realpathSync(ancestor), ...missing);
					} catch (cause) {
						if (!(cause instanceof Error) || !("code" in cause) || cause.code !== "ENOENT" || dirname(ancestor) === ancestor || basename(ancestor) === "..") throw cause;
						if (lstatSync(ancestor, { throwIfNoEntry: false })?.isSymbolicLink()) throw cause;
						missing.unshift(basename(ancestor));
						ancestor = dirname(ancestor);
					}
				}
			} catch {
				throw new HermesClientPathError(path, "Cannot resolve the Hermes home root. Restore access to this path before configuring Hermes.");
			}
		};
		PROFILE_MARKERS = [
			"config.yaml",
			".env",
			"SOUL.md",
			"profile.yaml",
			"auth.json",
			"state.db"
		];
		RESERVED_PROFILES = new Set([
			"hermes",
			"test",
			"tmp",
			"root",
			"sudo"
		]);
		liveProfile = (path) => {
			try {
				if (!statSync(path).isDirectory()) return false;
			} catch {
				return false;
			}
			const tombstone = appendCallerPath(dirname(path), `.deleted/${basename(path)}`);
			try {
				if (statSync(tombstone, { throwIfNoEntry: false }) !== undefined) return false;
			} catch (cause) {
				throw new HermesClientPathError(tombstone, `Cannot check whether the saved Hermes profile was deleted. Restore access to ${tombstone} before configuring Hermes.`, { cause });
			}
			return PROFILE_MARKERS.some((marker) => {
				try {
					const status = lstatSync(appendCallerPath(path, marker));
					return status.isFile() || status.isSymbolicLink();
				} catch {
					return false;
				}
			});
		};
		resolveHermesClientHome = (home, platform, env) => {
			const native = defaultDirectory(home, platform, env);
			const root = expandedDirectory(home, platform, env) ?? native;
			if (basename(dirname(root)) === "profiles") return root;
			physicalPath(root);
			let name;
			try {
				name = decodeStrictUtf8(readFileSync(appendCallerPath(root, "active_profile")), "strip-signature").trim();
			} catch {
				return root;
			}
			if (name === "" || name === "default") return root;
			const canonical = name.toLowerCase();
			if (canonical === "default") return root;
			if (!/^[a-z0-9][a-z0-9_-]{0,63}$/u.test(canonical) || RESERVED_PROFILES.has(canonical)) throw new HermesClientPathError(appendCallerPath(root, "active_profile"), `Invalid saved Hermes profile ${JSON.stringify(name)}. Run 'hermes profile use default' or repair active_profile.`);
			const selected = appendCallerPath(root, `profiles/${canonical}`);
			if (!liveProfile(selected)) throw new HermesClientPathError(selected, `Saved Hermes profile ${JSON.stringify(name)} is missing, deleted, or has no profile identity. Run 'hermes profile use default' or restore that profile before configuring it.`);
			return selected;
		};
	})))();
}

// dist/application/ClaudeDesktopConfigLocation.js
var CONFIG_FILE, PROCESS_VIEW_PROBES, ROAMING_DIRECTORY_LIMIT, ROAMING_DEPTH_LIMIT, ROAMING_ENTRY_LIMIT, PROBES_PER_DIRECTORY, CLAUDE_DESKTOP_PACKAGES, claudeDesktopPackage, dataDirectory, CLAUDE_PACKAGE_FAMILY, readNames, systemFileSystem, resolveWindowsClaudeDesktopLocation, processView, resolveAppData, claudeFolderProbes, roamingProbes, isPrivateFile, entryKind, present;
function init_ClaudeDesktopConfigLocation() {
	return (init_ClaudeDesktopConfigLocation = __esmMin((() => {
		init_result();
		init_isMissingPathError();
		init_MsixPackageStorage();
		init_errorMessage();
		CONFIG_FILE = "claude_desktop_config.json";
		PROCESS_VIEW_PROBES = 8;
		ROAMING_DIRECTORY_LIMIT = 64;
		ROAMING_DEPTH_LIMIT = 4;
		ROAMING_ENTRY_LIMIT = 1024;
		PROBES_PER_DIRECTORY = 2;
		CLAUDE_DESKTOP_PACKAGES = [{
			/**
			* The direct download: package name `Claude` and the publisher ID Windows
			* derives from `CN="Anthropic, PBC", O="Anthropic, PBC", L=San Francisco,
			* S=California, C=US, …`.
			*/
			family: "Claude_pzs8sxrjxfjjc",
			readsPackageStorage: true
		}, {
			/**
			* The Microsoft Store package: package name `AnthropicPBC.Claude` and the
			* Store publisher `CN=0ED83B57-1FA9-465C-98F8-41F190D0DF7F` (version
			* 18.19841.1.0, checked on 2026-12-09). Before moving its data it has
			* been reported reading the third-party deployment's `Claude-3p`
			* configuration instead (#4432).
			*/
			family: "AnthropicPBC.Claude_fnn82j28hfe8t",
			readsPackageStorage: false
		}];
		claudeDesktopPackage = (family) => CLAUDE_DESKTOP_PACKAGES.find((known) => known.family.toLowerCase() === family.toLowerCase());
		dataDirectory = (local, known) => join(local, "Claude-Data", known.family.toLowerCase());
		CLAUDE_PACKAGE_FAMILY = /^(?:AnthropicPBC\.)?Claude_[0-9a-hjkmnp-tv-z]{13}$/iu;
		readNames = (path, limit) => {
			const directory = opendirSync(path);
			const names = [];
			try {
				while (names.length < limit) {
					const entry = directory.readSync();
					if (entry === null) break;
					names.push(entry.name);
				}
			} finally {
				directory.closeSync();
			}
			return names;
		};
		systemFileSystem = {
			readdir: (path, limit) => limit === undefined ? readdirSync(path) : readNames(path, limit),
			lstat: (path) => lstatSync(path),
			realpath: (path) => realpathSync.native(path)
		};
		resolveWindowsClaudeDesktopLocation = (home, env, fileSystem = systemFileSystem) => {
			const roots = windowsAppDataRoots(home, env);
			const appDataDirectory = join(roots.roaming, "Claude");
			const appDataConfigPath = join(appDataDirectory, CONFIG_FILE);
			const packagesDirectory = join(roots.local, "Packages");
			let families;
			try {
				families = fileSystem.readdir(packagesDirectory).filter((name) => CLAUDE_PACKAGE_FAMILY.test(name));
			} catch (cause) {
				if (!isMissingPathError(cause)) return err({
					path: packagesDirectory,
					message: `MSIX package storage ${packagesDirectory} could not be inspected, so REA cannot establish whether Claude Desktop reads ${appDataConfigPath} or a package-private copy: ${errorMessage(cause)}. Repair access to that directory, then rerun.`
				});
				families = [];
			}
			const installed = [];
			const foreign = [];
			for (const family of families) {
				const known = claudeDesktopPackage(family);
				if (known === undefined) foreign.push(family);
				else installed.push({
					family,
					known
				});
			}
			if (foreign.length > 0) return err({
				path: join(packagesDirectory, foreign[0] ?? ""),
				message: `MSIX package storage ${foreign.map((name) => join(packagesDirectory, name)).join(", ")} has an unrecognized Claude Desktop package identity or deployment (the supported identities are ${CLAUDE_DESKTOP_PACKAGES.map(({ family }) => family).join(" and ")}). REA cannot establish which ${CONFIG_FILE} that package reads and does not fall back to ${appDataConfigPath}. Quit Claude Desktop fully and register REA in the configuration the installed app reads.`
			});
			if (installed.length > 1) return err({
				path: join(packagesDirectory, installed[0]?.family ?? ""),
				message: `MSIX package storage ${installed.map(({ family }) => join(packagesDirectory, family)).join(" and ")} holds more than one Claude Desktop package. REA cannot establish which one is in use, so it does not choose a ${CONFIG_FILE} and does not fall back to ${appDataConfigPath}. Uninstall the Claude Desktop you do not use and rerun, or quit Claude Desktop fully and register REA by hand in the configuration it reads.`
			});
			const [selected] = installed;
			if (selected === undefined) {
				for (const known of CLAUDE_DESKTOP_PACKAGES) {
					const data = dataDirectory(roots.local, known);
					const left = present(fileSystem, data);
					if (!left.ok) return left;
					if (left.value) return err({
						path: join(data, CONFIG_FILE),
						message: `Claude Desktop data remains at ${data}, but its MSIX package ${known.family} is not installed for this Windows account. REA cannot establish which ${CONFIG_FILE} the installed Claude Desktop reads and does not fall back to ${appDataConfigPath}. Quit Claude Desktop fully and register REA by hand in the configuration it reads.`
					});
				}
				return ok({
					configPath: appDataConfigPath,
					markerPath: appDataDirectory
				});
			}
			const { family, known } = selected;
			const data = dataDirectory(roots.local, known);
			const dataConfigPath = join(data, CONFIG_FILE);
			const moved = present(fileSystem, data);
			const container = join(packagesDirectory, family);
			const privateRoaming = join(container, "LocalCache", "Roaming");
			const privateDirectory = join(privateRoaming, "Claude");
			const privateConfigPath = join(privateDirectory, CONFIG_FILE);
			const privateCopy = present(fileSystem, privateConfigPath);
			const packageView = () => ({
				packageFamilyName: family,
				privateConfigPath,
				appDataConfigPath,
				virtualizedRoots: [roots.roaming, roots.local],
				processView: processView(fileSystem, privateRoaming, roots.roaming, privateCopy.ok && privateCopy.value)
			});
			const unresolved = (failure) => err({
				...failure,
				msixPackage: packageView()
			});
			if (!moved.ok) return unresolved(moved.error);
			if (moved.value) {
				const thirdPartyConfigPath = join(roots.local, "Claude-3p", CONFIG_FILE);
				const thirdParty = present(fileSystem, thirdPartyConfigPath);
				if (!thirdParty.ok) return unresolved(thirdParty.error);
				if (thirdParty.value) return unresolved({
					path: thirdPartyConfigPath,
					message: `Claude Desktop keeps its data at ${data}, and ${thirdPartyConfigPath} holds a third-party deployment configuration. REA cannot establish which deployment the installed app runs, so it does not choose between ${dataConfigPath} and ${thirdPartyConfigPath}. Quit Claude Desktop fully and register REA by hand in the configuration it reads.`
				});
				return ok({
					configPath: dataConfigPath,
					markerPath: container,
					msixPackage: {
						...packageView(),
						dataConfigPath
					}
				});
			}
			if (!known.readsPackageStorage) return unresolved({
				path: container,
				message: `Claude Desktop is installed as MSIX package ${family}, which has not moved its data to ${data}. REA cannot establish which ${CONFIG_FILE} that package reads before the move or in a third-party deployment, and does not fall back to ${appDataConfigPath}. If Claude Desktop has never been started, start it once, quit it fully, then rerun. Otherwise, quit Claude Desktop fully and register REA by hand in the configuration it reads.`
			});
			if (!privateCopy.ok) return privateCopy;
			const appDataCopy = privateCopy.value ? ok(false) : present(fileSystem, appDataConfigPath);
			if (!appDataCopy.ok) return appDataCopy;
			return ok({
				configPath: privateCopy.value || !appDataCopy.value ? privateConfigPath : appDataConfigPath,
				markerPath: container,
				msixPackage: packageView()
			});
		};
		processView = (fileSystem, privateRoaming, appDataRoaming, privateConfig) => {
			const entryBudget = { inspected: 0 };
			const ownProbes = privateConfig ? [join("Claude", CONFIG_FILE)] : claudeFolderProbes(fileSystem, privateRoaming, entryBudget);
			const probes = ownProbes.length > 0 ? ownProbes : roamingProbes(fileSystem, privateRoaming, entryBudget);
			let view = "unknown";
			for (const probe of probes) {
				let privateTarget;
				try {
					privateTarget = fileSystem.realpath(join(privateRoaming, probe));
				} catch (cause) {
					void cause;
					continue;
				}
				const appDataPath = join(appDataRoaming, probe);
				const first = resolveAppData(fileSystem, appDataPath);
				if (first === undefined) return "unknown";
				if (first === privateTarget) return "redirected";
				if (!isPrivateFile(fileSystem, privateRoaming, probe)) continue;
				const second = resolveAppData(fileSystem, appDataPath);
				if (second === undefined) return "unknown";
				if (second === privateTarget) return "redirected";
				if (second === first) view = "direct";
			}
			return view;
		};
		resolveAppData = (fileSystem, path) => {
			try {
				return fileSystem.realpath(path);
			} catch (cause) {
				return isMissingPathError(cause) ? null : undefined;
			}
		};
		claudeFolderProbes = (fileSystem, privateRoaming, entryBudget) => {
			try {
				const remaining = ROAMING_ENTRY_LIMIT - entryBudget.inspected;
				if (remaining <= 0) return [];
				const names = fileSystem.readdir(join(privateRoaming, "Claude"), remaining);
				entryBudget.inspected += names.length;
				const probes = [];
				for (const name of names) {
					if (isPrivateFile(fileSystem, privateRoaming, join("Claude", name))) {
						probes.push(join("Claude", name));
						if (probes.length === PROCESS_VIEW_PROBES) break;
					}
				}
				return probes;
			} catch (cause) {
				void cause;
				return [];
			}
		};
		roamingProbes = (fileSystem, privateRoaming, entryBudget) => {
			const probes = [];
			const queue = [{
				path: "",
				depth: 0
			}];
			for (let listed = 0; listed < ROAMING_DIRECTORY_LIMIT && probes.length < PROCESS_VIEW_PROBES && entryBudget.inspected < ROAMING_ENTRY_LIMIT; listed++) {
				const directory = queue.shift();
				if (directory === undefined) break;
				let names;
				try {
					const enumerated = fileSystem.readdir(join(privateRoaming, directory.path), ROAMING_ENTRY_LIMIT - entryBudget.inspected);
					entryBudget.inspected += enumerated.length;
					names = [...enumerated].sort();
				} catch (cause) {
					void cause;
					continue;
				}
				let taken = 0;
				for (const name of names) {
					const wantsFile = taken < PROBES_PER_DIRECTORY;
					const wantsFolder = directory.depth < ROAMING_DEPTH_LIMIT && listed + queue.length < ROAMING_DIRECTORY_LIMIT - 1;
					if (!wantsFile && !wantsFolder) break;
					const path = join(directory.path, name);
					const entry = entryKind(fileSystem, join(privateRoaming, path));
					if (entry === "file" && wantsFile) {
						probes.push(path);
						taken += 1;
						if (probes.length === PROCESS_VIEW_PROBES) break;
					} else if (entry === "directory" && wantsFolder) queue.push({
						path,
						depth: directory.depth + 1
					});
				}
			}
			return probes;
		};
		isPrivateFile = (fileSystem, privateRoaming, path) => entryKind(fileSystem, join(privateRoaming, path)) === "file";
		entryKind = (fileSystem, path) => {
			try {
				const entry = fileSystem.lstat(path);
				return entry.isFile() ? "file" : entry.isDirectory() ? "directory" : undefined;
			} catch (cause) {
				void cause;
				return undefined;
			}
		};
		present = (fileSystem, path) => {
			try {
				fileSystem.lstat(path);
				return ok(true);
			} catch (cause) {
				if (isMissingPathError(cause)) return ok(false);
				return err({
					path,
					message: `${path} could not be inspected, so REA cannot establish which ${CONFIG_FILE} Claude Desktop's MSIX package reads: ${errorMessage(cause)}. Repair access to that path, then rerun.`
				});
			}
		};
	})))();
}

// dist/application/ClineCliLocation.js
var resolveClineCliSettingsPath;
function init_ClineCliLocation() {
	return (init_ClineCliLocation = __esmMin((() => {
		init_result();
		init_ClientConfigRoots();
		resolveClineCliSettingsPath = (context) => {
			const { environment, home, platform } = context;
			const pathApi = platform === "win32" ? win32 : posix;
			const explicit = (variable) => {
				const value = environment[variable]?.trim();
				return value ? absoluteClientRoot(value, variable, "Cline CLI", platform) : undefined;
			};
			const explicitPath = explicit("CLINE_MCP_SETTINGS_PATH");
			if (explicitPath) return explicitPath;
			const explicitData = explicit("CLINE_DATA_DIR");
			if (explicitData) return explicitData.ok ? ok(pathApi.join(explicitData.value, "settings", "cline_mcp_settings.json")) : explicitData;
			const explicitDirectory = explicit("CLINE_DIR");
			if (explicitDirectory) return explicitDirectory.ok ? ok(pathApi.join(explicitDirectory.value, "data", "settings", "cline_mcp_settings.json")) : explicitDirectory;
			const envHome = environment.HOME?.trim();
			const profile = environment.USERPROFILE?.trim();
			const drive = environment.HOMEDRIVE?.trim();
			const path = environment.HOMEPATH?.trim();
			const rejectedHome = platform !== "win32" && environment.HOME !== undefined;
			const fallbackUncertain = platform === "win32" && (environment.USERPROFILE !== undefined || Boolean(environment.HOMEDRIVE && environment.HOMEPATH) || Boolean(environment.HOME)) || platform !== "win32" && environment.HOME === undefined && environment.USERPROFILE !== undefined;
			const nativeHome = rejectedHome ? "~" : fallbackUncertain ? undefined : home.trim() || "~";
			const clineHome = (envHome && envHome !== "~" ? envHome : undefined) || profile || (drive && path ? `${drive}${path}` : undefined) || nativeHome;
			if (!clineHome) return err({
				path: "",
				message: "Cannot determine Cline CLI's system home from the selected environment. Set CLINE_MCP_SETTINGS_PATH, CLINE_DATA_DIR, or CLINE_DIR to select its configuration location."
			});
			return ok(pathApi.join(clineHome, ".cline", "data", "settings", "cline_mcp_settings.json"));
		};
	})))();
}

// dist/application/McpRegistrationKiloLocations.js
var kiloContext, ancestorsThrough, projectDirectories, kiloProjectLocation;
function init_McpRegistrationKiloLocations() {
	return (init_McpRegistrationKiloLocations = __esmMin((() => {
		init_result();
		init_configurationErrors();
		init_localPath();
		init_KiloClientLocation();
		init_McpRegistrationGit();
		init_McpRegistrationLocations();
		kiloContext = (context) => ({
			root: rootContext(context),
			path: (path) => selectedPath(path, context)
		});
		ancestorsThrough = (directory, root) => {
			const directories = [];
			let current = directory;
			while (true) {
				directories.push(current);
				if (current === root) return ok(directories);
				const parent = dirname(current);
				if (parent === current) return err(new ConfigurationError("Kilo worktree boundary is not an ancestor; no project settings were written."));
				current = parent;
			}
		};
		projectDirectories = async (directories, authority) => {
			const found = [];
			for (const directory of directories) for (const name of [".kilocode", ".kilo"]) {
				const path = join(directory, name);
				const exists = await present$1(path);
				if (!exists.ok) return exists;
				if (exists.value) found.push({
					path,
					authority
				});
			}
			return ok(found);
		};
		kiloProjectLocation = async (context) => {
			if (["true", "1"].includes(context.environment.KILO_DISABLE_PROJECT_CONFIG?.toLowerCase() ?? "")) return err(new ConfigurationError("KILO_DISABLE_PROJECT_CONFIG disables project configuration. Remove that selected override or register globally; no project settings were written."));
			const resolved = await resolveKiloRegistrationWorktree(context);
			if (!resolved.ok) return resolved;
			const worktree = resolved.value;
			const active = ancestorsThrough(worktree.activeDirectory, worktree.root);
			if (!active.ok) return active;
			const kilo = kiloContext(context);
			const root = kiloRoot(kilo);
			const global = await observedFiles(root, KILO_GLOBAL_FILES, "readonly");
			if (!global.ok) return global;
			const layers = global.value;
			const explicit = kiloExplicitFile(kilo);
			if (explicit !== undefined) {
				const exists = await present$1(explicit);
				if (!exists.ok) return exists;
				layers.push({
					path: explicit,
					authority: isPathWithinRoot(worktree.root, explicit) ? "project" : "readonly"
				});
			}
			for (const name of ["kilo", "opencode"]) for (const directory of [...active.value].reverse()) {
				const files = await observedFiles(directory, [`${name}.json`, `${name}.jsonc`], "project");
				if (!files.ok) return files;
				layers.push(...files.value);
			}
			const primary = [];
			const { primaryRoot } = worktree;
			if (primaryRoot !== undefined && primaryRoot !== worktree.root) {
				const mirrored = join(primaryRoot, relative(worktree.root, worktree.activeDirectory));
				const primaryAncestors = ancestorsThrough(mirrored, primaryRoot);
				if (!primaryAncestors.ok) return primaryAncestors;
				const observed = await projectDirectories(primaryAncestors.value, "readonly");
				if (!observed.ok) return observed;
				primary.push(...observed.value);
			}
			const nativeProject = await projectDirectories(active.value, "project");
			if (!nativeProject.ok) return nativeProject;
			const custom = kiloExplicitDirectory(kilo);
			const homes = await kiloHomeDirectories(kilo);
			if (!homes.ok) return homes;
			const directories = [
				{
					path: root,
					authority: "readonly"
				},
				...primary,
				...nativeProject.value,
				...homes.value.map((item) => ({
					...item,
					authority: "readonly"
				}))
			];
			if (custom !== undefined) directories.push({
				path: custom,
				authority: isPathWithinRoot(worktree.root, custom) ? "project" : "readonly"
			});
			const directoryLayers = await directoryFiles(directories, custom);
			if (!directoryLayers.ok) return directoryLayers;
			const writable = [...layers, ...directoryLayers.value].filter((layer) => layer.authority === "project");
			let configPath = writable.at(-1)?.path;
			if (configPath === undefined) {
				const planned = join(worktree.activeDirectory, ".kilo");
				const activeIndex = directories.findIndex((directory) => directory.authority === "project");
				directories.splice(activeIndex < 0 ? 1 + primary.length : activeIndex, 0, {
					path: planned,
					authority: "project"
				});
				configPath = join(planned, "kilo.jsonc");
				const ordered = [];
				const seen = new Set();
				for (const directory of directories) {
					if (seen.has(directory.path)) continue;
					seen.add(directory.path);
					if (directory.path === planned) ordered.push({
						path: configPath,
						authority: "project"
					});
					else {
						const files = await directoryFiles([directory], custom);
						if (!files.ok) return files;
						ordered.push(...files.value);
					}
				}
				layers.push(...ordered);
			} else layers.push(...directoryLayers.value);
			const inline = kiloInlineConfiguration(kilo.root);
			if (!inline.ok) return inline;
			const inlineConfiguration = inline.value;
			return ok({
				configPath,
				projectRoot: worktree.root,
				configPaths: layers.map((layer) => layer.path),
				readOnlyConfigPaths: layers.filter(({ authority }) => authority === "readonly").map(({ path }) => path),
				...inlineConfiguration === undefined ? {} : { inlineConfiguration }
			});
		};
	})))();
}

// dist/application/SupportedClients.js
var traeUserDirectory, claudeDesktopLocation, claudeCodeManagedPaths, claudeCodeConfigDirectory, claudeCodeMarkerDirectory, codexDirectory, kimiDirectory, lmStudioLocation, qoderDirectory, factoryDirectory, qwenCodeDirectory, qwenMcpPaths, grokDirectory, dshDirectory, dshHomeDirectory, dshPatchDirectory, hermesDirectory, grokBotDirectory, GROK_BOT_MANUAL_REGISTRATION_REMEDIATION, manualRegistrationRemediation, registrationPersistenceDetail, quitBeforeSetupPrerequisite, runningClientRewriteNotice, registrationWriteBlocker, appDataRedirection, defineClient, cortexConfigPath, typeAndUrlMcpConnection, cortexMcpConnection, windsurfDiscoveryDirectory, CLINE_DEADLINES, clineEditorClient, SUPPORTED_CLIENT_DEFINITIONS, definitions, definitionsByName, clientDisplayName, supportedClientDefinition, clientDeadlines, tccDisclaimingClientDisplayName, clientEvidencePaths, clientOwnershipEvidencePaths, clientSharedRegistrationPaths, resolvePath, resolveLocation, layerLoadOrder, supportedClients, resolveSupportedClients, clientSkillDirectories;
function init_SupportedClients() {
	return (init_SupportedClients = __esmMin((() => {
		init_OpenCodeSystemLocation();
		init_ClientConfigPath();
		init_result();
		init_HermesClientHome();
		init_unicodeCodePointOrder();
		init_callerPath();
		init_ClientConfigRoots();
		init_ClaudeDesktopConfigLocation();
		init_ClineCliLocation();
		init_configurationErrors();
		init_MsixPackageStorage();
		init_McpRegistrationKiloLocations();
		init_errorMessage();
		init_SupportedClientLocations();
		traeUserDirectory = ({ home, platform, env }) => {
			if (platform === "win32") return joinClientPath(windowsAppDataRoots(home, env).roaming, platform, "Trae", "User");
			if (platform === "darwin") return posix.join(home, "Library", "Application Support", "Trae", "User");
			return posix.join(xdgConfigHomeOrDefault({
				home,
				env
			}), "Trae", "User");
		};
		claudeDesktopLocation = (context) => {
			if (context.platform === "win32") return resolveWindowsClaudeDesktopLocation(context.home, context.env);
			const directory = context.platform === "linux" ? posix.join(xdgConfigHomeOrDefault(context), "Claude") : posix.join(context.home, "Library", "Application Support", "Claude");
			return ok({
				configPath: posix.join(directory, "claude_desktop_config.json"),
				markerPath: directory
			});
		};
		claudeCodeManagedPaths = ({ platform, systemPaths }) => {
			const directory = systemPaths?.claudeCodeManagedDirectory ?? (platform === "win32" ? "C:\\Program Files\\ClaudeCode" : platform === "darwin" ? "/Library/Application Support/ClaudeCode" : "/etc/claude-code");
			return {
				mcp: appendCallerPath(directory, "managed-mcp.json", platform),
				settings: appendCallerPath(directory, "managed-settings.json", platform)
			};
		};
		claudeCodeConfigDirectory = ({ home, env }) => env.CLAUDE_CONFIG_DIR || home;
		claudeCodeMarkerDirectory = ({ home, env }) => env.CLAUDE_CONFIG_DIR || join(home, ".claude");
		codexDirectory = ({ home, env }) => env.CODEX_HOME || join(home, ".codex");
		kimiDirectory = ({ home, env }) => env.KIMI_CODE_HOME || join(home, ".kimi-code");
		lmStudioLocation = ({ home }) => {
			const pointerPath = join(home, ".lmstudio-home-pointer");
			let directory;
			try {
				directory = readFileSync(pointerPath, "utf8").trim();
			} catch (cause) {
				if (!isEnoentError(cause)) return err({
					path: pointerPath,
					message: `${pointerPath} could not be read, so REA cannot establish which LM Studio home holds mcp.json: ${errorMessage(cause)}. Repair access to that file, then rerun.`
				});
				const cache = join(home, ".cache", "lm-studio");
				directory = existsSync(cache) ? cache : join(home, ".lmstudio");
			}
			if (!isAbsolute(directory)) return err({
				path: pointerPath,
				message: `${pointerPath} does not hold an absolute LM Studio home path. Correct or remove that file, then rerun.`
			});
			return ok({
				configPath: join(directory, "mcp.json"),
				markerPath: directory
			});
		};
		qoderDirectory = ({ home, env }) => env.QODER_CONFIG_DIR || join(home, ".qoder");
		factoryDirectory = ({ home, env }) => join(env.FACTORY_HOME_OVERRIDE || home, ".factory");
		qwenCodeDirectory = ({ home, env }) => {
			const override = env.QWEN_HOME;
			if (!override) return join(home, ".qwen");
			const expanded = override === "~" ? home : override.startsWith("~/") || override.startsWith("~\\") ? join(home, ...override.slice(2).split(/[/\\]+/).filter(Boolean)) : override;
			return isAbsolute(expanded) ? expanded : resolve(expanded);
		};
		qwenMcpPaths = (context, user) => {
			const { home, platform, env } = context;
			const directory = platform === "win32" ? "C:\\ProgramData\\qwen-code" : platform === "darwin" ? "/Library/Application Support/QwenCode" : "/etc/qwen-code";
			const system = env.QWEN_CODE_SYSTEM_SETTINGS_PATH || appendCallerPath(directory, "settings.json", platform);
			const path = platform === "win32" ? win32 : posix;
			return {
				home,
				user,
				defaults: env.QWEN_CODE_SYSTEM_DEFAULTS_PATH || path.join(path.dirname(system), "system-defaults.json"),
				system,
				trust: env.QWEN_CODE_TRUSTED_FOLDERS_PATH || appendCallerPath(qwenCodeDirectory(context), "trustedFolders.json", platform),
				platform
			};
		};
		grokDirectory = ({ home, env }) => env.GROK_HOME || join(home, ".grok");
		dshDirectory = (home, override, fallback) => {
			const selected = override !== undefined && override.trim().length > 0 ? override : join(home, fallback);
			const expanded = selected === "~" ? home : selected.startsWith("~/") || selected.startsWith("~\\") ? join(home, selected.slice(2)) : selected;
			return resolve(expanded);
		};
		dshHomeDirectory = ({ home, env }) => dshDirectory(home, env.DSH_HOME, ".dsh");
		dshPatchDirectory = (context) => join(dshHomeDirectory(context), "cordis.patch.yml");
		hermesDirectory = ({ home, platform, env }) => resolveHermesClientHome(home, platform, env);
		grokBotDirectory = ({ home, env }) => {
			const root = env.SAND_DATA_ROOT;
			return root !== undefined && root !== "" && isAbsolute(root) ? root : join(home, ".grokbot");
		};
		GROK_BOT_MANUAL_REGISTRATION_REMEDIATION = "Grok Bot keeps connectors in the signed-in account and runs them on its hosted computer. Setup does not write that account store, and a data-directory mcp.json is not a registration. In the Grok Bot chat, add a custom MCP server named rea that runs on the Bot's computer with `npx -y rea-agents@<version> mcp`. Do not put credentials in the command or arguments. A stdio server on this machine is not attached.";
		manualRegistrationRemediation = (clientName) => clientName === "grok_bot" ? GROK_BOT_MANUAL_REGISTRATION_REMEDIATION : undefined;
		registrationPersistenceDetail = (client) => {
			const name = client.displayName ?? client.name;
			const msix = client.msixPackage;
			const packageDetail = msix === undefined ? undefined : client.configPath === msix.dataConfigPath ? `${name} is installed as MSIX package ${msix.packageFamilyName}, which keeps its data in ${dirname(msix.dataConfigPath)} and reads this file instead of ${msix.privateConfigPath} or ${msix.appDataConfigPath}.` : client.configPath === msix.privateConfigPath ? `${name} is installed as MSIX package ${msix.packageFamilyName}, which reads this package-private file instead of ${msix.appDataConfigPath}.` : `${name} is installed as MSIX package ${msix.packageFamilyName}, which reads this file until it saves its own copy at ${msix.privateConfigPath}.`;
			const quitDetail = client.quitBeforeSetup === true ? `Quit ${name} fully before approving; closing its window is not enough. A running ${name} can rewrite this file from memory and drop the registration. Start it again after setup.` : undefined;
			const details = [packageDetail, quitDetail].filter((detail) => detail !== undefined);
			return details.length === 0 ? undefined : details.join(" ");
		};
		quitBeforeSetupPrerequisite = (client) => {
			if (client.quitBeforeSetup !== true) return undefined;
			const name = client.displayName ?? client.name;
			return `Quit ${name} fully before you approve (closing its window isn't enough), then start it again after setup.`;
		};
		runningClientRewriteNotice = (client) => {
			if (client.quitBeforeSetup !== true) return undefined;
			const name = client.displayName ?? client.name;
			return `A running ${name} can rewrite its configuration from memory and drop the registration. If ${name} was running, quit it fully (closing its window is not enough), rerun rea mcp add, then start ${name} again.`;
		};
		registrationWriteBlocker = (client, operation) => {
			const msix = client.msixPackage;
			if (msix === undefined || msix.processView === "direct") return undefined;
			const name = client.displayName ?? client.name;
			if (msix.processView === "redirected") return `This process was started from ${name}'s MSIX package ${msix.packageFamilyName}: its AppData is redirected into that package, so ${name} is running and would overwrite ${msix.dataConfigPath ?? msix.privateConfigPath} from memory. Quit ${name} fully, then rerun ${operation} from a terminal that ${name} did not start.`;
			const readable = [
				...msix.dataConfigPath === undefined ? [] : [msix.dataConfigPath],
				msix.privateConfigPath,
				msix.appDataConfigPath
			];
			const manualEdit = operation !== "uninstall" ? `Add REA's entry to ${client.configPath} by hand` : `Remove REA's entry by hand from each of ${readable.slice(0, -1).join(", ")} and ${readable.at(-1) ?? ""} that has one`;
			return `REA cannot tell whether ${name}'s MSIX package ${msix.packageFamilyName} started this process, because no private file under ${dirname(dirname(msix.privateConfigPath))} could be compared with ${dirname(dirname(msix.appDataConfigPath))}, and a ${name} that started it would overwrite the change from memory. ${manualEdit} while ${name} is fully quit, or rerun ${operation} from a terminal that ${name} did not start once REA can compare a private file there.`;
		};
		appDataRedirection = (clients) => clients.find(({ msixPackage }) => msixPackage?.processView === "redirected")?.msixPackage;
		defineClient = (definition) => {
			const { registrationConnection, ...metadata } = definition;
			return {
				...metadata,
				registrationProfile: {
					nativeClient: definition.registrationOwner ?? definition.name,
					connection: registrationConnection
				}
			};
		};
		cortexConfigPath = (context) => joinClientPath(devinDirectory(context), context.platform, "mcp_config.json");
		typeAndUrlMcpConnection = {
			kind: "flat",
			fields: ["type", "url"],
			stdio: [{
				kind: "optional-enum",
				field: "type",
				values: ["stdio"]
			}, {
				kind: "present",
				field: "url"
			}]
		};
		cortexMcpConnection = {
			kind: "flat",
			fields: [
				"serverUrl",
				"url",
				"transport"
			],
			stdio: [
				{
					kind: "present",
					field: "serverUrl"
				},
				{
					kind: "present",
					field: "url"
				},
				{
					kind: "optional-enum",
					field: "transport",
					values: ["stdio"]
				}
			]
		};
		windsurfDiscoveryDirectory = ({ home }) => join(home, ".codeium", "windsurf");
		CLINE_DEADLINES = [{
			covers: "tool_call",
			settings: [{
				key: "timeout",
				unit: "seconds"
			}],
			defaultMs: 6e4,
			maximumMs: 36e5,
			progressResets: "unknown",
			source: "cline/cline sdk/packages/shared/src/mcp.ts: DEFAULT_MCP_TIMEOUT_SECONDS = 60, clamped to 1-3600"
		}];
		clineEditorClient = (name, displayName, editor) => {
			const markerPath = clineSettingsDirectory(editor);
			return defineClient({
				name,
				deadlines: CLINE_DEADLINES,
				registrationConnection: { kind: "cline" },
				displayName,
				configPath: (context) => joinClientPath(markerPath(context), context.platform, "cline_mcp_settings.json"),
				markerPath,
				format: "json"
			});
		};
		SUPPORTED_CLIENT_DEFINITIONS = [
			defineClient({
				name: "claude_code",
				mcpAdd: { projectPaths: [".mcp.json"] },
				registrationConnection: typeAndUrlMcpConnection,
				displayName: "Claude Code",
				skillPath: (context) => join(claudeCodeMarkerDirectory(context), "skills"),
				configPath: (context) => join(claudeCodeConfigDirectory(context), ".claude.json"),
				markerPath: claudeCodeMarkerDirectory,
				format: "claude_code"
			}),
			defineClient({
				name: "claude_desktop",
				mcpAdd: {},
				registrationConnection: {
					kind: "flat",
					fields: ["type"],
					stdio: [{
						kind: "optional-enum",
						field: "type",
						values: ["stdio"]
					}]
				},
				displayName: "Claude Desktop",
				location: claudeDesktopLocation,
				quitBeforeSetup: true,
				disclaimsMcpServerTccResponsibility: true,
				format: "json"
			}),
			defineClient({
				name: "codex",
				deadlines: [{
					covers: "startup",
					settings: [{
						key: "startup_timeout_sec",
						unit: "seconds"
					}, {
						key: "startup_timeout_ms",
						unit: "milliseconds"
					}],
					progressResets: "unknown",
					source: "https://developers.openai.com/codex/config-reference/#mcp_servers"
				}, {
					covers: "tool_call",
					settings: [{
						key: "tool_timeout_sec",
						unit: "seconds"
					}],
					defaultMs: 3e5,
					progressResets: "unknown",
					source: "openai/codex codex-rs/codex-mcp/src/rmcp_client.rs: DEFAULT_TOOL_TIMEOUT = 300 s"
				}],
				mcpAdd: { projectPaths: [".codex/config.toml"] },
				registrationConnection: {
					kind: "flat",
					fields: ["url"],
					stdio: [{
						kind: "non-nullish",
						field: "url"
					}]
				},
				displayName: "Codex",
				configPath: (context) => appendCallerPath(codexDirectory(context), "config.toml"),
				markerPath: codexDirectory,
				format: "toml"
			}),
			defineClient({
				name: "cursor",
				mcpAdd: { projectPaths: [".cursor/mcp.json"] },
				registrationConnection: typeAndUrlMcpConnection,
				displayName: "Cursor",
				configPath: [".cursor", "mcp.json"],
				markerPath: [".cursor"],
				format: "json"
			}),
			defineClient({
				name: "codebuddy",
				registrationConnection: {
					kind: "stdio-only",
					documentedFields: ["env", "type"]
				},
				displayName: "CodeBuddy",
				skillPath: [".codebuddy", "skills"],
				configPath: [".codebuddy", "mcp.json"],
				markerPath: [".codebuddy"],
				format: "json"
			}),
			defineClient({
				name: "cline",
				deadlines: CLINE_DEADLINES,
				mcpAdd: {},
				registrationConnection: { kind: "cline" },
				displayName: "Cline CLI",
				location: ({ home, env, platform }) => {
					const selected = resolveClineCliSettingsPath({
						home,
						platform,
						environment: env
					});
					const pathApi = platform === "win32" ? win32 : posix;
					return selected.ok ? ok({
						configPath: selected.value,
						markerPath: pathApi.dirname(selected.value)
					}) : selected;
				},
				format: "json"
			}),
			defineClient({
				name: "gemini_cli",
				deadlines: [{
					covers: "tool_call",
					settings: [{
						key: "timeout",
						unit: "milliseconds"
					}],
					defaultMs: 6e5,
					progressResets: "unknown",
					source: "google-gemini/gemini-cli packages/core/src/tools/mcp-client.ts: MCP_DEFAULT_TIMEOUT_MSEC = 10 min"
				}],
				mcpAdd: {
					aliases: ["gemini"],
					projectPaths: [".gemini/settings.json"]
				},
				registrationConnection: {
					kind: "flat",
					fields: [
						"type",
						"url",
						"httpUrl"
					],
					stdio: [{
						kind: "truthy",
						field: "httpUrl"
					}, {
						kind: "truthy",
						field: "url"
					}]
				},
				displayName: "Gemini CLI",
				geminiSettings,
				configPath: ({ home, env, platform }) => joinClientPath(env.GEMINI_CLI_HOME || home, platform, ".gemini", "settings.json"),
				markerPath: ({ home, env, platform }) => joinClientPath(env.GEMINI_CLI_HOME || home, platform, ".gemini"),
				discoveryPaths: (context) => {
					const root = joinClientPath(context.env.GEMINI_CLI_HOME || context.home, context.platform, ".gemini");
					return [
						joinClientPath(root, context.platform, "settings.json"),
						geminiSettings(context).trustedFoldersPath,
						joinClientPath(root, context.platform, "tmp")
					];
				},
				skillPath: ({ home, env, platform }) => joinClientPath(env.GEMINI_CLI_HOME || home, platform, ".agents", "skills"),
				format: "json"
			}),
			defineClient({
				name: "windsurf",
				mcpAdd: { aliases: ["codeium", "cascade"] },
				registrationConnection: cortexMcpConnection,
				registrationOwner: "devin",
				displayName: "Windsurf",
				configPath: cortexConfigPath,
				markerPath: windsurfDiscoveryDirectory,
				discoveryPaths: (context) => [windsurfDiscoveryDirectory(context), join(context.home, ".codeium", "windsurf-next")],
				retiredConfigPaths: (context) => [join(windsurfDiscoveryDirectory(context), "mcp_config.json")],
				format: "json"
			}),
			defineClient({
				name: "devin",
				registrationConnection: cortexMcpConnection,
				displayName: "Devin",
				configPath: cortexConfigPath,
				markerPath: devinDirectory,
				format: "json"
			}),
			defineClient({
				name: "opencode",
				mcpAdd: {
					verifyEffectiveProject: true,
					projectPaths: [
						"opencode.jsonc",
						"opencode.json",
						".opencode/opencode.jsonc",
						".opencode/opencode.json"
					]
				},
				registrationConnection: {
					kind: "flat",
					fields: ["url"],
					stdio: [{
						kind: "required-enum",
						field: "type",
						values: ["local"]
					}]
				},
				displayName: "OpenCode",
				configPath: existingOpenCodeConfigPath,
				configPaths: openCodeConfigurationPaths,
				layeredLocation: openCodeLayeredLocation,
				markerPath: opencodeDirectory,
				format: "opencode"
			}),
			defineClient({
				name: "antigravity",
				deadlines: [{
					covers: "startup_and_tool_call",
					settings: [{
						key: "timeoutSeconds",
						unit: "seconds"
					}],
					defaultMs: 18e4,
					progressResets: "unknown",
					source: "https://antigravity.google/docs/mcp"
				}],
				mcpAdd: {
					projectPaths: [".agents/mcp_config.json"],
					verifyEffectiveProject: true
				},
				registrationConnection: {
					kind: "flat",
					fields: ["serverUrl", "url"],
					stdio: [{
						kind: "present",
						field: "serverUrl"
					}, {
						kind: "present",
						field: "url"
					}]
				},
				displayName: "Antigravity",
				skillPath: [
					".gemini",
					"config",
					"skills"
				],
				configPath: [
					".gemini",
					"config",
					"mcp_config.json"
				],
				markerPath: [".gemini", "config"],
				format: "json"
			}),
			defineClient({
				name: "copilot_cli",
				mcpAdd: {
					aliases: ["github-copilot"],
					projectPaths: [".mcp.json", ".github/mcp.json"],
					projectFormat: "copilot_cli_project"
				},
				registrationConnection: {
					kind: "flat",
					fields: ["url"],
					stdio: [{
						kind: "optional-enum",
						field: "type",
						values: ["stdio", "local"]
					}, {
						kind: "present",
						field: "url"
					}]
				},
				displayName: "GitHub Copilot",
				configPath: (context) => joinClientPath(copilotDirectory(context), context.platform, "mcp-config.json"),
				markerPath: copilotDirectory,
				discoveryPaths: (context) => [copilotDirectory(context), vscodeUserDirectory(context)],
				format: "copilot_cli"
			}),
			defineClient({
				name: "commandcode",
				registrationConnection: { kind: "commandcode" },
				displayName: "Command Code",
				configPath: (context) => joinClientPath(commandCodeDirectory(context), context.platform, "mcp.json"),
				markerPath: commandCodeDirectory,
				format: "commandcode"
			}),
			defineClient({
				name: "qwen_code",
				registrationConnection: {
					kind: "flat",
					fields: [
						"type",
						"httpUrl",
						"url"
					],
					stdio: [
						{
							kind: "truthy",
							field: "httpUrl"
						},
						{
							kind: "truthy",
							field: "url"
						},
						{
							kind: "equals",
							field: "type",
							value: "sdk"
						}
					]
				},
				displayName: "Qwen Code",
				configPath: (context) => join(qwenCodeDirectory(context), "settings.json"),
				markerPath: qwenCodeDirectory,
				format: "json"
			}),
			defineClient({
				name: "kimi",
				deadlines: [{
					covers: "startup",
					settings: [{
						key: "startupTimeoutMs",
						unit: "milliseconds"
					}],
					progressResets: "unknown",
					source: "Kimi Code MCP configuration documentation"
				}, {
					covers: "tool_call",
					settings: [{
						key: "toolTimeoutMs",
						unit: "milliseconds"
					}],
					progressResets: "unknown",
					source: "Kimi Code MCP configuration documentation"
				}],
				mcpAdd: {
					aliases: ["kimi"],
					projectPaths: [".kimi-code/mcp.json"]
				},
				registrationConnection: {
					kind: "flat",
					fields: [
						"type",
						"url",
						"transport"
					],
					stdio: [
						{
							kind: "optional-enum",
							field: "type",
							values: ["stdio"]
						},
						{
							kind: "optional-enum",
							field: "transport",
							values: ["stdio"]
						},
						{
							kind: "present",
							field: "url"
						}
					]
				},
				displayName: "Kimi Code",
				configPath: (context) => join(kimiDirectory(context), "mcp.json"),
				markerPath: kimiDirectory,
				format: "kimi"
			}),
			defineClient({
				name: "vscode",
				mcpAdd: {
					aliases: ["vscode_local"],
					projectPaths: [".vscode/mcp.json"]
				},
				registrationConnection: {
					kind: "flat",
					fields: ["url", "transport"],
					stdio: [
						{
							kind: "required-enum",
							field: "type",
							values: ["stdio"]
						},
						{
							kind: "optional-enum",
							field: "transport",
							values: ["stdio"]
						},
						{
							kind: "present",
							field: "url"
						}
					]
				},
				displayName: "VS Code (Local harness)",
				registrationApplicability: true,
				configPath: (context) => joinClientPath(vscodeUserDirectory(context), context.platform, "mcp.json"),
				markerPath: vscodeUserDirectory,
				format: "vscode"
			}),
			defineClient({
				name: "trae",
				registrationConnection: {
					kind: "flat",
					fields: ["url"],
					stdio: [{
						kind: "present",
						field: "url"
					}]
				},
				displayName: "Trae",
				skillPath: [".trae", "skills"],
				configPath: (context) => joinClientPath(traeUserDirectory(context), context.platform, "mcp.json"),
				markerPath: traeUserDirectory,
				format: "json"
			}),
			defineClient({
				name: "workbuddy",
				registrationConnection: {
					kind: "stdio-only",
					documentedFields: ["env"]
				},
				displayName: "WorkBuddy",
				skillPath: [".workbuddy", "skills"],
				configPath: [".workbuddy", "mcp.json"],
				markerPath: [".workbuddy"],
				format: "json"
			}),
			defineClient({
				name: "lm_studio",
				registrationConnection: {
					kind: "flat",
					fields: ["url"],
					stdio: [{
						kind: "present",
						field: "url"
					}]
				},
				displayName: "LM Studio",
				location: lmStudioLocation,
				format: "lm_studio"
			}),
			defineClient({
				name: "grok_build",
				deadlines: [{
					covers: "startup",
					settings: [{
						key: "startup_timeout_sec",
						unit: "seconds"
					}],
					progressResets: "unknown",
					source: "https://docs.x.ai/build/features/mcp-servers"
				}],
				mcpAdd: {
					aliases: ["grok"],
					projectPaths: [".grok/config.toml"]
				},
				registrationConnection: {
					kind: "flat",
					fields: ["url"],
					stdio: [{
						kind: "non-nullish",
						field: "url"
					}]
				},
				displayName: "Grok Build",
				configPath: (context) => join(grokDirectory(context), "config.toml"),
				markerPath: grokDirectory,
				format: "grok"
			}),
			defineClient({
				name: "omp",
				registrationConnection: {
					kind: "flat",
					fields: ["url"],
					stdio: [{
						kind: "optional-enum",
						field: "type",
						values: ["stdio"]
					}]
				},
				displayName: "OMP",
				configPath: (context) => {
					const directory = ompAgentDirectory(context);
					return directory.ok ? ok(joinClientPath(directory.value, context.platform, "mcp.json")) : directory;
				},
				markerPath: ompAgentDirectory,
				format: "omp"
			}),
			defineClient({
				name: "pi",
				mcpAdd: {
					aliases: ["pi-agent"],
					projectPaths: [".pi/mcp.json"]
				},
				registrationConnection: {
					kind: "flat",
					fields: ["url"],
					stdio: [{
						kind: "optional-enum",
						field: "type",
						values: ["stdio"]
					}, {
						kind: "all",
						conditions: [{
							kind: "missing",
							field: "type"
						}, {
							kind: "string",
							field: "url"
						}]
					}]
				},
				displayName: "Pi",
				configPath: (context) => (context.platform === "win32" ? win32 : posix).join(piAgentDirectory(context), "mcp.json"),
				markerPath: piAgentDirectory,
				piSettings: piProjectSettings,
				format: "pi"
			}),
			defineClient({
				name: "hermes",
				deadlines: [{
					covers: "tool_call",
					settings: [{
						key: "timeout",
						unit: "seconds"
					}],
					defaultMs: 3e5,
					progressResets: "unknown",
					source: "NousResearch/hermes-agent tools/mcp/common.py: _DEFAULT_TOOL_TIMEOUT = 300, per-server mcp_servers.<name>.timeout"
				}],
				mcpAdd: { aliases: ["hermes-agent"] },
				registrationConnection: {
					kind: "flat",
					fields: ["url", "transport"],
					stdio: [{
						kind: "optional-enum",
						field: "transport",
						values: ["stdio"]
					}, {
						kind: "present",
						field: "url"
					}]
				},
				displayName: "Hermes",
				skillPath: (context) => appendCallerPath(hermesDirectory(context), "skills"),
				configPath: (context) => appendCallerPath(hermesDirectory(context), "config.yaml"),
				markerPath: hermesDirectory,
				format: "hermes"
			}),
			defineClient({
				name: "qoder",
				registrationConnection: {
					kind: "flat",
					fields: [
						"type",
						"url",
						"qoder_url",
						"tcp"
					],
					stdio: [
						{
							kind: "optional-enum",
							field: "type",
							values: ["stdio"]
						},
						{
							kind: "present",
							field: "url"
						},
						{
							kind: "present",
							field: "qoder_url"
						},
						{
							kind: "present",
							field: "tcp"
						}
					]
				},
				displayName: "Qoder",
				skillPath: (context) => join(qoderDirectory(context), "skills"),
				configPath: (context) => join(qoderDirectory(context), "settings.json"),
				markerPath: qoderDirectory,
				format: "json"
			}),
			defineClient({
				name: "droid",
				mcpAdd: {
					aliases: ["droid", "factory"],
					projectPaths: [".factory/mcp.json"]
				},
				registrationConnection: typeAndUrlMcpConnection,
				displayName: "Factory Droid",
				skillPath: (context) => join(factoryDirectory(context), "skills"),
				configPath: (context) => join(factoryDirectory(context), "mcp.json"),
				markerPath: factoryDirectory,
				format: "json"
			}),
			defineClient({
				name: "zcode",
				registrationConnection: typeAndUrlMcpConnection,
				zcodeFallbackPath: ({ home }) => join(home, ".agents", "mcp.json"),
				displayName: "ZCode",
				configPath: [
					".zcode",
					"cli",
					"config.json"
				],
				markerPath: [".zcode", "cli"],
				skillPath: [".zcode", "skills"],
				discoveryPaths: ({ home }) => [join(home, ".zcode", "cli")],
				format: "zcode"
			}),
			defineClient({
				name: "dsh",
				deadlines: [{
					covers: "tool_call",
					settings: [{
						key: "toolCallTimeoutMs",
						unit: "milliseconds"
					}],
					defaultMs: 6e4,
					progressResets: "unknown",
					source: "@deepseek-ai/dsh-mcp-client: a 60000 ms tool-call default without toolCallTimeoutMs"
				}],
				registrationConnection: {
					kind: "flat",
					fields: ["url"],
					stdio: [{
						kind: "required-enum",
						field: "transport",
						values: ["stdio"]
					}]
				},
				displayName: "DeepSeek Harness",
				skillPath: ({ home, env }) => join(dshDirectory(home, env.DSH_AGENTS_HOME, ".agents"), "skills"),
				configPath: dshPatchDirectory,
				markerPath: dshHomeDirectory,
				format: "dsh"
			}),
			defineClient({
				name: "freebuff",
				registrationConnection: typeAndUrlMcpConnection,
				displayName: "FreeBuff",
				skillPath: ({ home }) => join(home, ".agents", "skills"),
				configPath: ({ home }) => join(home, ".agents", "mcp.json"),
				markerPath: freebuffProfileDirectory,
				discoveryPaths: (context) => [freebuffProfileDirectory(context)],
				sharedRegistration: true,
				format: "json"
			}),
			{
				...clineEditorClient("cline_vscode", "Cline VS Code extension", "Code"),
				mcpAdd: { aliases: ["cline-vscode"] }
			},
			clineEditorClient("cline_vscode_insiders", "Cline in VS Code Insiders", "Code - Insiders"),
			clineEditorClient("cline_vscodium", "Cline in VSCodium", "VSCodium"),
			clineEditorClient("cline_cursor", "Cline in Cursor", "Cursor"),
			clineEditorClient("cline_windsurf", "Cline in Windsurf", "Windsurf"),
			defineClient({
				name: "kiro",
				mcpAdd: {
					aliases: ["kiro"],
					projectPaths: [".kiro/settings/mcp.json"]
				},
				registrationConnection: typeAndUrlMcpConnection,
				displayName: "Kiro",
				location: kiroLocation,
				format: "json"
			}),
			defineClient({
				name: "mastracode",
				mcpAdd: {
					aliases: ["mastra"],
					projectPaths: [MASTRA_CODE_CONFIGURATION_PATH.join("/")]
				},
				registrationConnection: {
					kind: "flat",
					fields: ["url"],
					stdio: [{
						kind: "string",
						field: "url"
					}]
				},
				displayName: "Mastra Code",
				configPath: MASTRA_CODE_CONFIGURATION_PATH,
				markerPath: [MASTRA_CODE_CONFIGURATION_PATH[0]],
				format: "mastracode"
			}),
			defineClient({
				name: "zed",
				deadlines: [{
					covers: "tool_call",
					settings: [{
						key: "timeout",
						unit: "seconds"
					}],
					defaultMs: 6e4,
					maximumMs: 6e5,
					progressResets: "unknown",
					source: "zed-industries/zed crates/settings_content/src/project.rs (timeout defaults to 60 s); crates/project/src/context_server_store.rs MAX_TIMEOUT_SECS = 600"
				}],
				mcpAdd: { projectPaths: [".zed/settings.json"] },
				registrationConnection: {
					kind: "flat",
					fields: ["url"],
					stdio: [{
						kind: "present",
						field: "url"
					}]
				},
				displayName: "Zed",
				location: zedLocation,
				format: "zed"
			}),
			defineClient({
				name: "amp",
				mcpAdd: {},
				registrationConnection: {
					kind: "flat",
					fields: ["url"],
					stdio: [{
						kind: "present",
						field: "url"
					}]
				},
				displayName: "Amp",
				location: ampLocation,
				format: "amp"
			}),
			defineClient({
				name: "mcporter",
				mcpAdd: { projectPaths: ["config/mcporter.json"] },
				registrationConnection: {
					kind: "flat",
					fields: [...MCPORTER_URL_FIELDS, "executable"],
					stdio: MCPORTER_STDIO_INCOMPATIBILITIES
				},
				displayName: "MCPorter",
				location: mcporterLocation,
				registrationApplicability: true,
				format: "json"
			}),
			defineClient({
				name: "fx",
				mcpAdd: {},
				registrationConnection: {
					kind: "flat",
					fields: ["url", "args"],
					stdio: [{
						kind: "optional-enum",
						field: "type",
						values: ["local", "stdio"]
					}, {
						kind: "all",
						conditions: [{
							kind: "missing",
							field: "type"
						}, {
							kind: "present",
							field: "url"
						}]
					}]
				},
				displayName: "fx",
				location: fxLocation,
				privateProfile: true,
				format: "fx"
			}),
			defineClient({
				name: "junie",
				mcpAdd: { projectPaths: [".junie/mcp/mcp.json"] },
				registrationConnection: {
					kind: "flat",
					fields: ["url"],
					stdio: [{
						kind: "present",
						field: "url"
					}]
				},
				displayName: "Junie",
				location: junieLocation,
				junieSettings: (context, { markerPath }) => ({
					userConfigPath: joinClientPath(markerPath, context.platform, "config.json"),
					...context.env.JUNIE_MCP_DEFAULT_LOCATIONS === undefined ? {} : { mcpDefaultLocations: context.env.JUNIE_MCP_DEFAULT_LOCATIONS },
					...context.env.JUNIE_CONFIG_LOCATION === undefined ? {} : { configLocation: context.env.JUNIE_CONFIG_LOCATION },
					...context.env.JUNIE_CONFIG_DEFAULT_LOCATIONS === undefined ? {} : { configDefaultLocations: context.env.JUNIE_CONFIG_DEFAULT_LOCATIONS }
				}),
				format: "json"
			}),
			defineClient({
				name: "goose",
				deadlines: [{
					covers: "tool_call",
					settings: [{
						key: "timeout",
						unit: "seconds"
					}],
					defaultMs: 3e5,
					progressResets: false,
					source: "aaif-goose/goose crates/goose/src/config/extensions.rs: DEFAULT_EXTENSION_TIMEOUT = 300, a fixed per-call timer"
				}],
				mcpAdd: {},
				registrationConnection: {
					kind: "flat",
					fields: ["uri"],
					stdio: [{
						kind: "required-enum",
						field: "type",
						values: ["stdio"]
					}]
				},
				displayName: "Goose",
				location: gooseLocation,
				configPaths: gooseConfigPaths,
				readOnlyLowerLayers: true,
				format: "goose"
			}),
			defineClient({
				name: "kilo",
				registrationConnection: {
					kind: "flat",
					fields: ["url"],
					stdio: [{
						kind: "required-enum",
						field: "type",
						values: ["local"]
					}]
				},
				displayName: "Kilo Code",
				mcpAdd: {
					aliases: ["kilo", "kilocode"],
					projectLocation: kiloProjectLocation
				},
				location: kiloLocation,
				configPaths: kiloCandidatePaths,
				discoveryPaths: kiloDiscoveryPaths,
				layeredLocation: kiloLayeredLocation,
				format: "kilo"
			}),
			defineClient({
				name: "muse",
				registrationConnection: {
					kind: "flat",
					fields: [
						"type",
						"transport",
						"url"
					],
					stdio: [
						{
							kind: "optional-enum",
							field: "type",
							values: ["stdio"]
						},
						{
							kind: "optional-enum",
							field: "transport",
							values: ["stdio"],
							preserveOnRewrite: false
						},
						{
							kind: "present",
							field: "url"
						},
						{
							kind: "all",
							conditions: [{
								kind: "present",
								field: "type"
							}, {
								kind: "present",
								field: "transport"
							}]
						}
					]
				},
				displayName: "Muse Code",
				mcpAdd: {
					aliases: ["muse-code"],
					projectPaths: [".mcp.json"]
				},
				configPath: ({ home, env }) => join(xdgConfigHomeOrDefault({
					home,
					env
				}), "muse", "settings.json"),
				markerPath: ({ home, env }) => join(xdgConfigHomeOrDefault({
					home,
					env
				}), "muse"),
				format: "muse"
			}),
			defineClient({
				name: "vibe",
				registrationConnection: {
					kind: "flat",
					fields: ["url"],
					stdio: [{
						kind: "required-enum",
						field: "transport",
						values: ["stdio"]
					}, {
						kind: "present",
						field: "url"
					}]
				},
				displayName: "Mistral Vibe CLI",
				location: vibeLocation,
				format: "vibe"
			}),
			defineClient({
				name: "grok_bot",
				registrationConnection: {
					kind: "unavailable",
					reason: "Grok Bot has no supported configuration writer. Configure its MCP connection manually."
				},
				displayName: "Grok Bot",
				configPath: grokBotDirectory,
				markerPath: grokBotDirectory,
				format: "unsupported"
			})
		];
		definitions = SUPPORTED_CLIENT_DEFINITIONS;
		definitionsByName = new Map(definitions.map((definition) => [definition.name, definition]));
		clientDisplayName = (id) => definitionsByName.get(id)?.displayName ?? id;
		supportedClientDefinition = (name) => {
			const definition = definitionsByName.get(name);
			if (definition === undefined) throw new Error(`No supported client definition for ${name}`);
			return definition;
		};
		clientDeadlines = (client) => definitionsByName.get(client.name)?.deadlines ?? [];
		tccDisclaimingClientDisplayName = (name) => {
			const definitions = SUPPORTED_CLIENT_DEFINITIONS;
			return definitions.find((definition) => definition.name === name && definition.disclaimsMcpServerTccResponsibility === true)?.displayName;
		};
		clientEvidencePaths = (client) => [...new Set((client.discoveryPaths ?? [
			client.configPath,
			...client.configPaths ?? [],
			client.markerPath
		]).filter((path) => path !== undefined && path.length > 0))];
		clientOwnershipEvidencePaths = (client) => client.sharedRegistration === true ? [client.configPath, ...client.configPaths ?? []].filter((path) => path !== undefined && path.length > 0) : [];
		clientSharedRegistrationPaths = (client) => new Set([...clientOwnershipEvidencePaths(client), ...client.zcodeFallbackPath === undefined ? [] : [client.zcodeFallbackPath]]);
		resolvePath = (path, context) => {
			const resolved = typeof path === "function" ? path(context) : join(context.home, ...path);
			return typeof resolved === "string" ? ok(resolved) : resolved;
		};
		resolveLocation = (definition, context) => {
			if (definition.location !== undefined) return definition.location(context);
			const config = resolvePath(definition.configPath, context);
			if (!config.ok) return config;
			const marker = resolvePath(definition.markerPath, context);
			return marker.ok ? ok({
				configPath: config.value,
				markerPath: marker.value
			}) : marker;
		};
		layerLoadOrder = (paths, configPath) => {
			const ordered = paths.includes(configPath) ? paths : [...paths, configPath];
			return ordered.filter((path, index) => ordered.lastIndexOf(path) === index);
		};
		supportedClients = (home, platform, env = process.env, systemPaths = {}, only) => {
			const context = {
				home,
				platform,
				env,
				systemPaths
			};
			const describe = (definition) => {
				const pathErrorRow = (configPath, configPathError) => ({
					name: definition.name,
					registrationProfile: definition.registrationProfile,
					displayName: definition.displayName,
					format: definition.format,
					configPath,
					configPathError
				});
				try {
					const location = resolveLocation(definition, context);
					if (!location.ok) return {
						...pathErrorRow(location.error.path, location.error.message),
						...location.error.msixPackage === undefined ? {} : { msixPackage: location.error.msixPackage }
					};
					const { configPath, markerPath, msixPackage } = location.value;
					const kiroAgents = definition.name === "kiro" ? kiroAgentConfigurationFiles(appendCallerPath(markerPath, "agents", platform), platform) : undefined;
					if (kiroAgents !== undefined && !kiroAgents.ok) return pathErrorRow(kiroAgents.error.path, kiroAgents.error.detail);
					const userOverridePaths = definition.format === "opencode" ? openCodeUserOverridePaths(context) : [];
					return {
						name: definition.name,
						registrationProfile: definition.registrationProfile,
						displayName: definition.displayName,
						configPath,
						...userOverridePaths.length === 0 ? {} : { openCodeUserOverridePaths: userOverridePaths },
						...definition.name === "claude_code" ? { claudeCodeManaged: claudeCodeManagedPaths(context) } : {},
						...definition.name === "qwen_code" ? { qwenMcpSettings: qwenMcpPaths(context, configPath) } : {},
						...definition.geminiSettings === undefined ? {} : { geminiSettings: definition.geminiSettings(context) },
						...definition.piSettings === undefined ? {} : { piSettings: definition.piSettings(context) },
						...definition.junieSettings === undefined ? {} : { junieSettings: definition.junieSettings(context, location.value) },
						...kiroAgents?.ok === true && kiroAgents.value.length > 0 ? { configPaths: [configPath, ...kiroAgents.value] } : definition.configPaths === undefined ? {} : { configPaths: layerLoadOrder(definition.configPaths(context), configPath) },
						...definition.zcodeFallbackPath === undefined ? {} : { zcodeFallbackPath: definition.zcodeFallbackPath(context) },
						markerPath,
						...msixPackage === undefined ? {} : { msixPackage },
						...definition.quitBeforeSetup === true ? { quitBeforeSetup: true } : {},
						...definition.discoveryPaths === undefined ? {} : { discoveryPaths: definition.discoveryPaths(context) },
						...definition.registrationOwner === undefined ? {} : { registrationOwner: definition.registrationOwner },
						...definition.retiredConfigPaths === undefined ? {} : { retiredConfigPaths: definition.retiredConfigPaths(context) },
						...definition.privateProfile === true ? { privateProfile: { home } } : {},
						...definition.readOnlyLowerLayers === true ? { readOnlyLowerLayers: true } : {},
						...definition.registrationApplicability === true ? { registrationApplicability: true } : {},
						...definition.sharedRegistration === true ? { sharedRegistration: true } : {},
						format: definition.format
					};
				} catch (cause) {
					if (cause instanceof HermesClientPathError) return pathErrorRow(cause.path, cause.message);
					if (definition.name !== "pi") throw cause;
					return pathErrorRow(env.PI_CODING_AGENT_DIR ?? "", `Invalid PI_CODING_AGENT_DIR: ${errorMessage(cause)}. Repair the override before configuring Pi.`);
				}
			};
			if (only === undefined) return definitions.map(describe);
			const definition = definitionsByName.get(only);
			return definition === undefined ? [] : [describe(definition)];
		};
		resolveSupportedClients = async (home, platform, env = process.env, systemPaths = {}, resources) => {
			const context = {
				home,
				platform,
				env,
				systemPaths,
				...resources === undefined ? {} : { resources }
			};
			const rows = supportedClients(home, platform, env, systemPaths);
			return Promise.all(rows.map(async (row) => {
				const resolve = definitionsByName.get(row.name)?.layeredLocation;
				if (resolve === undefined || row.configPathError !== undefined) return row;
				const location = await resolve(context);
				return location.ok ? {
					...row,
					...location.value
				} : {
					...row,
					configPath: location.error.path,
					configPathError: location.error.message,
					...location.error.failure === undefined ? {} : { configPathFailure: location.error.failure }
				};
			}));
		};
		clientSkillDirectories = (home, clientIds, environment, platform) => {
			const unresolved = [];
			const selected = clientIds === undefined ? ["shared", ...definitions.filter(({ skillPath }) => skillPath !== undefined).map(({ name }) => name)] : clientIds.length === 0 ? ["shared"] : clientIds;
			const sharedDirectory = appendCallerPath(home, ".agents/skills", platform);
			const destinations = new Map();
			for (const client of selected) {
				const definition = definitionsByName.get(client);
				if (definition === undefined && client !== "shared") {
					unresolved.push({
						client,
						path: client,
						detail: `Unsupported skill client: ${client}`
					});
					continue;
				}
				let directory;
				try {
					const resolved = definition?.skillPath === undefined ? ok(sharedDirectory) : resolvePath(definition.skillPath, {
						home,
						platform,
						env: environment
					});
					if (!resolved.ok) {
						unresolved.push({
							client,
							path: resolved.error.path,
							detail: resolved.error.message
						});
						continue;
					}
					directory = resolved.value;
				} catch (cause) {
					if (cause instanceof HermesClientPathError) {
						unresolved.push({
							client,
							path: cause.path,
							detail: cause.message
						});
						continue;
					}
					throw cause;
				}
				if (!destinations.has(directory)) destinations.set(directory, {
					client: directory === sharedDirectory ? "shared" : client,
					directory
				});
			}
			return {
				directories: [...destinations.values()].sort((left, right) => compareUnicodeCodePoints(left.directory, right.directory)),
				unresolved
			};
		};
	})))();
}

export { DshCordisDocument, OMP_DISABLED_SERVERS_KEY, SUPPORTED_CLIENT_DEFINITIONS, admitClientConfigurationCandidate, appDataRedirection, clientConfigurationForWrite, clientConfigurationHasRequiredVersion, clientConfigurationRecordSchema, clientConfigurationServersKey, clientConfigurationSyntaxName, clientConfigurationValuesEqual, clientDeadlineAdvisories, clientDeadlines, clientDisplayName, clientEvidencePaths, clientOwnershipEvidencePaths, clientProjectConfigurationPaths, clientRegistrationCommandLookup, clientRegistrationEntry, clientRegistrationEnvironment, clientRegistrationEnvironmentDetails, clientRegistrationEnvironmentDetailsWithBudget, clientRegistrationLauncherEntry, clientRegistrationSource, clientServerForEdit, clientServerForcedEnabled, clientServerListedDisabled, clientServerPath, clientServerRowsReplace, clientSharedRegistrationPaths, clientSkillDirectories, clientWriteDialect, contributingRegistrationSource, currentUpperLayers, dshDeadlineValue, dshDocument, effectiveClientConfiguration, effectiveClientServer, fixedProjectLocation, geminiServerPolicyBlock, gooseEnvironmentField, hasProjectRegistrationContribution, init_ClientConfigurationDocument, init_ClientConfigurationFiles, init_ClientConfigurationValues, init_ClientDeadlines, init_ClientRegistrationEnvironment, init_ClientRegistrationSource, init_DshCordisPatch, init_McpRegistrationLocations, init_SupportedClientLocations, init_SupportedClients, inlineCaution, inlineRegistrationEnvironment, inlineRegistrationOrigins, inlineRegistrationOverride, inlineSources, launchedRegistrationEntry, legacyClientServerPath, manualRegistrationRemediation, mergeClientConfigurationDocuments, openCodeDisabled, parseClientConfiguration, parseGeminiMcpPolicy, planClientDeadlines, present$1 as present, projectDocumentFormat, quitBeforeSetupPrerequisite, readClientConfigurationFiles, readConfigurationFile, readConfigurationText, readEffectiveClientRegistrationConfiguration, recordedProviderSettings, registrationPersistenceDetail, registrationRecordsSetting, registrationWriteBlocker, resolveClientProjectConfiguration, resolveSupportedClients, runningClientRewriteNotice, selectKiroAgentConfigurationPath, selectedPath, serializeClientConfiguration, shadowedClientServers, supportedClientDefinition, supportedClients, tccDisclaimingClientDisplayName, throwCleanupFailure, withClientServers };