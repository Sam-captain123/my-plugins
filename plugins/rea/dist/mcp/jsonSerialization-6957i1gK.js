import { t as __esmMin } from "./rolldown-runtime-2uK-DVrA.js";
import { F as AnalysisError, z as init_analysisErrorBase } from "./analysisErrorCore-b9O9_YS5.js";
import { i as init_budget, r as Budget } from "./errorMessage-B_Z4p8KG.js";
import { S as isImmutableJsonSnapshot, vt as init_hasUnpairedSurrogate, x as init_immutableJson, xt as splitsSurrogatePair } from "./jsonValue-CgKR-vlZ.js";
import { z } from "zod";
import { createHash } from "node:crypto";

// dist/kernel/sha256Hex.js
var sha256Hex;
function init_sha256Hex() {
	return (init_sha256Hex = __esmMin((() => {
		sha256Hex = (data, encoding) => (typeof data === "string" && encoding !== undefined ? createHash("sha256").update(data, encoding) : createHash("sha256").update(data)).digest("hex");
	})))();
}

// dist/domain/digests.js
var SHA256_PATTERN, digestSchema, prefixedDigestSchema, isDigest;
function init_digests() {
	return (init_digests = __esmMin((() => {
		SHA256_PATTERN = /^[a-f0-9]{64}$/u;
		digestSchema = z.string().regex(SHA256_PATTERN);
		prefixedDigestSchema = (prefix) => z.string().regex(new RegExp(`^${prefix}_[a-f0-9]{64}$`, "u"), `Expected a ${prefix}_ prefixed lowercase sha256 digest`);
		isDigest = (value) => typeof value === "string" && SHA256_PATTERN.test(value);
	})))();
}

// dist/domain/fixedAllowanceRemediation.js
var FIXED_ALLOWANCE_KINDS, unchangedRequest, fixedAllowanceRemediation, fixedAllowanceOptions, fixedProducerInputAllowance;
function init_fixedAllowanceRemediation() {
	return (init_fixedAllowanceRemediation = __esmMin((() => {
		FIXED_ALLOWANCE_KINDS = [
			"parser",
			"count",
			"bytes",
			"report",
			"output",
			"input",
			"capture",
			"live",
			"work"
		];
		unchangedRequest = "Repeating the unchanged request fails the same way.";
		fixedAllowanceRemediation = (allowance, kind) => {
			switch (kind) {
				case "parser": return `${allowance} is a fixed allowance. Worker memory limits, inherited limits, and additional host memory do not raise it. Select another complete input within the allowance when that preserves the needed observation. ${unchangedRequest}`;
				case "count": return `${allowance} is a fixed count. Waiting for an active analysis to finish does not raise it. ${unchangedRequest}`;
				case "bytes": return `${allowance} is a fixed byte allowance. Waiting for an active analysis to finish does not raise it. ${unchangedRequest}`;
				case "report": return `${allowance} is a fixed report allowance. This refusal does not leave a completed report or Evidence record to retrieve, and complete CLI JSON does not raise it. ${unchangedRequest}`;
				case "output": return `${allowance} is a fixed output representation allowance. This refusal may leave a completed report or Evidence record to retrieve, and complete CLI JSON can stream the result without this allowance. ${unchangedRequest}`;
				case "input": return `Select a suitable complete artifact within ${allowance}. Increasing an evidence-reply file-size allowance does not admit this input. Do not truncate required bytes. ${unchangedRequest}`;
				case "capture": return `${allowance} is a fixed capture allowance. Worker memory limits, inherited limits, and additional host memory do not raise it. ${unchangedRequest}`;
				case "live": return `${allowance} is a fixed capture allowance. Worker memory limits, inherited limits, and additional host memory do not raise it. Capturing the same output exceeds the allowance again; live output may change between requests.`;
				case "work": return `${allowance} is a fixed work allowance. Worker CPU limits and additional CPU time do not raise it. Select another complete artifact within the allowance. ${unchangedRequest}`;
			}
		};
		fixedAllowanceOptions = (allowance, kind, facts = {}) => ({
			retryable: false,
			fixedAllowance: {
				name: allowance,
				kind,
				...facts
			}
		});
		fixedProducerInputAllowance = (bytes, allowance) => fixedAllowanceOptions(allowance, "input", {
			limit: bytes,
			unit: "bytes"
		});
	})))();
}

// dist/domain/jsonStringByteLength.js
var jsonControlEscapeLength, jsonStringCharacterByteLength, jsonStringByteLength;
function init_jsonStringByteLength() {
	return (init_jsonStringByteLength = __esmMin((() => {
		init_hasUnpairedSurrogate();
		jsonControlEscapeLength = (unit) => unit === 8 || unit === 9 || unit === 10 || unit === 12 || unit === 13 ? 2 : 6;
		jsonStringCharacterByteLength = (value, index) => {
			const unit = value.charCodeAt(index);
			if (unit === 34 || unit === 92) return 2;
			if (unit < 32) return jsonControlEscapeLength(unit);
			if (unit < 128) return 1;
			if (unit < 2048) return 2;
			if (unit >= 55296 && unit <= 57343) return splitsSurrogatePair(value, index + 1) ? 4 : 6;
			return 3;
		};
		jsonStringByteLength = (value, budget = Number.POSITIVE_INFINITY) => {
			let index = 0;
			let bytes = 2;
			if (value.length >= 1024 && value.length + 2 <= budget) {
				const prefixEnd = /["\\\u0000-\u001f\ud800-\udfff]/.exec(value)?.index ?? value.length;
				const prefix = prefixEnd === value.length ? value : value.slice(0, prefixEnd);
				const prefixBytes = Buffer.byteLength(prefix, "utf8") + 2;
				if (prefixBytes <= budget) {
					index = prefixEnd;
					bytes = prefixBytes;
				}
			}
			for (; index < value.length && bytes <= budget; index++) {
				const charBytes = jsonStringCharacterByteLength(value, index);
				bytes += charBytes;
				if (charBytes === 4) index++;
			}
			return bytes;
		};
	})))();
}

// dist/domain/unicodeCodePointOrder.js
var compareUnicodeCodePoints, compositeKey;
function init_unicodeCodePointOrder() {
	return (init_unicodeCodePointOrder = __esmMin((() => {
		compareUnicodeCodePoints = (left, right) => {
			if (left === right) return 0;
			let index = 0;
			while (index < left.length && index < right.length) {
				const leftPoint = left.codePointAt(index) ?? 0;
				const rightPoint = right.codePointAt(index) ?? 0;
				const difference = leftPoint - rightPoint;
				if (difference !== 0) return difference;
				index += leftPoint > 65535 ? 2 : 1;
			}
			return index === left.length ? -1 : 1;
		};
		compositeKey = (parts) => JSON.stringify(parts);
	})))();
}

// dist/domain/residualUnknownGraphError.js
var describeResidualUnknownGraphConstraint, InvalidResidualUnknownGraphError;
function init_residualUnknownGraphError() {
	return (init_residualUnknownGraphError = __esmMin((() => {
		describeResidualUnknownGraphConstraint = (constraint) => {
			switch (constraint.kind) {
				case "history_gap": return `Residual unknown ${constraint.unknown_id} revision history has a gap`;
				case "revision_chain": return `Residual unknown ${constraint.unknown_id} revision chain is broken`;
				case "missing_evidence": return `Residual unknown references missing evidence ${constraint.evidence_id}`;
				case "missing_unknown": return `Residual unknown references missing unknown ${constraint.related_unknown_id}`;
				case "contradicting_evidence": return `Residual unknown ${constraint.unknown_id} retains contradicting evidence`;
				case "resolution_unproven": return `Residual unknown ${constraint.unknown_id} has no qualifying resolution evidence`;
				case "dependency_cycle": return "Residual unknown dependency graph contains a cycle";
			}
		};
		InvalidResidualUnknownGraphError = class extends TypeError {
			constraint;
			constructor(constraint) {
				super(describeResidualUnknownGraphConstraint(constraint));
				this.constraint = constraint;
				this.name = "InvalidResidualUnknownGraphError";
			}
		};
	})))();
}

// dist/domain/inputArgumentGuidance.js
var PROCEDURE_OPERATIONS, ADDRESS_OPERATIONS, PATTERN_OPERATIONS, QUERY_OPERATIONS, argumentCorrection, PROCEDURE_INSTEAD_OF_ADDRESS, ADDRESS_INSTEAD_OF_PROCEDURE, PATTERN_INSTEAD_OF_QUERY, QUERY_INSTEAD_OF_PATTERN, INSTRUCTION_QUERY_ALIASES, instructionQueryInstead, knownArgumentMistakeGuidance, knownArgumentMistakeRemediation, knownViewMistakeGuidance;
function init_inputArgumentGuidance() {
	return (init_inputArgumentGuidance = __esmMin((() => {
		PROCEDURE_OPERATIONS = new Set([
			"analyze_function",
			"annotate_native_function",
			"inspect_native_api",
			"inspect_procedure_hardware_instructions",
			"procedure_address",
			"procedure_assembly",
			"procedure_callees",
			"procedure_callers",
			"procedure_info",
			"procedure_pseudo_code",
			"procedure_references",
			"read_function_instructions",
			"trace_native_values"
		]);
		ADDRESS_OPERATIONS = new Set([
			"address_name",
			"address_to_file_offset",
			"comment",
			"get_call_graph",
			"goto_address",
			"inline_comment",
			"inspect_address_context",
			"inspect_native_instruction",
			"next_address",
			"prev_address",
			"read_bytes",
			"resolve_containing_procedure",
			"resolve_native_call_targets",
			"set_address_name",
			"set_bookmark",
			"set_comment",
			"set_inline_comment",
			"unset_bookmark",
			"xrefs"
		]);
		PATTERN_OPERATIONS = new Set([
			"analyze_swift_types",
			"get_objc_classes",
			"search_bytes",
			"search_procedures",
			"search_strings"
		]);
		QUERY_OPERATIONS = new Set(["search_guidance", "trace_feature"]);
		argumentCorrection = (given, expected, detail = "") => ({
			expected,
			message: `Unrecognized argument '${given}'; did you mean '${expected}'?`,
			remediation: `Use '${expected}'${detail} instead of '${given}'.`
		});
		PROCEDURE_INSTEAD_OF_ADDRESS = argumentCorrection("address", "procedure", " (a procedure name or address)");
		ADDRESS_INSTEAD_OF_PROCEDURE = argumentCorrection("procedure", "address");
		PATTERN_INSTEAD_OF_QUERY = argumentCorrection("query", "pattern");
		QUERY_INSTEAD_OF_PATTERN = argumentCorrection("pattern", "query");
		INSTRUCTION_QUERY_ALIASES = new Set([
			"pattern",
			"query",
			"immediate",
			"constant",
			"value"
		]);
		instructionQueryInstead = (argumentName) => ({
			expected: "scalar",
			message: `Unrecognized argument '${argumentName}'; search_instructions takes mnemonic, operand, or scalar.`,
			remediation: "Use 'scalar' for an immediate value, 'mnemonic' for the instruction name, or 'operand' for operand text."
		});
		knownArgumentMistakeGuidance = (operation, argumentName) => {
			if (operation === undefined) return undefined;
			if (operation === "search_instructions" && INSTRUCTION_QUERY_ALIASES.has(argumentName)) return instructionQueryInstead(argumentName);
			if (argumentName === "address" && PROCEDURE_OPERATIONS.has(operation)) return PROCEDURE_INSTEAD_OF_ADDRESS;
			if (argumentName === "procedure" && ADDRESS_OPERATIONS.has(operation)) return ADDRESS_INSTEAD_OF_PROCEDURE;
			if (argumentName === "query" && PATTERN_OPERATIONS.has(operation)) return PATTERN_INSTEAD_OF_QUERY;
			if (argumentName === "pattern" && QUERY_OPERATIONS.has(operation)) return QUERY_INSTEAD_OF_PATTERN;
			return undefined;
		};
		knownArgumentMistakeRemediation = (operation, issues) => {
			const hints = [];
			const seen = new Set();
			for (const issue of issues) {
				if (issue.reason !== "unknown_argument" || issue.path.length !== 1) continue;
				const key = issue.path[0];
				if (typeof key !== "string") continue;
				const guidance = knownArgumentMistakeGuidance(operation, key);
				if (guidance !== undefined && issue.expected === guidance.expected && !seen.has(guidance.remediation)) {
					seen.add(guidance.remediation);
					hints.push(guidance.remediation);
				}
			}
			return hints.length === 0 ? undefined : hints.join(" ");
		};
		knownViewMistakeGuidance = (operation, input, path) => {
			if (operation !== "inspect_analysis_view") return undefined;
			const isViewProjection = path.length >= 2 && path[path.length - 2] === "view" && path[path.length - 1] === "projection";
			if (!isViewProjection) return undefined;
			const rawView = typeof input === "object" && input !== null ? input.view ?? input.input?.view : undefined;
			if (typeof rawView !== "object" || rawView === null) return undefined;
			const viewRecord = rawView;
			if (viewRecord.kind === "javascript" && viewRecord.collection === "modules" && viewRecord.projection === undefined) {
				return {
					message: "To page modules, use view: { kind: 'page', collection: 'modules' }. For module references, specify projection: 'references'.",
					remediation: "Use view: { kind: 'page', collection: 'modules' } to page modules, or set projection: 'references'."
				};
			}
			return undefined;
		};
	})))();
}

// dist/domain/evidenceErrors.js
var EvidenceIntegrityError, integrityError, AnalysisSnapshotMismatchError, ResourceSnapshotMismatchError, EvidenceReferenceError, hardlinkPublicationRecovery, EvidenceFileError;
function init_evidenceErrors() {
	return (init_evidenceErrors = __esmMin((() => {
		init_analysisErrorBase();
		EvidenceIntegrityError = class extends AnalysisError {
			_tag = "EvidenceIntegrityError";
			userMessage;
			/** For a two-sided comparison input, the side whose Evidence failed. */
			side;
			/** The first failing location inside that Evidence or its result, when schema-located. */
			issuePath;
			/** The constraint a schema refinement named on that first issue. */
			constraint;
			/** Schema issues after the first, which the message only summarizes. */
			remainingIssueCount;
			constructor(message, options) {
				super(message, options);
				this.userMessage = options?.userMessage;
				this.side = options?.side;
				this.issuePath = options?.issuePath;
				this.constraint = options?.constraint;
				this.remainingIssueCount = options?.remainingIssueCount;
			}
		};
		integrityError = (message) => new EvidenceIntegrityError(message, { userMessage: message });
		AnalysisSnapshotMismatchError = class extends EvidenceIntegrityError {
			bindingMismatch;
			constructor(message, bindingMismatch) {
				super(message);
				this.bindingMismatch = bindingMismatch;
			}
		};
		ResourceSnapshotMismatchError = class extends AnalysisSnapshotMismatchError {
			operation;
			constructor(operation) {
				super("Analysis snapshots do not apply to a resource-only app session because it has no executable identity or replay binding.");
				this.operation = operation;
			}
		};
		EvidenceReferenceError = class extends EvidenceIntegrityError {
			evidenceId;
			reason;
			expected;
			actual;
			/** Set when the consuming workflow requires retained closure. */
			referenceScope;
			constructor(evidenceId, reason, options) {
				super(`Evidence reference ${reason}: ${evidenceId}`, options);
				this.evidenceId = evidenceId;
				this.reason = reason;
				this.expected = options.expected;
				this.actual = options.actual;
				this.referenceScope = options.referenceScope;
			}
		};
		hardlinkPublicationRecovery = (recovery, text = (value) => value) => {
			const keep = (values) => {
				const retained = values?.filter((value) => text(value) === value);
				return retained?.length ? retained : undefined;
			};
			const parameters = keep(recovery.related?.parameters);
			const operations = keep(recovery.related?.operations);
			const providers = keep(recovery.related?.providers);
			return {
				retry: recovery.retry,
				remediationAction: text(recovery.remediationAction),
				...parameters === undefined && operations === undefined && providers === undefined ? {} : { related: {
					...parameters === undefined ? {} : { parameters },
					...operations === undefined ? {} : { operations },
					...providers === undefined ? {} : { providers }
				} }
			};
		};
		EvidenceFileError = class extends AnalysisError {
			_tag = "EvidenceFileError";
			userMessage;
			operation;
			fileFailure;
			/** Compatibility projection of the producer-owned discriminated failure. */
			reason;
			/** Caller-selected path that failed, resolved against the working directory. */
			path;
			/** Present only when a write committed before cleanup failed. */
			published;
			/** Schema issues relative to the selected file's JSON root, never the request envelope. */
			contentIssues;
			systemCode;
			/** For `wrong-kind`: the recognized kind the file holds instead, when known. */
			detectedKind;
			constructor(...args) {
				const [operation, reason, options] = args;
				super(`Evidence bundle ${operation} failed: ${reason}`, options);
				this.operation = operation;
				this.fileFailure = Object.freeze(args[1] === "hardlink-publication-refused" ? {
					reason: args[1],
					recovery: args[2].recovery
				} : { reason: args[1] });
				this.reason = this.fileFailure.reason;
				this.path = options?.path;
				this.published = options?.published;
				this.userMessage = options?.userMessage;
				this.contentIssues = options?.contentIssues;
				this.systemCode = options?.systemCode;
				this.detectedKind = options?.detectedKind;
			}
		};
	})))();
}

// dist/domain/jsonSerialization.js
/** Encode ordinary JSON as bounded string parts without a document-sized allocation. */
function* jsonParts(value, pretty = false) {
	yield* encodeValue(value, pretty, false);
}
/** Encode validated JSON with canonical key ordering without allocating the whole document. */
function* canonicalJsonParts(value) {
	yield* encodeValue(value, false, true);
}
/** Buffer JSON parts while preserving complete UTF-16 surrogate pairs. */
function* bufferedJsonParts(parts) {
	let buffer = "";
	for (const part of parts) {
		if (buffer.length + part.length > 64 * 1024 && buffer !== "") {
			yield buffer;
			buffer = "";
		}
		buffer += part;
	}
	if (buffer !== "") yield buffer;
}
function* encodeLongString(value) {
	yield "\"";
	for (let start = 0; start < value.length;) {
		const end = jsonStringChunkEnd(value, start);
		yield JSON.stringify(value.slice(start, end)).slice(1, -1);
		start = end;
	}
	yield "\"";
}
/**
* Encode iteratively into bounded parts. Recursive `yield*` delegation passed
* every token through one generator frame per nesting level, which dominated
* the cost of writing large nested results.
*/
function* encodeValue(root, pretty, canonical) {
	const ancestors = new Set();
	const stack = [];
	let buffer = "";
	let keys;
	let pending = root;
	let hasPending = true;
	while (true) {
		if (hasPending) {
			hasPending = false;
			const text = scalarText(pending);
			if (text !== undefined) buffer += text;
			else if (typeof pending === "string") {
				if (buffer !== "") yield buffer;
				buffer = "";
				yield* encodeLongString(pending);
			} else {
				const frame = openContainer(pending, stack.length, ancestors, canonical);
				if (keys === undefined && !frame.array && stack.at(-1)?.array) keys = new JsonKeyEncoder();
				stack.push(frame);
				buffer += frame.array ? "[" : "{";
			}
		}
		if (buffer.length >= PART_CHARACTERS) {
			yield buffer;
			buffer = "";
		}
		const frame = stack.at(-1);
		if (frame === undefined) break;
		const hasMember = advanceMember(frame);
		if (hasMember && frame.written > 0) buffer += ",";
		if (pretty && (hasMember || frame.written > 0)) {
			if (buffer.length === PART_CHARACTERS) {
				yield buffer;
				buffer = "";
			}
			buffer += "\n";
			let spaces = 2 * (frame.depth + (hasMember ? 1 : 0));
			while (buffer.length + spaces >= PART_CHARACTERS) {
				const available = PART_CHARACTERS - buffer.length;
				yield buffer + INDENT_SPACES.slice(0, available);
				buffer = "";
				spaces -= available;
			}
			buffer += INDENT_SPACES.slice(0, spaces);
		}
		if (!hasMember) {
			buffer += frame.array ? "]" : "}";
			ancestors.delete(frame.value);
			stack.pop();
			continue;
		}
		if (frame.memberKey !== undefined) {
			const key = keys === undefined ? scalarText(frame.memberKey) : keys.encode(frame.memberKey);
			if (key !== undefined) buffer += key;
			else {
				if (buffer !== "") yield buffer;
				buffer = "";
				yield* encodeLongString(frame.memberKey);
			}
			buffer += pretty ? ": " : ":";
		}
		frame.written += 1;
		pending = frame.memberItem;
		hasPending = true;
	}
	if (buffer !== "") yield buffer;
}
var jsonStringCodeUnits, isJsonOmittedValue, jsonByteLength, jsonTextCodeUnits, validateRemainingJson, equalJsonText, isValidJsonScalar, STRING_CHUNK_CHARACTERS, JsonKeyEncoder, jsonStringChunkEnd, PART_CHARACTERS, INDENT_SPACES, scalarText, openContainer, advanceMember;
function init_jsonSerialization() {
	return (init_jsonSerialization = __esmMin((() => {
		init_budget();
		init_jsonStringByteLength();
		init_immutableJson();
		init_hasUnpairedSurrogate();
		jsonStringCodeUnits = (value) => {
			let length = value.length + 2;
			for (let index = 0; index < value.length; index += 1) {
				const code = value.charCodeAt(index);
				if (code === 34 || code === 92) length += 1;
				else if (code < 32) length += jsonControlEscapeLength(code) - 1;
				else if (code >= 55296 && code <= 57343) {
					if (splitsSurrogatePair(value, index + 1)) index += 1;
					else length += 5;
				}
			}
			return length;
		};
		isJsonOmittedValue = (value) => value === undefined || typeof value === "function" || typeof value === "symbol";
		jsonByteLength = (value, maximum = Number.POSITIVE_INFINITY) => {
			let bytes = 0;
			for (const part of jsonParts(value)) {
				bytes += Buffer.byteLength(part, "utf8");
				if (bytes > maximum) break;
			}
			return bytes;
		};
		jsonTextCodeUnits = (value) => {
			let length = 0;
			for (const part of jsonParts(value)) length += part.length;
			return length;
		};
		validateRemainingJson = (frames, ancestors, pending, hasPending = false) => {
			while (true) {
				if (hasPending) {
					hasPending = false;
					if (typeof pending !== "object" || pending === null) {
						if (!isValidJsonScalar(pending)) throw new TypeError("JSON output requires ordinary JSON values");
					} else {
						if (ancestors.has(pending)) throw new TypeError("JSON output contains a circular reference");
						if (!isImmutableJsonSnapshot(pending)) frames.push(openContainer(pending, frames.length, ancestors, false));
					}
				}
				const frame = frames.at(-1);
				if (frame === undefined) return;
				if (!advanceMember(frame)) {
					ancestors.delete(frame.value);
					frames.pop();
					continue;
				}
				pending = frame.memberItem;
				hasPending = true;
			}
		};
		equalJsonText = (left, right) => {
			const ancestorsLeft = new Set();
			const ancestorsRight = new Set();
			const leftFrames = [];
			const rightFrames = [];
			const finishMismatch = (pendingA, hasA = false, pendingB, hasB = false) => {
				validateRemainingJson(leftFrames, ancestorsLeft, pendingA, hasA);
				validateRemainingJson(rightFrames, ancestorsRight, pendingB, hasB);
				return false;
			};
			let pendingLeft = left;
			let pendingRight = right;
			let hasPending = true;
			while (true) {
				if (hasPending) {
					hasPending = false;
					const a = pendingLeft;
					const b = pendingRight;
					const objA = typeof a === "object" && a !== null;
					const objB = typeof b === "object" && b !== null;
					if (!objA && !objB) {
						if (!isValidJsonScalar(a) || !isValidJsonScalar(b)) throw new TypeError("JSON output requires ordinary JSON values");
						if (a !== b) return finishMismatch();
					} else if (objA && objB) {
						if (ancestorsLeft.has(a) || ancestorsRight.has(b)) throw new TypeError("JSON output contains a circular reference");
						if (!(a === b && isImmutableJsonSnapshot(a))) {
							const frameA = openContainer(a, leftFrames.length, ancestorsLeft, false);
							const frameB = openContainer(b, rightFrames.length, ancestorsRight, false);
							leftFrames.push(frameA);
							rightFrames.push(frameB);
							if (frameA.array !== frameB.array) return finishMismatch();
						}
					} else {
						return finishMismatch(a, true, b, true);
					}
				}
				const frameA = leftFrames.at(-1);
				const frameB = rightFrames.at(-1);
				if (frameA === undefined || frameB === undefined) return true;
				const hasA = advanceMember(frameA);
				const hasB = advanceMember(frameB);
				if (!hasA || !hasB) {
					if (hasA !== hasB) return finishMismatch(frameA.memberItem, hasA, frameB.memberItem, hasB);
					ancestorsLeft.delete(frameA.value);
					ancestorsRight.delete(frameB.value);
					leftFrames.pop();
					rightFrames.pop();
					continue;
				}
				if (frameA.memberKey !== frameB.memberKey) return finishMismatch(frameA.memberItem, true, frameB.memberItem, true);
				pendingLeft = frameA.memberItem;
				pendingRight = frameB.memberItem;
				hasPending = true;
			}
		};
		isValidJsonScalar = (value) => value === null || typeof value === "string" || typeof value === "boolean" || typeof value === "number" && Number.isFinite(value);
		STRING_CHUNK_CHARACTERS = 8192;
		JsonKeyEncoder = class {
			#keys = new Map();
			#budget = new Budget(STRING_CHUNK_CHARACTERS);
			encode(key) {
				if (key.length > STRING_CHUNK_CHARACTERS) return undefined;
				const saved = this.#keys.get(key);
				if (saved !== undefined) return saved;
				const text = JSON.stringify(key);
				if (this.#budget.tryCharge(text.length)) this.#keys.set(key, text);
				return text;
			}
			clear() {
				this.#keys.clear();
				this.#budget.restore(0);
			}
		};
		jsonStringChunkEnd = (value, start) => {
			const end = Math.min(start + STRING_CHUNK_CHARACTERS, value.length);
			return splitsSurrogatePair(value, end) ? end - 1 : end;
		};
		PART_CHARACTERS = 16 * 1024;
		INDENT_SPACES = " ".repeat(PART_CHARACTERS);
		scalarText = (value) => {
			if (typeof value === "string") return value.length <= STRING_CHUNK_CHARACTERS ? JSON.stringify(value) : undefined;
			if (value === null) return "null";
			return isValidJsonScalar(value) ? String(value) : undefined;
		};
		openContainer = (value, depth, ancestors, canonical) => {
			if (typeof value !== "object" || value === null) throw new TypeError("JSON output requires ordinary JSON values");
			if (ancestors.has(value)) throw new TypeError("JSON output contains a circular reference");
			const array = Array.isArray(value);
			if (!array && Object.prototype.toString.call(value) !== "[object Object]") throw new TypeError("JSON output requires ordinary JSON objects");
			ancestors.add(value);
			const keys = array ? undefined : Object.keys(value);
			if (canonical) keys?.sort();
			const count = array ? value.length : keys?.length ?? 0;
			return {
				value,
				array,
				keys,
				count,
				depth,
				index: 0,
				written: 0,
				memberKey: undefined,
				memberItem: undefined
			};
		};
		advanceMember = (frame) => {
			while (frame.index < frame.count) {
				const index = frame.index;
				frame.index += 1;
				if (frame.array) {
					frame.memberKey = undefined;
					frame.memberItem = frame.value[index];
					return true;
				}
				const key = frame.keys?.[index];
				if (key === undefined) throw new TypeError("JSON object changed during serialization");
				const item = frame.value[key];
				if (!isJsonOmittedValue(item)) {
					frame.memberKey = key;
					frame.memberItem = item;
					return true;
				}
			}
			frame.memberKey = undefined;
			frame.memberItem = undefined;
			return false;
		};
	})))();
}

export { jsonControlEscapeLength as A, init_digests as B, InvalidResidualUnknownGraphError as C, compositeKey as D, compareUnicodeCodePoints as E, fixedAllowanceRemediation as F, prefixedDigestSchema as H, fixedProducerInputAllowance as I, init_fixedAllowanceRemediation as L, jsonStringCharacterByteLength as M, FIXED_ALLOWANCE_KINDS as N, init_unicodeCodePointOrder as O, fixedAllowanceOptions as P, SHA256_PATTERN as R, knownViewMistakeGuidance as S, init_residualUnknownGraphError as T, init_sha256Hex as U, isDigest as V, sha256Hex as W, init_evidenceErrors as _, init_jsonSerialization as a, knownArgumentMistakeGuidance as b, jsonStringChunkEnd as c, AnalysisSnapshotMismatchError as d, EvidenceFileError as f, hardlinkPublicationRecovery as g, ResourceSnapshotMismatchError as h, equalJsonText as i, jsonStringByteLength as j, init_jsonStringByteLength as k, jsonStringCodeUnits as l, EvidenceReferenceError as m, bufferedJsonParts as n, jsonByteLength as o, EvidenceIntegrityError as p, canonicalJsonParts as r, jsonParts as s, JsonKeyEncoder as t, jsonTextCodeUnits as u, integrityError as v, describeResidualUnknownGraphConstraint as w, knownArgumentMistakeRemediation as x, init_inputArgumentGuidance as y, digestSchema as z };