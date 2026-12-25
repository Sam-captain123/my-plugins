import { t as __esmMin } from "./rolldown-runtime-2uK-DVrA.js";
import { c as err, l as init_result, u as ok } from "./errorMessage-B_Z4p8KG.js";
import { A as ParseFailureError, M as decodeLimit, P as init_parseFailure } from "./jsonValue-CgKR-vlZ.js";
import { U as init_sha256Hex, W as sha256Hex, a as init_jsonSerialization, t as JsonKeyEncoder } from "./jsonSerialization-6957i1gK.js";
import { createHash } from "node:crypto";

// dist/kernel/partitionPoint.js
var partitionPoint;
function init_partitionPoint() {
	return (init_partitionPoint = __esmMin((() => {
		partitionPoint = (length, before) => {
			let low = 0;
			let high = length;
			while (low < high) {
				const middle = low + Math.floor((high - low) / 2);
				if (before(middle)) low = middle + 1;
				else high = middle;
			}
			return low;
		};
	})))();
}

// dist/domain/virtualFileMapping.js
var lastAtOrBelow, resolveMappedFileOffset, spansOverlap;
function init_virtualFileMapping() {
	return (init_virtualFileMapping = __esmMin((() => {
		init_result();
		init_partitionPoint();
		lastAtOrBelow = (sorted, value) => {
			return partitionPoint(sorted.length, (middle) => sorted[middle] <= value) - 1;
		};
		resolveMappedFileOffset = (mappings, address, size, zeroFills = []) => {
			if (!Number.isSafeInteger(size) || size < 0) return err({
				reason: "invalid-size",
				message: "Virtual span size is invalid"
			});
			const spanBytes = BigInt(size);
			const end = address + spanBytes;
			const overlapsZeroFill = () => zeroFills.some(({ address: start, size: bytes }) => spansOverlap(address, spanBytes, start, bytes));
			const unmapped = () => err({
				reason: "unmapped",
				message: "Virtual address or string range is not file mapped",
				overlapsZeroFill: overlapsZeroFill()
			});
			let found;
			const covered = [];
			let whollyCovered = size === 0;
			for (const mapping of mappings) {
				const mappingEnd = mapping.address + BigInt(mapping.size);
				const start = address > mapping.address ? address : mapping.address;
				const overlapEnd = end < mappingEnd ? end : mappingEnd;
				if (size === 0 ? address < mapping.address || address > mappingEnd : start >= overlapEnd) continue;
				const origin = mapping.offset + Number(address - mapping.address);
				if (found !== undefined && found !== origin) return err({
					reason: "ambiguous",
					message: "Virtual span has ambiguous or noncontiguous file mappings"
				});
				found = origin;
				if (start === address && overlapEnd === end) whollyCovered = true;
				else if (!whollyCovered) covered.push({
					start,
					end: overlapEnd
				});
			}
			if (found === undefined) return unmapped();
			if (!whollyCovered) {
				covered.sort((left, right) => left.start < right.start ? -1 : left.start > right.start ? 1 : 0);
				let cursor = address;
				for (const span of covered) {
					if (span.start > cursor) return unmapped();
					if (span.end > cursor) cursor = span.end;
				}
				if (cursor < end) return unmapped();
			}
			if (overlapsZeroFill()) return err({
				reason: "ambiguous",
				message: "Virtual address has ambiguous file and zero-fill mappings"
			});
			return ok(found);
		};
		spansOverlap = (address, size, otherAddress, otherSize) => size > 0n && otherSize > 0n && address < otherAddress + otherSize && otherAddress < address + size;
	})))();
}

// dist/kernel/isSafeByteRange.js
var isSafeByteRange;
function init_isSafeByteRange() {
	return (init_isSafeByteRange = __esmMin((() => {
		isSafeByteRange = (offset, length) => Number.isSafeInteger(offset) && Number.isSafeInteger(length) && offset >= 0 && length >= 0;
	})))();
}

// dist/domain/binaryContainer.js
/** Reject a malformed native structure without more specific source facts. */
function rejectMalformedBinary(message) {
	throw new BinaryFormatFailure("malformed", message);
}
function* mappedStringReads(access, address, maximumBytes, mode) {
	const chunks = [];
	let length = 0;
	while (length <= maximumBytes) {
		const cursor = address + BigInt(length);
		const range = access.rangeAt(cursor, maximumBytes + 1 - length);
		const chunk = yield range;
		if (mode === "positional" && (chunk.length === 0 || chunk.length > range.size)) throw new BinaryFormatFailure("truncated", "Mapped string reader did not supply an admitted byte prefix");
		const advance = mode === "positional" ? chunk.length : range.size;
		const terminator = chunk.indexOf(0);
		access.offset(cursor, terminator < 0 ? advance : terminator + 1);
		if (terminator >= 0) {
			const tail = chunk.subarray(0, terminator);
			if (chunks.length === 0) return tail;
			chunks.push(tail);
			return Buffer.concat(chunks, length + terminator);
		}
		chunks.push(chunk);
		length += advance;
	}
	throw binaryStringReadLimit(maximumBytes);
}
var matchesMagic, hasElfMagic, hasXarMagic, BinaryFormatFailure, safeUnsignedBinaryNumber, exactBinaryNumber, BinaryMappingFailure, BinaryResourceFailure, DEFAULT_NATIVE_STRUCTURE_BYTES, NATIVE_STRUCTURE_LIMIT, nativeStructureFailure, isNativeStructureFailure, binaryResourceCeiling, binaryResourceAllowance, STRING_READ_LIMIT, binaryStringReadLimit, isBinaryStringReadLimit, isBinaryFormatOrStringLimitFailure, binaryReadFailureMessage, imageSectionHoldsInstructions, imageFileMappings, readUint16At, readInt32At, readUint32At, readUint64At, readInt64At, bufferView, BinaryReader, createBinaryReaderCache, requireBinaryTableBudget, declaredFileRange, mappedFileOffset, prefixReach, createFileMappingIndex, isZeroFilledSpan;
function init_binaryContainer() {
	return (init_binaryContainer = __esmMin((() => {
		init_virtualFileMapping();
		init_parseFailure();
		init_isSafeByteRange();
		matchesMagic = (prefix, magic) => prefix.length >= magic.length && magic.every((byte, index) => prefix[index] === byte);
		hasElfMagic = (bytes) => bytes.length >= 4 && bytes[0] === 127 && bytes[1] === 69 && bytes[2] === 76 && bytes[3] === 70;
		hasXarMagic = (bytes) => bytes.length >= 4 && bytes[0] === 120 && bytes[1] === 97 && bytes[2] === 114 && bytes[3] === 33;
		BinaryFormatFailure = class extends ParseFailureError {
			constructor(kind, message, facts = {}) {
				const { undecodedContent = false, format = "native-binary", extent, ...at } = facts;
				super(kind === "unsupported" ? {
					kind,
					format,
					detail: message,
					undecodedContent,
					...at
				} : kind === "truncated" && extent !== undefined ? {
					kind,
					format,
					detail: message,
					...at,
					extent
				} : {
					kind,
					format,
					detail: message,
					...at
				});
				this.name = "BinaryFormatFailure";
			}
			/** The image holds the metadata, in a form this reader cannot decode. */
			get undecodedContent() {
				return this.failure.kind === "unsupported" && this.failure.undecodedContent;
			}
		};
		safeUnsignedBinaryNumber = (value) => value < 0n || value > BigInt(Number.MAX_SAFE_INTEGER) ? null : Number(value);
		exactBinaryNumber = (value, label) => safeUnsignedBinaryNumber(value) ?? rejectMalformedBinary(`${label} exceeds exact host precision`);
		BinaryMappingFailure = class extends BinaryFormatFailure {
			reason;
			constructor(reason, message) {
				super("malformed", message);
				this.reason = reason;
			}
		};
		BinaryResourceFailure = class extends ParseFailureError {
			boundary;
			maximum_bytes;
			unit;
			/**
			* @param maximum_bytes The exceeded maximum, in `unit`. Despite its name,
			*   some producers count entries or values; `unit` says which, and is
			*   undefined when the producer has not named it.
			*/
			constructor(boundary, maximum_bytes, message, allowance = boundary, unit, required) {
				super({
					kind: "limit",
					format: "native-binary",
					detail: message,
					limit: {
						name: allowance,
						maximum: maximum_bytes,
						...required === undefined ? {} : { required }
					}
				});
				this.boundary = boundary;
				this.maximum_bytes = maximum_bytes;
				this.unit = unit;
				this.name = "BinaryResourceFailure";
			}
		};
		DEFAULT_NATIVE_STRUCTURE_BYTES = 16 * 1024 * 1024;
		NATIVE_STRUCTURE_LIMIT = "max_structure_bytes";
		nativeStructureFailure = (what, requiredBytes, maximumBytes) => new BinaryResourceFailure("structure", maximumBytes, `${what} requires ${String(requiredBytes)} bytes, above max_structure_bytes (${String(maximumBytes)})`, NATIVE_STRUCTURE_LIMIT, "bytes", requiredBytes);
		isNativeStructureFailure = (cause) => cause instanceof BinaryResourceFailure && cause.failure.limit.name === "max_structure_bytes";
		binaryResourceCeiling = (failure) => ({
			limit: failure.maximum_bytes,
			...failure.unit === undefined ? {} : { unit: failure.unit }
		});
		binaryResourceAllowance = (failure, allowances) => allowances.find((allowance) => allowance === failure.failure.limit.name) ?? null;
		STRING_READ_LIMIT = "string-read-bytes";
		binaryStringReadLimit = (maximumBytes) => decodeLimit("native-binary", `String termination was not established within its ${String(maximumBytes)}-byte read allowance`, {
			name: STRING_READ_LIMIT,
			maximum: maximumBytes
		});
		isBinaryStringReadLimit = (cause) => cause instanceof ParseFailureError && cause.failure.kind === "limit" && cause.failure.limit.name === STRING_READ_LIMIT;
		isBinaryFormatOrStringLimitFailure = (cause) => cause instanceof BinaryFormatFailure || isBinaryStringReadLimit(cause);
		binaryReadFailureMessage = (cause) => {
			if (isBinaryFormatOrStringLimitFailure(cause)) return cause.message;
			throw cause;
		};
		imageSectionHoldsInstructions = (section) => {
			switch (section.format) {
				case "elf": return (section.flags & 4n) !== 0n;
				case "pe": return (section.characteristics & 536870944) !== 0;
				case "macho": return (section.flags & 0x80000400) !== 0;
			}
		};
		imageFileMappings = (container) => container.pe_header_mapping === undefined ? container.mappings : [container.pe_header_mapping, ...container.mappings];
		readUint16At = (bytes, offset, little) => little ? bytes[offset] | bytes[offset + 1] << 8 : bytes[offset] << 8 | bytes[offset + 1];
		readInt32At = (bytes, offset, little) => little ? bytes[offset] | bytes[offset + 1] << 8 | bytes[offset + 2] << 16 | bytes[offset + 3] << 24 : bytes[offset] << 24 | bytes[offset + 1] << 16 | bytes[offset + 2] << 8 | bytes[offset + 3];
		readUint32At = (bytes, offset, little) => readInt32At(bytes, offset, little) >>> 0;
		readUint64At = (bytes, offset, little) => {
			const lo = readUint32At(bytes, little ? offset : offset + 4, little);
			const hi = readUint32At(bytes, little ? offset + 4 : offset, little);
			return BigInt(hi) << 32n | BigInt(lo);
		};
		readInt64At = (bytes, offset, little) => BigInt.asIntN(64, readUint64At(bytes, offset, little));
		bufferView = (bytes) => Buffer.isBuffer(bytes) ? bytes : Buffer.from(bytes.buffer, bytes.byteOffset, bytes.byteLength);
		BinaryReader = class BinaryReader {
			bytes;
			little;
			format;
			/** Wrap exactly this byte span without copying. */
			static fromView(bytes, little, format) {
				return new BinaryReader(Buffer.from(bytes.buffer, bytes.byteOffset, bytes.byteLength), little, format);
			}
			constructor(bytes, little, format) {
				this.bytes = bytes;
				this.little = little;
				this.format = format;
			}
			#checkRange(offset, size, label) {
				if (!isSafeByteRange(offset, size) || offset > this.bytes.length) throw new BinaryFormatFailure("malformed", `${label} range is truncated or outside the file`, {
					format: this.format,
					field: label,
					...Number.isSafeInteger(offset) ? { offset } : {}
				});
				if (size > this.bytes.length - offset) throw new BinaryFormatFailure("truncated", `${label} range is truncated or outside the file`, {
					format: this.format,
					offset,
					field: label
				});
			}
			range(offset, size, label) {
				this.#checkRange(offset, size, label);
				return this.bytes.subarray(offset, offset + size);
			}
			u8(offset) {
				this.#checkRange(offset, 1, "8-bit field");
				return this.bytes.readUInt8(offset);
			}
			i8(offset) {
				this.#checkRange(offset, 1, "8-bit field");
				return this.bytes.readInt8(offset);
			}
			u16(offset) {
				this.#checkRange(offset, 2, "16-bit field");
				return this.little ? this.bytes.readUInt16LE(offset) : this.bytes.readUInt16BE(offset);
			}
			i16(offset) {
				this.#checkRange(offset, 2, "16-bit field");
				return this.little ? this.bytes.readInt16LE(offset) : this.bytes.readInt16BE(offset);
			}
			u32(offset) {
				this.#checkRange(offset, 4, "32-bit field");
				return this.little ? this.bytes.readUInt32LE(offset) : this.bytes.readUInt32BE(offset);
			}
			i32(offset) {
				this.#checkRange(offset, 4, "32-bit field");
				return this.little ? this.bytes.readInt32LE(offset) : this.bytes.readInt32BE(offset);
			}
			i64(offset) {
				this.#checkRange(offset, 8, "64-bit field");
				return this.little ? this.bytes.readBigInt64LE(offset) : this.bytes.readBigInt64BE(offset);
			}
			f32(offset) {
				this.#checkRange(offset, 4, "32-bit field");
				return this.little ? this.bytes.readFloatLE(offset) : this.bytes.readFloatBE(offset);
			}
			f64(offset) {
				this.#checkRange(offset, 8, "64-bit field");
				return this.little ? this.bytes.readDoubleLE(offset) : this.bytes.readDoubleBE(offset);
			}
			word(offset, bits) {
				if (bits === 32) return BigInt(this.u32(offset));
				this.#checkRange(offset, 8, "64-bit field");
				return this.little ? this.bytes.readBigUInt64LE(offset) : this.bytes.readBigUInt64BE(offset);
			}
			fileRange(offset, size, label) {
				const length = BigInt(this.bytes.length);
				if (offset < 0n || offset > length) throw new BinaryFormatFailure("malformed", `${label} range is outside the file`, {
					format: this.format,
					field: label,
					...offset >= BigInt(Number.MIN_SAFE_INTEGER) && offset <= BigInt(Number.MAX_SAFE_INTEGER) ? { offset: Number(offset) } : {}
				});
				if (size > length - offset) throw new BinaryFormatFailure("truncated", `${label} range is outside the file`, {
					format: this.format,
					offset: Number(offset),
					field: label
				});
				const result = {
					address: 0n,
					offset: Number(offset),
					size: Number(size)
				};
				this.range(result.offset, result.size, label);
				return result;
			}
			table(offset, count, width, label, structureBytes = DEFAULT_NATIVE_STRUCTURE_BYTES) {
				const size = BigInt(count) * BigInt(width);
				const range = this.fileRange(offset, size, label);
				requireBinaryTableBudget(size, label, structureBytes);
				return range.offset;
			}
		};
		createBinaryReaderCache = (little, format) => {
			const readers = new WeakMap();
			return (bytes) => {
				let reader = readers.get(bytes);
				if (reader === undefined) {
					reader = new BinaryReader(bufferView(bytes), little, format);
					readers.set(bytes, reader);
				}
				return reader;
			};
		};
		requireBinaryTableBudget = (size, label, structureBytes = DEFAULT_NATIVE_STRUCTURE_BYTES) => {
			if (size > BigInt(structureBytes)) throw nativeStructureFailure(label, size, structureBytes);
		};
		declaredFileRange = (fileBytes, offset, size) => {
			if (offset < 0n || size < 0n || offset > BigInt(Number.MAX_SAFE_INTEGER) || size > BigInt(Number.MAX_SAFE_INTEGER) || offset > BigInt(fileBytes) || size > BigInt(fileBytes) - offset) return {
				offset: 0,
				size: 0,
				file_backed: false
			};
			return {
				offset: Number(offset),
				size: Number(size),
				file_backed: size > 0n
			};
		};
		mappedFileOffset = (mappings, address, size, zeroFills = []) => {
			const mapped = resolveMappedFileOffset(mappings, address, size, zeroFills);
			if (mapped.ok) return mapped.value;
			const { reason, message } = mapped.error;
			if (reason === "invalid-size") throw new BinaryFormatFailure("malformed", message);
			throw new BinaryMappingFailure(reason, message);
		};
		prefixReach = (spans) => {
			const sorted = [...spans].sort((left, right) => left.start < right.start ? -1 : left.start > right.start ? 1 : 0);
			const starts = [];
			const reach = [];
			let furthest = -1n;
			for (const span of sorted) {
				if (span.end > furthest) furthest = span.end;
				starts.push(span.start);
				reach.push(furthest);
			}
			return {
				starts,
				reach
			};
		};
		createFileMappingIndex = (mappings, zeroFills = []) => {
			const backed = mappings.filter((mapping) => mapping.size > 0).map((mapping) => ({
				start: mapping.address,
				end: mapping.address + BigInt(mapping.size),
				translation: BigInt(mapping.offset) - mapping.address
			}));
			const zeroFilled = prefixReach(zeroFills.filter((zeroFill) => zeroFill.size > 0n).map((zeroFill) => ({
				start: zeroFill.address,
				end: zeroFill.address + zeroFill.size
			})));
			const events = new Map();
			const event = (at) => {
				let entry = events.get(at);
				if (entry === undefined) {
					entry = {
						add: [],
						remove: []
					};
					events.set(at, entry);
				}
				return entry;
			};
			for (const span of backed) {
				event(span.start).add.push(span.translation);
				event(span.end).remove.push(span.translation);
			}
			const boundaries = [...events.keys()].sort((left, right) => left < right ? -1 : left > right ? 1 : 0);
			const active = new Map();
			const translations = [];
			for (const boundary of boundaries) {
				const entry = events.get(boundary);
				for (const translation of entry?.remove ?? []) {
					const count = (active.get(translation) ?? 0) - 1;
					if (count === 0) active.delete(translation);
					else active.set(translation, count);
				}
				for (const translation of entry?.add ?? []) active.set(translation, (active.get(translation) ?? 0) + 1);
				translations.push(active.size === 0 ? undefined : active.size === 1 ? active.keys().next().value : null);
			}
			const runEnd = boundaries.map(() => 0n);
			for (let index = boundaries.length - 1; index >= 0; index--) {
				const next = boundaries[index + 1];
				const translation = translations[index];
				runEnd[index] = next === undefined ? boundaries[index] : translation !== null && translation !== undefined && translations[index + 1] === translation ? runEnd[index + 1] : next;
			}
			const ambiguousPrefix = [0];
			const previousMapped = [];
			const nextMapped = [];
			const translationRuns = [];
			let previous = -1;
			let run = 0;
			let previousTranslation;
			for (const [index, translation] of translations.entries()) {
				ambiguousPrefix.push((ambiguousPrefix[index] ?? 0) + (translation === null ? 1 : 0));
				if (typeof translation === "bigint") {
					if (translation !== previousTranslation) run += 1;
					previousTranslation = translation;
					previous = index;
				}
				previousMapped.push(previous);
				translationRuns.push(run);
			}
			let next = translations.length;
			for (let index = translations.length - 1; index >= 0; index--) {
				if (typeof translations[index] === "bigint") next = index;
				nextMapped[index] = next;
			}
			const tryOffset = (address, size) => {
				if (!Number.isSafeInteger(size) || size <= 0) return mappedFileOffset(mappings, address, size, zeroFills);
				const end = address + BigInt(size);
				const interval = lastAtOrBelow(boundaries, address);
				const lower = Math.max(0, interval);
				const upper = lastAtOrBelow(boundaries, end - 1n);
				const first = nextMapped[lower] ?? translations.length;
				const last = previousMapped[upper] ?? -1;
				if ((ambiguousPrefix[upper + 1] ?? 0) - (ambiguousPrefix[lower] ?? 0) > 0 || first <= upper && last >= lower && translationRuns[first] !== translationRuns[last]) throw new BinaryMappingFailure("ambiguous", "Virtual span has ambiguous or noncontiguous file mappings");
				const translation = translations[interval];
				if (typeof translation !== "bigint" || runEnd[interval] < end) return undefined;
				const zeroFill = lastAtOrBelow(zeroFilled.starts, end - 1n);
				if (zeroFill >= 0 && zeroFilled.reach[zeroFill] > address) throw new BinaryMappingFailure("ambiguous", "Virtual address has ambiguous file and zero-fill mappings");
				return Number(address + translation);
			};
			const offset = (address, size) => {
				const resolved = tryOffset(address, size);
				if (resolved === undefined) throw new BinaryMappingFailure("unmapped", "Virtual address or string range is not file mapped");
				return resolved;
			};
			const prefix = (address, maximumBytes) => {
				if (!Number.isSafeInteger(maximumBytes) || maximumBytes < 1) return null;
				const interval = lastAtOrBelow(boundaries, address);
				const translation = translations[interval];
				if (typeof translation !== "bigint") return null;
				const zeroFill = lastAtOrBelow(zeroFilled.starts, address);
				if (zeroFill >= 0 && zeroFilled.reach[zeroFill] > address) return null;
				const mappingEnd = runEnd[interval];
				const zeroFillStart = zeroFilled.starts[zeroFill + 1];
				const backingEnd = zeroFillStart !== undefined && zeroFillStart < mappingEnd ? zeroFillStart : mappingEnd;
				const limit = address + BigInt(maximumBytes);
				const end = backingEnd < limit ? backingEnd : limit;
				return {
					address,
					offset: Number(address + translation),
					size: Number(end - address)
				};
			};
			const access = {
				offset,
				rangeAt: (address, maximum) => {
					const start = offset(address, 1);
					const interval = lastAtOrBelow(boundaries, address);
					return {
						offset: start,
						size: Math.min(maximum, Number(runEnd[interval] - address))
					};
				}
			};
			return {
				offset,
				tryOffset,
				prefix,
				readCString(bytes, address, maximumBytes) {
					const reads = mappedStringReads(access, address, maximumBytes, "buffered");
					let step = reads.next();
					while (!step.done) {
						const { offset, size } = step.value;
						step = reads.next(bytes.subarray(offset, offset + size));
					}
					return step.value;
				},
				async readCStringFromReader(readPrefix, address, maximumBytes) {
					const reads = mappedStringReads(access, address, maximumBytes, "positional");
					let step = reads.next();
					while (!step.done) {
						const { offset, size } = step.value;
						step = reads.next(await readPrefix(offset, size));
					}
					return step.value;
				}
			};
		};
		isZeroFilledSpan = (mappings, zeroFills, address, size) => {
			const bytes = BigInt(size);
			if (!zeroFills.some((mapping) => address >= mapping.address && address + bytes <= mapping.address + mapping.size)) return false;
			for (const mapping of mappings) {
				if (spansOverlap(address, bytes, mapping.address, BigInt(mapping.size))) throw new BinaryMappingFailure("ambiguous", "Virtual address has ambiguous file and zero-fill mappings");
			}
			return true;
		};
	})))();
}

// dist/domain/zip/zipCentralHeader.js
var ZIP_CENTRAL_HEADER, readZipCentralExtent;
function init_zipCentralHeader() {
	return (init_zipCentralHeader = __esmMin((() => {
		init_result();
		ZIP_CENTRAL_HEADER = {
			signature: 33639248,
			bytes: 46,
			compressedSizeOffset: 20,
			uncompressedSizeOffset: 24,
			nameBytesOffset: 28,
			extraBytesOffset: 30,
			commentBytesOffset: 32,
			localHeaderOffset: 42
		};
		readZipCentralExtent = (reader, at, end) => {
			const layout = ZIP_CENTRAL_HEADER;
			const name = at + layout.bytes;
			if (at < 0 || name > end || name > reader.bytes.length) return err({
				kind: "fixed-fields",
				offset: at
			});
			if (reader.u32(at) !== layout.signature) return err({
				kind: "signature",
				offset: at
			});
			const extra = name + reader.u16(at + layout.nameBytesOffset);
			if (extra > end) return err({
				kind: "name",
				offset: name
			});
			const comment = extra + reader.u16(at + layout.extraBytesOffset);
			const next = comment + reader.u16(at + layout.commentBytesOffset);
			if (next > end) return err({
				kind: "extra-or-comment",
				offset: extra
			});
			return ok({
				name,
				extra,
				comment,
				next
			});
		};
	})))();
}

// dist/domain/zip/zipLocalHeader.js
var ZIP_LOCAL_HEADER_BYTES, ZIP_LOCAL_HEADER_SIGNATURE, zipLocalDataOffset;
function init_zipLocalHeader() {
	return (init_zipLocalHeader = __esmMin((() => {
		ZIP_LOCAL_HEADER_BYTES = 30;
		ZIP_LOCAL_HEADER_SIGNATURE = 67324752;
		zipLocalDataOffset = (header, offset) => header.bytes.length >= 30 && header.u32(0) === 67324752 ? offset + 30 + header.u16(26) + header.u16(28) : undefined;
	})))();
}

// dist/domain/zip/zipExtraFields.js
var ZIP_EXTRA_FIELD, lastZipExtraField;
function init_zipExtraFields() {
	return (init_zipExtraFields = __esmMin((() => {
		init_result();
		ZIP_EXTRA_FIELD = {
			headerBytes: 4,
			idOffset: 0,
			sizeOffset: 2,
			zip64: 1,
			unicodePath: 28789
		};
		lastZipExtraField = (reader, start, end, kind) => {
			let selected;
			for (let at = start; at + ZIP_EXTRA_FIELD.headerBytes <= end;) {
				const payload = at + ZIP_EXTRA_FIELD.headerBytes;
				const next = payload + reader.u16(at + ZIP_EXTRA_FIELD.sizeOffset);
				if (next > end) return err("overrun");
				if (reader.u16(at + ZIP_EXTRA_FIELD.idOffset) === kind) selected = {
					start: payload,
					end: next
				};
				at = next;
			}
			return ok(selected);
		};
	})))();
}

// dist/domain/zipEndOfCentralDirectory.js
/**
* Observe complete classic records whose declared comment ends this window,
* latest first. Candidate recognition does not establish directory validity,
* ambiguity policy, disk support, or the meaning of Zip64 sentinel fields.
*/
function* zipEndOfCentralDirectoryCandidates(bytes) {
	const earliest = Math.max(0, bytes.byteLength - 22 - ZIP_MAX_COMMENT_BYTES);
	const tail = Buffer.from(bytes.buffer, bytes.byteOffset + earliest, bytes.byteLength - earliest);
	const reader = new BinaryReader(tail, true, "zip");
	for (let searchFrom = tail.length - 22; searchFrom >= 0;) {
		const offset = tail.lastIndexOf(EOCD_SIGNATURE, searchFrom);
		if (offset < 0) break;
		searchFrom = offset - 1;
		const commentLength = reader.u16(offset + 20);
		if (offset + 22 + commentLength !== tail.length) continue;
		yield {
			offset: earliest + offset,
			disk: reader.u16(offset + ZIP_CLASSIC_DISK_OFFSETS.disk),
			directoryDisk: reader.u16(offset + ZIP_CLASSIC_DISK_OFFSETS.directoryDisk),
			entriesOnDisk: reader.u16(offset + 8),
			totalEntries: reader.u16(offset + 10),
			directorySize: reader.u32(offset + 12),
			directoryOffset: reader.u32(offset + 16),
			commentLength
		};
	}
}
var ZIP_EOCD_BYTES, ZIP_MAX_COMMENT_BYTES, ZIP_CLASSIC_DIRECTORY_LIMITS, ZIP64_END, ZIP64_LOCATOR, zip64EndRecordOffsets, readZip64Locator, readZip64DirectoryRecord, EOCD_SIGNATURE, ZIP_CLASSIC_DISK_OFFSETS, ZIP_SINGLE_VOLUME, zipEndUsesSingleVolume, zip64LocatorUsesSingleVolume, zip64EndUsesSingleVolume;
function init_zipEndOfCentralDirectory() {
	return (init_zipEndOfCentralDirectory = __esmMin((() => {
		init_binaryContainer();
		init_result();
		ZIP_EOCD_BYTES = 22;
		ZIP_MAX_COMMENT_BYTES = 65535;
		ZIP_CLASSIC_DIRECTORY_LIMITS = {
			count: 65535,
			size: 0xffffffff,
			offset: 0xffffffff
		};
		ZIP64_END = {
			signature: 0x6064b50,
			fixedBytes: 56,
			sizePrefixBytes: 12,
			sizeOffset: 4,
			diskOffset: 16,
			directoryDiskOffset: 20,
			entriesOnDiskOffset: 24,
			totalEntriesOffset: 32,
			directorySizeOffset: 40,
			directoryOffset: 48
		};
		ZIP64_LOCATOR = {
			signature: 0x7064b50,
			bytes: 20,
			diskOffset: 4,
			recordOffset: 8,
			totalDisksOffset: 16
		};
		zip64EndRecordOffsets = (declared, locator) => {
			const fallback = locator - ZIP64_END.fixedBytes;
			return [declared <= BigInt(fallback) ? Number(declared) : -1, fallback];
		};
		readZip64Locator = (reader, offset) => {
			if (offset < 0 || offset + ZIP64_LOCATOR.bytes > reader.bytes.length || reader.u32(offset) !== ZIP64_LOCATOR.signature) return undefined;
			return {
				disk: reader.u32(offset + ZIP64_LOCATOR.diskOffset),
				totalDisks: reader.u32(offset + ZIP64_LOCATOR.totalDisksOffset),
				recordOffset: reader.word(offset + ZIP64_LOCATOR.recordOffset, 64)
			};
		};
		readZip64DirectoryRecord = (reader, offset, limit) => {
			const room = limit - offset;
			if (offset < 0 || Math.min(room, reader.bytes.length - offset) < ZIP64_END.fixedBytes) return err("fixed-fields");
			if (reader.u32(offset) !== ZIP64_END.signature) return err("signature");
			const bodyBytes = reader.word(offset + ZIP64_END.sizeOffset, 64);
			if (bodyBytes < BigInt(ZIP64_END.fixedBytes - ZIP64_END.sizePrefixBytes) || bodyBytes > BigInt(room - ZIP64_END.sizePrefixBytes)) return err("size");
			return ok({
				end: offset + ZIP64_END.sizePrefixBytes + Number(bodyBytes),
				disk: reader.u32(offset + ZIP64_END.diskOffset),
				directoryDisk: reader.u32(offset + ZIP64_END.directoryDiskOffset),
				entriesOnDisk: reader.word(offset + ZIP64_END.entriesOnDiskOffset, 64),
				totalEntries: reader.word(offset + ZIP64_END.totalEntriesOffset, 64),
				directorySize: reader.word(offset + ZIP64_END.directorySizeOffset, 64),
				directoryOffset: reader.word(offset + ZIP64_END.directoryOffset, 64)
			});
		};
		EOCD_SIGNATURE = Buffer.from([
			80,
			75,
			5,
			6
		]);
		ZIP_CLASSIC_DISK_OFFSETS = {
			disk: 4,
			directoryDisk: 6
		};
		ZIP_SINGLE_VOLUME = {
			classic: [0],
			zip64Classic: [0, 65535],
			zip64Locator: [[ZIP64_LOCATOR.diskOffset, 0], [ZIP64_LOCATOR.totalDisksOffset, 1]],
			zip64End: [[ZIP64_END.diskOffset, 0], [ZIP64_END.directoryDiskOffset, 0]]
		};
		zipEndUsesSingleVolume = ({ disk, directoryDisk }, layout = "classic") => {
			const allowed = ZIP_SINGLE_VOLUME[layout];
			return allowed.includes(disk) && allowed.includes(directoryDisk);
		};
		zip64LocatorUsesSingleVolume = ({ disk, totalDisks }) => disk === ZIP_SINGLE_VOLUME.zip64Locator[0][1] && totalDisks === ZIP_SINGLE_VOLUME.zip64Locator[1][1];
		zip64EndUsesSingleVolume = ({ disk, directoryDisk }) => disk === ZIP_SINGLE_VOLUME.zip64End[0][1] && directoryDisk === ZIP_SINGLE_VOLUME.zip64End[1][1];
	})))();
}

// dist/domain/canonicalDigest.js
var digestCanonicalValue, prefixedCanonicalId, serializeCanonicalValue, canonicalJsonSerializer, CanonicalDigestError, emitCanonical;
function init_canonicalDigest() {
	return (init_canonicalDigest = __esmMin((() => {
		init_jsonSerialization();
		init_sha256Hex();
		digestCanonicalValue = (value, context = "Comparison") => {
			if (typeof value === "number" && !Number.isFinite(value)) throw new CanonicalDigestError(Number.isNaN(value) ? "nan" : "infinity");
			if (value === null || typeof value !== "object") {
				const encoded = JSON.stringify(value);
				if (encoded === undefined) throw new TypeError(`${context} could not canonicalize data`);
				return sha256Hex(encoded);
			}
			const hash = createHash("sha256");
			let buffered = "";
			const flush = () => {
				if (buffered.length === 0) return;
				hash.update(buffered);
				buffered = "";
			};
			const emit = (part) => {
				if (part.length >= 8192) {
					flush();
					hash.update(part);
					return;
				}
				buffered += part;
				if (buffered.length >= 8192) flush();
			};
			const encoded = emitCanonical(value, emit, new Set());
			if (!encoded) throw new TypeError(`${context} could not canonicalize data`);
			flush();
			return hash.digest("hex");
		};
		prefixedCanonicalId = (prefix, facts) => `${prefix}_${digestCanonicalValue(facts)}`;
		serializeCanonicalValue = (value) => {
			let text = "";
			const encoded = emitCanonical(value, (part) => {
				text += part;
			}, new Set());
			return encoded ? text : undefined;
		};
		canonicalJsonSerializer = (failureMessage) => (value) => {
			const text = serializeCanonicalValue(value);
			if (text === undefined) throw new TypeError(failureMessage);
			return text;
		};
		CanonicalDigestError = class extends Error {
			code;
			_tag = "CanonicalDigestError";
			constructor(code) {
				super({
					nan: "NaN is not allowed",
					infinity: "Infinity is not allowed",
					circular: "Circular reference detected"
				}[code]);
				this.code = code;
				this.name = "CanonicalDigestError";
			}
		};
		emitCanonical = (value, emit, ancestors, rowKeys) => {
			if (typeof value === "number" && !Number.isFinite(value)) throw new CanonicalDigestError(Number.isNaN(value) ? "nan" : "infinity");
			if (value === null || typeof value !== "object") {
				const encoded = JSON.stringify(value);
				if (encoded === undefined) return false;
				emit(encoded);
				return true;
			}
			if (ancestors.has(value)) throw new CanonicalDigestError("circular");
			ancestors.add(value);
			try {
				if ("toJSON" in value && typeof value.toJSON === "function") {
					const normalized = value.toJSON();
					return emitCanonical(normalized, emit, ancestors, rowKeys);
				}
				if (Array.isArray(value)) {
					emit("[");
					const length = value.length;
					let keys = rowKeys;
					for (let index = 0; index < length; index += 1) {
						if (index > 0) emit(",");
						if (!(index in value)) continue;
						const item = value[index];
						if (keys === undefined && length > 1 && item !== null && typeof item === "object") keys = new JsonKeyEncoder();
						emitCanonical(item === undefined || typeof item === "symbol" ? null : item, emit, ancestors, keys);
					}
					emit("]");
				} else {
					emit("{");
					let first = true;
					const record = value;
					const keys = Object.keys(record);
					if (keys.length === 2) {
						if (keys[0] > keys[1]) {
							const firstKey = keys[0];
							keys[0] = keys[1];
							keys[1] = firstKey;
						}
					} else if (keys.length > 2) {
						keys.sort();
					}
					for (let index = 0; index < keys.length; index += 1) {
						const key = keys[index];
						if (record[key] === undefined || typeof record[key] === "symbol") continue;
						const item = record[key];
						if (!first) emit(",");
						first = false;
						emit(rowKeys?.encode(key) ?? JSON.stringify(key));
						emit(":");
						if (!emitCanonical(item, emit, ancestors, rowKeys)) emit("undefined");
					}
					emit("}");
				}
				return true;
			} finally {
				ancestors.delete(value);
			}
		};
	})))();
}

// dist/domain/hexLiteral.js
var hexLiteral;
function init_hexLiteral() {
	return (init_hexLiteral = __esmMin((() => {
		hexLiteral = (value) => `0x${value.toString(16)}`;
	})))();
}

export { isBinaryStringReadLimit as $, init_zipCentralHeader as A, binaryResourceCeiling as B, ZIP_EXTRA_FIELD as C, init_zipLocalHeader as D, ZIP_LOCAL_HEADER_SIGNATURE as E, BinaryResourceFailure as F, declaredFileRange as G, bufferView as H, DEFAULT_NATIVE_STRUCTURE_BYTES as I, hasXarMagic as J, exactBinaryNumber as K, NATIVE_STRUCTURE_LIMIT as L, BinaryFormatFailure as M, BinaryMappingFailure as N, zipLocalDataOffset as O, BinaryReader as P, isBinaryFormatOrStringLimitFailure as Q, binaryReadFailureMessage as R, zipEndUsesSingleVolume as S, lastZipExtraField as T, createBinaryReaderCache as U, binaryStringReadLimit as V, createFileMappingIndex as W, imageSectionHoldsInstructions as X, imageFileMappings as Y, init_binaryContainer as Z, readZip64Locator as _, resolveMappedFileOffset as _t, digestCanonicalValue as a, readInt32At as at, zip64LocatorUsesSingleVolume as b, serializeCanonicalValue as c, readUint32At as ct, ZIP_CLASSIC_DIRECTORY_LIMITS as d, requireBinaryTableBudget as dt, isNativeStructureFailure as et, ZIP_CLASSIC_DISK_OFFSETS as f, safeUnsignedBinaryNumber as ft, readZip64DirectoryRecord as g, lastAtOrBelow as gt, init_zipEndOfCentralDirectory as h, init_virtualFileMapping as ht, canonicalJsonSerializer as i, nativeStructureFailure as it, readZipCentralExtent as j, ZIP_CENTRAL_HEADER as k, ZIP64_END as l, readUint64At as lt, ZIP_SINGLE_VOLUME as m, isSafeByteRange as mt, init_hexLiteral as n, mappedFileOffset as nt, init_canonicalDigest as o, readInt64At as ot, ZIP_MAX_COMMENT_BYTES as p, init_isSafeByteRange as pt, hasElfMagic as q, CanonicalDigestError as r, matchesMagic as rt, prefixedCanonicalId as s, readUint16At as st, hexLiteral as t, isZeroFilledSpan as tt, ZIP64_LOCATOR as u, rejectMalformedBinary as ut, zip64EndRecordOffsets as v, init_partitionPoint as vt, init_zipExtraFields as w, zipEndOfCentralDirectoryCandidates as x, zip64EndUsesSingleVolume as y, partitionPoint as yt, binaryResourceAllowance as z };