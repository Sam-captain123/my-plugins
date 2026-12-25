import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { decodeLimit, decodeUtf8PreservingBomOrNull, init_parseFailure, init_strictUtf8, malformedInput, truncatedInput, unsupportedInput } from "./cliOutput-BEhRRYpR.js";
import { BinaryReader, init_binaryContainer } from "./peSectionHeader-DEa34S86.js";
import { err, init_result, ok } from "./cliBuiltinArguments-0yBMiUKC.js";

// dist/domain/managed/dotnetResources.js
var DOTNET_RESOURCES_MAGIC, MANAGER_HEADER_FIXED_BYTES, NAMED_MANAGER_HEADER_VERSION, RESOURCE_SET_VERSIONS, MAX_7BIT_INT32_BYTES, DOTNET_RESOURCE_VALUE_HEAD_BYTES, FIRST_USER_TYPE_CODE, PRIMITIVE_TYPE_CODES, DOTNET_RESOURCE_TYPE_CODE_NAMES, typeCodeName, DOTNET_RESOURCE_VALUE_KINDS, DOTNET_DATE_TIME_KINDS, DATE_TIME_KINDS, FORMAT, littleEndian, hasDotnetResourcesHeader, dotnetResourcesLimitName, HeaderCursor, readInt7, overLimit, readDotnetResourceSetHeader, UTF16LE, readDotnetResourceName, decodeDotnetResourceName, dotnetResourceNameHash, FIXED_SIZES, finiteOrNull, decimalText, TICKS_PER_MILLISECOND, EPOCH_OFFSET_MS, dateTimeValue, primitiveValue, resourcePayloadRange, readDotnetResourceValue;
function init_dotnetResources() {
	return (init_dotnetResources = __esmMin((() => {
		init_binaryContainer();
		init_parseFailure();
		init_result();
		init_strictUtf8();
		DOTNET_RESOURCES_MAGIC = 0xbeefcace;
		MANAGER_HEADER_FIXED_BYTES = 12;
		NAMED_MANAGER_HEADER_VERSION = 1;
		RESOURCE_SET_VERSIONS = [1, 2];
		MAX_7BIT_INT32_BYTES = 5;
		DOTNET_RESOURCE_VALUE_HEAD_BYTES = MAX_7BIT_INT32_BYTES + 16;
		FIRST_USER_TYPE_CODE = 64;
		PRIMITIVE_TYPE_CODES = {
			0: "Null",
			1: "String",
			2: "Boolean",
			3: "Char",
			4: "Byte",
			5: "SByte",
			6: "Int16",
			7: "UInt16",
			8: "Int32",
			9: "UInt32",
			10: "Int64",
			11: "UInt64",
			12: "Single",
			13: "Double",
			14: "Decimal",
			15: "DateTime",
			16: "TimeSpan",
			32: "ByteArray",
			33: "Stream"
		};
		DOTNET_RESOURCE_TYPE_CODE_NAMES = Object.values(PRIMITIVE_TYPE_CODES);
		typeCodeName = (code) => Object.hasOwn(PRIMITIVE_TYPE_CODES, code) ? PRIMITIVE_TYPE_CODES[code] : undefined;
		DOTNET_RESOURCE_VALUE_KINDS = [
			"null",
			"string",
			"scalar",
			"bytes",
			"stream",
			"serialized",
			"unknown"
		];
		DOTNET_DATE_TIME_KINDS = [
			"unspecified",
			"utc",
			"local"
		];
		DATE_TIME_KINDS = DOTNET_DATE_TIME_KINDS;
		FORMAT = "dotnet-resources";
		littleEndian = (bytes) => BinaryReader.fromView(bytes, true, FORMAT);
		hasDotnetResourcesHeader = (prefix) => {
			if (prefix.length < MANAGER_HEADER_FIXED_BYTES) return false;
			const reader = littleEndian(prefix);
			return reader.u32(0) === 0xbeefcace && reader.i32(4) >= NAMED_MANAGER_HEADER_VERSION && reader.i32(8) >= 0;
		};
		dotnetResourcesLimitName = (field) => `artifact_limits.dotnet_resources.${field}`;
		HeaderCursor = class {
			bytes;
			fileSize;
			offset = 0;
			#reader;
			constructor(bytes, fileSize) {
				this.bytes = bytes;
				this.fileSize = fileSize;
				this.#reader = littleEndian(bytes);
			}
			#need(size, field) {
				const end = this.offset + size;
				if (end > this.bytes.length) throw truncatedInput(FORMAT, end > this.fileSize ? `${field} extends past the end of the resource set` : `${field} extends past the bytes read`, {
					offset: this.offset,
					field,
					extent: {
						availableBytes: this.bytes.length,
						requiredBytes: end
					}
				});
			}
			i32(field) {
				this.#need(4, field);
				const value = this.#reader.i32(this.offset);
				this.offset += 4;
				return value;
			}
			int7(field) {
				const decoded = readInt7(this.bytes, this.offset);
				if (decoded.ok) {
					this.offset += decoded.value.size;
					return decoded.value.value;
				}
				if (decoded.error === "malformed") throw malformedInput(FORMAT, `${field} is not a valid 7-bit encoded Int32`, {
					offset: this.offset,
					field
				});
				this.#need(Math.min(MAX_7BIT_INT32_BYTES, Math.max(this.bytes.length, this.fileSize) - this.offset + 1), field);
				throw truncatedInput(FORMAT, `${field} extends past the bytes read`, {
					offset: this.offset,
					field,
					extent: {
						availableBytes: this.bytes.length,
						requiredBytes: this.offset + MAX_7BIT_INT32_BYTES
					}
				});
			}
			/** A BinaryReader string: 7-bit byte length, then UTF-8. */
			utf8(field) {
				const start = this.offset;
				const length = this.int7(`${field} length`);
				if (length < 0) throw malformedInput(FORMAT, `${field} has a negative length`, {
					offset: start,
					field
				});
				this.#need(length, field);
				const text = decodeUtf8PreservingBomOrNull(this.bytes.subarray(this.offset, this.offset + length));
				if (text === null) throw malformedInput(FORMAT, `${field} is not valid UTF-8`, {
					offset: this.offset,
					field
				});
				this.offset += length;
				return text;
			}
		};
		readInt7 = (bytes, offset) => {
			let value = 0;
			for (let index = 0; index < MAX_7BIT_INT32_BYTES; index += 1) {
				const byte = bytes[offset + index];
				if (byte === undefined) return err("truncated");
				if (index === MAX_7BIT_INT32_BYTES - 1 && byte > 15) return err("malformed");
				value |= (byte & 127) << 7 * index;
				if ((byte & 128) === 0) return ok({
					value: value | 0,
					size: index + 1
				});
			}
			return err("malformed");
		};
		overLimit = (field, limits, required, detail) => decodeLimit(FORMAT, detail, {
			name: dotnetResourcesLimitName(field),
			maximum: limits[field],
			required
		});
		readDotnetResourceSetHeader = (prefix, fileSize, limits) => {
			const cursor = new HeaderCursor(prefix, fileSize);
			const malformed = (detail, field, offset) => malformedInput(FORMAT, detail, {
				offset,
				field
			});
			if (cursor.i32("magic") >>> 0 !== 0xbeefcace) throw malformed("The resource set magic is not 0xBEEFCACE", "magic", 0);
			const managerHeaderVersion = cursor.i32("ResourceManager header version");
			const skip = cursor.i32("ResourceManager header length");
			if (managerHeaderVersion < NAMED_MANAGER_HEADER_VERSION || skip < 0) throw malformed("The ResourceManager header is invalid", "ResourceManager header", 4);
			const managerBody = cursor.offset;
			if (managerBody + skip > fileSize) throw truncatedInput(FORMAT, "The ResourceManager header extends past the end of the resource set", {
				offset: managerBody,
				field: "ResourceManager header",
				extent: {
					availableBytes: fileSize,
					requiredBytes: managerBody + skip
				}
			});
			if (managerBody + skip > limits.header_bytes) throw overLimit("header_bytes", limits, managerBody + skip, "The ResourceManager header exceeds the header byte allowance");
			let readerType = null;
			let resourceSetType = null;
			if (managerHeaderVersion === NAMED_MANAGER_HEADER_VERSION) {
				readerType = cursor.utf8("Resource reader type");
				resourceSetType = cursor.utf8("Resource set type");
				if (cursor.offset > managerBody + skip) throw malformed("The ResourceManager type names exceed the declared header length", "ResourceManager header length", 8);
			}
			cursor.offset = managerBody + skip;
			const setStart = cursor.offset;
			const version = cursor.i32("RuntimeResourceSet version");
			if (!RESOURCE_SET_VERSIONS.some((known) => known === version)) throw unsupportedInput(FORMAT, `RuntimeResourceSet version ${String(version)} is not supported`, {
				offset: setStart,
				field: "RuntimeResourceSet version"
			});
			const resourceCount = cursor.i32("Resource count");
			if (resourceCount < 0) throw malformed("The resource count is negative", "Resource count", setStart + 4);
			if (resourceCount > limits.resource_count) throw overLimit("resource_count", limits, resourceCount, "The resource set declares more resources than the allowance");
			const typeCount = cursor.i32("Type count");
			if (typeCount < 0) throw malformed("The type count is negative", "Type count", setStart + 8);
			if (typeCount > limits.type_count) throw overLimit("type_count", limits, typeCount, "The resource set declares more types than the allowance");
			const typeNames = [];
			for (let index = 0; index < typeCount; index += 1) {
				typeNames.push(cursor.utf8(`Type name ${String(index)}`));
				if (cursor.offset > limits.header_bytes) throw overLimit("header_bytes", limits, cursor.offset, "The type table exceeds the header byte allowance");
			}
			cursor.offset += (8 - cursor.offset % 8) % 8;
			const tableBytes = cursor.offset + resourceCount * 8 + 4;
			if (tableBytes > limits.header_bytes) throw overLimit("header_bytes", limits, tableBytes, "The hash and position tables exceed the header byte allowance");
			const nameHashes = [];
			for (let index = 0; index < resourceCount; index += 1) nameHashes.push(cursor.i32("Name hash"));
			const positionsStart = cursor.offset;
			const namePositions = [];
			for (let index = 0; index < resourceCount; index += 1) namePositions.push(cursor.i32("Name position"));
			const dataSectionOffset = cursor.i32("Data section offset");
			const nameSectionOffset = cursor.offset;
			if (dataSectionOffset < nameSectionOffset || dataSectionOffset > fileSize) throw malformed("The data section offset lies outside the resource set", "Data section offset", nameSectionOffset - 4);
			if (dataSectionOffset > limits.header_bytes) throw overLimit("header_bytes", limits, dataSectionOffset, "The name section exceeds the header byte allowance");
			const nameSectionBytes = dataSectionOffset - nameSectionOffset;
			const stray = namePositions.findIndex((position) => position < 0 || position >= nameSectionBytes);
			if (stray !== -1) throw malformed("A name position lies outside the name section", "Name position", positionsStart + stray * 4);
			return {
				managerHeaderVersion,
				readerType,
				resourceSetType,
				version,
				resourceCount,
				typeNames,
				nameHashes,
				namePositions,
				nameSectionOffset,
				dataSectionOffset
			};
		};
		UTF16LE = new TextDecoder("utf-16le", {
			fatal: true,
			ignoreBOM: true
		});
		readDotnetResourceName = (nameSection, position) => {
			const bytes = nameSection.bytes;
			const length = readInt7(bytes, position);
			if (!length.ok) return err("The resource name length is malformed");
			const start = position + length.value.size;
			const byteLength = length.value.value;
			if (byteLength < 0 || byteLength % 2 !== 0) return err("The resource name length is not a UTF-16 byte count");
			const end = start + byteLength;
			if (end + 4 > bytes.length) return err("The resource name extends past the name section");
			return ok({
				nameBytes: bytes.subarray(start, end),
				dataOffset: nameSection.i32(end)
			});
		};
		decodeDotnetResourceName = (nameBytes) => {
			try {
				return UTF16LE.decode(nameBytes);
			} catch {
				return null;
			}
		};
		dotnetResourceNameHash = (name) => {
			let hash = 5381;
			for (let index = 0; index < name.length; index += 1) hash = (Math.imul(hash, 33) ^ name.charCodeAt(index)) >>> 0;
			return hash | 0;
		};
		FIXED_SIZES = {
			2: 1,
			3: 2,
			4: 1,
			5: 1,
			6: 2,
			7: 2,
			8: 4,
			9: 4,
			10: 8,
			11: 8,
			12: 4,
			13: 8,
			14: 16,
			15: 8,
			16: 8
		};
		finiteOrNull = (value) => Number.isFinite(value) && !Object.is(value, -0) ? value : null;
		decimalText = (reader, offset) => {
			const low = BigInt(reader.u32(offset));
			const middle = BigInt(reader.u32(offset + 4));
			const high = BigInt(reader.u32(offset + 8));
			const flags = reader.u32(offset + 12);
			const scale = flags >>> 16 & 255;
			if ((flags & 0x7f00ffff) !== 0 || scale > 28) return null;
			const digits = (high << 64n | middle << 32n | low).toString().padStart(scale + 1, "0");
			const whole = digits.slice(0, digits.length - scale);
			const fraction = digits.slice(digits.length - scale);
			const sign = (flags & 0x80000000) !== 0 && /[1-9]/u.test(digits) ? "-" : "";
			return scale === 0 ? `${sign}${whole}` : `${sign}${whole}.${fraction}`;
		};
		TICKS_PER_MILLISECOND = 10000n;
		EPOCH_OFFSET_MS = 62135596800000n;
		dateTimeValue = (raw) => {
			const kindBits = Number(BigInt.asUintN(64, raw) >> 62n);
			const kind = kindBits === 0 ? "unspecified" : kindBits === 1 ? "utc" : "local";
			let ticks = BigInt.asUintN(62, raw);
			const margin = kind === "local" ? 504000000000n : 0n;
			const ceiling = 1n << 62n;
			if (ticks >= ceiling - margin) ticks -= ceiling;
			if (ticks > 3155378975999999999n + margin) {
				return {
					text: null,
					kind
				};
			}
			const remainder = (ticks % TICKS_PER_MILLISECOND + TICKS_PER_MILLISECOND) % TICKS_PER_MILLISECOND;
			const milliseconds = (ticks - remainder) / TICKS_PER_MILLISECOND - EPOCH_OFFSET_MS;
			const date = new Date(Number(milliseconds));
			const iso = date.toISOString();
			const subMillisecond = remainder.toString().padStart(4, "0");
			const text = `${iso.slice(0, -1)}${subMillisecond}${kind === "unspecified" ? "" : "Z"}`;
			return {
				text,
				kind
			};
		};
		primitiveValue = (code, reader, offset) => {
			switch (code) {
				case 2: return { value: reader.u8(offset) !== 0 };
				case 3: {
					const unit = reader.u16(offset);
					return { value: unit >= 55296 && unit <= 57343 ? null : String.fromCharCode(unit) };
				}
				case 4: return { value: reader.u8(offset) };
				case 5: return { value: reader.i8(offset) };
				case 6: return { value: reader.i16(offset) };
				case 7: return { value: reader.u16(offset) };
				case 8: return { value: reader.i32(offset) };
				case 9: return { value: reader.u32(offset) };
				case 10: return { value: reader.i64(offset).toString() };
				case 11: return { value: reader.word(offset, 64).toString() };
				case 12: return { value: finiteOrNull(reader.f32(offset)) };
				case 13: return { value: finiteOrNull(reader.f64(offset)) };
				case 14: return { value: decimalText(reader, offset) };
				case 15: {
					const { text, kind } = dateTimeValue(reader.i64(offset));
					return {
						value: text,
						dateTimeKind: kind
					};
				}
				case 16: return { value: reader.i64(offset).toString() };
				default: return { value: null };
			}
		};
		resourcePayloadRange = (base, valueKind, payloadStart, payloadLength) => ok({
			...base,
			valueKind,
			payloadStart,
			payloadLength,
			value: null
		});
		readDotnetResourceValue = (reader, entry, extent, version, typeNames) => {
			const bytes = reader.bytes;
			const code = readInt7(bytes, entry);
			if (!code.ok) return err("The entry's type code is malformed");
			const start = code.value.size;
			if (start > extent) return err("The entry's type code overruns its data");
			const remaining = extent - start;
			const raw = code.value.value;
			if (version === 1 && raw === -1) return ok({
				valueKind: "null",
				typeCode: null,
				typeCodeName: null,
				userTypeName: null,
				payloadStart: start,
				payloadLength: 0,
				value: null
			});
			if (version !== 1 && raw < 0) return err("The entry's type code is negative");
			if (version === 1 || raw >= FIRST_USER_TYPE_CODE) {
				const userTypeName = typeNames[version === 1 ? raw : raw - FIRST_USER_TYPE_CODE];
				if (userTypeName === undefined) return err("The entry names a type outside the type table");
				return ok({
					valueKind: "serialized",
					typeCode: version === 1 ? null : raw,
					typeCodeName: null,
					userTypeName,
					payloadStart: start,
					payloadLength: remaining,
					value: null
				});
			}
			const codeName = typeCodeName(raw) ?? null;
			const base = {
				typeCode: raw,
				typeCodeName: codeName,
				userTypeName: null
			};
			if (codeName === null) return resourcePayloadRange(base, "unknown", start, remaining);
			if (raw === 0) return resourcePayloadRange(base, "null", start, 0);
			if (raw === 1) {
				const length = readInt7(bytes, entry + start);
				if (!length.ok || length.value.value < 0) return err("The string length is malformed");
				const payloadStart = start + length.value.size;
				if (payloadStart + length.value.value > extent) return err("The string overruns the entry");
				return resourcePayloadRange(base, "string", payloadStart, length.value.value);
			}
			if (raw === 32 || raw === 33) {
				if (remaining < 4 || bytes.length < entry + start + 4) return err("The byte length is truncated");
				const length = reader.i32(entry + start);
				if (length < 0 || length > remaining - 4) return err("The byte payload overruns the entry");
				return resourcePayloadRange(base, raw === 32 ? "bytes" : "stream", start + 4, length);
			}
			const size = FIXED_SIZES[raw];
			if (size === undefined || size > remaining || bytes.length < entry + start + size) return err(`The ${codeName} value is truncated`);
			return ok({
				...base,
				valueKind: "scalar",
				payloadStart: start,
				payloadLength: size,
				...primitiveValue(raw, reader, entry + start)
			});
		};
	})))();
}

export { DOTNET_DATE_TIME_KINDS, DOTNET_RESOURCE_TYPE_CODE_NAMES, DOTNET_RESOURCE_VALUE_KINDS, decodeDotnetResourceName, dotnetResourceNameHash, dotnetResourcesLimitName, hasDotnetResourcesHeader, init_dotnetResources, readDotnetResourceName, readDotnetResourceSetHeader, readDotnetResourceValue, readInt7 };