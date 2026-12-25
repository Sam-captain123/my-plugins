import { t as __esmMin } from "./rolldown-runtime-2uK-DVrA.js";
import { _ as init_analysisErrorCore, l as AnalysisResourceConstraintError, u as AnalysisTargetFailureError } from "./analysisErrorCore-b9O9_YS5.js";
import { D as init_safeJson, Fn as init_configurationErrors, I as analysisSettingLimit, Mn as ConfigurationError, O as safeParseJson, R as init_analysisSettingDefinitions, w as init_artifactIntegrity, x as artifactIntegrityPairOf } from "./appleBundleTypes-uuQCYmRH.js";
import { c as err, l as init_result, u as ok } from "./errorMessage-B_Z4p8KG.js";
import { A as DEFAULT_ZSTD_MAX_FRAMES, et as MAXIMUM_ZSTD_MAX_FRAMES, lt as init_analysisResourceLimits } from "./analysisResourceLimits-8c5xlWq0.js";
import { A as ParseFailureError, D as init_isRecord, P as init_parseFailure, R as reportedParseLimit, T as asRecord, o as init_jsonValue, p as ownedJsonValueSchema } from "./jsonValue-CgKR-vlZ.js";
import { i as isStrictUtf8, r as init_strictUtf8 } from "./strictUtf8-bdAA0iEo.js";
import { H as bufferView, P as BinaryReader, Z as init_binaryContainer, a as digestCanonicalValue, ft as safeUnsignedBinaryNumber, o as init_canonicalDigest } from "./hexLiteral-DPXOXoqi.js";
import { posix } from "node:path";
import { AsyncLocalStorage } from "node:async_hooks";
import { z } from "zod";
import { compareNumber, isInteger, isSafeNumber } from "lossless-json";

// dist/domain/positiveDecimalInteger.js
var decimalInteger, positiveDecimalIntegerSchema;
function init_positiveDecimalInteger() {
	return (init_positiveDecimalInteger = __esmMin((() => {
		decimalInteger = /^[1-9]\d*$/u;
		positiveDecimalIntegerSchema = (minimum, maximum, constraint) => z.string().regex(decimalInteger, { error: constraint }).refine((value) => {
			if (!decimalInteger.test(value)) return true;
			const parsed = BigInt(value);
			return parsed >= BigInt(minimum) && parsed <= BigInt(maximum);
		}, { error: constraint }).transform(Number);
	})))();
}

// dist/domain/analysisOperationSnapshot.js
var snapshots, runWithAnalysisOperationSnapshot, currentAnalysisOperationSnapshot, currentAnalysisSettingOverride;
function init_analysisOperationSnapshot() {
	return (init_analysisOperationSnapshot = __esmMin((() => {
		snapshots = new AsyncLocalStorage();
		runWithAnalysisOperationSnapshot = (snapshot, operation) => snapshots.run(snapshot, operation);
		currentAnalysisOperationSnapshot = () => snapshots.getStore();
		currentAnalysisSettingOverride = (setting) => currentAnalysisOperationSnapshot()?.overrides[setting];
	})))();
}

// dist/domain/parseFailureAnalysisError.js
var isParseLimit, parseLimitConstraint, toolsListPageBudgetConstraint, parseFailureAnalysisError;
function init_parseFailureAnalysisError() {
	return (init_parseFailureAnalysisError = __esmMin((() => {
		init_analysisErrorCore();
		init_parseFailure();
		isParseLimit = (cause, format) => cause instanceof ParseFailureError && cause.failure.kind === "limit" && cause.failure.format === format;
		parseLimitConstraint = (operation, resource, cause, options) => {
			const { detail, limit } = cause.failure;
			const { path, legacyMaximumKey, reportedLimitContext, ...errorOptions } = options;
			const reportedLimit = legacyMaximumKey === undefined ? reportedParseLimit(limit) : { [legacyMaximumKey]: limit.maximum };
			return new AnalysisResourceConstraintError(operation, resource, path === undefined ? detail : `Selected artifact ${path}: ${detail}`, {
				...reportedLimitContext,
				...reportedLimit
			}, {
				...errorOptions,
				cause
			});
		};
		toolsListPageBudgetConstraint = (budget, toolName, options) => {
			return new AnalysisResourceConstraintError("tools/list", "transport", `Advertised tool ${toolName} is larger than the tools/list page budget.`, {
				setting: budget.setting,
				effective_bytes: budget.bytes,
				source: budget.source,
				default_bytes: budget.defaultBytes,
				floor_bytes: budget.floorBytes,
				maximum_bytes: budget.maximumBytes,
				tool_name: toolName
			}, options);
		};
		parseFailureAnalysisError = (operation, path, cause, options) => {
			if (!(cause instanceof ParseFailureError)) return undefined;
			const { failure } = cause;
			switch (failure.kind) {
				case "limit": return undefined;
				case "unrecognized":
				case "unsupported":
				case "malformed":
				case "truncated": return new AnalysisTargetFailureError(operation, path, failure, {
					...options,
					cause
				});
			}
		};
	})))();
}

// dist/domain/compression/zstandardFrameAllowance.js
var ZSTD_MAX_FRAMES_ENVIRONMENT, ZSTD_MAX_FRAMES_SETTING, constraint, zstandardMaxFramesSchema, invalidSeed, resolveZstandardFrameAllowance, currentZstandardFrameAllowance, zstandardWorkLimitFacts, ZstandardFrameAllowanceError, zstandardFrameAllowanceCause, projectZstandardFrameAllowance;
function init_zstandardFrameAllowance() {
	return (init_zstandardFrameAllowance = __esmMin((() => {
		init_positiveDecimalInteger();
		init_analysisResourceLimits();
		init_analysisSettingDefinitions();
		init_analysisErrorCore();
		init_analysisOperationSnapshot();
		init_configurationErrors();
		init_parseFailureAnalysisError();
		init_parseFailure();
		init_result();
		ZSTD_MAX_FRAMES_ENVIRONMENT = "REA_ZSTD_MAX_FRAMES";
		ZSTD_MAX_FRAMES_SETTING = "zstd.max_frames";
		constraint = `${ZSTD_MAX_FRAMES_ENVIRONMENT} must be a decimal integer from ${String(1)} to ${String(MAXIMUM_ZSTD_MAX_FRAMES)} frames; the default is ${String(DEFAULT_ZSTD_MAX_FRAMES)}.`;
		zstandardMaxFramesSchema = positiveDecimalIntegerSchema(1, MAXIMUM_ZSTD_MAX_FRAMES, constraint);
		invalidSeed = () => new ConfigurationError(constraint, {
			remediationAction: `On a running MCP session, call update_analysis_settings for ${ZSTD_MAX_FRAMES_SETTING}, then retry. For CLI or future REA processes, correct ${ZSTD_MAX_FRAMES_ENVIRONMENT} in the launch environment.`,
			settings: [{
				setting: ZSTD_MAX_FRAMES_ENVIRONMENT,
				constraint,
				update_mode: "runtime",
				pending_restart: false
			}]
		});
		resolveZstandardFrameAllowance = (environment, override = currentAnalysisSettingOverride(ZSTD_MAX_FRAMES_SETTING)) => {
			if (override !== undefined) return ok({
				maxFrames: override,
				source: "runtime"
			});
			const raw = environment[ZSTD_MAX_FRAMES_ENVIRONMENT];
			if (raw === undefined) return ok({
				maxFrames: DEFAULT_ZSTD_MAX_FRAMES,
				source: "default"
			});
			const parsed = zstandardMaxFramesSchema.safeParse(raw);
			return parsed.success ? ok({
				maxFrames: parsed.data,
				source: "setting"
			}) : err(invalidSeed());
		};
		currentZstandardFrameAllowance = () => resolveZstandardFrameAllowance(process.env);
		zstandardWorkLimitFacts = (allowance) => ({
			reason: "work_limit",
			setting: ZSTD_MAX_FRAMES_SETTING,
			value: allowance.maxFrames,
			source: allowance.source,
			minimum: 1,
			maximum: MAXIMUM_ZSTD_MAX_FRAMES
		});
		ZstandardFrameAllowanceError = class extends ParseFailureError {
			reason = "work_limit";
			setting = ZSTD_MAX_FRAMES_SETTING;
			value;
			source;
			minimum;
			maximum;
			offset;
			constructor(allowance, offset) {
				const facts = zstandardWorkLimitFacts(allowance);
				const detail = `${facts.setting} is ${String(facts.value)} (source ${facts.source}, range ${String(facts.minimum)}..${String(facts.maximum)})`;
				super({
					kind: "limit",
					format: "zstd",
					detail,
					offset,
					field: facts.reason,
					limit: {
						name: facts.setting,
						maximum: facts.value
					}
				});
				this.name = "ZstandardFrameAllowanceError";
				this.value = facts.value;
				this.source = facts.source;
				this.minimum = facts.minimum;
				this.maximum = facts.maximum;
				this.offset = offset;
			}
		};
		zstandardFrameAllowanceCause = (cause) => cause instanceof ZstandardFrameAllowanceError ? cause : cause instanceof AnalysisResourceConstraintError && cause.cause instanceof ZstandardFrameAllowanceError ? cause.cause : undefined;
		projectZstandardFrameAllowance = (operation, error) => parseLimitConstraint(operation, "cpu", error, {
			retryable: false,
			limit: analysisSettingLimit(error.setting, error.value, error.source),
			reportedLimitContext: {
				setting: error.setting,
				value: error.value,
				source: error.source,
				minimum: error.minimum,
				maximum: error.maximum
			}
		});
	})))();
}

// dist/domain/symlinkTarget.js
var observedSymlinkTarget;
function init_symlinkTarget() {
	return (init_symlinkTarget = __esmMin((() => {
		init_strictUtf8();
		observedSymlinkTarget = (raw) => {
			return {
				text: isStrictUtf8(raw) ? raw.toString("utf8") : null,
				hex: raw.toString("hex")
			};
		};
	})))();
}

// dist/domain/jsonDuplicateMember.js
function parseJsonWithDuplicatePolicy(text, policy, read) {
	const reviver = typeof read === "function" ? read : undefined;
	const observation = typeof read === "object" ? read : undefined;
	let value;
	try {
		value = JSON.parse(text, reviver);
	} catch (cause) {
		return {
			ok: false,
			cause
		};
	}
	if (policy === "last-wins") return {
		ok: true,
		value
	};
	const members = observeJsonMembers(text, observation === undefined ? undefined : {
		...observation,
		root: value
	});
	if (members.duplicate !== undefined) return {
		ok: false,
		duplicate: members.duplicate
	};
	return members.firstObjectMember === undefined ? {
		ok: true,
		value
	} : {
		ok: true,
		value,
		firstObjectMember: members.firstObjectMember
	};
}
var QUOTE, BACKSLASH, parseJsonStringLiteral, parseLastWinsJson, decimalMemberPrefix, mayHaveDecimalMember, decimalMemberValue, JsonNumberSourceCursor, findDuplicateJsonMember, observeJsonMembers;
function init_jsonDuplicateMember() {
	return (init_jsonDuplicateMember = __esmMin((() => {
		init_isRecord();
		QUOTE = 34;
		BACKSLASH = 92;
		parseJsonStringLiteral = (raw) => JSON.parse(raw);
		parseLastWinsJson = (text, reviver) => JSON.parse(text, reviver);
		decimalMemberPrefix = String.raw`:[\t\r\n ]*-?\d+[.Ee]`;
		mayHaveDecimalMember = new RegExp(decimalMemberPrefix, "u");
		decimalMemberValue = /[\t\r\n ]*:[\t\r\n ]*(-?\d+(?:\.\d+(?:[Ee][+-]?\d+)?|[Ee][+-]?\d+))/y;
		JsonNumberSourceCursor = class {
			observation;
			#objects = [];
			#next;
			constructor(observation) {
				this.observation = observation;
				this.#next = asRecord(observation.root);
			}
			enter(object) {
				this.#objects.push(object ? this.#next : undefined);
				this.#next = undefined;
			}
			leave() {
				this.#objects.pop();
			}
			member(name, source, end) {
				const owner = this.#objects.at(-1);
				if (owner === undefined) return;
				const value = owner[name];
				this.#next = asRecord(value);
				if (name !== this.observation.name || typeof value !== "number") return;
				decimalMemberValue.lastIndex = end;
				const raw = decimalMemberValue.exec(source)?.[1];
				if (raw !== undefined) this.observation.read(owner, value, raw);
			}
		};
		findDuplicateJsonMember = (text) => observeJsonMembers(text).duplicate;
		observeJsonMembers = (text, observation) => {
			const cursor = observation !== undefined && mayHaveDecimalMember.test(text) ? new JsonNumberSourceCursor(observation) : undefined;
			const open = [];
			let expectName = false;
			let firstObjectMember;
			for (let index = 0; index < text.length; index++) {
				const code = text.charCodeAt(index);
				if (code === QUOTE) {
					const start = index;
					const shortEnd = start + 32;
					for (index++; index < shortEnd && text.charCodeAt(index) !== QUOTE; index++) if (text.charCodeAt(index) === BACKSLASH) index++;
					if (index >= shortEnd) {
						let quote = text.indexOf("\"", index);
						while (quote >= 0) {
							let escapeStart = quote;
							while (escapeStart > index && text.charCodeAt(escapeStart - 1) === BACKSLASH) escapeStart--;
							if ((quote - escapeStart) % 2 === 0) break;
							index = quote + 1;
							quote = text.indexOf("\"", index);
						}
						index = quote < 0 ? text.length : quote;
					}
					if (!expectName) continue;
					expectName = false;
					const names = open.at(-1);
					if (names === null || names === undefined) continue;
					const raw = text.slice(start, index + 1);
					const name = raw.includes("\\") ? JSON.parse(raw) : raw.slice(1, -1);
					if (open.length === 1) firstObjectMember ??= name;
					if (names.has(name)) return {
						firstObjectMember,
						duplicate: {
							name,
							offset: start
						}
					};
					names.add(name);
					cursor?.member(name, text, index + 1);
					continue;
				}
				switch (text[index]) {
					case "{":
						cursor?.enter(true);
						open.push(new Set());
						expectName = true;
						break;
					case "[":
						cursor?.enter(false);
						open.push(null);
						break;
					case "}":
					case "]":
						cursor?.leave();
						open.pop();
						expectName = false;
						break;
					case ",":
						expectName = open.at(-1) instanceof Set;
						break;
					default: break;
				}
			}
			return {
				firstObjectMember,
				duplicate: undefined
			};
		};
	})))();
}

// dist/domain/exactJsonNumber.js
var recordedJsonNumber, isExactJsonNumber, parseExactJson;
function init_exactJsonNumber() {
	return (init_exactJsonNumber = __esmMin((() => {
		init_jsonValue();
		init_safeJson();
		recordedJsonNumber = (source) => {
			const value = Number(source);
			if (isSafeNumber(source)) return value;
			return Number.isFinite(value) && Number.isInteger(value) && !isInteger(source) && compareNumber(source, String(value)) === 0 ? value : null;
		};
		isExactJsonNumber = (value, source) => {
			if (source === undefined || Object.is(value, -0) || recordedJsonNumber(source) === null) return false;
			const serialized = String(value);
			return source === serialized || recordedJsonNumber(serialized) !== null;
		};
		parseExactJson = (text) => {
			const parsed = safeParseJson(text, (_key, value, context) => {
				if (typeof value === "number" && !isExactJsonNumber(value, context?.source)) throw new RangeError("JSON numeric conversion would lose recorded data");
				return value;
			});
			if (!parsed.ok) return undefined;
			const value = ownedJsonValueSchema.safeParse(parsed.value);
			return value.success ? value.data : undefined;
		};
	})))();
}

// dist/domain/excerpt.js
var excerptText, ellipsisExcerpt, formattedEllipsisExcerpt, quotedExcerpt, excerptEnd;
function init_excerpt() {
	return (init_excerpt = __esmMin((() => {
		excerptText = (text) => text;
		ellipsisExcerpt = (text, maximum) => formattedEllipsisExcerpt(text, maximum);
		formattedEllipsisExcerpt = (text, maximum, format = (prefix) => prefix) => text.length <= maximum ? excerptText(format(text)) : excerptText(`${format(text.slice(0, excerptEnd(text, maximum)))}…`);
		quotedExcerpt = (text, maximum) => text.length <= maximum ? excerptText(JSON.stringify(text)) : excerptText(`${JSON.stringify(text.slice(0, excerptEnd(text, maximum)))}… (${String(text.length)} UTF-16 code units)`);
		excerptEnd = (text, maximum) => maximum > 0 && /[\uD800-\uDBFF]/u.test(text.charAt(maximum - 1)) ? maximum - 1 : Math.max(0, maximum);
	})))();
}

// dist/domain/artifactIdentity.js
var logicalPathNfc, normalizeJoinedLogicalPath, logicalPathEscapesRoot, artifactIdForContent, artifactIdForNode, occurrenceIdForLocation, artifactGraphDigest, artifactManifestId, artifactContradictionId, artifactEdgeId;
function init_artifactIdentity() {
	return (init_artifactIdentity = __esmMin((() => {
		init_artifactIntegrity();
		init_canonicalDigest();
		logicalPathNfc = (value) => value.normalize("NFC");
		normalizeJoinedLogicalPath = (value) => {
			if (value.includes("\0")) return value;
			return logicalPathNfc(posix.normalize(value).replace(/^\.\//u, ""));
		};
		logicalPathEscapesRoot = (path) => path.includes("\0") || path === ".." || path.startsWith("../") || path.startsWith("/");
		artifactIdForContent = (sha256) => `art_${digestCanonicalValue({ sha256 }, "Artifact")}`;
		artifactIdForNode = (node) => node.content_state === "virtual" ? `art_${digestCanonicalValue({
			sha256: node.sha256,
			content_state: "virtual"
		}, "Artifact")}` : artifactIdForContent(node.sha256);
		occurrenceIdForLocation = (input) => input.logicalPath === "." ? `occ_${digestCanonicalValue({ root: input.rootArtifactId }, "Artifact")}` : `occ_${digestCanonicalValue({
			root_artifact_id: input.rootArtifactId,
			logical_path: input.logicalPath,
			entry_kind: input.entryKind,
			...input.duplicateOrdinal === undefined ? {} : { duplicate_ordinal: input.duplicateOrdinal }
		}, "Artifact")}`;
		artifactGraphDigest = (input) => digestCanonicalValue({
			nodes: input.nodes,
			occurrences: input.occurrences,
			edges: input.edges,
			integrity_contradictions: input.contradictions
		}, "Artifact");
		artifactManifestId = (rootArtifactId, graphSha256) => `agm_${digestCanonicalValue({
			root_artifact_id: rootArtifactId,
			graph_sha256: graphSha256
		}, "Artifact")}`;
		artifactContradictionId = (input) => `ic_${digestCanonicalValue({
			root_artifact_id: input.rootArtifactId,
			logical_path: input.logicalPath,
			...artifactIntegrityPairOf(input.integrity)
		}, "Artifact")}`;
		artifactEdgeId = (edge, occurrence) => `edge_${digestCanonicalValue({
			parent_artifact_id: edge.parent_artifact_id,
			child_artifact_id: occurrence.artifact_id,
			relation: edge.relation,
			occurrence_id: edge.occurrence_id,
			logical_path: occurrence.logical_path
		}, "Artifact")}`;
	})))();
}

// dist/domain/apple/machoLoadCommandCodes.js
var LC_REQ_DYLD, LC, NAMES, machoLoadCommandName;
function init_machoLoadCommandCodes() {
	return (init_machoLoadCommandCodes = __esmMin((() => {
		LC_REQ_DYLD = 0x80000000;
		LC = {
			SEGMENT: 1,
			SYMTAB: 2,
			SYMSEG: 3,
			THREAD: 4,
			UNIXTHREAD: 5,
			LOADFVMLIB: 6,
			IDFVMLIB: 7,
			IDENT: 8,
			FVMFILE: 9,
			PREPAGE: 10,
			DYSYMTAB: 11,
			LOAD_DYLIB: 12,
			ID_DYLIB: 13,
			LOAD_DYLINKER: 14,
			ID_DYLINKER: 15,
			PREBOUND_DYLIB: 16,
			ROUTINES: 17,
			SUB_FRAMEWORK: 18,
			SUB_UMBRELLA: 19,
			SUB_CLIENT: 20,
			SUB_LIBRARY: 21,
			TWOLEVEL_HINTS: 22,
			PREBIND_CKSUM: 23,
			LOAD_WEAK_DYLIB: 0x80000018,
			SEGMENT_64: 25,
			ROUTINES_64: 26,
			UUID: 27,
			RPATH: 0x8000001c,
			CODE_SIGNATURE: 29,
			SEGMENT_SPLIT_INFO: 30,
			REEXPORT_DYLIB: 0x8000001f,
			LAZY_LOAD_DYLIB: 32,
			ENCRYPTION_INFO: 33,
			DYLD_INFO: 34,
			DYLD_INFO_ONLY: 0x80000022,
			LOAD_UPWARD_DYLIB: 0x80000023,
			VERSION_MIN_MACOSX: 36,
			VERSION_MIN_IPHONEOS: 37,
			FUNCTION_STARTS: 38,
			DYLD_ENVIRONMENT: 39,
			MAIN: 0x80000028,
			DATA_IN_CODE: 41,
			SOURCE_VERSION: 42,
			DYLIB_CODE_SIGN_DRS: 43,
			ENCRYPTION_INFO_64: 44,
			LINKER_OPTION: 45,
			LINKER_OPTIMIZATION_HINT: 46,
			VERSION_MIN_TVOS: 47,
			VERSION_MIN_WATCHOS: 48,
			NOTE: 49,
			BUILD_VERSION: 50,
			DYLD_EXPORTS_TRIE: 0x80000033,
			DYLD_CHAINED_FIXUPS: 0x80000034,
			FILESET_ENTRY: 0x80000035,
			ATOM_INFO: 54,
			FUNCTION_VARIANTS: 55,
			FUNCTION_VARIANT_FIXUPS: 56,
			TARGET_TRIPLE: 57,
			LAZY_LOAD_DYLIB_INFO: 58
		};
		NAMES = new Map(Object.entries(LC).map(([name, code]) => [code, `LC_${name}`]));
		machoLoadCommandName = (code) => NAMES.get(code);
	})))();
}

// dist/domain/apple/jvmClassFile.js
var MAX_JVM_CLASS_IDENTITY_BYTES, JVM_CLASS_IDENTITY_LIMIT_REASON, ClassFileCursor, readMajorVersion, hasJvmClassHeader, readConstantPool, readConstant, poolHasTag, hasValidPoolReferences, validMethodHandle, readAttributes, readMembers, isJvmClassFile;
function init_jvmClassFile() {
	return (init_jvmClassFile = __esmMin((() => {
		init_binaryContainer();
		MAX_JVM_CLASS_IDENTITY_BYTES = 16 * 1024 * 1024;
		JVM_CLASS_IDENTITY_LIMIT_REASON = "FAT/JVM identity is unresolved because the class identity scan exceeds the 16 MiB limit";
		ClassFileCursor = class {
			offset = 0;
			reader;
			constructor(bytes) {
				const view = bufferView(bytes);
				this.reader = new BinaryReader(view, false, "JVM class");
			}
			get remaining() {
				return this.reader.bytes.length - this.offset;
			}
			u1() {
				if (!this.has(1)) return null;
				return this.reader.u8(this.offset++);
			}
			u2() {
				if (!this.has(2)) return null;
				const value = this.reader.u16(this.offset);
				this.offset += 2;
				return value;
			}
			u4() {
				if (!this.has(4)) return null;
				const value = this.reader.u32(this.offset);
				this.offset += 4;
				return value;
			}
			skip(length) {
				if (!Number.isSafeInteger(length) || length < 0 || !this.has(length)) return false;
				this.offset += length;
				return true;
			}
			has(length) {
				return length <= this.remaining;
			}
		};
		readMajorVersion = (cursor) => {
			if (cursor.u4() !== 0xcafebabe) return null;
			const minor = cursor.u2();
			const major = cursor.u2();
			if (minor === null || major === null || major < 45) return null;
			return major < 56 || minor === 0 || minor === 65535 ? major : null;
		};
		hasJvmClassHeader = (bytes) => readMajorVersion(new ClassFileCursor(bytes)) !== null;
		readConstantPool = (cursor, count) => {
			if ((count - 1) * 3 + 14 > cursor.remaining) return null;
			const pool = {
				tags: Array.from({ length: count }, () => null),
				first: Array.from({ length: count }, () => null),
				second: Array.from({ length: count }, () => null)
			};
			for (let index = 1; index < count; index += 1) {
				const tag = cursor.u1();
				if (tag === null) return null;
				if (!readConstant(cursor, tag, index, pool)) return null;
				if (tag === 5 || tag === 6) index += 1;
			}
			return pool;
		};
		readConstant = (cursor, tag, index, pool) => {
			switch (tag) {
				case 1: {
					const length = cursor.u2();
					if (length === null || !cursor.skip(length)) return false;
					break;
				}
				case 3:
				case 4:
					if (cursor.u4() === null) return false;
					break;
				case 5:
				case 6:
					if (index + 1 >= pool.tags.length || !cursor.skip(8)) return false;
					break;
				case 7:
				case 8:
				case 16:
				case 19:
				case 20:
					pool.first[index] = cursor.u2();
					if (pool.first[index] === null) return false;
					break;
				case 9:
				case 10:
				case 11:
				case 12:
				case 15:
				case 17:
				case 18:
					pool.first[index] = tag === 15 ? cursor.u1() : cursor.u2();
					pool.second[index] = cursor.u2();
					if (pool.first[index] === null || pool.second[index] === null) return false;
					break;
				default: return false;
			}
			pool.tags[index] = tag;
			return true;
		};
		poolHasTag = (pool, index, ...tags) => index !== null && Number.isInteger(index) && index > 0 && tags.includes(pool.tags[index] ?? -1);
		hasValidPoolReferences = (pool, major) => {
			for (let index = 1; index < pool.tags.length; index += 1) {
				const tag = pool.tags[index] ?? null;
				const first = pool.first[index] ?? null;
				const second = pool.second[index] ?? null;
				if ([
					7,
					8,
					16,
					19,
					20
				].includes(tag ?? -1)) {
					if (!poolHasTag(pool, first, 1)) return false;
					if (tag === 16 && major < 51 || (tag === 19 || tag === 20) && major < 53) return false;
				} else if ([
					9,
					10,
					11
				].includes(tag ?? -1)) {
					if (!poolHasTag(pool, first, 7) || !poolHasTag(pool, second, 12)) return false;
				} else if (tag === 12) {
					if (!poolHasTag(pool, first, 1) || !poolHasTag(pool, second, 1)) return false;
				} else if (tag === 15 && !validMethodHandle(pool, first, second, major)) {
					return false;
				} else if (tag === 17 || tag === 18) {
					if (!poolHasTag(pool, second, 12) || major < (tag === 17 ? 55 : 51)) return false;
				}
			}
			return true;
		};
		validMethodHandle = (pool, kind, reference, major) => {
			if (kind === null || kind < 1 || kind > 9 || major < 51) return false;
			if (kind <= 4) return poolHasTag(pool, reference, 9);
			if (kind === 5 || kind === 8) return poolHasTag(pool, reference, 10);
			if (kind === 6 || kind === 7) return poolHasTag(pool, reference, ...major >= 52 ? [10, 11] : [10]);
			return poolHasTag(pool, reference, 11);
		};
		readAttributes = (cursor, pool, count) => {
			for (let index = 0; index < count; index += 1) {
				const name = cursor.u2();
				const length = cursor.u4();
				if (!poolHasTag(pool, name, 1) || length === null || !cursor.skip(length)) return false;
			}
			return true;
		};
		readMembers = (cursor, pool) => {
			const count = cursor.u2();
			if (count === null) return false;
			for (let index = 0; index < count; index += 1) {
				if (cursor.u2() === null) return false;
				const name = cursor.u2();
				const descriptor = cursor.u2();
				const attributes = cursor.u2();
				if (!poolHasTag(pool, name, 1) || !poolHasTag(pool, descriptor, 1) || attributes === null || !readAttributes(cursor, pool, attributes)) return false;
			}
			return true;
		};
		isJvmClassFile = (bytes) => {
			const cursor = new ClassFileCursor(bytes);
			const major = readMajorVersion(cursor);
			if (major === null) return false;
			const poolCount = cursor.u2();
			if (poolCount === null || poolCount === 0) return false;
			const pool = readConstantPool(cursor, poolCount);
			if (pool === null || !hasValidPoolReferences(pool, major)) return false;
			if (cursor.u2() === null) return false;
			const thisClass = cursor.u2();
			const superClass = cursor.u2();
			if (!poolHasTag(pool, thisClass, 7) || superClass === null || superClass !== 0 && !poolHasTag(pool, superClass, 7)) return false;
			const interfaces = cursor.u2();
			if (interfaces === null) return false;
			for (let index = 0; index < interfaces; index += 1) {
				const reference = cursor.u2();
				if (!poolHasTag(pool, reference, 7)) return false;
			}
			if (!readMembers(cursor, pool) || !readMembers(cursor, pool)) return false;
			const attributes = cursor.u2();
			return attributes !== null && readAttributes(cursor, pool, attributes) && cursor.remaining === 0;
		};
	})))();
}

// dist/domain/apple/machoContainer.js
var machoLoadCommandAlignment, MACHO_FORMAT, machoFailure, machoReader, readMachoHeaderPrefixFacts, FAT_SLICE_HEADER_PREFIX_BYTES, readFatSliceHeaders, FAT_MAGIC, FAT_MAGIC_64, FAT_CIGAM, FAT_CIGAM_64, MAX_FAT_ARCHITECTURES, KNOWN_MACHO_CPU_TYPES, thinMachoFormat, hasMachoMagic, readFatMagicFormat, readFatHeaderPrefix, readFatContainerHeader, fatTruncation, readFatContainerTable, decodeFatContainerTable, classifyFatContainerIdentity, classifyFatContainerEvidence, readFatJvmIdentityLimitIssue, readFatSliceDeclarations, findOverlappingFatSlices, fatSliceOverlapReason, fatUnaccountedBytes, validateFatSlice, inspectFatSliceBounds, inspectFatSliceAlignment, isAlignmentOnlyIssue, inspectFatSliceRange, validateFatSliceIdentity;
function init_machoContainer() {
	return (init_machoContainer = __esmMin((() => {
		init_binaryContainer();
		init_jvmClassFile();
		machoLoadCommandAlignment = (wide) => wide ? 8 : 4;
		MACHO_FORMAT = "macho";
		machoFailure = {
			malformed: (detail, site = {}) => ({
				kind: "malformed",
				format: MACHO_FORMAT,
				detail,
				...site
			}),
			truncated: (detail, site = {}) => ({
				kind: "truncated",
				format: MACHO_FORMAT,
				detail,
				...site
			}),
			unsupported: (detail, site = {}) => ({
				kind: "unsupported",
				format: MACHO_FORMAT,
				detail,
				undecodedContent: false,
				...site
			}),
			changed: (detail, site = {}) => ({
				kind: "changed",
				format: MACHO_FORMAT,
				detail,
				...site
			})
		};
		machoReader = (bytes, littleEndian) => BinaryReader.fromView(bytes, littleEndian, "Mach-O");
		readMachoHeaderPrefixFacts = (bytes) => {
			if (bytes.byteLength < 4) return {
				magic: null,
				format: null,
				identity: null
			};
			const magic = machoReader(bytes, false).u32(0);
			const format = thinMachoFormat(magic);
			if (format === null) return {
				magic,
				format: null,
				identity: null
			};
			if (bytes.byteLength < 12) return {
				magic,
				format,
				identity: null
			};
			const fields = machoReader(bytes, format.littleEndian);
			return {
				magic,
				format,
				identity: {
					cpuType: fields.u32(4),
					cpuSubtype: fields.u32(8)
				}
			};
		};
		FAT_SLICE_HEADER_PREFIX_BYTES = 12;
		readFatSliceHeaders = async (header, readRange, options) => {
			const sliceHeadersByOffset = new Map(options?.existing);
			const minSliceSize = options?.minSliceSize ?? 0;
			const includeMisaligned = options?.includeMisaligned === true;
			for (let index = 0; index < header.slices.length; index += 1) {
				const slice = header.slices[index];
				const rangeIssue = header.rangeIssues[index] ?? null;
				if (slice === undefined || rangeIssue !== null && (!includeMisaligned || !isAlignmentOnlyIssue(slice, rangeIssue))) continue;
				if (slice.size < minSliceSize) continue;
				if (options?.existing !== undefined) {
					const observed = sliceHeadersByOffset.get(slice.offset);
					if (observed !== undefined && observed.magic !== null) continue;
				}
				const observedLength = Math.min(12, slice.size);
				const thinHeader = await readRange(slice.offset, observedLength);
				sliceHeadersByOffset.set(slice.offset, readMachoHeaderPrefixFacts(thinHeader));
			}
			return {
				header,
				sliceHeadersByOffset
			};
		};
		FAT_MAGIC = 0xcafebabe;
		FAT_MAGIC_64 = 0xcafebabf;
		FAT_CIGAM = 0xbebafeca;
		FAT_CIGAM_64 = 0xbfbafeca;
		MAX_FAT_ARCHITECTURES = 128;
		KNOWN_MACHO_CPU_TYPES = [
			7,
			16777223,
			12,
			16777228,
			33554444,
			18,
			16777234
		];
		thinMachoFormat = (magic) => {
			if (![
				0xfeedface,
				0xfeedfacf,
				0xcefaedfe,
				0xcffaedfe
			].includes(magic)) return null;
			const wide = magic === 0xfeedfacf || magic === 0xcffaedfe;
			return {
				wide,
				littleEndian: magic === 0xcefaedfe || magic === 0xcffaedfe,
				headerSize: wide ? 32 : 28
			};
		};
		hasMachoMagic = (bytes) => {
			if (readMachoHeaderPrefixFacts(bytes).format !== null) return true;
			const fat = readFatHeaderPrefix(bytes);
			return fat.state !== "unknown" && fat.state !== "not-fat";
		};
		readFatMagicFormat = (magic) => {
			if (![
				FAT_MAGIC,
				FAT_MAGIC_64,
				FAT_CIGAM,
				FAT_CIGAM_64
			].includes(magic)) return null;
			return {
				magic,
				wide: magic === FAT_MAGIC_64 || magic === FAT_CIGAM_64,
				littleEndian: magic === FAT_CIGAM || magic === FAT_CIGAM_64
			};
		};
		readFatHeaderPrefix = (bytes) => {
			if (bytes.byteLength < 4) return {
				state: "unknown",
				requiredBytes: 4
			};
			const magic = machoReader(bytes, false).u32(0);
			const format = readFatMagicFormat(magic);
			if (format === null) return {
				state: "not-fat",
				magic
			};
			if (bytes.byteLength < 8) return {
				state: "incomplete",
				...format,
				requiredBytes: 8
			};
			const count = machoReader(bytes, format.littleEndian).u32(4);
			return {
				state: "parsed",
				...format,
				count,
				tableEnd: 8 + count * (format.wide ? 32 : 20)
			};
		};
		readFatContainerHeader = (bytes, fileSize) => {
			const prefix = readFatHeaderPrefix(bytes);
			if (prefix.state === "unknown" || prefix.state === "not-fat") return { state: "not-fat" };
			if (!Number.isSafeInteger(fileSize) || fileSize < bytes.byteLength) return {
				state: "malformed",
				reason: "FAT file size is invalid or contradicts retained bytes"
			};
			const table = decodeFatContainerTable(bytes, prefix);
			if (table.state !== "parsed") {
				if (table.state === "needs-data" && table.requiredBytes > fileSize) {
					if (prefix.state === "incomplete") return fatTruncation("FAT header", fileSize, table.requiredBytes);
					return hasJvmClassHeader(bytes) ? { state: "not-fat" } : fatTruncation("FAT table", fileSize, table.requiredBytes);
				}
				return table;
			}
			if (bytes.byteLength === fileSize && isJvmClassFile(bytes)) return { state: "not-fat" };
			if (table.tableEnd > fileSize) return { state: "not-fat" };
			return {
				...table,
				rangeIssues: table.slices.map((slice) => inspectFatSliceRange(slice, fileSize, table.tableEnd))
			};
		};
		fatTruncation = (structure, availableBytes, requiredBytes) => ({
			state: "truncated",
			reason: `${structure} is truncated: the file has ${availableBytes} bytes and the ${structure} needs ${requiredBytes}`,
			extent: {
				availableBytes,
				requiredBytes
			}
		});
		readFatContainerTable = (bytes) => decodeFatContainerTable(bytes, readFatHeaderPrefix(bytes));
		decodeFatContainerTable = (bytes, prefix) => {
			if (prefix.state === "unknown" || prefix.state === "not-fat") return { state: "not-fat" };
			if (prefix.state === "incomplete") return {
				state: "needs-data",
				requiredBytes: prefix.requiredBytes
			};
			const { magic, littleEndian, wide, count, tableEnd } = prefix;
			if (count === 0) return {
				state: "malformed",
				reason: "FAT header declares no architectures"
			};
			if (count > MAX_FAT_ARCHITECTURES) return { state: "not-fat" };
			if (tableEnd > bytes.byteLength) return {
				state: "needs-data",
				requiredBytes: tableEnd
			};
			const declarations = readFatSliceDeclarations(bytes.subarray(8, tableEnd), {
				count,
				wide,
				littleEndian
			});
			return declarations.status === "parsed" ? {
				state: "parsed",
				magic,
				count,
				wide,
				littleEndian,
				tableEnd,
				slices: declarations.slices
			} : {
				state: "malformed",
				reason: declarations.reason
			};
		};
		classifyFatContainerIdentity = (header, sliceHeaderAt, options) => {
			const ignoreAlignmentIssues = options?.ignoreAlignmentIssues === true;
			const effectiveRangeIssue = (index) => {
				const issue = header.rangeIssues[index] ?? null;
				if (issue === null) return null;
				const slice = header.slices[index];
				if (ignoreAlignmentIssues && slice !== undefined && isAlignmentOnlyIssue(slice, issue)) return null;
				return issue;
			};
			let invalidRange;
			for (let index = 0; index < header.slices.length; index += 1) {
				const issue = effectiveRangeIssue(index);
				if (issue !== null) {
					invalidRange = issue;
					break;
				}
			}
			if (invalidRange !== undefined && header.slices.some(({ cpuType }) => KNOWN_MACHO_CPU_TYPES.includes(cpuType))) return {
				state: "failed",
				failure: invalidRange
			};
			const missingHeaders = [];
			let observedMachO = false;
			let observedNonMachO = false;
			for (const [index, slice] of header.slices.entries()) {
				if (effectiveRangeIssue(index) !== null) continue;
				if (slice.size < 4) {
					observedNonMachO = true;
					continue;
				}
				const magic = sliceHeaderAt(slice.offset);
				if (magic === undefined || magic === null) missingHeaders.push(slice.offset);
				else if (thinMachoFormat(magic) !== null) observedMachO = true;
				else observedNonMachO = true;
			}
			if (observedNonMachO) return { state: "not-mach-o" };
			if (missingHeaders.length > 0) return {
				state: "needs-slice-header",
				offsets: missingHeaders
			};
			if (observedMachO) return invalidRange === undefined ? { state: "mach-o" } : {
				state: "failed",
				failure: invalidRange
			};
			return { state: "not-mach-o" };
		};
		classifyFatContainerEvidence = (header, prefix, sliceHeadersByOffset, options) => {
			const reader = machoReader(prefix, false);
			return classifyFatContainerIdentity(header, (offset) => {
				if (sliceHeadersByOffset?.has(offset)) return sliceHeadersByOffset.get(offset)?.magic;
				return offset <= prefix.byteLength - 4 ? reader.u32(offset) : undefined;
			}, options);
		};
		readFatJvmIdentityLimitIssue = async (header, identity, readAt) => {
			if (identity.state !== "failed") return null;
			for (const [index, slice] of header.slices.entries()) {
				if (header.rangeIssues[index] !== null || slice.size < 28) continue;
				const requested = Math.min(32, slice.size);
				const observed = await readAt(slice.offset, requested);
				const { format, identity: embedded } = readMachoHeaderPrefixFacts(observed);
				if (format !== null && embedded !== null && format.headerSize <= requested && format.headerSize <= observed.byteLength && validateFatSliceIdentity(slice, embedded) === null) return null;
			}
			return JVM_CLASS_IDENTITY_LIMIT_REASON;
		};
		readFatSliceDeclarations = (tableBytes, options) => {
			const { count, wide, littleEndian } = options;
			const entrySize = wide ? 32 : 20;
			if (tableBytes.byteLength < count * entrySize) return {
				status: "malformed",
				reason: "FAT table is truncated"
			};
			const fields = machoReader(tableBytes, littleEndian);
			const slices = [];
			for (let index = 0; index < count; index++) {
				const base = index * entrySize;
				const offset = wide ? safeUnsignedBinaryNumber(fields.word(base + 8, 64)) : fields.u32(base + 8);
				const size = wide ? safeUnsignedBinaryNumber(fields.word(base + 16, 64)) : fields.u32(base + 12);
				if (offset === null || size === null) return {
					status: "malformed",
					reason: "FAT offset or size exceeds the safe range"
				};
				slices.push({
					index,
					offset,
					size,
					alignmentExponent: fields.u32(base + (wide ? 24 : 16)),
					cpuType: fields.u32(base),
					cpuSubtype: fields.u32(base + 4),
					reserved: wide ? fields.u32(base + 28) : null
				});
			}
			return {
				status: "parsed",
				slices
			};
		};
		findOverlappingFatSlices = (declarations) => {
			const ranges = [...declarations].sort((a, b) => a.offset - b.offset);
			for (let index = 1; index < ranges.length; index++) {
				const previous = ranges[index - 1];
				const current = ranges[index];
				if (previous !== undefined && current !== undefined && current.offset < previous.offset + previous.size) return [previous, current];
			}
			return null;
		};
		fatSliceOverlapReason = (overlap) => `Mach-O slices ${overlap[0].index} and ${overlap[1].index} overlap.`;
		fatUnaccountedBytes = (tableEnd, fileSize, slices) => {
			const ordered = [...slices].sort((a, b) => a.offset - b.offset);
			let reach = tableEnd ?? ordered[0]?.offset ?? fileSize;
			let bytes = 0;
			let ranges = 0;
			let firstOffset = null;
			const gapUntil = (start, end) => {
				if (end <= start) return;
				bytes += end - start;
				ranges += 1;
				firstOffset ??= start;
			};
			for (const slice of ordered) {
				const alignment = 2 ** (slice.alignmentExponent ?? 0);
				gapUntil(Math.ceil(reach / alignment) * alignment, slice.offset);
				reach = Math.max(reach, slice.offset + slice.size);
			}
			gapUntil(reach, fileSize);
			return {
				bytes,
				ranges,
				firstOffset
			};
		};
		validateFatSlice = (declaration, containerSize, tableEnd, embedded) => {
			const rangeIssue = inspectFatSliceRange(declaration, containerSize, tableEnd);
			if (rangeIssue !== null) return rangeIssue.detail;
			return embedded === undefined ? null : validateFatSliceIdentity(declaration, embedded);
		};
		inspectFatSliceBounds = (declaration, containerSize, tableEnd) => {
			const { index, offset, size } = declaration;
			const field = `fat_arch[${index}]`;
			if (!Number.isSafeInteger(offset) || !Number.isSafeInteger(size) || size <= 0 || offset < tableEnd) return machoFailure.malformed(`FAT architecture ${index} has an invalid slice range`, { field });
			if (offset > containerSize || size > containerSize - offset) return machoFailure.truncated(`FAT architecture ${index} slice range extends beyond the file`, {
				offset,
				field,
				extent: {
					availableBytes: Math.max(0, containerSize - offset),
					requiredBytes: size
				}
			});
			return null;
		};
		inspectFatSliceAlignment = (declaration) => {
			const { index, offset, alignmentExponent } = declaration;
			if (!Number.isInteger(alignmentExponent) || alignmentExponent < 0 || alignmentExponent > 52) return machoFailure.unsupported(`FAT architecture ${index} alignment exponent ${alignmentExponent} is unsupported`, { field: `fat_arch[${index}]` });
			if (offset % 2 ** alignmentExponent !== 0) return machoFailure.malformed(`FAT architecture ${index} offset is not aligned to 2^${alignmentExponent}`, {
				offset,
				field: `fat_arch[${index}]`
			});
			return null;
		};
		isAlignmentOnlyIssue = (declaration, issue) => {
			const alignment = inspectFatSliceAlignment(declaration);
			return alignment !== null && alignment.kind === issue.kind && alignment.detail === issue.detail;
		};
		inspectFatSliceRange = (declaration, containerSize, tableEnd) => inspectFatSliceBounds(declaration, containerSize, tableEnd) ?? inspectFatSliceAlignment(declaration);
		validateFatSliceIdentity = (declaration, embedded) => embedded.cpuType === declaration.cpuType && embedded.cpuSubtype === declaration.cpuSubtype ? null : `FAT architecture ${declaration.index} CPU type/subtype disagrees with its Mach-O header`;
	})))();
}

// dist/domain/apple/machoLoadCommands.js
var MACHO_COMMON_HEADER_BYTES, MAX_LOAD_COMMAND_BYTES, MACHO_LOAD_COMMAND_HEADER_BYTES, machoWordReader, MACHO_HEADER_FLAGS_OFFSET, truncatedHeader, readMachoHeaderDeclarations, readMachoLoadCommandDeclarations, machoCommandTableIssue, readMachoLoadCommandTableHeader, readBoundedMachoLoadCommandTableHeader, validateMachoLoadCommandFraming, MachoLoadCommandCursor, DYLD_INFO_WORD_FIELDS, SYMTAB_WORD_FIELDS, FIXED_WORD_FIELDS, machoFixedWordFieldNames, decodeMachoFixedWordFields, decodeMachoWordFields, readMachoDyldInfoCommand, readMachoSymtabCommand, admitMachoSymtabRanges, readMachoLinkeditDataCommand, readMachoCommandStringBytes;
function init_machoLoadCommands() {
	return (init_machoLoadCommands = __esmMin((() => {
		init_binaryContainer();
		init_machoLoadCommandCodes();
		init_result();
		init_machoContainer();
		MACHO_COMMON_HEADER_BYTES = 28;
		MAX_LOAD_COMMAND_BYTES = 16 * 1024 * 1024;
		MACHO_LOAD_COMMAND_HEADER_BYTES = 8;
		machoWordReader = (bytes, littleEndian) => new BinaryReader(bufferView(bytes), littleEndian, "macho");
		MACHO_HEADER_FLAGS_OFFSET = 24;
		truncatedHeader = (wide, headerSize, fileSize) => `truncated Mach-O header: a ${wide ? 64 : 32}-bit header needs ${headerSize} bytes; the file has ${fileSize}`;
		readMachoHeaderDeclarations = (bytes, fileSize) => {
			const prefix = readMachoHeaderPrefixFacts(bytes);
			if (prefix.format === null) return ok(null);
			const { wide, headerSize, littleEndian } = prefix.format;
			if (bytes.byteLength < 28 || prefix.identity === null) return err(truncatedHeader(wide, headerSize, fileSize));
			const reader = machoWordReader(bytes, littleEndian);
			const commandBytes = reader.u32(20);
			return ok({
				headerSize,
				wide,
				littleEndian,
				commandCount: reader.u32(16),
				commandBytes,
				fileType: reader.u32(12),
				flags: reader.u32(24),
				identity: prefix.identity
			});
		};
		readMachoLoadCommandDeclarations = (bytes, fileSize) => {
			const parsed = readMachoHeaderDeclarations(bytes, fileSize);
			if (!parsed.ok || parsed.value === null) return parsed;
			const { wide, headerSize } = parsed.value;
			if (bytes.byteLength < headerSize) return err(truncatedHeader(wide, headerSize, fileSize));
			return parsed;
		};
		machoCommandTableIssue = ({ commandBytes, commandCount, headerSize }, fileSize) => {
			if (commandBytes > fileSize - headerSize) return {
				kind: "extent",
				message: `truncated Mach-O load commands: the header declares ${commandBytes} bytes after its ${headerSize}-byte header; the file has ${fileSize}`
			};
			if (commandCount * MACHO_LOAD_COMMAND_HEADER_BYTES > commandBytes) return {
				kind: "count",
				message: `Mach-O load command count ${commandCount} cannot fit in its ${commandBytes}-byte command table`
			};
			return null;
		};
		readMachoLoadCommandTableHeader = (bytes, fileSize) => {
			const parsed = readMachoLoadCommandDeclarations(bytes, fileSize);
			if (!parsed.ok || parsed.value === null) return parsed;
			const issue = machoCommandTableIssue(parsed.value, fileSize);
			return issue === null ? parsed : err(issue.message);
		};
		readBoundedMachoLoadCommandTableHeader = (bytes, fileSize, maxCommandBytes = MAX_LOAD_COMMAND_BYTES) => {
			const parsed = readMachoLoadCommandTableHeader(bytes, fileSize);
			if (!parsed.ok) return err({
				kind: "malformed",
				message: parsed.error
			});
			if (parsed.value === null) return ok(null);
			if (parsed.value.commandBytes > maxCommandBytes) return err({
				kind: "limit",
				message: `load commands occupy ${String(parsed.value.commandBytes)} bytes, above the ${String(maxCommandBytes)}-byte limit`
			});
			return ok(parsed.value);
		};
		validateMachoLoadCommandFraming = async (table, input) => {
			const commands = new MachoLoadCommandCursor(table);
			let window = input.prefix;
			let windowOffset = 0;
			while (commands.nextOffset !== null) {
				const offset = table.headerSize + commands.nextOffset;
				if (offset + MACHO_LOAD_COMMAND_HEADER_BYTES <= input.fileSize && (offset < windowOffset || offset + MACHO_LOAD_COMMAND_HEADER_BYTES > windowOffset + window.byteLength)) {
					windowOffset = offset;
					window = await input.readWindow(offset, Math.min(4096, input.fileSize - offset));
				}
				const relative = offset - windowOffset;
				const frame = commands.read(relative >= 0 ? window.subarray(relative, relative + MACHO_LOAD_COMMAND_HEADER_BYTES) : new Uint8Array(0));
				if (!frame.ok) return frame;
			}
			return commands.finish();
		};
		MachoLoadCommandCursor = class {
			table;
			#index = 0;
			#offset = 0;
			constructor(table) {
				this.table = table;
			}
			get nextOffset() {
				return this.#index < this.table.commandCount ? this.#offset : null;
			}
			read(bytes) {
				const { commandBytes, littleEndian, wide } = this.table;
				if (this.#offset + MACHO_LOAD_COMMAND_HEADER_BYTES > commandBytes || bytes.byteLength < MACHO_LOAD_COMMAND_HEADER_BYTES) return err(`load command ${this.#index} starts beyond sizeofcmds`);
				const reader = machoWordReader(bytes, littleEndian);
				const size = reader.u32(4);
				if (size < MACHO_LOAD_COMMAND_HEADER_BYTES || size % machoLoadCommandAlignment(wide) !== 0 || size > commandBytes - this.#offset) return err(`load command ${this.#index} at offset ${this.#offset} has invalid cmdsize ${size}`);
				const frame = {
					index: this.#index,
					offset: this.#offset,
					command: reader.u32(0),
					size
				};
				this.#index += 1;
				this.#offset += size;
				return ok(frame);
			}
			finish() {
				return this.#index === this.table.commandCount && this.#offset === this.table.commandBytes ? ok(null) : err(`load commands declare ${this.table.commandCount} commands but sizeofcmds holds ${this.table.commandBytes} bytes`);
			}
		};
		DYLD_INFO_WORD_FIELDS = [
			"rebase_off",
			"rebase_size",
			"bind_off",
			"bind_size",
			"weak_bind_off",
			"weak_bind_size",
			"lazy_bind_off",
			"lazy_bind_size",
			"export_off",
			"export_size"
		];
		SYMTAB_WORD_FIELDS = [
			"symoff",
			"nsyms",
			"stroff",
			"strsize"
		];
		FIXED_WORD_FIELDS = new Map([
			[LC.SYMTAB, SYMTAB_WORD_FIELDS],
			[LC.SYMSEG, ["offset", "size"]],
			[LC.DYSYMTAB, [
				"ilocalsym",
				"nlocalsym",
				"iextdefsym",
				"nextdefsym",
				"iundefsym",
				"nundefsym",
				"tocoff",
				"ntoc",
				"modtaboff",
				"nmodtab",
				"extrefsymoff",
				"nextrefsyms",
				"indirectsymoff",
				"nindirectsyms",
				"extreloff",
				"nextrel",
				"locreloff",
				"nlocrel"
			]],
			[LC.TWOLEVEL_HINTS, ["offset", "nhints"]],
			[LC.PREBIND_CKSUM, ["cksum"]],
			[LC.CODE_SIGNATURE, ["dataoff", "datasize"]],
			[LC.SEGMENT_SPLIT_INFO, ["dataoff", "datasize"]],
			[LC.ENCRYPTION_INFO, [
				"cryptoff",
				"cryptsize",
				"cryptid"
			]],
			[LC.DYLD_INFO, DYLD_INFO_WORD_FIELDS],
			[LC.DYLD_INFO_ONLY, DYLD_INFO_WORD_FIELDS],
			[LC.FUNCTION_STARTS, ["dataoff", "datasize"]],
			[LC.DATA_IN_CODE, ["dataoff", "datasize"]],
			[LC.DYLIB_CODE_SIGN_DRS, ["dataoff", "datasize"]],
			[LC.ENCRYPTION_INFO_64, [
				"cryptoff",
				"cryptsize",
				"cryptid",
				"pad"
			]],
			[LC.LINKER_OPTIMIZATION_HINT, ["dataoff", "datasize"]],
			[LC.DYLD_EXPORTS_TRIE, ["dataoff", "datasize"]],
			[LC.DYLD_CHAINED_FIXUPS, ["dataoff", "datasize"]],
			[LC.ATOM_INFO, ["dataoff", "datasize"]],
			[LC.FUNCTION_VARIANTS, ["dataoff", "datasize"]],
			[LC.FUNCTION_VARIANT_FIXUPS, ["dataoff", "datasize"]],
			[LC.LAZY_LOAD_DYLIB_INFO, ["dataoff", "datasize"]]
		]);
		machoFixedWordFieldNames = (command) => FIXED_WORD_FIELDS.get(command);
		decodeMachoFixedWordFields = (command, fieldBytes, littleEndian) => {
			const names = FIXED_WORD_FIELDS.get(command);
			return names === undefined ? undefined : decodeMachoWordFields(names, fieldBytes, littleEndian);
		};
		decodeMachoWordFields = (names, fieldBytes, littleEndian) => {
			if (fieldBytes.byteLength < names.length * 4) return null;
			const reader = machoWordReader(fieldBytes, littleEndian);
			return Object.fromEntries(names.map((name, index) => [name, reader.u32(index * 4)]));
		};
		readMachoDyldInfoCommand = (body, littleEndian) => decodeMachoWordFields(DYLD_INFO_WORD_FIELDS, body.subarray(8), littleEndian);
		readMachoSymtabCommand = (body, littleEndian) => decodeMachoWordFields(SYMTAB_WORD_FIELDS, body.subarray(8), littleEndian);
		admitMachoSymtabRanges = ({ symoff, nsyms, stroff, strsize }, wide, sliceSize) => {
			const width = wide ? 16 : 12;
			const symbolsEnd = symoff + nsyms * width;
			const stringsEnd = stroff + strsize;
			return symbolsEnd <= sliceSize && stringsEnd <= sliceSize ? {
				width,
				symbolsEnd,
				stringsEnd
			} : null;
		};
		readMachoLinkeditDataCommand = (command, body, littleEndian) => {
			const fields = decodeMachoFixedWordFields(command, body.subarray(8), littleEndian);
			if (fields === null || fields === undefined) return null;
			const { dataoff, datasize } = fields;
			if (dataoff === undefined || datasize === undefined) return null;
			return {
				dataOffset: dataoff,
				dataSize: datasize
			};
		};
		readMachoCommandStringBytes = (body, minimumOffset, littleEndian) => {
			if (body.byteLength < 12) return err({
				_tag: "InvalidMachoCommandString",
				reason: "truncated-offset"
			});
			const reader = machoWordReader(body, littleEndian);
			const offset = reader.u32(8);
			if (offset < minimumOffset || offset >= body.byteLength) return err({
				_tag: "InvalidMachoCommandString",
				reason: "invalid-offset",
				offset
			});
			const end = body.indexOf(0, offset);
			if (end < 0) return err({
				_tag: "InvalidMachoCommandString",
				reason: "unterminated"
			});
			return ok({
				offset,
				bytes: body.subarray(offset, end)
			});
		};
	})))();
}

// dist/domain/apple/machoCpuIdentity.js
var CPU_SUBTYPE_CAPABILITY_MASK, ARM64_HOST_SUBTYPE_PREFERENCE, X86_64_HOST_SUBTYPE_PREFERENCE, X86_HOST_SUBTYPE_PREFERENCE, ARM64_32_HOST_SUBTYPE_PREFERENCE, MACHO_HOST_SUBTYPE_PREFERENCE, machoHostSubtypeRank, machoCpuSubtypeBase, ARM32_SUBTYPES, machoKnownArm32Subtype, machoKnownArm64Subtype, machoKnownX86_64Subtype, machoArchitectureName, machoArchitectureFamily;
function init_machoCpuIdentity() {
	return (init_machoCpuIdentity = __esmMin((() => {
		CPU_SUBTYPE_CAPABILITY_MASK = 0xff000000;
		ARM64_HOST_SUBTYPE_PREFERENCE = [
			0,
			2,
			1
		];
		X86_64_HOST_SUBTYPE_PREFERENCE = [3];
		X86_HOST_SUBTYPE_PREFERENCE = [3];
		ARM64_32_HOST_SUBTYPE_PREFERENCE = [1];
		MACHO_HOST_SUBTYPE_PREFERENCE = {
			7: X86_HOST_SUBTYPE_PREFERENCE,
			16777223: X86_64_HOST_SUBTYPE_PREFERENCE,
			16777228: ARM64_HOST_SUBTYPE_PREFERENCE,
			33554444: ARM64_32_HOST_SUBTYPE_PREFERENCE
		};
		machoHostSubtypeRank = (cpuType, cpuSubtype) => {
			const preference = MACHO_HOST_SUBTYPE_PREFERENCE[cpuType] ?? [];
			const rank = preference.indexOf(machoCpuSubtypeBase(cpuSubtype));
			return rank < 0 ? preference.length : rank;
		};
		machoCpuSubtypeBase = (cpuSubtype) => cpuSubtype & ~CPU_SUBTYPE_CAPABILITY_MASK;
		ARM32_SUBTYPES = new Map([
			[0, "arm"],
			[5, "armv4t"],
			[6, "armv6"],
			[7, "armv5tej"],
			[8, "xscale"],
			[9, "armv7"],
			[10, "armv7f"],
			[11, "armv7s"],
			[12, "armv7k"],
			[13, "armv8"],
			[14, "armv6m"],
			[15, "armv7m"],
			[16, "armv7em"],
			[17, "armv8m.main"],
			[18, "armv8m.base"],
			[19, "armv8.1m.main"]
		]);
		machoKnownArm32Subtype = (cpuSubtype) => ARM32_SUBTYPES.get(machoCpuSubtypeBase(cpuSubtype));
		machoKnownArm64Subtype = (cpuSubtype) => {
			switch (machoCpuSubtypeBase(cpuSubtype)) {
				case 0: return "arm64";
				case 1: return "arm64v8";
				case 2: return "arm64e";
				case 12: return "arm64e.x1";
				default: return undefined;
			}
		};
		machoKnownX86_64Subtype = (cpuSubtype) => {
			switch (machoCpuSubtypeBase(cpuSubtype)) {
				case 3: return "x86_64";
				case 8: return "x86_64h";
				default: return undefined;
			}
		};
		machoArchitectureName = (cpuType, cpuSubtype) => {
			if (cpuType === 16777228) {
				return machoKnownArm64Subtype(cpuSubtype) ?? "arm64";
			}
			if (cpuType === 33554444) return "arm64_32";
			if (cpuType === 16777223) return machoKnownX86_64Subtype(cpuSubtype) ?? "x86_64";
			if (cpuType === 7) return "i386";
			if (cpuType === 12) return "arm";
			return `cpu-${cpuType.toString(16)}`;
		};
		machoArchitectureFamily = (architecture) => {
			if (architecture === "arm64e.x1") return "arm64e";
			if (architecture === "arm64v8") return "arm64";
			return architecture;
		};
	})))();
}

// dist/domain/portablePathSegment.js
var windowsDestinationPathIssue, WINDOWS_RESERVED_FILENAME_CHARACTER, hasWindowsReservedFilenameCharacter, hasWindowsTrailingDotOrSpace, isWindowsNullDeviceName, WINDOWS_DEVICE_NAME_STEMS, WINDOWS_RESERVED_DEVICE_NAME, isPortablePathSegment;
function init_portablePathSegment() {
	return (init_portablePathSegment = __esmMin((() => {
		windowsDestinationPathIssue = (path) => {
			if (path.includes("\\")) return "backslash";
			if (path.includes(":")) return "colon";
			if (/[\u0001-\u001f]/u.test(path)) return "control";
			return undefined;
		};
		WINDOWS_RESERVED_FILENAME_CHARACTER = /[*?"<>|]/u;
		hasWindowsReservedFilenameCharacter = (name) => WINDOWS_RESERVED_FILENAME_CHARACTER.test(name);
		hasWindowsTrailingDotOrSpace = (name) => /[. ]$/u.test(name);
		isWindowsNullDeviceName = (name) => /^nul$/iu.test(name);
		WINDOWS_DEVICE_NAME_STEMS = "con|conin\\$|conout\\$|prn|aux|nul|com[0-9¹²³]|lpt[0-9¹²³]";
		WINDOWS_RESERVED_DEVICE_NAME = new RegExp(`^(?:${WINDOWS_DEVICE_NAME_STEMS})(?: *\\.|$)`, "iu");
		isPortablePathSegment = (segment) => segment.length > 0 && segment !== "." && segment !== ".." && !segment.includes("/") && !segment.includes("\0") && windowsDestinationPathIssue(segment) === undefined && !WINDOWS_RESERVED_FILENAME_CHARACTER.test(segment) && !WINDOWS_RESERVED_DEVICE_NAME.test(segment) && !hasWindowsTrailingDotOrSpace(segment);
	})))();
}

// dist/domain/artifactExpansionBudget.js
var ARTIFACT_EXPANSION_RATIO, MINIMUM_ARTIFACT_EXPANDED_BYTES, artifactExpansionBudgetBytes;
function init_artifactExpansionBudget() {
	return (init_artifactExpansionBudget = __esmMin((() => {
		ARTIFACT_EXPANSION_RATIO = 500;
		MINIMUM_ARTIFACT_EXPANDED_BYTES = 256 * 1024 * 1024;
		artifactExpansionBudgetBytes = (archiveBytes) => Math.max(MINIMUM_ARTIFACT_EXPANDED_BYTES, Math.min(Number.MAX_SAFE_INTEGER, Math.floor(archiveBytes) * ARTIFACT_EXPANSION_RATIO));
	})))();
}

// dist/domain/compression/zstandardFrameWire.js
/**
* RFC 8878 §3.1 frame extent after its magic. The caller supplies inspected
* fields and skips opaque bytes, which remain the native decoder's concern.
*/
function* zstandardFrameReads(kind, offset) {
	let cursor = offset + 4;
	const header = (length, inspect) => frameRead(length, inspect, "truncated_frame_header", offset);
	if (kind === "skippable") {
		const userSize = yield header(4, true);
		yield frameRead(u32(userSize, 0), false, "truncated_block", cursor + 4);
		return undefined;
	}
	const descriptor = (yield header(1, true))[0] ?? 0;
	if (descriptor & 8) return {
		code: "reserved_frame_descriptor",
		offset
	};
	const singleSegment = (descriptor & 32) !== 0;
	const dictionaryFlag = descriptor & 3;
	const dictionaryBytes = dictionaryFlag === 3 ? 4 : dictionaryFlag;
	const contentSizeFlag = descriptor >>> 6;
	const contentSizeBytes = contentSizeFlag === 0 ? Number(singleSegment) : 2 ** contentSizeFlag;
	const headerRest = Number(!singleSegment) + dictionaryBytes + contentSizeBytes;
	yield header(headerRest, false);
	cursor += 1 + headerRest;
	for (;;) {
		const block = u24(yield frameRead(3, true, "truncated_block", cursor), 0);
		const type = block >>> 1 & 3;
		if (type === 3) return {
			code: "reserved_block",
			offset: cursor
		};
		cursor += 3;
		const length = type === 1 ? 1 : block >>> 3;
		yield frameRead(length, false, "truncated_block", cursor);
		cursor += length;
		if (block & 1) break;
	}
	if (descriptor & 4) yield frameRead(4, false, "truncated_checksum", cursor);
	return undefined;
}
var ZSTD_MAGIC, ZSTD_MAGIC_BYTES, SKIPPABLE_MAGIC_MIN, SKIPPABLE_MAGIC_MAX, SKIPPABLE_MAGIC_REST, ZSTANDARD_MAGIC_BYTES, ZSTANDARD_TRUNCATION_REASONS, u24, u32, zstandardFrameMagicStatus, zstandardFrameKind, frameRead;
function init_zstandardFrameWire() {
	return (init_zstandardFrameWire = __esmMin((() => {
		ZSTD_MAGIC = 0xfd2fb528;
		ZSTD_MAGIC_BYTES = [
			40,
			181,
			47,
			253
		];
		SKIPPABLE_MAGIC_MIN = 407710288;
		SKIPPABLE_MAGIC_MAX = 407710303;
		SKIPPABLE_MAGIC_REST = [
			42,
			77,
			24
		];
		ZSTANDARD_MAGIC_BYTES = 4;
		ZSTANDARD_TRUNCATION_REASONS = [
			"truncated_frame_header",
			"truncated_block",
			"truncated_checksum"
		];
		u24 = (bytes, offset) => (bytes[offset] ?? 0) | (bytes[offset + 1] ?? 0) << 8 | (bytes[offset + 2] ?? 0) << 16;
		u32 = (bytes, offset) => (u24(bytes, offset) | (bytes[offset + 3] ?? 0) << 24) >>> 0;
		zstandardFrameMagicStatus = (bytes, offset) => {
			const remaining = bytes.length - offset;
			if (remaining <= 0) return "incomplete";
			if (remaining >= 4) {
				const magic = u32(bytes, offset);
				if (magic === ZSTD_MAGIC) return "zstd";
				if (magic >= SKIPPABLE_MAGIC_MIN && magic <= SKIPPABLE_MAGIC_MAX) return "skippable";
				return "none";
			}
			let matchesZstd = true;
			for (let index = 0; index < remaining; index += 1) if (bytes[offset + index] !== ZSTD_MAGIC_BYTES[index]) {
				matchesZstd = false;
				break;
			}
			if (matchesZstd) return "incomplete";
			const first = bytes[offset];
			if (first < 80 || first > 95) return "none";
			for (let index = 1; index < remaining; index += 1) if (bytes[offset + index] !== SKIPPABLE_MAGIC_REST[index - 1]) return "none";
			return "incomplete";
		};
		zstandardFrameKind = (bytes, offset) => {
			const status = zstandardFrameMagicStatus(bytes, offset);
			return status === "zstd" || status === "skippable" ? status : undefined;
		};
		frameRead = (length, inspect, eof, failureOffset) => ({
			length,
			inspect,
			eof,
			failureOffset
		});
	})))();
}

export { inspectFatSliceBounds as $, zstandardWorkLimitFacts as $t, decodeMachoFixedWordFields as A, ellipsisExcerpt as At, readMachoLoadCommandDeclarations as B, findDuplicateJsonMember as Bt, machoHostSubtypeRank as C, artifactIdForNode as Ct, MAX_LOAD_COMMAND_BYTES as D, logicalPathNfc as Dt, machoKnownX86_64Subtype as E, logicalPathEscapesRoot as Et, readBoundedMachoLoadCommandTableHeader as F, quotedExcerpt as Ft, classifyFatContainerEvidence as G, init_symlinkTarget as Gt, readMachoSymtabCommand as H, parseJsonStringLiteral as Ht, readMachoCommandStringBytes as I, init_exactJsonNumber as It, fatUnaccountedBytes as J, currentZstandardFrameAllowance as Jt, classifyFatContainerIdentity as K, observedSymlinkTarget as Kt, readMachoDyldInfoCommand as L, isExactJsonNumber as Lt, machoCommandTableIssue as M, excerptText as Mt, machoFixedWordFieldNames as N, formattedEllipsisExcerpt as Nt, MachoLoadCommandCursor as O, normalizeJoinedLogicalPath as Ot, machoWordReader as P, init_excerpt as Pt, inspectFatSliceAlignment as Q, zstandardMaxFramesSchema as Qt, readMachoHeaderDeclarations as R, parseExactJson as Rt, machoCpuSubtypeBase as S, artifactIdForContent as St, machoKnownArm64Subtype as T, init_artifactIdentity as Tt, validateMachoLoadCommandFraming as U, parseJsonWithDuplicatePolicy as Ut, readMachoLoadCommandTableHeader as V, init_jsonDuplicateMember as Vt, MACHO_FORMAT as W, parseLastWinsJson as Wt, hasMachoMagic as X, projectZstandardFrameAllowance as Xt, findOverlappingFatSlices as Y, init_zstandardFrameAllowance as Yt, init_machoContainer as Z, zstandardFrameAllowanceCause as Zt, X86_64_HOST_SUBTYPE_PREFERENCE as _, init_machoLoadCommandCodes as _t, zstandardFrameReads as a, currentAnalysisOperationSnapshot as an, readFatJvmIdentityLimitIssue as at, machoArchitectureFamily as b, artifactEdgeId as bt, WINDOWS_DEVICE_NAME_STEMS as c, runWithAnalysisOperationSnapshot as cn, readMachoHeaderPrefixFacts as ct, init_portablePathSegment as d, MAX_JVM_CLASS_IDENTITY_BYTES as dt, init_parseFailureAnalysisError as en, inspectFatSliceRange as et, isPortablePathSegment as f, hasJvmClassHeader as ft, ARM64_HOST_SUBTYPE_PREFERENCE as g, LC_REQ_DYLD as gt, ARM64_32_HOST_SUBTYPE_PREFERENCE as h, LC as ht, zstandardFrameMagicStatus as i, toolsListPageBudgetConstraint as in, readFatHeaderPrefix as it, init_machoLoadCommands as j, excerptEnd as jt, admitMachoSymtabRanges as k, occurrenceIdForLocation as kt, hasWindowsReservedFilenameCharacter as l, init_positiveDecimalInteger as ln, validateFatSlice as lt, windowsDestinationPathIssue as m, isJvmClassFile as mt, init_zstandardFrameWire as n, parseFailureAnalysisError as nn, readFatContainerHeader as nt, artifactExpansionBudgetBytes as o, currentAnalysisSettingOverride as on, readFatSliceDeclarations as ot, isWindowsNullDeviceName as p, init_jvmClassFile as pt, fatSliceOverlapReason as q, ZstandardFrameAllowanceError as qt, zstandardFrameKind as r, parseLimitConstraint as rn, readFatContainerTable as rt, init_artifactExpansionBudget as s, init_analysisOperationSnapshot as sn, readFatSliceHeaders as st, ZSTANDARD_TRUNCATION_REASONS as t, isParseLimit as tn, machoFailure as tt, hasWindowsTrailingDotOrSpace as u, positiveDecimalIntegerSchema as un, validateFatSliceIdentity as ut, X86_HOST_SUBTYPE_PREFERENCE as v, machoLoadCommandName as vt, machoKnownArm32Subtype as w, artifactManifestId as wt, machoArchitectureName as x, artifactGraphDigest as xt, init_machoCpuIdentity as y, artifactContradictionId as yt, readMachoLinkeditDataCommand as z, recordedJsonNumber as zt };