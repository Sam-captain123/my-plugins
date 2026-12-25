import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { ParseFailureError, decodeLimit, decodeUtf8PreservingBomOrNull, init_parseFailure, init_strictUtf8 } from "./cliOutput-BEhRRYpR.js";
import { BinaryFormatFailure, BinaryMappingFailure, BinaryReader, DEFAULT_NATIVE_STRUCTURE_BYTES, createFileMappingIndex, hasElfMagic, imageFileMappings, init_binaryContainer } from "./peSectionHeader-DEa34S86.js";
import { init_parseFailureAnalysisError, parseLimitConstraint } from "./zstandardFrameAllowance-mH_4UiF7.js";
import { ArtifactResourceScope, closeArtifactScope, init_ArtifactResourceScope, init_StableArtifactFailure, init_resources } from "./resources-CK9M-Lve.js";
import { CoverageAccumulator, init_coverageAccumulator } from "./coverageAccumulator-DgxE2Gj-.js";
import { boundedList, init_boundedList } from "./boundedList-DSoe_Ykn.js";
import { artifactFileSizeConstraintFor, init_classifyProviderFailure, init_offlineArtifactFailure, projectOfflineArtifactFailure } from "./classifyProviderFailure-NQTOGf6q.js";
import { UNIFFI_LIBRARY_PROVIDER, init_investigationProviders } from "./investigationProviders-DAFzRdfl.js";
import { init_nativeStructureBudget, nativeStructureConstraint } from "./nativeStructureBudget-KP1zkyME.js";
import { UNIFFI_LIBRARY_FORMAT, init_uniffiLibrary as init_uniffiLibrary$1, inspectUniffiLibraryInputSchema, uniffiLibraryBudgetLimit, uniffiLibrarySchema } from "./peResourcesSummarySchema-erHcASwn.js";
import { ArtifactProviderService, init_ArtifactProviderService } from "./ArtifactProviderService-I_2jdcvV.js";
import { executeArtifactInspection, init_ArtifactInspectionExecution, reportAtPath } from "./ArtifactInspectionExecution-vF9jiE7r.js";
import { init_elfImage, readElfImage } from "./elfImage-CrjAbJ7-.js";
import { init_nativeExportParser, parseNativeExports } from "./nativeExportParser-IJZQN43a.js";
import { init_observedFileEvidence, observedFileEvidenceFor } from "./observedFileEvidence-BEFRzJs_.js";
import { init_readBinaryContainer, readBinaryContainer } from "./readBinaryContainer-Dk5PwBwS.js";
import { init_inspectBufferedArtifact, inspectBufferedArtifact } from "./inspectBufferedArtifact-D7FYung_.js";

// dist/application/binaryDiagnostics/UniffiLibraryService.js
var OPERATION$1, UniffiLibraryService;
function init_UniffiLibraryService() {
	return (init_UniffiLibraryService = __esmMin((() => {
		init_ArtifactProviderService();
		init_uniffiLibrary$1();
		init_observedFileEvidence();
		init_ArtifactInspectionExecution();
		OPERATION$1 = "inspect_uniffi_library";
		UniffiLibraryService = class extends ArtifactProviderService {
			inspect(rawInput, options) {
				return executeArtifactInspection({
					operation: OPERATION$1,
					inputSchema: inspectUniffiLibraryInputSchema,
					outputSchema: uniffiLibrarySchema,
					provider: this.provider,
					invalidOutputMessage: "UniFFI library provider returned malformed output or changed artifact identity.",
					validateReport: reportAtPath((report, parameters) => report.artifact.bytes <= parameters.max_file_bytes && report.coverage.exports <= parameters.max_entries && report.coverage.uniffi_exports <= report.coverage.exports),
					buildEvidence: observedFileEvidenceFor(OPERATION$1)
				}, rawInput, options);
			}
		};
	})))();
}

// dist/domain/native/uniffiLibraryDecoder.js
var METADATA_FIELDS, METADATA_WINDOW_BYTES, BODY_WINDOW_BYTES, X86, ARM64, ENDBR, constantReturn, metadataBuffer, HASH_MODULUS, HASH_BASES, hashKey, PrefixIndex, CALLABLE, CHECKSUM, decodeUniffiLibrary, EXPORT_ISSUES_LISTED, exportOmissions, readUniffiLibrary;
function init_uniffiLibraryDecoder() {
	return (init_uniffiLibraryDecoder = __esmMin((() => {
		init_binaryContainer();
		init_elfImage();
		init_nativeExportParser();
		init_readBinaryContainer();
		init_coverageAccumulator();
		init_boundedList();
		init_parseFailure();
		init_strictUtf8();
		init_uniffiLibrary$1();
		METADATA_FIELDS = {
			6: {
				kind: "namespace",
				fields: ["crate_name", "name"]
			},
			8: {
				kind: "udl_file",
				fields: [
					"module_path",
					"namespace",
					"file_stub"
				]
			}
		};
		METADATA_WINDOW_BYTES = 1024;
		BODY_WINDOW_BYTES = 16;
		X86 = new Set([
			"amd64",
			"x86_64",
			"x86",
			"386",
			"i386",
			"i686"
		]);
		ARM64 = new Set(["arm64", "aarch64"]);
		ENDBR = [250, 251];
		constantReturn = (bytes, architecture) => {
			if (bytes === null) return null;
			const reader = new BinaryReader(bytes, true, UNIFFI_LIBRARY_FORMAT);
			if (X86.has(architecture)) {
				let at = 0;
				if (bytes.length >= 4 && reader.u8(0) === 243 && reader.u8(1) === 15 && reader.u8(2) === 30 && ENDBR.includes(reader.u8(3))) at = 4;
				if (bytes.length >= at + 6 && reader.u8(at) === 184 && reader.u8(at + 5) === 195) return reader.u32(at + 1);
				if (bytes.length >= at + 5 && reader.u8(at) === 102 && reader.u8(at + 1) === 184 && reader.u8(at + 4) === 195) return reader.u16(at + 2);
				return null;
			}
			if (ARM64.has(architecture) && bytes.length >= 8) {
				const move = reader.u32(0);
				if ((move & 0xffe0001f) >>> 0 === 0x52800000 && reader.u32(4) === 0xd65f03c0) return move >>> 5 & 65535;
			}
			return null;
		};
		metadataBuffer = (bytes) => {
			if (bytes === null || bytes.length === 0) return {
				kind_code: null,
				kind: null,
				fields: {},
				failed: true
			};
			const reader = new BinaryReader(bytes, true, UNIFFI_LIBRARY_FORMAT);
			const code = reader.u8(0);
			const known = METADATA_FIELDS[code];
			if (known === undefined) return {
				kind_code: code,
				kind: null,
				fields: {},
				failed: false
			};
			const fields = {};
			let at = 1;
			for (const field of known.fields) {
				if (at >= bytes.length) return {
					kind_code: code,
					kind: null,
					fields: {},
					failed: true
				};
				const length = reader.u8(at);
				const text = at + 1 + length <= bytes.length ? decodeUtf8PreservingBomOrNull(reader.range(at + 1, length, field)) : null;
				if (text === null) return {
					kind_code: code,
					kind: null,
					fields: {},
					failed: true
				};
				fields[field] = text;
				at += 1 + length;
			}
			return {
				kind_code: code,
				kind: known.kind,
				fields,
				failed: false
			};
		};
		HASH_MODULUS = 0x3b9aca07;
		HASH_BASES = [131, 257];
		hashKey = (first, second) => first * 2097152 + second % 2097152;
		PrefixIndex = class {
			#words = new Map();
			constructor(words = []) {
				for (const word of words) this.add(word);
			}
			add(word) {
				let first = 0;
				let second = 0;
				for (let at = 0; at < word.length; at += 1) {
					const code = word.charCodeAt(at);
					first = (first * HASH_BASES[0] + code) % HASH_MODULUS;
					second = (second * HASH_BASES[1] + code) % HASH_MODULUS;
				}
				const key = hashKey(first, second);
				const bucket = this.#words.get(key);
				if (bucket === undefined) this.#words.set(key, [word]);
				else if (!bucket.includes(word)) bucket.push(word);
			}
			/**
			* Up to `limit` stored words that `text` spells from `start` and follows
			* with an underscore, or ends after when `atEnd` allows; longest first.
			*/
			wordsAt(text, start, atEnd = false, limit = 2, endsWell = () => true) {
				const hits = [];
				let first = 0;
				let second = 0;
				for (let at = start;; at += 1) {
					const end = at === text.length;
					if (at > start && (end ? atEnd : text[at] === "_") && endsWell(at)) {
						const key = hashKey(first, second);
						if (this.#words.has(key)) hits.push({
							end: at,
							key
						});
					}
					if (end) break;
					const code = text.charCodeAt(at);
					first = (first * HASH_BASES[0] + code) % HASH_MODULUS;
					second = (second * HASH_BASES[1] + code) % HASH_MODULUS;
				}
				const found = [];
				for (let index = hits.length - 1; index >= 0; index -= 1) {
					const { end, key } = hits[index];
					const word = this.#words.get(key).find((candidate) => candidate.length === end - start && text.startsWith(candidate, start));
					if (word === undefined) continue;
					found.push(word);
					if (found.length >= limit) break;
				}
				return found;
			}
		};
		CALLABLE = /^(func|method|constructor|free|clone|init_callback_vtable|init_callback)_(.+)$/u;
		CHECKSUM = /^(func|method|constructor)_(.+)$/u;
		decodeUniffiLibrary = (exports, read, architecture, maxTextBytes, exportOmissions = []) => {
			let textBytes = 0;
			const charge = (...values) => {
				for (const value of values) textBytes += Buffer.byteLength(value, "utf8");
				if (textBytes > maxTextBytes) throw decodeLimit(UNIFFI_LIBRARY_FORMAT, `The report needs more than max_text_bytes=${String(maxTextBytes)} bytes of text`, {
					name: "max_text_bytes",
					maximum: maxTextBytes
				});
			};
			const bytesAt = (address, length) => address === null ? null : read(address, length);
			const names = new Set();
			const namespaceIndex = new PrefixIndex();
			const addNamespace = (name) => {
				names.add(name);
				namespaceIndex.add(name);
			};
			for (const { name } of exports) {
				const contract = /^ffi_(.+)_uniffi_contract_version$/u.exec(name);
				if (contract?.[1] !== undefined) addNamespace(contract[1]);
			}
			/**
			* The known namespace `name` starts with after `prefix`: the longest one
			* whose remainder has a scaffolding shape, so a namespace ending in `_fn`
			* cannot take another namespace's `fn_` symbols.
			*/
			const namespaceAfter = (name, prefix) => {
				if (!name.startsWith(prefix)) return undefined;
				const shaped = prefix === "uniffi_" ? namespaceIndex.wordsAt(name, prefix.length, false, 1, (end) => name.startsWith("_fn_", end) || name.startsWith("_checksum_", end)) : [];
				return shaped[0] ?? namespaceIndex.wordsAt(name, prefix.length, false, 1)[0];
			};
			for (const { name } of exports) {
				const scaffolding = /^uniffi_(.+?)_(?:fn|checksum)_/u.exec(name);
				if (scaffolding?.[1] !== undefined && namespaceAfter(name, "uniffi_") === undefined) addNamespace(scaffolding[1]);
			}
			const ordered = [...names];
			/** Upper-cased namespaces, as UNIFFI_META symbol names spell them. */
			const upperNames = new Map(ordered.map((name) => [name.toUpperCase(), name]));
			const upperNamespaces = new PrefixIndex(upperNames.keys());
			const drafts = new Map(ordered.map((name) => [name, {
				contract: null,
				metadata: [],
				callables: [],
				checksums: new Map(),
				runtime: 0,
				unclassified: []
			}]));
			/**
			* A metadata symbol names its namespace right after `UNIFFI_META_`, or
			* after the NAMESPACE or UDL kind that leads it.
			*/
			const metadataOwner = (symbol) => {
				const starts = [
					"UNIFFI_META_",
					"UNIFFI_META_NAMESPACE_",
					"UNIFFI_META_UDL_"
				].filter((prefix) => symbol.startsWith(prefix)).map(({ length }) => length);
				const owner = starts.flatMap((start) => upperNamespaces.wordsAt(symbol, start, true)).sort((left, right) => right.length - left.length)[0];
				return owner === undefined ? undefined : upperNames.get(owner);
			};
			let uniffiExports = 0;
			let unreadableMetadata = 0;
			let unsupportedMetadata = 0;
			let unassignedMetadata = 0;
			let unreadableConstants = 0;
			let ambiguousOwners = 0;
			for (const { name, address } of exports) {
				if (name.startsWith("UNIFFI_META_")) {
					uniffiExports += 1;
					const { failed, ...decoded } = metadataBuffer(bytesAt(address, METADATA_WINDOW_BYTES));
					if (failed) unreadableMetadata += 1;
					else if (decoded.kind === null) unsupportedMetadata += 1;
					const owner = decoded.fields.namespace ?? decoded.fields.name ?? metadataOwner(name);
					const draft = owner === undefined ? undefined : drafts.get(owner);
					if (draft === undefined) {
						unassignedMetadata += 1;
						continue;
					}
					charge(name, ...Object.values(decoded.fields));
					draft.metadata.push({
						symbol: name,
						...decoded
					});
					continue;
				}
				const namespace = namespaceAfter(name, "uniffi_") ?? namespaceAfter(name, "ffi_");
				if (namespace === undefined) continue;
				const draft = drafts.get(namespace);
				uniffiExports += 1;
				if (name === `ffi_${namespace}_uniffi_contract_version`) {
					draft.contract = constantReturn(bytesAt(address, BODY_WINDOW_BYTES), architecture);
					if (draft.contract === null) unreadableConstants += 1;
					continue;
				}
				if (name.startsWith(`ffi_${namespace}_`)) {
					draft.runtime += 1;
					continue;
				}
				const tail = name.slice(`uniffi_${namespace}_`.length);
				const checksum = tail.startsWith("checksum_") ? CHECKSUM.exec(tail.slice("checksum_".length)) : null;
				if (checksum?.[1] !== undefined && checksum[2] !== undefined) {
					const value = constantReturn(bytesAt(address, BODY_WINDOW_BYTES), architecture);
					if (value === null) unreadableConstants += 1;
					draft.checksums.set(`${checksum[1]}_${checksum[2]}`, value);
					continue;
				}
				const callable = tail.startsWith("fn_") ? CALLABLE.exec(tail.slice("fn_".length)) : null;
				if (callable?.[1] !== undefined && callable[2] !== undefined) {
					draft.callables.push({
						kind: callable[1],
						rest: callable[2],
						symbol: name,
						address
					});
					continue;
				}
				charge(name);
				draft.unclassified.push(name);
			}
			const namespaces = [];
			for (const [name, draft] of drafts) {
				const objectNames = [...new Set(draft.callables.filter(({ kind }) => kind === "free" || kind === "clone").map(({ rest }) => rest))].sort((left, right) => right.length - left.length);
				const objects = new Map(objectNames.map((object) => [object, {
					name: object,
					constructors: [],
					methods: [],
					free: false,
					clone: false
				}]));
				const objectIndex = new PrefixIndex(objectNames);
				const functions = [];
				const callbacks = [];
				for (const { kind, rest, symbol } of draft.callables) {
					charge(symbol, rest);
					if (kind === "free" || kind === "clone") {
						const object = objects.get(rest);
						object[kind] = true;
						continue;
					}
					if (kind === "init_callback_vtable" || kind === "init_callback") {
						callbacks.push({
							name: rest,
							symbol
						});
						continue;
					}
					const item = {
						name: rest,
						symbol,
						checksum: draft.checksums.get(`${kind}_${rest}`) ?? null
					};
					if (kind === "func") {
						functions.push(item);
						continue;
					}
					const owners = objectIndex.wordsAt(rest, 0);
					if (owners.length > 1) ambiguousOwners += 1;
					const owner = owners[0];
					if (owner === undefined) {
						draft.unclassified.push(symbol);
						continue;
					}
					const member = {
						...item,
						name: rest.slice(owner.length + 1)
					};
					objects.get(owner)[kind === "method" ? "methods" : "constructors"].push(member);
				}
				charge(name);
				namespaces.push({
					name,
					contract_version: draft.contract,
					metadata: draft.metadata,
					objects: [...objects.values()].sort((left, right) => left.name < right.name ? -1 : left.name > right.name ? 1 : 0),
					functions,
					callback_interfaces: callbacks,
					runtime_symbols: draft.runtime,
					unclassified_symbols: draft.unclassified
				});
			}
			namespaces.sort((left, right) => left.name < right.name ? -1 : left.name > right.name ? 1 : 0);
			const limitations = [];
			const coverage = new CoverageAccumulator().recordComplete();
			if (namespaces.length === 0) limitations.push("No UniFFI scaffolding exports were found; the library may not use UniFFI or may hide its symbols.");
			if (unreadableConstants > 0) {
				limitations.push(`${String(unreadableConstants)} contract version or checksum function(s) do not compile to a single constant return this reader decodes; their values are null.`);
				coverage.recordOmission("undecoded constants");
			}
			if (unassignedMetadata > 0) {
				limitations.push(`${String(unassignedMetadata)} UNIFFI_META symbol(s) name no namespace found in the exports and are not listed.`);
				coverage.recordOmission("unassigned metadata");
			}
			const unclassified = namespaces.reduce((total, { unclassified_symbols }) => total + unclassified_symbols.length, 0);
			if (unclassified > 0) {
				limitations.push(`${String(unclassified)} namespace symbol(s) follow no known UniFFI scaffolding shape and are listed unclassified.`);
				coverage.recordOmission("unclassified symbols");
			}
			if (unsupportedMetadata > 0) limitations.push("Metadata buffers other than NAMESPACE and UDL_FILE are listed by kind code; their fields are not decoded.");
			if (unreadableMetadata > 0) {
				limitations.push(`${String(unreadableMetadata)} UNIFFI_META buffer(s) could not be read or decoded where their symbols point.`);
				coverage.recordOmission("unreadable metadata");
			}
			for (const reason of exportOmissions) {
				limitations.push(`The export table was read in part: ${reason}`);
				coverage.recordOmission("partial export table");
			}
			if (ambiguousOwners > 0) {
				limitations.push(`${String(ambiguousOwners)} method(s) or constructor(s) start with more than one object name; each is listed under the longest, which the symbol names alone cannot confirm.`);
				coverage.recordOmission("ambiguous owners");
			}
			return {
				namespaces,
				coverage: {
					status: coverage.finalizeKnown(),
					exports: exports.length,
					uniffi_exports: uniffiExports
				},
				limitations
			};
		};
		EXPORT_ISSUES_LISTED = 8;
		exportOmissions = (table) => {
			if (table.coverage.status === "complete") return [];
			const listed = boundedList(table.issues, EXPORT_ISSUES_LISTED);
			const reasons = [...listed.items.map(({ code, message }) => `${code}: ${message}`), ...listed.omitted > 0 ? [`${String(listed.omitted)} more export issue(s) are not listed.`] : []];
			return reasons.length > 0 ? reasons : table.limitations.length > 0 ? [...table.limitations] : [`export coverage is ${table.coverage.status}`];
		};
		readUniffiLibrary = (bytes, artifact, limits) => {
			const structureBytes = limits.max_structure_bytes ?? 16777216;
			const container = hasElfMagic(bytes) ? readElfImage(bytes, "inspect_uniffi_library", { structureBytes }) : readBinaryContainer(bytes, "inspect_uniffi_library");
			if (container.format !== "pe" && container.format !== "elf") throw new BinaryFormatFailure("unsupported", "Only PE and ELF libraries are supported");
			const table = parseNativeExports(bytes, artifact, {
				rows: limits.max_entries,
				structureBytes,
				textBytes: limits.max_text_bytes
			});
			const mappings = createFileMappingIndex(imageFileMappings(container), container.zero_fills);
			const read = (address, length) => {
				let mapped;
				try {
					mapped = mappings.prefix(address, length);
				} catch (cause) {
					if (cause instanceof BinaryMappingFailure) return null;
					throw cause;
				}
				return mapped === null || mapped.size === 0 ? null : bytes.subarray(mapped.offset, mapped.offset + mapped.size);
			};
			const exports = [];
			for (const row of table.exports) {
				if (row.name === null) continue;
				const address = "value" in row ? row.value : row.address;
				exports.push({
					name: row.name,
					address: address === null ? null : BigInt(address)
				});
			}
			return {
				artifact,
				format: container.format,
				architecture: container.architecture,
				...decodeUniffiLibrary(exports, read, container.architecture, limits.max_text_bytes, exportOmissions(table))
			};
		};
	})))();
}

// dist/native/uniffi/UniffiLibraryProvider.js
var OPERATION, BUDGET_OF_LIMIT, recovery, failureFor, UniffiLibraryProvider;
function init_UniffiLibraryProvider() {
	return (init_UniffiLibraryProvider = __esmMin((() => {
		init_inspectBufferedArtifact();
		init_resources();
		init_investigationProviders();
		init_nativeStructureBudget();
		init_uniffiLibrary$1();
		init_uniffiLibraryDecoder();
		init_parseFailureAnalysisError();
		init_parseFailure();
		init_classifyProviderFailure();
		init_offlineArtifactFailure();
		OPERATION = "inspect_uniffi_library";
		BUDGET_OF_LIMIT = {
			rows: "max_entries",
			retained_text: "max_text_bytes",
			max_text_bytes: "max_text_bytes"
		};
		recovery = (input, parameter, required) => ({
			retryable: false,
			limit: {
				...uniffiLibraryBudgetLimit(parameter, input[parameter]),
				...typeof required === "number" ? { required_value: required } : {}
			}
		});
		failureFor = (cause, input, snapshot) => {
			return projectOfflineArtifactFailure(cause, {
				operation: OPERATION,
				providerId: UNIFFI_LIBRARY_PROVIDER.id,
				path: input.path,
				description: "UniFFI library",
				recognise: (failure) => {
					const structure = nativeStructureConstraint(OPERATION, failure, input.path);
					if (structure !== undefined) return structure;
					if (!(failure instanceof ParseFailureError) || failure.failure.kind !== "limit") return undefined;
					const { name, required } = failure.failure.limit;
					const parameter = BUDGET_OF_LIMIT[name];
					if (parameter === undefined) return undefined;
					return parseLimitConstraint(OPERATION, "capacity", failure, recovery(input, parameter, required));
				},
				fileSize: artifactFileSizeConstraintFor(OPERATION, UNIFFI_LIBRARY_FORMAT, () => uniffiLibraryBudgetLimit("max_file_bytes", input.max_file_bytes))
			}, snapshot);
		};
		UniffiLibraryProvider = class {
			identity = UNIFFI_LIBRARY_PROVIDER;
			#resources = new ArtifactResourceScope();
			close() {
				return closeArtifactScope(this.#resources, UNIFFI_LIBRARY_PROVIDER, OPERATION);
			}
			inspect(input, options) {
				return inspectBufferedArtifact(this.#resources, input, options, (selected) => selected.max_file_bytes, readUniffiLibrary, failureFor);
			}
		};
	})))();
}

// dist/composition/binaryDiagnostics/uniffiLibrary.js
var createUniffiLibraryService;
function init_uniffiLibrary() {
	return (init_uniffiLibrary = __esmMin((() => {
		init_UniffiLibraryService();
		init_UniffiLibraryProvider();
		createUniffiLibraryService = () => new UniffiLibraryService(new UniffiLibraryProvider());
	})))();
}

init_uniffiLibrary();
export { createUniffiLibraryService };