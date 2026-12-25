import { __esmMin, __exportAll } from "./rolldown-runtime-CMYIdR5l.js";
import { lstat } from "node:fs/promises";
import { AnalysisAccessDeniedError, AnalysisError, AnalysisResourceConstraintError, Budget, ProviderAdapterError, ProviderCleanupError, decodeLimit, decodeStrictUtf8, errorMessage, fixedAllowanceOptions, hasUnpairedSurrogate, init_analysisErrorBase, init_analysisErrorCore, init_budget, init_errorMessage, init_fixedAllowanceRemediation, init_hasUnpairedSurrogate, init_internalInvariant, init_jsonValueByteLength, init_parseFailure, init_providerAdapterError, init_providerCleanupError, init_sha256Hex, init_strictUtf8, invariantViolation, isStrictUtf8, jsonValueByteLength, malformedInput, sha256Hex, strictUtf8Decoder, truncatedInput, unrecognizedInput, unsupportedInput } from "./cliOutput-BEhRRYpR.js";
import { createHash } from "node:crypto";
import { BinaryReader, init_binaryContainer, init_jsonDuplicateMember, parseJsonStringLiteral } from "./peSectionHeader-DEa34S86.js";
import { err, init_result, ok } from "./cliBuiltinArguments-0yBMiUKC.js";
import { init_parseFailureAnalysisError, isParseLimit, parseFailureAnalysisError, parseLimitConstraint } from "./zstandardFrameAllowance-mH_4UiF7.js";
import { ArtifactReaderFailure, ArtifactResourceScope, ZipArtifactReader, artifactFileCancellationError, artifactFileCompletion, artifactFilePrimaryFacts, artifactReaderTargetFailure, assertArtifactReadActive, bindArtifactFileCleanup, init_ArtifactFileOperation, init_ArtifactOperationFailure, init_ArtifactReader, init_ArtifactResourceScope, init_RegularFile, init_StableArtifactFailure, init_ZipArtifactReader, init_readFileHandleRange, init_resources, isSelectedRegularFileError, projectSelectedArtifactFileFailure, readFileHandleRange, readerIntegrityFailure, sameRegularFileState, throwZipPackageFailure, withArtifactCleanupFailure, withArtifactRegularFile } from "./resources-CK9M-Lve.js";
import { setImmediate } from "node:timers/promises";
import { init_artifactMemberCount, operationZipMemberCount, zipMemberCountConstraint } from "./artifactMemberCount-DRtWJH3V.js";
import { escapeJsonPointerToken, init_jsonPointer } from "./jsonPointer-CH6Fls3q.js";
import { incrementCount, init_valueCounts } from "./valueCounts-BZ-b3LwX.js";
import { isUtf8 } from "node:buffer";
import { init_contractCliDescription, pathWithEvidence } from "./contractCliDescription-BFMBbdJK.js";
import { init_targetIdentity, unknownTarget } from "./targetIdentity-c6pV2Yxi.js";
import { createEvidence, init_evidence } from "./evidence-DV6bNxTV.js";
import { boundedList, init_boundedList } from "./boundedList-DSoe_Ykn.js";
import { byteToHex, init_byteToHex } from "./byteToHex-Dt4L2mVr.js";
import { init_contractCommand, registerContractCommand } from "./contractCommand-C1qUVBgI.js";
import { deliverCompleteWithService, init_contractCommandRunners } from "./contractCommandRunners-BDMjRzE2.js";
import { ArtifactProviderService, init_ArtifactProviderService } from "./ArtifactProviderService-I_2jdcvV.js";
import { hostDescriptorPressure, init_hostDescriptorPressure } from "./hostDescriptorPressure-CU4QEUZ6.js";
import { executeMappedArtifactInspection, init_ArtifactInspectionExecution } from "./ArtifactInspectionExecution-vF9jiE7r.js";
import { MODEL_PICKLE_BUDGETS, init_modelArtifact, init_modelArtifactQuery, inspectModelArtifactInputSchema, modelArtifactPartialSchema, modelArtifactSchema, modelPickleBudgetLimit } from "./modelArtifactSummarySchemas-DARTmjZ_.js";
import { INSPECT_MODEL_ARTIFACT_CONTRACT, init_modelToolContracts } from "./modelToolContracts-B2ooeidb.js";

// dist/domain/model/modelArtifactEvidence.js
var modelEvidenceParameters, createModelArtifactEvidence;
function init_modelArtifactEvidence() {
	return (init_modelArtifactEvidence = __esmMin((() => {
		init_targetIdentity();
		init_evidence();
		modelEvidenceParameters = (parameters) => ({
			path: parameters.path,
			hash: parameters.hash,
			...parameters.max_pickle_opcodes === undefined ? {} : { max_pickle_opcodes: parameters.max_pickle_opcodes },
			...parameters.max_pickle_memo_entries === undefined ? {} : { max_pickle_memo_entries: parameters.max_pickle_memo_entries }
		});
		createModelArtifactEvidence = (report, provider, parameters) => {
			const source = report.artifact;
			const interrupted = "kind" in report;
			const qualification = interrupted ? "The interrupted read did not complete final file identity verification; digest and identity remain unknown." : source.sha256 === null ? "Full-file identity is unknown in header-only mode; normalized_result.artifact records a scoped header SHA-256 and exact source path/extent." : undefined;
			return createEvidence(interrupted || source.sha256 === null ? unknownTarget("not-observed") : {
				path: source.path,
				sha256: source.sha256,
				format: "file"
			}, provider, {
				operation: "inspect_model_artifact",
				parameters: modelEvidenceParameters(parameters),
				result: report,
				confidence: "observed",
				locations: [{
					kind: "artifact-path",
					path: source.path
				}, ...interrupted || report.format === "pytorch-zip" ? [] : [{
					kind: "file-offset-range",
					start: 0,
					end: report.artifact.header_length
				}]],
				limitations: [...qualification === undefined ? [] : [qualification], ...report.limitations]
			});
		};
	})))();
}

// dist/application/model/ModelArtifactService.js
var ModelArtifactService;
function init_ModelArtifactService() {
	return (init_ModelArtifactService = __esmMin((() => {
		init_ArtifactProviderService();
		init_modelArtifactQuery();
		init_modelArtifact();
		init_modelArtifactEvidence();
		init_ArtifactInspectionExecution();
		ModelArtifactService = class extends ArtifactProviderService {
			inspect(raw, options, retention) {
				return executeMappedArtifactInspection({
					operation: "inspect_model_artifact",
					inputSchema: inspectModelArtifactInputSchema,
					outputSchema: modelArtifactSchema,
					provider: this.provider,
					invalidOutputMessage: "Model reader changed the selected input or returned invalid facts",
					toParameters: ({ detail: _detail, view: _view, ...parameters }) => parameters,
					selectRetainedView: ({ detail, view }) => detail === "summary" ? view === undefined ? { kind: "summary" } : {
						kind: "model-artifact",
						...view
					} : undefined,
					validateReport: (report, parameters) => report.artifact.path === parameters.path && report.artifact.read_scope === (parameters.hash === "full" ? "full-file" : "header") && (parameters.hash === "header" ? report.artifact.sha256 === null : report.artifact.sha256 !== null),
					buildEvidence: createModelArtifactEvidence
				}, raw, options, retention);
			}
		};
	})))();
}

// dist/model/ModelArtifactProviderIdentity.js
var MODEL_ARTIFACT_PROVIDER_IDENTITY;
function init_ModelArtifactProviderIdentity() {
	return (init_ModelArtifactProviderIdentity = __esmMin((() => {
		MODEL_ARTIFACT_PROVIDER_IDENTITY = {
			id: "model-artifact",
			name: "REA model header reader",
			version: "1"
		};
	})))();
}

// dist/model/ModelFormat.js
function rejectModel(message, site) {
	throw malformedInput(MODEL_FORMAT, message, site);
}
var MODEL_FORMAT, scalarMetadata, modelCapacityFailure, GGUF_MAGIC, ZIP_LOCAL_HEADER, classifyModelPrefix, rejectForeignZip, MODEL_HEADER_BYTES, MODEL_REPORT_BYTES, MODEL_ARRAY_PREVIEW, MODEL_METADATA_NESTING, MODEL_JSON_NESTING, partialEvidenceNarrowing, modelCapacityLimits, isModelCapacityLimit, modelCapacityConstraint, ModelReportBudget;
function init_ModelFormat() {
	return (init_ModelFormat = __esmMin((() => {
		init_binaryContainer();
		init_budget();
		init_parseFailure();
		init_parseFailureAnalysisError();
		init_fixedAllowanceRemediation();
		MODEL_FORMAT = "model";
		scalarMetadata = (value) => ({
			value,
			element_type: null,
			element_count: null,
			complete: true
		});
		modelCapacityFailure = (limit, detail) => decodeLimit(MODEL_FORMAT, detail, {
			name: limit,
			maximum: modelCapacityLimits[limit].maximum
		});
		GGUF_MAGIC = Buffer.from("GGUF");
		ZIP_LOCAL_HEADER = Buffer.from([
			80,
			75,
			3,
			4
		]);
		classifyModelPrefix = (prefix, size) => {
			const head = prefix.subarray(0, 4);
			if (head.equals(GGUF_MAGIC)) return "gguf";
			const protocol = prefix[1] ?? 0;
			const pickle = prefix[0] === 128 && protocol >= 2 && protocol <= 5;
			const zip = head.equals(ZIP_LOCAL_HEADER);
			if (!pickle && !zip) return "safetensors";
			if (size >= 9 && prefix.length >= 9) {
				const length = new BinaryReader(prefix, true, MODEL_FORMAT).word(0, 64);
				if (length !== 0n && prefix[8] === 123 && length <= BigInt(1e8)) return "safetensors";
			}
			return pickle ? "pickle" : "zip";
		};
		rejectForeignZip = (detail) => {
			throw unsupportedInput(MODEL_FORMAT, `${detail}; inspect_model_artifact reads GGUF, safetensors, PyTorch checkpoints and pickle streams`);
		};
		MODEL_HEADER_BYTES = 1e8;
		MODEL_REPORT_BYTES = 32 * 1024 * 1024;
		MODEL_ARRAY_PREVIEW = 8;
		MODEL_METADATA_NESTING = 32;
		MODEL_JSON_NESTING = 32;
		partialEvidenceNarrowing = "Use any partial Evidence returned with this refusal only for the facts decoded before the limit, and select a smaller complete model artifact when a complete report is needed.";
		modelCapacityLimits = {
			"header-bytes": {
				kind: "parser",
				unit: "bytes",
				narrowing: undefined,
				maximum: MODEL_HEADER_BYTES,
				legacyMaximumKey: "maximum_header_bytes",
				allowance: (maximum) => `The model header allowance is ${maximum.toLocaleString("en-US")} bytes`
			},
			"report-bytes": {
				kind: "bytes",
				unit: "bytes",
				narrowing: partialEvidenceNarrowing,
				maximum: MODEL_REPORT_BYTES,
				legacyMaximumKey: "maximum_report_bytes",
				allowance: (maximum) => `The retained model report allowance is ${String(maximum)} bytes`
			},
			"representation-bytes": {
				kind: "bytes",
				unit: "bytes",
				narrowing: partialEvidenceNarrowing,
				maximum: MODEL_REPORT_BYTES,
				legacyMaximumKey: "maximum_representation_bytes",
				allowance: (maximum) => `The retained model representation allowance is ${String(maximum)} bytes`
			},
			"exact-offset": {
				kind: "parser",
				unit: undefined,
				narrowing: undefined,
				maximum: Number.MAX_SAFE_INTEGER,
				legacyMaximumKey: "maximum_exact_offset",
				allowance: (maximum) => `Exact host offset precision stops at ${String(maximum)}`
			},
			"metadata-nesting": {
				kind: "parser",
				unit: "array frames",
				narrowing: undefined,
				maximum: 32,
				legacyMaximumKey: "maximum_array_frames",
				allowance: (maximum) => `GGUF metadata nesting is limited to ${String(maximum)} array frames`
			},
			"json-nesting": {
				kind: "parser",
				unit: "levels",
				narrowing: undefined,
				maximum: 32,
				legacyMaximumKey: "maximum_json_depth",
				allowance: (maximum) => `Safetensors JSON nesting is limited to ${String(maximum)} levels`
			}
		};
		isModelCapacityLimit = (name) => Object.hasOwn(modelCapacityLimits, name);
		modelCapacityConstraint = (operation, cause) => {
			if (!isParseLimit(cause, "model")) return undefined;
			const { name, maximum } = cause.failure.limit;
			if (!isModelCapacityLimit(name)) return undefined;
			const { allowance, kind, legacyMaximumKey, narrowing, unit } = modelCapacityLimits[name];
			return parseLimitConstraint(operation, "memory", cause, {
				legacyMaximumKey,
				...fixedAllowanceOptions(allowance(maximum), kind, {
					limit: maximum,
					...unit === undefined ? {} : { unit },
					...narrowing === undefined ? {} : { narrowing }
				})
			});
		};
		ModelReportBudget = class {
			#bytes = new Budget(MODEL_REPORT_BYTES);
			charge(bytes) {
				this.#bytes.charge(bytes, () => modelCapacityFailure("representation-bytes", "Model facts exceed the 32 MiB retained representation budget. This release has no runtime override."));
			}
		};
	})))();
}

// dist/model/ModelHeaderReader.js
var ModelHeaderReader;
function init_ModelHeaderReader() {
	return (init_ModelHeaderReader = __esmMin((() => {
		init_binaryContainer();
		init_resources();
		init_ModelFormat();
		init_internalInvariant();
		ModelHeaderReader = class {
			file;
			size;
			signal;
			position = 0;
			#end = 0;
			#guaranteedEnd = 0;
			#buffer = Buffer.alloc(0);
			#littleReader;
			#bigReader;
			#start = 0;
			#headerPrefixBytes = 0;
			#hash = createHash("sha256");
			constructor(file, size, signal) {
				this.file = file;
				this.size = size;
				this.signal = signal;
			}
			/** Safetensors declares JSON bytes separately from its fixed length prefix. */
			excludeSafetensorsLengthPrefix() {
				if (this.position !== 8) throw invariantViolation("Safetensors header budget must follow its eight-byte length prefix");
				this.#headerPrefixBytes = 8;
			}
			/** Validate a raw file extent before host conversion or allocation admission. */
			requireFileExtent(offset, length) {
				if (!Number.isSafeInteger(offset) || offset < 0 || length < 0n || BigInt(offset) + length > BigInt(this.size)) rejectModel("Declared extent is outside the file");
			}
			/** Minimum header bytes; physical validity precedes the independent header budget. */
			guarantee(bytes) {
				if (typeof bytes === "number" && !Number.isSafeInteger(bytes)) rejectModel("Invalid header field length");
				const length = BigInt(bytes);
				this.requireFileExtent(this.position, length);
				const end = this.position + Number(length);
				this.#validateEnd(end);
				this.#guaranteedEnd = Math.max(this.#guaranteedEnd, end);
			}
			#validateEnd(end) {
				if (!Number.isSafeInteger(end) || end < 0 || end > this.size) rejectModel("Declared header extent is outside the file");
				if (end - this.#headerPrefixBytes > 1e8) throw modelCapacityFailure("header-bytes", "Model header exceeds 100,000,000 bytes. This release has no runtime override.");
			}
			/** Cached BinaryReader over the current read-ahead buffer (reset on refill). */
			binaryReader(little) {
				if (little) {
					this.#littleReader ??= new BinaryReader(this.#buffer, true, "model");
					return this.#littleReader;
				}
				this.#bigReader ??= new BinaryReader(this.#buffer, false, "model");
				return this.#bigReader;
			}
			async #fill(end) {
				const readEnd = Math.max(end, Math.min(this.position + 65536, this.#guaranteedEnd));
				const retained = this.#buffer.subarray(this.position - this.#start);
				const next = Buffer.allocUnsafe(readEnd - this.position);
				retained.copy(next);
				let offset = retained.length;
				while (offset < next.length) {
					assertArtifactReadActive(this.signal);
					const result = await this.file.read(next, offset, next.length - offset, this.position + offset);
					if (result.bytesRead === 0) throw new ArtifactReaderFailure("integrity", "Model header ended before its admitted file extent", { integrityCheck: "read-coverage" });
					this.#hash.update(next.subarray(offset, offset + result.bytesRead));
					offset += result.bytesRead;
				}
				this.#start = this.position;
				this.#end = readEnd;
				this.#buffer = next;
				this.#littleReader = undefined;
				this.#bigReader = undefined;
			}
			/** Fast synchronous advance when `length` bytes are already in `#buffer`. */
			takeOffsetSync(length) {
				assertArtifactReadActive(this.signal);
				const end = this.position + length;
				this.#validateEnd(end);
				if (!Number.isSafeInteger(length) || length < 0) rejectModel("Invalid header field length");
				if (end > this.#end) return undefined;
				const offset = this.position - this.#start;
				this.position = end;
				return offset;
			}
			/** Advance `length` bytes and return their offset within the current `#buffer`. */
			async takeOffset(length) {
				const cached = this.takeOffsetSync(length);
				if (cached !== undefined) return cached;
				const end = this.position + length;
				await this.#fill(end);
				const offset = this.position - this.#start;
				this.position = end;
				return offset;
			}
			/** Fast synchronous slice when `length` bytes are already in `#buffer`. */
			takeSync(length) {
				const offset = this.takeOffsetSync(length);
				if (offset === undefined) return undefined;
				return this.#buffer.subarray(offset, offset + length);
			}
			async take(length) {
				const offset = await this.takeOffset(length);
				return this.#buffer.subarray(offset, offset + length);
			}
			async consume(length) {
				while (length > 0) {
					const size = Math.min(length, 65536);
					await this.take(size);
					length -= size;
				}
			}
			/** Complete the exact prefix commitment, optionally streaming weights without retaining them. */
			async finish(full) {
				if (this.position !== this.#end) rejectModel("Parser left unconsumed header bytes");
				const header_sha256 = this.#hash.copy().digest("hex");
				if (!full) return {
					header_sha256,
					sha256: null,
					bytes_read: this.position
				};
				const buffer = Buffer.allocUnsafe(1024 * 1024);
				let position = this.position;
				while (position < this.size) {
					assertArtifactReadActive(this.signal);
					const { bytesRead } = await this.file.read(buffer, 0, Math.min(buffer.length, this.size - position), position);
					if (bytesRead === 0) throw new ArtifactReaderFailure("integrity", "Model ended before its admitted extent during full-file hashing", { integrityCheck: "read-coverage" });
					this.#hash.update(buffer.subarray(0, bytesRead));
					position += bytesRead;
				}
				return {
					header_sha256,
					sha256: this.#hash.digest("hex"),
					bytes_read: position
				};
			}
		};
	})))();
}

// dist/model/PickleWalker.js
var exactInt, PickleWork, OPCODES, EXACT_LONG_BYTES, EXACT_DECIMAL_DIGITS, NONE, FLOAT, isDecimalFloat, NEED_MORE, PickleWalker, PYTHON_STRING_ESCAPES, entryIdentities, entryIdentity, ChunkedText, identityText, identityPoint, decodeSurrogatePass, calleeName, pickleOpcodeName;
function init_PickleWalker() {
	return (init_PickleWalker = __esmMin((() => {
		init_parseFailure();
		init_budget();
		init_binaryContainer();
		init_strictUtf8();
		init_byteToHex();
		init_ModelFormat();
		exactInt = (node) => node?.kind === "int" && node.value !== null ? node.value : undefined;
		PickleWork = class {
			budgets;
			reportBudget;
			opcodes;
			memo;
			constructor(budgets, reportBudget = new ModelReportBudget()) {
				this.budgets = budgets;
				this.reportBudget = reportBudget;
				this.opcodes = new Budget(budgets.max_pickle_opcodes);
				this.memo = new Budget(budgets.max_pickle_memo_entries);
			}
		};
		OPCODES = {
			40: "MARK",
			46: "STOP",
			48: "POP",
			49: "POP_MARK",
			50: "DUP",
			70: "FLOAT",
			73: "INT",
			74: "BININT",
			75: "BININT1",
			76: "LONG",
			77: "BININT2",
			78: "NONE",
			80: "PERSID",
			81: "BINPERSID",
			82: "REDUCE",
			83: "STRING",
			84: "BINSTRING",
			85: "SHORT_BINSTRING",
			86: "UNICODE",
			88: "BINUNICODE",
			97: "APPEND",
			98: "BUILD",
			99: "GLOBAL",
			100: "DICT",
			125: "EMPTY_DICT",
			101: "APPENDS",
			103: "GET",
			104: "BINGET",
			105: "INST",
			106: "LONG_BINGET",
			108: "LIST",
			93: "EMPTY_LIST",
			111: "OBJ",
			112: "PUT",
			113: "BINPUT",
			114: "LONG_BINPUT",
			115: "SETITEM",
			116: "TUPLE",
			41: "EMPTY_TUPLE",
			117: "SETITEMS",
			71: "BINFLOAT",
			128: "PROTO",
			129: "NEWOBJ",
			130: "EXT1",
			131: "EXT2",
			132: "EXT4",
			133: "TUPLE1",
			134: "TUPLE2",
			135: "TUPLE3",
			136: "NEWTRUE",
			137: "NEWFALSE",
			138: "LONG1",
			139: "LONG4",
			66: "BINBYTES",
			67: "SHORT_BINBYTES",
			140: "SHORT_BINUNICODE",
			141: "BINUNICODE8",
			142: "BINBYTES8",
			143: "EMPTY_SET",
			144: "ADDITEMS",
			145: "FROZENSET",
			146: "NEWOBJ_EX",
			147: "STACK_GLOBAL",
			148: "MEMOIZE",
			149: "FRAME",
			150: "BYTEARRAY8",
			151: "NEXT_BUFFER",
			152: "READONLY_BUFFER"
		};
		EXACT_LONG_BYTES = 64;
		EXACT_DECIMAL_DIGITS = Math.ceil(EXACT_LONG_BYTES * 8 * Math.log10(2)) + 1;
		NONE = { kind: "none" };
		FLOAT = { kind: "float" };
		isDecimalFloat = (text) => {
			const lower = text.toLowerCase();
			const unsigned = lower.startsWith("+") || lower.startsWith("-") ? lower.slice(1) : lower;
			if (unsigned === "inf" || unsigned === "infinity" || unsigned === "nan") return true;
			let index = 0;
			let digits = 0;
			let dot = false;
			while (index < unsigned.length) {
				const char = unsigned[index];
				if (char >= "0" && char <= "9") {
					digits++;
					index++;
				} else if (char === "." && !dot) {
					dot = true;
					index++;
				} else break;
			}
			if (digits === 0) return false;
			if (index === unsigned.length) return true;
			if (unsigned[index] !== "e" && unsigned[index] !== "E") return false;
			index++;
			if (unsigned[index] === "+" || unsigned[index] === "-") index++;
			let exponentDigits = 0;
			while (index < unsigned.length) {
				const char = unsigned[index];
				if (char < "0" || char > "9") return false;
				exponentDigits++;
				index++;
			}
			return exponentDigits > 0;
		};
		NEED_MORE = Symbol("need-more-pickle-bytes");
		PickleWalker = class {
			site;
			work;
			position = 0;
			protocol = null;
			result;
			persistentIds = 0;
			trailingValues = 0;
			/** Persistent-ID values in stream order; their meaning belongs to the reader. */
			persistent = [];
			opcodes = new Map();
			references = [];
			#opcodeCount = 0;
			#stack = [];
			#marks = [];
			#memo = new Map();
			/** Entry positions by key identity, for keys whose equality the stream states exactly. */
			#entryKeys = new WeakMap();
			#orderedPairs = new WeakMap();
			#pairOwners = new WeakMap();
			#buffer = Buffer.alloc(0);
			#reader = new BinaryReader(this.#buffer, true, MODEL_FORMAT);
			#end = 0;
			#final = false;
			#opcodeStart = 0;
			constructor(site, work) {
				this.site = site;
				this.work = work;
			}
			get opcodeCount() {
				return this.#opcodeCount;
			}
			get done() {
				return this.result !== undefined;
			}
			/**
			* Walk as far as `bytes` allow. `final` states that no later bytes exist,
			* so an incomplete opcode is a truncated stream.
			* Returns true once STOP completed the stream.
			*/
			feed(bytes, final) {
				this.#buffer = bytes;
				this.#reader = new BinaryReader(bytes, true, MODEL_FORMAT);
				this.#end = bytes.length;
				this.#final = final;
				while (this.result === undefined) {
					this.#opcodeStart = this.position;
					try {
						this.#step();
					} catch (cause) {
						if (cause !== NEED_MORE) throw cause;
						this.position = this.#opcodeStart;
						if (!final) return false;
						throw this.#truncated();
					}
				}
				return true;
			}
			#at(offset) {
				return (this.site.fileOffset ?? 0) + offset;
			}
			#where(offset = this.#opcodeStart) {
				return {
					offset: this.#at(offset),
					...this.site.member === null ? {} : { field: this.site.member }
				};
			}
			#describe(offset = this.#opcodeStart) {
				return this.site.member === null ? `at file offset ${String(this.#at(offset))}` : `at offset ${String(offset)} of ${this.site.member}`;
			}
			#truncated() {
				const name = OPCODES[this.#buffer[this.#opcodeStart] ?? -1];
				return truncatedInput(MODEL_FORMAT, this.#opcodeStart >= this.#end ? `Pickle stream ends before STOP ${this.#describe()}` : `Pickle ${name ?? "opcode"} ${this.#describe()} is truncated`, this.#where());
			}
			malformed(detail, offset = this.#opcodeStart) {
				return malformedInput(MODEL_FORMAT, `${detail} ${this.#describe(offset)}`, this.#where(offset));
			}
			#need(length) {
				if (this.position + length > this.#end) throw NEED_MORE;
				const start = this.position;
				this.position += length;
				return start;
			}
			#bytes(length) {
				const start = this.#need(length);
				return this.#buffer.subarray(start, start + length);
			}
			#u8() {
				return this.#buffer[this.#need(1)];
			}
			#u16() {
				return this.#reader.u16(this.#need(2));
			}
			#u32() {
				return this.#reader.u32(this.#need(4));
			}
			#length64() {
				const value = this.#reader.word(this.#need(8), 64);
				if (value > BigInt(Number.MAX_SAFE_INTEGER)) throw this.malformed("Pickle length exceeds exact host precision");
				return Number(value);
			}
			/** A protocol 0 argument line, without its newline. */
			#line() {
				const newline = this.#buffer.indexOf(10, this.position);
				if (newline < 0 || newline >= this.#end) throw NEED_MORE;
				const line = this.#buffer.subarray(this.position, newline);
				this.position = newline + 1;
				return line;
			}
			#utf8(bytes, what) {
				try {
					return decodeStrictUtf8(bytes, "preserve");
				} catch {
					throw this.malformed(`Pickle ${what} is not valid UTF-8`);
				}
			}
			/** BINUNICODE strings: UTF-8 with Python's surrogatepass, so lone surrogates are valid. */
			#unicode(bytes, what) {
				if (isStrictUtf8(bytes)) return {
					kind: "str",
					value: decodeStrictUtf8(bytes, "preserve")
				};
				const decoded = decodeSurrogatePass(bytes);
				if (decoded === undefined) throw this.malformed(`Pickle ${what} is not valid UTF-8`);
				return {
					kind: "str",
					...decoded
				};
			}
			#legacyString(value) {
				return /[^\x00-\x7f]/u.test(value) ? {
					kind: "str",
					value,
					identity: `b${value}`
				} : {
					kind: "str",
					value
				};
			}
			/** Protocol 0 UNICODE: raw-unicode-escape, where only an odd backslash run before u or U escapes. */
			#rawUnicode(line) {
				const text = line.toString("latin1");
				let surrogates = false;
				const value = this.#rawUnicodeText(text, (slice) => slice, (point) => {
					if (point >= 55296 && point <= 57343) surrogates = true;
					return String.fromCodePoint(point);
				}, "");
				return surrogates ? {
					kind: "str",
					value,
					identity: this.#rawUnicodeText(text, identityText, identityPoint, "p")
				} : {
					kind: "str",
					value
				};
			}
			/**
			* One pass over raw-unicode-escape text: each backslash run is measured once,
			* only an odd run before u or U escapes, and output joins in bounded chunks.
			*/
			#rawUnicodeText(text, literal, decoded, prefix) {
				const out = new ChunkedText();
				out.push(prefix);
				let index = 0;
				for (let slash = text.indexOf("\\"); slash >= 0;) {
					let end = slash;
					while (text.charCodeAt(end) === 92) end++;
					const marker = text[end];
					if ((end - slash) % 2 === 0 || marker !== "u" && marker !== "U") {
						slash = text.indexOf("\\", end);
						continue;
					}
					const digits = marker === "u" ? 4 : 8;
					const hex = text.slice(end + 1, end + 1 + digits);
					if (hex.length !== digits || !/^[0-9a-fA-F]*$/u.test(hex)) throw this.malformed(`Pickle UNICODE has a truncated \\${marker} escape`);
					const point = parseInt(hex, 16);
					if (point > 1114111) throw this.malformed(`Pickle UNICODE escape \\U${hex} is beyond U+10FFFF`);
					out.push(literal(text.slice(index, end - 1)));
					out.push(decoded(point));
					index = end + 1 + digits;
					slash = text.indexOf("\\", index);
				}
				out.push(literal(text.slice(index)));
				return out.join();
			}
			/**
			* A protocol 0 decimal argument. Digits past the exact binary-long bound are
			* validated but not converted, so one opcode cannot force an unbounded BigInt.
			*/
			#decimal(line, what) {
				const text = line.trim();
				if (!/^[+-]?[0-9]+$/u.test(text)) throw this.malformed(`Pickle ${what} argument is not a decimal integer`);
				const digits = text.length - (/^[+-]/u.test(text) ? 1 : 0);
				return digits > EXACT_DECIMAL_DIGITS ? null : BigInt(text);
			}
			/** A protocol 0 GET or PUT memo key, which must be exact. */
			#decimalKey(what) {
				const key = this.#decimal(this.#line().toString("latin1"), what);
				if (key === null) throw this.malformed(`Pickle ${what} memo key exceeds exact precision`);
				return key;
			}
			#push(node) {
				this.#stack.push(node);
			}
			#pop() {
				if (this.#stack.length <= (this.#marks.at(-1) ?? 0)) throw this.malformed("Pickle opcode pops from an empty stack");
				return this.#stack.pop();
			}
			#top() {
				if (this.#stack.length <= (this.#marks.at(-1) ?? 0)) throw this.malformed("Pickle opcode reads an empty stack");
				return this.#stack.at(-1);
			}
			#popMark() {
				const mark = this.#marks.pop();
				if (mark === undefined) throw this.malformed("Pickle opcode requires a MARK that is not open");
				return this.#stack.splice(mark);
			}
			#memoPut(key, node) {
				if (!this.#memo.has(key)) {
					this.work.memo.charge(1, () => decodeLimit(MODEL_FORMAT, `Pickle memo entries exceed max_pickle_memo_entries (${String(this.work.budgets.max_pickle_memo_entries)}) ${this.#describe()}`, {
						name: "max_pickle_memo_entries",
						maximum: this.work.budgets.max_pickle_memo_entries
					}, this.#where()));
				}
				this.#memo.set(key, node);
			}
			#memoGet(key) {
				const node = typeof key === "number" || key >= 0n && key <= 4294967295n ? this.#memo.get(Number(key)) : undefined;
				if (node === undefined) throw this.malformed(`Pickle memo misuse: GET of undefined memo key ${String(key)}`);
				return node;
			}
			#putKey(key) {
				if (key < 0n || key > 4294967295n) throw this.malformed(`Pickle memo misuse: PUT key ${String(key)} is out of range`);
				return Number(key);
			}
			/** Record an import or call by how the stream states its callable, if it does. */
			#reference(opcode, callable) {
				this.references.push({
					offset: this.#at(this.#opcodeStart),
					opcode,
					name: callable === undefined ? null : calleeName(callable),
					extensionCode: callable?.kind === "extension" ? callable.code : null
				});
			}
			#global(opcode, module, name) {
				const node = {
					kind: "global",
					name: `${module}.${name}`
				};
				this.#reference(opcode, node);
				return node;
			}
			#call(opcode, callable, args) {
				this.#reference(opcode, callable);
				const orderedDict = calleeName(callable) === "collections.OrderedDict";
				const pairs = orderedDict && opcode === "REDUCE" && args.kind === "tuple" && args.items.length === 1 ? this.#constructorEntries(args.items[0]) : undefined;
				const mapping = orderedDict && args.kind === "tuple" && (args.items.length === 0 || pairs !== undefined);
				const call = {
					kind: "call",
					callable,
					args,
					mapping,
					offset: this.#at(this.#opcodeStart),
					items: [],
					entries: [],
					states: []
				};
				if (pairs !== undefined) {
					for (const pair of pairs) {
						this.#entries(call, pair, opcode, true);
					}
				}
				return call;
			}
			#constructorEntries(node) {
				if (node.kind !== "list") return undefined;
				let state = this.#orderedPairs.get(node);
				if (state === undefined) {
					this.work.reportBudget.charge(64);
					state = {
						checked: 0,
						built: 0,
						invalid: false,
						mapping: {
							kind: "dict",
							entries: []
						}
					};
					this.#orderedPairs.set(node, state);
				}
				if (state.invalid) return undefined;
				while (state.checked < node.items.length) {
					const pair = node.items[state.checked];
					if (pair.kind !== "list" && pair.kind !== "tuple" || pair.items.length !== 2 || pair.items[0]?.kind !== "str" && exactInt(pair.items[0]) === undefined) {
						return undefined;
					}
					if (pair.kind === "list") {
						let owners = this.#pairOwners.get(pair);
						if (owners === undefined) {
							owners = new Set();
							this.#pairOwners.set(pair, owners);
						}
						if (!owners.has(state)) {
							this.work.reportBudget.charge(64);
							owners.add(state);
						}
					}
					state.checked++;
				}
				const pairs = node.items;
				while (state.built < pairs.length) {
					this.#entries(state.mapping, pairs[state.built].items, "REDUCE", true);
					state.built++;
				}
				return state.mapping.entries;
			}
			#items(target, items, opcode) {
				if (target.kind === "list" || target.kind === "call") {
					for (const item of items) target.items.push(item);
					if (items.length > 0) {
						for (const state of this.#pairOwners.get(target) ?? []) state.invalid = true;
						this.#pairOwners.delete(target);
					}
				} else throw this.malformed(`Pickle ${opcode} target is not a list or object`);
			}
			#entries(target, items, opcode, chargeNew = false) {
				if (items.length % 2 !== 0) throw this.malformed(`Pickle ${opcode} has an unpaired key`);
				if (target.kind !== "dict" && target.kind !== "call") throw this.malformed(`Pickle ${opcode} target is not a dict or object`);
				let keys = this.#entryKeys.get(target);
				if (keys === undefined) {
					keys = new Map();
					this.#entryKeys.set(target, keys);
				}
				for (let index = 0; index < items.length; index += 2) {
					const entry = [items[index], items[index + 1]];
					const identity = entryIdentity(entry[0]);
					const existing = identity === undefined ? undefined : keys.get(identity);
					if (existing !== undefined) target.entries[existing] = [target.entries[existing][0], entry[1]];
					else {
						if (chargeNew) this.work.reportBudget.charge(128);
						if (identity !== undefined) keys.set(identity, target.entries.length);
						target.entries.push(entry);
					}
				}
			}
			#long(bytes) {
				if (bytes.length === 0) return {
					kind: "int",
					value: 0n
				};
				if (bytes.length > EXACT_LONG_BYTES) return {
					kind: "int",
					value: null
				};
				let value = 0n;
				for (let index = bytes.length - 1; index >= 0; index--) value = value << 8n | BigInt(bytes[index]);
				if ((bytes.at(-1) & 128) !== 0) value -= 1n << BigInt(bytes.length * 8);
				return {
					kind: "int",
					value
				};
			}
			#step() {
				const code = this.#u8();
				const name = OPCODES[code];
				if (name === undefined) throw this.malformed(`Unknown pickle opcode 0x${byteToHex(code)}`);
				switch (code) {
					case 128: {
						const protocol = this.#u8();
						if (protocol > 5) throw unsupportedInput(MODEL_FORMAT, `Pickle protocol ${String(protocol)} ${this.#describe()} is newer than protocol 5`, this.#where());
						this.#count(code);
						this.protocol ??= protocol;
						return;
					}
					case 149: {
						const length = this.#length64();
						if (this.position + length > this.#end) throw NEED_MORE;
						this.#count(code);
						return;
					}
					case 46:
						this.#count(code);
						this.#stop();
						return;
					default: break;
				}
				const apply = this.#operation(code, name);
				this.#count(code);
				apply();
			}
			#count(code) {
				this.work.opcodes.charge(1, () => decodeLimit(MODEL_FORMAT, `Pickle opcodes exceed max_pickle_opcodes (${String(this.work.budgets.max_pickle_opcodes)}) ${this.#describe()}`, {
					name: "max_pickle_opcodes",
					maximum: this.work.budgets.max_pickle_opcodes
				}, this.#where()));
				this.#opcodeCount++;
				this.opcodes.set(code, (this.opcodes.get(code) ?? 0) + 1);
			}
			#stop() {
				const value = this.#pop();
				if (this.#marks.length > 0) throw this.malformed("Pickle STOP leaves a MARK open");
				this.trailingValues = this.#stack.length;
				this.#stack = [];
				this.result = value;
			}
			/** Read the operands of one opcode and return its effect on the stack and memo. */
			#operation(code, name) {
				const push = (node) => () => this.#push(node);
				switch (code) {
					case 40: return () => this.#marks.push(this.#stack.length);
					case 48: return () => {
						if (this.#stack.length > (this.#marks.at(-1) ?? 0)) this.#pop();
						else this.#popMark();
					};
					case 49: return () => void this.#popMark();
					case 50: return () => this.#push(this.#top());
					case 70: {
						const text = this.#line().toString("latin1").trim();
						if (!isDecimalFloat(text)) throw this.malformed("Pickle FLOAT argument is not a decimal float");
						return push(FLOAT);
					}
					case 71:
						this.#bytes(8);
						return push(FLOAT);
					case 73: {
						const text = this.#line().toString("latin1");
						if (text === "00") return push({
							kind: "bool",
							value: false
						});
						if (text === "01") return push({
							kind: "bool",
							value: true
						});
						return push({
							kind: "int",
							value: this.#decimal(text, "INT")
						});
					}
					case 76: {
						const text = this.#line().toString("latin1").replace(/L$/u, "");
						return push({
							kind: "int",
							value: this.#decimal(text, "LONG")
						});
					}
					case 74: return push({
						kind: "int",
						value: BigInt(this.#reader.i32(this.#need(4)))
					});
					case 75: return push({
						kind: "int",
						value: BigInt(this.#u8())
					});
					case 77: return push({
						kind: "int",
						value: BigInt(this.#u16())
					});
					case 138: return push(this.#long(this.#bytes(this.#u8())));
					case 139: {
						const length = this.#reader.i32(this.#need(4));
						if (length < 0) throw this.malformed("Pickle LONG4 length is negative");
						return push(this.#long(this.#bytes(length)));
					}
					case 78: return push(NONE);
					case 136: return push({
						kind: "bool",
						value: true
					});
					case 137: return push({
						kind: "bool",
						value: false
					});
					case 83: return push(this.#legacyString(this.#quoted(this.#line())));
					case 84: {
						const length = this.#reader.i32(this.#need(4));
						if (length < 0) throw this.malformed("Pickle BINSTRING length is negative");
						return push(this.#legacyString(this.#bytes(length).toString("latin1")));
					}
					case 85: return push(this.#legacyString(this.#bytes(this.#u8()).toString("latin1")));
					case 86: return push(this.#rawUnicode(this.#line()));
					case 88: return push(this.#unicode(this.#bytes(this.#u32()), "BINUNICODE"));
					case 140: return push(this.#unicode(this.#bytes(this.#u8()), "SHORT_BINUNICODE"));
					case 141: return push(this.#unicode(this.#bytes(this.#length64()), "BINUNICODE8"));
					case 66: return push({
						kind: "bytes",
						length: this.#bytes(this.#u32()).length
					});
					case 67: return push({
						kind: "bytes",
						length: this.#bytes(this.#u8()).length
					});
					case 142:
					case 150: return push({
						kind: "bytes",
						length: this.#bytes(this.#length64()).length
					});
					case 151: return push({ kind: "buffer" });
					case 152: return () => void this.#top();
					case 41: return push({
						kind: "tuple",
						items: []
					});
					case 93: return push({
						kind: "list",
						items: []
					});
					case 125: return push({
						kind: "dict",
						entries: []
					});
					case 143: return push({
						kind: "set",
						items: []
					});
					case 116: return () => this.#push({
						kind: "tuple",
						items: this.#popMark()
					});
					case 108: return () => this.#push({
						kind: "list",
						items: this.#popMark()
					});
					case 145: return () => this.#push({
						kind: "set",
						items: this.#popMark()
					});
					case 133:
					case 134:
					case 135: return () => {
						const items = [];
						for (let count = code - 132; count > 0; count--) items.unshift(this.#pop());
						this.#push({
							kind: "tuple",
							items
						});
					};
					case 100: return () => {
						const dict = {
							kind: "dict",
							entries: []
						};
						this.#entries(dict, this.#popMark(), name);
						this.#push(dict);
					};
					case 97: return () => {
						const value = this.#pop();
						this.#items(this.#top(), [value], name);
					};
					case 101: return () => {
						const items = this.#popMark();
						this.#items(this.#top(), items, name);
					};
					case 144: return () => {
						const items = this.#popMark();
						const target = this.#top();
						if (target.kind !== "set" && target.kind !== "call") throw this.malformed("Pickle ADDITEMS target is not a set");
						for (const item of items) target.items.push(item);
					};
					case 115: return () => {
						const value = this.#pop();
						const key = this.#pop();
						this.#entries(this.#top(), [key, value], name);
					};
					case 117: return () => {
						const items = this.#popMark();
						this.#entries(this.#top(), items, name);
					};
					case 103: {
						const key = this.#decimalKey("GET");
						return () => this.#push(this.#memoGet(key));
					}
					case 104: {
						const key = this.#u8();
						return () => this.#push(this.#memoGet(key));
					}
					case 106: {
						const key = this.#u32();
						return () => this.#push(this.#memoGet(key));
					}
					case 112: {
						const key = this.#putKey(this.#decimalKey("PUT"));
						return () => this.#memoPut(key, this.#top());
					}
					case 113: {
						const key = this.#u8();
						return () => this.#memoPut(key, this.#top());
					}
					case 114: {
						const key = this.#u32();
						return () => this.#memoPut(key, this.#top());
					}
					case 148: return () => this.#memoPut(this.#memo.size, this.#top());
					case 99: {
						const module = this.#utf8(this.#line(), "GLOBAL module");
						const qualified = this.#utf8(this.#line(), "GLOBAL name");
						return () => this.#push(this.#global(name, module, qualified));
					}
					case 147: return () => {
						const qualified = this.#pop();
						const module = this.#pop();
						if (module.kind !== "str" || qualified.kind !== "str") throw this.malformed("Pickle STACK_GLOBAL module and name are not strings");
						this.#push(this.#global(name, module.value, qualified.value));
					};
					case 130:
					case 131:
					case 132: {
						const extension = code === 130 ? this.#u8() : code === 131 ? this.#u16() : this.#u32() | 0;
						if (extension <= 0) throw this.malformed(`Pickle ${name} specifies extension code ${String(extension)}, but unpicklers refuse a code <= 0`);
						return () => {
							const node = {
								kind: "extension",
								code: extension
							};
							this.#reference(name, node);
							this.#push(node);
						};
					}
					case 80: {
						const pid = this.#line().toString("latin1");
						return () => {
							this.persistentIds++;
							const node = {
								kind: "persistent",
								pid: {
									kind: "str",
									value: pid
								}
							};
							this.persistent.push(node);
							this.#push(node);
						};
					}
					case 81: return () => {
						const node = {
							kind: "persistent",
							pid: this.#pop()
						};
						this.persistentIds++;
						this.persistent.push(node);
						this.#push(node);
					};
					case 82: return () => {
						const args = this.#pop();
						const callable = this.#pop();
						this.#push(this.#call(name, callable, args));
					};
					case 129: return () => {
						const args = this.#pop();
						const cls = this.#pop();
						this.#push(this.#call(name, cls, args));
					};
					case 146: return () => {
						const kwargs = this.#pop();
						const args = this.#pop();
						const cls = this.#pop();
						this.#push(this.#call(name, cls, {
							kind: "tuple",
							items: [args, kwargs]
						}));
					};
					case 111: return () => {
						const items = this.#popMark();
						const cls = items.shift();
						if (cls === undefined) throw this.malformed("Pickle OBJ has no class after its MARK");
						this.#push(this.#call(name, cls, {
							kind: "tuple",
							items
						}));
					};
					case 105: {
						const module = this.#utf8(this.#line(), "INST module");
						const qualified = this.#utf8(this.#line(), "INST name");
						return () => {
							const items = this.#popMark();
							const cls = this.#global(name, module, qualified);
							this.#push({
								kind: "call",
								callable: cls,
								args: {
									kind: "tuple",
									items
								},
								mapping: calleeName(cls) === "collections.OrderedDict" && items.length === 0,
								offset: this.#at(this.#opcodeStart),
								items: [],
								entries: [],
								states: []
							});
						};
					}
					case 98: return () => {
						const state = this.#pop();
						const target = this.#top();
						this.#reference(name, target.kind === "call" ? target.callable : undefined);
						if (target.kind === "call") target.states.push(state);
					};
					default: throw this.malformed(`Pickle opcode ${name} is not handled`);
				}
			}
			/** Protocol 0 STRING: a quoted Python 2 repr. */
			#quoted(line) {
				const text = line.toString("latin1");
				const quote = text[0];
				if (text.length < 2 || quote !== "'" && quote !== "\"" || text.at(-1) !== quote) throw this.malformed("Pickle STRING argument is not quoted");
				return text.slice(1, -1).replace(/\\(x[0-9a-fA-F]{2}|[0-7]{1,3}|[\s\S]|$)/gu, (_match, escape) => {
					if (escape === "" || escape === "x") throw this.malformed(escape === "" ? "Pickle STRING argument ends with a lone backslash" : "Pickle STRING argument has a truncated \\x escape");
					if (escape.length === 3 && escape[0] === "x") return String.fromCharCode(parseInt(escape.slice(1), 16));
					if (/^[0-7]/u.test(escape)) return String.fromCharCode(parseInt(escape, 8) & 255);
					return PYTHON_STRING_ESCAPES[escape] ?? `\\${escape}`;
				});
			}
		};
		PYTHON_STRING_ESCAPES = {
			"\n": "",
			"\\": "\\",
			"'": "'",
			"\"": "\"",
			a: "\x07",
			b: "\b",
			f: "\f",
			n: "\n",
			r: "\r",
			t: "	",
			v: "\v"
		};
		entryIdentities = new WeakMap();
		entryIdentity = (key) => {
			switch (key.kind) {
				case "str": {
					let identity = entryIdentities.get(key);
					if (identity === undefined) {
						identity = key.identity ?? `s${key.value}`;
						entryIdentities.set(key, identity);
					}
					return identity;
				}
				case "int": return key.value === null ? undefined : `i${key.value.toString()}`;
				case "bool": return key.value ? "i1" : "i0";
				case "none": return "n";
				default: return undefined;
			}
		};
		ChunkedText = class {
			#chunks = [];
			#batch = [];
			push(text) {
				if (text.length === 0) return;
				this.#batch.push(text);
				if (this.#batch.length >= 4096) this.#flush();
			}
			join() {
				this.#flush();
				return this.#chunks.join("");
			}
			#flush() {
				if (this.#batch.length === 0) return;
				this.#chunks.push(this.#batch.join(""));
				this.#batch.length = 0;
			}
		};
		identityText = (text) => text.replaceAll("\\", "\\\\");
		identityPoint = (point) => point >= 55296 && point <= 57343 ? `\\u${point.toString(16).padStart(4, "0")}` : identityText(String.fromCodePoint(point));
		decodeSurrogatePass = (bytes) => {
			const value = new ChunkedText();
			const identity = new ChunkedText();
			identity.push("p");
			const units = [];
			const flush = () => {
				const text = String.fromCharCode(...units);
				value.push(text);
				units.length = 0;
			};
			let literal = 0;
			for (let index = 0; index < bytes.length;) {
				const lead = bytes[index];
				const width = lead < 128 ? 1 : lead >= 194 && lead < 224 ? 2 : lead >= 224 && lead < 240 ? 3 : lead >= 240 && lead < 245 ? 4 : 0;
				if (width === 0 || index + width > bytes.length) return undefined;
				let point = width === 1 ? lead : lead & 255 >> width + 1;
				for (let offset = 1; offset < width; offset++) {
					const next = bytes[index + offset];
					if ((next & 192) !== 128) return undefined;
					point = point << 6 | next & 63;
				}
				const minimum = [
					0,
					0,
					128,
					2048,
					65536
				][width];
				if (point < minimum || point > 1114111) return undefined;
				if (point >= 55296 && point <= 57343) {
					flush();
					identity.push(identityText(decodeStrictUtf8(bytes.subarray(literal, index), "preserve")));
					identity.push(identityPoint(point));
					literal = index + width;
				}
				if (point >= 65536) {
					point -= 65536;
					units.push(55296 + (point >> 10), 56320 + (point & 1023));
				} else units.push(point);
				if (units.length >= 8192) flush();
				index += width;
			}
			flush();
			identity.push(identityText(decodeStrictUtf8(bytes.subarray(literal), "preserve")));
			return {
				value: value.join(),
				identity: identity.join()
			};
		};
		calleeName = (node) => node.kind === "global" ? node.name : null;
		pickleOpcodeName = (code) => OPCODES[code] ?? `0x${code.toString(16)}`;
	})))();
}

// dist/model/PickleInspection.js
var DTYPE_ITEMSIZES, STORAGE_DTYPES, elementType, dtypeType, storageType, REBUILD_TENSOR_V3, TENSOR_REBUILDERS, PARAMETER_REBUILDERS, UNREAD_REBUILDERS, REBUILD_ARGUMENTS, ORDERED_DICT, isAllowListedCallable, NAMED_LIMIT, listedGroups, callableLimitations, pickleFacts, text, tupleItems, countsCache, counts, storageReference, readTensor, rebuildCall, keyLabel, children, placeTensors, safe, storageRows, boundedProduct, tensorRows, STORAGE_ITEMSIZE;
function init_PickleInspection() {
	return (init_PickleInspection = __esmMin((() => {
		init_valueCounts();
		init_boundedList();
		init_jsonPointer();
		init_ModelFormat();
		init_PickleWalker();
		DTYPE_ITEMSIZES = {
			float64: 8,
			float32: 4,
			float16: 2,
			bfloat16: 2,
			int64: 8,
			int32: 4,
			int16: 2,
			int8: 1,
			uint8: 1,
			bool: 1,
			complex128: 16,
			complex64: 8,
			complex32: 4,
			qint8: 1,
			quint8: 1,
			qint32: 4,
			quint4x2: 1,
			quint2x4: 1,
			uint16: 2,
			uint32: 4,
			uint64: 8,
			float8_e5m2: 1,
			float8_e4m3fn: 1,
			float8_e5m2fnuz: 1,
			float8_e4m3fnuz: 1,
			float8_e8m0fnu: 1,
			float4_e2m1fn_x2: 1,
			bits8: 1,
			bits16: 2,
			bits1x8: 1,
			bits2x4: 1,
			bits4x2: 1
		};
		STORAGE_DTYPES = {
			DoubleStorage: "float64",
			FloatStorage: "float32",
			HalfStorage: "float16",
			BFloat16Storage: "bfloat16",
			LongStorage: "int64",
			IntStorage: "int32",
			ShortStorage: "int16",
			CharStorage: "int8",
			ByteStorage: "uint8",
			BoolStorage: "bool",
			ComplexDoubleStorage: "complex128",
			ComplexFloatStorage: "complex64",
			QInt8Storage: "qint8",
			QUInt8Storage: "quint8",
			QInt32Storage: "qint32",
			QUInt4x2Storage: "quint4x2",
			QUInt2x4Storage: "quint2x4",
			UntypedStorage: "uint8"
		};
		elementType = (dtype) => Object.hasOwn(DTYPE_ITEMSIZES, dtype) ? {
			dtype,
			itemsize: DTYPE_ITEMSIZES[dtype]
		} : undefined;
		dtypeType = (name) => {
			const dtype = /^torch\.([a-z0-9_]+)$/u.exec(name)?.[1];
			return dtype === undefined ? undefined : elementType(dtype);
		};
		storageType = (name) => {
			if (name === null) return undefined;
			const key = name === "torch.storage.UntypedStorage" ? "UntypedStorage" : /^torch\.(?:cuda\.)?([A-Za-z0-9_]+)$/u.exec(name)?.[1];
			return key !== undefined && Object.hasOwn(STORAGE_DTYPES, key) ? elementType(STORAGE_DTYPES[key]) : undefined;
		};
		REBUILD_TENSOR_V3 = "torch._utils._rebuild_tensor_v3";
		TENSOR_REBUILDERS = new Set([
			REBUILD_TENSOR_V3,
			"torch._utils._rebuild_tensor_v2",
			"torch._utils._rebuild_tensor"
		]);
		PARAMETER_REBUILDERS = new Set(["torch._utils._rebuild_parameter", "torch._utils._rebuild_parameter_with_state"]);
		UNREAD_REBUILDERS = new Set([
			"torch._utils._rebuild_qtensor",
			"torch._utils._rebuild_sparse_tensor",
			"torch._utils._rebuild_nested_tensor",
			"torch._utils._rebuild_meta_tensor_no_storage",
			"torch._utils._rebuild_wrapper_subclass",
			"torch._utils._rebuild_device_tensor_from_cpu_tensor",
			"torch._utils._rebuild_device_tensor_from_numpy",
			"torch._tensor._rebuild_from_type_v2"
		]);
		REBUILD_ARGUMENTS = new Set([
			"torch.Tensor",
			"torch.serialization._get_layout",
			"torch.per_tensor_affine",
			"torch.per_tensor_symmetric",
			"torch.per_channel_affine",
			"torch.per_channel_symmetric",
			"torch.per_channel_affine_float_qparams"
		]);
		ORDERED_DICT = "collections.OrderedDict";
		isAllowListedCallable = (name) => name !== null && (name === ORDERED_DICT || name === "torch.Size" || TENSOR_REBUILDERS.has(name) || PARAMETER_REBUILDERS.has(name) || UNREAD_REBUILDERS.has(name) || REBUILD_ARGUMENTS.has(name) || storageType(name) !== undefined || dtypeType(name) !== undefined);
		NAMED_LIMIT = 8;
		listedGroups = (groups, label) => {
			const shown = boundedList(groups, NAMED_LIMIT);
			const listed = shown.items.map((group) => `${label(group)} (stream ${String(group.first_stream)}, offset ${String(group.first_offset)})`).join(", ");
			return shown.omitted > 0 ? `${listed}, and ${String(shown.omitted)} more listed in pickle.callables` : listed;
		};
		callableLimitations = (groups) => {
			const limitations = [];
			const foreign = groups.filter((group) => group.name !== null && !group.allow_listed);
			if (foreign.length > 0) limitations.push(`Loading this file with an unrestricted unpickler would import or call ${String(foreign.length)} callable(s) outside the tensor-rebuild allow-list: ${listedGroups(foreign, (group) => String(group.name))}. REA recorded these references without importing or calling them.`);
			const extensions = groups.filter((group) => group.extension_code !== undefined);
			if (extensions.length > 0) limitations.push(`The pickle states ${String(extensions.length)} callable(s) by copyreg extension code instead of by name: ${listedGroups(extensions, (group) => `code ${String(group.extension_code)}`)}. An unpickler looks each code up in its own process's copyreg extension registry, then imports and calls the callable registered there, or refuses the file when the code is unregistered; the file does not say which callable that is.`);
			return limitations;
		};
		pickleFacts = (streams, budget) => {
			const opcodes = new Map();
			const references = [];
			const callables = new Map();
			streams.forEach(({ walker }, stream) => {
				for (const [code, count] of walker.opcodes) opcodes.set(code, (opcodes.get(code) ?? 0) + count);
				for (const reference of walker.references) {
					const charge = 96 + 2 * (reference.name?.length ?? 0) + (reference.extensionCode === null ? 0 : 32);
					budget.charge(charge);
					const allow_listed = isAllowListedCallable(reference.name);
					const extension = reference.extensionCode === null ? {} : { extension_code: reference.extensionCode };
					references.push({
						index: references.length,
						stream,
						offset: reference.offset,
						opcode: reference.opcode,
						name: reference.name,
						...extension,
						allow_listed
					});
					const key = reference.name !== null ? `name:${reference.name}` : reference.extensionCode !== null ? `extension:${String(reference.extensionCode)}` : "unstated";
					const group = callables.get(key);
					if (group === undefined) {
						budget.charge(charge);
						callables.set(key, {
							name: reference.name,
							...extension,
							allow_listed,
							references: 1,
							first_stream: stream,
							first_offset: reference.offset
						});
					} else group.references++;
				}
			});
			const limitations = ["Pickle values were modeled statically: no module was imported, no callable was run and no object was constructed. The allow-list marks callables PyTorch writes to rebuild tensors and state dicts; it is not a safety verdict.", ...callableLimitations([...callables.values()])];
			for (const [index, { walker }] of streams.entries()) if (walker.trailingValues > 0) limitations.push(`Pickle stream ${String(index)} left ${String(walker.trailingValues)} value(s) on the stack at STOP; an unpickler ignores them.`);
			return {
				facts: {
					streams: streams.map(({ walker, role, length }, index) => ({
						index,
						role,
						member: walker.site.member,
						file_offset: walker.site.fileOffset,
						length,
						protocol: walker.protocol,
						opcode_count: walker.opcodeCount,
						persistent_ids: walker.persistentIds,
						trailing_values: walker.trailingValues
					})),
					opcodes: [...opcodes].sort(([left], [right]) => left - right).map(([code, count]) => ({
						opcode: pickleOpcodeName(code),
						code,
						count
					})),
					references,
					callables: [...callables.values()]
				},
				limitations
			};
		};
		text = (node) => node?.kind === "str" ? node.value : undefined;
		tupleItems = (node) => node?.kind === "tuple" ? node.items : undefined;
		countsCache = new WeakMap();
		counts = (node) => {
			if (node === undefined) return undefined;
			const cached = countsCache.get(node);
			if (cached !== undefined || countsCache.has(node)) return cached;
			const items = tupleItems(node);
			const values = items?.map(exactInt);
			const result = values !== undefined && values.every((value) => value !== undefined && value >= 0n) ? values : undefined;
			countsCache.set(node, result);
			return result;
		};
		storageReference = (node) => {
			if (node.kind !== "persistent") return undefined;
			const items = tupleItems(node.pid);
			if (items === undefined || text(items[0]) !== "storage") return undefined;
			const key = text(items[2]);
			if (key === undefined) return undefined;
			const type = items[1];
			const elements = exactInt(items[4]);
			return {
				key,
				storageType: type === undefined ? null : calleeName(type),
				location: text(items[3]) ?? null,
				elementCount: elements !== undefined && elements >= 0n ? elements : null
			};
		};
		readTensor = (node, memo) => {
			if (node.kind !== "call") return undefined;
			const wrappers = [];
			let current = node;
			let reading;
			for (;;) {
				if (memo.has(current)) {
					reading = memo.get(current);
					break;
				}
				if (current.kind !== "call") {
					reading = wrappers.length === 0 ? undefined : "uninterpretable";
					break;
				}
				const name = calleeName(current.callable);
				const args = tupleItems(current.args);
				if (name !== null && PARAMETER_REBUILDERS.has(name)) {
					const data = args?.[0];
					wrappers.push(current);
					if (data === undefined) {
						reading = "uninterpretable";
						break;
					}
					current = data;
					continue;
				}
				if (name === null || !TENSOR_REBUILDERS.has(name)) {
					reading = wrappers.length === 0 ? undefined : "uninterpretable";
					memo.set(current, undefined);
					break;
				}
				reading = rebuildCall(current, args, name);
				memo.set(current, reading);
				break;
			}
			if (reading === undefined && wrappers.length > 0) reading = "uninterpretable";
			for (let index = wrappers.length - 1; index >= 0; index--) {
				const wrapper = wrappers[index];
				reading = reading === undefined || reading === "uninterpretable" ? "uninterpretable" : {
					...reading,
					call: wrapper
				};
				memo.set(wrapper, reading);
			}
			return reading;
		};
		rebuildCall = (call, args, rebuilder) => {
			const storage = args?.[0] === undefined ? undefined : storageReference(args[0]);
			const storageOffset = exactInt(args?.[1]);
			const shape = counts(args?.[2]);
			const stride = counts(args?.[3]);
			const dtype = rebuilder !== REBUILD_TENSOR_V3 ? null : args?.[6] === undefined ? undefined : calleeName(args[6]) ?? undefined;
			if (storage === undefined || storageOffset === undefined || storageOffset < 0n || shape === undefined || stride === undefined || shape.length !== stride.length || dtype === undefined) return "uninterpretable";
			return {
				call,
				storage,
				storageOffset,
				shape,
				stride,
				dtype
			};
		};
		keyLabel = (key) => key.kind === "str" ? key.value : key.kind === "int" && key.value !== null ? key.value.toString() : null;
		children = (node) => {
			switch (node.kind) {
				case "dict": return node.entries.map(([key, value]) => [value, keyLabel(key)]);
				case "list":
				case "tuple": return node.items.map((item, index) => [item, String(index)]);
				case "set": return node.items.map((item) => [item, null]);
				case "call": {
					const keyed = node.mapping && node.items.length === 0;
					return [
						...keyed ? [] : [[node.args, null]],
						...node.items.map((item) => [item, null]),
						...node.entries.map(([key, value]) => [value, keyed ? keyLabel(key) : null]),
						...node.states.map((state) => [state, null])
					];
				}
				default: return [];
			}
		};
		placeTensors = (root, budget) => {
			const indegree = new Map();
			const parents = new Map();
			const readings = new Map();
			const found = [];
			let uninterpretable = 0;
			const unread = new Map();
			const expanded = new Set([root]);
			const pending = [root];
			while (pending.length > 0) {
				const node = pending.pop();
				const reading = readTensor(node, readings);
				if (reading === "uninterpretable") {
					uninterpretable++;
					continue;
				}
				if (reading !== undefined) {
					found.push(reading);
					continue;
				}
				const callee = node.kind === "call" ? calleeName(node.callable) : null;
				if (callee !== null && UNREAD_REBUILDERS.has(callee)) unread.set(callee, (unread.get(callee) ?? 0) + 1);
				for (const [child, label] of children(node)) {
					indegree.set(child, (indegree.get(child) ?? 0) + 1);
					if (!parents.has(child)) parents.set(child, {
						parent: node,
						label
					});
					if (!expanded.has(child)) {
						expanded.add(child);
						pending.push(child);
					}
				}
			}
			const states = new Map([[root, {
				named: (indegree.get(root) ?? 0) === 0,
				length: -1
			}]]);
			const resolve = (start) => {
				const chain = [];
				let current = start;
				let state;
				for (;;) {
					state = states.get(current);
					if (state !== undefined) break;
					const edge = parents.get(current);
					if (edge === undefined || edge.label === null || (indegree.get(current) ?? 0) !== 1) {
						state = {
							named: false,
							length: 0
						};
						states.set(current, state);
						break;
					}
					chain.push(current);
					current = edge.parent;
				}
				for (let index = chain.length - 1; index >= 0; index--) {
					const node = chain[index];
					const label = parents.get(node).label;
					state = state.named ? {
						named: true,
						length: state.length + 1 + label.length
					} : {
						named: false,
						length: 0
					};
					states.set(node, state);
				}
				return state;
			};
			found.sort((left, right) => left.call.offset - right.call.offset);
			const tensors = found.map((tensor) => {
				if (tensor.call === root) return {
					tensor,
					path: undefined
				};
				const state = resolve(tensor.call);
				if (!state.named) return {
					tensor,
					path: undefined
				};
				budget.charge(4 * state.length);
				const path = [];
				for (let current = tensor.call; current !== root;) {
					const edge = parents.get(current);
					path.push(edge.label);
					current = edge.parent;
				}
				path.reverse();
				return {
					tensor,
					path
				};
			});
			return {
				tensors,
				uninterpretable,
				unread
			};
		};
		safe = (value, what) => {
			if (value > BigInt(Number.MAX_SAFE_INTEGER)) throw modelCapacityFailure("exact-offset", `PyTorch ${what} exceeds exact host offset precision`);
			return Number(value);
		};
		storageRows = (references, record, budget) => {
			const rows = new Map();
			for (const reference of references) {
				const { key, storageType: type, location, elementCount } = reference;
				if (rows.has(key)) continue;
				budget.charge(256 + 2 * (key.length + (type?.length ?? 0)));
				const known = storageType(type);
				const source = record(key);
				const byteLength = known === undefined || elementCount === null ? null : safe(elementCount * BigInt(known.itemsize), "storage length");
				const recordBytes = source?.recordBytes ?? null;
				const consistent = byteLength !== null && (recordBytes !== null && recordBytes === byteLength || source?.declaredElements != null && source.declaredElements === elementCount);
				rows.set(key, {
					index: rows.size,
					key,
					storage_type: type,
					dtype: known?.dtype ?? null,
					location,
					element_count: elementCount?.toString() ?? null,
					byte_length: byteLength,
					record: source?.record ?? null,
					record_bytes: recordBytes,
					file_offset: source?.fileOffset ?? null,
					validation: consistent ? "consistent" : "unknown"
				});
			}
			return rows;
		};
		boundedProduct = (values, cap) => {
			let product = 1n;
			for (const value of values) {
				if (value === 0n) return 0n;
				if (product > cap / value) return null;
				product *= value;
			}
			return product;
		};
		tensorRows = (tensors, storages, budget) => {
			let unnamed = 0;
			const countsByName = new Map();
			const rows = tensors.map(({ tensor, path }, index) => {
				const storage = storages.get(tensor.storage.key);
				const stored = storageType(storage.storage_type);
				const known = tensor.dtype === null ? stored : dtypeType(tensor.dtype);
				const elements = storage.element_count === null ? null : BigInt(storage.element_count);
				let capacity = null;
				let extent = "";
				if (elements !== null && tensor.dtype === null) {
					capacity = elements;
					extent = `${String(elements)}-element storage`;
				} else if (elements !== null && stored !== undefined && known !== undefined) {
					const bytes = elements * BigInt(stored.itemsize);
					capacity = bytes / BigInt(known.itemsize);
					extent = `${String(bytes)}-byte storage`;
				}
				const numel = boundedProduct(tensor.shape, BigInt(Number.MAX_SAFE_INTEGER));
				if (numel === null) throw modelCapacityFailure("exact-offset", "PyTorch tensor element count exceeds exact host offset precision");
				let span = 0n;
				if (numel !== 0n) {
					span = 1n;
					const spanCap = capacity ?? BigInt(Number.MAX_SAFE_INTEGER);
					for (let axis = 0; axis < tensor.shape.length; axis++) {
						const term = (tensor.shape[axis] - 1n) * tensor.stride[axis];
						if (term > spanCap - span) {
							if (capacity !== null) rejectModel(`PyTorch tensor ${path?.join(".") ?? `#${String(index)}`} extends past its ${extent} ${storage.key}`, { offset: tensor.call.offset });
							throw modelCapacityFailure("exact-offset", "PyTorch tensor span exceeds exact host offset precision");
						}
						span += term;
					}
				}
				if (capacity !== null && numel !== 0n && tensor.storageOffset + span > capacity) rejectModel(`PyTorch tensor ${path?.join(".") ?? `#${String(index)}`} extends past its ${extent} ${storage.key}`, { offset: tensor.call.offset });
				if (elements === null && numel !== 0n && known !== undefined && storage.record_bytes !== null && tensor.storageOffset + span > BigInt(storage.record_bytes) / BigInt(known.itemsize)) rejectModel(`PyTorch tensor ${path?.join(".") ?? `#${String(index)}`} extends past its ${String(storage.record_bytes)}-byte storage record ${storage.key}`, { offset: tensor.call.offset });
				const itemsize = known === undefined ? null : BigInt(known.itemsize);
				const dataOffset = itemsize === null ? null : safe(tensor.storageOffset * itemsize, "tensor offset");
				const name = path?.join(".") ?? `#${String(index)}`;
				budget.charge(256 + 2 * name.length + 24 * tensor.shape.length);
				incrementCount(countsByName, name);
				if (path === undefined) unnamed++;
				return {
					index,
					name,
					type: tensor.dtype === null ? storage.dtype ?? storage.storage_type ?? "unknown" : known?.dtype ?? tensor.dtype,
					type_id: null,
					shape: tensor.shape.map(String),
					data_offset: dataOffset,
					file_offset: storage.file_offset === null || dataOffset === null ? null : storage.file_offset + dataOffset,
					byte_length: itemsize === null ? null : safe(span * itemsize, "tensor length"),
					parameter_count: numel.toString(),
					byte_length_state: itemsize === null ? "unknown" : "derived",
					storage_validation: known !== undefined && storage.validation === "consistent" ? "consistent" : "unknown",
					source_offset: tensor.call.offset,
					source_length: 1,
					json_pointer: path === undefined ? null : `/${path.map(escapeJsonPointerToken).join("/")}`
				};
			});
			const used = new Set();
			for (const [name, count] of countsByName) if (count === 1) used.add(name);
			for (const row of rows) {
				if (row.json_pointer === null || (countsByName.get(row.name) ?? 0) === 1) continue;
				let candidate = `#${String(row.index)}`;
				while (used.has(candidate)) candidate = `#${candidate}`;
				used.add(candidate);
				row.name = candidate;
				row.json_pointer = null;
				unnamed++;
			}
			return {
				rows,
				unnamed
			};
		};
		STORAGE_ITEMSIZE = (type) => storageType(type)?.itemsize ?? null;
	})))();
}

// dist/model/PytorchArtifactReader.js
var LEGACY_MAGIC, LEGACY_PROTOCOL, FEED_SLICE, RECORD_TEXT_BYTES, MODEL_OPERATION, feedSlices, FilePrefix, readExactly, hashRemainder, storageReferences, interpret, readPickleFile, legacyByteOrder, recordRole, readMember, readPytorchZip, readPytorchArchive;
function init_PytorchArtifactReader() {
	return (init_PytorchArtifactReader = __esmMin((() => {
		init_parseFailure();
		init_binaryContainer();
		init_strictUtf8();
		init_sha256Hex();
		init_resources();
		init_ModelFormat();
		init_artifactMemberCount();
		init_PickleInspection();
		init_PickleWalker();
		LEGACY_MAGIC = 119547037146038801333356n;
		LEGACY_PROTOCOL = 1001n;
		FEED_SLICE = 4 * 1024 * 1024;
		RECORD_TEXT_BYTES = 4096;
		MODEL_OPERATION = "inspect_model_artifact";
		feedSlices = async (walker, bytes, final, signal) => {
			let end = walker.position;
			for (;;) {
				assertArtifactReadActive(signal);
				end = Math.min(bytes.length, Math.max(end, walker.position) + FEED_SLICE);
				const last = end === bytes.length;
				if (walker.feed(bytes.subarray(0, end), final && last)) return true;
				if (last) return false;
				await setImmediate();
			}
		};
		FilePrefix = class {
			file;
			size;
			signal;
			buffer = Buffer.alloc(0);
			/** Bytes read outside the contiguous prefix, such as legacy storage counts. */
			extraBytes = 0;
			constructor(file, size, signal) {
				this.file = file;
				this.size = size;
				this.signal = signal;
			}
			get loaded() {
				return this.buffer.length;
			}
			get complete() {
				return this.loaded >= this.size;
			}
			async grow() {
				const ceiling = Math.min(this.size, MODEL_HEADER_BYTES);
				if (this.loaded >= ceiling) throw modelCapacityFailure("header-bytes", "Pickle streams exceed 100,000,000 bytes before their last STOP. This release has no runtime override.");
				const target = Math.min(ceiling, Math.max(this.loaded + 65536, this.loaded * 2));
				const next = Buffer.allocUnsafe(target);
				this.buffer.copy(next);
				await readExactly(this.file, next, this.loaded, target, this.signal);
				this.buffer = next;
			}
			async readAt(position, length) {
				if (position + length <= this.loaded) return this.buffer.subarray(position, position + length);
				const bytes = Buffer.allocUnsafe(length);
				await readExactly(this.file, bytes, 0, length, this.signal, position);
				this.extraBytes += length;
				return bytes;
			}
		};
		readExactly = async (file, target, from, to, signal, position = from) => {
			let offset = from;
			while (offset < to) {
				assertArtifactReadActive(signal);
				const { bytesRead } = await file.read(target, offset, to - offset, position + offset - from);
				if (bytesRead === 0) throw new ArtifactReaderFailure("integrity", "Model ended before its admitted file extent", { integrityCheck: "read-coverage" });
				offset += bytesRead;
			}
		};
		hashRemainder = async (file, size, from, hash, signal) => {
			const buffer = Buffer.allocUnsafe(1024 * 1024);
			for (let position = from; position < size;) {
				const length = Math.min(buffer.length, size - position);
				await readExactly(file, buffer, 0, length, signal, position);
				hash.update(buffer.subarray(0, length));
				position += length;
			}
		};
		storageReferences = (walker) => {
			const byKey = new Map();
			for (const node of walker.persistent) {
				const reference = storageReference(node);
				if (reference !== undefined && !byKey.has(reference.key)) byKey.set(reference.key, reference);
			}
			return byKey;
		};
		interpret = (data, record, budget, references = storageReferences(data)) => {
			const storages = storageRows([...references.values()], record, budget);
			const { tensors: placed, uninterpretable, unread } = placeTensors(data.result, budget);
			const { rows, unnamed } = tensorRows(placed, storages, budget);
			const limitations = [];
			if (unnamed > 0) limitations.push(`${String(unnamed)} tensor(s) are not reached through one unshared chain of string or integer container keys from the pickled root; their names are #<index> and json_pointer is null.`);
			if (uninterpretable > 0) limitations.push(`${String(uninterpretable)} tensor rebuild call(s) have arguments that do not state a storage, offset, shape and stride, or a dtype for _rebuild_tensor_v3; they remain in pickle.references without tensor rows.`);
			if (unread.size > 0) limitations.push(`PyTorch rebuilds ${[...unread].sort(([left], [right]) => left < right ? -1 : 1).map(([name, calls]) => `${String(calls)} tensor(s) with ${name}`).join(", ")}; REA does not read these tensors, so they have no tensor rows. Tensors stored inside them have their own rows.`);
			return {
				rows,
				storages: [...storages.values()],
				limitations,
				complete: uninterpretable === 0 && unread.size === 0
			};
		};
		readPickleFile = async (file, size, full, budgets, signal, retain) => {
			const budget = new ModelReportBudget();
			const prefix = new FilePrefix(file, size, signal);
			const work = new PickleWork(budgets, budget);
			const streams = [];
			const walk = async (start, role) => {
				const walker = new PickleWalker({
					fileOffset: start,
					member: null
				}, work);
				for (;;) {
					if (prefix.loaded > start && await feedSlices(walker, prefix.buffer.subarray(start), prefix.complete, signal)) break;
					if (prefix.complete) walker.feed(Buffer.alloc(0), true);
					await prefix.grow();
				}
				streams.push({
					walker,
					role,
					length: walker.position
				});
				return walker;
			};
			const first = await walk(0, "data");
			const legacy = exactInt(first.result) === LEGACY_MAGIC;
			const limitations = [];
			let headerEnd = first.position;
			let version = null;
			let byteOrder = null;
			let tensorDataOffset = null;
			let data = first;
			let references;
			const records = new Map();
			if (legacy) {
				streams[0] = {
					...streams[0],
					role: "magic"
				};
				const protocol = await walk(headerEnd, "protocol");
				const declared = exactInt(protocol.result);
				if (declared !== LEGACY_PROTOCOL) throw malformedInput(MODEL_FORMAT, `Legacy torch.save protocol version ${declared?.toString() ?? "is not an integer"}; expected 1001`, { offset: headerEnd });
				version = Number(LEGACY_PROTOCOL);
				const sysInfo = await walk(protocol.site.fileOffset + protocol.position, "sys-info");
				byteOrder = legacyByteOrder(sysInfo.result);
				data = await walk(sysInfo.site.fileOffset + sysInfo.position, "data");
				const keysStart = data.site.fileOffset + data.position;
				const keys = await walk(keysStart, "storage-keys");
				headerEnd = keys.site.fileOffset + keys.position;
				tensorDataOffset = headerEnd;
				const keyList = keys.result;
				if (keyList.kind !== "list" || !keyList.items.every((item) => item.kind === "str")) throw malformedInput(MODEL_FORMAT, "Legacy torch.save storage key list is not a list of strings", { offset: keysStart });
				references = storageReferences(data);
				const declaredKeys = new Set(keyList.items.map((item) => item.kind === "str" ? item.value : ""));
				for (const key of references.keys()) if (!declaredKeys.has(key)) throw malformedInput(MODEL_FORMAT, `Legacy torch.save storage ${key} is referenced by the data pickle but has no entry in the storage key list`, { offset: keysStart });
				let position = headerEnd;
				for (const [index, item] of keyList.items.entries()) {
					const key = item.kind === "str" ? item.value : "";
					const reference = references.get(key);
					if (reference === undefined) throw malformedInput(MODEL_FORMAT, `Legacy torch.save storage key ${key} has no persistent storage declaration`, { offset: keysStart });
					const itemsize = STORAGE_ITEMSIZE(reference.storageType);
					if (itemsize === null) {
						limitations.push(`Legacy storage ${key} has unknown element size; file offsets of it and ${String(keyList.items.length - index - 1)} later storage(s) are unknown.`);
						break;
					}
					if (position + 8 > size) throw truncatedInput(MODEL_FORMAT, `Legacy storage ${key} element count at file offset ${String(position)} is truncated`, { offset: position });
					const countBytes = await prefix.readAt(position, 8);
					const elements = new BinaryReader(countBytes, true, MODEL_FORMAT).word(0, 64);
					if (reference.elementCount !== null && elements !== reference.elementCount) throw malformedInput(MODEL_FORMAT, `Legacy storage ${key} declares ${elements.toString()} elements at file offset ${String(position)}; its persistent ID declares ${reference.elementCount.toString()}`, { offset: position });
					const bytes = elements * BigInt(itemsize);
					const end = BigInt(position) + 8n + bytes;
					if (end > BigInt(size)) throw truncatedInput(MODEL_FORMAT, `Legacy storage ${key} at file offset ${String(position)} extends past the end of the file`, { offset: position });
					records.set(key, {
						record: null,
						recordBytes: Number(bytes),
						fileOffset: position + 8,
						declaredElements: elements
					});
					position = Number(end);
					if (index === keyList.items.length - 1 && position < size) limitations.push(`${String(size - position)} byte(s) follow the last legacy storage and were not interpreted.`);
				}
				if (byteOrder === null) limitations.push("The legacy sys_info record does not state little_endian; storage byte order is unknown.");
			} else {
				if (headerEnd < size) limitations.push(`${String(size - headerEnd)} byte(s) follow the pickle's STOP; an unpickler reads only the first stream and REA did not interpret them.`);
				limitations.push("A standalone pickle carries no storage bytes; storage sizes and tensor file offsets are unknown.");
			}
			const interpreted = interpret(data, (key) => records.get(key), budget, references);
			const facts = pickleFacts(streams, budget);
			const artifact = {
				format: legacy ? "pytorch-legacy" : "pickle",
				version,
				byte_order: byteOrder,
				alignment: null,
				tensor_data_offset: tensorDataOffset,
				metadata: [],
				tensors: interpreted.rows,
				tensors_complete: interpreted.complete,
				limitations: [
					...facts.limitations,
					...limitations,
					...interpreted.limitations
				],
				pickle: facts.facts,
				...legacy ? { pytorch: {
					layout: "legacy",
					archive_prefix: null,
					records: [],
					storages: interpreted.storages
				} } : {},
				header_length: headerEnd,
				header_sha256: sha256Hex(prefix.buffer.subarray(0, headerEnd)),
				sha256: null,
				bytes_read: prefix.loaded + prefix.extraBytes
			};
			if (!full) return artifact;
			retain(artifact);
			const hash = createHash("sha256").update(prefix.buffer);
			await hashRemainder(file, size, prefix.loaded, hash, signal);
			return {
				...artifact,
				sha256: hash.digest("hex"),
				bytes_read: size
			};
		};
		legacyByteOrder = (node) => {
			if (node.kind !== "dict") return null;
			for (const [key, value] of node.entries) if (key.kind === "str" && key.value === "little_endian") return value.kind === "bool" ? value.value ? "little" : "big" : null;
			return null;
		};
		recordRole = (relative) => {
			switch (relative) {
				case "data.pkl": return "data-pickle";
				case "version":
				case ".data/version": return "version";
				case "byteorder": return "byteorder";
				case ".data/serialization_id": return "serialization-id";
				case ".format_version": return "format-version";
				case ".storage_alignment": return "storage-alignment";
				default: return /^data\/[^/]+$/u.test(relative) ? "storage" : "other";
			}
		};
		readMember = async (reader, entry, maximum, signal) => {
			if (entry.encrypted) rejectModel(`PyTorch archive record ${entry.path} is encrypted`);
			const stream = await reader.open(entry, signal);
			const chunks = [];
			let length = 0;
			for await (const chunk of stream) {
				length += chunk.length;
				if (length > maximum) {
					stream.destroy();
					throw modelCapacityFailure("header-bytes", `PyTorch archive record ${entry.path} exceeds ${String(maximum)} bytes. This release has no runtime override.`);
				}
				chunks.push(chunk);
			}
			return Buffer.concat(chunks, length);
		};
		readPytorchZip = async (path, source, size, full, budgets, signal, retain) => {
			const memberCount = operationZipMemberCount(process.env);
			const reader = new ZipArtifactReader(path, "zip", MODEL_REPORT_BYTES, source, undefined, memberCount.value);
			try {
				return await readPytorchArchive(reader, source, size, full, budgets, signal, retain);
			} catch (cause) {
				const count = cause instanceof ArtifactReaderFailure ? zipMemberCountConstraint(MODEL_OPERATION, cause, memberCount) : undefined;
				if (count !== undefined) throw count;
				if (cause instanceof ArtifactReaderFailure && cause.reason === "unavailable") throw unsupportedInput(MODEL_FORMAT, `PyTorch checkpoint ZIP uses an unsupported layout: ${cause.message}`, { cause });
				return throwZipPackageFailure(cause, MODEL_FORMAT, "PyTorch checkpoint");
			} finally {
				await reader.close();
			}
		};
		readPytorchArchive = async (reader, source, size, full, budgets, signal, retain) => {
			const budget = new ModelReportBudget();
			const files = [];
			const dataEntries = [];
			for await (const entry of reader.entries(signal)) if (entry.kind === "file") {
				budget.charge(128 + 2 * entry.path.length);
				files.push(entry);
				if (/^[^/]+\/data\.pkl$/u.test(entry.path)) dataEntries.push(entry);
			}
			const [dataEntry] = dataEntries;
			if (dataEntry === undefined) return rejectForeignZip("ZIP archive has no <name>/data.pkl record, so it is not a PyTorch checkpoint");
			if (dataEntries.length > 1) rejectForeignZip(`ZIP archive has ${String(dataEntries.length)} <name>/data.pkl records, so its PyTorch archive name is ambiguous`);
			const prefix = dataEntry.path.slice(0, dataEntry.path.indexOf("/"));
			const limitations = [];
			const records = [];
			const addRecord = (entry, role, value) => records.push({
				name: entry.path,
				role,
				bytes: entry.declaredSize,
				value
			});
			const storageEntries = new Map();
			const values = new Map();
			let bytesRead = 0;
			for (const entry of files) {
				const relative = entry.path.startsWith(`${prefix}/`) ? entry.path.slice(prefix.length + 1) : undefined;
				const role = relative === undefined ? "other" : recordRole(relative);
				if (role === "storage") {
					storageEntries.set(relative.slice("data/".length), entry);
					continue;
				}
				let value = null;
				if (role !== "data-pickle" && role !== "other") {
					if ((entry.declaredSize ?? Infinity) <= RECORD_TEXT_BYTES) {
						const bytes = await readMember(reader, entry, RECORD_TEXT_BYTES, signal);
						bytesRead += entry.compressedSize ?? bytes.length;
						try {
							value = decodeStrictUtf8(bytes, "preserve").trim();
						} catch {
							rejectModel(`PyTorch archive record ${entry.path} is not UTF-8 text`);
						}
					} else limitations.push(`PyTorch archive record ${entry.path} exceeds ${String(RECORD_TEXT_BYTES)} bytes; its value was not read.`);
					values.set(role, value);
				}
				budget.charge(2 * (value?.length ?? 0));
				addRecord(entry, role, value);
			}
			const pickleBytes = await readMember(reader, dataEntry, MODEL_HEADER_BYTES, signal);
			bytesRead += dataEntry.compressedSize ?? pickleBytes.length;
			const work = new PickleWork(budgets, budget);
			const data = new PickleWalker({
				fileOffset: null,
				member: dataEntry.path
			}, work);
			await feedSlices(data, pickleBytes, true, signal);
			const byteorder = values.get("byteorder");
			if (byteorder !== undefined && byteorder !== null && byteorder !== "little" && byteorder !== "big") rejectModel(`PyTorch byteorder record states ${JSON.stringify(byteorder)}; expected little or big`);
			if (byteorder === undefined) limitations.push("The archive has no byteorder record. PyTorch's loader then assumes little-endian storage; REA reports the byte order as unknown.");
			const decimal = (role) => {
				const value = values.get(role);
				return value != null && /^[0-9]{1,15}$/u.test(value) ? Number(value) : null;
			};
			const referenced = new Set();
			const interpreted = interpret(data, (key) => {
				referenced.add(key);
				const entry = storageEntries.get(key);
				if (entry === undefined) rejectModel(`PyTorch storage ${key} has no ${prefix}/data/${key} record in the archive`, { field: `${prefix}/data/${key}` });
				return {
					record: entry.path,
					recordBytes: entry.declaredSize,
					fileOffset: null,
					declaredElements: null
				};
			}, budget);
			for (const [key, entry] of storageEntries) if (!referenced.has(key)) addRecord(entry, "storage", null);
			if (records.some((record) => record.role === "other")) limitations.push("Archive records with role other were listed but not interpreted.");
			limitations.push("Storage bytes are ZIP records, so tensor file_offset is null; data_offset is relative to the storage record and source_offset is relative to data.pkl.");
			const facts = pickleFacts([{
				walker: data,
				role: "data",
				length: data.position
			}], budget);
			if (data.position < pickleBytes.length) limitations.push(`${String(pickleBytes.length - data.position)} byte(s) follow STOP in ${dataEntry.path} and were not interpreted.`);
			const artifact = {
				format: "pytorch-zip",
				version: decimal("version"),
				byte_order: byteorder ?? null,
				alignment: decimal("storage-alignment"),
				tensor_data_offset: null,
				metadata: [],
				tensors: interpreted.rows,
				tensors_complete: interpreted.complete,
				limitations: [
					...facts.limitations,
					...limitations,
					...interpreted.limitations
				],
				pickle: facts.facts,
				pytorch: {
					layout: "zip",
					archive_prefix: prefix,
					records,
					storages: interpreted.storages
				},
				header_length: pickleBytes.length,
				header_sha256: sha256Hex(pickleBytes),
				sha256: null,
				bytes_read: bytesRead
			};
			if (!full) return artifact;
			retain(artifact);
			const hash = createHash("sha256");
			await hashRemainder(source.handle, size, 0, hash, signal);
			return {
				...artifact,
				sha256: hash.digest("hex"),
				bytes_read: size
			};
		};
	})))();
}

// dist/model/ModelTensorTypes.js
var kStorageLimitation, ambiguousGgmlType, GGML_TYPES, ggmlType, SAFETENSORS_BITS, safetensorsBits;
function init_ModelTensorTypes() {
	return (init_ModelTensorTypes = __esmMin((() => {
		kStorageLimitation = {
			kind: "storage",
			reason: "K-quantization types (IDs 10–15) have released 64-element and 256-element block layouts with the same GGUF and quantization versions. The common 64-element row constraint does not establish a storage block size. Nonempty tensor byte lengths and storage validation remain unknown; file extents and general.file_type do not identify the layout."
		};
		ambiguousGgmlType = (id, candidates) => [
			`AMBIGUOUS_${String(id)}`,
			1,
			null,
			{
				kind: "type-identity",
				reason: `GGUF tensor type ID ${String(id)} has released ${candidates} meanings with the same GGUF and quantization versions. Textual identity and nonempty byte lengths remain unknown; file extents and general.file_type do not identify the per-tensor layout.`
			}
		];
		GGML_TYPES = {
			0: [
				"F32",
				1,
				4
			],
			1: [
				"F16",
				1,
				2
			],
			2: [
				"Q4_0",
				32,
				18
			],
			3: [
				"Q4_1",
				32,
				20
			],
			6: [
				"Q5_0",
				32,
				22
			],
			7: [
				"Q5_1",
				32,
				24
			],
			8: [
				"Q8_0",
				32,
				34
			],
			9: [
				"Q8_1",
				32,
				null,
				{
					kind: "storage",
					reason: "Q8_1 has released 40-byte and 36-byte layouts per 32 elements with the same GGUF and quantization versions. Nonempty tensor byte lengths and storage validation remain unknown; offsets and file padding do not identify the layout."
				}
			],
			10: [
				"Q2_K",
				64,
				null,
				kStorageLimitation
			],
			11: [
				"Q3_K",
				64,
				null,
				kStorageLimitation
			],
			12: [
				"Q4_K",
				64,
				null,
				kStorageLimitation
			],
			13: [
				"Q5_K",
				64,
				null,
				kStorageLimitation
			],
			14: [
				"Q6_K",
				64,
				null,
				kStorageLimitation
			],
			15: [
				"Q8_K",
				64,
				null,
				kStorageLimitation
			],
			16: ambiguousGgmlType(16, "I8 / IQ2_XXS"),
			17: ambiguousGgmlType(17, "I16 / I8 / IQ2_XS"),
			18: ambiguousGgmlType(18, "I32 / I16 / I8 / IQ3_XXS"),
			19: ambiguousGgmlType(19, "I32 / I16 / I8 / IQ1_S"),
			20: ambiguousGgmlType(20, "I32 / I16 / I8 / IQ4_NL"),
			21: ambiguousGgmlType(21, "I32 / I16 / I8 / IQ3_S"),
			22: ambiguousGgmlType(22, "I32 / I16 / I8 / IQ2_S"),
			23: ambiguousGgmlType(23, "I32 / I16 / I8 / IQ4_XS"),
			24: ambiguousGgmlType(24, "I32 / I16 / I8"),
			25: ambiguousGgmlType(25, "I32 / I16"),
			26: [
				"I32",
				1,
				4
			],
			27: [
				"I64",
				1,
				8
			],
			28: [
				"F64",
				1,
				8
			],
			29: [
				"IQ1_M",
				256,
				56
			],
			30: [
				"BF16",
				1,
				2
			],
			31: [
				"Q4_0_4_4",
				32,
				18
			],
			32: [
				"Q4_0_4_8",
				32,
				18
			],
			33: [
				"Q4_0_8_8",
				32,
				18
			],
			34: [
				"TQ1_0",
				256,
				54
			],
			35: [
				"TQ2_0",
				256,
				66
			],
			39: [
				"MXFP4",
				32,
				17
			],
			40: [
				"NVFP4",
				64,
				36
			],
			41: [
				"Q1_0",
				128,
				18
			],
			42: [
				"Q2_0",
				64,
				18
			],
			43: [
				"F8_E4M3",
				1,
				1
			]
		};
		ggmlType = (id) => GGML_TYPES[id];
		SAFETENSORS_BITS = {
			BOOL: 8,
			F4: 4,
			F6_E2M3: 6,
			F6_E3M2: 6,
			I8: 8,
			U8: 8,
			F8_E5M2: 8,
			F8_E4M3: 8,
			F8_E8M0: 8,
			F8_E4M3FNUZ: 8,
			F8_E5M2FNUZ: 8,
			I16: 16,
			U16: 16,
			F16: 16,
			BF16: 16,
			I32: 32,
			U32: 32,
			F32: 32,
			I64: 64,
			U64: 64,
			F64: 64,
			C64: 64
		};
		safetensorsBits = (type) => Object.hasOwn(SAFETENSORS_BITS, type) ? SAFETENSORS_BITS[type] : undefined;
	})))();
}

// dist/model/GgufHeader.js
var NAMES, STRING_LENGTH_BYTES, WIDTHS, MIN_METADATA_ROW_BYTES, TENSOR_STORAGE_FIELDS_BYTES, MIN_TENSOR_DESCRIPTOR_BYTES, GgufHeader;
function init_GgufHeader() {
	return (init_GgufHeader = __esmMin((() => {
		init_binaryContainer();
		init_strictUtf8();
		init_ModelHeaderReader();
		init_parseFailure();
		init_ModelFormat();
		init_ModelTensorTypes();
		NAMES = [
			"UINT8",
			"INT8",
			"UINT16",
			"INT16",
			"UINT32",
			"INT32",
			"FLOAT32",
			"BOOL",
			"STRING",
			"ARRAY",
			"UINT64",
			"INT64",
			"FLOAT64"
		];
		STRING_LENGTH_BYTES = 8;
		WIDTHS = [
			1,
			1,
			2,
			2,
			4,
			4,
			4,
			1,
			STRING_LENGTH_BYTES,
			12,
			8,
			8,
			8
		];
		MIN_METADATA_ROW_BYTES = STRING_LENGTH_BYTES + 4 + 1;
		TENSOR_STORAGE_FIELDS_BYTES = 4 + 8;
		MIN_TENSOR_DESCRIPTOR_BYTES = STRING_LENGTH_BYTES + 4 + TENSOR_STORAGE_FIELDS_BYTES;
		GgufHeader = class {
			reader;
			#little = true;
			#budget = new ModelReportBudget();
			constructor(reader) {
				this.reader = reader;
			}
			async #unsigned(width) {
				const offset = this.reader.takeOffsetSync(width) ?? await this.reader.takeOffset(width);
				return this.reader.binaryReader(this.#little).word(offset, width === 4 ? 32 : 64);
			}
			async #decodeTextBytes(length, retain) {
				if (!retain && length <= 65536) {
					const slice = this.reader.takeSync(length) ?? await this.reader.take(length);
					if (!isUtf8(slice)) rejectModel("GGUF string is not valid UTF-8");
					return "";
				}
				const decoder = strictUtf8Decoder("preserve");
				let result = "";
				try {
					for (let left = length; left > 0;) {
						const n = Math.min(left, 65536);
						const slice = this.reader.takeSync(n) ?? await this.reader.take(n);
						const text = decoder.decode(slice, { stream: true });
						if (retain) result += text;
						left -= n;
					}
					const tail = decoder.decode();
					if (retain) result += tail;
				} catch (cause) {
					if (cause instanceof TypeError) rejectModel("GGUF string is not valid UTF-8");
					throw cause;
				}
				return result;
			}
			async #text(retain, requiredAfter, maximum) {
				const rawLength = await this.#unsigned(STRING_LENGTH_BYTES);
				if (maximum !== undefined && rawLength > BigInt(maximum)) rejectModel("GGUF name exceeds its format byte limit");
				this.reader.guarantee(rawLength + BigInt(requiredAfter));
				const length = Number(rawLength);
				if (retain) this.#budget.charge(6 * length + 2);
				return this.#decodeTextBytes(length, retain);
			}
			async #value(type, retain, requiredAfter, enclosingFrames = 0) {
				const width = WIDTHS[type];
				if (width === undefined) rejectModel(`Unknown GGUF metadata type ${String(type)}`);
				this.reader.guarantee(width + requiredAfter);
				if (type === 8) return scalarMetadata(await this.#text(retain, requiredAfter));
				if (type === 9) {
					const frames = enclosingFrames + 1;
					if (frames > 32) throw modelCapacityFailure("metadata-nesting", `GGUF metadata nesting exceeds ${String(32)} array frames`);
					const element = Number(await this.#unsigned(4));
					const rawCount = await this.#unsigned(8);
					const minimum = WIDTHS[element];
					if (minimum === undefined) rejectModel(`Unknown GGUF array element type ${String(element)}`);
					this.reader.guarantee(rawCount * BigInt(minimum) + BigInt(requiredAfter));
					const count = Number(rawCount);
					const preview = [];
					if (retain) this.#budget.charge(128 + Math.min(count, 8) * 64);
					let complete = count <= 8;
					for (let index = 0; index < count; index++) {
						if (index % 4096 === 4095) await setImmediate();
						if (element !== 8 && element !== 9 && (!retain || index >= 8)) {
							let left = (count - index) * minimum;
							while (left > 0) {
								const size = Math.min(left, 65536);
								const bytes = await this.reader.take(size);
								if (element === 7 && bytes.some((byte) => byte !== 0 && byte !== 1)) rejectModel("GGUF boolean must be 0 or 1");
								left -= size;
							}
							break;
						}
						const keep = retain && index < 8;
						const remaining = (count - index - 1) * minimum + requiredAfter;
						if (element === 8) {
							this.reader.guarantee(minimum + remaining);
							if (!keep) {
								const lenOffset = this.reader.takeOffsetSync(STRING_LENGTH_BYTES);
								if (lenOffset !== undefined) {
									const rawLength = this.reader.binaryReader(this.#little).word(lenOffset, 64);
									this.reader.guarantee(rawLength + BigInt(remaining));
									const length = Number(rawLength);
									if (length <= 65536) {
										const slice = this.reader.takeSync(length) ?? await this.reader.take(length);
										if (!isUtf8(slice)) rejectModel("GGUF string is not valid UTF-8");
										continue;
									}
									await this.#decodeTextBytes(length, false);
									continue;
								}
							}
							const text = await this.#text(keep, remaining);
							if (keep) preview.push(text);
							continue;
						}
						const value = await this.#value(element, keep, remaining, frames);
						if (keep) preview.push(element === 9 ? {
							type: "ARRAY",
							element_type: value.element_type,
							element_count: value.element_count,
							preview: value.value,
							preview_complete: value.complete
						} : value.value);
						complete &&= value.complete;
					}
					return {
						value: preview,
						element_type: NAMES[element] ?? null,
						element_count: count,
						complete
					};
				}
				const offset = this.reader.takeOffsetSync(width) ?? await this.reader.takeOffset(width);
				const b = this.reader.binaryReader(this.#little);
				let value;
				switch (type) {
					case 0:
						value = b.u8(offset);
						break;
					case 1:
						value = b.i8(offset);
						break;
					case 2:
						value = b.u16(offset);
						break;
					case 3:
						value = b.i16(offset);
						break;
					case 4:
						value = b.u32(offset);
						break;
					case 5:
						value = b.i32(offset);
						break;
					case 6:
						value = b.f32(offset);
						break;
					case 7: {
						const byte = b.u8(offset);
						if (byte !== 0 && byte !== 1) rejectModel("GGUF boolean must be 0 or 1");
						value = byte === 1;
						break;
					}
					case 10:
						value = b.word(offset, 64).toString();
						break;
					case 11:
						value = b.i64(offset).toString();
						break;
					case 12:
						value = b.f64(offset);
						break;
					default: return rejectModel("Unsupported GGUF scalar");
				}
				if (Object.is(value, -0)) value = "-0";
				if (typeof value === "number" && !Number.isFinite(value)) value = Number.isNaN(value) ? "NaN" : value > 0 ? "+Infinity" : "-Infinity";
				return scalarMetadata(retain ? value : null);
			}
			async read(progress) {
				const versionBytes = await this.reader.take(4);
				const littleVersion = new BinaryReader(versionBytes, true, "gguf").u32(0);
				const bigVersion = new BinaryReader(versionBytes, false, "gguf").u32(0);
				let version;
				if (littleVersion === 2 || littleVersion === 3) {
					this.#little = true;
					version = littleVersion;
				} else if (bigVersion === 2 || bigVersion === 3) {
					this.#little = false;
					version = bigVersion;
				} else {
					throw unsupportedInput(MODEL_FORMAT, `GGUF version bytes ${versionBytes.toString("hex")} are unsupported (little-endian ${String(littleVersion)}, big-endian ${String(bigVersion)}; byte order unknown); supported versions are 2 and 3`);
				}
				if (!this.#little && version !== 3) rejectModel("Big-endian GGUF requires version 3");
				const rawTensorCount = await this.#unsigned(8);
				const rawMetadataCount = await this.#unsigned(8);
				const minimumDirectoryBytes = rawTensorCount * BigInt(MIN_TENSOR_DESCRIPTOR_BYTES) + rawMetadataCount * BigInt(MIN_METADATA_ROW_BYTES);
				this.reader.requireFileExtent(this.reader.position, minimumDirectoryBytes);
				const tensorCount = Number(rawTensorCount);
				const metadataCount = Number(rawMetadataCount);
				progress?.onHeader({
					version,
					byte_order: this.#little ? "little" : "big",
					declared_metadata_count: metadataCount,
					declared_tensor_count: tensorCount
				});
				this.reader.guarantee(minimumDirectoryBytes);
				this.#budget.charge((tensorCount + metadataCount) * 512);
				const metadata = progress?.metadata ?? [];
				const keys = new Set();
				let alignment = 32;
				let remainingDirectoryBytes = Number(minimumDirectoryBytes);
				for (let index = 0; index < metadataCount; index++) {
					this.reader.guarantee(remainingDirectoryBytes);
					remainingDirectoryBytes -= MIN_METADATA_ROW_BYTES;
					const start = this.reader.position;
					const key = await this.#text(true, remainingDirectoryBytes + MIN_METADATA_ROW_BYTES - STRING_LENGTH_BYTES, 65535);
					if (!/^[a-z0-9]+(?:[_-][a-z0-9]+)*(?:\.[a-z0-9]+(?:[_-][a-z0-9]+)*)*$/u.test(key)) rejectModel("GGUF metadata keys require lowercase ASCII hierarchy components");
					if (keys.has(key)) rejectModel(`Duplicate GGUF metadata key ${key}`);
					keys.add(key);
					const type = Number(await this.#unsigned(4));
					const parsed = await this.#value(type, true, remainingDirectoryBytes);
					const row = {
						index,
						key,
						type: NAMES[type] ?? String(type),
						value: parsed.value,
						element_type: parsed.element_type,
						element_count: parsed.element_count,
						preview_complete: parsed.complete,
						source_offset: start,
						source_length: this.reader.position - start,
						json_pointer: null
					};
					if (key === "general.alignment") {
						if (type !== 4 || typeof parsed.value !== "number" || parsed.value === 0 || parsed.value % 8 !== 0) rejectModel("GGUF general.alignment must be a positive UINT32 multiple of eight");
						alignment = parsed.value;
						progress?.onAlignment(alignment);
					}
					metadata.push(row);
				}
				if (!keys.has("general.alignment")) progress?.onAlignment(alignment);
				progress?.onTensorDirectoryStart();
				const tensors = progress?.tensorDeclarations ?? [];
				const names = new Set();
				const limitations = new Set();
				const note = (message) => {
					if (limitations.has(message)) return;
					limitations.add(message);
					progress?.onLimitation(message);
				};
				for (let index = 0; index < tensorCount; index++) {
					this.reader.guarantee(remainingDirectoryBytes);
					remainingDirectoryBytes -= MIN_TENSOR_DESCRIPTOR_BYTES;
					const start = this.reader.position;
					const name = await this.#text(true, remainingDirectoryBytes + MIN_TENSOR_DESCRIPTOR_BYTES - STRING_LENGTH_BYTES, 64);
					if (names.has(name)) rejectModel(`Duplicate GGUF tensor name ${name}`);
					names.add(name);
					const dimensions = Number(await this.#unsigned(4));
					if (dimensions > 4) rejectModel("GGUF tensor dimension count must be at most 4");
					this.reader.guarantee(dimensions * 8 + TENSOR_STORAGE_FIELDS_BYTES + remainingDirectoryBytes);
					const shape = [];
					let parameters = 1n;
					for (let d = 0; d < dimensions; d++) {
						const value = await this.#unsigned(8);
						shape.push(value.toString());
						parameters *= value;
					}
					const id = Number(await this.#unsigned(4));
					const rawOffset = await this.#unsigned(8);
					this.reader.requireFileExtent(0, rawOffset);
					const offset = Number(rawOffset);
					if (offset % alignment !== 0) rejectModel(`GGUF tensor ${name} offset is not aligned`);
					const type = ggmlType(id);
					let length = null;
					if (type !== undefined) {
						const [, rowElementMultiple, blockBytes, limitation] = type;
						if (BigInt(shape[0] ?? "1") % BigInt(rowElementMultiple) !== 0n) rejectModel(`GGUF tensor ${name} first dimension must be a multiple of ${String(rowElementMultiple)} elements`);
						if (limitation !== undefined && (parameters !== 0n || limitation.kind === "type-identity")) note(limitation.reason);
						if (parameters === 0n) length = 0;
						else if (blockBytes !== null) {
							const bytes = parameters / BigInt(rowElementMultiple) * BigInt(blockBytes);
							if (bytes > BigInt(this.reader.size)) rejectModel(`GGUF tensor ${name} declared byte length exceeds the file`);
							length = Number(bytes);
						}
					} else note(`Unknown tensor type UNKNOWN_${String(id)} prevents storage-size validation.`);
					const tensor = {
						index,
						name,
						type: type?.[0] ?? `UNKNOWN_${String(id)}`,
						type_id: id,
						shape,
						data_offset: offset,
						file_offset: null,
						byte_length: length,
						parameter_count: parameters.toString(),
						byte_length_state: length === null ? "unknown" : "derived",
						storage_validation: "not-established",
						source_offset: start,
						source_length: this.reader.position - start,
						json_pointer: null
					};
					tensors.push(tensor);
				}
				const directoryEnd = this.reader.position;
				const alignedDataOffset = Math.ceil(directoryEnd / alignment) * alignment;
				const tensor_data_offset = tensorCount === 0 && this.reader.size === directoryEnd ? directoryEnd : alignedDataOffset;
				if (tensor_data_offset > this.reader.size) rejectModel("GGUF tensor data section begins outside the file");
				for (const tensor of tensors) {
					const offset = BigInt(tensor_data_offset) + BigInt(tensor.data_offset);
					if (offset > BigInt(this.reader.size) || offset + BigInt(tensor.byte_length ?? 0) > BigInt(this.reader.size)) rejectModel(`GGUF tensor ${tensor.name} range is outside the file`);
					tensor.file_offset = Number(offset);
				}
				const completeTensors = tensors.map((tensor) => ({
					...tensor,
					file_offset: tensor.file_offset,
					storage_validation: tensor.byte_length === null ? "unknown" : "consistent"
				}));
				const intervals = completeTensors.filter((row) => row.byte_length !== null).sort((a, b) => a.file_offset - b.file_offset);
				let end = tensor_data_offset;
				for (const row of intervals) {
					if (row.file_offset < end && row.byte_length !== 0) rejectModel(`Overlapping tensor byte ranges at ${row.name}`);
					end = Math.max(end, row.file_offset + (row.byte_length ?? 0));
				}
				const measured = completeTensors.every((row) => row.byte_length !== null);
				const tail = this.reader.size - end;
				const padding = (alignment - (end - tensor_data_offset) % alignment) % alignment;
				const unindexed = tail === padding ? 0 : tail;
				if (measured && unindexed > 0) note(`${String(unindexed)} unindexed byte(s) after the last declared GGUF extent, starting at offset ${String(end)}, were not decoded.`);
				return {
					version,
					byte_order: this.#little ? "little" : "big",
					alignment,
					tensor_data_offset,
					metadata,
					tensors: completeTensors,
					limitations: [...limitations],
					unindexed_trailing_bytes: measured ? unindexed : null
				};
			}
		};
	})))();
}

// dist/model/SafetensorsHeader.js
var JsonNumber, HeaderJson, objectOf, integersOf, exactOffset, readSafetensorsHeader;
function init_SafetensorsHeader() {
	return (init_SafetensorsHeader = __esmMin((() => {
		init_hasUnpairedSurrogate();
		init_binaryContainer();
		init_strictUtf8();
		init_jsonDuplicateMember();
		init_jsonPointer();
		init_resources();
		init_ModelHeaderReader();
		init_parseFailure();
		init_ModelFormat();
		init_ModelTensorTypes();
		JsonNumber = class {
			raw;
			constructor(raw) {
				this.raw = raw;
			}
		};
		HeaderJson = class {
			text;
			budget;
			#position = 0;
			#nodes = 0;
			constructor(text, budget) {
				this.text = text;
				this.budget = budget;
			}
			#space() {
				const text = this.text;
				const len = text.length;
				while (this.#position < len) {
					const code = text.charCodeAt(this.#position);
					if (code === 32 || code === 9 || code === 13 || code === 10) this.#position++;
					else break;
				}
			}
			#string() {
				const start = this.#position++;
				const text = this.text;
				const len = text.length;
				while (this.#position < len) {
					const code = text.charCodeAt(this.#position++);
					if (code === 92) this.#position++;
					else if (code === 34) {
						const raw = text.slice(start, this.#position);
						this.budget.charge(6 * raw.length + 2);
						try {
							const value = parseJsonStringLiteral(raw);
							if (typeof value !== "string") return rejectModel("Invalid JSON string");
							if (raw.includes("\\u") && hasUnpairedSurrogate(value)) rejectModel("Safetensors JSON contains an unpaired surrogate");
							return value;
						} catch (cause) {
							if (cause instanceof SyntaxError) rejectModel("Invalid safetensors JSON string");
							throw cause;
						}
					}
				}
				return rejectModel("Unterminated safetensors JSON string");
			}
			#requireDigits() {
				const start = this.#position;
				while (this.#position < this.text.length) {
					const digit = this.text.charCodeAt(this.#position);
					if (digit < 48 || digit > 57) break;
					this.#position++;
				}
				if (this.#position === start) rejectModel("Invalid safetensors JSON value");
			}
			#number() {
				const text = this.text;
				const len = text.length;
				const start = this.#position;
				let isNonNegativeInt = true;
				if (this.#position < len && text.charCodeAt(this.#position) === 45) {
					this.#position++;
					isNonNegativeInt = false;
				}
				if (text.charCodeAt(this.#position) === 48) this.#position++;
				else this.#requireDigits();
				if (this.#position < len && text.charCodeAt(this.#position) === 46) {
					isNonNegativeInt = false;
					this.#position++;
					this.#requireDigits();
				}
				if (this.#position < len) {
					const exp = text.charCodeAt(this.#position);
					if (exp === 101 || exp === 69) {
						isNonNegativeInt = false;
						this.#position++;
						if (this.#position < len) {
							const sign = text.charCodeAt(this.#position);
							if (sign === 43 || sign === 45) this.#position++;
						}
						this.#requireDigits();
					}
				}
				const numeric = text.slice(start, this.#position);
				if (isNonNegativeInt) {
					if (numeric.length > 20) return new JsonNumber(numeric);
					const integer = BigInt(numeric);
					if (integer <= 18446744073709551615n) return integer;
				}
				return new JsonNumber(numeric);
			}
			#key(previous) {
				if (this.text[this.#position] !== "\"") rejectModel("Expected safetensors JSON object key");
				const key = this.#string();
				if (previous !== undefined && Object.hasOwn(previous, key)) rejectModel(`Duplicate safetensors JSON key ${key}`);
				this.#space();
				if (this.text[this.#position++] !== ":") rejectModel("Expected safetensors JSON colon");
				return key;
			}
			*read() {
				if (this.text[0] !== "{") rejectModel("Safetensors header must begin with a JSON object");
				const stack = [];
				let root;
				parseValue: while (true) {
					if (++this.#nodes % 4096 === 0) yield;
					this.#space();
					this.budget.charge(64);
					if (stack.length > 32) throw modelCapacityFailure("json-nesting", `Safetensors JSON nesting exceeds ${String(32)} levels`);
					const c = this.text[this.#position];
					let value;
					if (c === "{" || c === "[") {
						this.#position++;
						const close = c === "{" ? "}" : "]";
						this.#space();
						if (this.text[this.#position] === close) {
							this.#position++;
							value = c === "{" ? Object.create(null) : [];
						} else if (c === "{") {
							const object = Object.create(null);
							stack.push({
								kind: "object",
								value: object,
								key: this.#key()
							});
							continue parseValue;
						} else {
							stack.push({
								kind: "array",
								value: []
							});
							continue parseValue;
						}
					} else if (c === "\"") {
						value = this.#string();
					} else if (this.text.startsWith("null", this.#position)) {
						this.#position += 4;
						value = null;
					} else if (this.text.startsWith("true", this.#position)) {
						this.#position += 4;
						value = true;
					} else if (this.text.startsWith("false", this.#position)) {
						this.#position += 5;
						value = false;
					} else {
						value = this.#number();
					}
					while (stack.length > 0) {
						const frame = stack[stack.length - 1];
						if (frame.kind === "object") frame.value[frame.key] = value;
						else frame.value.push(value);
						this.#space();
						const next = this.text[this.#position++];
						const close = frame.kind === "object" ? "}" : "]";
						if (next === close) {
							stack.pop();
							value = frame.value;
							continue;
						}
						if (next !== ",") rejectModel("Invalid safetensors JSON container");
						if (frame.kind === "object") {
							this.#space();
							frame.key = this.#key(frame.value);
						}
						continue parseValue;
					}
					root = value;
					break;
				}
				this.#space();
				if (this.#position !== this.text.length) rejectModel("Trailing non-whitespace safetensors header bytes");
				return root;
			}
		};
		objectOf = (value) => {
			if (value === undefined || value === null || typeof value !== "object" || Array.isArray(value) || value instanceof JsonNumber) return rejectModel("Expected safetensors header object");
			return value;
		};
		integersOf = (value) => {
			if (!Array.isArray(value) || !value.every((item) => typeof item === "bigint")) return rejectModel("Expected safetensors integer array");
			return value;
		};
		exactOffset = (value) => {
			if (value > BigInt(Number.MAX_SAFE_INTEGER)) throw modelCapacityFailure("exact-offset", "Safetensors data offset exceeds exact host offset precision");
			return Number(value);
		};
		readSafetensorsHeader = async (reader, first) => {
			const budget = new ModelReportBudget();
			const second = await reader.take(4);
			reader.excludeSafetensorsLengthPrefix();
			const length = new BinaryReader(first, true, "safetensors").word(0, 32) + (new BinaryReader(second, true, "safetensors").word(0, 32) << 32n);
			const brace = length === 0n ? undefined : (await reader.take(1))[0];
			if (brace !== 123) throw unrecognizedInput(MODEL_FORMAT, "File does not contain a GGUF or safetensors header");
			reader.requireFileExtent(8, length);
			const size = Number(length);
			reader.guarantee(size - 1);
			budget.charge(2 * size);
			let text;
			try {
				text = "{" + decodeStrictUtf8(await reader.take(size - 1), "preserve");
			} catch (cause) {
				if (cause instanceof TypeError) rejectModel("Safetensors header is not valid UTF-8");
				throw cause;
			}
			const steps = new HeaderJson(text, budget).read();
			let step = steps.next();
			while (!step.done) {
				await setImmediate();
				assertArtifactReadActive(reader.signal);
				step = steps.next();
			}
			const root = objectOf(step.value);
			const source = {
				source_offset: 8,
				source_length: size
			};
			const metadata = [];
			if (Object.hasOwn(root, "__metadata__") && root.__metadata__ !== null) {
				for (const [key, value] of Object.entries(objectOf(root.__metadata__))) {
					if (typeof value !== "string") rejectModel("Safetensors __metadata__ values must be strings");
					metadata.push({
						index: metadata.length,
						key,
						type: "STRING",
						value,
						element_type: null,
						element_count: null,
						preview_complete: true,
						...source,
						json_pointer: `/__metadata__/${escapeJsonPointerToken(key)}`
					});
				}
			}
			const tensors = [];
			const unknownTypes = new Set();
			const tensor_data_offset = 8 + size;
			const names = Object.keys(root).filter((name) => name !== "__metadata__").sort();
			budget.charge(names.length * 512);
			for (const name of names) {
				const entry = objectOf(root[name]);
				if (!Object.hasOwn(entry, "dtype") || !Object.hasOwn(entry, "shape") || !Object.hasOwn(entry, "data_offsets")) rejectModel(`Safetensors tensor ${name} must declare dtype, shape and data_offsets`);
				const type = entry.dtype;
				if (typeof type !== "string") rejectModel(`Safetensors tensor ${name} dtype must be a string`);
				const shape = integersOf(entry.shape);
				const offsets = integersOf(entry.data_offsets);
				if (offsets.length !== 2) rejectModel(`Safetensors tensor ${name} requires two data offsets`);
				const rawStart = offsets[0] ?? 0n;
				const rawEnd = offsets[1] ?? 0n;
				if (rawStart < 0n || rawEnd < rawStart) rejectModel(`Safetensors tensor ${name} has an invalid data range`);
				reader.requireFileExtent(tensor_data_offset, rawEnd);
				const start = exactOffset(rawStart);
				const end = exactOffset(rawEnd);
				let parameters = 1n;
				for (const dimension of shape) {
					parameters *= dimension;
					if (parameters > 18446744073709551615n) rejectModel(`Safetensors tensor ${name} parameter count overflows uint64`);
				}
				const bits = safetensorsBits(type);
				if (bits === undefined) unknownTypes.add(type);
				if (bits !== undefined) {
					const expected = parameters * BigInt(bits);
					if (expected % 8n !== 0n || expected / 8n !== BigInt(end - start)) rejectModel(`Safetensors tensor ${name} byte length does not match dtype and shape`);
				}
				tensors.push({
					index: tensors.length,
					name,
					type,
					type_id: null,
					shape: shape.map(String),
					data_offset: start,
					file_offset: tensor_data_offset + start,
					byte_length: end - start,
					parameter_count: parameters.toString(),
					byte_length_state: "declared",
					storage_validation: bits === undefined ? "unknown" : "consistent",
					...source,
					json_pointer: `/${escapeJsonPointerToken(name)}`
				});
			}
			const ordered = [...tensors].sort((a, b) => a.data_offset - b.data_offset || (a.byte_length ?? 0) - (b.byte_length ?? 0));
			let end = 0;
			for (const tensor of ordered) {
				if (tensor.data_offset !== end) rejectModel(`Safetensors data ${tensor.data_offset < end ? "overlap" : "gap"} before ${tensor.name}: expected ${String(end)}, observed ${String(tensor.data_offset)}`);
				end = tensor.data_offset + (tensor.byte_length ?? 0);
			}
			if (end !== reader.size - tensor_data_offset) rejectModel(`Safetensors unindexed trailing data: ${String(reader.size - tensor_data_offset - end)} bytes`);
			return {
				version: null,
				byte_order: "little",
				alignment: null,
				tensor_data_offset,
				metadata,
				tensors,
				limitations: unknownTypes.size === 0 ? [] : [`Unknown tensor types prevent storage-size validation: ${[...unknownTypes].join(", ")}`]
			};
		};
	})))();
}

// dist/model/ModelArtifactProvider.js
var OPERATION, pickleBudgetConstraint, ModelArtifactProvider;
function init_ModelArtifactProvider() {
	return (init_ModelArtifactProvider = __esmMin((() => {
		init_resources();
		init_ModelArtifactProviderIdentity();
		init_modelArtifactEvidence();
		init_modelArtifact();
		init_analysisErrorBase();
		init_analysisErrorCore();
		init_providerAdapterError();
		init_result();
		init_ModelHeaderReader();
		init_PytorchArtifactReader();
		init_readFileHandleRange();
		init_modelArtifactQuery();
		init_parseFailureAnalysisError();
		init_GgufHeader();
		init_SafetensorsHeader();
		init_ModelFormat();
		init_jsonValueByteLength();
		init_providerCleanupError();
		init_RegularFile();
		init_errorMessage();
		init_hostDescriptorPressure();
		OPERATION = "inspect_model_artifact";
		pickleBudgetConstraint = (cause) => {
			if (!isParseLimit(cause, "model")) return undefined;
			const { name, maximum } = cause.failure.limit;
			if (name !== "max_pickle_opcodes" && name !== "max_pickle_memo_entries") return undefined;
			return parseLimitConstraint(OPERATION, "capacity", cause, {
				legacyMaximumKey: name,
				retryable: false,
				limit: modelPickleBudgetLimit(name, maximum)
			});
		};
		ModelArtifactProvider = class {
			identity = MODEL_ARTIFACT_PROVIDER_IDENTITY;
			#resources = new ArtifactResourceScope();
			#busy = false;
			async close() {
				try {
					await this.#resources.close();
				} catch (cause) {
					const error = new ProviderCleanupError(this.identity.id, this.#resources.cleanupResources, {}, {
						cause,
						operation: OPERATION
					});
					bindArtifactFileCleanup(cause, error);
					throw error;
				}
			}
			async inspect(input, options) {
				if (this.#busy) return err(new AnalysisResourceConstraintError(OPERATION, "capacity", "One model inspection is already active", { concurrent_inspections: 1 }, {
					retryable: true,
					measuredExhaustion: true
				}));
				this.#busy = true;
				let partialProgress;
				try {
					return ok(await this.#resources.run(() => withArtifactRegularFile(input.path, this.#resources, options?.signal, (source) => this.#read(source, input, options?.signal, (progress) => {
						partialProgress = progress;
					}))));
				} catch (cause) {
					const providerId = this.identity.id;
					const { cause: primary, origin } = artifactFilePrimaryFacts(cause);
					const capacityError = modelCapacityConstraint(OPERATION, primary) ?? pickleBudgetConstraint(primary);
					const formatError = parseFailureAnalysisError(OPERATION, input.path, primary);
					const zipTargetError = origin === "owned-or-classified" ? artifactReaderTargetFailure(OPERATION, input.path, primary) : undefined;
					const selectedFile = isSelectedRegularFileError(primary) ? projectSelectedArtifactFileFailure(primary, OPERATION, input.path, "model artifact") : undefined;
					let error;
					if (origin === "owned-or-classified" && primary instanceof AnalysisError) error = primary;
					else if (capacityError !== undefined) error = capacityError;
					else if (formatError !== undefined) error = formatError;
					else if (zipTargetError !== undefined) error = zipTargetError;
					else if (origin === "owned-or-classified" && primary instanceof ArtifactReaderFailure && primary.reason === "cancelled") error = artifactFileCancellationError(OPERATION, primary);
					else if (origin === "owned-or-classified" && primary instanceof ArtifactReaderFailure && primary.reason === "integrity") error = readerIntegrityFailure(OPERATION, input.path, primary, { cause });
					else if (primary instanceof Error && "code" in primary && (primary.code === "EACCES" || primary.code === "EPERM")) error = new AnalysisAccessDeniedError(OPERATION, input.path, primary.code, { cause: primary });
					else if (origin === "owned-or-classified" && primary instanceof ArtifactReaderFailure && primary.reason === "limit") error = new AnalysisResourceConstraintError(OPERATION, "memory", primary.message, {}, { cause: primary });
					else if (selectedFile !== undefined) error = selectedFile;
					else error = hostDescriptorPressure(OPERATION, primary, { path: input.path }) ?? new ProviderAdapterError(providerId, OPERATION, {
						cause,
						diagnostics: {
							path: input.path,
							reason: errorMessage(primary)
						}
					});
					if (cause instanceof ArtifactReaderFailure && cause.cleanup !== undefined) {
						error = withArtifactCleanupFailure(cause, error, providerId, OPERATION);
					} else {
						bindArtifactFileCleanup(cause, error);
					}
					const completed = artifactFileCompletion(cause);
					if (completed !== undefined) {
						const report = modelArtifactSchema.safeParse(completed.value);
						if (report.success) error.retainPartialObservation(createModelArtifactEvidence(report.data, this.identity, input));
					}
					if (error.partialObservation === undefined && partialProgress !== undefined && (partialProgress.coverage.header === "complete" || partialProgress.declared_metadata_count !== null || partialProgress.declared_tensor_count !== null || partialProgress.metadata.length > 0 || partialProgress.tensor_declarations.length > 0 || partialProgress.tensors.length > 0)) {
						const parsed = modelArtifactPartialSchema.safeParse(partialProgress);
						if (parsed.success) error.retainPartialObservation(createModelArtifactEvidence(parsed.data, this.identity, input));
					}
					return err(error);
				} finally {
					this.#busy = false;
				}
			}
			async #read(source, input, signal, retainProgress) {
				const file = source.handle;
				const initial = await file.stat({ bigint: true });
				if (initial.size > BigInt(Number.MAX_SAFE_INTEGER)) throw modelCapacityFailure("exact-offset", "Model file exceeds exact host offset precision");
				const size = Number(initial.size);
				const peek = await readFileHandleRange(file, 0, Math.min(9, size));
				const container = classifyModelPrefix(peek, size);
				const { header_length, tensors_complete, unindexed_trailing_bytes, ...parsedWithHashes } = container === "pickle" || container === "zip" ? {
					...await this.#readPickle(source, container, input, size, signal, retainProgress),
					unindexed_trailing_bytes: 0
				} : {
					...await this.#readHeader(file, container, input, size, signal, retainProgress),
					tensors_complete: true
				};
				const { header_sha256, sha256, bytes_read, ...parsed } = parsedWithHashes;
				const hashes = {
					header_sha256,
					sha256,
					bytes_read
				};
				const after = await file.stat({ bigint: true });
				const named = await lstat(input.path, { bigint: true }).catch((cause) => {
					if (cause instanceof Error && "code" in cause && [
						"ENOENT",
						"ENOTDIR",
						"ELOOP"
					].includes(String(cause.code))) throw new ArtifactReaderFailure("integrity", "Selected model path changed during inspection", {
						cause,
						integrityCheck: "container-identity"
					});
					throw cause;
				});
				if ([after, named].some((stat) => !sameRegularFileState(initial, stat))) throw new ArtifactReaderFailure("integrity", "Model file changed during inspection", { integrityCheck: "container-identity" });
				const groups = new Map();
				let parameters = 0n;
				let bytes = 0n;
				for (const row of parsed.tensors) {
					const count = BigInt(row.parameter_count);
					parameters += count;
					bytes = bytes === null || row.byte_length === null ? null : bytes + BigInt(row.byte_length);
					const group = groups.get(row.type) ?? {
						type: row.type,
						tensors: 0,
						parameter_count: 0n,
						bytes: 0n
					};
					group.tensors++;
					group.parameter_count += count;
					group.bytes = group.bytes === null || row.byte_length === null ? null : group.bytes + BigInt(row.byte_length);
					groups.set(row.type, group);
				}
				const maxSafe = BigInt(Number.MAX_SAFE_INTEGER);
				if (bytes !== null && bytes > maxSafe) throw modelCapacityFailure("exact-offset", "Model tensor totals exceed exact host offset precision");
				for (const group of groups.values()) if (group.bytes !== null && group.bytes > maxSafe) throw modelCapacityFailure("exact-offset", "Model tensor totals exceed exact host offset precision");
				const report = {
					artifact: {
						path: input.path,
						file_size: Number(initial.size),
						header_length,
						...hashes,
						read_scope: input.hash === "full" ? "full-file" : "header"
					},
					...parsed,
					totals: {
						confidence: "derived",
						parameter_count: parameters.toString(),
						tensor_bytes: bytes === null ? null : Number(bytes),
						by_type: [...groups.values()].map((group) => ({
							...group,
							bytes: group.bytes === null ? null : Number(group.bytes),
							parameter_count: group.parameter_count.toString()
						}))
					},
					coverage: {
						header: "complete",
						tensor_data: "not-interpreted",
						array_values: parsed.metadata.every((row) => row.preview_complete) ? "complete" : "partial",
						storage_sizes: tensors_complete && parsed.tensors.every((row) => row.storage_validation === "consistent") ? "complete" : "partial",
						tensor_ranges: tensors_complete && unindexed_trailing_bytes === 0 && parsed.tensors.every((row) => row.byte_length !== null) ? "complete" : "partial"
					},
					limitations: [
						"Facts are file declarations; model behavior, weight values and compatibility with an inference runtime were not verified.",
						parsed.format === "pytorch-zip" ? "Header SHA-256 commits only to the uncompressed data.pkl record; file size is a separate observation. Different weights may share these declarations." : "Header SHA-256 commits only to the recorded prefix; file size is a separate observation. Different weights may share these declarations.",
						...input.hash === "header" ? ["Full-file SHA-256 is unknown because tensor data was not read."] : ["Full-file SHA-256 required streaming the entire file, including tensor data, without interpreting it."],
						...parsed.metadata.some((row) => !row.preview_complete) ? ["Metadata arrays retain at most eight elements per array; remaining values are omitted, with exact declared counts and source byte ranges."] : [],
						...parsed.limitations
					]
				};
				if (jsonValueByteLength(report, 33554432) > 33554432) throw modelCapacityFailure("report-bytes", "Model report exceeds 32 MiB");
				return modelArtifactSchema.parse(report);
			}
			async #readPickle(source, container, input, size, signal, retainProgress) {
				const retain = (facts) => {
					retainProgress({
						kind: "model-artifact-partial",
						artifact: {
							path: input.path,
							observed_file_size: size,
							header_sha256: null,
							sha256: null,
							file_identity: "unverified"
						},
						format: facts.format,
						version: facts.version,
						byte_order: facts.byte_order,
						alignment: facts.alignment,
						declared_metadata_count: null,
						declared_tensor_count: null,
						metadata: [],
						tensor_declarations: [],
						tensors: facts.tensors,
						coverage: {
							header: "complete",
							metadata: "complete",
							tensors: facts.tensors_complete ? "complete" : "partial"
						},
						pickle: facts.pickle,
						...facts.pytorch === undefined ? {} : { pytorch: facts.pytorch },
						limitations: [
							"Full-file hashing did not complete; the full-file SHA-256 and final file identity are unknown.",
							"No model behavior or tensor payload values were interpreted.",
							...facts.limitations
						]
					});
				};
				const budgets = {
					max_pickle_opcodes: input.max_pickle_opcodes ?? MODEL_PICKLE_BUDGETS.max_pickle_opcodes.default_value,
					max_pickle_memo_entries: input.max_pickle_memo_entries ?? MODEL_PICKLE_BUDGETS.max_pickle_memo_entries.default_value
				};
				const full = input.hash === "full";
				return container === "pickle" ? readPickleFile(source.handle, size, full, budgets, signal, retain) : readPytorchZip(input.path, source, size, full, budgets, signal, retain);
			}
			async #readHeader(file, container, input, size, signal, retainProgress) {
				const reader = new ModelHeaderReader(file, size, signal);
				const first = await reader.take(4);
				const format = container;
				const partial = {
					kind: "model-artifact-partial",
					artifact: {
						path: input.path,
						observed_file_size: size,
						header_sha256: null,
						sha256: null,
						file_identity: "unverified"
					},
					format,
					version: null,
					byte_order: null,
					alignment: null,
					declared_metadata_count: null,
					declared_tensor_count: null,
					metadata: [],
					tensor_declarations: [],
					tensors: [],
					coverage: {
						header: "partial",
						metadata: "not-started",
						tensors: "not-started"
					},
					limitations: [
						"This partial observation contains only rows fully parsed before the interrupted read.",
						"Header and full-file digests and final file identity are unknown because finalization did not complete.",
						"No model behavior or tensor payload values were interpreted."
					]
				};
				retainProgress(partial);
				const parsed = format === "gguf" ? await new GgufHeader(reader).read({
					metadata: partial.metadata,
					tensorDeclarations: partial.tensor_declarations,
					onHeader: (info) => {
						partial.version = info.version;
						partial.byte_order = info.byte_order;
						partial.declared_metadata_count = info.declared_metadata_count;
						partial.declared_tensor_count = info.declared_tensor_count;
						partial.coverage.metadata = "partial";
					},
					onAlignment: (alignment) => {
						partial.alignment = alignment;
					},
					onTensorDirectoryStart: () => {
						partial.coverage.metadata = "complete";
						partial.coverage.tensors = "partial";
					},
					onLimitation: (message) => partial.limitations.push(message)
				}) : {
					...await readSafetensorsHeader(reader, first),
					unindexed_trailing_bytes: 0
				};
				partial.version = parsed.version;
				partial.byte_order = parsed.byte_order;
				partial.alignment = parsed.alignment;
				partial.metadata = parsed.metadata;
				partial.declared_metadata_count = parsed.metadata.length;
				partial.declared_tensor_count = parsed.tensors.length;
				partial.tensor_declarations = [];
				partial.tensors = parsed.tensors;
				partial.limitations = [...new Set([...partial.limitations, ...parsed.limitations])];
				partial.coverage = {
					header: "complete",
					metadata: "complete",
					tensors: "complete"
				};
				const header_length = reader.position;
				return {
					...parsed,
					format,
					header_length,
					...await reader.finish(input.hash === "full")
				};
			}
		};
	})))();
}

// dist/composition/model.js
var createModelArtifactService;
function init_model() {
	return (init_model = __esmMin((() => {
		init_ModelArtifactService();
		init_ModelArtifactProvider();
		createModelArtifactService = () => new ModelArtifactService(new ModelArtifactProvider());
	})))();
}

// dist/cli/modelCommands.js
var modelCommands_exports = /* @__PURE__ */ __exportAll({ registerModelCommands: () => registerModelCommands });
var registerModelCommands;
function init_modelCommands() {
	return (init_modelCommands = __esmMin((() => {
		init_model();
		init_modelToolContracts();
		init_contractCliDescription();
		init_contractCommand();
		init_contractCommandRunners();
		registerModelCommands = (cli, logger) => {
			registerContractCommand(cli, logger, INSPECT_MODEL_ARTIFACT_CONTRACT, {
				description: "Inspect GGUF, safetensors, PyTorch checkpoint or pickle declarations without loading weights or unpickling",
				...pathWithEvidence,
				viewDelivery: {
					invalidJson: "view must be a JSON model page selection",
					kind: "model-artifact"
				},
				fields: {
					path: { description: "Local model file, detected by content" },
					hash: { description: "header reads declarations only; full additionally streams all bytes for SHA-256" },
					view: { description: "JSON model page selection; requires --detail summary and --evidence_output" }
				}
			}, deliverCompleteWithService(createModelArtifactService, "model-artifact"));
		};
	})))();
}

export { init_modelCommands, modelCommands_exports };