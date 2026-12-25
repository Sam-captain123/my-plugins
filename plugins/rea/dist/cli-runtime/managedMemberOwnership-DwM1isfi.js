import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { Budget, decodeLimit, decodeStrictUtf8, init_budget, init_internalInvariant, init_jsonStringByteLength, init_parseFailure, init_sha256Hex, init_strictUtf8, invariantViolation, jsonStringByteLength, malformedInput, sha256Hex, unsupportedInput } from "./cliOutput-BEhRRYpR.js";
import { BinaryReader, init_binaryContainer, init_isSafeByteRange, isSafeByteRange } from "./peSectionHeader-DEa34S86.js";
import { err, init_result, ok } from "./cliBuiltinArguments-0yBMiUKC.js";
import { formatBinaryGuid, init_binaryGuid } from "./binaryGuid-CfiCX8JP.js";
import { ManagedHeapAmbiguityFailure, ManagedReaderFailure, appendManagedParseIssues, init_managedReaderFailure, init_managedUnresolvedDefinitions, managedFailure, managedIssueTargetFailure, readDefinitionField, readManagedValue } from "./managedUnresolvedDefinitions-CjviHthf.js";
import { DEFAULT_MANAGED_REPRESENTATION_BYTES, init_managedInspectionLimits, managedRepresentationLimit } from "./managedInspectionLimits-0ySRCwv_.js";
import { createHash } from "node:crypto";
import { isUtf8 } from "node:buffer";

// dist/domain/managed/managedByteRange.js
var rangeFits;
function init_managedByteRange() {
	return (init_managedByteRange = __esmMin((() => {
		init_isSafeByteRange();
		rangeFits = (bytes, offset, length) => isSafeByteRange(offset, length) && offset <= bytes.length - length;
	})))();
}

// dist/domain/managed/managedDecodeBudget.js
var ManagedRepresentationFailure, throwManagedReaderParseFailure, ManagedDecodeBudget, budgets, attachManagedDecodeBudget, managedDecodeBudget, jsonBytes, admitManagedProjection;
function init_managedDecodeBudget() {
	return (init_managedDecodeBudget = __esmMin((() => {
		init_budget();
		init_internalInvariant();
		init_parseFailure();
		init_jsonStringByteLength();
		init_managedReaderFailure();
		init_managedInspectionLimits();
		ManagedRepresentationFailure = class extends ManagedReaderFailure {
			constructor(offset, maximumBytes) {
				super({
					code: "resource-limit",
					scope: "metadata.representation",
					detail: `Managed metadata exceeds max_metadata_representation_bytes=${String(maximumBytes)} bytes. Increase max_metadata_representation_bytes on the next inspection (the issue's limit records the control), or select fewer type_names for member inspection. No REA restart is required; snapshot, transport and host memory limits are independent.`,
					offset,
					limit: managedRepresentationLimit(maximumBytes)
				});
			}
		};
		throwManagedReaderParseFailure = (format, cause, input) => {
			if (cause instanceof ManagedRepresentationFailure) throw decodeLimit(format, cause.message, {
				name: "max_metadata_representation_bytes",
				maximum: input.max_metadata_representation_bytes ?? 67108864
			}, { cause });
			if (!(cause instanceof ManagedReaderFailure)) throw cause;
			const failure = managedIssueTargetFailure(cause.issue);
			const site = {
				cause,
				field: cause.issue.scope,
				...cause.issue.offset === null ? {} : { offset: cause.issue.offset }
			};
			if (failure?.kind === "unsupported") throw unsupportedInput(format, cause.message, {
				...site,
				undecodedContent: true
			});
			throw malformedInput(format, cause.message, site);
		};
		ManagedDecodeBudget = class {
			maximumBytes;
			#bytes;
			/** Part of the charge that `releaseTransient` refunds. */
			#transient = 0;
			#rows = new Map();
			#strings = new Map();
			#digests = new WeakMap();
			#prepaid = new WeakSet();
			constructor(maximumBytes = DEFAULT_MANAGED_REPRESENTATION_BYTES) {
				this.maximumBytes = maximumBytes;
				if (!Number.isSafeInteger(maximumBytes) || maximumBytes < 1) throw invariantViolation("max_metadata_representation_bytes must be a positive safe integer");
				this.#bytes = new Budget(maximumBytes);
			}
			reserve(bytes, offset) {
				this.#bytes.charge(bytes, () => new ManagedRepresentationFailure(offset, this.maximumBytes));
			}
			/** Retain one bookkeeping reservation per physical row, independently of lookup replay. */
			reserveRow(table, row, offset) {
				let rows = this.#rows.get(table);
				if (rows?.has(row) === true) return;
				this.reserve(256, offset);
				if (rows === undefined) {
					rows = new Set();
					this.#rows.set(table, rows);
				}
				rows.add(row);
			}
			/** Bound a decoding allocation that stays live until `releaseTransient`; only retained output is reserved. */
			admitTransient(bytes, offset) {
				this.reserve(bytes, offset);
				this.#transient += bytes;
			}
			/** End the current item's decoding; its bookkeeping is unreachable and only reserved output remains. */
			releaseTransient() {
				this.#bytes.refund(this.#transient);
				this.#transient = 0;
			}
			/**
			* Run a nested transient decode in its own refund scope so releasing it does
			* not refund transient allocations still live in the caller.
			*/
			withTransientScope(run) {
				const outer = this.#transient;
				this.#transient = 0;
				try {
					return run();
				} finally {
					this.releaseTransient();
					this.#transient = outer;
				}
			}
			/** UTF-8 cannot decode to more UTF-16 units than bytes; JSON uses at most six bytes per unit. */
			reserveString(encodedBytes, offset) {
				this.reserve(encodedBytes * 6 + 2, offset);
			}
			/** Snapshot buffers are immutable within a layout; cache exact backing-buffer ranges. */
			digest(bytes, algorithm) {
				let ranges = this.#digests.get(bytes.buffer);
				if (ranges === undefined) {
					ranges = new Map();
					this.#digests.set(bytes.buffer, ranges);
				}
				const key = `${algorithm}:${String(bytes.byteOffset)}:${String(bytes.byteLength)}`;
				const cached = ranges.get(key);
				if (cached !== undefined) return cached;
				this.reserve(256, null);
				const digest = createHash(algorithm).update(bytes).digest("hex");
				ranges.set(key, digest);
				return digest;
			}
			/** Record an admitted projection; its next serialized occurrence is already charged. */
			prepay(value) {
				this.#prepaid.add(value);
			}
			/** Spend an admitted projection's charge once; repeated occurrences pay again. */
			consumePrepaid(value) {
				return this.#prepaid.delete(value);
			}
			cachedString(index) {
				return this.#strings.get(index);
			}
			cacheString(index, value) {
				this.#strings.set(index, value);
			}
		};
		budgets = new WeakMap();
		attachManagedDecodeBudget = (layout, budget) => {
			budgets.set(layout, budget);
		};
		managedDecodeBudget = (layout) => {
			let budget = budgets.get(layout);
			if (budget === undefined) {
				budget = new ManagedDecodeBudget();
				budgets.set(layout, budget);
			}
			return budget;
		};
		jsonBytes = (item) => typeof item === "string" ? jsonStringByteLength(item) : Buffer.byteLength(JSON.stringify(item) ?? "null");
		admitManagedProjection = (value, budget = new ManagedDecodeBudget()) => {
			const visit = (item) => {
				if (item !== null && typeof item === "object" && budget.consumePrepaid(item)) return;
				if (Array.isArray(item)) {
					budget.reserve(item.length + 2, null);
					for (const child of item) visit(child);
				} else if (item !== null && typeof item === "object") {
					budget.reserve(2, null);
					for (const key of Object.keys(item)) {
						budget.reserve(jsonBytes(key) + 2, null);
						visit(Reflect.get(item, key));
					}
				} else {
					budget.reserve(jsonBytes(item), null);
				}
			};
			visit(value);
			if (value !== null && typeof value === "object") budget.prepay(value);
			return value;
		};
	})))();
}

// dist/domain/managed/managedMetadataRowSizes.js
var ROW_SIZE_FACTORIES, computeRowSize;
function init_managedMetadataRowSizes() {
	return (init_managedMetadataRowSizes = __esmMin((() => {
		init_managedReaderFailure();
		ROW_SIZE_FACTORIES = [
			({ stringSize: s, guidSize: g }) => 2 + s + g * 3,
			({ codedSize: c, stringSize: s }) => c("ResolutionScope") + s * 2,
			({ tableSize: t, codedSize: c, stringSize: s }) => 4 + s * 2 + c("TypeDefOrRef") + Math.max(t(3), t(4)) + Math.max(t(5), t(6)),
			({ tableSize: t }) => t(4),
			({ stringSize: s, blobSize: b }) => 2 + s + b,
			({ tableSize: t }) => t(6),
			({ tableSize: t, stringSize: s, blobSize: b }) => 8 + s + b + Math.max(t(7), t(8)),
			({ tableSize: t }) => t(8),
			({ stringSize: s }) => 4 + s,
			({ tableSize: t, codedSize: c }) => t(2) + c("TypeDefOrRef"),
			({ codedSize: c, stringSize: s, blobSize: b }) => c("MemberRefParent") + s + b,
			({ codedSize: c, blobSize: b }) => 2 + c("HasConstant") + b,
			({ codedSize: c, blobSize: b }) => c("HasCustomAttribute") + c("CustomAttributeType") + b,
			({ codedSize: c, blobSize: b }) => c("HasFieldMarshal") + b,
			({ codedSize: c, blobSize: b }) => 2 + c("HasDeclSecurity") + b,
			({ tableSize: t }) => 6 + t(2),
			({ tableSize: t }) => 4 + t(4),
			({ blobSize: b }) => b,
			({ tableSize: t }) => t(2) + Math.max(t(19), t(20)),
			({ tableSize: t }) => t(20),
			({ stringSize: s, codedSize: c }) => 2 + s + c("TypeDefOrRef"),
			({ tableSize: t }) => t(2) + Math.max(t(22), t(23)),
			({ tableSize: t }) => t(23),
			({ stringSize: s, blobSize: b }) => 2 + s + b,
			({ tableSize: t, codedSize: c }) => 2 + t(6) + c("HasSemantics"),
			({ tableSize: t, codedSize: c }) => t(2) + c("MethodDefOrRef") * 2,
			({ stringSize: s }) => s,
			({ blobSize: b }) => b,
			({ tableSize: t, codedSize: c, stringSize: s }) => 2 + c("MemberForwarded") + s + t(26),
			({ tableSize: t }) => 4 + t(4),
			() => 8,
			() => 4,
			({ blobSize: b, stringSize: s }) => 16 + b + s * 2,
			() => 4,
			() => 12,
			({ blobSize: b, stringSize: s }) => 12 + b * 2 + s * 2,
			({ tableSize: t }) => 4 + t(35),
			({ tableSize: t }) => 12 + t(35),
			({ stringSize: s, blobSize: b }) => 4 + s + b,
			({ stringSize: s, codedSize: c }) => 8 + s * 2 + c("Implementation"),
			({ stringSize: s, codedSize: c }) => 8 + s + c("Implementation"),
			({ tableSize: t }) => t(2) * 2,
			({ stringSize: s, codedSize: c }) => 4 + c("TypeOrMethodDef") + s,
			({ codedSize: c, blobSize: b }) => c("MethodDefOrRef") + b,
			({ tableSize: t, codedSize: c }) => t(42) + c("TypeDefOrRef")
		];
		computeRowSize = (table, context) => {
			const factory = ROW_SIZE_FACTORIES[table];
			if (factory === undefined) throw managedFailure("invalid-tables", "metadata.tables", `Metadata table ${String(table)} is unsupported`);
			return factory(context);
		};
	})))();
}

// dist/domain/managed/managedMetadataLayout.js
var METADATA_TABLE_NAMES, MANAGED_CODED_INDEXES, SUPPORTED_TABLE_MASK, requireRange, align4, readStreamName, codedSize, tableSize, readMetadataStreams, describeStreamCoordinates, resolveHeap, selectTableStream, readTablesHeader, buildRowSizeContext, buildMetadataTables, readManagedMetadataLayout, metadataRowOffset, readManagedCliMetadataLayout;
function init_managedMetadataLayout() {
	return (init_managedMetadataLayout = __esmMin((() => {
		init_managedByteRange();
		init_binaryContainer();
		init_managedDecodeBudget();
		init_managedReaderFailure();
		init_managedMetadataRowSizes();
		METADATA_TABLE_NAMES = [
			"Module",
			"TypeRef",
			"TypeDef",
			"FieldPtr",
			"Field",
			"MethodPtr",
			"MethodDef",
			"ParamPtr",
			"Param",
			"InterfaceImpl",
			"MemberRef",
			"Constant",
			"CustomAttribute",
			"FieldMarshal",
			"DeclSecurity",
			"ClassLayout",
			"FieldLayout",
			"StandAloneSig",
			"EventMap",
			"EventPtr",
			"Event",
			"PropertyMap",
			"PropertyPtr",
			"Property",
			"MethodSemantics",
			"MethodImpl",
			"ModuleRef",
			"TypeSpec",
			"ImplMap",
			"FieldRVA",
			"ENCLog",
			"ENCMap",
			"Assembly",
			"AssemblyProcessor",
			"AssemblyOS",
			"AssemblyRef",
			"AssemblyRefProcessor",
			"AssemblyRefOS",
			"File",
			"ExportedType",
			"ManifestResource",
			"NestedClass",
			"GenericParam",
			"MethodSpec",
			"GenericParamConstraint"
		];
		MANAGED_CODED_INDEXES = {
			TypeDefOrRef: {
				bits: 2,
				tables: [
					2,
					1,
					27
				]
			},
			HasConstant: {
				bits: 2,
				tables: [
					4,
					8,
					23
				]
			},
			HasCustomAttribute: {
				bits: 5,
				tables: [
					6,
					4,
					1,
					2,
					8,
					9,
					10,
					0,
					14,
					23,
					20,
					17,
					26,
					27,
					32,
					35,
					38,
					39,
					40,
					42,
					44,
					43
				]
			},
			HasFieldMarshal: {
				bits: 1,
				tables: [4, 8]
			},
			HasDeclSecurity: {
				bits: 2,
				tables: [
					2,
					6,
					32
				]
			},
			MemberRefParent: {
				bits: 3,
				tables: [
					2,
					1,
					26,
					6,
					27
				]
			},
			HasSemantics: {
				bits: 1,
				tables: [20, 23]
			},
			MethodDefOrRef: {
				bits: 1,
				tables: [6, 10]
			},
			MemberForwarded: {
				bits: 1,
				tables: [4, 6]
			},
			Implementation: {
				bits: 2,
				tables: [
					38,
					35,
					39
				]
			},
			CustomAttributeType: {
				bits: 3,
				tables: [
					undefined,
					undefined,
					6,
					10
				]
			},
			ResolutionScope: {
				bits: 2,
				tables: [
					0,
					26,
					35,
					1
				]
			},
			TypeOrMethodDef: {
				bits: 1,
				tables: [2, 6]
			}
		};
		SUPPORTED_TABLE_MASK = (1n << BigInt(METADATA_TABLE_NAMES.length)) - 1n;
		requireRange = (bytes, base, offset, length, scope) => {
			if (!rangeFits(bytes, offset, length)) throw managedFailure("invalid-metadata-root", scope, `${scope} leaves the metadata byte range`, Number.isSafeInteger(base + offset) && offset >= 0 ? base + offset : null);
		};
		align4 = (value) => Math.ceil(value / 4) * 4;
		readStreamName = (bytes, rootOffset, offset) => {
			const endLimit = Math.min(bytes.length, offset + 32);
			let end = offset;
			while (end < endLimit && bytes[end] !== 0) end += 1;
			if (end === endLimit) throw managedFailure("invalid-stream", "metadata.stream-name", "Metadata stream name is missing a bounded terminator", rootOffset + offset);
			const nameBytes = bytes.subarray(offset, end);
			if (nameBytes.some((byte) => byte < 32 || byte > 126)) throw managedFailure("invalid-stream", "metadata.stream-name", "Metadata stream name is not printable ASCII", rootOffset + offset);
			return {
				name: nameBytes.toString("ascii"),
				next: align4(end + 1)
			};
		};
		codedSize = (name, rowCounts) => {
			const descriptor = MANAGED_CODED_INDEXES[name];
			let maximum = 0;
			for (const table of descriptor.tables) {
				if (table === undefined) continue;
				maximum = Math.max(maximum, rowCounts[table] ?? 0);
			}
			return maximum < 2 ** (16 - descriptor.bits) ? 2 : 4;
		};
		tableSize = (index, rows) => (rows[index] ?? 0) < 65536 ? 2 : 4;
		readMetadataStreams = (bytes, rootOffset, budget) => {
			const reader = new BinaryReader(bytes, true, "managed");
			if (reader.u32(0) !== 0x424a5342) throw managedFailure("invalid-metadata-root", "metadata.signature", "CLI metadata signature is not BSJB", rootOffset);
			const versionLength = reader.u32(12);
			requireRange(bytes, rootOffset, 16, versionLength, "metadata.version");
			const versionBytes = bytes.subarray(16, 16 + versionLength);
			const zero = versionBytes.indexOf(0);
			const decodedVersionLength = zero < 0 ? versionBytes.length : zero;
			budget.reserveString(decodedVersionLength, rootOffset + 16);
			const versionText = versionBytes.subarray(0, decodedVersionLength);
			if (!isUtf8(versionText)) throw managedFailure("invalid-metadata-root", "metadata.version", "Metadata version is not valid UTF-8", rootOffset + 16);
			const version = versionText.toString("utf8");
			let cursor = align4(16 + versionLength);
			requireRange(bytes, rootOffset, cursor, 4, "metadata.stream-count");
			const streamCount = reader.u16(cursor + 2);
			if (streamCount === 0 || streamCount > 64) throw managedFailure("invalid-stream", "metadata.stream-count", "Metadata stream count is outside the admitted range", rootOffset + cursor + 2);
			cursor += 4;
			const streams = new Map();
			const streamNames = new Set();
			const heapDeclarations = {
				"#GUID": [],
				"#US": [],
				"#Blob": [],
				"#Strings": []
			};
			for (let index = 0; index < streamCount; index += 1) {
				requireRange(bytes, rootOffset, cursor, 8, "metadata.stream-header");
				const headerOffset = rootOffset + cursor;
				const relativeOffset = reader.u32(cursor);
				const streamSize = reader.u32(cursor + 4);
				const named = readStreamName(bytes, rootOffset, cursor + 8);
				const trackedHeap = named.name === "#GUID" || named.name === "#US" || named.name === "#Blob" || named.name === "#Strings" ? named.name : null;
				if (trackedHeap === null && streamNames.has(named.name)) throw managedFailure("invalid-stream", "metadata.stream-header", `Duplicate metadata stream ${named.name}`, headerOffset);
				requireRange(bytes, rootOffset, relativeOffset, streamSize, `metadata.${named.name}`);
				const stream = {
					name: named.name,
					offset: rootOffset + relativeOffset,
					size: streamSize,
					headerOffset
				};
				streamNames.add(named.name);
				if (trackedHeap !== null) {
					heapDeclarations[trackedHeap].push(stream);
				} else {
					streams.set(named.name, stream);
				}
				cursor = named.next;
			}
			return {
				streams,
				streamNames: [...streamNames],
				heapDeclarations,
				version
			};
		};
		describeStreamCoordinates = ({ headerOffset, offset, size }) => `header ${headerOffset} (offset ${offset}, size ${size})`;
		resolveHeap = (name, declarations) => {
			const [first, second] = declarations;
			if (first === undefined) return null;
			if (second === undefined) return {
				kind: "available",
				stream: first,
				issue: null
			};
			const sameRange = declarations.every(({ offset, size }) => offset === first.offset && size === first.size);
			const coordinates = declarations.map(describeStreamCoordinates).join(", ");
			const conflict = {
				"#GUID": "Nonzero GUID indices are unresolved.",
				"#US": "User-string literals are unresolved.",
				"#Blob": "Nonzero blob indices are unresolved.",
				"#Strings": "Nonzero string indices are unresolved."
			}[name];
			const issue = {
				code: "invalid-stream",
				scope: `metadata.${name}`,
				offset: second.headerOffset,
				detail: sameRange ? `Duplicate ${name} declarations describe the same byte range (${coordinates}).` : `Duplicate ${name} declarations describe distinct byte ranges (${coordinates}). ${conflict}`
			};
			return sameRange ? {
				kind: "available",
				stream: first,
				issue
			} : {
				kind: "ambiguous",
				issue
			};
		};
		selectTableStream = ({ streams, streamNames, version }) => {
			const compressed = streams.get("#~");
			const uncompressed = streams.get("#-");
			if (compressed !== undefined && uncompressed !== undefined) throw new ManagedReaderFailure({
				code: "unsupported-metadata",
				scope: "metadata.tables",
				detail: `Conflicting table stream declarations: #~ at ${describeStreamCoordinates(compressed)} and #- at ${describeStreamCoordinates(uncompressed)}. Metadata row layout is unknown.`,
				offset: Math.max(compressed.headerOffset, uncompressed.headerOffset)
			}, { metadataHeader: {
				version,
				streamNames
			} });
			const stream = compressed ?? uncompressed;
			if (stream === undefined) throw managedFailure("missing-stream", "metadata.tables", "Required metadata table stream #~ or #- is absent");
			return stream;
		};
		readTablesHeader = (bytes, tablesStream) => {
			const tableBytes = bytes.subarray(tablesStream.offset, tablesStream.offset + tablesStream.size);
			requireRange(tableBytes, tablesStream.offset, 0, 24, "metadata.tables-header");
			const heapSizes = tableBytes[6] ?? 0;
			const heaps = {
				string: (heapSizes & 1) === 0 ? 2 : 4,
				guid: (heapSizes & 2) === 0 ? 2 : 4,
				blob: (heapSizes & 4) === 0 ? 2 : 4
			};
			const valid = new BinaryReader(tableBytes, true, "managed").word(8, 64);
			if ((valid & ~SUPPORTED_TABLE_MASK) !== 0n) throw managedFailure("invalid-tables", "metadata.valid-mask", "Metadata valid mask names unsupported tables outside the admitted ECMA-335 range", tablesStream.offset + 8);
			return {
				tableBytes,
				tablesOffset: tablesStream.offset,
				heaps,
				valid
			};
		};
		buildRowSizeContext = (rowCounts, heaps) => ({
			tableSize: (index) => tableSize(index, rowCounts),
			codedSize: (name) => codedSize(name, rowCounts),
			stringSize: heaps.string,
			guidSize: heaps.guid,
			blobSize: heaps.blob
		});
		buildMetadataTables = ({ tableBytes, heaps, valid, tablesOffset }) => {
			const reader = new BinaryReader(tableBytes, true, "managed");
			const rowCounts = Array(METADATA_TABLE_NAMES.length).fill(0);
			let tableCursor = 24;
			for (let index = 0; index < METADATA_TABLE_NAMES.length; index += 1) {
				if ((valid & 1n << BigInt(index)) === 0n) continue;
				requireRange(tableBytes, tablesOffset, tableCursor, 4, "metadata.table-row-count");
				const count = reader.u32(tableCursor);
				rowCounts[index] = count;
				tableCursor += 4;
			}
			const tables = new Map();
			const context = buildRowSizeContext(rowCounts, heaps);
			if (((tableBytes[6] ?? 0) & 64) !== 0) {
				if (tableCursor > tableBytes.length - 4) throw managedFailure("invalid-metadata-root", "metadata.tables-extra-data", "Metadata tables extra-data word is truncated", tablesOffset + tableCursor);
				tableCursor += 4;
			}
			for (let index = 0; index < METADATA_TABLE_NAMES.length; index += 1) {
				const count = rowCounts[index] ?? 0;
				if ((valid & 1n << BigInt(index)) === 0n) continue;
				const sizeOfRow = computeRowSize(index, context);
				const byteLength = count * sizeOfRow;
				if (!Number.isSafeInteger(byteLength)) throw managedFailure("invalid-tables", "metadata.tables", "Metadata table byte size overflowed", tablesOffset + tableCursor);
				requireRange(tableBytes, tablesOffset, tableCursor, byteLength, "metadata.table-data");
				tables.set(index, {
					index,
					name: METADATA_TABLE_NAMES[index] ?? `Table${String(index)}`,
					rowCount: count,
					rowSize: sizeOfRow,
					offset: tablesOffset + tableCursor
				});
				tableCursor += byteLength;
			}
			return {
				tables,
				rowCounts
			};
		};
		readManagedMetadataLayout = (artifact, rootOffset, size, maxRepresentationBytes) => {
			if (size < 20 || rootOffset < 0 || rootOffset > artifact.length - size) throw managedFailure("invalid-metadata-root", "metadata.root", "CLI metadata directory leaves the artifact byte range", rootOffset);
			const bytes = artifact.subarray(rootOffset, rootOffset + size);
			const budget = new ManagedDecodeBudget(maxRepresentationBytes);
			const parsed = readMetadataStreams(bytes, rootOffset, budget);
			const { streams, streamNames, heapDeclarations, version } = parsed;
			const minimalDelta = streams.get("#JTD");
			if (minimalDelta !== undefined) throw new ManagedReaderFailure({
				code: "unsupported-metadata",
				scope: "metadata.#JTD",
				detail: "Minimal Edit-and-Continue metadata (#JTD) requires its baseline and prior generations; standalone metadata identities and inventories are unknown.",
				offset: minimalDelta.headerOffset
			}, { metadataHeader: {
				version,
				streamNames
			} });
			const header = readTablesHeader(artifact, selectTableStream(parsed));
			const { tables, rowCounts } = buildMetadataTables(header);
			const strings = resolveHeap("#Strings", heapDeclarations["#Strings"]);
			if (strings === null) throw managedFailure("missing-stream", "metadata.#Strings", "Required metadata stream #Strings is absent");
			const guid = resolveHeap("#GUID", heapDeclarations["#GUID"]);
			if (guid === null) throw managedFailure("missing-stream", "metadata.#GUID", "Required metadata stream #GUID is absent");
			const layout = {
				rootOffset,
				size,
				version,
				streamNames: [...streamNames].sort(),
				strings,
				guid,
				blob: resolveHeap("#Blob", heapDeclarations["#Blob"]),
				userStrings: resolveHeap("#US", heapDeclarations["#US"]),
				tables,
				rowCounts,
				stringIndexSize: header.heaps.string,
				guidIndexSize: header.heaps.guid,
				blobIndexSize: header.heaps.blob,
				table: (index) => tables.get(index),
				tableIndexSize: (index) => tableSize(index, rowCounts),
				codedIndexSize: (name) => codedSize(name, rowCounts)
			};
			attachManagedDecodeBudget(layout, budget);
			return layout;
		};
		metadataRowOffset = (layout, table, row) => {
			const descriptor = layout.table(table);
			if (descriptor === undefined || row < 1 || row > descriptor.rowCount) throw managedFailure("invalid-row", `metadata.${METADATA_TABLE_NAMES[table] ?? String(table)}`, `Metadata row ${String(row)} is outside its table`);
			return descriptor.offset + (row - 1) * descriptor.rowSize;
		};
		readManagedCliMetadataLayout = (bytes, pe, metadata, maxRepresentationBytes) => readManagedMetadataLayout(bytes, pe.rvaToOffset(metadata.rva, metadata.size, "cli.metadata"), metadata.size, maxRepresentationBytes);
	})))();
}

// dist/domain/managed/managedCliHeaderPrefix.js
var MANAGED_CLI_HEADER_RESOURCES_PREFIX_BYTES, readManagedCliHeaderPrefix;
function init_managedCliHeaderPrefix() {
	return (init_managedCliHeaderPrefix = __esmMin((() => {
		init_binaryContainer();
		init_result();
		MANAGED_CLI_HEADER_RESOURCES_PREFIX_BYTES = 32;
		readManagedCliHeaderPrefix = (bytes) => {
			if (bytes.length < 16) return err({
				kind: "malformed",
				message: "CLI runtime header prefix is truncated"
			});
			const reader = new BinaryReader(bytes, true, "managed-pe");
			return ok({
				headerSize: reader.u32(0),
				runtimeMajor: reader.u16(4),
				runtimeMinor: reader.u16(6),
				metadata: {
					rva: reader.u32(8),
					size: reader.u32(12)
				},
				...bytes.length < 32 ? {} : { resources: {
					rva: reader.u32(24),
					size: reader.u32(28)
				} }
			});
		};
	})))();
}

// dist/domain/managed/managedMetadataHeaps.js
var MetadataRowCursor, readManagedCompressedUnsigned, PREFIXED_ITEMS, compressedLength, readMetadataString, readRequiredMetadataName, metadataBlobOffset, readMetadataBlob, readMetadataUserString, readMetadataGuid, metadataToken, metadataTokenFact, metadataRowCursor, metadataCodedIndexCoordinate, decodeMetadataCodedIndex;
function init_managedMetadataHeaps() {
	return (init_managedMetadataHeaps = __esmMin((() => {
		init_binaryGuid();
		init_binaryContainer();
		init_strictUtf8();
		init_result();
		init_managedDecodeBudget();
		init_managedMetadataLayout();
		init_managedReaderFailure();
		MetadataRowCursor = class {
			start;
			scope;
			#offset;
			#reader;
			#end;
			constructor(bytes, start, end, scope) {
				this.start = start;
				this.scope = scope;
				this.#reader = new BinaryReader(bytes, true, "managed");
				this.#offset = start;
				this.#end = Math.min(end, bytes.length);
			}
			get offset() {
				return this.#offset;
			}
			u16() {
				this.require(2);
				const value = this.#reader.u16(this.#offset);
				this.#offset += 2;
				return value;
			}
			u32() {
				this.require(4);
				const value = this.#reader.u32(this.#offset);
				this.#offset += 4;
				return value;
			}
			readIndex(size) {
				return size === 2 ? this.u16() : this.u32();
			}
			readString(layout) {
				return readMetadataString(this.#reader.bytes, layout, this.readIndex(layout.stringIndexSize));
			}
			require(length) {
				const offset = this.#offset;
				if (!Number.isSafeInteger(offset) || offset < 0 || offset > this.#end - length) throw managedFailure("invalid-row", this.scope, `${this.scope} row ended before all declared columns`, offset);
			}
		};
		readManagedCompressedUnsigned = (bytes, offset) => {
			const first = bytes[offset];
			if (first === undefined) return err({
				kind: "truncated",
				width: 1
			});
			if ((first & 128) === 0) return ok({
				value: first,
				width: 1,
				minimal: true
			});
			const width = (first & 192) === 128 ? 2 : (first & 224) === 192 ? 4 : null;
			if (width === null) return err({ kind: "reserved" });
			if (offset > bytes.length - width) return err({
				kind: "truncated",
				width
			});
			const value = width === 2 ? (first & 63) << 8 | (bytes[offset + 1] ?? 0) : (first & 31) * 16777216 + (bytes[offset + 1] ?? 0) * 65536 + (bytes[offset + 2] ?? 0) * 256 + (bytes[offset + 3] ?? 0);
			return ok({
				value,
				width,
				minimal: value >= (width === 2 ? 128 : 16384)
			});
		};
		PREFIXED_ITEMS = {
			blob: {
				code: "invalid-blob",
				label: "Metadata blob",
				range: "the #Blob byte range"
			},
			userString: {
				code: "invalid-string",
				label: "User string",
				range: "the artifact byte range"
			}
		};
		compressedLength = (bytes, offset, scope, item) => {
			const { code, label, range } = PREFIXED_ITEMS[item];
			const decoded = readManagedCompressedUnsigned(bytes, offset);
			if (!decoded.ok) throw managedFailure(code, scope, decoded.error.kind === "truncated" ? `${label} length prefix leaves ${range}` : `${label} uses a reserved compressed-length prefix`, offset >= 0 ? offset : null);
			return decoded.value;
		};
		readMetadataString = (bytes, layout, index) => {
			if (index === 0) return "";
			const declaration = layout.strings;
			if (declaration.kind === "ambiguous") throw new ManagedHeapAmbiguityFailure(declaration.issue);
			const heap = declaration.stream;
			if (index < 0 || index >= heap.size) throw managedFailure("invalid-heap-index", "metadata.#Strings", "String heap index is outside #Strings", heap.offset + Math.max(index, 0));
			const start = heap.offset + index;
			const cached = managedDecodeBudget(layout).cachedString(index);
			if (cached !== undefined) return cached;
			const maximum = heap.offset + heap.size;
			let end = start;
			while (end < maximum && bytes[end] !== 0) end += 1;
			if (end === maximum) throw managedFailure("invalid-string", "metadata.#Strings", "String heap item has no terminator within #Strings", start);
			managedDecodeBudget(layout).reserveString(end - start, start);
			try {
				const value = decodeStrictUtf8(bytes.subarray(start, end), "preserve");
				managedDecodeBudget(layout).cacheString(index, value);
				return value;
			} catch (cause) {
				void cause;
				throw managedFailure("invalid-string", "metadata.#Strings", "String heap item is not valid UTF-8", start);
			}
		};
		readRequiredMetadataName = (bytes, layout, table, token, { nameIndex, nameOffset }) => {
			const name = readMetadataString(bytes, layout, nameIndex);
			if (name.length === 0) throw managedFailure("invalid-row", `metadata.${table}:${token}`, `${table} Name index ${String(nameIndex)} must reference a nonempty string`, nameOffset);
			return name;
		};
		metadataBlobOffset = (layout) => layout.blob?.kind === "available" ? layout.blob.stream.offset : layout.rootOffset;
		readMetadataBlob = (bytes, layout, index) => {
			if (index === 0) return Buffer.alloc(0);
			if (index < 0) throw managedFailure("invalid-heap-index", "metadata.#Blob", "Blob heap index is negative", null);
			const declaration = layout.blob;
			if (declaration === null) throw managedFailure("missing-stream", "metadata.#Blob", `Blob index ${String(index)} references an absent #Blob stream`, null);
			if (declaration.kind === "ambiguous") throw new ManagedHeapAmbiguityFailure(declaration.issue);
			const heap = declaration.stream;
			if (index >= heap.size) throw managedFailure("invalid-heap-index", "metadata.#Blob", "Blob heap index is outside #Blob", heap.offset + Math.max(index, 0));
			const start = heap.offset + index;
			const heapEnd = heap.offset + heap.size;
			const { value: length, width: prefix } = compressedLength(bytes.subarray(0, heapEnd), start, "metadata.#Blob", "blob");
			const content = start + prefix;
			if (content > heapEnd - length) throw managedFailure("invalid-blob", "metadata.#Blob", "Blob heap item leaves #Blob", start);
			return bytes.subarray(content, content + length);
		};
		readMetadataUserString = (bytes, layout, reference) => {
			const { token, row: index } = reference;
			const declaration = layout.userStrings;
			const scope = `metadata.#US:${token}`;
			if (declaration === null) throw managedFailure("missing-stream", scope, "ldstr references #US, but the metadata has no #US stream");
			if (declaration.kind === "ambiguous") throw new ManagedReaderFailure(declaration.issue);
			const heap = declaration.stream;
			if (index >= heap.size) throw managedFailure("invalid-heap-index", scope, "ldstr operand does not name an item inside #US", heap.offset + index);
			const start = heap.offset + index;
			const { value: length, width: prefix, minimal } = compressedLength(bytes, start, scope, "userString");
			const content = start + prefix;
			const invalidUserString = (detail) => managedFailure("invalid-string", scope, detail, start);
			if (content > heap.offset + heap.size - length) throw invalidUserString("User string leaves #US");
			const budget = managedDecodeBudget(layout);
			const conformance = () => {
				if (minimal) return [];
				budget.reserve(512, start);
				return [{
					code: "invalid-string",
					scope,
					offset: start,
					detail: `User string length ${String(length)} uses a ${String(prefix)}-byte prefix wider than ECMA-335 II.23.2 assigns; readable UTF-16 is preserved and runtime acceptance is not assessed`
				}];
			};
			if (index === 0) {
				if (length === 0) return {
					offset: start,
					value: "",
					issues: conformance()
				};
				throw invalidUserString(`#US offset 0 is the reserved empty entry, but it encodes ${String(length)} byte(s)`);
			}
			if (length % 2 !== 1) throw invalidUserString("User string length is not UTF-16 code units plus one terminal flag byte");
			const units = (length - 1) / 2;
			budget.reserveString(units, start);
			const reader = new BinaryReader(bytes, true, "managed");
			let expectedFlag = 0;
			for (let unitIndex = 0; unitIndex < units; unitIndex++) {
				const unit = reader.u16(content + unitIndex * 2);
				if (unit > 255 || unit >= 1 && unit <= 8 || unit >= 14 && unit <= 31 || unit === 39 || unit === 45 || unit === 127) {
					expectedFlag = 1;
					break;
				}
			}
			const flagOffset = content + units * 2;
			const actualFlag = bytes[flagOffset];
			const issues = conformance();
			if (actualFlag !== expectedFlag) {
				budget.reserve(512, flagOffset);
				issues.push({
					code: "invalid-string",
					scope,
					offset: flagOffset,
					detail: `User string terminal flag ${String(actualFlag)} differs from ECMA-335 II.24.2.4 value ${String(expectedFlag)}; readable UTF-16 is preserved and runtime acceptance is not assessed`
				});
			}
			return {
				offset: start,
				value: bytes.subarray(content, flagOffset).toString("utf16le"),
				issues
			};
		};
		readMetadataGuid = (bytes, layout, index) => {
			if (index === 0) return null;
			if (layout.guid.kind === "ambiguous") return undefined;
			const { offset: heapOffset, size } = layout.guid.stream;
			const relative = (index - 1) * 16;
			if (relative < 0 || relative > size - 16) throw managedFailure("invalid-guid", "metadata.#GUID", "GUID heap index is outside #GUID", heapOffset + Math.max(relative, 0));
			const offset = heapOffset + relative;
			return formatBinaryGuid(new BinaryReader(bytes, true, "managed"), offset);
		};
		metadataToken = (table, row) => `0x${(table * 16777216 + row).toString(16).padStart(8, "0")}`;
		metadataTokenFact = (raw) => {
			const table = raw >>> 24;
			const row = raw & 0xffffff;
			return {
				raw,
				table,
				row,
				token: metadataToken(table, row)
			};
		};
		metadataRowCursor = (bytes, layout, table, row) => {
			const descriptor = layout.table(table);
			const start = metadataRowOffset(layout, table, row);
			if (descriptor === undefined) throw managedFailure("invalid-row", `metadata.${String(table)}`, "Metadata table is absent", start);
			managedDecodeBudget(layout).reserveRow(table, row, start);
			return new MetadataRowCursor(bytes, start, start + descriptor.rowSize, `metadata.${descriptor.name}`);
		};
		metadataCodedIndexCoordinate = (raw, bits, tables) => {
			const tag = raw & 2 ** bits - 1;
			return {
				tag,
				table: tables[tag],
				row: Math.floor(raw / 2 ** bits)
			};
		};
		decodeMetadataCodedIndex = (raw, bits, tables, rowCounts) => {
			if (raw === 0) return { kind: "null" };
			const { tag, table, row } = metadataCodedIndexCoordinate(raw, bits, tables);
			if (table === undefined) return {
				kind: "invalid",
				reason: `coded index tag ${tag} is not defined`,
				table,
				row
			};
			if (row === 0) return {
				kind: "invalid",
				reason: `coded index selects row zero in table ${table}`,
				table,
				row
			};
			const count = rowCounts[table] ?? 0;
			if (row > count) return {
				kind: "invalid",
				reason: `coded index selects row ${row} in table ${table}, which has ${count} rows`,
				table,
				row
			};
			return {
				kind: "valid",
				token: metadataToken(table, row),
				table,
				row
			};
		};
	})))();
}

// dist/domain/managed/managedMemberReferenceRows.js
var readMemberReferenceRowFacts;
function init_managedMemberReferenceRows() {
	return (init_managedMemberReferenceRows = __esmMin((() => {
		init_managedMetadataLayout();
		init_managedMetadataHeaps();
		readMemberReferenceRowFacts = (bytes, layout, row) => {
			const cursor = metadataRowCursor(bytes, layout, 10, row);
			const parentRaw = cursor.readIndex(layout.codedIndexSize("MemberRefParent"));
			return {
				token: metadataToken(10, row),
				rowOffset: cursor.start,
				parentRaw,
				parent: decodeMetadataCodedIndex(parentRaw, MANAGED_CODED_INDEXES.MemberRefParent.bits, MANAGED_CODED_INDEXES.MemberRefParent.tables, layout.rowCounts),
				nameIndex: cursor.readIndex(layout.stringIndexSize),
				signatureIndex: cursor.readIndex(layout.blobIndexSize)
			};
		};
	})))();
}

// dist/domain/managed/managedMemberPointers.js
var lookups$1, memberListTable, memberListIndexSize, validatedMemberListStart, memberListRowLookup;
function init_managedMemberPointers() {
	return (init_managedMemberPointers = __esmMin((() => {
		init_binaryContainer();
		init_managedDecodeBudget();
		init_managedReaderFailure();
		lookups$1 = new WeakMap();
		memberListTable = (layout, table) => {
			const pointers = layout.table(table - 1);
			return pointers !== undefined && pointers.rowCount > 0 ? pointers : layout.table(table);
		};
		memberListIndexSize = (layout, table) => layout.tableIndexSize(table - 1) === 4 || layout.tableIndexSize(table) === 4 ? 4 : 2;
		validatedMemberListStart = (start, table) => {
			const total = table?.rowCount ?? 0;
			return Number.isSafeInteger(start) && start >= 1 && start <= total + 1 ? start : null;
		};
		memberListRowLookup = (bytes, layout, table) => {
			const pointers = layout.table(table - 1);
			if (pointers === undefined || pointers.rowCount === 0) return (row) => row;
			let byTable = lookups$1.get(layout);
			const cached = byTable?.get(table);
			if (cached instanceof ManagedReaderFailure) throw cached;
			if (cached !== undefined) return cached;
			const definitionCount = layout.table(table)?.rowCount ?? 0;
			managedDecodeBudget(layout).reserve((definitionCount + 1) * Uint32Array.BYTES_PER_ELEMENT + 256, pointers.offset);
			if (byTable === undefined) {
				byTable = new Map();
				lookups$1.set(layout, byTable);
			}
			const positions = new Uint32Array(definitionCount + 1);
			try {
				const width = layout.tableIndexSize(table);
				const reader = new BinaryReader(bytes, true, "managed-metadata-pointers");
				for (let row = 1; row <= pointers.rowCount; row += 1) {
					const offset = pointers.offset + (row - 1) * pointers.rowSize;
					const definition = width === 2 ? reader.u16(offset) : reader.u32(offset);
					if (definition === 0 || definition > definitionCount) throw managedFailure("invalid-row", `metadata.${pointers.name}`, `Pointer row ${String(row)} names an out-of-range definition row ${String(definition)}`, offset);
					if (positions[definition] !== 0) throw managedFailure("invalid-row", `metadata.${pointers.name}`, `Definition row ${String(definition)} has more than one pointer row; its declaring type is ambiguous`, offset);
					positions[definition] = row;
				}
				const lookup = (definition) => {
					const position = positions[definition] ?? 0;
					if (position === 0) throw managedFailure("invalid-row", `metadata.${pointers.name}`, `Definition row ${String(definition)} has no pointer row identifying its declaring type`, pointers.offset);
					return position;
				};
				byTable.set(table, lookup);
				return lookup;
			} catch (cause) {
				if (cause instanceof ManagedReaderFailure) byTable.set(table, cause);
				throw cause;
			}
		};
	})))();
}

// dist/domain/managed/managedTypeDefinitionRows.js
var readTypeDefinitionRowFacts;
function init_managedTypeDefinitionRows() {
	return (init_managedTypeDefinitionRows = __esmMin((() => {
		init_managedMetadataHeaps();
		init_managedMemberPointers();
		readTypeDefinitionRowFacts = (bytes, layout, row) => {
			const cursor = metadataRowCursor(bytes, layout, 2, row);
			const flags = cursor.u32();
			const nameOffset = cursor.offset;
			const nameIndex = cursor.readIndex(layout.stringIndexSize);
			const namespaceOffset = cursor.offset;
			const namespaceIndex = cursor.readIndex(layout.stringIndexSize);
			const extendsOffset = cursor.offset;
			const extendsRaw = cursor.readIndex(layout.codedIndexSize("TypeDefOrRef"));
			const fieldListOffset = cursor.offset;
			const fieldListRaw = cursor.readIndex(memberListIndexSize(layout, 4));
			const methodListOffset = cursor.offset;
			const methodListRaw = cursor.readIndex(memberListIndexSize(layout, 6));
			return {
				rowOffset: cursor.start,
				flags,
				nameIndex,
				nameOffset,
				namespaceIndex,
				namespaceOffset,
				extendsRaw,
				extendsOffset,
				fieldListRaw,
				fieldListOffset,
				methodListRaw,
				methodListOffset
			};
		};
	})))();
}

// dist/domain/managed/managedTypeNesting.js
var readManagedTypeNesting;
function init_managedTypeNesting() {
	return (init_managedTypeNesting = __esmMin((() => {
		init_managedDecodeBudget();
		init_managedMetadataHeaps();
		init_managedReaderFailure();
		readManagedTypeNesting = (bytes, layout, issues) => {
			const initialIssues = issues.length;
			const typeCount = layout.table(2)?.rowCount ?? 0;
			const enclosing = new Map();
			for (let row = 1; row <= (layout.table(41)?.rowCount ?? 0); row += 1) {
				readManagedValue(() => {
					const cursor = metadataRowCursor(bytes, layout, 41, row);
					const nested = cursor.readIndex(layout.tableIndexSize(2));
					const outer = cursor.readIndex(layout.tableIndexSize(2));
					if (nested < 1 || outer < 1 || nested > typeCount || outer > typeCount || nested === outer || enclosing.has(nested)) throw managedFailure("invalid-row", `metadata.NestedClass:${metadataToken(41, row)}`, `NestedClass requires a unique nested type and distinct existing enclosing type; observed ${nested} -> ${outer}`, cursor.start);
					managedDecodeBudget(layout).reserve(128, cursor.start);
					enclosing.set(nested, outer);
				}, issues);
			}
			return {
				enclosing,
				complete: issues.length === initialIssues
			};
		};
	})))();
}

// dist/domain/managed/managedMemberInspectorCore.js
var memberTargetIdentity, isParsedTokenInstruction, rowRange, fullName, readTypeDefinition, readTypeDefinitions, parseTypes, readCompressed, ELEMENT_TYPES, readSignedCompressed, malformedSignature, MEMBER_METHOD_HEADERS, FUNCTION_POINTER_CONVENTIONS, readMethodSignatureHeader, MAX_ARRAY_RANK, arrayShape, currentPosition, POSITION_ELEMENTS, GENERIC_TYPE_DEFINITION_TABLES, readTypeOperand, readTypeSignature, signatureDecodeIssue, artifactSignatureIssue, readLocalSignatureFacts, CALLING_CONVENTION_NAMES, callingConvention, specSignatureFacts, decodeSignature, methodValueTypeParameters, methodGenericArity, signatureGenericArity, OPERAND_MARKER, resolvedSha256, projectSignature, metadataSignature;
function init_managedMemberInspectorCore() {
	return (init_managedMemberInspectorCore = __esmMin((() => {
		init_result();
		init_managedReaderFailure();
		init_managedDecodeBudget();
		init_managedTypeNesting();
		init_managedMetadataLayout();
		init_managedMetadataHeaps();
		init_managedMemberPointers();
		init_managedUnresolvedDefinitions();
		init_sha256Hex();
		memberTargetIdentity = (name, declaringType, signature, typeName) => {
			if (declaringType === null || signature.resolved_sha256 === null || signature.parse_status !== "decoded") return null;
			const { table, row } = declaringType;
			if (table !== 1 && table !== 2) return null;
			const owner = typeName(table, row);
			return owner === null ? null : createHash("sha256").update("managed-member-nominal-v1\0").update(owner).update(Buffer.from(signature.resolved_sha256, "hex")).update(name).digest("hex");
		};
		isParsedTokenInstruction = (instruction) => instruction.reference !== null;
		rowRange = (table, start, end) => {
			const total = table?.rowCount ?? 0;
			if (start === null || end === null) return {
				first: null,
				last: null,
				count: 0
			};
			const lastExclusive = Math.min(end, total + 1);
			if (start >= lastExclusive) return {
				first: null,
				last: null,
				count: 0
			};
			return {
				first: start,
				last: lastExclusive - 1,
				count: lastExclusive - start
			};
		};
		fullName = (namespace, name) => namespace.length === 0 ? name : `${namespace}.${name}`;
		readTypeDefinition = (bytes, layout, row, issues, current) => {
			const { source } = current;
			const token = metadataToken(2, row);
			const namespaceField = readDefinitionField(() => readMetadataString(bytes, layout, source.namespaceIndex), issues, "Namespace", source.namespaceOffset, source.namespaceIndex);
			const nameField = readDefinitionField(() => readRequiredMetadataName(bytes, layout, "TypeDef", token, source), issues, "Name", source.nameOffset, source.nameIndex);
			const name = typeof nameField === "string" ? nameField : undefined;
			const namespace = typeof namespaceField === "string" ? namespaceField : undefined;
			const unresolved = name === undefined || namespace === undefined ? admitManagedProjection({
				kind: "TypeDef",
				token,
				row_offset: source.rowOffset,
				failed_fields: [nameField, namespaceField].filter((field) => typeof field !== "string")
			}, managedDecodeBudget(layout)) : null;
			return {
				source,
				row,
				name,
				namespace,
				unresolved,
				token,
				fullName: namespace === undefined || name === undefined ? null : fullName(namespace, name),
				fieldStart: current.field.start,
				fieldEnd: current.field.end,
				methodStart: current.method.start,
				methodEnd: current.method.end
			};
		};
		readTypeDefinitions = (bytes, layout, issues, memberLists) => {
			appendManagedParseIssues(issues, memberLists.issues);
			const definitions = [];
			for (const [index, entry] of memberLists.entries.entries()) definitions.push(readTypeDefinition(bytes, layout, index + 1, issues, entry));
			return definitions;
		};
		parseTypes = (bytes, layout, definitions) => {
			const fields = memberListTable(layout, 4);
			const methods = memberListTable(layout, 6);
			const items = [];
			const issues = [];
			const unresolvedDefinitions = [];
			const nesting = readManagedTypeNesting(bytes, layout, issues);
			for (const definition of definitions) {
				const { row, name, namespace, token } = definition;
				if (name === undefined || namespace === undefined || definition.fullName === null) {
					if (definition.unresolved !== null) unresolvedDefinitions.push(definition.unresolved);
					continue;
				}
				const { flags, extendsRaw, extendsOffset, rowOffset } = definition.source;
				const fieldRange = rowRange(fields, definition.fieldStart, definition.fieldEnd);
				const methodRange = rowRange(methods, definition.methodStart, definition.methodEnd);
				const extendsIndex = decodeMetadataCodedIndex(extendsRaw, MANAGED_CODED_INDEXES.TypeDefOrRef.bits, MANAGED_CODED_INDEXES.TypeDefOrRef.tables, layout.rowCounts);
				if (extendsIndex.kind === "invalid") issues.push({
					code: "invalid-row",
					scope: `metadata.TypeDef:${token}`,
					offset: extendsOffset,
					detail: `TypeDef Extends coded index 0x${extendsRaw.toString(16)} is invalid: ${extendsIndex.reason}`
				});
				const enclosingRow = nesting.enclosing.get(row);
				managedDecodeBudget(layout).reserve(128, rowOffset);
				items.push({
					row,
					type: {
						token,
						row_offset: rowOffset,
						namespace,
						name,
						full_name: definition.fullName,
						flags,
						extends_token: extendsIndex.kind === "valid" ? extendsIndex.token : null,
						enclosing_type_token: enclosingRow === undefined ? null : metadataToken(2, enclosingRow),
						name_sha256: null,
						field_list: {
							first_row: fieldRange.first,
							last_row: fieldRange.last,
							count: fieldRange.count
						},
						method_list: {
							first_row: methodRange.first,
							last_row: methodRange.last,
							count: methodRange.count
						}
					}
				});
			}
			return {
				types: items,
				issues,
				nesting,
				unresolvedDefinitions
			};
		};
		readCompressed = (bytes, offset) => {
			const decoded = readManagedCompressedUnsigned(bytes, offset);
			if (!decoded.ok) throw managedFailure("invalid-blob", "signature", decoded.error.kind === "truncated" ? "truncated compressed integer" : "reserved compressed integer", offset);
			return {
				value: decoded.value.value,
				next: offset + decoded.value.width
			};
		};
		ELEMENT_TYPES = new Map([
			[1, "void"],
			[2, "bool"],
			[3, "char"],
			[4, "i1"],
			[5, "u1"],
			[6, "i2"],
			[7, "u2"],
			[8, "i4"],
			[9, "u4"],
			[10, "i8"],
			[11, "u8"],
			[12, "r4"],
			[13, "r8"],
			[14, "string"],
			[24, "native-int"],
			[25, "native-uint"],
			[28, "object"]
		]);
		readSignedCompressed = (bytes, offset) => {
			const encoded = readCompressed(bytes, offset);
			const width = encoded.next - offset === 1 ? 7 : encoded.next - offset === 2 ? 14 : 29;
			const magnitude = Math.floor(encoded.value / 2);
			return {
				value: encoded.value % 2 === 0 ? magnitude : magnitude - 2 ** (width - 1),
				next: encoded.next
			};
		};
		malformedSignature = (detail, offset) => {
			throw managedFailure("invalid-blob", "signature", detail, offset);
		};
		MEMBER_METHOD_HEADERS = new Set([
			0,
			5,
			16
		]);
		FUNCTION_POINTER_CONVENTIONS = new Set([
			0,
			1,
			2,
			3,
			4,
			5,
			9
		]);
		readMethodSignatureHeader = (blob, offset, context) => {
			const first = blob[offset];
			if (first === undefined) return malformedSignature("truncated method signature", offset);
			const allowed = context === "member" ? MEMBER_METHOD_HEADERS.has(first & 159) : (first & 128) === 0 && FUNCTION_POINTER_CONVENTIONS.has(first & 15);
			if (!allowed || (first & 64) !== 0 && (first & 32) === 0) return malformedSignature(`calling convention 0x${first.toString(16)} does not head a ${context} method signature`, offset);
			let next = offset + 1;
			let genericParameterCount = null;
			if ((first & 16) !== 0) {
				const generic = readCompressed(blob, next);
				genericParameterCount = generic.value;
				next = generic.next;
			}
			const parameterCount = readCompressed(blob, next);
			return {
				first,
				genericParameterCount,
				parameterCount: parameterCount.value,
				next: parameterCount.next
			};
		};
		MAX_ARRAY_RANK = 32;
		arrayShape = (blob, offset) => {
			const rank = readCompressed(blob, offset);
			if (rank.value === 0) return malformedSignature("array rank is zero", offset);
			if (rank.value > MAX_ARRAY_RANK) throw managedFailure("unsupported-signature", "signature", `array rank ${String(rank.value)} exceeds the ${String(MAX_ARRAY_RANK)} dimensions the CLR supports`, offset);
			const sizeCount = readCompressed(blob, rank.next);
			if (sizeCount.value > rank.value) return malformedSignature("array has more sizes than dimensions", offset);
			const sizes = [];
			let next = sizeCount.next;
			for (let index = 0; index < sizeCount.value; index += 1) {
				const size = readCompressed(blob, next);
				sizes.push(size.value);
				next = size.next;
			}
			const boundCount = readCompressed(blob, next);
			if (boundCount.value > rank.value) return malformedSignature("array has more lower bounds than dimensions", offset);
			const lowerBounds = [];
			next = boundCount.next;
			for (let index = 0; index < boundCount.value; index += 1) {
				const bound = readSignedCompressed(blob, next);
				lowerBounds.push(bound.value);
				next = bound.next;
			}
			const dimensions = Array.from({ length: rank.value }, (_, index) => {
				const size = sizes[index];
				const lower = lowerBounds[index];
				if (lower !== undefined) return size === undefined ? `${String(lower)}...` : `${String(lower)}...${String(lower + size - 1)}`;
				if (size !== undefined) return String(size);
				return rank.value === 1 ? "..." : "";
			});
			return {
				value: `[${dimensions.join(",")}]`,
				next
			};
		};
		currentPosition = (stack, base) => {
			const frame = stack.findLast(({ kind }) => kind !== "modifiers");
			if (frame === undefined) return base;
			if (frame.kind === "suffix") return frame.suffix === "*" ? "pointee" : "type";
			if (frame.kind === "list" && frame.signatureItems) return frame.items.length === 0 ? "return" : "parameter";
			return "type";
		};
		POSITION_ELEMENTS = new Map([
			[1, ["return", "pointee"]],
			[22, [
				"return",
				"parameter",
				"local"
			]],
			[16, [
				"return",
				"parameter",
				"local",
				"field"
			]]
		]);
		GENERIC_TYPE_DEFINITION_TABLES = MANAGED_CODED_INDEXES.TypeDefOrRef.tables.slice(0, 2);
		readTypeOperand = (blob, offset, layout, tables = MANAGED_CODED_INDEXES.TypeDefOrRef.tables) => {
			const token = readCompressed(blob, offset);
			if (layout !== undefined) {
				const decoded = decodeMetadataCodedIndex(token.value, MANAGED_CODED_INDEXES.TypeDefOrRef.bits, tables, layout.rowCounts);
				if (decoded.kind !== "valid") throw managedFailure("invalid-row", "signature", `TypeDefOrRefOrSpec operand 0x${token.value.toString(16)} is invalid: ${decoded.kind === "null" ? "type operand is null" : decoded.reason}`, offset);
				return {
					...token,
					coordinate: {
						table: decoded.table,
						row: decoded.row
					}
				};
			}
			const { table, row } = metadataCodedIndexCoordinate(token.value, MANAGED_CODED_INDEXES.TypeDefOrRef.bits, tables);
			return {
				...token,
				coordinate: {
					table,
					row
				}
			};
		};
		readTypeSignature = (blob, offset, base, { layout, operands, onElement, displayTypeName } = {}) => {
			const stack = [];
			const namedOperand = (kind, operand) => {
				const name = displayTypeName?.(operand, (stack.length + 1) * 2);
				const raw = `${kind}:${String(operand.value)}`;
				return name === undefined || name === null ? raw : `${raw} (${name})`;
			};
			let cursor = offset;
			let nominalGenericType = null;
			let pinned = false;
			for (;;) {
				let value;
				const kind = blob[cursor];
				if (kind === undefined) return malformedSignature("truncated type signature", cursor);
				onElement?.(kind);
				if (kind === 65) {
					const signature = stack.at(-1);
					if (signature?.kind !== "list" || !signature.signatureItems || !signature.vararg) throw managedFailure("unsupported-signature", "signature", "unsupported element type 0x41", cursor);
					if (signature.sentinelSeen || signature.remaining === 0) return malformedSignature("VARARG function pointer has an invalid sentinel position", cursor);
					signature.sentinelSeen = true;
					cursor += 1;
					if (blob[cursor] === undefined || blob[cursor] === 65) return malformedSignature("VARARG function pointer has adjacent sentinels", cursor);
					continue;
				}
				const positions = POSITION_ELEMENTS.get(kind);
				if (positions !== undefined && !positions.includes(currentPosition(stack, base))) return malformedSignature(`element type 0x${kind.toString(16)} is not valid in a ${currentPosition(stack, base)} position`, cursor);
				if (kind === 69) {
					if (base !== "local") throw managedFailure("unsupported-signature", "signature", "unsupported element type 0x45", cursor);
					if (pinned || stack.some(({ kind: frameKind }) => frameKind !== "modifiers")) return malformedSignature("PINNED is not valid in this type position", cursor);
					pinned = true;
					cursor += 1;
					continue;
				}
				const named = ELEMENT_TYPES.get(kind);
				if (named !== undefined) {
					value = named;
					cursor += 1;
				} else if (kind === 15 || kind === 16 || kind === 29) {
					const suffix = kind === 15 ? "*" : kind === 16 ? "&" : "[]";
					stack.push({
						kind: "suffix",
						suffix
					});
					cursor += 1;
				} else if (kind === 31 || kind === 32) {
					if (pinned && currentPosition(stack, base) === "local") return malformedSignature("custom modifier follows the LocalVarSig PINNED constraint", cursor);
					const token = readTypeOperand(blob, cursor + 1, layout);
					operands?.push({
						offset: cursor + 1,
						...token
					});
					const modifier = namedOperand(kind === 31 ? "modreq" : "modopt", token);
					const top = stack.at(-1);
					if (top?.kind === "modifiers") top.modifiers.push(modifier);
					else stack.push({
						kind: "modifiers",
						modifiers: [modifier]
					});
					cursor = token.next;
				} else if (kind === 17 || kind === 18) {
					const token = readTypeOperand(blob, cursor + 1, layout);
					operands?.push({
						offset: cursor + 1,
						...token
					});
					value = namedOperand(kind === 17 ? "valuetype" : "class", token);
					cursor = token.next;
				} else if (kind === 30 || kind === 19) {
					const variable = readCompressed(blob, cursor + 1);
					value = `${kind === 30 ? "mvar" : "var"}:${String(variable.value)}`;
					cursor = variable.next;
				} else if (kind === 22) {
					if (pinned && currentPosition(stack, base) === "local") return malformedSignature("TYPEDBYREF cannot have a LocalVarSig PINNED constraint", cursor);
					value = "typedbyref";
					cursor += 1;
				} else if (kind === 20) {
					stack.push({ kind: "array" });
					cursor += 1;
				} else if (kind === 21) {
					const generic = blob[cursor + 1];
					if (generic !== 17 && generic !== 18) return malformedSignature("generic instantiation does not name a class or value type", cursor + 1);
					const token = readTypeOperand(blob, cursor + 2, layout, GENERIC_TYPE_DEFINITION_TABLES);
					if (cursor === offset && (token.coordinate.table === 1 || token.coordinate.table === 2)) nominalGenericType = {
						table: token.coordinate.table,
						row: token.coordinate.row
					};
					operands?.push({
						offset: cursor + 2,
						...token
					});
					const argumentCount = readCompressed(blob, token.next);
					if (argumentCount.value === 0) return malformedSignature("generic instantiation has no type arguments", token.next);
					const head = namedOperand(generic === 17 ? "valuetype" : "class", token);
					stack.push({
						kind: "list",
						remaining: argumentCount.value,
						items: [],
						signatureItems: false,
						render: (items) => `${head}<${items.join(",")}>`
					});
					cursor = argumentCount.next;
				} else if (kind === 27) {
					const header = readMethodSignatureHeader(blob, cursor + 1, "function-pointer");
					const convention = callingConvention(header.first);
					const head = header.genericParameterCount === null ? convention : `${convention};${String(header.genericParameterCount)}`;
					stack.push({
						kind: "list",
						remaining: header.parameterCount + 1,
						items: [],
						signatureItems: true,
						vararg: (header.first & 15) === 5,
						sentinelSeen: false,
						render: ([returnType, ...parameters]) => `fnptr[${head}](${parameters.join(",")})->${returnType ?? ""}`
					});
					cursor = header.next;
				} else {
					throw managedFailure("unsupported-signature", "signature", `unsupported element type 0x${kind.toString(16)}`, cursor);
				}
				while (value !== undefined) {
					const top = stack.pop();
					if (top === undefined) return {
						value,
						next: cursor,
						nominalGenericType
					};
					if (top.kind === "suffix") value += top.suffix;
					else if (top.kind === "modifiers") value = `${value} ${top.modifiers.join(" ")}`;
					else if (top.kind === "array") {
						const shape = arrayShape(blob, cursor);
						value += shape.value;
						cursor = shape.next;
					} else {
						top.items.push(value);
						top.remaining -= 1;
						if (top.remaining === 0) value = top.render(top.items);
						else {
							value = undefined;
							stack.push(top);
						}
					}
				}
			}
		};
		signatureDecodeIssue = (cause) => {
			if (cause instanceof ManagedReaderFailure && (cause.issue.code === "invalid-blob" || cause.issue.code === "invalid-row" || cause.issue.code === "unsupported-signature")) return cause.issue;
			throw cause;
		};
		artifactSignatureIssue = (issue, scope, blobOffset) => ({
			...issue,
			scope,
			offset: issue.offset === null ? blobOffset : blobOffset + issue.offset
		});
		readLocalSignatureFacts = (layout, blob, { scope, blobOffset }, budget) => {
			budget.admitTransient(blob.length * 256, blobOffset);
			try {
				if (blob[0] !== 7) malformedSignature("StandAloneSig row does not contain a LocalVarSig", 0);
				const count = readCompressed(blob, 1);
				if (count.value === 0 || count.value > 65534) malformedSignature(`LocalVarSig local count ${String(count.value)} is outside the ECMA-335 range`, 1);
				let cursor = count.next;
				let contextDependent = false;
				for (let index = 0; index < count.value; index += 1) {
					const local = readTypeSignature(blob, cursor, "local", {
						layout,
						onElement: (kind) => {
							if ([
								17,
								18,
								19,
								21,
								30,
								31,
								32
							].includes(kind)) contextDependent = true;
						}
					});
					cursor = local.next;
				}
				if (cursor !== blob.length) malformedSignature("Trailing LocalVarSig data", cursor);
				return ok({
					raw_sha256: sha256Hex(blob),
					has_context_dependent_types: contextDependent
				});
			} catch (cause) {
				return err(artifactSignatureIssue(signatureDecodeIssue(cause), scope, blobOffset));
			}
		};
		CALLING_CONVENTION_NAMES = new Map([
			[0, "default"],
			[1, "c"],
			[2, "stdcall"],
			[3, "thiscall"],
			[4, "fastcall"],
			[5, "vararg"],
			[6, "field"],
			[9, "unmanaged"]
		]);
		callingConvention = (value) => {
			const base = value & 15;
			const flags = [
				(value & 32) === 0 ? null : "has-this",
				(value & 64) === 0 ? null : "explicit-this",
				(value & 16) === 0 ? null : "generic"
			].filter((flag) => flag !== null);
			const name = CALLING_CONVENTION_NAMES.get(base) ?? `unknown:${String(base)}`;
			return flags.length === 0 ? name : `${name} ${flags.join(" ")}`;
		};
		specSignatureFacts = (layout, blob, owner, typeName) => {
			const budget = managedDecodeBudget(layout);
			return budget.withTransientScope(() => {
				budget.admitTransient(blob.length * 256, owner.offset);
				try {
					let cursor = 0;
					let count = 1;
					if (owner.form === "instantiation") {
						if (blob[0] !== 10) malformedSignature("MethodSpec instantiation is not GENERICINST", 0);
						const header = readCompressed(blob, 1);
						if (header.value === 0) malformedSignature("MethodSpec instantiation has no type arguments", 1);
						count = header.value;
						cursor = header.next;
					}
					const types = [];
					const operands = [];
					let nominalGenericType = null;
					for (let index = 0; index < count; index += 1) {
						const type = readTypeSignature(blob, cursor, "type", {
							layout,
							operands
						});
						types.push(type.value);
						if (owner.form === "type") nominalGenericType = type.nominalGenericType;
						cursor = type.next;
					}
					if (cursor !== blob.length) malformedSignature("Trailing signature data", cursor);
					return {
						types,
						resolvedSha256: typeName === undefined ? null : resolvedSha256(blob, operands, typeName),
						nominalGenericType
					};
				} catch (cause) {
					const issue = signatureDecodeIssue(cause);
					throw managedFailure(issue.code, owner.scope, issue.detail, owner.offset);
				}
			});
		};
		decodeSignature = (blob, layout, operands = [], issueSink, scope = "signature", displayTypeName) => {
			const readType = (offset, position) => readTypeSignature(blob, offset, position, {
				operands,
				displayTypeName,
				...layout === undefined ? {} : { layout }
			});
			let kind = "unknown";
			try {
				if (blob.length === 0) throw managedFailure("invalid-blob", "signature", "empty signature", 0);
				const first = blob[0] ?? 0;
				if (first === 6) {
					kind = "field";
					const fieldType = readType(1, "field");
					return {
						kind: "field",
						parse_status: fieldType.next === blob.length ? "decoded" : "partial",
						calling_convention: callingConvention(first),
						generic_parameter_count: null,
						parameter_count: null,
						return_type: null,
						parameter_types: [],
						field_type: fieldType.value,
						issue: fieldType.next === blob.length ? null : "Trailing signature data"
					};
				}
				const header = readMethodSignatureHeader(blob, 0, "member");
				kind = "method";
				const returnType = readType(header.next, "return");
				let offset = returnType.next;
				const parameters = [];
				let sentinelSeen = false;
				for (let index = 0; index < header.parameterCount; index += 1) {
					if (blob[offset] === 65 && (first & 15) === 5) {
						if (sentinelSeen) malformedSignature("VARARG signature has an invalid sentinel position", offset);
						sentinelSeen = true;
						offset += 1;
						if (blob[offset] === undefined || blob[offset] === 65) malformedSignature("VARARG signature has adjacent sentinels", offset);
					}
					const parameter = readType(offset, "parameter");
					parameters.push(parameter.value);
					offset = parameter.next;
				}
				return {
					kind: "method",
					parse_status: offset === blob.length ? "decoded" : "partial",
					calling_convention: callingConvention(first),
					generic_parameter_count: header.genericParameterCount,
					parameter_count: header.parameterCount,
					return_type: returnType.value,
					parameter_types: parameters,
					field_type: null,
					issue: offset === blob.length ? null : "Trailing signature data"
				};
			} catch (cause) {
				const issue = signatureDecodeIssue(cause);
				if (issue.code === "invalid-row") issueSink?.({
					...issue,
					scope
				});
				return {
					kind: issue.code === "invalid-row" ? kind : "unknown",
					parse_status: issue.code === "unsupported-signature" ? "unsupported" : "malformed",
					calling_convention: null,
					generic_parameter_count: null,
					parameter_count: null,
					return_type: null,
					parameter_types: [],
					field_type: null,
					issue: issue.detail
				};
			}
		};
		methodValueTypeParameters = (blob, layout) => {
			try {
				const header = readMethodSignatureHeader(blob, 0, "member");
				let offset = readTypeSignature(blob, header.next, "return", { layout }).next;
				const parameters = [];
				let sentinelSeen = false;
				for (let index = 0; index < header.parameterCount; index += 1) {
					if (blob[offset] === 65 && (header.first & 15) === 5) {
						if (sentinelSeen) malformedSignature("VARARG signature has an invalid sentinel position", offset);
						sentinelSeen = true;
						offset += 1;
						if (blob[offset] === undefined || blob[offset] === 65) malformedSignature("VARARG signature has adjacent sentinels", offset);
					}
					const operands = [];
					const kinds = [];
					const parameter = readTypeSignature(blob, offset, "parameter", {
						layout,
						operands,
						onElement: (kind) => kinds.push(kind)
					});
					const type = kinds.filter((kind) => kind !== 31 && kind !== 32);
					const operand = operands.at(-1);
					parameters.push(type.length === 1 && type[0] === 17 && operand !== undefined ? {
						value: operand.value,
						coordinate: operand.coordinate
					} : null);
					offset = parameter.next;
				}
				if (offset !== blob.length) malformedSignature("Trailing signature data", offset);
				return ok(parameters);
			} catch (cause) {
				return err(signatureDecodeIssue(cause));
			}
		};
		methodGenericArity = (layout, blob) => {
			const budget = managedDecodeBudget(layout);
			return budget.withTransientScope(() => {
				budget.admitTransient(blob.length * 256, metadataBlobOffset(layout));
				return signatureGenericArity(decodeSignature(blob));
			});
		};
		signatureGenericArity = (decoded) => decoded.kind === "method" && decoded.parse_status === "decoded" ? decoded.generic_parameter_count ?? 0 : null;
		OPERAND_MARKER = Buffer.from([255]);
		resolvedSha256 = (blob, operands, typeName) => {
			const hash = createHash("sha256");
			let copied = 0;
			for (const operand of operands) {
				const name = typeName(operand);
				if (name === null) return null;
				hash.update(blob.subarray(copied, operand.offset));
				hash.update(OPERAND_MARKER);
				hash.update(name);
				copied = operand.next;
			}
			hash.update(blob.subarray(copied));
			return hash.digest("hex");
		};
		projectSignature = (blob, rawSha256, typeName, decoded, operands) => {
			return {
				raw_length: blob.length,
				raw_sha256: rawSha256 ?? sha256Hex(blob),
				resolved_sha256: decoded.kind === "unknown" || decoded.parse_status === "malformed" ? null : resolvedSha256(blob, operands, typeName),
				...decoded
			};
		};
		metadataSignature = (blob, { rawSha256, typeName, layout, issues, scope, blobOffset, expectedKind, displayTypeName }) => {
			const operands = [];
			let decoded = decodeSignature(blob, layout, operands, (issue) => issues.push(artifactSignatureIssue(issue, scope, blobOffset)), scope, displayTypeName);
			if (expectedKind !== undefined && decoded.kind !== "unknown" && decoded.kind !== expectedKind) {
				const detail = `Expected ${expectedKind} signature; decoded ${decoded.kind}${decoded.issue === null ? "" : `: ${decoded.issue}`}`;
				issues.push({
					code: "invalid-blob",
					scope,
					offset: null,
					detail
				});
				decoded = {
					...decoded,
					parse_status: "malformed",
					issue: detail
				};
			}
			return projectSignature(blob, rawSha256, typeName, decoded, operands);
		};
	})))();
}

// dist/domain/managed/managedMemberOwnership.js
var lookups, memberDeclaringTypeRowLookup;
function init_managedMemberOwnership() {
	return (init_managedMemberOwnership = __esmMin((() => {
		init_managedDecodeBudget();
		init_managedMemberPointers();
		init_managedReaderFailure();
		lookups = new WeakMap();
		memberDeclaringTypeRowLookup = (bytes, layout, table, facts) => {
			let byTable = lookups.get(facts);
			const cached = byTable?.get(table);
			if (cached instanceof ManagedReaderFailure) throw cached;
			if (cached !== undefined) return cached;
			if (byTable === undefined) {
				byTable = new Map();
				lookups.set(facts, byTable);
			}
			try {
				const positionOf = memberListRowLookup(bytes, layout, table);
				const positions = memberListTable(layout, table)?.rowCount ?? 0;
				const types = layout.table(2)?.rowCount ?? 0;
				managedDecodeBudget(layout).reserve((2 * positions + 3) * Uint32Array.BYTES_PER_ELEMENT + 256, layout.table(2)?.offset ?? null);
				const owners = new Uint32Array(positions + 1);
				const next = Uint32Array.from({ length: positions + 2 }, (_, p) => p);
				const unowned = (position) => {
					let root = position;
					while (next[root] !== root) root = next[root] ?? root;
					for (let p = position; p !== root;) {
						const following = next[p] ?? root;
						next[p] = root;
						p = following;
					}
					return root;
				};
				for (let row = 1; row <= types; row += 1) {
					const memberStart = table === 4 ? facts.entries[row - 1]?.field : facts.entries[row - 1]?.method;
					const start = memberStart?.start ?? null;
					const end = memberStart?.end ?? null;
					if (start !== null && end !== null) {
						const limit = Math.min(end, positions + 1);
						for (let p = unowned(Math.min(start, positions + 1)); p < limit; p = unowned(p + 1)) {
							owners[p] = row;
							next[p] = p + 1;
						}
					}
				}
				const definitions = layout.table(table)?.rowCount ?? 0;
				const lookup = (definition) => definition < 1 || definition > definitions ? 0 : owners[positionOf(definition)] ?? 0;
				byTable.set(table, lookup);
				return lookup;
			} catch (cause) {
				if (cause instanceof ManagedReaderFailure) byTable.set(table, cause);
				throw cause;
			}
		};
	})))();
}

export { MANAGED_CODED_INDEXES, ManagedRepresentationFailure, admitManagedProjection, decodeMetadataCodedIndex, fullName, init_managedByteRange, init_managedCliHeaderPrefix, init_managedDecodeBudget, init_managedMemberInspectorCore, init_managedMemberOwnership, init_managedMemberPointers, init_managedMemberReferenceRows, init_managedMetadataHeaps, init_managedMetadataLayout, init_managedTypeDefinitionRows, init_managedTypeNesting, isParsedTokenInstruction, managedDecodeBudget, memberDeclaringTypeRowLookup, memberListTable, memberTargetIdentity, metadataBlobOffset, metadataRowCursor, metadataRowOffset, metadataSignature, metadataToken, metadataTokenFact, methodGenericArity, methodValueTypeParameters, parseTypes, rangeFits, readLocalSignatureFacts, readManagedCliHeaderPrefix, readManagedCliMetadataLayout, readManagedCompressedUnsigned, readManagedMetadataLayout, readManagedTypeNesting, readMemberReferenceRowFacts, readMetadataBlob, readMetadataGuid, readMetadataString, readMetadataUserString, readRequiredMetadataName, readTypeDefinitionRowFacts, readTypeDefinitions, signatureGenericArity, specSignatureFacts, throwManagedReaderParseFailure, validatedMemberListStart };