import { __esmMin, __exportAll } from "./rolldown-runtime-CMYIdR5l.js";
import { join, posix, win32 } from "node:path";
import { AnalysisCapabilityUnavailableError, AnalysisError, AnalysisInputError, AnalysisOutputError, Budget, HOST_PLATFORM, INSPECT_YARA_MATCHES_OPERATION, ProviderAdapterError, ProviderCleanupError, YARA_FILE_BYTES, analysisSettingLimit, cancelledBy, carriedReason, decodeLimit, decodeStrictUtf8, decodeUtf8PreservingBomOrNull, init_HostPlatform, init_analysisErrorBase, init_analysisErrorCore, init_analysisSettingDefinitions, init_budget, init_parseFailure, init_providerAdapterError, init_providerCleanupError, init_strictUtf8, init_yaraMatches, inspectYaraMatchesInputSchema, isHostLimitFailure, isStrictUtf8, primaryAnalysisError, strictUtf8Decoder, yaraFileBytesLimit, yaraMatchesSchema } from "./cliOutput-BEhRRYpR.js";
import { absoluteCallerPath, analysisErrorWithCleanupDependencies, init_analysisErrorCleanup, init_callerPath, isQualifiedCallerPath } from "./peSectionHeader-DEa34S86.js";
import { err, init_result, ok } from "./cliBuiltinArguments-0yBMiUKC.js";
import { randomUUID } from "node:crypto";
import { open } from "node:fs/promises";
import { Writable } from "node:stream";
import { getManyValues, isMany, none } from "stream-chain/defs.js";
import { jsonParser } from "stream-json/core/parser.js";
import { init_snapshotEnvironment, snapshotEnvironment } from "./snapshotEnvironment-B12-ZiB4.js";
import { init_parseFailureAnalysisError, parseLimitConstraint } from "./zstandardFrameAllowance-mH_4UiF7.js";
import { AnalysisCleanupLease, ArtifactReaderFailure, ArtifactResourceScope, artifactFilePrimaryFacts, assertArtifactReadActive, assertStableArtifactState, closeArtifactScope, completedStableArtifactObservation, completedStableArtifactStream, init_AnalysisCleanupLease, init_ArtifactFileOperation, init_ArtifactReader, init_ArtifactResourceScope, init_StableArtifactFailure, init_StableArtifactObservation, init_readStableArtifact, init_resources, projectStableArtifactFailure, streamStableArtifact, withArtifactFileHandle } from "./resources-CK9M-Lve.js";
import { RuntimeControlUnavailableError, init_runtimeControlUnavailableError, runtimeControlCapabilityError } from "./WindowsNativeLoader-CycqjUDZ.js";
import { PrivateRuntimeRoot, init_PrivateRuntimeRoot } from "./PrivateRuntimeRoot-Dm5ZoI5F.js";
import { init_executableSearch, posixPathCandidates } from "./executableSearch-Bv95dwDS.js";
import { init_regularFileProbe, isExecutableFileSync } from "./regularFileProbe-Dfse1dUY.js";
import { init_analysisSettings, launchAnalysisSetting } from "./analysisSettings-B1wNPwo8.js";
import { analysisErrorWithCancellation, init_analysisErrorCancellation } from "./analysisErrorCancellation-DcM_k8HB.js";
import { describeLaunchFailure, init_launchFailure } from "./ProviderDeadline-Cp2LTS8R.js";
import { contractNamed, init_contractCliDescription } from "./contractCliDescription-BFMBbdJK.js";
import { init_kubernetesAuditRecord, isTokenizerDepth } from "./kubernetesAuditRecord-BaKhLsbh.js";
import { classifyProviderFailure, classifyProviderOutcome, init_classifyProviderFailure, init_classifyProviderOutcome, init_offlineArtifactFailure, offlineArtifactFailureDialect } from "./classifyProviderFailure-NQTOGf6q.js";
import { OwnedCommandFailure, init_OwnedCommand, init_ProviderOutcome, prepareOwnedCommand, providerOutcomeOf, runOwnedCommand } from "./ProviderOutcome-CSIPAJCL.js";
import { init_contractCommand, registerContractCommand } from "./contractCommand-C1qUVBgI.js";
import { completeProviderEvidence, init_ProviderOperationExecution, retainCompletedArtifactEvidence } from "./ProviderOperationExecution-Cwi8DbWR.js";
import { init_contractCommandRunners, inspectWithService } from "./contractCommandRunners-BDMjRzE2.js";
import { init_toolSetupRemediation, toolSetupRemediation } from "./toolSetupRemediation-BGPgbSs3.js";
import { capturedProviderOutput, init_capturedProviderOutput } from "./capturedProviderOutput-oyZYtGFH.js";
import { init_OwnedCommandCleanup, projectArtifactCommandFailure, retainProcessInspectionCleanup } from "./OwnedCommandCleanup-SklB7rfJ.js";
import { callerAnalysisParameters, init_AnalysisInput, parseAnalysisInput } from "./AnalysisInput-BxKJ972F.js";
import { init_resolveWindowsProviderExecutable, resolveWindowsProviderExecutable } from "./resolveWindowsProviderExecutable-09c3JnYg.js";
import { ArtifactProviderService, init_ArtifactProviderService } from "./ArtifactProviderService-I_2jdcvV.js";
import { init_privateWorkspaceFailure, privateWorkspaceFailure } from "./privateWorkspaceFailure-BZNsnf68.js";
import { init_observedFileEvidence, observedFileEvidence } from "./observedFileEvidence-BEFRzJs_.js";
import { YARA_TOOL_CONTRACTS, init_yaraToolContracts } from "./yaraToolContracts-DodrxO_6.js";

// dist/config/yaraScanLimits.js
var SETTINGS, resolveYaraScanSettings;
function init_yaraScanLimits() {
	return (init_yaraScanLimits = __esmMin((() => {
		init_analysisSettings();
		init_result();
		SETTINGS = {
			max_matches: "yara.max_matches",
			max_output_bytes: "yara.max_output_bytes",
			command_timeout_ms: "yara.command_timeout_ms"
		};
		resolveYaraScanSettings = (request, environment, settings) => {
			const overrides = settings?.().overrides;
			const resolved = {};
			for (const parameter of Object.keys(SETTINGS)) {
				const setting = SETTINGS[parameter];
				const requested = request[parameter];
				const override = overrides?.[setting];
				if (requested !== undefined) {
					resolved[parameter] = {
						value: requested,
						source: "request"
					};
					continue;
				}
				if (override !== undefined) {
					resolved[parameter] = {
						value: override,
						source: "runtime"
					};
					continue;
				}
				const launch = launchAnalysisSetting(setting, environment);
				if (!launch.ok) return err(launch.error);
				resolved[parameter] = {
					value: launch.value.value,
					source: launch.value.source
				};
			}
			return ok(resolved);
		};
	})))();
}

// dist/application/yara/YaraMatchesService.js
var OPERATION$1, YaraMatchesService, validReport;
function init_YaraMatchesService() {
	return (init_YaraMatchesService = __esmMin((() => {
		init_ArtifactProviderService();
		init_yaraScanLimits();
		init_analysisErrorCore();
		init_result();
		init_yaraMatches();
		init_AnalysisInput();
		init_observedFileEvidence();
		init_ProviderOperationExecution();
		OPERATION$1 = INSPECT_YARA_MATCHES_OPERATION;
		YaraMatchesService = class extends ArtifactProviderService {
			environment;
			settings;
			constructor(provider, environment, settings) {
				super(provider);
				this.environment = environment;
				this.settings = settings;
			}
			async inspect(rawInput, options) {
				const input = parseAnalysisInput(OPERATION$1, rawInput, inspectYaraMatchesInputSchema, options?.signal);
				if (!input.ok) return input;
				const settings = resolveYaraScanSettings(input.value, this.environment, this.settings);
				if (!settings.ok) return settings;
				const parameters = callerAnalysisParameters(rawInput)(input.value);
				const buildEvidence = (report) => observedFileEvidence(report, this.provider.evidenceProvider(report.implementation), OPERATION$1, parameters, report.rule_files.map(({ path }) => ({
					kind: "artifact-path",
					path
				})));
				const inspected = await this.provider.inspect({
					input: input.value,
					settings: settings.value
				}, options);
				if (!inspected.ok) {
					const partial = yaraMatchesSchema.safeParse(inspected.error.partialObservation);
					if (partial.success && validReport(partial.data, input.value, settings.value)) retainCompletedArtifactEvidence(inspected.error, buildEvidence(partial.data));
					return inspected;
				}
				const report = yaraMatchesSchema.safeParse(inspected.value);
				if (!report.success || !validReport(report.data, input.value, settings.value)) return err(new AnalysisOutputError(OPERATION$1, "yara provider returned malformed output or changed the selected file identity."));
				return completeProviderEvidence(buildEvidence(report.data), options?.signal);
			}
		};
		validReport = (report, input, settings) => {
			const listed = report.matches.reduce((total, match) => total + match.strings.length, 0);
			const counted = report.matches.reduce((total, match) => total + match.string_match_count, 0);
			return report.artifact.path === input.path && JSON.stringify(report.rule_files.map(({ path }) => path)) === JSON.stringify(input.rule_paths) && report.fast_scan === (input.fast_scan === true) && JSON.stringify(report.limits) === JSON.stringify({
				...settings,
				max_file_bytes: input.max_file_bytes ?? YARA_FILE_BYTES.default_value
			}) && report.coverage.matched_rules === report.matches.length && report.coverage.listed_string_matches === listed && report.coverage.string_matches === counted && listed <= settings.max_matches.value && report.coverage.status === (listed < counted ? "partial" : "complete");
		};
	})))();
}

// dist/yara/YaraProviderIdentity.js
var YARA_PROVIDER_IDENTITY, YARA_IMPLEMENTATION_IDENTITIES, YARA_COMMAND_SETTING, YARA_DEFAULT_COMMANDS, yaraImplementationOf, YARA_COMMAND_REMEDIATION;
function init_YaraProviderIdentity() {
	return (init_YaraProviderIdentity = __esmMin((() => {
		init_toolSetupRemediation();
		YARA_PROVIDER_IDENTITY = {
			id: "yara.command",
			name: "yara command",
			version: null
		};
		YARA_IMPLEMENTATION_IDENTITIES = {
			yara: YARA_PROVIDER_IDENTITY,
			"yara-x": {
				id: YARA_PROVIDER_IDENTITY.id,
				name: "YARA-X yr command",
				version: null
			}
		};
		YARA_COMMAND_SETTING = "REA_YARA_COMMAND";
		YARA_DEFAULT_COMMANDS = ["yara", "yr"];
		yaraImplementationOf = (command, platform) => {
			if (platform !== "win32") return posix.basename(command) === "yr" ? "yara-x" : "yara";
			const { name } = win32.parse(command);
			return name.toLowerCase() === "yr" ? "yara-x" : "yara";
		};
		YARA_COMMAND_REMEDIATION = toolSetupRemediation("yara", "Install YARA-X (on macOS with Homebrew: brew install yara-x) or YARA 4.x, then make its yr or yara command available on PATH, or set REA_YARA_COMMAND to the executable; an executable named yr runs as YARA-X. REA does not install YARA or download rules. Other tools remain available.");
	})))();
}

// dist/yara/YaraOutput.js
var NEWLINE, RULE_PREFIX, STRING_LINE, IDENTIFIER, DECIMAL, safeInteger, integerMeta, META_ESCAPES, META_OCTAL_ESCAPE, decodeMetaString, metaValue, parseYaraMeta, YaraMatchOutputParser, yaraMatchOutputSink, RULE_DIAGNOSTIC_PREFIX, LEVELS, LOCATION$1, OPEN_ERROR, BARE_WARNING, locations, yaraCompileErrorKind, parseYaraDiagnostics;
function init_YaraOutput() {
	return (init_YaraOutput = __esmMin((() => {
		init_budget();
		init_strictUtf8();
		init_result();
		NEWLINE = 10;
		RULE_PREFIX = /^([A-Za-z_][A-Za-z0-9_]*) \[([A-Za-z0-9_,]*)\] \[(.*)\]$/su;
		STRING_LINE = /^0x([0-9a-f]+):(\d+):(\$[A-Za-z0-9_]*): (.*)$/su;
		IDENTIFIER = /^[A-Za-z_][A-Za-z0-9_]*$/u;
		DECIMAL = /^-?\d+$/u;
		safeInteger = (text, radix) => {
			const value = BigInt(radix === 16 ? `0x${text}` : text);
			return value <= BigInt(Number.MAX_SAFE_INTEGER) ? Number(value) : undefined;
		};
		integerMeta = (identifier, token) => {
			const magnitude = safeInteger(token.replace(/^-/u, ""), 10);
			return {
				identifier,
				type: "integer",
				value: magnitude === undefined ? token : token.startsWith("-") ? -magnitude : magnitude
			};
		};
		META_ESCAPES = {
			"\"": 34,
			"'": 39,
			"\\": 92,
			a: 7,
			b: 8,
			t: 9,
			n: 10,
			v: 11,
			f: 12,
			r: 13
		};
		META_OCTAL_ESCAPE = /^[0-3][0-7]{2}/u;
		decodeMetaString = (text, start) => {
			const bytes = [];
			let index = start;
			while (index < text.length) {
				const char = text[index];
				if (char === "\"") return {
					bytes: Buffer.from(bytes),
					end: index + 1
				};
				if (char !== "\\") {
					bytes.push(char.charCodeAt(0));
					index += 1;
					continue;
				}
				const next = text[index + 1];
				const simple = next === undefined ? undefined : META_ESCAPES[next];
				if (simple !== undefined) {
					bytes.push(simple);
					index += 2;
					continue;
				}
				const octal = META_OCTAL_ESCAPE.exec(text.slice(index + 1, index + 4))?.[0];
				if (octal === undefined) return `unknown escape \\${next ?? ""} in a meta string`;
				bytes.push(Number.parseInt(octal, 8));
				index += 1 + octal.length;
			}
			return "unterminated meta string";
		};
		metaValue = (identifier, bytes) => isStrictUtf8(bytes) ? {
			identifier,
			type: "string",
			value: decodeStrictUtf8(bytes, "preserve")
		} : {
			identifier,
			type: "bytes",
			value: bytes.toString("hex")
		};
		parseYaraMeta = (text) => {
			const meta = [];
			let index = 0;
			while (index < text.length) {
				const equals = text.indexOf("=", index);
				if (equals === -1) return "meta entry without a value";
				const identifier = text.slice(index, equals).trimEnd();
				if (!IDENTIFIER.test(identifier)) return `invalid meta identifier ${JSON.stringify(identifier)}`;
				let cursor = equals + 1;
				if (text[cursor] === "\"") {
					const decoded = decodeMetaString(text, cursor + 1);
					if (typeof decoded === "string") return decoded;
					meta.push(metaValue(identifier, decoded.bytes));
					cursor = decoded.end;
				} else {
					const comma = text.indexOf(",", cursor);
					const token = text.slice(cursor, comma === -1 ? text.length : comma);
					if (token === "true" || token === "false") meta.push({
						identifier,
						type: "boolean",
						value: token === "true"
					});
					else if (DECIMAL.test(token)) meta.push(integerMeta(identifier, token));
					else return `invalid meta value ${JSON.stringify(token)}`;
					cursor += token.length;
				}
				if (cursor === text.length) break;
				if (text[cursor] !== ",") return "meta entries are not comma separated";
				index = cursor + 1;
			}
			return meta;
		};
		YaraMatchOutputParser = class {
			#suffix;
			#listing;
			#pending = [];
			#matches = [];
			#open;
			#line = 0;
			#stringMatches = 0;
			#failure;
			constructor(scannedPath, maxListed) {
				this.#suffix = Buffer.from(` ${scannedPath}`, "utf8");
				this.#listing = new Budget(maxListed);
			}
			/** Accept one stdout chunk; a grammar failure is kept, never thrown. */
			push(chunk) {
				if (this.#failure !== undefined) return;
				let start = 0;
				for (let newline = chunk.indexOf(NEWLINE, start); newline !== -1; newline = chunk.indexOf(NEWLINE, start)) {
					this.#pending.push(chunk.subarray(start, newline));
					const line = Buffer.concat(this.#pending);
					this.#pending.length = 0;
					start = newline + 1;
					this.#parseLine(line);
					if (this.#failure !== undefined) return;
				}
				if (start < chunk.length) this.#pending.push(Buffer.from(chunk.subarray(start)));
			}
			/** The parsed matches once stdout has ended. */
			finish() {
				if (this.#failure !== undefined) return err(this.#failure);
				if (this.#pending.some((part) => part.length > 0)) return err({
					line: this.#line + 1,
					reason: "stdout ended inside a line"
				});
				this.#close();
				return ok({
					matches: this.#matches,
					stringMatches: this.#stringMatches,
					listedStringMatches: this.#listing.used
				});
			}
			#parseLine(raw) {
				this.#line += 1;
				const line = raw.at(-1) === 13 ? raw.subarray(0, -1) : raw;
				const fail = (reason) => {
					this.#failure = {
						line: this.#line,
						reason
					};
				};
				if (line.subarray(0, 2).toString("latin1") === "0x") {
					const parsed = STRING_LINE.exec(line.toString("latin1"));
					if (parsed === null) return fail("malformed string match line");
					if (this.#open === undefined) return fail("string match line before any rule line");
					const offset = safeInteger(parsed[1], 16);
					const length = safeInteger(parsed[2], 10);
					if (offset === undefined || length === undefined) return fail("string match offset or length exceeds the safe range");
					this.#open.stringMatchCount += 1;
					this.#stringMatches += 1;
					if (this.#listing.tryCharge(1)) this.#open.strings.push({
						identifier: parsed[3],
						file_offset: offset,
						length,
						data: parsed[4]
					});
					return;
				}
				if (line.length <= this.#suffix.length || !line.subarray(line.length - this.#suffix.length).equals(this.#suffix)) return fail("rule line does not name the scanned file");
				const prefix = line.subarray(0, line.length - this.#suffix.length).toString("latin1");
				const parsed = RULE_PREFIX.exec(prefix);
				if (parsed === null) return fail("malformed rule line");
				const meta = parseYaraMeta(parsed[3]);
				if (typeof meta === "string") return fail(meta);
				this.#close();
				this.#open = {
					rule: parsed[1],
					tags: parsed[2] === "" ? [] : parsed[2].split(","),
					meta,
					strings: [],
					stringMatchCount: 0
				};
			}
			#close() {
				if (this.#open === undefined) return;
				const { rule, tags, meta, strings, stringMatchCount } = this.#open;
				this.#matches.push({
					rule,
					tags,
					meta,
					string_match_count: stringMatchCount,
					strings
				});
				this.#open = undefined;
			}
		};
		yaraMatchOutputSink = (parser) => new Writable({ write(chunk, _encoding, callback) {
			parser.push(chunk);
			callback();
		} });
		RULE_DIAGNOSTIC_PREFIX = /^(error|warning): rule "([^"]*)" in /u;
		LEVELS = ["error", "warning"];
		LOCATION$1 = /\((\d+)\): /gu;
		OPEN_ERROR = /^error: could not open file: (.+)$/u;
		BARE_WARNING = /^warning: .+$/u;
		locations = (text, sources) => {
			const all = [];
			for (const match of text.matchAll(LOCATION$1)) {
				if (match.index === 0) continue;
				all.push({
					source: text.slice(0, match.index),
					line: Number(match[1]),
					rest: text.slice(match.index + match[0].length)
				});
			}
			const given = all.filter((candidate) => sources.includes(candidate.source));
			return given.length > 0 ? given.slice(0, 1) : all;
		};
		yaraCompileErrorKind = (message) => message.startsWith("syntax error") ? "syntax" : /^(?:undefined (?:identifier|string) |unknown module )/u.test(message) ? "undefined" : message.startsWith("duplicated ") ? "duplicate" : "other";
		parseYaraDiagnostics = (stderr, scannedPath, ruleSources = []) => {
			const scanError = `error scanning ${scannedPath}: `;
			const warnings = [];
			const compileErrors = [];
			const scanErrors = [];
			const unrecognized = [];
			const record = (level, rule, candidates, whole, raw) => {
				if (level === "warning") {
					warnings.push(raw);
					return;
				}
				const only = candidates.length === 1 ? candidates[0] : undefined;
				const kinds = new Set(candidates.map(({ message }) => yaraCompileErrorKind(message)));
				compileErrors.push(only === undefined ? {
					kind: kinds.size === 1 ? [...kinds][0] : "other",
					source: null,
					line: null,
					rule,
					message: whole
				} : {
					kind: yaraCompileErrorKind(only.message),
					source: only.located.source,
					line: only.located.line,
					rule,
					message: only.message
				});
			};
			const parse = (line) => {
				const ruled = RULE_DIAGNOSTIC_PREFIX.exec(line);
				if (ruled !== null) {
					const text = line.slice(ruled[0].length);
					const candidates = locations(text, ruleSources).filter(({ rest }) => rest !== "").map((located) => ({
						located,
						message: located.rest
					}));
					if (candidates.length === 0) return false;
					record(ruled[1], ruled[2], candidates, text, line);
					return true;
				}
				const candidates = locations(line, ruleSources).flatMap((located) => {
					const level = LEVELS.find((candidate) => located.rest.startsWith(`${candidate}: `));
					const message = level === undefined ? "" : located.rest.slice(level.length + 2);
					return level === undefined || message === "" ? [] : [{
						located,
						level,
						message
					}];
				});
				if (candidates.length === 0) return false;
				const level = candidates.some(({ level }) => level === "error") ? "error" : "warning";
				record(level, null, candidates, line, line);
				return true;
			};
			for (const raw of stderr.split("\n")) {
				const line = raw.endsWith("\r") ? raw.slice(0, -1) : raw;
				if (line.trim() === "") continue;
				let match;
				if (line.startsWith(scanError) && line.length > scanError.length) scanErrors.push({
					path: scannedPath,
					reason: line.slice(scanError.length)
				});
				else if (parse(line)) continue;
				else if ((match = OPEN_ERROR.exec(line)) !== null) compileErrors.push({
					kind: "unreadable_file",
					source: match[1],
					line: null,
					rule: null,
					message: "could not open file"
				});
				else if (BARE_WARNING.test(line)) warnings.push(line);
				else unrecognized.push(line);
			}
			return {
				warnings,
				compileErrors,
				scanErrors,
				unrecognized
			};
		};
	})))();
}

// dist/yara/YaraXOutput.js
var YARA_X_PRINTED_MATCH_BYTES, RECORD_DEPTH, PATTERN_IDENTIFIER, UNSIGNED, SIGNED, TRUNCATION, SIMPLE_ESCAPES, HEX_ESCAPE, yaraXMatchLength, JsonNumber, RecordFailure, fail, yaraXMeta, PATTERN_KEYS, yaraXPattern, YaraXMatchOutputParser, HEADER, CONTINUATION, LOCATION, PRIMARY_LABEL, SUMMARY, OPEN_FAILURE, yaraXCompileErrorKind, rustDebugQuoted, parseYaraXDiagnostics;
function init_YaraXOutput() {
	return (init_YaraXOutput = __esmMin((() => {
		init_budget();
		init_kubernetesAuditRecord();
		init_parseFailure();
		init_strictUtf8();
		init_result();
		init_YaraOutput();
		YARA_X_PRINTED_MATCH_BYTES = 512;
		RECORD_DEPTH = 6;
		PATTERN_IDENTIFIER = /^\$[A-Za-z0-9_]*$/u;
		UNSIGNED = /^\d+$/u;
		SIGNED = /^-?\d+$/u;
		TRUNCATION = /^ \.\.\. ([1-9]\d*) more bytes$/u;
		SIMPLE_ESCAPES = new Set([
			"t",
			"r",
			"n",
			"\\",
			"'",
			"\""
		]);
		HEX_ESCAPE = /^x[0-9a-f]{2}/u;
		yaraXMatchLength = (text, limit) => {
			let bytes = 0;
			let index = 0;
			while (index < text.length && bytes < limit) {
				const char = text[index];
				if (char === "\\") {
					const next = text[index + 1] ?? "";
					if (SIMPLE_ESCAPES.has(next)) index += 2;
					else if (HEX_ESCAPE.test(text.slice(index + 1, index + 4))) index += 4;
					else return `unknown escape \\${next} in match data`;
				} else if (char >= " " && char <= "~" && char !== "\"" && char !== "'") index += 1;
				else return "match data holds a character escape_ascii escapes";
				bytes += 1;
			}
			if (index === text.length) return bytes;
			const more = TRUNCATION.exec(text.slice(index))?.[1];
			if (more === undefined) return "match data is longer than the printed limit";
			const remaining = safeInteger(more, 10);
			return remaining === undefined || remaining > Number.MAX_SAFE_INTEGER - limit ? "match length exceeds the safe range" : limit + remaining;
		};
		JsonNumber = class {
			text;
			constructor(text) {
				this.text = text;
			}
		};
		RecordFailure = class extends Error {};
		fail = (reason) => {
			throw new RecordFailure(reason);
		};
		yaraXMeta = (pair) => {
			if (!Array.isArray(pair) || pair.length !== 2) fail("meta entry is not a pair");
			const [identifier, value] = pair;
			if (typeof identifier !== "string" || !IDENTIFIER.test(identifier)) return fail(`invalid meta identifier ${JSON.stringify(identifier)}`);
			if (typeof value === "string") return {
				identifier,
				type: "string",
				value
			};
			if (typeof value === "boolean") return {
				identifier,
				type: "boolean",
				value
			};
			if (value instanceof JsonNumber) {
				if (SIGNED.test(value.text)) return integerMeta(identifier, value.text);
				const float = Number(value.text);
				return Number.isFinite(float) ? {
					identifier,
					type: "float",
					value: float
				} : fail(`invalid meta number ${value.text}`);
			}
			if (Array.isArray(value) && value.every((byte) => byte instanceof JsonNumber && UNSIGNED.test(byte.text) && Number(byte.text) <= 255)) return metaValue(identifier, Buffer.from(value.map((byte) => Number(byte.text))));
			return fail(`invalid value of meta ${identifier}`);
		};
		PATTERN_KEYS = new Set([
			"identifier",
			"offset",
			"match",
			"xor_key",
			"plaintext"
		]);
		yaraXPattern = (value) => {
			if (!(value instanceof Map)) return fail("pattern match is not an object");
			for (const key of value.keys()) if (!PATTERN_KEYS.has(key)) fail(`unknown pattern match field ${JSON.stringify(key)}`);
			const identifier = value.get("identifier");
			const offset = value.get("offset");
			const data = value.get("match");
			if (typeof identifier !== "string" || !PATTERN_IDENTIFIER.test(identifier)) return fail("pattern match has no valid identifier");
			if (!(offset instanceof JsonNumber) || !UNSIGNED.test(offset.text)) return fail("pattern match offset is not a non-negative integer");
			const fileOffset = safeInteger(offset.text, 10);
			if (fileOffset === undefined) return fail("pattern match offset exceeds the safe range");
			if (typeof data !== "string") return fail("pattern match has no match text");
			const xorKey = value.get("xor_key");
			if (xorKey !== undefined && !(xorKey instanceof JsonNumber && UNSIGNED.test(xorKey.text) && Number(xorKey.text) <= 255)) fail("pattern match xor_key is not a byte");
			const plaintext = value.get("plaintext");
			if (plaintext !== undefined && typeof plaintext !== "string") fail("pattern match plaintext is not text");
			const length = yaraXMatchLength(data, 512);
			if (typeof length === "string") return fail(length);
			return {
				identifier,
				file_offset: fileOffset,
				length,
				data
			};
		};
		YaraXMatchOutputParser = class {
			scannedPath;
			#listing;
			#decoder = strictUtf8Decoder("preserve");
			#tokens = jsonParser({
				packKeys: true,
				packStrings: true,
				packNumbers: true,
				streamValues: false,
				jsonStreaming: true,
				maxDepth: RECORD_DEPTH
			});
			#frames = [];
			#matches = [];
			#records = 0;
			#stringMatches = 0;
			#failure;
			constructor(scannedPath, maxListed) {
				this.scannedPath = scannedPath;
				this.#listing = new Budget(maxListed);
			}
			push(chunk) {
				if (this.#failure !== undefined) return;
				let text;
				try {
					text = this.#decoder.decode(chunk, { stream: true });
				} catch {
					this.#fail("stdout is not valid UTF-8");
					return;
				}
				this.#feed(text);
			}
			finish() {
				if (this.#failure === undefined) {
					try {
						this.#feed(this.#decoder.decode());
					} catch {
						this.#fail("stdout is not valid UTF-8");
					}
				}
				if (this.#frames.length > 0) this.#fail("stdout ended inside a record");
				this.#feed(none);
				if (this.#failure !== undefined) return err(this.#failure);
				return ok({
					matches: this.#matches,
					stringMatches: this.#stringMatches,
					listedStringMatches: this.#listing.used
				});
			}
			#fail(reason) {
				this.#failure ??= {
					line: this.#records + 1,
					reason
				};
			}
			#feed(chunk) {
				if (this.#failure !== undefined) return;
				try {
					const produced = this.#tokens(chunk);
					if (isMany(produced)) for (const token of getManyValues(produced)) this.#token(token);
				} catch (cause) {
					if (isHostLimitFailure(cause)) throw cause;
					if (cause instanceof RecordFailure) this.#fail(cause.message);
					else if (isTokenizerDepth(cause)) this.#fail("a record nests deeper than yr writes");
					else this.#fail("stdout is not a sequence of JSON records");
				}
			}
			#token(token) {
				const top = this.#frames.at(-1);
				switch (token.name) {
					case "startObject":
						if (top === undefined) {
							if (this.#records > 0) fail("more than one record for the scanned file");
							this.#frames.push({
								kind: "record",
								rules: false
							});
						} else if (top.kind === "rules") this.#frames.push({
							kind: "rule",
							fields: {
								strings: false,
								listed: [],
								count: 0
							}
						});
						else this.#frames.push({
							kind: "object",
							value: new Map()
						});
						return;
					case "startArray":
						if (top?.kind === "record" && top.key === "rules") {
							if (top.rules) fail("duplicate record field rules");
							top.rules = true;
							top.key = undefined;
							this.#frames.push({ kind: "rules" });
						} else if (top?.kind === "rule" && top.key === "strings") {
							if (top.fields.strings) fail("duplicate rule field strings");
							top.fields.strings = true;
							top.key = undefined;
							this.#frames.push({
								kind: "patterns",
								rule: top.fields
							});
						} else if (top === undefined) fail("a record is not an object");
						else this.#frames.push({
							kind: "array",
							value: []
						});
						return;
					case "keyValue":
						if (top?.kind === "object") {
							if (top.value.has(token.value)) fail(`duplicate field ${JSON.stringify(token.value)}`);
						}
						if (top?.kind === "record" || top?.kind === "rule" || top?.kind === "object") top.key = token.value;
						return;
					case "endObject":
					case "endArray": {
						this.#frames.pop();
						if (top?.kind === "record") this.#endRecord(top);
						else if (top?.kind === "rule") this.#endRule(top.fields);
						else if (top?.kind === "object" || top?.kind === "array") this.#value(top.value);
						return;
					}
					case "stringValue":
						this.#value(token.value);
						return;
					case "numberValue":
						this.#value(new JsonNumber(token.value));
						return;
					case "trueValue":
					case "falseValue":
						this.#value(token.value);
						return;
					case "nullValue":
						this.#value(null);
						return;
					default: return;
				}
			}
			/** A completed value inside the innermost open container. */
			#value(value) {
				const top = this.#frames.at(-1);
				if (top === undefined) return fail("a record is not an object");
				switch (top.kind) {
					case "record": {
						const key = top.key;
						top.key = undefined;
						if (key !== "path") fail(`unknown record field ${JSON.stringify(key)}`);
						if (top.path !== undefined) fail("duplicate record field path");
						if (typeof value !== "string") fail("record path is not text");
						top.path = value;
						return;
					}
					case "rules": return fail("a rule is not an object");
					case "rule": {
						const key = top.key;
						top.key = undefined;
						this.#ruleField(top.fields, key, value);
						return;
					}
					case "patterns":
						this.#pattern(top.rule, value);
						return;
					case "object":
						top.value.set(top.key, value);
						top.key = undefined;
						return;
					case "array":
						top.value.push(value);
						return;
				}
			}
			#ruleField(fields, key, value) {
				switch (key) {
					case "identifier":
						if (fields.identifier !== undefined) fail("duplicate rule field identifier");
						if (typeof value !== "string" || !IDENTIFIER.test(value)) fail("rule identifier is not an identifier");
						fields.identifier = value;
						return;
					case "meta":
						if (fields.meta !== undefined) fail("duplicate rule field meta");
						if (!Array.isArray(value)) fail("rule meta is not a list");
						fields.meta = value.map(yaraXMeta);
						return;
					case "tags":
						if (fields.tags !== undefined) fail("duplicate rule field tags");
						if (!Array.isArray(value) || !value.every((tag) => typeof tag === "string" && IDENTIFIER.test(tag))) fail("rule tags are not identifiers");
						fields.tags = value;
						return;
					default: fail(`unknown rule field ${JSON.stringify(key)}`);
				}
			}
			#pattern(rule, value) {
				const match = yaraXPattern(value);
				rule.count += 1;
				this.#stringMatches += 1;
				if (this.#listing.tryCharge(1)) rule.listed.push(match);
			}
			#endRule(fields) {
				const { identifier, meta, tags } = fields;
				if (identifier === undefined || meta === undefined || tags === undefined || !fields.strings) return fail("rule lacks identifier, meta, tags or strings");
				this.#matches.push({
					rule: identifier,
					tags,
					meta,
					string_match_count: fields.count,
					strings: fields.listed
				});
			}
			#endRecord(record) {
				if (record.path !== this.scannedPath) fail("record does not name the scanned file");
				if (!record.rules) fail("record has no rules");
				this.#records += 1;
			}
		};
		HEADER = /^(error|warning)(?:\[([A-Za-z0-9_]+)\])?: (.*)$/u;
		CONTINUATION = /^(?:\s|\d+\s*\||\.\.\.)/u;
		LOCATION = /^\s*--> (.+):(\d+):(\d+)$/u;
		PRIMARY_LABEL = /^\s*\|[\s|_]*\^+ ?(.*)$/u;
		SUMMARY = /^\d+ error\(s\) found$/u;
		OPEN_FAILURE = /^(?:can't open|can not read) `(.+)`: (.+)$/u;
		yaraXCompileErrorKind = (title) => title.startsWith("syntax error") ? "syntax" : /^unknown (?:identifier|module|pattern|field or method) `/u.test(title) ? "undefined" : /^duplicate (?:rule|tag|pattern) `/u.test(title) ? "duplicate" : "other";
		rustDebugQuoted = (path) => `"${[...path].map((char) => {
			switch (char) {
				case "\\": return "\\\\";
				case "\"": return "\\\"";
				case "	": return "\\t";
				case "\r": return "\\r";
				case "\n": return "\\n";
				case "\0": return "\\0";
				default: {
					const code = char.codePointAt(0);
					return code < 32 || code === 127 ? `\\u{${code.toString(16)}}` : char;
				}
			}
		}).join("")}"`;
		parseYaraXDiagnostics = (stderr, scannedPath) => {
			const scanError = `scanning ${rustDebugQuoted(scannedPath)}: `;
			const warnings = [];
			const compileErrors = [];
			const scanErrors = [];
			const unrecognized = [];
			const reportedErrors = [];
			const blocks = [];
			for (const raw of stderr.split("\n")) {
				const line = raw.endsWith("\r") ? raw.slice(0, -1) : raw;
				if (line.trim() === "") continue;
				const current = blocks.at(-1);
				if (HEADER.test(line)) blocks.push([line]);
				else if (current !== undefined && CONTINUATION.test(line)) current.push(line);
				else unrecognized.push(line);
			}
			for (const block of blocks) {
				const text = block.join("\n");
				const [, level, code, title] = HEADER.exec(block[0]);
				if (level === "warning") {
					warnings.push(text);
					continue;
				}
				reportedErrors.push(text);
				if (code !== undefined) {
					const location = block.map((line) => LOCATION.exec(line)).find((match) => match !== null);
					const label = block.slice(1).map((line) => PRIMARY_LABEL.exec(line)?.[1]).find((match) => match !== undefined && match !== "");
					compileErrors.push({
						kind: yaraXCompileErrorKind(title),
						source: location?.[1] ?? null,
						line: location === undefined ? null : Number(location[2]),
						rule: null,
						message: label === undefined ? title : `${title}: ${label}`
					});
					continue;
				}
				if (block.length === 1 && SUMMARY.test(title)) continue;
				const opened = block.length === 1 ? OPEN_FAILURE.exec(title) : null;
				if (opened !== null) {
					compileErrors.push({
						kind: "unreadable_file",
						source: opened[1],
						line: null,
						rule: null,
						message: opened[2]
					});
					continue;
				}
				if (block.length === 1 && title.startsWith(scanError) && title.length > scanError.length) {
					scanErrors.push({
						path: scannedPath,
						reason: title.slice(scanError.length)
					});
					continue;
				}
				unrecognized.push(...block);
			}
			return {
				warnings,
				compileErrors,
				scanErrors,
				unrecognized,
				reportedErrors
			};
		};
	})))();
}

// dist/yara/YaraRuleIncludes.js
var MAX_RETAINED_DIRECTIVES, MAX_RETAINED_PATH_BYTES, LF, CR, SPACE, TAB, QUOTE, SLASH, STAR, BACKSLASH, DOT, isLetter, isDigit, isOctDigit, isHexDigit, isIdentifierChar, isStringIdentifierPrefix, INCLUDE, decodePath, createYaraIncludeScanner;
function init_YaraRuleIncludes() {
	return (init_YaraRuleIncludes = __esmMin((() => {
		init_strictUtf8();
		MAX_RETAINED_DIRECTIVES = 32;
		MAX_RETAINED_PATH_BYTES = 1024;
		LF = 10;
		CR = 13;
		SPACE = 32;
		TAB = 9;
		QUOTE = 34;
		SLASH = 47;
		STAR = 42;
		BACKSLASH = 92;
		DOT = 46;
		isLetter = (byte) => byte >= 65 && byte <= 90 || byte >= 97 && byte <= 122;
		isDigit = (byte) => byte >= 48 && byte <= 57;
		isOctDigit = (byte) => byte >= 48 && byte <= 55;
		isHexDigit = (byte) => isDigit(byte) || byte >= 65 && byte <= 70 || byte >= 97 && byte <= 102;
		isIdentifierChar = (byte) => isLetter(byte) || isDigit(byte) || byte === 95;
		isStringIdentifierPrefix = (byte) => byte === 36 || byte === 35 || byte === 64 || byte === 33;
		INCLUDE = [
			105,
			110,
			99,
			108,
			117,
			100,
			101
		];
		decodePath = (bytes) => decodeUtf8PreservingBomOrNull(Uint8Array.from(bytes));
		createYaraIncludeScanner = (implementation = "yara") => {
			const yaraX = implementation === "yara-x";
			let state = "initial";
			let line = 1;
			let column = 0;
			let word = [];
			let wordLength = 0;
			let wordLine = 0;
			let wordColumn = 0;
			let pending;
			let pathBytes = [];
			let pathOverflow = false;
			const directives = [];
			let total = 0;
			const record = (path) => {
				total += 1;
				if (pending !== undefined && directives.length < 32) directives.push({
					line: pending.line,
					column: pending.column,
					path
				});
				pending = undefined;
				pathBytes = [];
				pathOverflow = false;
			};
			const isIncludeWord = () => wordLength === INCLUDE.length && word.every((byte, index) => byte === INCLUDE[index]);
			/** The byte at a token start in the initial state. */
			const initial = (byte) => {
				if (isLetter(byte) || byte === 95) {
					state = "identifier";
					word = [byte];
					wordLength = 1;
					wordLine = line;
					wordColumn = column;
					return;
				}
				if (isStringIdentifierPrefix(byte)) {
					state = "prefixed_identifier";
					return;
				}
				if (isDigit(byte)) {
					state = byte === 48 ? "zero_radix" : "digits";
					return;
				}
				if (byte === SLASH) {
					state = "slash";
					return;
				}
				if (byte === QUOTE) {
					state = yaraX ? "quote_1" : "string";
					return;
				}
				state = "initial";
			};
			/** A YARA-X `include` token ended; the byte after it is `byte`. */
			const includeKeyword = (byte) => {
				pending = {
					line: wordLine,
					column: wordColumn
				};
				state = "include_trivia";
				step(byte);
			};
			/** Is `byte` separator text YARA-X skips between `include` and its path? */
			const isYaraXTrivia = (byte) => byte === SPACE || byte === TAB || byte === LF || byte === CR || byte >= 128;
			/** Starting an identifier on a letter that ended a number. */
			const identifierFrom = (byte) => {
				state = "identifier";
				word = [byte];
				wordLength = 1;
				wordLine = line;
				wordColumn = column;
			};
			const step = (byte) => {
				switch (state) {
					case "initial":
						initial(byte);
						return;
					case "identifier":
						if (isIdentifierChar(byte)) {
							if (word.length < 8) word.push(byte);
							wordLength += 1;
							return;
						}
						if (yaraX && isIncludeWord()) {
							includeKeyword(byte);
							return;
						}
						if ((byte === SPACE || byte === TAB) && isIncludeWord()) {
							pending = {
								line: wordLine,
								column: wordColumn
							};
							state = "include_space";
							return;
						}
						initial(byte);
						return;
					case "prefixed_identifier":
						if (isIdentifierChar(byte)) return;
						initial(byte);
						return;
					case "zero_radix":
						if (byte === 120 || byte === 111) {
							state = byte === 120 ? "hex_digits" : "oct_digits";
							wordLength = 0;
							word = [byte];
							wordLine = line;
							wordColumn = column;
							return;
						}
						state = "digits";
						step(byte);
						return;
					case "hex_digits":
					case "oct_digits": {
						const accepts = state === "hex_digits" ? isHexDigit : isOctDigit;
						if (accepts(byte)) {
							wordLength += 1;
							return;
						}
						if (yaraX && byte === 95 && wordLength > 0) return;
						if (wordLength === 0) {
							identifierFrom(word[0]);
							wordLine = line;
							wordColumn = column - 1;
							step(byte);
							return;
						}
						initial(byte);
						return;
					}
					case "digits":
						if (isDigit(byte) || yaraX && byte === 95) return;
						if (byte === 77 || byte === 75) {
							state = "unit";
							word = [byte];
							wordLine = line;
							wordColumn = column;
							return;
						}
						if (byte === DOT) {
							state = "fraction_start";
							return;
						}
						initial(byte);
						return;
					case "unit":
						if (byte === 66) {
							state = "initial";
							return;
						}
						identifierFrom(word[0]);
						wordLine = line;
						wordColumn = column - 1;
						step(byte);
						return;
					case "fraction_start":
						if (isDigit(byte) || yaraX && byte === 95) {
							state = "fraction";
							return;
						}
						initial(byte);
						return;
					case "fraction":
						if (isDigit(byte) || yaraX && byte === 95) return;
						initial(byte);
						return;
					case "slash":
						if (byte === SLASH) {
							state = "line_comment";
							return;
						}
						if (byte === STAR) {
							state = "block_comment";
							return;
						}
						state = "regex";
						step(byte);
						return;
					case "line_comment":
						if (byte === LF) state = "initial";
						return;
					case "block_comment":
						if (byte === STAR) state = "block_comment_star";
						return;
					case "block_comment_star":
						if (byte === SLASH) state = "initial";
						else if (byte !== STAR) state = "block_comment";
						return;
					case "string":
						if (byte === BACKSLASH) state = "string_escape";
						else if (byte === QUOTE || byte === LF) state = "initial";
						return;
					case "string_escape":
						state = "string";
						return;
					case "regex":
						if (byte === BACKSLASH) state = "regex_escape";
						else if (byte === SLASH) state = yaraX ? "regex_modifier_1" : "regex_flag_i";
						else if (byte === LF) state = "initial";
						return;
					case "regex_escape":
						state = byte === LF ? "initial" : "regex";
						return;
					case "regex_flag_i":
						if (byte === 105) state = "regex_flag_s";
						else if (byte === 115) state = "initial";
						else initial(byte);
						return;
					case "regex_flag_s":
						if (byte === 115) state = "initial";
						else initial(byte);
						return;
					case "include_space":
						if (byte === SPACE || byte === TAB) return;
						if (byte === QUOTE) {
							state = "include_path";
							pathBytes = [];
							pathOverflow = false;
							return;
						}
						pending = undefined;
						initial(byte);
						return;
					case "include_path":
						if (byte === QUOTE) {
							record(pathOverflow ? null : decodePath(pathBytes));
							state = "initial";
							return;
						}
						if (yaraX && byte === LF) {
							record(null);
							state = "initial";
							return;
						}
						if (yaraX && byte === BACKSLASH) state = "include_path_escape";
						keepPathByte(byte);
						return;
					case "include_path_escape":
						state = "include_path";
						keepPathByte(byte);
						return;
					case "include_trivia":
						if (isYaraXTrivia(byte)) return;
						if (byte === SLASH) {
							state = "include_trivia_slash";
							return;
						}
						if (byte === QUOTE) {
							state = "include_path";
							pathBytes = [];
							pathOverflow = false;
							return;
						}
						record(null);
						initial(byte);
						return;
					case "include_trivia_slash":
						if (byte === SLASH) state = "include_line_comment";
						else if (byte === STAR) state = "include_block_comment";
						else {
							record(null);
							state = "regex";
							step(byte);
						}
						return;
					case "include_line_comment":
						if (byte === LF) state = "include_trivia";
						return;
					case "include_block_comment":
						if (byte === STAR) state = "include_block_comment_star";
						return;
					case "include_block_comment_star":
						if (byte === SLASH) state = "include_trivia";
						else if (byte !== STAR) state = "include_block_comment";
						return;
					case "quote_1":
						if (byte === QUOTE) {
							state = "quote_2";
							return;
						}
						state = "string";
						step(byte);
						return;
					case "quote_2":
						if (byte === QUOTE) {
							state = "multiline_string";
							return;
						}
						initial(byte);
						return;
					case "multiline_string":
						if (byte === BACKSLASH) state = "multiline_string_escape";
						else if (byte === QUOTE) state = "multiline_close_1";
						return;
					case "multiline_string_escape":
						state = "multiline_string";
						return;
					case "multiline_close_1":
					case "multiline_close_2":
						if (byte === QUOTE) {
							state = state === "multiline_close_1" ? "multiline_close_2" : "initial";
							return;
						}
						initial(byte);
						return;
					case "regex_modifier_1":
					case "regex_modifier_2":
						if (isLetter(byte)) {
							state = state === "regex_modifier_1" ? "regex_modifier_2" : "initial";
							return;
						}
						initial(byte);
						return;
				}
			};
			function keepPathByte(byte) {
				if (pathBytes.length < 1024) pathBytes.push(byte);
				else pathOverflow = true;
			}
			return {
				push(chunk) {
					for (const byte of chunk) {
						column += 1;
						step(byte);
						if (byte === LF) {
							line += 1;
							column = 0;
						}
					}
				},
				finish() {
					if (state === "include_path" || state === "include_path_escape" || yaraX && pending !== undefined) record(null);
					else if (state === "identifier" && yaraX && isIncludeWord()) {
						pending = {
							line: wordLine,
							column: wordColumn
						};
						record(null);
					}
					state = "initial";
					return {
						directives: [...directives],
						total
					};
				}
			};
		};
	})))();
}

// dist/yara/YaraMatchesProvider.js
var OPERATION, PROVIDER_ID, YARA_SCAN_FORMAT, RULE_NAMESPACE, ruleArguments, YARA_DIALECTS, YARA_EXIT_FAILURE, ruleSnapshotPaths, ruleFileIndex, restoreCallerPaths, pathInputRefusal, ruleIncludeRefusal, COMPILE_ERROR_REMEDIATION, compileRemediation, unrecognizedDiagnostics, ruleCompileError, yaraOutcomeContext, yaraCommandFailure, buildYaraMatchesReport, limitations, YaraScanSnapshot, YaraMatchesProvider;
function init_YaraMatchesProvider() {
	return (init_YaraMatchesProvider = __esmMin((() => {
		init_callerPath();
		init_YaraProviderIdentity();
		init_YaraOutput();
		init_YaraXOutput();
		init_YaraRuleIncludes();
		init_resources();
		init_OwnedCommand();
		init_PrivateRuntimeRoot();
		init_privateWorkspaceFailure();
		init_ProviderOutcome();
		init_capturedProviderOutput();
		init_launchFailure();
		init_classifyProviderOutcome();
		init_snapshotEnvironment();
		init_OwnedCommandCleanup();
		init_classifyProviderFailure();
		init_offlineArtifactFailure();
		init_analysisErrorBase();
		init_analysisErrorCancellation();
		init_analysisErrorCore();
		init_parseFailure();
		init_parseFailureAnalysisError();
		init_analysisErrorCleanup();
		init_analysisSettingDefinitions();
		init_providerAdapterError();
		init_providerCleanupError();
		init_runtimeControlUnavailableError();
		init_result();
		init_yaraMatches();
		init_HostPlatform();
		OPERATION = INSPECT_YARA_MATCHES_OPERATION;
		PROVIDER_ID = YARA_PROVIDER_IDENTITY.id;
		YARA_SCAN_FORMAT = "yara-scan";
		RULE_NAMESPACE = "rea";
		ruleArguments = (staged) => staged.rules.map((rule) => `${RULE_NAMESPACE}:${rule.snapshotPath}`);
		YARA_DIALECTS = {
			yara: {
				implementation: "yara",
				label: "yara",
				outputUnit: "line",
				arguments: (staged) => [
					"-s",
					"-L",
					"-m",
					"-g",
					"-q",
					...staged.fastScan ? ["-f"] : [],
					...ruleArguments(staged),
					staged.target.snapshotPath
				],
				parser: (scannedPath, maxListed) => new YaraMatchOutputParser(scannedPath, maxListed),
				diagnostics: (stderr, staged) => ({
					...parseYaraDiagnostics(stderr, staged.target.snapshotPath, ruleSnapshotPaths(staged)),
					reportedErrors: []
				}),
				implementationLimitation: "REA ran the selected command as YARA 4.x (yara), chosen by its file name; its version is not observed.",
				dataLimitation: "String data is yara's display text of at most the first 512 matched bytes, and yara 4.x reports a longer match's length as 512; read file_offset and length from the artifact for the bytes yara kept."
			},
			"yara-x": {
				implementation: "yara-x",
				label: "yr",
				outputUnit: "record",
				arguments: (staged) => [
					"scan",
					"--output-format=ndjson",
					`--print-strings=${String(512)}`,
					"--print-meta",
					"--print-tags",
					"--disable-console-logs",
					...staged.fastScan ? ["--fast-scan"] : [],
					...ruleArguments(staged),
					staged.target.snapshotPath
				],
				parser: (scannedPath, maxListed) => new YaraXMatchOutputParser(scannedPath, maxListed),
				diagnostics: (stderr, staged) => parseYaraXDiagnostics(stderr, staged.target.snapshotPath),
				implementationLimitation: "REA ran the selected command as YARA-X (yr), chosen by its file name; its version is not observed.",
				dataLimitation: `String data is yr's display text of at most the first ${String(512)} matched bytes, followed by " ... N more bytes" when longer; length is the full match length, so read file_offset and length from the artifact for the exact bytes.`
			}
		};
		YARA_EXIT_FAILURE = 1;
		ruleSnapshotPaths = (staged) => staged.rules.map((rule) => rule.snapshotPath);
		ruleFileIndex = (staged, source) => {
			const prefix = `${RULE_NAMESPACE}:`;
			const named = source.startsWith(prefix) ? source.slice(prefix.length) : source;
			return staged.rules.findIndex((rule) => rule.snapshotPath === named);
		};
		restoreCallerPaths = (text, staged) => {
			let restored = text;
			for (const rule of staged.rules) {
				restored = restored.replaceAll(`${RULE_NAMESPACE}:${rule.snapshotPath}`, rule.callerPath).replaceAll(rule.snapshotPath, rule.callerPath);
			}
			return restored.replaceAll(staged.target.snapshotPath, staged.target.callerPath);
		};
		pathInputRefusal = (input, platform) => {
			const fields = [{
				path: ["path"],
				value: input.path
			}, ...input.rule_paths.map((value, index) => ({
				path: ["rule_paths", index],
				value
			}))];
			const issues = [];
			let hasLineBreak = false;
			let hasUnqualifiedWindowsPath = false;
			for (const { path, value } of fields) {
				if (/[\r\n]/u.test(value)) {
					hasLineBreak = true;
					issues.push({
						path,
						reason: "invalid_value",
						message: "The path contains a line break, which yara's line-oriented output cannot represent."
					});
				}
				if (platform === "win32" && !isQualifiedCallerPath(value, platform)) {
					hasUnqualifiedWindowsPath = true;
					issues.push({
						path,
						reason: "invalid_value",
						message: "On Windows, paths must be drive-qualified (for example C:\\...) or UNC paths so they do not depend on the working drive."
					});
				}
			}
			if (issues.length === 0) return undefined;
			const remediation = [...hasLineBreak ? ["Rename or link the file to a path without line breaks."] : [], ...hasUnqualifiedWindowsPath ? ["Pass drive-qualified or UNC paths for path and rule_paths."] : []].join(" ");
			return new AnalysisInputError(OPERATION, {
				conformsToInputContract: true,
				userMessage: "yara cannot be given these paths: its output is line-oriented, and a Windows path must not depend on the working drive.",
				remediationAction: `${remediation} Then retry.`
			}, issues);
		};
		ruleIncludeRefusal = (input, scans) => {
			const found = scans.flatMap((scan, index) => scan.total === 0 ? [] : [{
				index,
				scan
			}]);
			if (found.length === 0) return undefined;
			const issues = found.flatMap(({ index, scan }) => {
				const rulePath = input.rule_paths[index];
				const listed = scan.directives.map((directive) => ({
					path: ["rule_paths", index],
					reason: "invalid_value",
					message: `${rulePath}(${String(directive.line)}:${String(directive.column)}): include ${directive.path === null ? "directive" : JSON.stringify(directive.path)}; included files are not hashed into this Evidence.`
				}));
				const unlisted = scan.total - scan.directives.length;
				return unlisted === 0 ? listed : [...listed, {
					path: ["rule_paths", index],
					reason: "invalid_value",
					message: `${rulePath}: ${String(unlisted)} more include directives are not listed.`
				}];
			});
			return new AnalysisInputError(OPERATION, {
				conformsToInputContract: true,
				userMessage: `The selected rules contain include directives, which this tool refuses: ${issues.map((issue) => issue.message).join("; ")}`,
				remediationAction: "Remove each include directive and pass the included file as another rule_paths entry, or inline its rules into the selected file, so every rule yara compiles is hashed. Then retry.",
				diagnostics: { include_directives: found.map(({ index, scan }) => ({
					rule_path_index: index,
					total: scan.total,
					listed: scan.directives.map(({ line, column, path }) => ({
						line,
						column,
						path
					}))
				})) }
			}, issues);
		};
		COMPILE_ERROR_REMEDIATION = {
			syntax: "Fix the rule syntax at the reported line.",
			undefined: "Define the identifier or string, or import the module that provides it; rules that need external variables or module data cannot be compiled by this tool.",
			duplicate: "Names must be unique in their scope: rule names across all selected files, and string, tag and metadata identifiers within their rule. Rename or remove the duplicated identifier at the reported source and line.",
			unreadable_file: "Select a rule file that exists and is readable, or remove it from rule_paths.",
			other: "Fix the reported rule source, or remove that file from rule_paths."
		};
		compileRemediation = (diagnostics) => [...new Set(diagnostics.compileErrors.map(({ kind }) => COMPILE_ERROR_REMEDIATION[kind])), "Then retry."].join(" ");
		unrecognizedDiagnostics = (diagnostics, staged) => diagnostics.unrecognized.length === 0 ? {} : { unrecognized_stderr_lines: diagnostics.unrecognized.map((line) => restoreCallerPaths(line, staged)) };
		ruleCompileError = (dialect, diagnostics, staged, details) => {
			const compileErrors = diagnostics.compileErrors.map((failure) => {
				const index = failure.source === null ? -1 : ruleFileIndex(staged, failure.source);
				const source = failure.source === null ? null : index === -1 ? restoreCallerPaths(failure.source, staged) : staged.rules[index].callerPath;
				return {
					index,
					failure: {
						...failure,
						source,
						message: restoreCallerPaths(failure.message, staged)
					}
				};
			});
			const issues = compileErrors.map(({ index, failure }) => ({
				path: index === -1 ? ["rule_paths"] : ["rule_paths", index],
				reason: "invalid_value",
				message: `${failure.source === null ? "" : `${failure.source}${failure.line === null ? "" : `(${String(failure.line)})`}: `}${failure.rule === null ? "" : `rule "${failure.rule}": `}${failure.message}`
			}));
			return new AnalysisInputError(OPERATION, {
				...details,
				conformsToInputContract: true,
				userMessage: `${dialect.label} could not compile the selected rules: ${issues.map((issue) => issue.message).join("; ")}`,
				remediationAction: compileRemediation(diagnostics),
				diagnostics: {
					...details.diagnostics,
					compile_errors: compileErrors.map(({ failure }) => failure),
					...unrecognizedDiagnostics(diagnostics, staged)
				}
			}, issues);
		};
		yaraOutcomeContext = (dialect, staged, settings, command) => ({
			providerId: PROVIDER_ID,
			operation: OPERATION,
			capturedOutput: capturedProviderOutput,
			details: { diagnostics: { command } },
			timeout: {
				ms: settings.command_timeout_ms.value,
				limit: analysisSettingLimit("yara.command_timeout_ms", settings.command_timeout_ms.value, settings.command_timeout_ms.source)
			},
			outputLimit: {
				reason: `${dialect.label} output exceeded max_output_bytes (${String(settings.max_output_bytes.value)} bytes on stdout or stderr).`,
				limits: { max_output_bytes: settings.max_output_bytes.value },
				recovery: { retryable: false },
				limit: analysisSettingLimit("yara.max_output_bytes", settings.max_output_bytes.value, settings.max_output_bytes.source)
			},
			launchUnavailable: (failure, details) => {
				const reason = failure.kind === "missing" ? `The yara command ${command} was not found (${describeLaunchFailure(failure)}).` : `The yara command ${command} could not be started (${describeLaunchFailure(failure)}).`;
				return new AnalysisCapabilityUnavailableError(PROVIDER_ID, OPERATION, reason, {
					...details,
					userMessage: `${reason} ${YARA_COMMAND_REMEDIATION}`,
					remediationAction: YARA_COMMAND_REMEDIATION
				});
			},
			dialect: (outcome, details, unclassified) => {
				const diagnostics = dialect.diagnostics(outcome.output?.snapshot.stderr.text ?? "", staged);
				const reported = outcome.kind === "exited" && outcome.exitCode === YARA_EXIT_FAILURE && outcome.signal === null && !outcome.stopRequested && outcome.output?.truncated === false;
				if (reported && diagnostics.compileErrors.length > 0) return ruleCompileError(dialect, diagnostics, staged, details);
				return unclassified({ diagnostics: {
					...diagnostics.scanErrors.length === 0 ? {} : { scan_errors: diagnostics.scanErrors.map(({ reason }) => restoreCallerPaths(reason, staged)) },
					...unrecognizedDiagnostics(diagnostics, staged)
				} });
			}
		});
		yaraCommandFailure = (cause, context, resources) => {
			return projectArtifactCommandFailure(cause, resources, OPERATION, (outcome) => outcome === undefined ? new ProviderAdapterError(PROVIDER_ID, OPERATION, { cause }) : classifyProviderOutcome(outcome, context));
		};
		buildYaraMatchesReport = (dialect, input, staged, settings, maxFileBytes, scan) => ({
			artifact: {
				path: input.path,
				sha256: staged.target.sha256,
				bytes: staged.target.bytes
			},
			rule_files: staged.rules.map((rule) => ({
				path: rule.callerPath,
				sha256: rule.sha256,
				bytes: rule.bytes
			})),
			implementation: dialect.implementation,
			fast_scan: input.fast_scan === true,
			matches: [...scan.parsed.matches],
			coverage: {
				status: scan.parsed.listedStringMatches < scan.parsed.stringMatches ? "partial" : "complete",
				matched_rules: scan.parsed.matches.length,
				string_matches: scan.parsed.stringMatches,
				listed_string_matches: scan.parsed.listedStringMatches
			},
			limits: {
				...settings,
				max_file_bytes: maxFileBytes
			},
			warnings: [...scan.warnings],
			limitations: limitations(dialect, input, scan.parsed, settings)
		});
		limitations = (dialect, input, parsed, settings) => [
			dialect.implementationLimitation,
			`The scanned file and rule files are copied into an owned snapshot while computing their SHA-256 digests, and ${dialect.label} reads only those snapshot files; rule files with include directives are refused, and module data that ${dialect.label} reads is not bound to this Evidence.`,
			"Only matching rules are reported; a rule that is absent did not match this file under these rules.",
			dialect.dataLimitation,
			...parsed.listedStringMatches < parsed.stringMatches ? [`${String(parsed.stringMatches - parsed.listedStringMatches)} of ${String(parsed.stringMatches)} string matches are counted but not listed because max_matches is ${String(settings.max_matches.value)}.`] : [],
			...input.fast_scan === true ? ["fast_scan stops at the first match of each string, so string match counts are lower bounds."] : []
		];
		YaraScanSnapshot = class {
			root;
			files = new ArtifactResourceScope();
			#rootClosed = false;
			constructor(root) {
				this.root = root;
			}
			get path() {
				return this.root.path;
			}
			get hasPendingFiles() {
				return this.files.hasPending;
			}
			get cleanupResources() {
				return [...new Set([...this.files.cleanupResources, ...this.#rootClosed ? [] : [this.root.path]])];
			}
			async close() {
				await this.files.close();
				if (!this.#rootClosed) {
					await this.root.close();
					this.#rootClosed = true;
				}
			}
		};
		YaraMatchesProvider = class {
			options;
			identity = YARA_PROVIDER_IDENTITY;
			/** The Evidence provider of a scan that `implementation` produced. */
			evidenceProvider(implementation) {
				return YARA_IMPLEMENTATION_IDENTITIES[implementation];
			}
			#resources = new ArtifactResourceScope();
			constructor(options) {
				this.options = options;
			}
			/** Retry retained command, snapshot, and descriptor cleanup. */
			close() {
				return closeArtifactScope(this.#resources, YARA_PROVIDER_IDENTITY, OPERATION);
			}
			async inspect({ input, settings }, options) {
				const signal = options?.signal;
				const platform = this.options.platform ?? HOST_PLATFORM.platform;
				const maxFileBytes = input.max_file_bytes ?? YARA_FILE_BYTES.default_value;
				const refusal = pathInputRefusal(input, platform);
				if (refusal !== undefined) return err(refusal);
				const command = this.options.selectCommand();
				if (!command.ok) return err(command.error);
				const dialect = YARA_DIALECTS[yaraImplementationOf(command.value, platform)];
				let phase;
				const completedFiles = {
					rules: new Map(),
					target: undefined
				};
				try {
					return await this.#resources.run(async () => {
						const snapshot = new YaraScanSnapshot(await this.#createRuntime(platform));
						let outcome;
						try {
							outcome = {
								kind: "completed",
								value: await this.#inspectInSnapshot(snapshot, dialect, command.value, input, settings, maxFileBytes, signal, (next) => {
									phase = next;
								}, completedFiles)
							};
						} catch (cause) {
							outcome = {
								kind: "failed",
								cause
							};
						}
						const scanLease = AnalysisCleanupLease.forCloseOwner(snapshot, snapshot.path);
						const scanOwner = {
							kind: "lease",
							resource: snapshot.path,
							lease: scanLease
						};
						const completed = outcome.kind === "completed" ? outcome.value : undefined;
						const cleanupOutcome = () => {
							if (outcome.kind === "failed") return {
								kind: "failed",
								cause: outcome.cause
							};
							if (signal?.aborted) return {
								kind: "failed",
								cause: new ArtifactReaderFailure("cancelled", "Artifact read cancelled", {
									cause: signal.reason,
									partialObservation: outcome.value
								})
							};
							return { kind: "completed" };
						};
						const composeSnapshotCleanup = (primary, lease, failure) => {
							const scanCleanup = new ProviderCleanupError(PROVIDER_ID, [snapshot.path], { reason: failure.reason }, {
								operation: OPERATION,
								...failure.cause === undefined ? {} : { cause: failure.cause }
							});
							scanCleanup.bindCleanupResourceOwner(lease);
							lease.bindCleanupError(scanCleanup);
							return analysisErrorWithCleanupDependencies(primary, scanCleanup, OPERATION);
						};
						if (snapshot.hasPendingFiles) {
							this.#resources.retain(scanOwner);
							const pendingReason = `Snapshot directory ${snapshot.path} remains owned until child handles close`;
							if (outcome.kind === "failed" && outcome.cause instanceof AnalysisError) throw composeSnapshotCleanup(outcome.cause, scanLease, { reason: pendingReason });
							throw this.#resources.cleanupFailure(cleanupOutcome(), [{
								kind: "failed",
								cause: new Error(pendingReason),
								owner: scanOwner,
								lease: scanLease
							}], completed);
						}
						const release = await this.#resources.release(scanOwner);
						if (release.kind === "failed") {
							if (outcome.kind === "failed" && outcome.cause instanceof AnalysisError) throw composeSnapshotCleanup(outcome.cause, release.lease, {
								reason: ArtifactReaderFailure.cleanupObservation(release.cause, snapshot.path).reason,
								cause: release.cause
							});
							throw this.#resources.cleanupFailure(cleanupOutcome(), [release], completed);
						}
						if (outcome.kind === "failed") throw outcome.cause;
						if (signal?.aborted) throw cancelledBy(OPERATION, signal, { partialObservation: outcome.value });
						return ok(outcome.value);
					});
				} catch (cause) {
					const failure = this.#failure(cause, input, phase, maxFileBytes, completedFiles);
					return err(signal?.aborted ? analysisErrorWithCancellation(failure, cancelledBy(OPERATION, signal)) : failure);
				}
			}
			async #createRuntime(platform) {
				try {
					return this.options.createRuntime === undefined ? await PrivateRuntimeRoot.create({
						prefix: "rea-yara-",
						platform
					}) : await this.options.createRuntime();
				} catch (cause) {
					if (cause instanceof RuntimeControlUnavailableError) throw runtimeControlCapabilityError(PROVIDER_ID, OPERATION, cause);
					throw privateWorkspaceFailure(PROVIDER_ID, OPERATION, cause, null);
				}
			}
			async #stageFile(sourcePath, destinationPath, maxFileBytes, signal, snapshot, options) {
				const observe = options?.observe;
				const onIdentity = options?.onIdentity;
				let destHandle;
				try {
					destHandle = this.options.openSnapshotFile === undefined ? await open(destinationPath, "wx", 384) : await this.options.openSnapshotFile(destinationPath);
				} catch (cause) {
					throw privateWorkspaceFailure(PROVIDER_ID, OPERATION, cause, snapshot.path);
				}
				return withArtifactFileHandle(destinationPath, destHandle, snapshot.files, signal, async (dest) => {
					const writeChunk = async (bytes) => {
						if (bytes.length === 0) return;
						try {
							await dest.writeFile(bytes);
						} catch (cause) {
							throw privateWorkspaceFailure(PROVIDER_ID, OPERATION, cause, snapshot.path);
						}
					};
					let streamed;
					try {
						streamed = await streamStableArtifact(sourcePath, maxFileBytes, {
							retainBytes: () => 0,
							signal,
							resourceScope: snapshot.files,
							onChunk: async (chunk) => {
								observe?.(chunk);
								await writeChunk(chunk);
							}
						});
					} catch (cause) {
						const completed = completedStableArtifactStream(cause);
						if (completed !== undefined) onIdentity?.({
							path: sourcePath,
							sha256: completed.sha256,
							bytes: completed.size
						});
						throw cause;
					}
					onIdentity?.({
						path: sourcePath,
						sha256: streamed.sha256,
						bytes: streamed.size
					});
					const state = await dest.stat({ bigint: true });
					return {
						callerPath: sourcePath,
						snapshotPath: destinationPath,
						sha256: streamed.sha256,
						bytes: streamed.size,
						state
					};
				});
			}
			async #inspectInSnapshot(snapshot, dialect, command, input, settings, maxFileBytes, signal, setPhase, completedFiles) {
				const rulePhase = (index, path) => ({
					path,
					field: ["rule_paths", index],
					description: "rule file"
				});
				const targetPhase = {
					path: input.path,
					field: "path",
					description: "file"
				};
				const stagedRules = [];
				const includeScans = [];
				for (const [index, path] of input.rule_paths.entries()) {
					setPhase(rulePhase(index, path));
					const includes = createYaraIncludeScanner(dialect.implementation);
					stagedRules.push(await this.#stageFile(path, join(snapshot.path, `rule-${String(index)}.yar`), maxFileBytes, signal, snapshot, {
						observe: (chunk) => {
							includes.push(chunk);
						},
						onIdentity: (identity) => {
							completedFiles.rules.set(index, identity);
						}
					}));
					includeScans.push(includes.finish());
				}
				const includeRefusal = ruleIncludeRefusal(input, includeScans);
				if (includeRefusal !== undefined) throw includeRefusal;
				setPhase(targetPhase);
				const stagedTarget = await this.#stageFile(input.path, join(snapshot.path, "target.bin"), maxFileBytes, signal, snapshot, { onIdentity: (identity) => {
					completedFiles.target = identity;
				} });
				const staged = {
					target: stagedTarget,
					rules: stagedRules,
					fastScan: input.fast_scan === true
				};
				const verifySnapshots = async (checkSignal, trackPhase) => {
					if (trackPhase) setPhase(targetPhase);
					await assertStableArtifactState(stagedTarget.snapshotPath, stagedTarget.state, checkSignal);
					for (const [index, rule] of stagedRules.entries()) {
						if (trackPhase) setPhase(rulePhase(index, rule.callerPath));
						await assertStableArtifactState(rule.snapshotPath, rule.state, checkSignal);
					}
				};
				const retainVerifiedScan = async (cause, completed) => {
					if (completed === undefined || !(cause instanceof AnalysisError || cause instanceof ArtifactReaderFailure && cause.reason === "cancelled")) return;
					try {
						await verifySnapshots(undefined, false);
						cause.retainPartialObservation(buildYaraMatchesReport(dialect, input, staged, settings, maxFileBytes, completed));
					} catch {}
				};
				let observedScan;
				try {
					const scan = await this.#scan(dialect, command, staged, settings, snapshot.files, signal, (completed) => {
						observedScan = completed;
					});
					observedScan = scan;
					await verifySnapshots(signal, true);
					assertArtifactReadActive(signal);
					return buildYaraMatchesReport(dialect, input, staged, settings, maxFileBytes, scan);
				} catch (cause) {
					await retainVerifiedScan(cause, observedScan);
					throw cause;
				}
			}
			async #scan(dialect, command, staged, settings, scanResources, signal, onCompleted) {
				const parser = dialect.parser(staged.target.snapshotPath, settings.max_matches.value);
				const context = yaraOutcomeContext(dialect, staged, settings, command);
				const maxOutputBytes = settings.max_output_bytes.value;
				const platform = this.options.platform ?? HOST_PLATFORM.platform;
				const pathApi = platform === "win32" ? win32 : posix;
				let completed;
				const finalize = (observedSnapshot) => {
					const diagnostics = dialect.diagnostics(observedSnapshot.stderr.text, staged);
					if (diagnostics.reportedErrors.length > 0) return err(new ProviderAdapterError(PROVIDER_ID, OPERATION, {
						userMessage: `${dialect.label} reported an error while scanning, so its matches are incomplete: ${restoreCallerPaths(diagnostics.reportedErrors[0], staged)}`,
						capturedOutput: capturedProviderOutput(observedSnapshot),
						diagnostics: {
							command,
							exit_code: observedSnapshot.exitCode ?? null,
							reported_errors: diagnostics.reportedErrors.map((text) => restoreCallerPaths(text, staged)),
							...diagnostics.scanErrors.length === 0 ? {} : { scan_errors: diagnostics.scanErrors.map(({ reason }) => restoreCallerPaths(reason, staged)) }
						}
					}));
					const parsed = parser.finish();
					if (!parsed.ok) return err(new AnalysisOutputError(OPERATION, `${dialect.label} stdout ${dialect.outputUnit} ${String(parsed.error.line)} is not a documented match ${dialect.outputUnit}: ${parsed.error.reason}.`, { capturedOutput: capturedProviderOutput(observedSnapshot) }));
					return ok({
						parsed: parsed.value,
						warnings: [...diagnostics.warnings, ...diagnostics.unrecognized].map((line) => restoreCallerPaths(line, staged))
					});
				};
				let snapshot;
				try {
					await prepareOwnedCommand(signal);
					snapshot = await runOwnedCommand({
						command,
						arguments: dialect.arguments(staged),
						cwd: pathApi.parse(staged.target.snapshotPath).root,
						runId: `rea-yara-${randomUUID()}`,
						hostEnvironment: {
							...snapshotEnvironment(this.options.environment, platform),
							LC_ALL: "C",
							LANG: "C"
						}
					}, {
						timeoutMs: settings.command_timeout_ms.value,
						diagnosticBytes: maxOutputBytes,
						stdout: yaraMatchOutputSink(parser),
						maxStdoutBytes: maxOutputBytes,
						observeCompleted: (observed) => {
							completed = finalize(observed);
							if (completed.ok) onCompleted?.(completed.value);
						}
					}, {
						...signal === undefined ? {} : { signal },
						...this.options.launcher === undefined ? {} : { launcher: this.options.launcher }
					});
				} catch (cause) {
					if (completed !== undefined && !completed.ok) {
						let failure = retainProcessInspectionCleanup(cause, completed.error, scanResources, OPERATION);
						const cancellation = cause instanceof OwnedCommandFailure && cause.cancellation !== undefined ? cancelledBy(OPERATION, carriedReason(cause.cancellation.reason)) : signal?.aborted ? cancelledBy(OPERATION, signal) : undefined;
						if (cancellation !== undefined) failure = analysisErrorWithCancellation(failure, cancellation);
						if (cause instanceof OwnedCommandFailure && cause.reason === "timeout") {
							const outcome = providerOutcomeOf(cause);
							if (outcome !== undefined) primaryAnalysisError(failure).retainSecondaryFailure(classifyProviderOutcome(outcome, context));
						}
						throw failure;
					}
					throw yaraCommandFailure(cause, context, scanResources);
				}
				const result = completed ?? finalize(snapshot);
				if (!result.ok) throw result.error;
				return result.value;
			}
			#failure(cause, input, phase, maxFileBytes, completedFiles) {
				const read = phase ?? {
					path: input.path,
					field: "path",
					description: "file"
				};
				const facts = artifactFilePrimaryFacts(cause);
				const primary = classifyProviderFailure(facts.cause, offlineArtifactFailureDialect(facts, {
					providerId: PROVIDER_ID,
					operation: OPERATION,
					path: read.path,
					description: read.description,
					field: read.field,
					fileSize: (failure) => parseLimitConstraint(OPERATION, "file-size", decodeLimit(YARA_SCAN_FORMAT, failure.message, {
						name: "max_file_bytes",
						maximum: maxFileBytes
					}, { cause: failure }), {
						path: read.path,
						retryable: false,
						limit: yaraFileBytesLimit(maxFileBytes, failure.observedBytes !== undefined && failure.observedBytes <= BigInt(Number.MAX_SAFE_INTEGER) ? Number(failure.observedBytes) : undefined)
					})
				}));
				if (cause instanceof ArtifactReaderFailure && cause.partialObservation !== undefined) primary.retainPartialObservation(cause.partialObservation);
				const failingRuleIndex = Array.isArray(read.field) && read.field[0] === "rule_paths" && typeof read.field[1] === "number" ? read.field[1] : undefined;
				const primaryFileIdentity = completedFiles.target ?? (failingRuleIndex === undefined ? undefined : completedFiles.rules.get(failingRuleIndex));
				const projected = projectStableArtifactFailure(cause, primary, primaryFileIdentity === undefined ? read.path : primaryFileIdentity.path, PROVIDER_ID, OPERATION, primaryFileIdentity);
				const hasCompleteReport = projected.partialObservation !== undefined && "matches" in projected.partialObservation;
				if (!hasCompleteReport && completedFiles.rules.size > 0) {
					const rootPrimary = primaryAnalysisError(projected);
					for (const [index, identity] of completedFiles.rules.entries()) {
						if (completedFiles.target === undefined && failingRuleIndex === index) continue;
						const observation = completedStableArtifactObservation(undefined, identity.path, identity);
						if (observation === undefined) continue;
						const argument = `rule_paths[${String(index)}]`;
						projected.retainArgumentObservation(argument, observation);
						if (rootPrimary !== projected) rootPrimary.retainArgumentObservation(argument, observation);
					}
				}
				return projected;
			}
		};
	})))();
}

// dist/composition/yara.js
var commandUnavailable, notFound, refused, resolvePosixYaraCommand, resolveYaraCommand, selectYaraCommand, createYaraMatchesService;
function init_yara() {
	return (init_yara = __esmMin((() => {
		init_YaraMatchesService();
		init_analysisErrorCore();
		init_result();
		init_yaraMatches();
		init_callerPath();
		init_regularFileProbe();
		init_HostPlatform();
		init_executableSearch();
		init_YaraProviderIdentity();
		init_YaraMatchesProvider();
		init_resolveWindowsProviderExecutable();
		commandUnavailable = (reason) => new AnalysisCapabilityUnavailableError(YARA_PROVIDER_IDENTITY.id, INSPECT_YARA_MATCHES_OPERATION, reason, {
			userMessage: `${reason} ${YARA_COMMAND_REMEDIATION}`,
			remediationAction: YARA_COMMAND_REMEDIATION
		});
		notFound = err({ kind: "not_found" });
		refused = (reason) => err({
			kind: "refused",
			error: commandUnavailable(reason)
		});
		resolvePosixYaraCommand = (command, environment, platform) => {
			if (command.includes("/")) {
				const path = posix.isAbsolute(command) ? command : absoluteCallerPath(command, { platform });
				return isExecutableFileSync(path) ? ok(path) : refused(`The yara command ${path} was not found or is not an executable file.`);
			}
			for (const { path } of posixPathCandidates(command, environment.PATH ?? "/usr/bin:/bin", {
				relativeEntries: "resolve",
				workingDirectory: posix.sep
			})) if (isExecutableFileSync(path)) return ok(path);
			return notFound;
		};
		resolveYaraCommand = (command, environment, platform) => {
			if (platform !== "win32") return resolvePosixYaraCommand(command, environment, platform);
			const resolved = resolveWindowsProviderExecutable(command, environment);
			if (resolved.ok) return resolved;
			return resolved.error.kind === "not_found" ? notFound : refused(`PATHEXT contains an invalid extension (${resolved.error.extension}).`);
		};
		selectYaraCommand = (environment, platform) => () => {
			const configured = environment[YARA_COMMAND_SETTING];
			if (configured?.trim() === "") return err(commandUnavailable(`${YARA_COMMAND_SETTING} is set but empty.`));
			for (const command of configured === undefined ? YARA_DEFAULT_COMMANDS : [configured]) {
				const resolved = resolveYaraCommand(command, environment, platform);
				if (resolved.ok) return resolved;
				if (resolved.error.kind === "refused") return err(resolved.error.error);
			}
			return err(commandUnavailable(configured === undefined ? `Neither the yara command nor the YARA-X yr command was found on PATH.` : `The yara command ${configured} was not found on PATH.`));
		};
		createYaraMatchesService = (environment = process.env, settings, platform = HOST_PLATFORM.platform) => {
			const snapshot = { ...environment };
			return new YaraMatchesService(new YaraMatchesProvider({
				environment: snapshot,
				platform,
				selectCommand: selectYaraCommand(snapshot, platform)
			}), snapshot, settings);
		};
	})))();
}

// dist/cli/yaraCommands.js
var yaraCommands_exports = /* @__PURE__ */ __exportAll({ registerYaraCommands: () => registerYaraCommands });
var registerYaraCommands;
function init_yaraCommands() {
	return (init_yaraCommands = __esmMin((() => {
		init_yara();
		init_yaraToolContracts();
		init_contractCliDescription();
		init_contractCommand();
		init_contractCommandRunners();
		registerYaraCommands = (cli, logger, environment) => {
			registerContractCommand(cli, logger, contractNamed(YARA_TOOL_CONTRACTS, "inspect_yara_matches"), {
				description: "Scan a local file with caller-supplied YARA rule files using the installed yara or YARA-X yr command",
				positionals: ["path"],
				callerPaths: ["path", "rule_paths"],
				fields: {
					path: { description: "Local file to scan" },
					rule_paths: {
						name: "rule_paths",
						description: "Local YARA rule source files"
					}
				}
			}, inspectWithService(() => createYaraMatchesService(environment), "rea-yara-matches"));
		};
	})))();
}

export { init_yaraCommands, yaraCommands_exports };