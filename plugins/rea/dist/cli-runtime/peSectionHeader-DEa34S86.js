import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { HOST_PLATFORM, JsonKeyEncoder, ParseFailureError, ProviderAdapterError, ProviderCleanupError, analysisErrorUserMessage, artifactIntegrityPairOf, asRecord, childFailureDiagnostics, composedCallerGuidance, decodeLimit, init_HostPlatform, init_analysisErrorPresentation, init_analysisErrorProjection, init_artifactIntegrity, init_isRecord, init_jsonSerialization, init_jsonValue, init_parseFailure, init_providerAdapterError, init_providerCleanupError, init_safeJson, init_sha256Hex, init_strictUtf8, isStrictUtf8, ownedJsonValueSchema, safeParseJson, sha256Hex } from "./cliOutput-BEhRRYpR.js";
import { err, init_result, ok } from "./cliBuiltinArguments-0yBMiUKC.js";
import { posix, win32 } from "node:path";
import { createHash } from "node:crypto";
import { compareNumber, isInteger, isSafeNumber } from "lossless-json";

// dist/filesystem/callerPath.js
var isQualifiedCallerPath, hasParentTraversal, appendCallerPath, absoluteCallerPath, absoluteCallerSelection;
function init_callerPath() {
	return (init_callerPath = __esmMin((() => {
		init_HostPlatform();
		isQualifiedCallerPath = (path, platform = HOST_PLATFORM.platform) => platform === "win32" ? win32.isAbsolute(path) && win32.parse(path).root.length > 1 : posix.isAbsolute(path);
		hasParentTraversal = (path) => path.split("/").includes("..");
		appendCallerPath = (parent, child, platform = HOST_PLATFORM.platform) => platform === "win32" ? win32.join(parent, child) : parent === "" ? child : `${parent.endsWith("/") ? parent : `${parent}/`}${child}`;
		absoluteCallerPath = (path, { cwd, platform = HOST_PLATFORM.platform } = {}) => {
			if (platform === "win32") return win32.resolve(cwd ?? process.cwd(), path);
			if (!posix.isAbsolute(path)) {
				const selectedCwd = cwd ?? process.cwd();
				if (cwd === undefined && !posix.isAbsolute(selectedCwd)) throw new TypeError(`Cannot resolve ${path} with POSIX semantics from the non-POSIX working directory ${selectedCwd}`);
				const base = posix.isAbsolute(selectedCwd) ? selectedCwd : absoluteCallerPath(selectedCwd, { platform });
				return absoluteCallerPath(`${base}/${path}`, { platform });
			}
			const segments = path.split("/").filter((segment) => segment !== "" && segment !== ".");
			const directory = /\/\.?$/u.test(path) && segments.length > 0;
			return `/${segments.join("/")}${directory ? "/" : ""}`;
		};
		absoluteCallerSelection = (path, platform = HOST_PLATFORM.platform) => {
			if (path === "" || isQualifiedCallerPath(path, platform)) return path;
			try {
				const resolved = absoluteCallerPath(path, { platform });
				return isQualifiedCallerPath(resolved, platform) ? resolved : path;
			} catch {
				return path;
			}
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

// dist/kernel/reportedSystemCode.js
var readStringCode, reportedSystemCode, systemCodeFromError;
function init_reportedSystemCode() {
	return (init_reportedSystemCode = __esmMin((() => {
		readStringCode = (value) => {
			if (!("code" in value)) return undefined;
			const code = value.code;
			return typeof code === "string" ? code : undefined;
		};
		reportedSystemCode = (cause) => typeof cause === "object" && cause !== null ? readStringCode(cause) : undefined;
		systemCodeFromError = (cause) => cause instanceof Error ? readStringCode(cause) : undefined;
	})))();
}

// dist/domain/analysisErrorCleanup.js
function analysisErrorWithCleanupDependencies(primary, cleanup, operation = "close_binary", compose) {
	const failure = compose?.(primary, cleanup) ?? analysisErrorWithCleanupFailure(primary, cleanup, operation);
	return failure === cleanup || failure === primary ? failure : failure.bindCleanupDependencies([primary, cleanup]);
}
var analysisErrorWithCleanupFailure, analysisErrorWithCloseRejection, analysisErrorWithCloseRejections, providerCleanupErrorFromFailures, providerCleanupErrorFromCloseRejections, withInheritedCleanupOwnership, withProjectedCleanupResources, withDelegatedCleanupOwner, withSecondaryCleanupFailure;
function init_analysisErrorCleanup() {
	return (init_analysisErrorCleanup = __esmMin((() => {
		init_providerAdapterError();
		init_providerCleanupError();
		init_analysisErrorProjection();
		init_analysisErrorPresentation();
		analysisErrorWithCleanupFailure = (primary, cleanup, operation = "close_binary") => new ProviderAdapterError(cleanup instanceof ProviderAdapterError ? cleanup.providerId : "rea", operation, {
			cleanupPrimary: primary,
			cause: new AggregateError([primary, cleanup], "Analysis failed and cleanup remains incomplete.", { cause: primary }),
			...composedCallerGuidance({
				message: primary,
				remediation: cleanup
			}),
			...primary.capturedOutput === undefined ? {} : { capturedOutput: primary.capturedOutput },
			...primary.partialObservation === undefined ? {} : { partialObservation: primary.partialObservation },
			cleanup: {
				reason: cleanup.cleanup?.reason ?? analysisErrorUserMessage(cleanup, "invocation"),
				resources: [...new Set([...primary.cleanupIncomplete ? primary.cleanupResources : [], ...cleanup.cleanupResources])]
			},
			...childFailureDiagnostics({
				primary_error: {
					error: primary,
					omitRecovery: true,
					...primary.capturedOutput === undefined ? {} : { capturedOutput: "omit" }
				},
				cleanup_error: { error: cleanup }
			})
		});
		analysisErrorWithCloseRejection = (primary, rejection, operation = "close_binary") => rejection.cleanupIncomplete ? analysisErrorWithCleanupDependencies(primary, rejection, operation) : analysisErrorWithCleanupFailure(primary, rejection, operation);
		analysisErrorWithCloseRejections = (first, second, operation = "close_binary") => first.cleanupIncomplete ? analysisErrorWithCloseRejection(first, second, operation) : analysisErrorWithCleanupFailure(first, second, operation);
		providerCleanupErrorFromFailures = (providerId, failures, diagnostics, options) => new ProviderCleanupError(providerId, [...new Set(failures.flatMap((failure) => failure.cleanupResources))], typeof diagnostics === "string" ? { reason: diagnostics } : diagnostics, {
			operation: options.operation,
			cause: new AggregateError(options.causes ?? failures, options.message),
			...options.remediationAction === undefined ? {} : { remediationAction: options.remediationAction }
		}).bindCleanupDependencies(failures);
		providerCleanupErrorFromCloseRejections = (providerId, rejections, diagnostics, options) => {
			const owners = rejections.flatMap(({ cleanupOwner }) => cleanupOwner === undefined ? [] : [cleanupOwner]);
			const resources = () => [...new Set(rejections.flatMap(({ cleanupOwner, unconfirmedResources }) => {
				if (cleanupOwner === undefined) return unconfirmedResources ?? [];
				return cleanupOwner.cleanupIncomplete ? cleanupOwner.cleanupResources : [];
			}))];
			const aggregate = new ProviderCleanupError(providerId, resources(), diagnostics, {
				operation: options.operation,
				...options.invocationDiagnostics === undefined ? {} : { invocationDiagnostics: options.invocationDiagnostics },
				cause: new AggregateError(rejections.map(({ cause }) => cause), options.message),
				...options.remediationAction === undefined ? {} : { remediationAction: options.remediationAction }
			});
			if (owners.length === rejections.length) return aggregate.bindCleanupDependencies(owners);
			if (owners.length > 0) aggregate.bindCleanupResourceOwner({ get cleanupResources() {
				return resources();
			} });
			return aggregate;
		};
		withInheritedCleanupOwnership = (failure, owner) => owner.cleanupIncomplete ? failure.bindCleanupDependencies([owner]) : failure;
		withProjectedCleanupResources = (failure, owner, projection) => failure.bindCleanupDependencies([owner], projection);
		withDelegatedCleanupOwner = (failure, owner) => failure.bindCleanupDependencies([owner]).bindCleanupResourceOwner(owner);
		withSecondaryCleanupFailure = (primary, cleanup) => primary.retainSecondaryFailure(cleanup).bindCleanupDependencies([cleanup]);
	})))();
}

// dist/domain/appendToMapList.js
var appendToMapList, groupByNonNullKey;
function init_appendToMapList() {
	return (init_appendToMapList = __esmMin((() => {
		appendToMapList = (map, key, value) => {
			const values = map.get(key);
			if (values === undefined) map.set(key, [value]);
			else values.push(value);
		};
		groupByNonNullKey = (items, keyFor) => {
			const groups = new Map();
			for (const item of items) {
				const key = keyFor(item);
				if (key !== null) appendToMapList(groups, key, item);
			}
			return groups;
		};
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

// dist/domain/hexLiteral.js
var hexLiteral;
function init_hexLiteral() {
	return (init_hexLiteral = __esmMin((() => {
		hexLiteral = (value) => `0x${value.toString(16)}`;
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
var MACHO_COMMON_HEADER_BYTES, MAX_LOAD_COMMAND_BYTES, MACHO_LOAD_COMMAND_HEADER_BYTES, machoWordReader, MACHO_HEADER_FLAGS_OFFSET, truncatedHeader$1, readMachoHeaderDeclarations, readMachoLoadCommandDeclarations, machoCommandTableIssue, readMachoLoadCommandTableHeader, readBoundedMachoLoadCommandTableHeader, validateMachoLoadCommandFraming, MachoLoadCommandCursor, DYLD_INFO_WORD_FIELDS, SYMTAB_WORD_FIELDS, FIXED_WORD_FIELDS, machoFixedWordFieldNames, decodeMachoFixedWordFields, decodeMachoWordFields, readMachoDyldInfoCommand, readMachoSymtabCommand, admitMachoSymtabRanges, readMachoLinkeditDataCommand, readMachoCommandStringBytes;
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
		truncatedHeader$1 = (wide, headerSize, fileSize) => `truncated Mach-O header: a ${wide ? 64 : 32}-bit header needs ${headerSize} bytes; the file has ${fileSize}`;
		readMachoHeaderDeclarations = (bytes, fileSize) => {
			const prefix = readMachoHeaderPrefixFacts(bytes);
			if (prefix.format === null) return ok(null);
			const { wide, headerSize, littleEndian } = prefix.format;
			if (bytes.byteLength < 28 || prefix.identity === null) return err(truncatedHeader$1(wide, headerSize, fileSize));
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
			if (bytes.byteLength < headerSize) return err(truncatedHeader$1(wide, headerSize, fileSize));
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

// dist/domain/zip/zipLocalHeader.js
var ZIP_LOCAL_HEADER_BYTES, ZIP_LOCAL_HEADER_SIGNATURE, zipLocalDataOffset;
function init_zipLocalHeader() {
	return (init_zipLocalHeader = __esmMin((() => {
		ZIP_LOCAL_HEADER_BYTES = 30;
		ZIP_LOCAL_HEADER_SIGNATURE = 67324752;
		zipLocalDataOffset = (header, offset) => header.bytes.length >= 30 && header.u32(0) === 67324752 ? offset + 30 + header.u16(26) + header.u16(28) : undefined;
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

// dist/domain/dosMz.js
var hasDosMzMagic, dosMzMagic, fixedDosMzDeclarations, readDosMzDeclarations, dosMzDeclaredImageByteLength, dosModuleOffset, mzWindowsHeaderLayoutLimitation, observeMzWindowsHeader, observeWindowsHeader, windowsHeaderSignature, parseDeclaredDosMzHeader, parseMzHeaderEvidence, parseDeclaredMzHeaderEvidence, withMzWindowsHeaderSignature, readRelocations;
function init_dosMz() {
	return (init_dosMz = __esmMin((() => {
		init_binaryContainer();
		init_result();
		hasDosMzMagic = (bytes) => bytes[0] === 77 && bytes[1] === 90;
		dosMzMagic = (bytes) => bytes.length < 2 ? "incomplete" : hasDosMzMagic(bytes) ? "mz" : "other";
		fixedDosMzDeclarations = (reader) => {
			const relocationCount = reader.u16(6);
			const relocationTableOffset = reader.u16(24);
			return {
				lastPageBytes: reader.u16(2),
				pages: reader.u16(4),
				headerBytes: reader.u16(8) * 16,
				relocationCount,
				relocationTableOffset,
				relocationTableEnd: relocationTableOffset + relocationCount * 4,
				entrySegment: reader.u16(22),
				entryOffset: reader.u16(20)
			};
		};
		readDosMzDeclarations = (bytes) => bytes.length < 28 || !hasDosMzMagic(bytes) ? err("invalid or truncated DOS MZ header") : ok(fixedDosMzDeclarations(new BinaryReader(bytes, true, "dos-mz")));
		dosMzDeclaredImageByteLength = ({ pages, lastPageBytes }) => {
			if (pages === 0 || lastPageBytes > 511) return err("invalid DOS MZ page count or final-page size");
			return ok((pages - 1) * 512 + (lastPageBytes === 0 ? 512 : lastPageBytes));
		};
		dosModuleOffset = (segment, offset) => (segment * 16 + offset) % 1048576;
		mzWindowsHeaderLayoutLimitation = (header) => header.offset < 64 ? `Unsupported overlapping ${header.signature} header at file offset ${String(header.offset)}; this reader requires the Windows header outside the 64-byte DOS header` : undefined;
		observeMzWindowsHeader = (bytes, fileSize = bytes.length, signatureEvidence) => observeWindowsHeader(bytes, fileSize, signatureEvidence);
		observeWindowsHeader = (bytes, fileSize, signatureEvidence, declarations, magic = dosMzMagic(bytes)) => {
			if (magic === "other") return { state: "absent" };
			if (bytes.length < 64) return fileSize >= 64 ? { state: "header-needed" } : { state: "absent" };
			const reader = new BinaryReader(bytes, true, "dos-mz");
			const fields = declarations ?? fixedDosMzDeclarations(reader);
			const { headerBytes, relocationCount, relocationTableOffset: tableStart, relocationTableEnd: tableEnd } = fields;
			const offset = reader.u32(60);
			const inlineSignature = offset !== 0 && offset < bytes.length ? bytes.subarray(offset, Math.min(offset + 4, bytes.length)) : undefined;
			const available = signatureEvidence?.offset === offset ? signatureEvidence.bytes : inlineSignature;
			const signature = windowsHeaderSignature(available);
			if (headerBytes !== 0 && relocationCount > 0 && tableStart < 64 && tableEnd > 60) {
				const dosOwnsPointer = tableStart >= 28 && dosMzDeclaredImageByteLength(fields).ok;
				if (dosOwnsPointer || offset === 0) return { state: "absent" };
				if (signature === "PE") return {
					state: "declared",
					offset,
					signature
				};
				return signature === "unobserved" && signatureEvidence?.offset !== offset && fileSize - offset >= 4 ? {
					state: "signature-needed",
					offset
				} : { state: "absent" };
			}
			if (offset === 0) return { state: "absent" };
			if (signature !== "other" && signature !== "unobserved") return {
				state: "declared",
				offset,
				signature
			};
			if (headerBytes >= 64 && relocationCount > 0 && tableEnd <= 60 && (signature === "other" || fileSize - offset < 2)) return { state: "absent" };
			if (headerBytes === 0 || headerBytes >= 64) {
				const remaining = fileSize - offset;
				const needsMore = available === undefined && remaining >= 2 || available !== undefined && available.length < 2 && remaining >= 2 || available !== undefined && available.length >= 2 && available.toString("latin1", 0, 2) === "PE" && available.length < 4 && remaining >= 4;
				if (needsMore && signatureEvidence?.offset !== offset) return {
					state: "signature-needed",
					offset
				};
				return {
					state: "candidate",
					offset,
					signature
				};
			}
			if (signature === "other") return { state: "absent" };
			const observedPePrefix = available !== undefined && available.length >= 2 && available.toString("latin1", 0, 2) === "PE";
			if (fileSize - offset < (observedPePrefix ? 4 : 2)) return { state: "absent" };
			return {
				state: "signature-needed",
				offset
			};
		};
		windowsHeaderSignature = (bytes) => {
			if (bytes === undefined || bytes.length < 2) return "unobserved";
			const first = bytes[0];
			const second = bytes[1];
			if (first === 78 && second === 69) return "NE";
			if (first === 76 && second === 69) return "LE";
			if (first === 76 && second === 88) return "LX";
			if (first !== 80 || second !== 69) return "other";
			if (bytes.length < 4) return "unobserved";
			return bytes[2] === 0 && bytes[3] === 0 ? "PE" : "other";
		};
		parseDeclaredDosMzHeader = (bytes, fileSize, declarations) => {
			if (!declarations.ok) return declarations;
			if (!Number.isSafeInteger(fileSize) || fileSize < bytes.length) return err("invalid DOS MZ file length");
			const extent = dosMzDeclaredImageByteLength(declarations.value);
			if (!extent.ok) return extent;
			const imageBytes = extent.value;
			const { headerBytes, relocationCount, relocationTableOffset, relocationTableEnd: tableEnd, entryOffset, entrySegment } = declarations.value;
			if (headerBytes < 28 || headerBytes >= imageBytes) return err("invalid DOS MZ header size or empty load module");
			if (imageBytes > fileSize) return err("truncated DOS MZ load module");
			if (relocationCount > 0 && (relocationTableOffset < 28 || tableEnd > headerBytes)) return err("DOS MZ relocation table lies outside its header");
			if (relocationCount > 0 && tableEnd > bytes.length) return err("truncated DOS MZ relocation table");
			const moduleBytes = imageBytes - headerBytes;
			const relocations = readRelocations(bytes, relocationTableOffset, relocationCount, headerBytes, moduleBytes);
			if (!relocations.ok) return relocations;
			if (dosModuleOffset(entrySegment, entryOffset) >= moduleBytes) return err("DOS MZ entry point lies outside its initialized load module");
			return ok({
				headerBytes,
				imageBytes,
				moduleBytes,
				overlayBytes: fileSize - imageBytes,
				relocationCount,
				relocationTableOffset,
				relocations: relocations.value,
				entrySegment,
				entryOffset
			});
		};
		parseMzHeaderEvidence = (bytes, fileSize = bytes.length, signatureEvidence) => parseDeclaredMzHeaderEvidence(bytes, fileSize, readDosMzDeclarations(bytes), signatureEvidence);
		parseDeclaredMzHeaderEvidence = (bytes, fileSize, declarations, signatureEvidence) => {
			const magic = dosMzMagic(bytes);
			const fields = declarations.ok ? declarations.value : undefined;
			const needed = fields !== undefined && Number.isSafeInteger(fileSize) && fileSize >= bytes.length && fields.relocationCount > 0 && fields.relocationTableEnd > bytes.length && fields.relocationTableEnd <= fields.headerBytes && fields.relocationTableEnd <= fileSize;
			return {
				magic,
				declarations,
				...needed ? { relocationTableRead: {
					offset: 0,
					byteLength: fields.relocationTableEnd
				} } : {},
				dos: parseDeclaredDosMzHeader(bytes, fileSize, declarations),
				windowsHeader: observeWindowsHeader(bytes, fileSize, signatureEvidence, fields, magic)
			};
		};
		withMzWindowsHeaderSignature = (bytes, fileSize, evidence, signature) => ({
			...evidence,
			windowsHeader: observeWindowsHeader(bytes, fileSize, signature, evidence.declarations.ok ? evidence.declarations.value : undefined, evidence.magic)
		});
		readRelocations = (bytes, relocationTableOffset, relocationCount, headerBytes, moduleBytes) => {
			const reader = new BinaryReader(bytes, true, "dos-mz");
			const relocations = [];
			for (let index = 0; index < relocationCount; index += 1) {
				const record = relocationTableOffset + index * 4;
				const offset = reader.u16(record);
				const segment = reader.u16(record + 2);
				const moduleOffset = dosModuleOffset(segment, offset);
				if (moduleOffset + 2 > moduleBytes) return err(`DOS MZ relocation ${index} points outside its load module`);
				relocations.push({
					segment,
					offset,
					moduleOffset,
					fileOffset: headerBytes + moduleOffset
				});
			}
			return ok(relocations);
		};
	})))();
}

// dist/domain/peCoffHeader.js
/**
* Borrow the signature and its COFF record in one bounded observation. A
* short frame may still identify an NE/LE/LX signature or a truncated PE.
* Drivers own exact-read behavior and consumers own format admission.
*/
function* observePeCoffFrame(prefix, fileSize, evidence) {
	const pending = evidence.windowsHeader;
	if (pending.state !== "signature-needed" && !(pending.state === "declared" && pending.signature === "PE")) return {
		kind: "other",
		observation: pending
	};
	const { offset } = pending;
	const size = Math.min(24, Math.max(0, fileSize - offset));
	const cached = offset + size <= prefix.length;
	const frame = cached ? prefix.subarray(offset, offset + size) : yield {
		offset,
		size
	};
	const observation = cached && pending.state === "declared" ? pending : withMzWindowsHeaderSignature(prefix, fileSize, evidence, {
		offset,
		bytes: frame
	}).windowsHeader;
	return observation.state === "declared" && observation.signature === "PE" ? {
		kind: "pe",
		observation,
		coff: readPeCoffHeader(frame.subarray(PE_SIGNATURE_BYTES))
	} : {
		kind: "other",
		observation
	};
}
var PE_SIGNATURE_BYTES, PE_COFF_HEADER_BYTES, PE_COFF_FRAME_BYTES, readPeCoffHeader;
function init_peCoffHeader() {
	return (init_peCoffHeader = __esmMin((() => {
		init_binaryContainer();
		init_dosMz();
		init_result();
		PE_SIGNATURE_BYTES = 4;
		PE_COFF_HEADER_BYTES = 20;
		PE_COFF_FRAME_BYTES = PE_SIGNATURE_BYTES + PE_COFF_HEADER_BYTES;
		readPeCoffHeader = (bytes) => {
			if (bytes.length < PE_COFF_HEADER_BYTES) return err({
				kind: "malformed",
				message: "PE COFF header is truncated"
			});
			const record = new BinaryReader(bytes, true, "pe");
			return ok({
				machine: record.u16(0),
				sectionCount: record.u16(2),
				symbolTableOffset: record.u32(8),
				symbolCount: record.u32(12),
				optionalHeaderSize: record.u16(16),
				characteristics: record.u16(18)
			});
		};
	})))();
}

// dist/domain/peOptionalHeader.js
var PE_SIZE_OF_HEADERS_OFFSET, PE_MAX_DATA_DIRECTORIES, PE_LOADER_OPTIONAL_HEADER_BYTES, peOptionalHeaderReadBytes, truncatedHeader, optionalHeaderReader, readPeOptionalHeaderIdentity, readIdentity, readPeOptionalHeaderFixedFields, readFixedFields, readDirectory, readPeOptionalHeaderDirectory, readPeOptionalHeaderStructure;
function init_peOptionalHeader() {
	return (init_peOptionalHeader = __esmMin((() => {
		init_binaryContainer();
		init_result();
		PE_SIZE_OF_HEADERS_OFFSET = 60;
		PE_MAX_DATA_DIRECTORIES = 16;
		PE_LOADER_OPTIONAL_HEADER_BYTES = 112 + 16 * 8;
		peOptionalHeaderReadBytes = (sizeOfOptionalHeader, available) => Math.max(0, Math.min(available, Math.max(sizeOfOptionalHeader, PE_LOADER_OPTIONAL_HEADER_BYTES)));
		truncatedHeader = (reason) => err({
			kind: "malformed",
			reason,
			message: "truncated PE optional header"
		});
		optionalHeaderReader = (bytes) => new BinaryReader(bufferView(bytes), true, "pe");
		readPeOptionalHeaderIdentity = (bytes) => readIdentity(optionalHeaderReader(bytes));
		readIdentity = (reader) => {
			if (reader.bytes.length < 2) return truncatedHeader("truncated-magic");
			const magic = reader.u16(0);
			if (magic !== 267 && magic !== 523) return err({
				kind: "unsupported",
				reason: "unsupported-magic",
				message: "Only PE32 and PE32+ image optional headers are supported"
			});
			const bits = magic === 523 ? 64 : 32;
			return ok({
				magic,
				bits,
				format: bits === 64 ? "pe32-plus" : "pe32"
			});
		};
		readPeOptionalHeaderFixedFields = (bytes) => readFixedFields(optionalHeaderReader(bytes));
		readFixedFields = (reader) => {
			const identity = readIdentity(reader);
			if (!identity.ok) return identity;
			const { bits } = identity.value;
			const directoryOffset = bits === 64 ? 112 : 96;
			if (reader.bytes.length < 60 + 4) return truncatedHeader("truncated-fixed-fields");
			return ok({
				...identity.value,
				imageBase: reader.word(bits === 64 ? 24 : 28, bits),
				sectionAlignment: reader.u32(32),
				fileAlignment: reader.u32(36),
				sizeOfImage: reader.u32(56),
				sizeOfHeaders: reader.u32(60),
				dllCharacteristics: reader.bytes.length >= 72 ? reader.u16(70) : null,
				directoryOffset,
				directoryCountOffset: directoryOffset - 4
			});
		};
		readDirectory = (reader, offset) => ({
			address: reader.u32(offset),
			size: reader.u32(offset + 4),
			offset
		});
		readPeOptionalHeaderDirectory = (bytes, fixed, index) => {
			if (bytes.byteLength < fixed.directoryOffset) return { state: "count-unavailable" };
			const reader = optionalHeaderReader(bytes);
			const count = Math.min(reader.u32(fixed.directoryCountOffset), 16);
			if (index >= count) return {
				state: "absent",
				count
			};
			const offset = fixed.directoryOffset + index * 8;
			if (offset > bytes.byteLength - 8) return {
				state: "truncated",
				count
			};
			return {
				state: "present",
				count,
				directory: readDirectory(reader, offset)
			};
		};
		readPeOptionalHeaderStructure = (bytes) => {
			const reader = optionalHeaderReader(bytes);
			const parsed = readFixedFields(reader);
			if (!parsed.ok) return parsed;
			const fixed = parsed.value;
			if (bytes.byteLength < fixed.directoryOffset) return truncatedHeader("truncated-fixed-fields");
			const declaredDirectoryCount = reader.u32(fixed.directoryCountOffset);
			const directoryCount = Math.min(declaredDirectoryCount, 16);
			if (directoryCount > Math.floor((bytes.byteLength - fixed.directoryOffset) / 8)) return err({
				kind: "malformed",
				reason: "truncated-directory-table",
				message: "truncated PE data-directory table"
			});
			const dataDirectories = Array.from({ length: directoryCount }, (_, index) => readDirectory(reader, fixed.directoryOffset + index * 8));
			const dllCharacteristics = fixed.dllCharacteristics;
			if (dllCharacteristics === null) return truncatedHeader("truncated-fixed-fields");
			return ok({
				...fixed,
				dllCharacteristics,
				directoryCount,
				declaredDirectoryCount,
				dataDirectories
			});
		};
	})))();
}

// dist/domain/peSectionHeader.js
var PE_SECTION_HEADER_BYTES, peSectionVirtualExtent, peSectionTableExtent, observePeHeaderExtent, readPeSectionHeader;
function init_peSectionHeader() {
	return (init_peSectionHeader = __esmMin((() => {
		init_binaryContainer();
		init_result();
		PE_SECTION_HEADER_BYTES = 40;
		peSectionVirtualExtent = (virtualSize, rawSize) => virtualSize === 0 ? rawSize : virtualSize;
		peSectionTableExtent = (optionalHeaderOffset, optionalHeaderSize, sectionCount) => ({
			sectionTableOffset: optionalHeaderOffset + optionalHeaderSize,
			sectionTableBytes: sectionCount * 40
		});
		observePeHeaderExtent = ({ optionalHeaderOffset, optionalHeaderSize, sectionCount, sizeOfHeaders, fileSize }) => {
			const { sectionTableOffset, sectionTableBytes } = peSectionTableExtent(optionalHeaderOffset, optionalHeaderSize, sectionCount);
			const sizeOfHeadersState = sizeOfHeaders < sectionTableOffset + sectionTableBytes ? "before-section-table-end" : sizeOfHeaders > fileSize ? "past-file-end" : "valid";
			return {
				sectionTableOffset,
				sectionTableBytes,
				sizeOfHeadersState
			};
		};
		readPeSectionHeader = (bytes) => {
			if (bytes.length < 40) return err({
				kind: "malformed",
				message: "PE section header is truncated"
			});
			const reader = new BinaryReader(bytes, true, "pe");
			const name = bytes.subarray(0, 8);
			const nul = name.indexOf(0);
			const virtual_size = reader.u32(8);
			const raw_size = reader.u32(16);
			return ok({
				name: name.toString("latin1", 0, nul < 0 ? name.length : nul),
				virtual_size,
				virtual_address: reader.u32(12),
				raw_size,
				offset: reader.u32(20),
				characteristics: reader.u32(36),
				size: Math.min(peSectionVirtualExtent(virtual_size, raw_size), raw_size)
			});
		};
	})))();
}

export { ARM64_32_HOST_SUBTYPE_PREFERENCE, ARM64_HOST_SUBTYPE_PREFERENCE, BinaryFormatFailure, BinaryMappingFailure, BinaryReader, BinaryResourceFailure, CanonicalDigestError, DEFAULT_NATIVE_STRUCTURE_BYTES, LC, LC_REQ_DYLD, MACHO_FORMAT, MAX_JVM_CLASS_IDENTITY_BYTES, MAX_LOAD_COMMAND_BYTES, MachoLoadCommandCursor, NATIVE_STRUCTURE_LIMIT, WINDOWS_DEVICE_NAME_STEMS, X86_64_HOST_SUBTYPE_PREFERENCE, X86_HOST_SUBTYPE_PREFERENCE, ZIP64_END, ZIP64_LOCATOR, ZIP_CENTRAL_HEADER, ZIP_CLASSIC_DIRECTORY_LIMITS, ZIP_CLASSIC_DISK_OFFSETS, ZIP_EXTRA_FIELD, ZIP_LOCAL_HEADER_SIGNATURE, ZIP_MAX_COMMENT_BYTES, ZIP_SINGLE_VOLUME, ZSTANDARD_TRUNCATION_REASONS, absoluteCallerPath, absoluteCallerSelection, admitMachoSymtabRanges, analysisErrorWithCleanupDependencies, analysisErrorWithCleanupFailure, analysisErrorWithCloseRejection, analysisErrorWithCloseRejections, appendCallerPath, appendToMapList, artifactContradictionId, artifactEdgeId, artifactExpansionBudgetBytes, artifactGraphDigest, artifactIdForContent, artifactIdForNode, artifactManifestId, binaryReadFailureMessage, binaryResourceAllowance, binaryResourceCeiling, binaryStringReadLimit, bufferView, canonicalJsonSerializer, classifyFatContainerEvidence, classifyFatContainerIdentity, createBinaryReaderCache, createFileMappingIndex, declaredFileRange, decodeMachoFixedWordFields, digestCanonicalValue, dosMzDeclaredImageByteLength, ellipsisExcerpt, exactBinaryNumber, excerptEnd, excerptText, fatSliceOverlapReason, fatUnaccountedBytes, findDuplicateJsonMember, findOverlappingFatSlices, formattedEllipsisExcerpt, groupByNonNullKey, hasDosMzMagic, hasElfMagic, hasJvmClassHeader, hasMachoMagic, hasParentTraversal, hasWindowsReservedFilenameCharacter, hasWindowsTrailingDotOrSpace, hasXarMagic, hexLiteral, imageFileMappings, imageSectionHoldsInstructions, init_analysisErrorCleanup, init_appendToMapList, init_artifactExpansionBudget, init_artifactIdentity, init_binaryContainer, init_callerPath, init_canonicalDigest, init_dosMz, init_exactJsonNumber, init_excerpt, init_hexLiteral, init_isSafeByteRange, init_jsonDuplicateMember, init_jvmClassFile, init_machoContainer, init_machoCpuIdentity, init_machoLoadCommandCodes, init_machoLoadCommands, init_partitionPoint, init_peCoffHeader, init_peOptionalHeader, init_peSectionHeader, init_portablePathSegment, init_reportedSystemCode, init_symlinkTarget, init_virtualFileMapping, init_zipCentralHeader, init_zipEndOfCentralDirectory, init_zipExtraFields, init_zipLocalHeader, init_zstandardFrameWire, inspectFatSliceAlignment, inspectFatSliceBounds, inspectFatSliceRange, isBinaryFormatOrStringLimitFailure, isBinaryStringReadLimit, isExactJsonNumber, isJvmClassFile, isNativeStructureFailure, isPortablePathSegment, isQualifiedCallerPath, isSafeByteRange, isWindowsNullDeviceName, isZeroFilledSpan, lastAtOrBelow, lastZipExtraField, logicalPathEscapesRoot, logicalPathNfc, machoArchitectureFamily, machoArchitectureName, machoCommandTableIssue, machoCpuSubtypeBase, machoFailure, machoFixedWordFieldNames, machoHostSubtypeRank, machoKnownArm32Subtype, machoKnownArm64Subtype, machoKnownX86_64Subtype, machoLoadCommandName, machoWordReader, mappedFileOffset, matchesMagic, mzWindowsHeaderLayoutLimitation, nativeStructureFailure, normalizeJoinedLogicalPath, observeMzWindowsHeader, observePeCoffFrame, observePeHeaderExtent, observedSymlinkTarget, occurrenceIdForLocation, parseDeclaredMzHeaderEvidence, parseExactJson, parseJsonStringLiteral, parseJsonWithDuplicatePolicy, parseLastWinsJson, parseMzHeaderEvidence, partitionPoint, peOptionalHeaderReadBytes, peSectionTableExtent, peSectionVirtualExtent, prefixedCanonicalId, providerCleanupErrorFromCloseRejections, providerCleanupErrorFromFailures, quotedExcerpt, readBoundedMachoLoadCommandTableHeader, readDosMzDeclarations, readFatContainerHeader, readFatContainerTable, readFatHeaderPrefix, readFatJvmIdentityLimitIssue, readFatSliceDeclarations, readFatSliceHeaders, readInt32At, readInt64At, readMachoCommandStringBytes, readMachoDyldInfoCommand, readMachoHeaderDeclarations, readMachoHeaderPrefixFacts, readMachoLinkeditDataCommand, readMachoLoadCommandDeclarations, readMachoLoadCommandTableHeader, readMachoSymtabCommand, readPeCoffHeader, readPeOptionalHeaderDirectory, readPeOptionalHeaderFixedFields, readPeOptionalHeaderIdentity, readPeOptionalHeaderStructure, readPeSectionHeader, readUint16At, readUint32At, readUint64At, readZip64DirectoryRecord, readZip64Locator, readZipCentralExtent, recordedJsonNumber, rejectMalformedBinary, reportedSystemCode, requireBinaryTableBudget, resolveMappedFileOffset, safeUnsignedBinaryNumber, serializeCanonicalValue, systemCodeFromError, validateFatSlice, validateFatSliceIdentity, validateMachoLoadCommandFraming, windowsDestinationPathIssue, withDelegatedCleanupOwner, withInheritedCleanupOwnership, withMzWindowsHeaderSignature, withProjectedCleanupResources, withSecondaryCleanupFailure, zip64EndRecordOffsets, zip64EndUsesSingleVolume, zip64LocatorUsesSingleVolume, zipEndOfCentralDirectoryCandidates, zipEndUsesSingleVolume, zipLocalDataOffset, zstandardFrameKind, zstandardFrameMagicStatus, zstandardFrameReads };