import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { Budget, MAX_KUBERNETES_AUDIT_LINE_BYTES, ParseFailureError, decodeLimit, decodeUtf8PreservingBomOrNull, init_artifactReaderLimits, init_budget, init_parseFailure, init_strictUtf8, isHostLimitFailure, malformedInput, strictUtf8Decoder, truncatedInput, unrecognizedInput, unsupportedInput } from "./cliOutput-BEhRRYpR.js";
import { BinaryReader, hasElfMagic, init_binaryContainer, init_isSafeByteRange, init_partitionPoint, init_portablePathSegment, isPortablePathSegment, isSafeByteRange, partitionPoint, readInt32At, readUint16At, readUint32At, readUint64At, safeUnsignedBinaryNumber } from "./peSectionHeader-DEa34S86.js";
import { err, init_result, ok } from "./cliBuiltinArguments-0yBMiUKC.js";
import { CoverageAccumulator, init_coverageAccumulator } from "./coverageAccumulator-DgxE2Gj-.js";
import { boundedList, init_boundedList } from "./boundedList-DSoe_Ykn.js";
import { Asn1BerFailure, Asn1BerReader, init_asn1Ber, readAsn1BerHeader } from "./asn1Ber-C1j93Hhb.js";
import { byteToHex, init_byteToHex } from "./byteToHex-Dt4L2mVr.js";
import { init_elfFixedHeader, readElfFixedHeader } from "./elfFixedHeader-BzaHd_aX.js";
import { elfProgramHeaderWidth, init_elfProgramHeader, init_elfRawTableDeclarations, readElfProgramHeader, readElfRawTableDeclarations } from "./elfRawTableDeclarations-BKJiXpVG.js";
import { init_kubernetesAuditRecord, isTokenizerDepth } from "./kubernetesAuditRecord-BaKhLsbh.js";
import { z } from "zod";
import { createHash } from "node:crypto";
import { getManyValues, isMany, none } from "stream-chain/defs.js";
import { jsonParser } from "stream-json/core/parser.js";

// dist/domain/formatMetadata/primitives.js
var offset$1, uint32, uint8, uint16, sha256Hex, byteRange;
function init_primitives() {
	return (init_primitives = __esmMin((() => {
		offset$1 = z.number().int().min(0).max(Number.MAX_SAFE_INTEGER);
		uint32 = z.number().int().min(0).max(0xffffffff);
		uint8 = z.number().int().min(0).max(255);
		uint16 = z.number().int().min(0).max(65535);
		sha256Hex = z.string().regex(/^[0-9a-f]{64}$/u);
		byteRange = z.strictObject({
			offset: offset$1,
			length: offset$1
		});
	})))();
}

// dist/domain/apple/image4.js
var IMAGE4_MAX_DEPTH, IMAGE4_MAX_ELEMENTS, IMAGE4_MAX_PROPERTIES, IMAGE4_MAX_STRING_BYTES, IMAGE4_MAX_OCTET_HEX_BYTES, IMAGE4_MAX_INTEGER_BYTES, IMAGE4_MAX_NESTED_BYTES, IMAGE4_MAX_DECODED_PRIMITIVE_BYTES, IMAGE4_MAX_RETAINED_BYTES, IMAGE4_DER_DEPTH_LIMIT, IMAGE4_DER_ELEMENTS_LIMIT, IMAGE4_PROPERTIES_LIMIT, IMAGE4_STRING_BYTES_LIMIT, FORMAT, IMAGE4_LZFSE_MAGICS, IMAGE4_COMPRESSIONS, IMAGE4_PAYLOAD_MAGICS, MAGICS, UNIVERSAL_SEQUENCE, UNIVERSAL_IA5_STRING, IMAGE4_PREFIX_BYTES, image4PrefixMagic, hasImage4Prefix, depthLimit, elementLimit, propertyLimit, stringLimit, Notes, PropertyCounter, readExact, countNodes, minimalWidth, nonMinimalLengthOctets, MAX_HEADER_BYTES, berFailure, readHeader, parseDer, identifierOctets, nonMinimalLength, isNonMinimalInteger, noteStructure, Walk, endOf, fileOffset, rawTagOf, tagClassOf, UNIVERSAL, STRING_TAGS, universalTag, isPrimitive, isSequence, isSet, noteConstructedString, tagNumberOf, isPrivateTagged, isConstructed, contentRange, encodedRange, hexTag, fourCharCode, unknownTag, PRINTABLE_STRING, ia5Text, unwrapPrivate, integerDecimal, UNSIGNED_DECIMAL, decodeInteger, decodeOctet, decodeBoolean, isScalar, scalarSlot, decodeScalar, tryProperty, takeProperties, uint32Integer, looksLikeKeybagEntry, finishKeybag, keybagEntries, asKeybag, printable, IMAGE4_MANIFEST_VERSION, IMAGE4_COMPRESSION_LZFSE, COMPLZSS_UNCOMPRESSED_SIZE_OFFSET, COMPLZSS_UNCOMPRESSED_SIZE_BYTES, asCompression, startsWith, isLzfseMagic, lzfseBlockMagic, sniffPayload, buildPayload, parseManifestKids, entryName, unreadableEntry, consumeManifest, collectRestoreNames, parseRestore, derEntry, wrappedSequence, assignSlots, IMG4_LAYOUT, img4Slots, isContextWrapper, inspectImage4;
function init_image4() {
	return (init_image4 = __esmMin((() => {
		init_asn1Ber();
		init_binaryContainer();
		init_budget();
		init_parseFailure();
		init_strictUtf8();
		init_byteToHex();
		init_isSafeByteRange();
		IMAGE4_MAX_DEPTH = 32;
		IMAGE4_MAX_ELEMENTS = 4096;
		IMAGE4_MAX_PROPERTIES = 256;
		IMAGE4_MAX_STRING_BYTES = 4096;
		IMAGE4_MAX_OCTET_HEX_BYTES = 64;
		IMAGE4_MAX_INTEGER_BYTES = 16;
		IMAGE4_MAX_NESTED_BYTES = 256 * 1024;
		IMAGE4_MAX_DECODED_PRIMITIVE_BYTES = IMAGE4_MAX_STRING_BYTES;
		IMAGE4_MAX_RETAINED_BYTES = 8 * 1024 * 1024;
		IMAGE4_DER_DEPTH_LIMIT = "image4_der_depth";
		IMAGE4_DER_ELEMENTS_LIMIT = "image4_der_elements";
		IMAGE4_PROPERTIES_LIMIT = "image4_properties";
		IMAGE4_STRING_BYTES_LIMIT = "image4_string_bytes";
		FORMAT = "apple-img4";
		IMAGE4_LZFSE_MAGICS = [
			"bvx2",
			"bvx1",
			"bvxn",
			"bvx-"
		];
		IMAGE4_COMPRESSIONS = [
			"none",
			"unknown",
			...IMAGE4_LZFSE_MAGICS,
			"complzss"
		];
		IMAGE4_PAYLOAD_MAGICS = [...IMAGE4_LZFSE_MAGICS, "complzss"];
		MAGICS = new Set([
			"IMG4",
			"IM4P",
			"IM4M"
		]);
		UNIVERSAL_SEQUENCE = 16;
		UNIVERSAL_IA5_STRING = 22;
		IMAGE4_PREFIX_BYTES = 16;
		image4PrefixMagic = (prefix) => {
			let outer;
			let inner;
			try {
				outer = readAsn1BerHeader(prefix, 0, prefix.length);
				if (outer.tagClass !== "universal" || outer.tagNumber !== UNIVERSAL_SEQUENCE || !outer.constructed) return undefined;
				inner = readAsn1BerHeader(prefix, outer.headerLength, prefix.length);
			} catch (cause) {
				if (cause instanceof Asn1BerFailure) return undefined;
				throw cause;
			}
			if (inner.tagClass !== "universal" || inner.tagNumber !== UNIVERSAL_IA5_STRING || inner.constructed || inner.length !== 4) return undefined;
			const at = outer.headerLength + inner.headerLength;
			if (at + 4 > prefix.length) return undefined;
			const magic = String.fromCharCode(prefix[at] ?? 0, prefix[at + 1] ?? 0, prefix[at + 2] ?? 0, prefix[at + 3] ?? 0);
			return MAGICS.has(magic) ? magic : undefined;
		};
		hasImage4Prefix = (prefix) => image4PrefixMagic(prefix) !== undefined;
		depthLimit = () => {
			throw decodeLimit(FORMAT, `Image4 DER nesting exceeds ${32} levels. This release has no runtime override.`, {
				name: IMAGE4_DER_DEPTH_LIMIT,
				maximum: 32
			});
		};
		elementLimit = () => {
			throw decodeLimit(FORMAT, `Image4 DER element count exceeds ${IMAGE4_MAX_ELEMENTS}. This release has no runtime override.`, {
				name: IMAGE4_DER_ELEMENTS_LIMIT,
				maximum: IMAGE4_MAX_ELEMENTS
			});
		};
		propertyLimit = () => {
			throw decodeLimit(FORMAT, `Image4 property count exceeds ${256}. This release has no runtime override.`, {
				name: IMAGE4_PROPERTIES_LIMIT,
				maximum: 256
			});
		};
		stringLimit = (offset, length) => {
			throw decodeLimit(FORMAT, `Image4 string at offset ${offset} is ${length} bytes, above the ${IMAGE4_MAX_STRING_BYTES}-byte allowance. This release has no runtime override.`, {
				name: IMAGE4_STRING_BYTES_LIMIT,
				maximum: IMAGE4_MAX_STRING_BYTES
			}, { offset });
		};
		Notes = class {
			items = [];
			#seen = new Set();
			add(message) {
				if (this.#seen.has(message)) return;
				this.#seen.add(message);
				this.items.push(message);
			}
		};
		PropertyCounter = class {
			#rows = new Budget(256);
			charge() {
				this.#rows.charge(1, propertyLimit);
			}
		};
		readExact = async (source, offset, length) => {
			if (!isSafeByteRange(offset, length) || offset + length > source.length) throw truncatedInput(FORMAT, `Image4 value at offset ${offset} extends past the ${source.length}-byte file.`, { offset });
			if (length === 0) return Buffer.alloc(0);
			const chunk = await source.read(offset, length);
			if (chunk.length !== length) throw truncatedInput(FORMAT, `Image4 read at offset ${offset} returned ${chunk.length} of ${length} bytes.`, { offset });
			return Buffer.from(chunk);
		};
		countNodes = (node) => {
			let count = 1;
			for (const child of node.children) count += countNodes(child);
			return count;
		};
		minimalWidth = (length) => length < 256 ? 1 : length < 65536 ? 2 : length < 16777216 ? 3 : 4;
		nonMinimalLengthOctets = (lengthOctets, contentLength) => contentLength < 128 ? lengthOctets !== 1 : lengthOctets - 1 !== minimalWidth(contentLength);
		MAX_HEADER_BYTES = 1 + 5 + 1 + 4;
		berFailure = (cause, offset) => {
			if (cause.truncated) throw truncatedInput(FORMAT, cause.message, {
				offset,
				cause
			});
			throw malformedInput(FORMAT, cause.message, {
				offset,
				cause
			});
		};
		readHeader = async (source, offset, limit) => {
			if (offset >= limit || offset + 2 > limit) throw truncatedInput(FORMAT, `Image4 value at offset ${offset} is truncated.`, { offset });
			const peek = await readExact(source, offset, Math.min(MAX_HEADER_BYTES, limit - offset));
			let header;
			try {
				header = readAsn1BerHeader(peek, 0, peek.length);
			} catch (cause) {
				if (!(cause instanceof Asn1BerFailure)) throw cause;
				return berFailure(cause, offset);
			}
			const contentStart = offset + header.headerLength;
			const length = header.length;
			const indefinite = length === null;
			const contentEnd = indefinite ? limit : contentStart + length;
			if (!indefinite && (!Number.isSafeInteger(contentEnd) || contentEnd > limit)) throw truncatedInput(FORMAT, `Image4 value at offset ${offset} extends past its parent.`, { offset });
			return {
				...header,
				indefinite,
				start: offset,
				contentStart,
				contentEnd,
				end: contentEnd,
				nonMinimal: !indefinite && nonMinimalLengthOctets(header.headerLength - header.identifierLength, length)
			};
		};
		parseDer = (bytes, maxNodes, maxDepth) => {
			try {
				return new Asn1BerReader(bytes, maxNodes, maxDepth).read();
			} catch (cause) {
				if (!(cause instanceof Asn1BerFailure)) throw cause;
				if (cause.constraint?.resource === "depth") depthLimit();
				if (cause.constraint?.resource === "nodes") elementLimit();
				if (cause.truncated) throw truncatedInput(FORMAT, cause.message, { cause });
				throw malformedInput(FORMAT, cause.message, { cause });
			}
		};
		identifierOctets = (node) => {
			if ((node.tag & 31) !== 31) return 1;
			let octets = 1;
			for (let rest = node.tagNumber; rest > 0; rest = Math.floor(rest / 128)) octets += 1;
			return octets;
		};
		nonMinimalLength = (node) => node.lengthForm === "definite" && nonMinimalLengthOctets(node.contentStart - node.start - identifierOctets(node), node.contentEnd - node.contentStart);
		isNonMinimalInteger = (bytes) => {
			if (bytes.length <= 1) return false;
			const first = bytes[0] ?? 0;
			const second = bytes[1] ?? 0;
			return first === 0 && (second & 128) === 0 || first === 255 && (second & 128) !== 0;
		};
		noteStructure = (node, notes, base) => {
			const offset = base + node.start;
			if (node.lengthForm === "indefinite") notes.add(`Image4 value at offset ${offset} uses indefinite length.`);
			else if (nonMinimalLength(node)) notes.add(`Image4 value at offset ${offset} uses a non-minimal length.`);
			noteConstructedString(node, notes, offset);
			const universal = node.tagClass === "universal";
			if (universal && node.tagNumber === UNIVERSAL.boolean && !node.constructed) {
				const byte = node.content[0];
				if (node.content.length !== 1 || byte !== 0 && byte !== 255) notes.add(`Image4 boolean at offset ${offset} is not canonical.`);
			}
			if (universal && node.tagNumber === UNIVERSAL.integer && !node.constructed && isNonMinimalInteger(node.content)) notes.add(`Image4 integer at offset ${offset} is not minimally encoded.`);
			for (const child of node.children) noteStructure(child, notes, base);
		};
		Walk = class {
			source;
			notes;
			#elements = new Budget(IMAGE4_MAX_ELEMENTS);
			/** Encoded bytes this walk may load and retain as parsed trees. */
			#retained = new Budget(IMAGE4_MAX_RETAINED_BYTES);
			/** Children of a header-walked value, read and charged exactly once. */
			#spanChildren = new WeakMap();
			constructor(source, notes) {
				this.source = source;
				this.notes = notes;
			}
			charge(count) {
				this.#elements.charge(count, elementLimit);
			}
			adopt(bytes, base, depth) {
				const remaining = this.#elements.remaining;
				const node = parseDer(bytes, remaining, 32 - depth);
				this.charge(countNodes(node));
				noteStructure(node, this.notes, base);
				return {
					kind: "node",
					node,
					base,
					end: base + node.end
				};
			}
			async readValue(offset, depth, limit) {
				if (depth > 32) depthLimit();
				const header = await readHeader(this.source, offset, limit);
				if (header.indefinite) {
					const span = limit - offset;
					if (span > 262144 || !this.#retain(span)) {
						this.notes.add(`Image4 value at offset ${offset} uses indefinite length and is not bounded within ${IMAGE4_MAX_NESTED_BYTES} bytes.`);
						this.charge(1);
						return {
							kind: "stopped",
							offset,
							header
						};
					}
					return this.adopt(await readExact(this.source, offset, span), offset, depth);
				}
				if (header.nonMinimal) this.notes.add(`Image4 value at offset ${offset} uses a non-minimal length.`);
				const encoded = header.end - header.start;
				const opaque = !header.constructed && header.contentEnd - header.contentStart > IMAGE4_MAX_DECODED_PRIMITIVE_BYTES;
				const parseable = encoded <= 262144 && !opaque;
				if (parseable && (!header.constructed || this.#retain(encoded))) return this.adopt(await readExact(this.source, offset, encoded), offset, depth);
				this.charge(1);
				noteConstructedString(header, this.notes, offset);
				const span = {
					kind: "span",
					header
				};
				if (header.constructed) await this.childrenOf(span, depth);
				return span;
			}
			/** Reserve `bytes` of retained tree before loading them. */
			#retain(bytes) {
				return this.#retained.tryCharge(bytes);
			}
			/**
			* The children of a constructed value. A tree-parsed node already holds its
			* charged children; a header-walked value reads its children on first use
			* and returns the same values afterwards, so asking twice charges nothing.
			*/
			async childrenOf(value, depth) {
				if (value.kind === "stopped") return [];
				if (value.kind === "node") return value.node.children.map((child) => ({
					kind: "node",
					node: child,
					base: value.base,
					end: value.base + child.end
				}));
				if (!value.header.constructed) return [];
				const cached = this.#spanChildren.get(value.header);
				if (cached !== undefined) return cached;
				const children = [];
				let cursor = value.header.contentStart;
				while (cursor < value.header.contentEnd) {
					const child = await this.readValue(cursor, depth + 1, value.header.contentEnd);
					if (child.kind === "stopped") {
						children.push(child);
						if (child.header.contentStart < value.header.contentEnd) this.notes.add(`Image4 values after offset ${child.offset} in the value at offset ${value.header.start} were not examined.`);
						break;
					}
					const end = endOf(child);
					if (end <= cursor) throw malformedInput(FORMAT, "DER value did not advance.", { offset: cursor });
					children.push(child);
					cursor = end;
				}
				this.#spanChildren.set(value.header, children);
				return children;
			}
		};
		endOf = (value) => {
			if (value.kind === "node") return value.end;
			if (value.kind === "span") return value.header.end;
			return value.offset;
		};
		fileOffset = (value) => {
			if (value.kind === "node") return value.base + value.node.start;
			if (value.kind === "span") return value.header.start;
			return value.offset;
		};
		rawTagOf = (value) => {
			if (value.kind === "node") return value.node.tag;
			return value.header.tag;
		};
		tagClassOf = (value) => {
			if (value.kind === "node") return value.node.tagClass;
			return value.header.tagClass;
		};
		UNIVERSAL = {
			boolean: 1,
			integer: 2,
			octetString: 4,
			utf8String: 12,
			sequence: UNIVERSAL_SEQUENCE,
			set: 17,
			printableString: 19,
			ia5String: UNIVERSAL_IA5_STRING
		};
		STRING_TAGS = new Set([
			UNIVERSAL.utf8String,
			UNIVERSAL.printableString,
			UNIVERSAL.ia5String
		]);
		universalTag = (value) => value !== undefined && tagClassOf(value) === "universal" ? tagNumberOf(value) : undefined;
		isPrimitive = (value, tag) => value !== undefined && universalTag(value) === tag && !isConstructed(value);
		isSequence = (value) => value !== undefined && universalTag(value) === UNIVERSAL.sequence && isConstructed(value);
		isSet = (value) => value !== undefined && universalTag(value) === UNIVERSAL.set && isConstructed(value);
		noteConstructedString = ({ tagClass, tagNumber, constructed }, notes, offset) => {
			if (constructed && tagClass === "universal" && (STRING_TAGS.has(tagNumber) || tagNumber === UNIVERSAL.octetString)) notes.add(`Image4 value at offset ${offset} is a constructed string or octet.`);
		};
		tagNumberOf = (value) => {
			if (value.kind === "node") return value.node.tagNumber;
			return value.header.tagNumber;
		};
		isPrivateTagged = (value) => value.kind !== "stopped" && tagClassOf(value) === "private" && isConstructed(value);
		isConstructed = (value) => {
			if (value.kind === "node") return value.node.constructed;
			return value.header.constructed;
		};
		contentRange = (value) => {
			if (value.kind === "node") return {
				offset: value.base + value.node.contentStart,
				length: value.node.contentEnd - value.node.contentStart
			};
			if (value.kind === "span" && !value.header.indefinite) return {
				offset: value.header.contentStart,
				length: value.header.contentEnd - value.header.contentStart
			};
			return undefined;
		};
		encodedRange = (value) => {
			if (value.kind === "stopped") return undefined;
			const offset = fileOffset(value);
			const end = endOf(value);
			if (end < offset) return undefined;
			return {
				offset,
				length: end - offset
			};
		};
		hexTag = (tag) => byteToHex(tag ?? 0);
		fourCharCode = (tagNumber) => {
			if (tagNumber === undefined || !Number.isSafeInteger(tagNumber) || tagNumber < 0 || tagNumber > 0xffffffff) return undefined;
			const text = String.fromCharCode(Math.floor(tagNumber / 16777216) & 255, tagNumber >>> 16 & 255, tagNumber >>> 8 & 255, tagNumber & 255);
			return /^[\x20-\x7e]{4}$/u.test(text) ? text : undefined;
		};
		unknownTag = (value, notes) => {
			const tag = rawTagOf(value);
			const highTag = tag !== undefined && (tag & 31) === 31;
			const number = tagNumberOf(value);
			const label = highTag ? ` number ${String(number ?? 0)}${fourCharCode(number) === undefined ? "" : ` (${fourCharCode(number) ?? ""})`}` : "";
			notes.add(`Unknown Image4 tag 0x${hexTag(tag)}${label} at offset ${fileOffset(value)}`);
		};
		PRINTABLE_STRING = /^[A-Za-z0-9 '()+,\-./:=?]*$/u;
		ia5Text = (value, notes) => {
			if (value === undefined || value.kind === "stopped") return undefined;
			if (!STRING_TAGS.has(universalTag(value) ?? -1) || isConstructed(value)) return undefined;
			const range = contentRange(value);
			if (range !== undefined && range.length > 4096) stringLimit(range.offset, range.length);
			if (value.kind !== "node") return undefined;
			const { node, base } = value;
			const offset = base + node.start;
			if (node.tagNumber === UNIVERSAL.utf8String) {
				const text = decodeUtf8PreservingBomOrNull(node.content);
				if (text === null) notes?.add(`Image4 UTF8String at offset ${offset} is not valid UTF-8.`);
				return text ?? undefined;
			}
			for (const byte of node.content) if (byte > 127) {
				notes?.add(`Image4 ${node.tagNumber === UNIVERSAL.ia5String ? "IA5String" : "PrintableString"} at offset ${offset} has a byte outside ASCII.`);
				return undefined;
			}
			const text = node.content.toString("latin1");
			if (node.tagNumber === UNIVERSAL.printableString && !PRINTABLE_STRING.test(text)) notes?.add(`Image4 PrintableString at offset ${offset} has characters outside its repertoire.`);
			return text;
		};
		unwrapPrivate = async (value, walk, depth, notes) => {
			if (!isPrivateTagged(value)) return value;
			const kids = await walk.childrenOf(value, depth);
			const inner = kids[0];
			if (kids.length !== 1 || inner === undefined || !isSequence(inner)) return value;
			const code = fourCharCode(tagNumberOf(value));
			const name = ia5Text((await walk.childrenOf(inner, depth + 1))[0]);
			if (name !== undefined && code !== name) notes.add(`Image4 entry ${printable(name) ?? "with an unprintable name"} at offset ${fileOffset(value)} has a private tag that does not match its name.`);
			return inner;
		};
		integerDecimal = (bytes) => {
			let magnitude = 0n;
			for (const byte of bytes) magnitude = magnitude << 8n | BigInt(byte);
			if (((bytes[0] ?? 0) & 128) !== 0) magnitude -= 1n << BigInt(bytes.length) * 8n;
			return magnitude.toString(10);
		};
		UNSIGNED_DECIMAL = /^(?:0|[1-9]\d{0,39})$/u;
		decodeInteger = (value, notes) => {
			const range = contentRange(value);
			const length = range?.length ?? 0;
			const offset = range?.offset ?? fileOffset(value);
			if (value.kind !== "node" || value.node.constructed || length === 0 || length > 16) {
				notes.add(`Image4 integer at offset ${offset} is ${length} bytes; the value is omitted.`);
				return {
					type: "omitted",
					byte_length: length
				};
			}
			return {
				type: "integer",
				decimal: integerDecimal(value.node.content)
			};
		};
		decodeOctet = (value, notes) => {
			const range = contentRange(value);
			const length = range?.length ?? 0;
			if (value.kind !== "node" || value.node.constructed || length > 64) {
				notes.add(`Image4 octet property is ${length} bytes; the value is omitted.`);
				return {
					type: "omitted",
					byte_length: length
				};
			}
			return {
				type: "octet",
				hex: value.node.content.toString("hex")
			};
		};
		decodeBoolean = (value, notes) => {
			if (value.kind !== "node" || value.node.content.length !== 1) {
				notes.add(`Image4 boolean at offset ${fileOffset(value)} is not canonical.`);
				return {
					type: "omitted",
					byte_length: contentRange(value)?.length ?? 0
				};
			}
			const byte = value.node.content[0] ?? 0;
			return {
				type: "boolean",
				value: byte !== 0
			};
		};
		isScalar = (value) => isPrimitive(value, UNIVERSAL.integer) || isPrimitive(value, UNIVERSAL.boolean) || isPrimitive(value, UNIVERSAL.octetString);
		scalarSlot = async (value, walk, depth) => {
			if (isScalar(value)) return value;
			if (!isSet(value) && !isSequence(value)) return undefined;
			const kids = await walk.childrenOf(value, depth + 1);
			const only = kids[0];
			return kids.length === 1 && only !== undefined && isScalar(only) ? only : undefined;
		};
		decodeScalar = (value, notes) => {
			const tag = universalTag(value);
			if (tag === UNIVERSAL.integer) return decodeInteger(value, notes);
			if (tag === UNIVERSAL.boolean) return decodeBoolean(value, notes);
			if (tag === UNIVERSAL.octetString) return decodeOctet(value, notes);
			unknownTag(value, notes);
			return {
				type: "omitted",
				byte_length: contentRange(value)?.length ?? 0
			};
		};
		tryProperty = async (value, walk, depth, notes, counter) => {
			const entry = await unwrapPrivate(value, walk, depth, notes);
			if (!isSequence(entry)) return "no";
			const kids = await walk.childrenOf(entry, depth + 1);
			const name = ia5Text(kids[0], notes);
			if (name === undefined) return "no";
			if (name === "MANB" || name === "MANP" || name === "IM4M") return "no";
			const slot = kids[1];
			if (slot === undefined) return "no";
			const scalar = await scalarSlot(slot, walk, depth);
			if (scalar === undefined) return "no";
			if (name.length === 0) {
				notes.add(`Image4 property at offset ${fileOffset(value)} has an empty name.`);
				return "ignored";
			}
			for (const extra of kids.slice(2)) unknownTag(extra, notes);
			counter.charge();
			return {
				name,
				value: decodeScalar(scalar, notes)
			};
		};
		takeProperties = async (value, walk, depth, notes, counter, into) => {
			if (value.kind === "stopped" || !isSet(value) && !isSequence(value)) {
				unknownTag(value, notes);
				return;
			}
			const kids = await walk.childrenOf(value, depth);
			for (const kid of kids) {
				const attempt = await tryProperty(kid, walk, depth + 1, notes, counter);
				if (attempt === "no") unknownTag(kid, notes);
				else if (attempt !== "ignored") into.push(attempt);
			}
		};
		uint32Integer = (value) => {
			if (value === undefined || value.kind !== "node" || value.node.constructed) return undefined;
			const content = value.node.content;
			if (content.length === 0 || ((content[0] ?? 0) & 128) !== 0) return undefined;
			const bytes = content.length > 1 && content[0] === 0 ? content.subarray(1) : content;
			if (bytes.length > 4) return undefined;
			let number = 0;
			for (const byte of bytes) number = number * 256 + byte;
			return number;
		};
		looksLikeKeybagEntry = (kids) => {
			const type = kids[0];
			const iv = kids[1];
			const key = kids[2];
			return type !== undefined && iv !== undefined && key !== undefined && kids.length === 3 && isPrimitive(type, UNIVERSAL.integer) && isPrimitive(iv, UNIVERSAL.octetString) && isPrimitive(key, UNIVERSAL.octetString);
		};
		finishKeybag = (entries, notes) => {
			const types = [];
			for (const entry of entries) {
				const type = uint32Integer(entry[0]);
				if (type === undefined) {
					notes.add(`Image4 keybag type at offset ${entry[0] === undefined ? 0 : fileOffset(entry[0])} does not fit in an unsigned 32-bit integer.`);
					continue;
				}
				types.push(type);
			}
			return {
				count: entries.length,
				types
			};
		};
		keybagEntries = async (value, walk, depth) => {
			if (!isSequence(value)) return undefined;
			const entries = [];
			for (const kid of await walk.childrenOf(value, depth)) {
				if (!isSequence(kid)) return undefined;
				const inner = await walk.childrenOf(kid, depth + 1);
				if (!looksLikeKeybagEntry(inner)) return undefined;
				entries.push(inner);
			}
			return entries;
		};
		asKeybag = async (value, walk, depth, notes) => {
			if (universalTag(value) !== UNIVERSAL.octetString) return undefined;
			const offset = fileOffset(value);
			if (isConstructed(value)) {
				notes.add(`Image4 keybag at offset ${offset} is a constructed OCTET STRING and was not decoded.`);
				return "unrecognized";
			}
			if (value.kind !== "node") {
				notes.add(`Image4 keybag at offset ${offset} is larger than ${IMAGE4_MAX_DECODED_PRIMITIVE_BYTES} bytes and was not decoded.`);
				return "unrecognized";
			}
			const { node, base } = value;
			let inner;
			try {
				inner = walk.adopt(node.content, base + node.contentStart, depth + 1);
			} catch (cause) {
				if (!(cause instanceof ParseFailureError) || cause.kind === "limit") throw cause;
				notes.add(`Image4 keybag at offset ${offset} is not valid DER.`);
				return "unrecognized";
			}
			if (!isSequence(inner)) {
				notes.add(`Image4 keybag at offset ${offset} does not hold a DER SEQUENCE.`);
				return "unrecognized";
			}
			if (endOf(inner) !== base + node.contentEnd) notes.add(`Image4 keybag at offset ${offset} has bytes after its DER SEQUENCE.`);
			const entries = await keybagEntries(inner, walk, depth + 1);
			if (entries === undefined) {
				notes.add(`Image4 keybag at offset ${offset} has an unrecognized layout.`);
				return "unrecognized";
			}
			if (entries.length === 0) notes.add(`Image4 keybag at offset ${offset} is empty.`);
			return finishKeybag(entries, notes);
		};
		printable = (text) => {
			if (text.length === 0 || text.length > 64) return undefined;
			for (let index = 0; index < text.length; index += 1) {
				const code = text.charCodeAt(index);
				if (code < 32 || code > 126) return undefined;
			}
			return text;
		};
		IMAGE4_MANIFEST_VERSION = "0";
		IMAGE4_COMPRESSION_LZFSE = 1;
		COMPLZSS_UNCOMPRESSED_SIZE_OFFSET = 12;
		COMPLZSS_UNCOMPRESSED_SIZE_BYTES = 16;
		asCompression = async (value, walk, depth, notes) => {
			if (!isSequence(value)) return undefined;
			const kids = await walk.childrenOf(value, depth);
			const algorithmValue = kids[0];
			const sizeValue = kids[1];
			if (kids.length !== 2 || algorithmValue === undefined || sizeValue === undefined || !isPrimitive(algorithmValue, UNIVERSAL.integer) || !isPrimitive(sizeValue, UNIVERSAL.integer)) return undefined;
			const algorithm = uint32Integer(algorithmValue);
			const decoded = decodeInteger(sizeValue, notes);
			const offset = fileOffset(sizeValue);
			if (decoded.type !== "integer") return {
				algorithm,
				size: null
			};
			if (!UNSIGNED_DECIMAL.test(decoded.decimal)) {
				notes.add(`Image4 uncompressed size at offset ${offset} is negative (${decoded.decimal}); the size is unknown.`);
				return {
					algorithm,
					size: null
				};
			}
			const size = Number(decoded.decimal);
			if (!Number.isSafeInteger(size)) {
				notes.add(`Image4 uncompressed size at offset ${offset} (${decoded.decimal}) exceeds the largest exact integer; the size is unknown.`);
				return {
					algorithm,
					size: null
				};
			}
			return {
				algorithm,
				size
			};
		};
		startsWith = (bytes, text) => {
			if (bytes.length < text.length) return false;
			for (let index = 0; index < text.length; index += 1) if (bytes[index] !== text.charCodeAt(index)) return false;
			return true;
		};
		isLzfseMagic = (magic) => IMAGE4_LZFSE_MAGICS.includes(magic);
		lzfseBlockMagic = (bytes) => {
			for (const magic of IMAGE4_LZFSE_MAGICS) if (startsWith(bytes, magic)) return magic;
			return undefined;
		};
		sniffPayload = async (source, offset, length, notes) => {
			if (length <= 0) return {
				magic: null,
				uncompressed: null
			};
			const wanted = Math.min(COMPLZSS_UNCOMPRESSED_SIZE_BYTES, length);
			const bytes = await readExact(source, offset, wanted);
			const lzfse = lzfseBlockMagic(bytes);
			if (lzfse !== undefined) return {
				magic: lzfse,
				uncompressed: null
			};
			if (startsWith(bytes, "bvx")) {
				const label = printable(bytes.subarray(0, 4).toString("latin1"));
				notes.add(label === undefined ? "Image4 payload begins with an unknown bvx magic." : `Image4 payload magic ${label} is an unrecognized bvx prefix.`);
			}
			if (!startsWith(bytes, "complzss")) return {
				magic: null,
				uncompressed: null
			};
			if (length < COMPLZSS_UNCOMPRESSED_SIZE_BYTES) {
				notes.add("Image4 complzss payload is shorter than 16 bytes; uncompressed size is unknown.");
				return {
					magic: "complzss",
					uncompressed: null
				};
			}
			return {
				magic: "complzss",
				uncompressed: new BinaryReader(bytes, false, FORMAT).u32(COMPLZSS_UNCOMPRESSED_SIZE_OFFSET)
			};
		};
		buildPayload = async (kids, walk, depth, source, notes) => {
			let index = 1;
			const isText = (value) => value !== undefined && STRING_TAGS.has(universalTag(value) ?? -1);
			const typeValue = isText(kids[index]) ? kids[index++] : undefined;
			const descriptionValue = isText(kids[index]) ? kids[index++] : undefined;
			const slot = kids[index];
			const extras = [];
			let payloadValue;
			let unsupportedPayload = false;
			if (slot !== undefined) {
				index += 1;
				if (slot.kind === "stopped") {
					unsupportedPayload = true;
					notes.add(`Image4 payload at offset ${slot.offset} was not bounded; its bytes are not exposed.`);
				} else if (isPrimitive(slot, UNIVERSAL.octetString)) payloadValue = slot;
				else if (universalTag(slot) === UNIVERSAL.octetString) {
					unsupportedPayload = true;
					notes.add(`Image4 payload at offset ${fileOffset(slot)} is a constructed OCTET STRING; its bytes are not exposed.`);
				} else extras.push(slot);
			}
			for (const kid of kids.slice(index)) extras.push(kid);
			const type = ia5Text(typeValue, notes) ?? "";
			const description = ia5Text(descriptionValue, notes) ?? null;
			if (type.length === 0) notes.add("Image4 payload type is absent.");
			else if (type.length !== 4) notes.add(`Image4 payload type is ${type.length} characters.`);
			if (descriptionValue === undefined) notes.add("Image4 payload description is absent.");
			let keybag;
			let compression;
			let slotIndex = 0;
			const keybagSlot = extras[slotIndex];
			if (keybagSlot !== undefined && universalTag(keybagSlot) === UNIVERSAL.octetString) {
				keybag = await asKeybag(keybagSlot, walk, depth + 1, notes);
				slotIndex += 1;
			}
			const compressionSlot = extras[slotIndex];
			if (isSequence(compressionSlot)) {
				compression = await asCompression(compressionSlot, walk, depth + 1, notes);
				if (compression === undefined) unknownTag(compressionSlot, notes);
				slotIndex += 1;
			}
			for (const extra of extras.slice(slotIndex)) {
				if (tagClassOf(extra) === "context" && tagNumberOf(extra) === 0) notes.add(`Image4 payload properties (PAYP) at offset ${fileOffset(extra)} were not decoded.`);
				else unknownTag(extra, notes);
			}
			if (payloadValue === undefined || type.length === 0) {
				if (!unsupportedPayload) notes.add("Image4 payload octet string is absent.");
				return {
					payload: null,
					entry: null
				};
			}
			const range = contentRange(payloadValue);
			if (range === undefined) {
				notes.add("Image4 payload octet string is absent.");
				return {
					payload: null,
					entry: null
				};
			}
			const encrypted = keybag !== undefined;
			const sniffed = await sniffPayload(source, range.offset, range.length, notes);
			let algorithm = encrypted ? "unknown" : sniffed.magic ?? "none";
			let uncompressed = !encrypted && sniffed.magic === "complzss" ? sniffed.uncompressed : null;
			if (compression !== undefined) {
				if (compression.algorithm !== IMAGE4_COMPRESSION_LZFSE) {
					notes.add(compression.algorithm === undefined ? "Image4 compression algorithm does not fit in an unsigned 32-bit integer." : `Image4 compression algorithm ${compression.algorithm} is not LZFSE (1).`);
					if (encrypted || sniffed.magic === null) algorithm = "unknown";
				} else {
					if (sniffed.magic !== null && !isLzfseMagic(sniffed.magic)) notes.add(`Image4 compression bvx2 disagrees with payload magic ${sniffed.magic}.`);
					algorithm = "bvx2";
					uncompressed = compression.size;
				}
			}
			if (encrypted && compression === undefined) notes.add("Image4 payload is encrypted and has no compression field; its compression is unknown.");
			const bag = keybag === "unrecognized" ? undefined : keybag;
			return {
				payload: {
					type,
					description,
					offset: range.offset,
					length: range.length,
					compression: algorithm,
					uncompressed_size: uncompressed,
					payload_magic: sniffed.magic,
					encrypted,
					keybag_count: keybag === undefined ? 0 : bag?.count ?? null,
					keybag_types: keybag === undefined ? [] : bag?.types ?? null
				},
				entry: {
					role: "payload",
					path: "payload",
					offset: range.offset,
					length: range.length,
					encrypted,
					compression: algorithm
				}
			};
		};
		parseManifestKids = async (kids, walk, depth, notes, counter) => {
			if (ia5Text(kids[0], notes) !== "IM4M") return undefined;
			let version = null;
			const versionValue = kids[1];
			if (!isPrimitive(versionValue, UNIVERSAL.integer)) notes.add("Image4 manifest version is absent.");
			else {
				const decoded = decodeInteger(versionValue, notes);
				if (decoded.type === "integer" && UNSIGNED_DECIMAL.test(decoded.decimal)) {
					version = decoded.decimal;
					if (version !== IMAGE4_MANIFEST_VERSION) notes.add(`Image4 manifest version ${version} is not ${IMAGE4_MANIFEST_VERSION}, the only version the reference implementations describe; its layout is assumed unchanged.`);
				} else notes.add("Image4 manifest version is not an unsigned decimal.");
			}
			const contents = {
				properties: [],
				objects: []
			};
			const body = kids[2];
			if (body === undefined) notes.add("Image4 manifest body is absent.");
			else await consumeManifest(body, walk, depth + 1, notes, counter, contents);
			let signatureSize = null;
			const signature = kids[3];
			if (signature === undefined) notes.add("Image4 manifest signature is absent.");
			else if (isPrimitive(signature, UNIVERSAL.octetString)) signatureSize = contentRange(signature)?.length ?? null;
			else unknownTag(signature, notes);
			let certificateChainSize = null;
			const certificates = kids[4];
			if (isSequence(certificates)) certificateChainSize = contentRange(certificates)?.length ?? null;
			else if (certificates !== undefined) unknownTag(certificates, notes);
			for (const extra of kids.slice(5)) unknownTag(extra, notes);
			return {
				version,
				...contents,
				signature_size: signatureSize,
				certificate_chain_size: certificateChainSize
			};
		};
		entryName = (kids, notes) => {
			const first = kids[0];
			if (first === undefined || !STRING_TAGS.has(universalTag(first) ?? -1)) return { kind: "container" };
			const name = ia5Text(first, notes);
			return name === undefined ? { kind: "unreadable" } : {
				kind: "named",
				name
			};
		};
		unreadableEntry = (value, notes) => {
			notes.add(`Image4 entry at offset ${fileOffset(value)} has a name that could not be read; its value was not decoded.`);
		};
		consumeManifest = async (value, walk, depth, notes, counter, contents) => {
			if (value.kind === "stopped") {
				unknownTag(value, notes);
				return;
			}
			if (isPrivateTagged(value)) {
				const inner = await unwrapPrivate(value, walk, depth, notes);
				if (inner !== value && entryName(await walk.childrenOf(inner, depth + 1), notes).kind !== "named") {
					unreadableEntry(value, notes);
					return;
				}
				if (inner !== value) {
					await consumeManifest(inner, walk, depth + 1, notes, counter, contents);
					return;
				}
			}
			const kids = await walk.childrenOf(value, depth);
			const named = entryName(kids, notes);
			if (named.kind === "unreadable") {
				unreadableEntry(value, notes);
				return;
			}
			if (named.kind === "container") {
				if (isSequence(value) || isSet(value)) {
					for (const kid of kids) await consumeManifest(kid, walk, depth + 1, notes, counter, contents);
					return;
				}
				unknownTag(value, notes);
				return;
			}
			if (!isSequence(value)) {
				unknownTag(value, notes);
				return;
			}
			const { name } = named;
			if ((name === "MANB" || name === "MANP") && kids.length < 2) notes.add(`Image4 ${name} entry at offset ${fileOffset(value)} has no body after its name.`);
			if (name === "MANB") {
				for (const kid of kids.slice(1)) await consumeManifest(kid, walk, depth + 1, notes, counter, contents);
				return;
			}
			if (name === "MANP") {
				const body = kids[1];
				if (body !== undefined) await takeProperties(body, walk, depth + 1, notes, counter, contents.properties);
				for (const extra of kids.slice(2)) unknownTag(extra, notes);
				return;
			}
			if (name.length === 0) {
				notes.add(`Image4 object at offset ${fileOffset(value)} has an empty name.`);
				return;
			}
			const body = kids[1];
			if (body === undefined) {
				unknownTag(value, notes);
				return;
			}
			const objectProperties = [];
			await takeProperties(body, walk, depth + 1, notes, counter, objectProperties);
			for (const extra of kids.slice(2)) unknownTag(extra, notes);
			let digest = null;
			for (const property of objectProperties) if (property.name === "DGST" && property.value.type === "octet") digest = property.value.hex;
			contents.objects.push({
				name,
				digest_hex: digest,
				properties: objectProperties
			});
		};
		collectRestoreNames = async (value, walk, depth, counter, names) => {
			if (value.kind === "stopped") {
				unknownTag(value, walk.notes);
				return;
			}
			if (isPrivateTagged(value)) {
				const inner = await unwrapPrivate(value, walk, depth, walk.notes);
				const kids = inner === value ? [] : await walk.childrenOf(inner, depth + 1);
				const named = entryName(kids, walk.notes);
				if (named.kind !== "named" || named.name.length === 0 || kids.length < 2) {
					unreadableEntry(value, walk.notes);
					return;
				}
				if (kids.length > 2) walk.notes.add(`Image4 restore entry at offset ${fileOffset(value)} has ${kids.length - 2} fields after its value that were not decoded.`);
				counter.charge();
				names.push(named.name);
				return;
			}
			const kids = await walk.childrenOf(value, depth);
			const named = entryName(kids, walk.notes);
			if (named.kind === "unreadable") {
				unreadableEntry(value, walk.notes);
				return;
			}
			if (named.kind === "container") {
				if (isSet(value)) {
					for (const kid of kids) await collectRestoreNames(kid, walk, depth + 1, counter, names);
					return;
				}
				unknownTag(value, walk.notes);
				return;
			}
			const { name } = named;
			if (name.length > 0 && kids.length >= 2 && isSequence(value)) {
				if (kids.length > 2) walk.notes.add(`Image4 restore entry at offset ${fileOffset(value)} has ${kids.length - 2} fields after its value that were not decoded.`);
				counter.charge();
				names.push(name);
				return;
			}
			unknownTag(value, walk.notes);
		};
		parseRestore = async (value, walk, depth, counter) => {
			const kids = await walk.childrenOf(value, depth);
			if (ia5Text(kids[0], walk.notes) !== "IM4R") return undefined;
			if (kids.length < 2) walk.notes.add(`Image4 IM4R entry at offset ${fileOffset(value)} has no body after its name.`);
			const names = [];
			for (const kid of kids.slice(1)) await collectRestoreNames(kid, walk, depth + 1, counter, names);
			return {
				properties_present: names,
				values: "redacted"
			};
		};
		derEntry = (role, { offset, length }) => ({
			role,
			path: `${role}.der`,
			offset,
			length,
			encrypted: false,
			compression: "none"
		});
		wrappedSequence = async (value, walk, depth) => {
			const kids = await walk.childrenOf(value, depth);
			const [first, ...rest] = kids;
			for (const extra of rest) if (extra.kind !== "stopped") unknownTag(extra, walk.notes);
			return isSequence(first) && first.kind !== "stopped" ? first : undefined;
		};
		assignSlots = (values, layout) => {
			const slots = new Map();
			const extras = [];
			let next = 0;
			for (const value of values) {
				const context = tagClassOf(value) === "context" ? tagNumberOf(value) : undefined;
				const at = context === undefined ? next < layout.length ? next : -1 : layout.findIndex((slot, index) => index >= next && slot.context === context);
				const slot = at < 0 ? undefined : layout[at];
				if (slot === undefined) extras.push(value);
				else {
					slots.set(slot.key, value);
					next = at + 1;
				}
			}
			return {
				slots,
				extras
			};
		};
		IMG4_LAYOUT = [
			{ key: "payload" },
			{
				key: "manifest",
				context: 0
			},
			{
				key: "restore",
				context: 1
			}
		];
		img4Slots = async (kids, walk, notes, counter) => {
			const { slots, extras } = assignSlots(kids.slice(1), IMG4_LAYOUT);
			let payloadKids;
			const payloadSlot = slots.get("payload");
			if (payloadSlot !== undefined) {
				const inner = isSequence(payloadSlot) ? await walk.childrenOf(payloadSlot, 1) : [];
				if (ia5Text(inner[0], notes) === "IM4P") payloadKids = inner;
				else unknownTag(payloadSlot, notes);
			}
			let manifest;
			const manifestSlot = slots.get("manifest");
			if (manifestSlot !== undefined) {
				const inner = isContextWrapper(manifestSlot) ? await wrappedSequence(manifestSlot, walk, 1) : undefined;
				const innerKids = inner === undefined ? [] : await walk.childrenOf(inner, 2);
				const facts = await parseManifestKids(innerKids, walk, 2, notes, counter);
				const range = inner === undefined ? undefined : encodedRange(inner);
				if (facts !== undefined && range !== undefined) manifest = {
					facts,
					range
				};
				else unknownTag(manifestSlot, notes);
			}
			let restore;
			const restoreSlot = slots.get("restore");
			if (restoreSlot !== undefined) {
				const inner = isContextWrapper(restoreSlot) ? await wrappedSequence(restoreSlot, walk, 1) : undefined;
				const facts = inner === undefined ? undefined : await parseRestore(inner, walk, 2, counter);
				const range = inner === undefined ? undefined : encodedRange(inner);
				if (facts !== undefined && range !== undefined) restore = {
					facts,
					range
				};
				else unknownTag(restoreSlot, notes);
			}
			for (const extra of extras) unknownTag(extra, notes);
			return {
				payloadKids,
				manifest,
				restore
			};
		};
		isContextWrapper = (value) => value.kind !== "stopped" && tagClassOf(value) === "context" && isConstructed(value);
		inspectImage4 = async (source) => {
			if (source.length <= 0) return {
				kind: "unrecognized",
				detail: "Image4 magic is not IM4P, IMG4, or IM4M."
			};
			const prefix = await readExact(source, 0, Math.min(source.length, 16));
			const magic = image4PrefixMagic(prefix);
			if (magic === undefined) return {
				kind: "unrecognized",
				detail: "Image4 magic is not IM4P, IMG4, or IM4M."
			};
			const notes = new Notes();
			const counter = new PropertyCounter();
			const walk = new Walk(source, notes);
			const root = await walk.readValue(0, 0, source.length);
			if (root.kind === "stopped") return {
				kind: "image4",
				facts: {
					kind: "apple-img4",
					magic,
					payload: null,
					manifest: null,
					restore_info: null,
					trailing_bytes: null
				},
				entries: [],
				limitations: notes.items
			};
			const rootEnd = endOf(root);
			const trailing = source.length > rootEnd ? source.length - rootEnd : 0;
			if (trailing > 0) notes.add(`Image4 container ends at ${rootEnd}; ${trailing} trailing bytes were not decoded.`);
			if (!isSequence(root)) throw malformedInput(FORMAT, "Image4 root is not a SEQUENCE.", { offset: 0 });
			const kids = await walk.childrenOf(root, 0);
			const rootMagic = ia5Text(kids[0], notes);
			if (rootMagic !== "IMG4" && rootMagic !== "IM4P" && rootMagic !== "IM4M") throw malformedInput(FORMAT, "Image4 magic is not IM4P, IMG4, or IM4M.", { offset: fileOffset(kids[0] ?? root) });
			const entries = [];
			let payload = null;
			let manifest = null;
			let restore = null;
			if (rootMagic === "IM4P") {
				const built = await buildPayload(kids, walk, 0, source, notes);
				payload = built.payload;
				if (built.entry !== null) entries.push(built.entry);
			} else if (rootMagic === "IM4M") {
				manifest = await parseManifestKids(kids, walk, 0, notes, counter) ?? null;
				const range = encodedRange(root);
				if (manifest !== null && range !== undefined) entries.push(derEntry("manifest", range));
			} else {
				const slots = await img4Slots(kids, walk, notes, counter);
				const payloadKids = slots.payloadKids;
				manifest = slots.manifest?.facts ?? null;
				restore = slots.restore?.facts ?? null;
				if (slots.manifest !== undefined) entries.push(derEntry("manifest", slots.manifest.range));
				if (slots.restore !== undefined) entries.push(derEntry("restore-info", slots.restore.range));
				if (payloadKids === undefined) notes.add("Image4 container has no IM4P payload.");
				else {
					const built = await buildPayload(payloadKids, walk, 1, source, notes);
					payload = built.payload;
					if (built.entry !== null) entries.unshift(built.entry);
				}
			}
			return {
				kind: "image4",
				facts: {
					kind: "apple-img4",
					magic: rootMagic,
					payload,
					manifest,
					restore_info: restore,
					trailing_bytes: trailing
				},
				entries,
				limitations: notes.items
			};
		};
	})))();
}

// dist/kernel/flagNames.js
var flagNames;
function init_flagNames() {
	return (init_flagNames = __esmMin((() => {
		flagNames = (word, bits) => {
			const names = [];
			for (const [mask, name] of bits) if ((word & mask) !== 0) names.push(name);
			return names;
		};
	})))();
}

// dist/domain/firmware/mcuboot.js
var MCUBOOT_MAGIC, MCUBOOT_LEGACY_V1_MAGIC, MCUBOOT_HEADER_MIN_BYTES, MCUBOOT_TLV_INFO_BYTES, MCUBOOT_TLV_RECORD_HEADER_BYTES, MCUBOOT_PROTECTED_TLV_MAGIC, MCUBOOT_TLV_MAGIC, MCUBOOT_INLINE_TLV_LIMIT, MCUBOOT_V1_REFUSAL, MCUBOOT_INVENTORY_SCOPE, FLAG_BITS, MCUBOOT_FLAG_NAMES, KNOWN_FLAGS_MASK, ENCRYPTED_FLAGS_MASK, COMPRESSED_FLAGS_MASK, TLV_TYPE_NAMES, DIGEST_SPECS, KEYHASH_BYTES, SIGNATURE_TYPES, ENCRYPTION_TLV_TYPES, parseVersion, recognizeMcubootPrefix, parseMcubootHeader, parseMcubootTlvInfo, parseMcubootTlvArea;
function init_mcuboot() {
	return (init_mcuboot = __esmMin((() => {
		init_flagNames();
		init_binaryContainer();
		init_parseFailure();
		init_result();
		MCUBOOT_MAGIC = 0x96f3b83d;
		MCUBOOT_LEGACY_V1_MAGIC = 0x96f3b83c;
		MCUBOOT_HEADER_MIN_BYTES = 32;
		MCUBOOT_TLV_INFO_BYTES = 4;
		MCUBOOT_TLV_RECORD_HEADER_BYTES = 4;
		MCUBOOT_PROTECTED_TLV_MAGIC = 26888;
		MCUBOOT_TLV_MAGIC = 26887;
		MCUBOOT_INLINE_TLV_LIMIT = 128;
		MCUBOOT_V1_REFUSAL = "Legacy MCUboot v1 images (magic 0x96f3b83c) are not supported; only 0x96f3b83d MCUboot images are decoded.";
		MCUBOOT_INVENTORY_SCOPE = "MCUboot inventory parses the little-endian 0x96f3b83d image header and optional 0x6908 protected and 0x6907 unprotected TLV areas, checks unencrypted SHA-256/SHA-384/SHA-512 image digests against header + payload + protected TLVs, and exposes payload.bin and present TLV blocks. Signatures are not cryptographically verified, wrapped encryption keys are not copied into metadata, encrypted or compressed payloads are not decrypted or decompressed, and nothing is executed.";
		FLAG_BITS = [
			[1, "pic"],
			[4, "encrypted-aes128"],
			[8, "encrypted-aes256"],
			[16, "non-bootable"],
			[32, "ram-load"],
			[256, "rom-fixed"],
			[512, "compressed-lzma1"],
			[1024, "compressed-lzma2"],
			[2048, "compressed-arm-thumb"]
		];
		MCUBOOT_FLAG_NAMES = [
			"pic",
			"encrypted-aes128",
			"encrypted-aes256",
			"non-bootable",
			"ram-load",
			"rom-fixed",
			"compressed-lzma1",
			"compressed-lzma2",
			"compressed-arm-thumb"
		];
		KNOWN_FLAGS_MASK = FLAG_BITS.reduce((mask, [bit]) => mask | bit, 0) >>> 0;
		ENCRYPTED_FLAGS_MASK = 4 | 8;
		COMPRESSED_FLAGS_MASK = 512 | 1024 | 2048;
		TLV_TYPE_NAMES = {
			1: "keyhash",
			2: "pubkey",
			16: "sha256",
			17: "sha384",
			18: "sha512",
			32: "rsa2048-pss",
			33: "ecdsa224",
			34: "ecdsa-sig",
			35: "rsa3072-pss",
			36: "ed25519",
			37: "sig-pure",
			48: "enc-rsa2048",
			49: "enc-kw",
			50: "enc-ec256",
			51: "enc-x25519",
			64: "dependency",
			80: "sec-cnt",
			96: "boot-record"
		};
		DIGEST_SPECS = {
			16: {
				algorithm: "sha256",
				bytes: 32
			},
			17: {
				algorithm: "sha384",
				bytes: 48
			},
			18: {
				algorithm: "sha512",
				bytes: 64
			}
		};
		KEYHASH_BYTES = new Set(Object.values(DIGEST_SPECS).map(({ bytes }) => bytes));
		SIGNATURE_TYPES = {
			32: "rsa2048-pss",
			33: "ecdsa224",
			34: "ecdsa-sig",
			35: "rsa3072-pss",
			36: "ed25519"
		};
		ENCRYPTION_TLV_TYPES = {
			48: "enc-rsa2048",
			49: "enc-kw",
			50: "enc-ec256",
			51: "enc-x25519"
		};
		parseVersion = (reader, offset) => {
			const major = reader.u8(offset);
			const minor = reader.u8(offset + 1);
			const revision = reader.u16(offset + 2);
			const buildNum = reader.u32(offset + 4);
			return {
				major,
				minor,
				revision,
				buildNum,
				text: `${String(major)}.${String(minor)}.${String(revision)}+${String(buildNum)}`
			};
		};
		recognizeMcubootPrefix = (prefix) => {
			if (prefix.length < 4) return undefined;
			const magic = ((prefix[0] ?? 0) | (prefix[1] ?? 0) << 8 | (prefix[2] ?? 0) << 16 | (prefix[3] ?? 0) << 24) >>> 0;
			if (magic === 0x96f3b83d) return "mcuboot";
			if (magic === 0x96f3b83c) return "mcuboot-v1";
			return undefined;
		};
		parseMcubootHeader = (bytes) => {
			if (bytes.length < 32) return err(truncatedInput("mcuboot", `MCUboot header is truncated: ${String(bytes.length)} bytes, expected at least ${String(32)}`, {
				offset: 0,
				field: "image_header",
				extent: {
					availableBytes: bytes.length,
					requiredBytes: 32
				}
			}));
			const reader = new BinaryReader(Buffer.from(bytes.buffer, bytes.byteOffset, 32), true, "mcuboot");
			const magic = reader.u32(0);
			if (magic !== 0x96f3b83d) return err(malformedInput("mcuboot", `MCUboot magic mismatch: expected 0x${MCUBOOT_MAGIC.toString(16)}, found 0x${magic.toString(16).padStart(8, "0")}`, {
				offset: 0,
				field: "ih_magic"
			}));
			const loadAddress = reader.u32(4);
			const headerSize = reader.u16(8);
			if (headerSize < 32) return err(malformedInput("mcuboot", `byte offset 8: ih_hdr_size ${String(headerSize)} is smaller than the 32-byte MCUboot image_header`, {
				offset: 8,
				field: "ih_hdr_size"
			}));
			const protectedTlvSize = reader.u16(10);
			if (protectedTlvSize !== 0 && protectedTlvSize < 4) return err(malformedInput("mcuboot", `byte offset 10: nonzero ih_protect_tlv_size ${String(protectedTlvSize)} is smaller than the 4-byte image_tlv_info header`, {
				offset: 10,
				field: "ih_protect_tlv_size"
			}));
			const imageSize = reader.u32(12);
			const flags = reader.u32(16);
			const unknownFlags = (flags & ~KNOWN_FLAGS_MASK) >>> 0;
			return ok({
				magic,
				loadAddress,
				headerSize,
				protectedTlvSize,
				imageSize,
				flags,
				flagNames: flagNames(flags, FLAG_BITS),
				unknownFlags,
				encryptedFlag: (flags & ENCRYPTED_FLAGS_MASK) !== 0,
				compressedFlag: (flags & COMPRESSED_FLAGS_MASK) !== 0,
				version: parseVersion(reader, 20),
				pad1: reader.u32(28)
			});
		};
		parseMcubootTlvInfo = (infoBytes, expectedMagic, baseOffset) => {
			if (infoBytes.length < 4) return err(truncatedInput("mcuboot", `byte offset ${String(baseOffset)}: MCUboot TLV info header is truncated (${String(infoBytes.length)} of 4 bytes)`, {
				offset: baseOffset,
				field: "image_tlv_info",
				extent: {
					availableBytes: baseOffset + infoBytes.length,
					requiredBytes: baseOffset + 4
				}
			}));
			const magic = (infoBytes[0] ?? 0) | (infoBytes[1] ?? 0) << 8;
			const totalBytes = (infoBytes[2] ?? 0) | (infoBytes[3] ?? 0) << 8;
			if (magic !== expectedMagic) return err(malformedInput("mcuboot", `byte offset ${String(baseOffset)}: expected TLV info magic 0x${expectedMagic.toString(16)}, found 0x${magic.toString(16).padStart(4, "0")}`, {
				offset: baseOffset,
				field: "it_magic"
			}));
			if (totalBytes < 4) return err(malformedInput("mcuboot", `byte offset ${String(baseOffset + 2)}: it_tlv_tot ${String(totalBytes)} is smaller than the 4-byte TLV info header`, {
				offset: baseOffset + 2,
				field: "it_tlv_tot"
			}));
			return ok({
				magic,
				totalBytes
			});
		};
		parseMcubootTlvArea = (block, area, baseOffset) => {
			const expectedMagic = area === "protected" ? MCUBOOT_PROTECTED_TLV_MAGIC : MCUBOOT_TLV_MAGIC;
			const info = parseMcubootTlvInfo(block, expectedMagic, baseOffset);
			if (!info.ok) return info;
			const { magic, totalBytes } = info.value;
			if (block.length < totalBytes) return err(truncatedInput("mcuboot", `byte offset ${String(baseOffset)}: ${area} TLV area declares ${String(totalBytes)} bytes, but only ${String(block.length)} bytes remain`, {
				offset: baseOffset,
				field: `${area}_tlv`,
				extent: {
					availableBytes: baseOffset + block.length,
					requiredBytes: baseOffset + totalBytes
				}
			}));
			const reader = new BinaryReader(Buffer.from(block.buffer, block.byteOffset, totalBytes), true, "mcuboot");
			const records = [];
			const digests = [];
			const signatures = [];
			const dependencies = [];
			const encryptionTlvs = [];
			let securityCounter = null;
			let pendingKeyhash = null;
			let cursor = 4;
			let index = 0;
			while (cursor < totalBytes) {
				const entryOffset = baseOffset + cursor;
				if (cursor + 4 > totalBytes) return err(malformedInput("mcuboot", `byte offset ${String(entryOffset)}: ${area} TLV entry ${String(index)} header overruns the ${String(totalBytes)}-byte TLV area`, {
					offset: entryOffset,
					field: "image_tlv_entry"
				}));
				const type = reader.u16(cursor);
				const length = reader.u16(cursor + 2);
				const valueOffset = cursor + 4;
				if (valueOffset + length > totalBytes) return err(malformedInput("mcuboot", `byte offset ${String(entryOffset)}: ${area} TLV entry ${String(index)} (type 0x${type.toString(16)}) declares ${String(length)} bytes past the ${String(totalBytes)}-byte TLV area`, {
					offset: entryOffset,
					field: "it_len"
				}));
				const value = reader.bytes.subarray(valueOffset, valueOffset + length);
				const typeName = TLV_TYPE_NAMES[type] ?? null;
				records.push({
					area,
					index,
					type,
					type_name: typeName,
					offset: entryOffset,
					length
				});
				const digestSpec = DIGEST_SPECS[type];
				if (digestSpec !== undefined) {
					pendingKeyhash = null;
					if (length !== digestSpec.bytes) return err(malformedInput("mcuboot", `byte offset ${String(entryOffset)}: ${digestSpec.algorithm} TLV declares ${String(length)} bytes, expected ${String(digestSpec.bytes)}`, {
						offset: entryOffset,
						field: digestSpec.algorithm
					}));
					digests.push({
						area,
						algorithm: digestSpec.algorithm,
						declared: Buffer.from(value)
					});
				} else if (type === 1) {
					if (!KEYHASH_BYTES.has(length)) return err(malformedInput("mcuboot", `byte offset ${String(entryOffset)}: keyhash TLV declares ${String(length)} bytes, expected 32, 48 or 64`, {
						offset: entryOffset,
						field: "keyhash"
					}));
					pendingKeyhash = Buffer.from(value).toString("hex");
				} else if (SIGNATURE_TYPES[type] !== undefined) {
					signatures.push({
						area,
						type,
						algorithm: SIGNATURE_TYPES[type],
						length,
						keyhash: pendingKeyhash
					});
					pendingKeyhash = null;
				} else {
					pendingKeyhash = null;
					if (ENCRYPTION_TLV_TYPES[type] !== undefined) {
						encryptionTlvs.push(ENCRYPTION_TLV_TYPES[type]);
					} else if (type === 64) {
						if (length !== 12) return err(malformedInput("mcuboot", `byte offset ${String(entryOffset)}: dependency TLV declares ${String(length)} bytes, expected 12`, {
							offset: entryOffset,
							field: "dependency"
						}));
						const depVersion = parseVersion(reader, valueOffset + 4);
						dependencies.push({
							image_id: reader.u8(valueOffset),
							major: depVersion.major,
							minor: depVersion.minor,
							revision: depVersion.revision,
							build_num: depVersion.buildNum,
							version_text: depVersion.text
						});
					} else if (type === 80) {
						if (length !== 4) return err(malformedInput("mcuboot", `byte offset ${String(entryOffset)}: sec-cnt TLV declares ${String(length)} bytes, expected 4`, {
							offset: entryOffset,
							field: "sec-cnt"
						}));
						if (securityCounter === null) securityCounter = reader.u32(valueOffset);
					}
				}
				cursor = valueOffset + length;
				index += 1;
			}
			return ok({
				area,
				magic,
				totalBytes,
				records,
				digests,
				signatures,
				dependencies,
				securityCounter,
				encryptionTlvs
			});
		};
	})))();
}

// dist/domain/qualcommMbnImage.js
var HEADER_BYTES, QUALCOMM_MBN_MAX_HEADER_BYTES, HASH_SEGMENT_TYPE, EXTENDED_PROGRAM_COUNT, UINT32_MAX, HASH_SIZES, sumBounded, sumUint32, sumSafe, rangeLimitation, exceedsEnd, unrecognized, pointerOk, v3PointersPlausible, readRawHeader, fileRanges, decodeMbnHeader, inspectLegacy, hasQualcommMbnHeader, readElfPreface, elfFindings, elfInspection, unreadElfTable, tablePastFile, qualcommMbnElfTableSpan, walkPrograms, locatedHash, hashHeaderRefusal, selectElfHashSegment, qualcommMbnHashHeaderSpan, chooseHash, segmentHashes, formatHashCandidates, hashLimitations, facetFromHeader, truncatedHashHeader, inspectQualcommMbnElf, supplied, inspectElfImage, inspectQualcommMbnImage, qualcommMbnStoredRegions, QUALCOMM_MBN_INLINE_SEGMENT_HASH_LIMIT, qualcommMbnInventoryCoverage;
function init_qualcommMbnImage() {
	return (init_qualcommMbnImage = __esmMin((() => {
		init_binaryContainer();
		init_elfFixedHeader();
		init_elfProgramHeader();
		init_elfRawTableDeclarations();
		init_coverageAccumulator();
		HEADER_BYTES = {
			3: 40,
			5: 40,
			6: 48
		};
		QUALCOMM_MBN_MAX_HEADER_BYTES = HEADER_BYTES[6];
		HASH_SEGMENT_TYPE = 2;
		EXTENDED_PROGRAM_COUNT = 65535;
		UINT32_MAX = 0xffffffff;
		HASH_SIZES = [
			32,
			48,
			20
		];
		sumBounded = (values, ceiling) => {
			let total = 0;
			for (const value of values) {
				if (!Number.isSafeInteger(value) || value < 0 || total > ceiling - value) return null;
				total += value;
			}
			return total;
		};
		sumUint32 = (values) => sumBounded(values, UINT32_MAX);
		sumSafe = (values) => sumBounded(values, Number.MAX_SAFE_INTEGER);
		rangeLimitation = (role, offset, length, boundDescription) => `${role} range ${String(offset)}+${String(length)} exceeds ${boundDescription}`;
		exceedsEnd = (offset, length, end) => length > 0 && (offset > end || length > end - offset);
		unrecognized = (detail) => ({
			kind: "unrecognized",
			detail
		});
		pointerOk = (range, pointer, at) => pointer === at || range.length === 0 && pointer === 0;
		v3PointersPlausible = (raw, ranges) => {
			const { code, signature, certificateChain, header } = ranges;
			const relative = signature.offset - header.offset;
			const destination = raw.imageDestination ?? 0;
			return [
				signature.offset,
				relative,
				destination + (signature.offset - code.offset),
				destination + relative
			].some((start) => {
				const cert = sumUint32([start, signature.length]);
				return cert !== null && pointerOk(signature, raw.signaturePointer, start) && pointerOk(certificateChain, raw.certificateChainPointer, cert);
			});
		};
		readRawHeader = (bytes) => {
			if (bytes.length < 8) return null;
			const reader = new BinaryReader(bytes, true, "qualcomm-mbn");
			const version = reader.u32(4);
			if (version !== 3 && version !== 5 && version !== 6) return null;
			const headerBytes = HEADER_BYTES[version];
			if (bytes.length < headerBytes) return { truncatedVersion: version };
			return {
				imageId: reader.u32(0),
				version,
				imageSource: version === 3 ? reader.u32(8) : null,
				imageSourceName: null,
				imageDestination: version === 3 ? reader.u32(12) : null,
				imageSize: reader.u32(16),
				codeSize: reader.u32(20),
				signaturePointer: reader.u32(24),
				signatureSize: reader.u32(28),
				certificateChainPointer: reader.u32(32),
				certificateChainSize: reader.u32(36),
				metadata0Size: version === 6 ? reader.u32(40) : null,
				metadata1Size: version === 6 ? reader.u32(44) : null,
				qtiSignatureSize: version !== 3 ? reader.u32(8) : null,
				qtiCertificateChainSize: version !== 3 ? reader.u32(12) : null,
				headerBytes
			};
		};
		fileRanges = (raw, base) => {
			let offset = base;
			const next = (length) => {
				const range = {
					offset,
					length
				};
				offset += length;
				return range;
			};
			const optional = (length) => length === null ? null : next(length);
			return {
				header: next(raw.headerBytes),
				metadata0: optional(raw.metadata0Size),
				metadata1: optional(raw.metadata1Size),
				code: next(raw.codeSize),
				qtiSignature: optional(raw.qtiSignatureSize),
				qtiCertificateChain: optional(raw.qtiCertificateChainSize),
				signature: next(raw.signatureSize),
				certificateChain: next(raw.certificateChainSize)
			};
		};
		decodeMbnHeader = (bytes, base, { end, description }, codeRole) => {
			if (!Number.isSafeInteger(end) || base > end) return { kind: "rejected" };
			const raw = readRawHeader(bytes.subarray(0, end - base));
			if (raw !== null && "truncatedVersion" in raw) return {
				kind: "truncated-version",
				version: raw.truncatedVersion
			};
			if (raw === null || raw.codeSize === 0) return { kind: "rejected" };
			const payload = sumUint32([
				raw.codeSize,
				raw.signatureSize,
				raw.certificateChainSize,
				raw.metadata0Size ?? 0,
				raw.metadata1Size ?? 0,
				raw.qtiSignatureSize ?? 0,
				raw.qtiCertificateChainSize ?? 0
			]);
			const imageLength = raw.headerBytes + raw.imageSize;
			if (raw.imageSize !== payload || sumSafe([base, imageLength]) === null) return { kind: "rejected" };
			const ranges = fileRanges(raw, base);
			if (raw.version === 3 && !v3PointersPlausible(raw, ranges)) return { kind: "rejected" };
			const named = [
				["image", {
					offset: base,
					length: imageLength
				}],
				["metadata 0", ranges.metadata0],
				["metadata 1", ranges.metadata1],
				[codeRole, ranges.code],
				["QTI signature", ranges.qtiSignature],
				["QTI certificate chain", ranges.qtiCertificateChain],
				["signature", ranges.signature],
				["certificate chain", ranges.certificateChain]
			];
			const limitations = named.flatMap(([name, range]) => range !== null && exceedsEnd(range.offset, range.length, end) ? [rangeLimitation(name, range.offset, range.length, description)] : []);
			return {
				kind: "header",
				header: raw,
				ranges,
				readableEnd: end,
				limitations
			};
		};
		inspectLegacy = (bytes, fileSize) => {
			const parsed = decodeMbnHeader(bytes, 0, {
				end: fileSize,
				description: `the ${String(fileSize)}-byte file`
			}, "code");
			if (parsed.kind !== "header" || exceedsEnd(parsed.ranges.code.offset, parsed.ranges.code.length, fileSize)) return unrecognized("bytes are not a Qualcomm MBN header");
			return {
				...parsed,
				kind: "legacy"
			};
		};
		hasQualcommMbnHeader = (bytes, fileSize = bytes.length) => !hasElfMagic(bytes) && inspectLegacy(bytes, fileSize).kind === "legacy";
		readElfPreface = (prefix, fileSize) => {
			const header = readElfFixedHeader(prefix, fileSize);
			if (!header.ok) return unrecognized(header.error);
			const tables = readElfRawTableDeclarations(prefix, header.value);
			if (!tables.ok) return unrecognized(tables.error.message);
			return {
				kind: "preface",
				header: header.value,
				programOffset: tables.value.programs.offset,
				programWidth: tables.value.programs.width,
				programCount: tables.value.programs.count
			};
		};
		elfFindings = (limitations, furtherHashSegments = null) => ({
			limitations,
			furtherHashSegments
		});
		elfInspection = (preface, hashSegment, facet, findings) => ({
			kind: "elf",
			elfClass: preface.header.elfClass,
			byteOrder: preface.header.byteOrder,
			machine: preface.header.machine,
			programHeaderCount: preface.programCount === EXTENDED_PROGRAM_COUNT ? null : preface.programCount,
			hashSegment,
			furtherHashSegments: findings.furtherHashSegments,
			facet,
			limitations: findings.limitations
		});
		unreadElfTable = (preface, limitation) => elfInspection(preface, null, null, elfFindings([limitation]));
		tablePastFile = (fileSize) => `program header table extends past the ${String(fileSize)}-byte file`;
		qualcommMbnElfTableSpan = (prefix, fileSize) => {
			const preface = readElfPreface(prefix, fileSize);
			if (preface.kind !== "preface") return preface;
			if (preface.programCount === EXTENDED_PROGRAM_COUNT) return unreadElfTable(preface, "program header count 65535 is the ELF extended numbering sentinel; the hash segment is unknown");
			const offset = safeUnsignedBinaryNumber(preface.programOffset);
			const expected = elfProgramHeaderWidth(preface.header.elfClass);
			if (offset === null) return unreadElfTable(preface, "program header offset does not fit in a safe integer; the hash segment is unknown");
			if (preface.programCount > 0 && preface.programWidth !== expected) return unreadElfTable(preface, `program header entry size ${String(preface.programWidth)} is not the ELF${String(preface.header.elfClass)} size; the hash segment is unknown`);
			const bytes = preface.programCount * preface.programWidth;
			if (!Number.isSafeInteger(bytes) || offset > fileSize || bytes > fileSize - offset) return unreadElfTable(preface, tablePastFile(fileSize));
			if (preface.programCount === 0) return elfInspection(preface, null, null, elfFindings([], []));
			return {
				kind: "span",
				offset,
				length: bytes
			};
		};
		walkPrograms = (table, preface) => {
			const width = elfProgramHeaderWidth(preface.header.elfClass);
			if (table.length % width !== 0) return null;
			const little = preface.header.byteOrder === "little";
			const rows = [];
			for (let index = 0; index < table.length / width; index += 1) {
				const parsed = readElfProgramHeader(table.subarray(index * width, (index + 1) * width), preface.header.elfClass, little);
				if (!parsed.ok) return null;
				rows.push({
					index,
					type: parsed.value.type,
					flags: parsed.value.flags,
					segmentType: parsed.value.flags >>> 24 & 7,
					fileOffset: safeUnsignedBinaryNumber(parsed.value.offset),
					fileSize: safeUnsignedBinaryNumber(parsed.value.fileSize)
				});
			}
			return rows;
		};
		locatedHash = (row) => ({
			programHeaderIndex: row.index,
			offset: row.fileOffset,
			fileSize: row.fileSize
		});
		hashHeaderRefusal = (row, fileSize) => {
			if (row.fileOffset === null || row.fileSize === null) return `hash segment program header ${String(row.index)} file offset or size does not fit in a safe integer`;
			if (row.fileSize === 0) return `hash segment program header ${String(row.index)} declares no file bytes`;
			const remaining = row.fileOffset > fileSize ? 0 : fileSize - row.fileOffset;
			if (remaining < HEADER_BYTES[5]) return `hash segment program header ${String(row.index)} has ${String(remaining)} bytes left in the ${String(fileSize)}-byte file, fewer than 40`;
			if (Math.min(row.fileSize, remaining) < HEADER_BYTES[5]) return `hash segment program header ${String(row.index)} declares ${String(row.fileSize)} file bytes, fewer than a 40-byte MBN header`;
			return null;
		};
		selectElfHashSegment = (prefix, table, fileSize) => {
			const preface = readElfPreface(prefix, fileSize);
			if (preface.kind !== "preface") return preface;
			const rows = walkPrograms(table, preface);
			if (rows === null) return unreadElfTable(preface, "program header table could not be read; the hash segment is unknown");
			const [first, ...rest] = rows.filter((row) => row.segmentType === HASH_SEGMENT_TYPE);
			if (first === undefined) return elfInspection(preface, null, null, elfFindings([], []));
			return {
				kind: "hash-segment",
				preface,
				rows,
				first,
				extras: {
					furtherHashSegments: rest.map((row) => row.index),
					limitations: rest.map((row) => `program header ${String(row.index)} is also a hash segment; REA reports program header ${String(first.index)}`)
				}
			};
		};
		qualcommMbnHashHeaderSpan = (prefix, table, fileSize) => {
			const selected = selectElfHashSegment(prefix, table, fileSize);
			if (selected.kind !== "hash-segment") return selected;
			const { preface, first, extras } = selected;
			const refusal = hashHeaderRefusal(first, fileSize);
			if (refusal !== null) return elfInspection(preface, locatedHash(first), null, elfFindings([refusal, ...extras.limitations], extras.furtherHashSegments));
			const offset = first.fileOffset;
			const fileLength = first.fileSize;
			if (offset === null || fileLength === null) return elfInspection(preface, locatedHash(first), null, elfFindings(extras.limitations, extras.furtherHashSegments));
			const length = Math.min(QUALCOMM_MBN_MAX_HEADER_BYTES, fileLength, fileSize - offset);
			return {
				kind: "span",
				offset,
				length
			};
		};
		chooseHash = (codeSize, programCount) => {
			const candidates = [];
			for (const hashSize of HASH_SIZES) {
				if (codeSize % hashSize !== 0) continue;
				const hashCount = codeSize / hashSize;
				if (hashCount === programCount) return {
					kind: "matched",
					hashSize,
					hashCount
				};
				candidates.push({
					hashSize,
					hashCount
				});
			}
			return candidates.length === 0 ? { kind: "indivisible" } : {
				kind: "mismatched",
				candidates
			};
		};
		segmentHashes = (rows, codeOffset, hashSize) => {
			const hashes = [];
			for (const row of rows) {
				const hashOffset = sumSafe([codeOffset, row.index * hashSize]);
				if (hashOffset === null) return null;
				hashes.push({
					programHeaderIndex: row.index,
					type: row.type,
					flags: row.flags,
					segmentType: row.segmentType,
					fileOffset: row.fileOffset,
					fileSize: row.fileSize,
					hashOffset,
					hashSize
				});
			}
			return hashes;
		};
		formatHashCandidates = (candidates) => {
			const parts = candidates.map(({ hashCount, hashSize }) => `${String(hashCount)} ${String(hashSize)}-byte`);
			if (parts.length === 1) return `${parts[0]} ${candidates[0].hashCount === 1 ? "hash" : "hashes"}`;
			if (parts.length === 2) return `${parts[0]} or ${parts[1]} hashes`;
			return `${parts.slice(0, -1).join(", ")}, or ${parts[parts.length - 1]} hashes`;
		};
		hashLimitations = (codeSize, programCount, chosen, hashes) => {
			if (chosen.kind === "indivisible") return [`code size ${String(codeSize)} is not a whole number of 32-byte, 48-byte, or 20-byte hashes`];
			if (chosen.kind === "mismatched") return [`code size ${String(codeSize)} does not match the ${String(programCount)} program ${programCount === 1 ? "header" : "headers"} (fits ${formatHashCandidates(chosen.candidates)}); hash size and count are unknown`];
			if (hashes === null) return ["hash offsets do not fit in a safe integer"];
			return [];
		};
		facetFromHeader = (parsed, rows) => {
			const chosen = chooseHash(parsed.header.codeSize, rows.length);
			const hashes = chosen.kind === "matched" && !exceedsEnd(parsed.ranges.code.offset, parsed.ranges.code.length, parsed.readableEnd) ? segmentHashes(rows, parsed.ranges.code.offset, chosen.hashSize) : [];
			return {
				facet: {
					header: parsed.header,
					ranges: parsed.ranges,
					readableEnd: parsed.readableEnd,
					hashSize: chosen.kind === "matched" ? chosen.hashSize : null,
					hashCount: chosen.kind === "matched" ? chosen.hashCount : null,
					segmentHashes: hashes ?? []
				},
				limitations: [...parsed.limitations, ...hashLimitations(parsed.header.codeSize, rows.length, chosen, hashes)]
			};
		};
		truncatedHashHeader = (row, version, offset, fileSize) => {
			const left = fileSize - offset;
			const bound = row.fileSize !== null && row.fileSize <= left ? `program header ${String(row.index)} declares ${String(row.fileSize)} file bytes` : `the ${String(fileSize)}-byte file ends ${String(left)} bytes after offset ${String(offset)}`;
			return `hash segment version ${String(version)} needs ${String(HEADER_BYTES[version])} header bytes; ${bound}`;
		};
		inspectQualcommMbnElf = (input) => {
			const selected = selectElfHashSegment(input.prefix, input.table, input.fileSize);
			if (selected.kind !== "hash-segment") return selected;
			const { preface, rows, first, extras } = selected;
			const located = locatedHash(first);
			const { offset, fileSize: segmentSize } = located;
			const remaining = input.fileSize - input.hashOffset;
			const available = Math.min(segmentSize ?? 0, remaining);
			const end = input.hashOffset + available;
			const description = segmentSize !== null && segmentSize <= remaining ? `hash segment range ${String(offset)}+${String(segmentSize)} (p_filesz)` : `the ${String(input.fileSize)}-byte file`;
			const parsed = offset === input.hashOffset && segmentSize !== null ? decodeMbnHeader(input.hashHeader, offset, {
				end,
				description
			}, "hash table") : { kind: "rejected" };
			if (parsed.kind === "truncated-version") return elfInspection(preface, located, null, elfFindings([truncatedHashHeader(first, parsed.version, input.hashOffset, input.fileSize), ...extras.limitations], extras.furtherHashSegments));
			if (parsed.kind === "rejected") return elfInspection(preface, located, null, elfFindings([`hash segment program header ${String(first.index)} is not an MBN header`, ...extras.limitations], extras.furtherHashSegments));
			const facet = facetFromHeader(parsed, rows);
			return elfInspection(preface, located, facet.facet, elfFindings([...facet.limitations, ...extras.limitations], extras.furtherHashSegments));
		};
		supplied = (bytes, offset, length) => {
			if (offset > bytes.length || length > bytes.length - offset) return null;
			return bytes.subarray(offset, offset + length);
		};
		inspectElfImage = (bytes, fileSize) => {
			const prefix = bytes.subarray(0, Math.min(bytes.length, 64));
			const tableSpan = qualcommMbnElfTableSpan(prefix, fileSize);
			if (tableSpan.kind !== "span") return tableSpan;
			const table = supplied(bytes, tableSpan.offset, tableSpan.length);
			if (table === null) return unrecognized("program header table is outside the supplied bytes");
			const hashSpan = qualcommMbnHashHeaderSpan(prefix, table, fileSize);
			if (hashSpan.kind !== "span") return hashSpan;
			const hashHeader = supplied(bytes, hashSpan.offset, hashSpan.length);
			if (hashHeader === null) return unrecognized("hash segment header is outside the supplied bytes");
			return inspectQualcommMbnElf({
				prefix,
				table,
				hashHeader,
				hashOffset: hashSpan.offset,
				fileSize
			});
		};
		inspectQualcommMbnImage = (bytes, fileSize = bytes.length) => hasElfMagic(bytes) ? inspectElfImage(bytes, fileSize) : inspectLegacy(bytes, fileSize);
		qualcommMbnStoredRegions = (inspection) => {
			const layout = inspection.kind;
			const decoded = layout === "legacy" ? inspection : inspection.facet;
			if (decoded === null) return [];
			const { ranges, readableEnd } = decoded;
			const regions = [
				["header", ranges.header],
				[layout === "elf" ? "hash-table" : "code", ranges.code],
				["qti-signature", ranges.qtiSignature],
				["qti-certificate-chain", ranges.qtiCertificateChain],
				["signature", ranges.signature],
				["certificate-chain", ranges.certificateChain],
				["metadata0", ranges.metadata0],
				["metadata1", ranges.metadata1]
			];
			return regions.flatMap(([name, range]) => range === null || range.length === 0 || exceedsEnd(range.offset, range.length, readableEnd) ? [] : [{
				name,
				range
			}]);
		};
		QUALCOMM_MBN_INLINE_SEGMENT_HASH_LIMIT = 64;
		qualcommMbnInventoryCoverage = (inspection) => {
			const coverage = new CoverageAccumulator();
			const decoded = inspection.kind === "elf" ? inspection.facet : inspection;
			if (decoded === null) coverage.recordUnknown("no MBN header was decoded");
			else if (inspection.limitations.length === 0) coverage.recordComplete();
			else coverage.recordUnknown("the inspection has limitations");
			if (inspection.kind === "elf") {
				const further = inspection.furtherHashSegments;
				if (further === null) coverage.recordUnknown("further hash segments were not examined");
				else if (further.length > 0) coverage.recordUnknown("further hash segments are not inventoried");
				const count = inspection.programHeaderCount;
				const facet = inspection.facet;
				if (count === null || facet?.hashCount !== count || facet.segmentHashes.length !== count) coverage.recordUnknown("the hash list does not match the program headers");
			}
			return coverage.finalizeCompleteOrUnknown();
		};
	})))();
}

// dist/domain/windows/ntfsMftAttributes.js
var decodeMftFileReference, offset, decimal, ntfsFileReferenceSchema, ntfsFileNameSchema, standardInformationSchema, listEntrySchema, ntfsAttributeIssueSchema, ntfsAttributeSchema, MFT_INLINE_ATTRIBUTE_REFERENCE_LIMIT, ntfsAttributeListResolutionSchema, attributeReader, readTimes, isStandardInformationSize, readStandardInformation, fileNameByteLength, readFileName, walkList, readRuns, readAttribute, walkMftAttributes, readMftAttributes, summarizeMftAttributes;
function init_ntfsMftAttributes() {
	return (init_ntfsMftAttributes = __esmMin((() => {
		init_binaryContainer();
		init_result();
		decodeMftFileReference = (reference) => ({
			recordNumber: Number(reference & 281474976710655n),
			sequenceNumber: Number(reference >> 48n)
		});
		offset = z.int().nonnegative();
		decimal = z.string().regex(/^(?:0|[1-9][0-9]*)$/u);
		ntfsFileReferenceSchema = z.strictObject({
			recordNumber: offset,
			sequenceNumber: offset
		});
		ntfsFileNameSchema = z.strictObject({
			fileOffset: offset,
			parent: ntfsFileReferenceSchema,
			namespace: offset,
			name: z.string(),
			createdFileTime: decimal,
			modifiedFileTime: decimal,
			mftChangedFileTime: decimal,
			accessedFileTime: decimal,
			allocatedBytes: decimal,
			dataBytes: decimal,
			fileAttributes: offset,
			reparseOrEa: offset
		});
		standardInformationSchema = z.strictObject({
			createdFileTime: decimal,
			modifiedFileTime: decimal,
			mftChangedFileTime: decimal,
			accessedFileTime: decimal,
			fileAttributes: offset,
			maximumVersions: offset,
			version: offset,
			classId: offset,
			ownerId: offset.nullable(),
			securityId: offset.nullable(),
			quotaCharged: decimal.nullable(),
			usn: z.string().regex(/^(?:0|-?[1-9][0-9]*)$/u).nullable()
		});
		listEntrySchema = z.strictObject({
			fileOffset: offset,
			recordBytes: offset,
			type: offset,
			name: z.string(),
			lowestVcn: decimal,
			reference: ntfsFileReferenceSchema,
			attributeId: offset
		});
		ntfsAttributeIssueSchema = z.strictObject({
			kind: z.literal("malformed"),
			fileOffset: offset,
			message: z.string()
		});
		ntfsAttributeSchema = z.strictObject({
			fileOffset: offset,
			recordBytes: offset,
			type: offset,
			id: offset,
			name: z.string(),
			flags: offset,
			storage: z.discriminatedUnion("kind", [z.strictObject({
				kind: z.literal("resident"),
				valueFileOffset: offset,
				valueBytes: offset,
				standardInformation: standardInformationSchema.nullable(),
				listEntries: z.array(listEntrySchema).nullable(),
				listIssue: ntfsAttributeIssueSchema.nullable()
			}), z.strictObject({
				kind: z.literal("nonresident"),
				lowestVcn: decimal,
				highestVcn: decimal,
				compressionUnit: offset,
				allocatedBytes: decimal,
				dataBytes: decimal,
				initializedBytes: decimal,
				physicalBytes: decimal.nullable(),
				mappingPairsFileOffset: offset,
				mappingPairsHex: z.string(),
				runCount: offset,
				sparseRunCount: offset
			})])
		});
		MFT_INLINE_ATTRIBUTE_REFERENCE_LIMIT = 32;
		ntfsAttributeListResolutionSchema = z.strictObject({
			coverage: z.enum(["complete", "incomplete"]),
			knownEntryCount: offset,
			omittedKnownEntries: offset,
			unreadListAttributeOffsets: z.array(offset),
			incompleteRecordIndices: z.array(offset),
			references: z.array(z.strictObject({
				listEntryFileOffset: offset,
				result: z.discriminatedUnion("kind", [
					z.strictObject({
						kind: z.literal("resolved"),
						attributeFileOffset: offset
					}),
					z.strictObject({
						kind: z.literal("ambiguous"),
						candidateCount: offset.min(2)
					}),
					z.strictObject({
						kind: z.literal("unresolved"),
						reason: z.enum([
							"unverified-base",
							"record-unavailable",
							"unverified-record",
							"sequence-mismatch",
							"base-reference-mismatch",
							"attribute-unavailable",
							"capacity"
						])
					})
				])
			})).max(32),
			/** Additional facts only; local physical-record attributes remain unchanged. */
			linkedAttributes: z.array(ntfsAttributeSchema).max(32),
			linkedFileNames: z.array(ntfsFileNameSchema).max(32)
		});
		attributeReader = (bytes) => new BinaryReader(bytes, true, "ntfs-mft");
		readTimes = (value, offset) => ({
			createdFileTime: value.word(offset, 64).toString(),
			modifiedFileTime: value.word(offset + 8, 64).toString(),
			mftChangedFileTime: value.word(offset + 16, 64).toString(),
			accessedFileTime: value.word(offset + 24, 64).toString()
		});
		isStandardInformationSize = (size) => size === 48 || size >= 72;
		readStandardInformation = (value) => {
			const extended = value.bytes.length >= 72;
			return {
				...readTimes(value, 0),
				fileAttributes: value.u32(32),
				maximumVersions: value.u32(36),
				version: value.u32(40),
				classId: value.u32(44),
				ownerId: extended ? value.u32(48) : null,
				securityId: extended ? value.u32(52) : null,
				quotaCharged: extended ? value.word(56, 64).toString() : null,
				usn: extended ? BigInt.asIntN(64, value.word(64, 64)).toString() : null
			};
		};
		fileNameByteLength = (bytes) => {
			if (bytes.length < 66) return err("Truncated FILE_NAME value");
			const nameBytes = bytes[64] * 2;
			if (66 + nameBytes > bytes.length) return err("FILE_NAME string exceeds its value");
			const namespace = bytes[65];
			if (namespace > 3) return err("FILE_NAME namespace is outside the NTFS range");
			return ok(nameBytes);
		};
		readFileName = (value, fileOffset, nameBytes) => {
			const { bytes } = value;
			return {
				fileOffset,
				parent: decodeMftFileReference(value.word(0, 64)),
				...readTimes(value, 8),
				namespace: bytes[65],
				name: bytes.toString("utf16le", 66, 66 + nameBytes),
				allocatedBytes: value.word(40, 64).toString(),
				dataBytes: value.word(48, 64).toString(),
				fileAttributes: value.u32(56),
				reparseOrEa: value.u32(60)
			};
		};
		walkList = (value, fileOffset, entries) => {
			const malformed = (cursor, message) => ({
				kind: "malformed",
				fileOffset: fileOffset + cursor,
				message
			});
			const { bytes } = value;
			for (let cursor = 0; cursor < bytes.length;) {
				if (bytes.length - cursor < 26) return malformed(cursor, "Truncated attribute-list entry");
				const length = value.u16(cursor + 4);
				const nameBytes = bytes[cursor + 6] * 2;
				const nameOffset = bytes[cursor + 7];
				if (length < 26 || length % 8 !== 0 || length > bytes.length - cursor || nameBytes > 0 && (nameOffset < 26 || nameOffset % 2 !== 0 || nameOffset + nameBytes > length)) return malformed(cursor, "Invalid attribute-list entry length or name");
				entries?.push({
					fileOffset: fileOffset + cursor,
					recordBytes: length,
					type: value.u32(cursor),
					name: nameBytes === 0 ? "" : bytes.toString("utf16le", cursor + nameOffset, cursor + nameOffset + nameBytes),
					lowestVcn: value.word(cursor + 8, 64).toString(),
					reference: decodeMftFileReference(value.word(cursor + 16, 64)),
					attributeId: value.u16(cursor + 24)
				});
				cursor += length;
			}
			return null;
		};
		readRuns = (bytes, expectedClusters) => {
			let cursor = 0, runCount = 0, sparseRunCount = 0;
			let clusters = 0n, lcn = 0n;
			while (cursor < bytes.length) {
				const header = bytes[cursor++];
				if (header === 0) return clusters === expectedClusters ? {
					runCount,
					sparseRunCount,
					bytes: cursor
				} : undefined;
				const lengthBytes = header & 15, deltaBytes = header >> 4;
				if (lengthBytes === 0 || lengthBytes > 8 || deltaBytes > 8 || lengthBytes + deltaBytes > bytes.length - cursor) return undefined;
				let count = 0n, delta = 0n;
				for (let i = 0; i < lengthBytes; i++) count |= BigInt(bytes[cursor + i]) << BigInt(i * 8);
				cursor += lengthBytes;
				for (let i = 0; i < deltaBytes; i++) delta |= BigInt(bytes[cursor + i]) << BigInt(i * 8);
				if (deltaBytes > 0 && (bytes[cursor + deltaBytes - 1] & 128) !== 0) delta -= 1n << BigInt(deltaBytes * 8);
				cursor += deltaBytes;
				if (count === 0n) return undefined;
				if (deltaBytes === 0) sparseRunCount++;
				else lcn += delta;
				clusters += count;
				if (lcn < 0n || lcn > 18446744073709551615n || deltaBytes > 0 && lcn + count > 18446744073709551616n || clusters > expectedClusters) return undefined;
				runCount++;
			}
			return undefined;
		};
		readAttribute = (reader, type, fileOffset, detail) => {
			const malformed = (message) => err({
				kind: "malformed",
				fileOffset,
				message
			});
			const attribute = reader.bytes;
			const form = attribute[8];
			const headerBytes = form === 0 ? 24 : 64;
			if (form === undefined || form > 1 || attribute.length < headerBytes) return malformed("Invalid attribute form or header extent");
			const nameBytes = attribute[9] * 2;
			const nameOffset = reader.u16(10);
			if (nameBytes > 0 && (nameOffset < headerBytes || nameOffset % 2 !== 0 || nameOffset + nameBytes > attribute.length)) return malformed("Attribute name is outside its declared extent");
			const nameEnd = nameBytes === 0 ? headerBytes : nameOffset + nameBytes;
			const flags = reader.u16(12);
			const common = detail ? {
				fileOffset,
				recordBytes: attribute.length,
				type,
				id: reader.u16(14),
				flags,
				name: nameBytes === 0 ? "" : attribute.toString("utf16le", nameOffset, nameEnd)
			} : null;
			if (form === 1 && (type === 16 || type === 48)) return malformed("Standard information and FILE_NAME must be resident");
			if (form === 0) {
				const valueBytes = reader.u32(16), valueOffset = reader.u16(20);
				if (valueOffset < nameEnd || valueBytes > attribute.length - valueOffset) return malformed("Resident value overlaps its header/name or exceeds the attribute");
				const value = reader.range(valueOffset, valueBytes, "resident attribute value");
				const valueFileOffset = fileOffset + valueOffset;
				if (type === 16 && !isStandardInformationSize(valueBytes)) return malformed("Invalid standard-information value");
				const fileNameLength = type === 48 ? fileNameByteLength(value) : null;
				if (fileNameLength !== null && !fileNameLength.ok) return malformed(fileNameLength.error);
				const listEntries = type === 32 && detail ? [] : null;
				const listIssue = type === 32 ? walkList(attributeReader(value), valueFileOffset, listEntries) : null;
				if (common === null) return ok({
					attribute: null,
					fileName: null,
					listIssue
				});
				const standardInformation = type === 16 ? readStandardInformation(attributeReader(value)) : null;
				const fileName = fileNameLength === null ? null : readFileName(attributeReader(value), valueFileOffset, fileNameLength.value);
				return ok({
					attribute: {
						...common,
						storage: {
							kind: "resident",
							valueFileOffset,
							valueBytes,
							standardInformation,
							listEntries,
							listIssue
						}
					},
					fileName,
					listIssue
				});
			}
			const lowestVcn = reader.word(16, 64), highestVcn = reader.word(24, 64);
			const extended = (flags & 32769) !== 0 && lowestVcn === 0n;
			const runsOffset = reader.u16(32);
			if (runsOffset < Math.max(nameEnd, extended ? 72 : 64) || runsOffset >= attribute.length || extended && nameBytes > 0 && nameOffset < 72) return malformed("Nonresident mapping pairs or name overlap the header");
			const empty = lowestVcn === 0n && highestVcn === 18446744073709551615n;
			if (highestVcn < lowestVcn && !empty) return malformed("Nonresident VCN range is reversed");
			const runs = readRuns(attribute.subarray(runsOffset), empty ? 0n : highestVcn - lowestVcn + 1n);
			if (runs === undefined) return malformed("Invalid mapping pairs or incomplete VCN coverage");
			const dataBytes = reader.word(48, 64), initializedBytes = reader.word(56, 64);
			if (lowestVcn === 0n && initializedBytes > dataBytes) return malformed("Initialized size exceeds the declared data size");
			if (common === null) return ok({
				attribute: null,
				fileName: null,
				listIssue: null
			});
			return ok({
				attribute: {
					...common,
					storage: {
						kind: "nonresident",
						lowestVcn: lowestVcn.toString(),
						highestVcn: highestVcn.toString(),
						compressionUnit: reader.u16(34),
						allocatedBytes: reader.word(40, 64).toString(),
						dataBytes: dataBytes.toString(),
						initializedBytes: initializedBytes.toString(),
						physicalBytes: extended ? reader.word(64, 64).toString() : null,
						mappingPairsFileOffset: fileOffset + runsOffset,
						mappingPairsHex: attribute.toString("hex", runsOffset, runsOffset + runs.bytes),
						runCount: runs.runCount,
						sparseRunCount: runs.sparseRunCount
					}
				},
				fileName: null,
				listIssue: null
			});
		};
		walkMftAttributes = (record, first, usedBytes, fileOffset, details) => {
			let fileNameCount = 0;
			const reader = attributeReader(record.subarray(0, usedBytes));
			let complete = false, hasList = false;
			let attributeIssue = null;
			const malformed = (cursor, message) => {
				attributeIssue ??= {
					kind: "malformed",
					fileOffset: fileOffset + cursor,
					message
				};
			};
			for (let cursor = first; cursor + 4 <= usedBytes;) {
				const type = reader.u32(cursor);
				if (type === 0xffffffff) {
					complete = true;
					break;
				}
				if (cursor + 24 > usedBytes) {
					malformed(cursor, "Truncated attribute header");
					break;
				}
				const length = reader.u32(cursor + 4);
				if (length < 24 || length % 8 !== 0 || length > usedBytes - cursor) {
					malformed(cursor, "Invalid attribute length");
					break;
				}
				const decoded = readAttribute(attributeReader(reader.range(cursor, length, "attribute record")), type, fileOffset + cursor, details !== undefined);
				if (!decoded.ok) {
					attributeIssue ??= decoded.error;
					break;
				}
				const { attribute, fileName, listIssue } = decoded.value;
				if (listIssue !== null) attributeIssue ??= listIssue;
				if (type === 48) fileNameCount += 1;
				if (fileName !== null) details?.fileNames.push(fileName);
				if (attribute !== null) details?.attributes.push(attribute);
				hasList ||= type === 32;
				cursor += length;
			}
			if (!complete && attributeIssue === null) malformed(usedBytes, "Missing attribute end marker");
			const attributeCoverage = attributeIssue === null ? "complete" : "incomplete";
			return {
				fileNameCount,
				attributeIssue,
				fileNameCoverage: hasList ? "incomplete" : attributeCoverage,
				attributeCoverage
			};
		};
		readMftAttributes = (record, first, usedBytes, fileOffset) => {
			const details = {
				fileNames: [],
				attributes: []
			};
			const { attributeIssue, fileNameCoverage, attributeCoverage } = walkMftAttributes(record, first, usedBytes, fileOffset, details);
			return {
				...details,
				attributeIssue,
				fileNameCoverage,
				attributeCoverage
			};
		};
		summarizeMftAttributes = (record, first, usedBytes, fileOffset) => {
			const { fileNameCount, fileNameCoverage, attributeCoverage } = walkMftAttributes(record, first, usedBytes, fileOffset);
			return {
				fileNameCount,
				fileNameCoverage,
				attributeCoverage
			};
		};
	})))();
}

// dist/domain/windows/ntfsMft.js
function* resolveMftAttributeListSteps(records, totalSlots) {
	const decoded = new Map(records.map((record) => [record.index, record]));
	const unavailable = new Set();
	let additionalRecords = 0;
	const unresolved = (reason) => ({
		kind: "unresolved",
		reason
	});
	function* selectRecord(index) {
		const retained = decoded.get(index);
		if (retained !== undefined) return ok(retained);
		if (index >= totalSlots || unavailable.has(index)) return err(unresolved("record-unavailable"));
		if (additionalRecords >= 32) return err(unresolved("capacity"));
		const record = yield index;
		if (record === null) {
			unavailable.add(index);
			return err(unresolved("record-unavailable"));
		}
		additionalRecords += 1;
		decoded.set(index, record);
		return ok(record);
	}
	const resolved = [];
	for (const base of records) {
		if (base.baseRecordReference !== null || !base.attributes.some((attribute) => attribute.type === 32)) {
			resolved.push(base);
			continue;
		}
		const references = [];
		const linkedAttributes = [];
		const linkedFileNames = [];
		const unreadLists = new Set(), incompleteRecords = new Set();
		const seenLists = new Set(), seenEntries = new Set(), seenAttributes = new Set();
		const queue = [];
		const baseVerified = hasVerifiedMftRecordIdentity(base);
		let complete = baseVerified && base.attributeCoverage === "complete";
		if (!complete) incompleteRecords.add(base.index);
		const enqueueList = (attribute) => {
			if (attribute.type !== 32 || seenLists.has(attribute.fileOffset)) return;
			seenLists.add(attribute.fileOffset);
			if (attribute.storage.kind !== "resident" || attribute.storage.listEntries === null) {
				unreadLists.add(attribute.fileOffset);
				complete = false;
				return;
			}
			if (attribute.storage.listIssue !== null) complete = false;
			for (const entry of attribute.storage.listEntries) {
				if (seenEntries.has(entry.fileOffset)) continue;
				seenEntries.add(entry.fileOffset);
				queue.push(entry);
			}
		};
		for (const attribute of base.attributes) enqueueList(attribute);
		function* resolveEntry(entry) {
			if (!baseVerified) return unresolved("unverified-base");
			const selected = yield* selectRecord(entry.reference.recordNumber);
			if (!selected.ok) return selected.error;
			const target = selected.value;
			if (!hasVerifiedMftRecordIdentity(target)) return unresolved("unverified-record");
			if (target.sequenceNumber !== entry.reference.sequenceNumber) return unresolved("sequence-mismatch");
			if (target.index !== base.index && (target.baseRecordReference?.recordNumber !== base.index || target.baseRecordReference.sequenceNumber !== base.sequenceNumber)) return unresolved("base-reference-mismatch");
			if (target.attributeCoverage !== "complete") {
				incompleteRecords.add(target.index);
				complete = false;
			}
			const candidates = target.attributes.filter((attribute) => attribute.type === entry.type && attribute.id === entry.attributeId && attribute.name === entry.name && (attribute.storage.kind === "resident" ? entry.lowestVcn === "0" : attribute.storage.lowestVcn === entry.lowestVcn));
			if (candidates.length === 0) return unresolved("attribute-unavailable");
			if (candidates.length !== 1) return {
				kind: "ambiguous",
				candidateCount: candidates.length
			};
			const attribute = candidates[0];
			if (target.index !== base.index && !seenAttributes.has(attribute.fileOffset)) {
				seenAttributes.add(attribute.fileOffset);
				linkedAttributes.push(attribute);
				if (attribute.type === 48 && attribute.storage.kind === "resident") {
					const valueOffset = attribute.storage.valueFileOffset;
					linkedFileNames.push(...target.fileNames.filter((name) => name.fileOffset === valueOffset));
				}
			}
			enqueueList(attribute);
			return {
				kind: "resolved",
				attributeFileOffset: attribute.fileOffset
			};
		}
		for (let cursor = 0; cursor < queue.length && references.length < 32; cursor += 1) {
			const entry = queue[cursor];
			const result = yield* resolveEntry(entry);
			if (result.kind !== "resolved") complete = false;
			references.push({
				listEntryFileOffset: entry.fileOffset,
				result
			});
		}
		const omittedKnownEntries = queue.length - references.length;
		resolved.push({
			...base,
			attributeListResolution: {
				coverage: complete && omittedKnownEntries === 0 ? "complete" : "incomplete",
				knownEntryCount: queue.length,
				omittedKnownEntries,
				unreadListAttributeOffsets: [...unreadLists],
				incompleteRecordIndices: [...incompleteRecords],
				references,
				linkedAttributes,
				linkedFileNames
			}
		});
	}
	return resolved;
}
function readRecordSlice(record, fileOffset, restored, mode = "detail") {
	const recordBytes = restored.length;
	const index = fileOffset / recordBytes;
	const reader = mftReader(record);
	const { totalBytes, updateSequence } = readRecordDeclarations(reader);
	const { offset: usaOffset, entries: usaEntries } = updateSequence;
	const flags = reader.u16(RECORD_HEADER$1.flags);
	const baseRecordReference = reader.word(RECORD_HEADER$1.baseRecordReference, 64);
	const usedBytes = reader.u32(RECORD_HEADER$1.usedBytes);
	const firstAttributeOffset = reader.u16(RECORD_HEADER$1.firstAttributeOffset);
	const usaLayoutValid = updateSequenceArrayFits(usaOffset, usaEntries, Math.floor(record.length / 512));
	const fixups = usaLayoutValid ? verifyFixups(reader, updateSequence) : {
		sequenceNumber: 0,
		entries: usaEntries,
		verifiedSectors: 0,
		coveredSectors: 0,
		mismatchSector: null,
		malformed: true
	};
	const extentValid = totalBytes === recordBytes && usedBytes >= NTFS_MFT_MIN_RECORD_BYTES && usedBytes % 8 === 0 && usedBytes <= totalBytes && firstAttributeOffset % 8 === 0 && firstAttributeOffset >= NTFS_MFT_MIN_RECORD_BYTES && firstAttributeOffset + 4 <= usedBytes && (!usaLayoutValid || firstAttributeOffset >= usaOffset + usaEntries * 2);
	const canReadAttributes = extentValid && fixups.verifiedSectors === recordBytes / 512;
	if (canReadAttributes) {
		restored.set(record);
		for (let sector = 1; sector <= fixups.verifiedSectors; sector += 1) restored.writeUInt16LE(reader.u16(usaOffset + sector * 2), sector * 512 - 2);
	}
	const declaredRecordNumber = usaLayoutValid && usaOffset >= RECORD_HEADER_WITH_NUMBER_BYTES ? reader.u32(RECORD_HEADER$1.recordNumber) : null;
	const inUse = (flags & FILE_RECORD_IN_USE) !== 0;
	const directory = (flags & FILE_RECORD_IS_DIRECTORY) !== 0;
	let header;
	if (mode !== "summary") {
		header = {
			index,
			fileOffset,
			sequenceNumber: reader.u16(RECORD_HEADER$1.sequenceNumber),
			hardLinkCount: reader.u16(RECORD_HEADER$1.hardLinkCount),
			flags: parseRecordFlags(flags),
			inUse,
			directory,
			usedBytes,
			totalBytes,
			extentValid,
			baseRecordReference: baseRecordReference === 0n ? null : decodeMftFileReference(baseRecordReference),
			declaredRecordNumber,
			recordNumberMatchesSlot: declaredRecordNumber === null ? null : declaredRecordNumber === index,
			logFileSequenceNumber: reader.word(RECORD_HEADER$1.logFileSequenceNumber, 64).toString(),
			firstAttributeOffset,
			nextAttributeId: reader.u16(RECORD_HEADER$1.nextAttributeId),
			fixups
		};
		if (mode === "detail") {
			const attributes = canReadAttributes ? readMftAttributes(restored, firstAttributeOffset, usedBytes, fileOffset) : {
				attributeIssue: null,
				fileNames: [],
				attributes: [],
				fileNameCoverage: "incomplete",
				attributeCoverage: "incomplete"
			};
			return {
				...header,
				...attributes
			};
		}
	}
	const attributes = canReadAttributes ? summarizeMftAttributes(restored, firstAttributeOffset, usedBytes, fileOffset) : {
		fileNameCount: 0,
		fileNameCoverage: "incomplete",
		attributeCoverage: "incomplete"
	};
	return {
		...header === undefined ? {} : { header },
		...attributes,
		inUse,
		directory,
		isExtension: baseRecordReference !== 0n,
		mismatchSector: fixups.mismatchSector !== null,
		unverified: fixups.malformed || fixups.coveredSectors < recordBytes / 512,
		inconsistentRecordNumber: declaredRecordNumber !== null && declaredRecordNumber !== index,
		extentValid
	};
}
var MFT_FILE_RECORD_MAGIC_BYTES, NTFS_MFT_MIN_RECORD_BYTES, hasMftFileRecordSignature, MFT_DEFAULT_RECORD_BYTES, MFT_MIN_RECORD_BYTES, MFT_MAX_RECORD_BYTES, USA_MIN_ENTRIES, FIXUP_SECTOR_BYTES, MFT_MAX_FILE_BYTES, MFT_INLINE_HEADER_LIMIT, RECORD_HEADER$1, RECORD_HEADER_WITH_NUMBER_BYTES, FILE_RECORD_IN_USE, FILE_RECORD_IS_DIRECTORY, FILE_RECORD_NAMES, hasVerifiedMftRecordIdentity, failure$1, limit, shortHeader, missingRecordSignature, parseRecordFlags, isRecordSize, updateSequenceArrayFits, mftReader, readRecordDeclarations, hasMftFileRecordHeader, selectMftMetadata, MftInventoryAccumulator, parseMftIndex, resolveMftAttributeLists, verifyFixups, StreamingMftDecoder, createMftDecoder;
function init_ntfsMft() {
	return (init_ntfsMft = __esmMin((() => {
		init_ntfsMftAttributes();
		init_binaryContainer();
		init_result();
		init_partitionPoint();
		MFT_FILE_RECORD_MAGIC_BYTES = 4;
		NTFS_MFT_MIN_RECORD_BYTES = 42;
		hasMftFileRecordSignature = (prefix) => prefix.length >= MFT_FILE_RECORD_MAGIC_BYTES && prefix[0] === 70 && prefix[1] === 73 && prefix[2] === 76 && prefix[3] === 69;
		MFT_DEFAULT_RECORD_BYTES = 1024;
		MFT_MIN_RECORD_BYTES = 512;
		MFT_MAX_RECORD_BYTES = 65536;
		USA_MIN_ENTRIES = 2;
		FIXUP_SECTOR_BYTES = 512;
		MFT_MAX_FILE_BYTES = 512 * 1024 * 1024;
		MFT_INLINE_HEADER_LIMIT = 32;
		RECORD_HEADER$1 = {
			updateSequenceOffset: 4,
			updateSequenceCount: 6,
			logFileSequenceNumber: 8,
			sequenceNumber: 16,
			hardLinkCount: 18,
			firstAttributeOffset: 20,
			flags: 22,
			usedBytes: 24,
			totalBytes: 28,
			baseRecordReference: 32,
			nextAttributeId: 40,
			recordNumber: 44
		};
		RECORD_HEADER_WITH_NUMBER_BYTES = 48;
		FILE_RECORD_IN_USE = 1;
		FILE_RECORD_IS_DIRECTORY = 2;
		FILE_RECORD_NAMES = new Map([
			[FILE_RECORD_IN_USE, "in-use"],
			[FILE_RECORD_IS_DIRECTORY, "directory"],
			[4, "system"],
			[8, "view-index"]
		]);
		hasVerifiedMftRecordIdentity = (record) => record.sequenceNumber !== 0 && record.extentValid && record.recordNumberMatchesSlot !== false && record.fixups.verifiedSectors * 512 === record.totalBytes;
		failure$1 = (message) => ({
			kind: "malformed",
			message
		});
		limit = (message) => ({
			kind: "limit",
			message,
			boundary: "file-size"
		});
		shortHeader = (fileBytes) => failure$1(`file is ${String(fileBytes)} bytes, shorter than one ${String(NTFS_MFT_MIN_RECORD_BYTES)}-byte record header`);
		missingRecordSignature = () => failure$1("record 0 does not begin with the FILE signature");
		parseRecordFlags = (raw) => {
			const names = [];
			let unknownMask = raw;
			for (const [bit, name] of FILE_RECORD_NAMES) {
				if ((raw & bit) !== 0) names.push(name);
				unknownMask &= ~bit;
			}
			return {
				raw,
				names,
				unknownMask
			};
		};
		isRecordSize = (bytes) => bytes >= MFT_MIN_RECORD_BYTES && bytes <= MFT_MAX_RECORD_BYTES && (bytes & bytes - 1) === 0;
		updateSequenceArrayFits = (offset, entries, sectors) => entries >= USA_MIN_ENTRIES && entries <= sectors + 1 && offset >= NTFS_MFT_MIN_RECORD_BYTES && offset % 2 === 0 && offset + entries * 2 <= 512 - 2;
		mftReader = (bytes) => BinaryReader.fromView(bytes, true, "ntfs-mft");
		readRecordDeclarations = (reader) => ({
			totalBytes: reader.u32(RECORD_HEADER$1.totalBytes),
			updateSequence: {
				offset: reader.u16(RECORD_HEADER$1.updateSequenceOffset),
				entries: reader.u16(RECORD_HEADER$1.updateSequenceCount)
			}
		});
		hasMftFileRecordHeader = (prefix) => {
			if (prefix.length < NTFS_MFT_MIN_RECORD_BYTES || !hasMftFileRecordSignature(prefix)) return false;
			const { totalBytes, updateSequence } = readRecordDeclarations(mftReader(prefix));
			return isRecordSize(totalBytes) || updateSequenceArrayFits(updateSequence.offset, updateSequence.entries, MFT_DEFAULT_RECORD_BYTES / 512);
		};
		selectMftMetadata = (bytes, index, startRecord, recordLimit) => {
			const low = partitionPoint(index.records.length, (middle) => index.records[middle].index < startRecord);
			const end = Math.min(index.records.length, low + Math.min(recordLimit, 32));
			const recordHeaders = [];
			if (end > low) {
				const restored = Buffer.allocUnsafe(index.recordBytes);
				for (let position = low; position < end; position += 1) {
					const { fileOffset } = index.records[position];
					recordHeaders.push(readRecordSlice(bytes.subarray(fileOffset, fileOffset + index.recordBytes), fileOffset, restored));
				}
			}
			return {
				...index.metadata,
				record_headers: resolveMftAttributeLists(recordHeaders, bytes, index.recordBytes),
				omitted_record_headers: index.metadata.record_count - recordHeaders.length,
				record_header_start_index: startRecord,
				next_record_header_index: index.records[end]?.index ?? null
			};
		};
		MftInventoryAccumulator = class {
			recordBytes;
			hasDeclaredRecordSize;
			#fileBytes;
			#declaredRecordBytes;
			#recordCount = 0;
			#inUseCount = 0;
			#directoryCount = 0;
			#extensionCount = 0;
			#mismatchCount = 0;
			#unverifiedCount = 0;
			#incompleteNames = 0;
			#incompleteAttributes = 0;
			#fileNameCount = 0;
			#invalidSlots = 0;
			#invalidExtents = 0;
			#inconsistentRecordNumbers = 0;
			#firstInvalidExtentOffset;
			#firstInvalidOffset;
			constructor(fileBytes, prefix) {
				this.#fileBytes = fileBytes;
				this.#declaredRecordBytes = readRecordDeclarations(mftReader(prefix)).totalBytes;
				this.hasDeclaredRecordSize = isRecordSize(this.#declaredRecordBytes);
				this.recordBytes = this.hasDeclaredRecordSize ? this.#declaredRecordBytes : MFT_DEFAULT_RECORD_BYTES;
			}
			missingSignature(offset) {
				this.#invalidSlots += 1;
				this.#firstInvalidOffset ??= offset;
			}
			addDetail(record) {
				this.addSummary({
					fileNameCount: record.fileNames.length,
					fileNameCoverage: record.fileNameCoverage,
					attributeCoverage: record.attributeCoverage,
					inUse: record.inUse,
					directory: record.directory,
					isExtension: record.baseRecordReference !== null,
					mismatchSector: record.fixups.mismatchSector !== null,
					unverified: record.fixups.malformed || record.fixups.coveredSectors < this.recordBytes / 512,
					inconsistentRecordNumber: record.recordNumberMatchesSlot === false,
					extentValid: record.extentValid
				}, record.fileOffset);
			}
			addSummary(summary, offset) {
				this.#recordCount += 1;
				this.#fileNameCount += summary.fileNameCount;
				if (summary.attributeCoverage === "incomplete") this.#incompleteAttributes += 1;
				if (summary.inUse) this.#inUseCount += 1;
				if (summary.directory) this.#directoryCount += 1;
				if (summary.isExtension) this.#extensionCount += 1;
				if (summary.mismatchSector) this.#mismatchCount += 1;
				if (summary.unverified) this.#unverifiedCount += 1;
				if (summary.inconsistentRecordNumber) this.#inconsistentRecordNumbers += 1;
				if (summary.fileNameCoverage === "incomplete") this.#incompleteNames += 1;
				if (!summary.extentValid) {
					this.#invalidExtents += 1;
					this.#firstInvalidExtentOffset ??= offset;
				}
			}
			finish(recordHeaders, startRecord, nextRecordHeaderIndex) {
				const limitations = [];
				if (!this.hasDeclaredRecordSize) limitations.push(`record 0 declares a record size of ${String(this.#declaredRecordBytes)} bytes, which is not a supported power of two from ${String(MFT_MIN_RECORD_BYTES)} to ${String(MFT_MAX_RECORD_BYTES)}; records were read at the ${String(MFT_DEFAULT_RECORD_BYTES)}-byte default`);
				if (this.#firstInvalidOffset !== undefined) limitations.push(`record at ${String(this.#firstInvalidOffset)} does not begin with the FILE signature; ${String(this.#invalidSlots)} slot(s) without a FILE signature were found`);
				if (this.#firstInvalidExtentOffset !== undefined) limitations.push(`${String(this.#invalidExtents)} FILE record(s) declare inconsistent record extents, beginning at offset ${String(this.#firstInvalidExtentOffset)}`);
				if (this.#inconsistentRecordNumbers !== 0) limitations.push(`${String(this.#inconsistentRecordNumbers)} FILE record(s) declare a record number that disagrees with their stream slot`);
				const truncatedTailBytes = this.#fileBytes % this.recordBytes;
				if (truncatedTailBytes !== 0) limitations.push(`${String(truncatedTailBytes)} trailing byte(s) do not fill a ${String(this.recordBytes)}-byte record and were not parsed`);
				if (this.#mismatchCount !== 0) limitations.push(`${String(this.#mismatchCount)} record(s) hold a sector trailer that is not the update sequence number; their attributes were not read and no later step should trust them`);
				if (this.#unverifiedCount !== 0) limitations.push(`${String(this.#unverifiedCount)} record(s) carry an invalid or incomplete update sequence array; their sector trailers were not fully verified`);
				if (this.#incompleteNames > 0) limitations.push(`Local FILE_NAME coverage is incomplete for ${String(this.#incompleteNames)} record(s)`);
				const metadata = {
					kind: "ntfs-mft",
					record_bytes: this.recordBytes,
					record_count: this.#recordCount,
					in_use_record_count: this.#inUseCount,
					directory_record_count: this.#directoryCount,
					extension_record_count: this.#extensionCount,
					fixup_mismatch_count: this.#mismatchCount,
					fixup_unverified_record_count: this.#unverifiedCount,
					truncated_tail_bytes: truncatedTailBytes,
					record_headers: recordHeaders,
					omitted_record_headers: this.#recordCount - recordHeaders.length,
					record_header_start_index: startRecord,
					next_record_header_index: nextRecordHeaderIndex,
					file_name_count: this.#fileNameCount,
					file_name_incomplete_record_count: this.#incompleteNames,
					attribute_incomplete_record_count: this.#incompleteAttributes
				};
				return {
					metadata,
					recordBytes: this.recordBytes,
					limitations
				};
			}
		};
		parseMftIndex = (bytes, startRecord = 0, recordLimit = 32) => {
			if (bytes.length < NTFS_MFT_MIN_RECORD_BYTES) return err(shortHeader(bytes.length));
			if (!hasMftFileRecordSignature(bytes)) return err(missingRecordSignature());
			const inventory = new MftInventoryAccumulator(bytes.length, bytes);
			const { recordBytes } = inventory;
			const recordHeaders = [];
			const records = [];
			let nextRecordHeaderIndex = null;
			const restored = Buffer.allocUnsafe(recordBytes);
			for (let offset = 0; offset + recordBytes <= bytes.length; offset += recordBytes) {
				const slice = bytes.subarray(offset, offset + recordBytes);
				if (!hasMftFileRecordSignature(slice)) {
					inventory.missingSignature(offset);
					if (!inventory.hasDeclaredRecordSize) break;
					continue;
				}
				const slotIndex = offset / recordBytes;
				const inDetailWindow = slotIndex >= startRecord && recordHeaders.length < recordLimit;
				if (inDetailWindow) {
					const record = readRecordSlice(slice, offset, restored);
					const { fileNames: _names, fileNameCoverage: _nameCoverage, attributes: _attributes, attributeCoverage: _coverage, attributeIssue: _issue, attributeListResolution: _resolution, ...header } = record;
					records.push(header);
					recordHeaders.push(record);
					inventory.addDetail(record);
				} else {
					const summary = readRecordSlice(slice, offset, restored, "header");
					if (summary.header !== undefined) records.push(summary.header);
					if (slotIndex >= startRecord) nextRecordHeaderIndex ??= slotIndex;
					inventory.addSummary(summary, offset);
				}
			}
			const resolved = resolveMftAttributeLists(recordHeaders, bytes, recordBytes);
			return ok({
				...inventory.finish(resolved, startRecord, nextRecordHeaderIndex),
				records
			});
		};
		resolveMftAttributeLists = (records, bytes, recordBytes) => {
			const totalSlots = Math.floor(bytes.length / recordBytes);
			let scratch;
			const steps = resolveMftAttributeListSteps(records, totalSlots);
			let step = steps.next();
			while (!step.done) {
				const offset = step.value * recordBytes;
				const slice = bytes.subarray(offset, offset + recordBytes);
				let record = null;
				if (hasMftFileRecordSignature(slice)) {
					scratch ??= Buffer.allocUnsafe(recordBytes);
					record = readRecordSlice(slice, offset, scratch);
				}
				step = steps.next(record);
			}
			return step.value;
		};
		verifyFixups = (reader, { offset: usaOffset, entries: usaCount }) => {
			const coveredSectors = usaCount - 1;
			const sequenceNumber = reader.u16(usaOffset);
			if (sequenceNumber === 0 || sequenceNumber === 65535) return {
				sequenceNumber,
				entries: usaCount,
				verifiedSectors: 0,
				coveredSectors,
				mismatchSector: null,
				malformed: true
			};
			for (let sector = 0; sector < coveredSectors; sector += 1) {
				const trailerOffset = sector * 512 + 512 - 2;
				if (reader.u16(trailerOffset) !== sequenceNumber) return {
					sequenceNumber,
					entries: usaCount,
					verifiedSectors: sector,
					coveredSectors,
					mismatchSector: sector,
					malformed: false
				};
			}
			return {
				sequenceNumber,
				entries: usaCount,
				verifiedSectors: coveredSectors,
				coveredSectors,
				mismatchSector: null,
				malformed: false
			};
		};
		StreamingMftDecoder = class {
			#fileBytes;
			#headerPrefix = Buffer.allocUnsafe(NTFS_MFT_MIN_RECORD_BYTES);
			#headerFill = 0;
			#written = 0;
			#earlyFailure;
			#inventory;
			#recordBuf;
			#restored;
			#recordFill = 0;
			#nextOffset = 0;
			#stopped = false;
			#recordHeaders = [];
			#nextRecordHeaderIndex = null;
			constructor(fileBytes) {
				this.#fileBytes = fileBytes;
			}
			write(chunk) {
				if (chunk.length > this.#fileBytes - this.#written) return err(failure$1("received more bytes than the admitted file length"));
				this.#written += chunk.length;
				if (this.#earlyFailure !== undefined || this.#stopped) return ok(undefined);
				let pos = 0;
				if (this.#inventory === undefined) {
					const need = NTFS_MFT_MIN_RECORD_BYTES - this.#headerFill;
					const take = Math.min(need, chunk.length);
					this.#headerPrefix.set(chunk.subarray(0, take), this.#headerFill);
					this.#headerFill += take;
					pos = take;
					if (this.#headerFill < NTFS_MFT_MIN_RECORD_BYTES) return ok(undefined);
					if (!hasMftFileRecordSignature(this.#headerPrefix)) {
						this.#earlyFailure = missingRecordSignature();
						return ok(undefined);
					}
					this.#inventory = new MftInventoryAccumulator(this.#fileBytes, this.#headerPrefix);
					const { recordBytes } = this.#inventory;
					this.#recordBuf = Buffer.allocUnsafe(recordBytes);
					this.#restored = Buffer.allocUnsafe(recordBytes);
					this.#recordBuf.set(this.#headerPrefix, 0);
					this.#recordFill = NTFS_MFT_MIN_RECORD_BYTES;
				}
				const { recordBytes } = this.#inventory;
				const recordBuf = this.#recordBuf;
				while (pos < chunk.length && !this.#stopped) {
					if (this.#recordFill === 0 && chunk.length - pos >= recordBytes) {
						this.#processRecord(chunk.subarray(pos, pos + recordBytes));
						pos += recordBytes;
					} else {
						const take = Math.min(recordBytes - this.#recordFill, chunk.length - pos);
						recordBuf.set(chunk.subarray(pos, pos + take), this.#recordFill);
						this.#recordFill += take;
						pos += take;
						if (this.#recordFill === recordBytes) {
							this.#recordFill = 0;
							this.#processRecord(recordBuf);
						}
					}
				}
				return ok(undefined);
			}
			#processRecord(slice) {
				const inventory = this.#inventory;
				const { recordBytes } = inventory;
				const offset = this.#nextOffset;
				this.#nextOffset += recordBytes;
				if (!hasMftFileRecordSignature(slice)) {
					inventory.missingSignature(offset);
					if (!inventory.hasDeclaredRecordSize) this.#stopped = true;
					return;
				}
				const restored = this.#restored;
				if (this.#recordHeaders.length < 32) {
					const record = readRecordSlice(slice, offset, restored);
					this.#recordHeaders.push(record);
					inventory.addDetail(record);
				} else {
					this.#nextRecordHeaderIndex ??= offset / recordBytes;
					inventory.addSummary(readRecordSlice(slice, offset, restored, "summary"), offset);
				}
			}
			async finish(readRange) {
				if (this.#written !== this.#fileBytes) return err(failure$1("stream ended before the admitted file length"));
				if (this.#fileBytes < NTFS_MFT_MIN_RECORD_BYTES) return err(shortHeader(this.#fileBytes));
				if (this.#earlyFailure !== undefined) return err(this.#earlyFailure);
				const inventory = this.#inventory;
				const { recordBytes } = inventory;
				const totalSlots = Math.floor(this.#fileBytes / recordBytes);
				const steps = resolveMftAttributeListSteps(this.#recordHeaders, totalSlots);
				let step = steps.next();
				while (!step.done) {
					const offset = step.value * recordBytes;
					const bytes = await readRange(offset, recordBytes);
					if (bytes.length !== recordBytes) return err(failure$1("positional record read ended before the admitted record length"));
					const record = hasMftFileRecordSignature(bytes) ? readRecordSlice(bytes, offset, this.#restored) : null;
					step = steps.next(record);
				}
				return ok(inventory.finish(step.value, 0, this.#nextRecordHeaderIndex));
			}
		};
		createMftDecoder = (fileBytes) => Number.isSafeInteger(fileBytes) && fileBytes >= 0 && fileBytes <= MFT_MAX_FILE_BYTES ? ok(new StreamingMftDecoder(fileBytes)) : err(limit(`file is ${String(fileBytes)} bytes, exceeding the fixed ${String(MFT_MAX_FILE_BYTES)}-byte (512 MiB) ceiling`));
	})))();
}

// dist/domain/linux/systemdJournal.js
var JOURNAL_SIGNATURE, JOURNAL_SIGNATURE_BYTES, JOURNAL_HEADER_BYTES, JOURNAL_HEADER_MIN_BYTES, JOURNAL_HEADER_SIZE_PROBE_BYTES, JOURNAL_OBJECT_ALIGNMENT, JOURNAL_OBJECT_HEADER_BYTES, JOURNAL_INLINE_OBJECT_LIMIT, INCOMPATIBLE_FLAGS, INCOMPATIBLE_FLAGS_KNOWN, COMPATIBLE_TAIL_ENTRY_BOOT_ID, COMPATIBLE_FLAGS, OBJECT_FLAG_NAMES, OBJECT_TYPE_MASK, OBJECT_COMPRESSED_MASK, OBJECT_TYPES, JOURNAL_STATES, HEADER, UNREAD_HEADER_FIELDS, failure, unsupported$1, readId128, align8, hasJournalSignature, isUsableHeaderSize, hasSystemdJournalHeader, journalFields, readUint64, readState, readHeaderProbeFacts, unanchoredHeader, readHeaderFacts, describeObjectType, JournalScanner, objectPayloadLimitations, createJournalDecoder;
function init_systemdJournal() {
	return (init_systemdJournal = __esmMin((() => {
		init_flagNames();
		init_binaryContainer();
		init_result();
		JOURNAL_SIGNATURE = "LPKSHHRH";
		JOURNAL_SIGNATURE_BYTES = 8;
		JOURNAL_HEADER_BYTES = 272;
		JOURNAL_HEADER_MIN_BYTES = 208;
		JOURNAL_HEADER_SIZE_PROBE_BYTES = 96;
		JOURNAL_OBJECT_ALIGNMENT = 8;
		JOURNAL_OBJECT_HEADER_BYTES = 16;
		JOURNAL_INLINE_OBJECT_LIMIT = 32;
		INCOMPATIBLE_FLAGS = new Map([
			[1 << 0, "compressed-xz"],
			[1 << 1, "compressed-lz4"],
			[1 << 2, "keyed-hash"],
			[1 << 3, "compressed-zstd"],
			[1 << 4, "compact"]
		]);
		INCOMPATIBLE_FLAGS_KNOWN = [...INCOMPATIBLE_FLAGS.keys()].reduce((known, bit) => known | bit, 0);
		COMPATIBLE_TAIL_ENTRY_BOOT_ID = 1 << 1;
		COMPATIBLE_FLAGS = new Map([
			[1 << 0, "sealed"],
			[COMPATIBLE_TAIL_ENTRY_BOOT_ID, "tail-entry-boot-id"],
			[1 << 2, "sealed-continuous"]
		]);
		OBJECT_FLAG_NAMES = new Map([
			[1 << 0, "compressed-xz"],
			[1 << 1, "compressed-lz4"],
			[1 << 2, "compressed-zstd"]
		]);
		OBJECT_TYPE_MASK = 255;
		OBJECT_COMPRESSED_MASK = 7;
		OBJECT_TYPES = new Map([
			[0, "unused"],
			[1, "data"],
			[2, "field"],
			[3, "entry"],
			[4, "data-hash-table"],
			[5, "field-hash-table"],
			[6, "entry-array"],
			[7, "tag"]
		]);
		JOURNAL_STATES = new Map([
			[0, "offline"],
			[1, "online"],
			[2, "archived"]
		]);
		HEADER = {
			compatibleFlags: 8,
			incompatibleFlags: 12,
			state: 16,
			fileId: 24,
			machineId: 40,
			tailEntryBootId: 56,
			seqnumId: 72,
			headerSize: 88,
			arenaSize: 96,
			dataHashTableOffset: 104,
			dataHashTableSize: 112,
			fieldHashTableOffset: 120,
			fieldHashTableSize: 128,
			tailObjectOffset: 136,
			nObjects: 144,
			nEntries: 152,
			tailEntrySeqnum: 160,
			headEntrySeqnum: 168,
			entryArrayOffset: 176,
			headEntryRealtime: 184,
			tailEntryRealtime: 192,
			tailEntryMonotonic: 200,
			nData: 208,
			nFields: 216,
			nTags: 224,
			nEntryArrays: 232,
			dataHashChainDepth: 240,
			fieldHashChainDepth: 248,
			tailEntryArrayOffset: 256,
			tailEntryArrayNEntries: 260,
			tailEntryOffset: 264
		};
		UNREAD_HEADER_FIELDS = [
			"arena_size",
			"data_hash_table_offset",
			"data_hash_table_size",
			"field_hash_table_offset",
			"field_hash_table_size",
			"tail_object_offset",
			"n_objects",
			"n_entries",
			"tail_entry_seqnum",
			"head_entry_seqnum",
			"entry_array_offset",
			"head_entry_realtime",
			"tail_entry_realtime",
			"tail_entry_monotonic"
		];
		failure = (message, boundary) => ({
			kind: "malformed",
			message,
			...boundary === undefined ? {} : { boundary }
		});
		unsupported$1 = (message) => ({
			kind: "unsupported",
			message
		});
		readId128 = (bytes, offset) => Buffer.from(bytes.subarray(offset, offset + 16)).toString("hex");
		align8 = (value) => Math.ceil(value / JOURNAL_OBJECT_ALIGNMENT) * JOURNAL_OBJECT_ALIGNMENT;
		hasJournalSignature = (prefix) => prefix.length >= JOURNAL_SIGNATURE_BYTES && Buffer.from(prefix.subarray(0, JOURNAL_SIGNATURE_BYTES)).toString("latin1") === JOURNAL_SIGNATURE;
		isUsableHeaderSize = (declared, fileBytes) => declared >= BigInt(JOURNAL_HEADER_MIN_BYTES) && declared % BigInt(JOURNAL_OBJECT_ALIGNMENT) === 0n && declared <= BigInt(fileBytes);
		hasSystemdJournalHeader = (prefix) => hasJournalSignature(prefix);
		journalFields = (bytes, length = bytes.byteLength) => new BinaryReader(Buffer.from(bytes.buffer, bytes.byteOffset, length), true, "systemd-journal");
		readUint64 = (view, offset, field, overflowed) => {
			const value = view.word(offset, 64);
			if (value > BigInt(Number.MAX_SAFE_INTEGER)) {
				overflowed.push(field);
				return Number.MAX_SAFE_INTEGER;
			}
			return Number(value);
		};
		readState = (view) => JOURNAL_STATES.get(view.bytes[HEADER.state]) ?? `unknown-${String(view.bytes[HEADER.state])}`;
		readHeaderProbeFacts = (view) => {
			const { bytes } = view;
			const compatibleFlags = view.u32(HEADER.compatibleFlags);
			const incompatibleFlags = view.u32(HEADER.incompatibleFlags);
			const hasTailBootId = (compatibleFlags & COMPATIBLE_TAIL_ENTRY_BOOT_ID) !== 0;
			return {
				compatible_flags: compatibleFlags,
				compatible_flag_names: flagNames(compatibleFlags, COMPATIBLE_FLAGS),
				incompatible_flags: incompatibleFlags,
				incompatible_flag_names: flagNames(incompatibleFlags, INCOMPATIBLE_FLAGS),
				file_id: readId128(bytes, HEADER.fileId),
				machine_id: readId128(bytes, HEADER.machineId),
				tail_entry_boot_id: hasTailBootId ? readId128(bytes, HEADER.tailEntryBootId) : null,
				boot_id: hasTailBootId ? null : readId128(bytes, HEADER.tailEntryBootId),
				seqnum_id: readId128(bytes, HEADER.seqnumId),
				state: readState(view)
			};
		};
		unanchoredHeader = (view, declaredHeaderSize) => ({
			...readHeaderProbeFacts(view),
			header_size: declaredHeaderSize,
			arena_size: 0,
			data_hash_table_offset: 0,
			data_hash_table_size: 0,
			field_hash_table_offset: 0,
			field_hash_table_size: 0,
			tail_object_offset: 0,
			n_objects: 0,
			n_entries: 0,
			tail_entry_seqnum: 0,
			head_entry_seqnum: 0,
			entry_array_offset: 0,
			head_entry_realtime: 0,
			tail_entry_realtime: 0,
			tail_entry_monotonic: 0,
			n_data: null,
			n_fields: null,
			n_tags: null,
			n_entry_arrays: null,
			data_hash_chain_depth: null,
			field_hash_chain_depth: null,
			tail_entry_array_offset: null,
			tail_entry_array_n_entries: null,
			tail_entry_offset: null,
			unread_fields: UNREAD_HEADER_FIELDS,
			overflowed_fields: []
		});
		readHeaderFacts = (view, declaredHeaderSize) => {
			const overflowed = [];
			const u64 = (offset, field) => readUint64(view, offset, field, overflowed);
			/** `JOURNAL_HEADER_CONTAINS`: a field exists only inside the declared header. */
			const covers = (offset, size) => declaredHeaderSize >= offset + size;
			const optional = (offset, size, field) => covers(offset, size) ? u64(offset, field) : null;
			return {
				...readHeaderProbeFacts(view),
				header_size: declaredHeaderSize,
				arena_size: u64(HEADER.arenaSize, "arena_size"),
				data_hash_table_offset: u64(HEADER.dataHashTableOffset, "data_hash_table_offset"),
				data_hash_table_size: u64(HEADER.dataHashTableSize, "data_hash_table_size"),
				field_hash_table_offset: u64(HEADER.fieldHashTableOffset, "field_hash_table_offset"),
				field_hash_table_size: u64(HEADER.fieldHashTableSize, "field_hash_table_size"),
				tail_object_offset: u64(HEADER.tailObjectOffset, "tail_object_offset"),
				n_objects: u64(HEADER.nObjects, "n_objects"),
				n_entries: u64(HEADER.nEntries, "n_entries"),
				tail_entry_seqnum: u64(HEADER.tailEntrySeqnum, "tail_entry_seqnum"),
				head_entry_seqnum: u64(HEADER.headEntrySeqnum, "head_entry_seqnum"),
				entry_array_offset: u64(HEADER.entryArrayOffset, "entry_array_offset"),
				head_entry_realtime: u64(HEADER.headEntryRealtime, "head_entry_realtime"),
				tail_entry_realtime: u64(HEADER.tailEntryRealtime, "tail_entry_realtime"),
				tail_entry_monotonic: u64(HEADER.tailEntryMonotonic, "tail_entry_monotonic"),
				n_data: optional(HEADER.nData, 8, "n_data"),
				n_fields: optional(HEADER.nFields, 8, "n_fields"),
				n_tags: optional(HEADER.nTags, 8, "n_tags"),
				n_entry_arrays: optional(HEADER.nEntryArrays, 8, "n_entry_arrays"),
				data_hash_chain_depth: optional(HEADER.dataHashChainDepth, 8, "data_hash_chain_depth"),
				field_hash_chain_depth: optional(HEADER.fieldHashChainDepth, 8, "field_hash_chain_depth"),
				tail_entry_array_offset: covers(HEADER.tailEntryArrayOffset, 4) ? view.u32(HEADER.tailEntryArrayOffset) : null,
				tail_entry_array_n_entries: covers(HEADER.tailEntryArrayNEntries, 4) ? view.u32(HEADER.tailEntryArrayNEntries) : null,
				tail_entry_offset: optional(HEADER.tailEntryOffset, 8, "tail_entry_offset"),
				unread_fields: [],
				overflowed_fields: overflowed
			};
		};
		describeObjectType = (raw) => {
			const type = raw & OBJECT_TYPE_MASK;
			return OBJECT_TYPES.get(type) ?? `unknown-${String(type)}`;
		};
		JournalScanner = class {
			#fileBytes;
			/** Index of the first object header this window retains. */
			#objectHeaderStart;
			#headerBytes = new Uint8Array(JOURNAL_HEADER_BYTES);
			/** How many header bytes this reader consumes; the rest are discarded unread. */
			#headerTarget = JOURNAL_HEADER_SIZE_PROBE_BYTES;
			#headerFilled = 0;
			#phase = "header";
			/** True while the just-filled bytes were the 96-byte probe, not the whole header. */
			#resolvingProbe = true;
			/** Absolute file offset of the next object header, once the walk starts. */
			#offset = 0;
			#skipRemaining = 0;
			#objectHeader = new Uint8Array(JOURNAL_OBJECT_HEADER_BYTES);
			#objectHeaderFilled = 0;
			#header = null;
			#refusal = null;
			#objectHeaders = [];
			#typeCounts = new Map();
			#limitations = [];
			#objectCount = 0;
			#validCount = 0;
			#truncatedCount = 0;
			#unknownTypeCount = 0;
			#compressedCount = 0;
			#overflowedObjectCount = 0;
			/** Objects that declared fewer bytes than their own 16-byte header. */
			#undersizedObjectCount = 0;
			/** True when the chain stopped because the declared tail object was reached. */
			#tailReached = false;
			/** The header declared an empty object chain (n_objects 0, tail offset 0). */
			#emptyChainDeclared = false;
			/** Objects whose declared extent reaches past the declared arena. */
			#outsideArenaCount = 0;
			/** End of the last object that fit the file; the tail begins there or later. */
			#lastObjectEnd = 0;
			/** Absolute offset the declared arena ends at, or null when unread. */
			#arenaEnd = null;
			#tailObjectOffset = null;
			constructor(fileBytes, objectHeaderStart) {
				this.#fileBytes = fileBytes;
				this.#objectHeaderStart = objectHeaderStart;
				this.#lastObjectEnd = 0;
			}
			write(chunk) {
				let index = 0;
				while (index < chunk.length) {
					if (this.#phase === "closed") return ok(undefined);
					if (this.#phase === "header") {
						index = this.#consumeHeader(chunk, index);
					} else if (this.#phase === "skipping") {
						const take = Math.min(this.#skipRemaining, chunk.length - index);
						this.#skipRemaining -= take;
						index += take;
						if (this.#skipRemaining === 0) this.#phase = "objects";
					} else {
						const take = Math.min(JOURNAL_OBJECT_HEADER_BYTES - this.#objectHeaderFilled, chunk.length - index);
						this.#objectHeader.set(chunk.subarray(index, index + take), this.#objectHeaderFilled);
						this.#objectHeaderFilled += take;
						index += take;
						if (this.#objectHeaderFilled === JOURNAL_OBJECT_HEADER_BYTES) {
							this.#objectHeaderFilled = 0;
							this.#acceptObjectHeader();
						}
					}
				}
				return ok(undefined);
			}
			/** Consume header bytes and return the caller's chunk cursor. */
			#consumeHeader(chunk, index) {
				let cursor = index;
				for (;;) {
					const take = Math.min(this.#headerTarget - this.#headerFilled, chunk.length - cursor);
					this.#headerBytes.set(chunk.subarray(cursor, cursor + take), this.#headerFilled);
					this.#headerFilled += take;
					cursor += take;
					if (this.#headerFilled < this.#headerTarget) return cursor;
					if (this.#resolvingProbe) {
						this.#resolvingProbe = false;
						this.#resolveHeaderTarget();
						if (this.#header !== null || this.#refusal !== null) return cursor;
						if (this.#headerTarget > this.#headerFilled) continue;
						this.#finishHeader();
						return cursor;
					}
					this.#finishHeader();
					return cursor;
				}
			}
			/** Decide how much of the header this file declares, or stop the walk. */
			#resolveHeaderTarget() {
				const view = journalFields(this.#headerBytes, JOURNAL_HEADER_SIZE_PROBE_BYTES);
				const declared = view.word(HEADER.headerSize, 64);
				if (!isUsableHeaderSize(declared, this.#fileBytes)) {
					this.#limitations.push(`the header declares header_size ${declared.toString()}, which is not an aligned ${String(JOURNAL_HEADER_MIN_BYTES)}-byte-or-longer offset inside the ${String(this.#fileBytes)}-byte file; object headers were not walked`);
					this.#header = unanchoredHeader(view, declared > BigInt(Number.MAX_SAFE_INTEGER) ? Number.MAX_SAFE_INTEGER : Number(declared));
					this.#phase = "closed";
					return;
				}
				this.#headerTarget = Math.min(Number(declared), JOURNAL_HEADER_BYTES);
			}
			#finishHeader() {
				const view = journalFields(this.#headerBytes, this.#headerTarget);
				const declared = readUint64(view, HEADER.headerSize, "header_size", []);
				const header = readHeaderFacts(view, declared);
				this.#header = header;
				this.#arenaEnd = header.unread_fields.length === 0 && !header.overflowed_fields.includes("arena_size") ? declared + header.arena_size : null;
				this.#offset = declared;
				this.#lastObjectEnd = declared;
				this.#emptyChainDeclared = header.n_objects === 0 && header.tail_object_offset === 0;
				this.#tailObjectOffset = this.#emptyChainDeclared || header.tail_object_offset === 0 ? null : BigInt(header.tail_object_offset);
				const unknownFlags = header.incompatible_flags & ~INCOMPATIBLE_FLAGS_KNOWN;
				if (unknownFlags !== 0) {
					this.#refusal = unsupported$1(`the header sets incompatible flag bit(s) 0x${unknownFlags.toString(16)} outside the known set, so its object layout is not one this reader can interpret`);
					this.#phase = "closed";
					return;
				}
				if (header.overflowed_fields.length > 0) this.#limitations.push(`header field(s) ${header.overflowed_fields.join(", ")} declare a value above 2^53-1 and are reported as ${String(Number.MAX_SAFE_INTEGER)}`);
				this.#skipRemaining = declared - this.#headerTarget;
				this.#phase = this.#skipRemaining > 0 ? "skipping" : "objects";
			}
			#acceptObjectHeader() {
				const offset = this.#offset;
				if (this.#emptyChainDeclared) {
					this.#phase = "closed";
					return;
				}
				if (this.#tailObjectOffset !== null && BigInt(offset) > this.#tailObjectOffset) {
					this.#limitations.push(`the object chain continues past the declared tail object at ${this.#tailObjectOffset.toString()}; later objects are not inspected`);
					this.#phase = "closed";
					return;
				}
				if (offset + JOURNAL_OBJECT_HEADER_BYTES > this.#fileBytes) {
					this.#phase = "closed";
					return;
				}
				const view = journalFields(this.#objectHeader);
				const rawType = view.bytes[0];
				const flags = view.bytes[1];
				/** An object's declared size counts its own 16-byte header. */
				const declaredSize = view.word(8, 64);
				const type = describeObjectType(rawType);
				const sizeOverflowed = declaredSize > BigInt(Number.MAX_SAFE_INTEGER);
				const object = {
					offset,
					type,
					raw_type: rawType,
					flags,
					flag_names: flagNames(flags, OBJECT_FLAG_NAMES),
					size: sizeOverflowed ? Number.MAX_SAFE_INTEGER : Number(declaredSize),
					size_overflowed: sizeOverflowed,
					compressed: (flags & OBJECT_COMPRESSED_MASK) !== 0
				};
				if (sizeOverflowed) this.#overflowedObjectCount += 1;
				const index = this.#objectCount;
				this.#objectCount += 1;
				this.#typeCounts.set(type, (this.#typeCounts.get(type) ?? 0) + 1);
				if (!OBJECT_TYPES.has(rawType & OBJECT_TYPE_MASK)) this.#unknownTypeCount += 1;
				if (object.compressed) this.#compressedCount += 1;
				if (index >= this.#objectHeaderStart) {
					if (this.#objectHeaders.length < 32) this.#objectHeaders.push(object);
				}
				if (declaredSize < BigInt(JOURNAL_OBJECT_HEADER_BYTES)) {
					this.#undersizedObjectCount += 1;
					this.#phase = "closed";
					return;
				}
				if (declaredSize > BigInt(this.#fileBytes - offset)) {
					this.#truncatedCount += 1;
					this.#phase = "closed";
					return;
				}
				if (this.#arenaEnd !== null && offset + Number(declaredSize) > this.#arenaEnd) {
					this.#outsideArenaCount += 1;
					this.#phase = "closed";
					return;
				}
				this.#validCount += 1;
				this.#lastObjectEnd = offset + Number(declaredSize);
				if (this.#tailObjectOffset !== null && BigInt(offset) === this.#tailObjectOffset) {
					this.#tailReached = true;
					this.#phase = "closed";
					return;
				}
				const nextOffset = align8(this.#lastObjectEnd);
				if (nextOffset + JOURNAL_OBJECT_HEADER_BYTES > this.#fileBytes) {
					this.#phase = "closed";
					return;
				}
				this.#skipRemaining = nextOffset - offset - JOURNAL_OBJECT_HEADER_BYTES;
				this.#offset = nextOffset;
				this.#phase = this.#skipRemaining > 0 ? "skipping" : "objects";
			}
			finish() {
				if (this.#refusal !== null) return err(this.#refusal);
				if (this.#fileBytes < JOURNAL_HEADER_MIN_BYTES) return err(failure(`file is ${String(this.#fileBytes)} bytes, shorter than the ${String(JOURNAL_HEADER_MIN_BYTES)}-byte journal header`));
				if (!hasJournalSignature(this.#headerBytes)) return err(failure("file does not begin with the \"LPKSHHRH\" signature"));
				const header = this.#header;
				if (header === null) return err(failure("stream ended before the journal header was read"));
				const tailUnreached = !this.#emptyChainDeclared && this.#tailObjectOffset !== null && this.#tailObjectOffset <= BigInt(Number.MAX_SAFE_INTEGER) && !this.#tailReached && Number(this.#tailObjectOffset) > this.#lastObjectEnd;
				if (header.header_size > 0) {
					if (this.#objectCount !== header.n_objects) this.#limitations.push(`the header declares ${String(header.n_objects)} object(s) but the object chain yielded ${String(this.#objectCount)} readable object header(s)`);
					if (this.#truncatedCount > 0) this.#limitations.push("the object chain ends at an object whose declared size does not fit the file; its payload is not covered");
					if (this.#undersizedObjectCount > 0) this.#limitations.push(`${String(this.#undersizedObjectCount)} object(s) declare a size below the 16-byte object header, which is a self-contradictory declaration rather than a file cut short; no bytes of theirs are covered`);
					if (this.#overflowedObjectCount > 0) this.#limitations.push(`${String(this.#overflowedObjectCount)} object(s) declare a size above 2^53-1 and are reported with that ceiling and \`size_overflowed: true\``);
					if (this.#arenaEnd !== null && this.#arenaEnd > this.#fileBytes) this.#limitations.push(`the header declares an arena ending at ${String(this.#arenaEnd)}, past the ${String(this.#fileBytes)}-byte file; ${String(this.#arenaEnd - this.#fileBytes)} declared arena byte(s) are absent`);
					if (this.#outsideArenaCount > 0) this.#limitations.push(`${String(this.#outsideArenaCount)} object(s) declare an extent past the end of the arena the header declares; the object chain stops there`);
					if (tailUnreached) this.#limitations.push(`the header declares a tail object at ${String(this.#tailObjectOffset)} that the walked chain never reached; the object area is not complete`);
					if (this.#unknownTypeCount > 0) this.#limitations.push(`${String(this.#unknownTypeCount)} object header(s) declare a type outside the known range`);
					if (this.#compressedCount > 0) this.#limitations.push("compressed object payloads are not decompressed, so their field values are not decoded");
					else if (header.incompatible_flag_names.some((name) => name.startsWith("compressed-"))) this.#limitations.push("the header advertises a compression algorithm, but no walked object carries a compression flag, so no payload needed decompression");
				}
				return ok({
					metadata: {
						kind: "systemd-journal",
						header,
						object_count: this.#objectCount,
						valid_object_count: this.#validCount,
						truncated_object_count: this.#truncatedCount,
						unknown_type_object_count: this.#unknownTypeCount,
						object_type_counts: [...this.#typeCounts].map(([type, count]) => ({
							type,
							count
						})).sort((left, right) => left.type < right.type ? -1 : 1),
						object_headers: this.#objectHeaders,
						omitted_object_headers: Math.max(0, this.#objectCount - this.#objectHeaders.length),
						trailing_bytes: Math.max(0, this.#fileBytes - align8(this.#lastObjectEnd))
					},
					limitations: objectPayloadLimitations(this.#limitations)
				});
			}
		};
		objectPayloadLimitations = (limitations) => [...limitations, "object payloads are inventoried by header only: fields, entries, entry arrays and hash tables are not decoded, entry times and boot/session filters are not available"];
		createJournalDecoder = (fileBytes, objectHeaderStart = 0) => Number.isSafeInteger(fileBytes) && fileBytes >= 0 && Number.isSafeInteger(objectHeaderStart) && objectHeaderStart >= 0 ? ok(new JournalScanner(fileBytes, objectHeaderStart)) : err(failure(`file size ${String(fileBytes)} and object header start ${String(objectHeaderStart)} must be non-negative safe integers`));
	})))();
}

// dist/domain/linux/auditLogLines.js
var auditLogFileSizeLimit, malformedAuditLog, AuditLogLines;
function init_auditLogLines() {
	return (init_auditLogLines = __esmMin((() => {
		init_result();
		auditLogFileSizeLimit = (size, maxBytes) => Number.isSafeInteger(size) && size >= 0 && size <= maxBytes ? undefined : err({
			kind: "limit",
			message: `file is ${String(size)} bytes, exceeding the fixed ${String(maxBytes)}-byte (${String(maxBytes / 1024 ** 3)} GiB) ceiling`,
			boundary: "file-size"
		});
		malformedAuditLog = (message) => err({
			kind: "malformed",
			message
		});
		AuditLogLines = class {
			maxLineBytes;
			#segments = [];
			#pendingBytes = 0;
			#lineNumber = 0;
			#nextLineOffset = 0;
			#trailingBytes = 0;
			constructor(maxLineBytes) {
				this.maxLineBytes = maxLineBytes;
			}
			get lineNumber() {
				return this.#lineNumber;
			}
			get trailingBytes() {
				return this.#trailingBytes;
			}
			write(chunk) {
				const bytes = Buffer.from(chunk.buffer, chunk.byteOffset, chunk.byteLength);
				let start = 0;
				for (let end = bytes.indexOf(10); end !== -1; end = bytes.indexOf(10, start)) {
					this.#finishLine(bytes.subarray(start, end));
					start = end + 1;
				}
				if (start < bytes.length) this.#append(bytes.subarray(start));
				return ok(undefined);
			}
			finishPendingLine() {
				if (this.#pendingBytes > 0) {
					this.#trailingBytes = this.#pendingBytes;
					this.#finishLine();
				}
			}
			#append(segment) {
				this.#pendingBytes += segment.length;
				if (this.#pendingBytes > this.maxLineBytes) this.#segments.length = 0;
				else if (segment.length > 0) this.#segments.push(Buffer.from(segment));
			}
			#finishLine(lastSegment) {
				this.#lineNumber += 1;
				const length = this.#pendingBytes + (lastSegment?.length ?? 0);
				this.#pendingBytes = 0;
				const offset = this.#nextLineOffset;
				this.#nextLineOffset += length + (lastSegment === undefined ? 0 : 1);
				if (length > this.maxLineBytes) {
					this.#segments.length = 0;
					this.skipOversizedLine(length);
					return;
				}
				if (this.#segments.length === 0 && lastSegment !== undefined) {
					this.acceptLine(lastSegment, offset);
					return;
				}
				if (lastSegment !== undefined) this.#segments.push(lastSegment);
				const line = Buffer.concat(this.#segments, length);
				this.#segments.length = 0;
				this.acceptLine(line, offset);
			}
		};
	})))();
}

// dist/domain/linux/auditdLog.js
var MAX_RECORD_LINE_BYTES, AUDITD_LOG_MAX_FILE_BYTES, AUDITD_INLINE_EVENT_LIMIT, AUDITD_INLINE_DIAGNOSTIC_LIMIT, AUDITD_INLINE_EVENT_TYPE_LIMIT, AUDITD_RETAINED_EVENT_LIMIT, AUDITD_RETAINED_RECORD_LIMIT, AUDITD_RETAINED_TYPE_LIMIT, AUDITD_ORDERING_NODE_LIMIT, AUDITD_RETAINED_EVENT_TYPE_LIMIT, AUDITD_RETAINED_OMITTED_TYPE_LIMIT, HEADER_DECODE_CHUNK, RECORD_HEADER, AUDIT_REFERENCE, eventId, sortedCounts, decodeHeaderBytes, headerBytes, sourceText, identityNode, typeCount, AuditdLogScanner, occurrenceKey, hasAuditdLogRecord, createAuditdLogDecoder;
function init_auditdLog() {
	return (init_auditdLog = __esmMin((() => {
		init_auditLogLines();
		init_boundedList();
		init_result();
		init_strictUtf8();
		MAX_RECORD_LINE_BYTES = 64 * 1024;
		AUDITD_LOG_MAX_FILE_BYTES = 1024 * 1024 * 1024 * 4;
		AUDITD_INLINE_EVENT_LIMIT = 32;
		AUDITD_INLINE_DIAGNOSTIC_LIMIT = 16;
		AUDITD_INLINE_EVENT_TYPE_LIMIT = 16;
		AUDITD_RETAINED_EVENT_LIMIT = 4096;
		AUDITD_RETAINED_RECORD_LIMIT = 1024;
		AUDITD_RETAINED_TYPE_LIMIT = 256;
		AUDITD_ORDERING_NODE_LIMIT = 256;
		AUDITD_RETAINED_EVENT_TYPE_LIMIT = 64;
		AUDITD_RETAINED_OMITTED_TYPE_LIMIT = 64;
		HEADER_DECODE_CHUNK = 4096;
		RECORD_HEADER = /^(?:node=(?<node>\S+) )?type=(?<type>\S+) msg=audit\((?<sec>\d+)\.(?<millis>\d{1,3}):(?<serial>\d+)\):(?: (?<body>[\s\S]*))?$/u;
		AUDIT_REFERENCE = /audit\((\d+)\.(\d{1,3}):(\d+)\)/u;
		eventId = (event) => `${event.node === undefined ? "" : `${identityNode(event.node)} `}${String(event.seconds)}.${event.millisText.padStart(3, "0")}:${String(event.serial)}`;
		sortedCounts = (counts) => [...counts].sort(([left], [right]) => left < right ? -1 : left > right ? 1 : 0).map(([type, count]) => typeCount(type, count));
		decodeHeaderBytes = (bytes) => {
			let text = "";
			for (let start = 0; start < bytes.length; start += HEADER_DECODE_CHUNK) {
				const codePoints = [];
				for (const byte of bytes.subarray(start, start + HEADER_DECODE_CHUNK)) codePoints.push(byte < 128 ? byte : 256 + byte);
				text += String.fromCodePoint(...codePoints);
			}
			return text;
		};
		headerBytes = (text) => Buffer.from(Array.from(text, (character) => {
			const code = character.codePointAt(0);
			return code < 128 ? code : code - 256;
		}));
		sourceText = (text) => {
			const bytes = headerBytes(text);
			const decoded = decodeUtf8PreservingBomOrNull(bytes);
			return decoded === null ? {
				text: bytes.toString("utf8"),
				hex: bytes.toString("hex")
			} : { text: decoded };
		};
		identityNode = (text) => {
			let encoded = "";
			for (const byte of headerBytes(text)) encoded += byte > 32 && byte < 127 && byte !== 37 ? String.fromCharCode(byte) : `%${byte.toString(16).toUpperCase().padStart(2, "0")}`;
			return encoded;
		};
		typeCount = (type, count) => {
			const label = sourceText(type);
			return label.hex === undefined ? {
				type: label.text,
				count
			} : {
				type: label.text,
				type_hex: label.hex,
				count
			};
		};
		AuditdLogScanner = class extends AuditLogLines {
			#recordCount = 0;
			#typeCounts = new Map();
			#omittedTypeCount = 0;
			#events = new Map();
			/** First-seen order of the retained events, bounded to the sample. */
			#sampleOrder = [];
			#windowEventCount = 0;
			/**
			* Events past the retained window, counted as the number of runs of records
			* that do not continue the previous record's identity. That is exact for a
			* contiguous tail and an over-count for an interleaved one, so the reported
			* event total is an upper bound.
			*/
			#beyondWindowEventCount = 0;
			#malformedCount = 0;
			#malformed = [];
			#outOfOrderCount = 0;
			#duplicateCount = 0;
			/** Sampled events whose type map exceeded the inline type limit. */
			#typeSampleLimitedEventCount = 0;
			/** Events whose record types exceeded AUDITD_RETAINED_EVENT_TYPE_LIMIT. */
			#eventTypeOmittedEventCount = 0;
			/** Events whose omitted labels exceeded AUDITD_RETAINED_OMITTED_TYPE_LIMIT. */
			#omittedLabelSaturatedEventCount = 0;
			/** Every retained event seen out of sequence, not just the sampled ones. */
			#interleavedEventCount = 0;
			/** Records whose event already held its full digest quota, so not checked. */
			#identityLimitedEventCount = 0;
			/**
			* Identities already counted as a tail event start, bounded like the retained
			* window. A hit means a tail event was counted once per run, so the total
			* repeats an event and can only be an upper bound.
			*/
			#tailEventKeys = new Set();
			#tailOverCount = false;
			/**
			* True once the tail met an identity it could not hold in the bounded set
			* above. From then on a membership miss no longer proves the event was not
			* counted before, so the total cannot be bounded at all.
			*/
			#tailIdentityOmitted = false;
			/** Records past the retained window, whose identity is not joined. */
			#skippedRecordCount = 0;
			/**
			* Per-node greatest event identity seen, so ordering is judged within a host.
			* A centralized log interleaves unrelated hosts: one host's serial says
			* nothing about another's sequence, so a single global maximum would report a
			* normal mixed-node acquisition as out of order. Bounded like the type table:
			* a node past the cap stops contributing ordering facts rather than growing
			* this map with the file.
			*/
			#maxIdentityByNode = new Map();
			/**
			* True once a node past the ordering cap could not be tracked. From then on
			* the out-of-order count is a lower bound rather than the whole story.
			*/
			#orderingNodeOmitted = false;
			#lastEventKey = null;
			constructor() {
				super(MAX_RECORD_LINE_BYTES);
			}
			finish() {
				this.finishPendingLine();
				if (this.lineNumber === 0) return malformedAuditLog("file holds no audit records");
				if (this.#recordCount === 0) return malformedAuditLog(`${String(this.lineNumber)} line(s) were read but none is an auditd record`);
				const limitations = this.#limitations();
				const events = this.#sampleOrder.map((key) => this.#summarize(this.#events.get(key)));
				if (this.#typeSampleLimitedEventCount > 0) limitations.push(`${String(16)} record types are listed per sampled event, ordered by name; ${String(this.#typeSampleLimitedEventCount)} sampled event(s) hold more, so their record_types_omitted counts the omitted type names while record_count counts every record`);
				return ok({
					metadata: {
						kind: "auditd-log",
						line_count: this.lineNumber,
						record_count: this.#recordCount,
						event_count: this.#windowEventCount + this.#beyondWindowEventCount,
						event_count_upper_bound: this.#tailOverCount && !this.#tailIdentityOmitted,
						event_count_lower_bound: false,
						event_count_identity_omitted: this.#tailIdentityOmitted,
						event_type_counts: sortedCounts(this.#typeCounts),
						malformed_line_count: this.#malformedCount,
						malformed_lines: this.#malformed,
						omitted_malformed_lines: Math.max(0, this.#malformedCount - this.#malformed.length),
						out_of_order_record_count: this.#outOfOrderCount,
						duplicate_record_count: this.#duplicateCount,
						interleaved_event_count: this.#interleavedEventCount,
						events,
						omitted_events: this.#windowEventCount + this.#beyondWindowEventCount - events.length,
						trailing_bytes: this.trailingBytes
					},
					limitations
				});
			}
			/** What the scan could not establish, in a fixed order. */
			#limitations() {
				const limitations = [];
				if (this.#malformedCount > 0) limitations.push(`${String(this.#malformedCount)} line(s) are not auditd records or name an unparseable event identity; their text is not represented`);
				if (this.#outOfOrderCount > 0) limitations.push(`${String(this.#outOfOrderCount)} record(s) belong to an event that had already been superseded by a later event on the same node, so the file's own ordering is preserved rather than reordered`);
				if (this.#orderingNodeOmitted) limitations.push(`ordering is tracked for at most ${String(256)} hosts; records of hosts past that cap are not compared with their own earlier events, so out_of_order_record_count is a lower bound`);
				if (this.#duplicateCount > 0) limitations.push(`${String(this.#duplicateCount)} record(s) repeat a record already seen in the same event, byte for byte; each occurrence is counted and only the first name is retained`);
				if (this.#beyondWindowEventCount > 0 || this.#skippedRecordCount > 0) limitations.push(`per-record identity is retained for the most recent ${String(AUDITD_RETAINED_EVENT_LIMIT)} events; ${String(this.#beyondWindowEventCount)} further event start(s) and ${String(this.#skippedRecordCount)} record(s) past that window are counted in the totals, but their duplicate, interleaving and event-start status is not established, so event_count can be an upper bound when the tail interleaves events`);
				if (this.#tailIdentityOmitted) limitations.push(`the tail met more event identities than it retained past ${String(AUDITD_RETAINED_EVENT_LIMIT)}; past that point a repeated run may be an event already counted, so event_count is neither an upper nor a lower bound and no bound flag is set`);
				else if (this.#tailOverCount) limitations.push("the tail repeated an event across a noncontiguous run, so it was counted once per run; event_count is an upper bound, not an exact count");
				if (this.#identityLimitedEventCount > 0) limitations.push(`duplicate detection retains at most ${String(AUDITD_RETAINED_RECORD_LIMIT)} record digests per event; ${String(this.#identityLimitedEventCount)} record(s) past that limit are counted and tallied by type but no longer checked for repetition, so duplicate_record_count is a lower bound`);
				if (this.#eventTypeOmittedEventCount > 0) limitations.push(`a retained event's per-type counts stop at ${String(64)} distinct types; ${String(this.#eventTypeOmittedEventCount)} event(s) hold types past that, so their record_types omits those labels and record_types_omitted counts the omitted labels while record_count counts every record`);
				if (this.#omittedLabelSaturatedEventCount > 0) limitations.push(`distinct labels past a retained event's type cap are retained for repetition checks only up to ${String(64)}; ${String(this.#omittedLabelSaturatedEventCount)} event(s) named more, so their record_types_omitted is a lower bound and record_types_omitted_exact is false`);
				if (this.#omittedTypeCount > 0) limitations.push(`${String(this.#omittedTypeCount)} record(s) past the retained window name a type beyond the ${String(256)} distinct types whose totals are kept, so event_type_counts omits those types although record_count counts every record`);
				limitations.push("records are inventoried by header and record type: key-value fields, hex/escaped values, argument ordering and decoded syscall or permission meanings are not interpreted");
				return limitations;
			}
			skipOversizedLine() {
				this.#diagnose(this.lineNumber, `line exceeds the fixed ${String(MAX_RECORD_LINE_BYTES)}-byte record ceiling`, "");
			}
			acceptLine(lineBytes) {
				const line = decodeHeaderBytes(lineBytes);
				if (line.trim() === "") return;
				const match = RECORD_HEADER.exec(line);
				if (match?.groups === undefined) {
					const reference = AUDIT_REFERENCE.exec(line);
					this.#diagnose(this.lineNumber, reference === null ? "line is not a `type=… msg=audit(<sec>.<millis>:<serial>):` record" : "record header is malformed around its audit event identity", line);
					return;
				}
				const seconds = Number(match.groups["sec"]);
				const millisText = match.groups["millis"];
				const millis = Number(millisText);
				const serial = Number(match.groups["serial"]);
				const node = match.groups["node"];
				const type = match.groups["type"];
				if (![
					seconds,
					millis,
					serial
				].every(Number.isSafeInteger)) {
					this.#diagnose(this.lineNumber, "audit event identity exceeds the safe integer range", line);
					return;
				}
				this.#recordCount += 1;
				const typeCount = this.#typeCounts.get(type);
				if (typeCount !== undefined) this.#typeCounts.set(type, typeCount + 1);
				else if (this.#windowEventCount < 4096 || this.#typeCounts.size < 256) this.#typeCounts.set(type, 1);
				else this.#omittedTypeCount += 1;
				const key = occurrenceKey(node, seconds, millis, serial);
				const identity = `${String(seconds).padStart(12, "0")}.${millisText.padStart(3, "0")}:${String(serial).padStart(12, "0")}`;
				const nodeKey = node ?? "";
				const maxIdentity = this.#maxIdentityByNode.get(nodeKey);
				if (maxIdentity === undefined || identity >= maxIdentity) {
					if (maxIdentity !== undefined || this.#maxIdentityByNode.size < 256) this.#maxIdentityByNode.set(nodeKey, identity);
					else this.#orderingNodeOmitted = true;
				} else this.#outOfOrderCount += 1;
				const existing = this.#events.get(key);
				if (existing === undefined && this.#windowEventCount >= 4096) {
					if (this.#lastEventKey !== key) {
						this.#beyondWindowEventCount += 1;
						if (this.#tailEventKeys.has(key)) this.#tailOverCount = true;
						else if (this.#tailEventKeys.size < 4096) this.#tailEventKeys.add(key);
						else this.#tailIdentityOmitted = true;
					}
					this.#skippedRecordCount += 1;
					this.#lastEventKey = key;
					return;
				}
				if (existing !== undefined && this.#lastEventKey !== key) {
					if (!existing.interleaved) this.#interleavedEventCount += 1;
					existing.interleaved = true;
				}
				const event = existing ?? {
					node,
					millisText,
					seconds,
					millis,
					serial,
					recordCount: 0,
					typeCounts: new Map(),
					typeOmissionCounted: false,
					omittedTypeLabels: new Set(),
					omittedTypeLabelsSaturated: false,
					seenRecords: new Set(),
					firstLine: this.lineNumber,
					lastLine: this.lineNumber,
					duplicateCount: 0,
					interleaved: false
				};
				if (existing === undefined) {
					this.#events.set(key, event);
					this.#windowEventCount += 1;
					if (this.#sampleOrder.length < 32) this.#sampleOrder.push(key);
				}
				this.#lastEventKey = key;
				const recordKey = createHash("sha256").update(lineBytes).digest("base64");
				const duplicate = event.seenRecords.has(recordKey);
				if (duplicate) {
					event.duplicateCount += 1;
					this.#duplicateCount += 1;
				} else {
					if (event.seenRecords.size < 1024) event.seenRecords.add(recordKey);
					else this.#identityLimitedEventCount += 1;
				}
				if (!duplicate) this.#tallyEventType(event, type);
				event.recordCount += 1;
				event.lastLine = this.lineNumber;
			}
			/**
			* Tally one non-duplicate record under its event's type. The per-event map
			* and the omitted-label set are both bounded, so neither grows with the file.
			*/
			#tallyEventType(event, type) {
				const typeCount = event.typeCounts.get(type);
				if (typeCount !== undefined) event.typeCounts.set(type, typeCount + 1);
				else if (event.typeCounts.size < 64) event.typeCounts.set(type, 1);
				else {
					const known = event.omittedTypeLabels.has(type);
					if (!known && event.omittedTypeLabels.size < 64) event.omittedTypeLabels.add(type);
					else if (!known && !event.omittedTypeLabelsSaturated) {
						event.omittedTypeLabelsSaturated = true;
						this.#omittedLabelSaturatedEventCount += 1;
					}
					if (!event.typeOmissionCounted) {
						event.typeOmissionCounted = true;
						this.#eventTypeOmittedEventCount += 1;
					}
				}
			}
			#diagnose(line, reason, excerpt) {
				this.#malformedCount += 1;
				if (this.#malformed.length >= 16) return;
				const projected = sourceText(excerpt.slice(0, 200));
				this.#malformed.push(projected.hex === undefined ? {
					line,
					reason,
					excerpt: projected.text
				} : {
					line,
					reason,
					excerpt: projected.text,
					excerpt_hex: projected.hex
				});
			}
			#summarize(event) {
				if (event.typeCounts.size > 16) this.#typeSampleLimitedEventCount += 1;
				const listed = boundedList(sortedCounts(event.typeCounts), 16, event.omittedTypeLabels.size);
				const node = event.node === undefined ? undefined : sourceText(event.node);
				return {
					event_id: eventId(event),
					node: node?.text ?? null,
					...node?.hex === undefined ? {} : { node_hex: node.hex },
					event_seconds: event.seconds,
					event_millis: event.millis,
					serial: event.serial,
					record_count: event.recordCount,
					record_types: listed.items,
					record_types_omitted: listed.omitted,
					record_types_omitted_exact: !event.omittedTypeLabelsSaturated,
					first_line: event.firstLine,
					last_line: event.lastLine,
					duplicate_record_count: event.duplicateCount,
					interleaved: event.interleaved
				};
			}
		};
		occurrenceKey = (node, seconds, millis, serial) => `${node ?? ""}\u0000${String(seconds)}.${String(millis)}:${String(serial)}`;
		hasAuditdLogRecord = (prefix) => {
			if (prefix.length === 0) return false;
			const newline = prefix.indexOf(10);
			const firstLine = decodeHeaderBytes(newline < 0 ? prefix : prefix.subarray(0, newline));
			return RECORD_HEADER.test(firstLine);
		};
		createAuditdLogDecoder = (fileBytes) => auditLogFileSizeLimit(fileBytes, 4294967296) ?? ok(new AuditdLogScanner());
	})))();
}

// dist/domain/linux/kubernetesAuditEventProbe.js
var KUBERNETES_AUDIT_STAGES, kubernetesAuditStageOf, PREAMBLE_BYTES, RECORD_BYTES, TOKEN_CHUNK_BYTES, IDENTITY_TOKEN_LIMIT, UTF8_BOM, kubernetesAuditNeedsMore, hasKubernetesAuditEvent, KubernetesAuditEventProbe;
function init_kubernetesAuditEventProbe() {
	return (init_kubernetesAuditEventProbe = __esmMin((() => {
		init_artifactReaderLimits();
		init_parseFailure();
		init_strictUtf8();
		init_kubernetesAuditRecord();
		KUBERNETES_AUDIT_STAGES = [
			"RequestReceived",
			"ResponseStarted",
			"ResponseComplete",
			"Panic"
		];
		kubernetesAuditStageOf = (value) => KUBERNETES_AUDIT_STAGES.find((stage) => stage === value) ?? null;
		PREAMBLE_BYTES = MAX_KUBERNETES_AUDIT_LINE_BYTES;
		RECORD_BYTES = MAX_KUBERNETES_AUDIT_LINE_BYTES + 1;
		TOKEN_CHUNK_BYTES = 64 * 1024;
		IDENTITY_TOKEN_LIMIT = Math.max("auditID".length, "stage".length, ...KUBERNETES_AUDIT_STAGES.map((stage) => stage.length));
		UTF8_BOM = [
			239,
			187,
			191
		];
		kubernetesAuditNeedsMore = (prefix, fileSize) => {
			if (prefix.length === 0 || prefix.length >= fileSize) return false;
			const probe = new KubernetesAuditEventProbe();
			probe.write(prefix);
			return probe.pending;
		};
		hasKubernetesAuditEvent = (prefix, fileSize) => {
			const probe = new KubernetesAuditEventProbe();
			probe.write(prefix);
			return probe.finish(fileSize) === true;
		};
		KubernetesAuditEventProbe = class {
			#decoder;
			#tokens;
			#observed = 0;
			/** File offset of the first record's `{`, once padding has ended. */
			#recordStart;
			#lineEnded = false;
			#done = false;
			#failed = false;
			#depthStopped = false;
			/** Decoded slices of the first record, kept only to reread a depth overflow. */
			#recordSlices = [];
			#preamble = true;
			#atLineStart = true;
			#bomMatched = 0;
			#depth = 0;
			#field;
			#capture;
			#text = "";
			#hasAuditId = false;
			#hasStage = false;
			get limit() {
				if (this.#done) return this.#observed;
				if (this.#recordStart === undefined) return PREAMBLE_BYTES + RECORD_BYTES;
				return this.#recordStart + RECORD_BYTES;
			}
			/** Another byte of this file could still change the format decision. */
			get pending() {
				return !this.#done;
			}
			write(chunk) {
				if (this.#done || chunk.length === 0) return;
				let input = chunk;
				if (this.#preamble) {
					const room = Math.max(0, PREAMBLE_BYTES - this.#observed);
					const take = Math.min(input.length, room);
					if (take > 0) {
						const window = input.subarray(0, take);
						const before = this.#observed;
						this.#observed += window.length;
						input = input.subarray(take);
						const offset = this.#consumePreamble(window);
						if (this.#done) return;
						if (!this.#preamble) {
							this.#recordStart = before + offset;
							this.#consumeRecord(window.subarray(offset));
						}
					}
					if (this.#preamble) {
						if (this.#observed < PREAMBLE_BYTES || input.length === 0) return;
						if (input[0] !== 123) {
							this.#done = true;
							return;
						}
						this.#preamble = false;
						this.#atLineStart = false;
						this.#recordStart = this.#observed;
					} else if (this.#done || input.length === 0) return;
				}
				const room = this.limit - this.#observed;
				if (room <= 0) {
					this.#done = true;
					return;
				}
				const rest = input.subarray(0, Math.min(input.length, room));
				this.#observed += rest.length;
				this.#consumeRecord(rest);
			}
			/** Tokenize the first record. `bytes` are already included in `#observed`. */
			#consumeRecord(bytes) {
				if (this.#done || bytes.length === 0) return;
				const newline = bytes.indexOf(10);
				if (newline !== -1) this.#lineEnded = true;
				const line = newline === -1 ? bytes : bytes.subarray(0, newline);
				if (this.#lineEnded || this.#recordStart !== undefined && this.#observed >= this.#recordStart + RECORD_BYTES) this.#done = true;
				if (line.length === 0) return;
				if (this.#decoder === undefined) {
					this.#decoder = strictUtf8Decoder("preserve");
					this.#tokens = jsonParser({
						packValues: false,
						packKeys: false,
						packStrings: false,
						packNumbers: false,
						streamValues: true,
						maxDepth: 64
					});
				}
				try {
					for (let start = 0; start < line.length; start += TOKEN_CHUNK_BYTES) {
						const decoded = this.#decoder.decode(line.subarray(start, start + TOKEN_CHUNK_BYTES), { stream: true });
						for (let index = 0; index < decoded.length;) {
							const end = Math.min(decoded.length, index + 4096);
							const slice = decoded.slice(index, end);
							this.#recordSlices.push(slice);
							try {
								this.#feed(slice);
							} catch (cause) {
								if (isHostLimitFailure(cause)) throw cause;
								if (!isTokenizerDepth(cause)) {
									this.#failed = true;
									this.#done = true;
									this.#recordSlices.length = 0;
									return;
								}
								this.#rereadRecord();
								this.#failed = !this.#depthStopped;
								this.#done = true;
								this.#recordSlices.length = 0;
								return;
							}
							index = end;
						}
					}
					if (this.#done) this.#recordSlices.length = 0;
				} catch (cause) {
					if (isHostLimitFailure(cause)) throw cause;
					this.#failed = true;
					this.#done = true;
					this.#recordSlices.length = 0;
				}
			}
			/**
			* The overflowed chunk's tokens were discarded. Reread the first record from
			* its start so identity that shared that chunk is still observed.
			*/
			#rereadRecord() {
				const failed = this.#recordSlices.pop() ?? "";
				const prior = this.#recordSlices.splice(0);
				this.#depth = 0;
				this.#hasAuditId = false;
				this.#hasStage = false;
				this.#field = undefined;
				this.#capture = undefined;
				this.#text = "";
				this.#tokens = jsonParser({
					packValues: false,
					packKeys: false,
					packStrings: false,
					packNumbers: false,
					streamValues: true,
					maxDepth: 64
				});
				for (const slice of prior) this.#feed(slice);
				for (let index = 0; index < failed.length; index += 1) {
					try {
						this.#feed(failed.charAt(index));
					} catch (cause) {
						if (isHostLimitFailure(cause)) throw cause;
						this.#depthStopped = this.#hasAuditId && this.#hasStage;
						return;
					}
				}
				this.#depthStopped = this.#hasAuditId && this.#hasStage;
			}
			/**
			* Skip blank lines and one leading U+FEFF. Return the index of the record's
			* `{`, or the end of `bytes` while the preamble continues.
			*/
			#consumePreamble(bytes) {
				for (let index = 0; index < bytes.length; index += 1) {
					const byte = bytes[index];
					if (this.#bomMatched > 0) {
						const expected = UTF8_BOM[this.#bomMatched];
						if (expected === undefined || byte !== expected) {
							this.#done = true;
							return index;
						}
						this.#bomMatched += 1;
						if (this.#bomMatched === UTF8_BOM.length) {
							this.#bomMatched = 0;
							this.#atLineStart = false;
						}
						continue;
					}
					if (byte === 10) {
						this.#atLineStart = true;
						continue;
					}
					if (byte === 32 || byte === 9 || byte === 13) {
						this.#atLineStart = false;
						continue;
					}
					if (byte === UTF8_BOM[0] && this.#atLineStart) {
						this.#bomMatched = 1;
						continue;
					}
					if (byte === 123) {
						this.#preamble = false;
						this.#atLineStart = false;
						return index;
					}
					this.#done = true;
					return index;
				}
				return bytes.length;
			}
			finish(fileSize) {
				const decided = this.#failed || this.#depthStopped || this.#lineEnded || this.#done || this.#observed >= fileSize;
				if (decided) this.#recordSlices.length = 0;
				if (this.#decoder === undefined) return undefined;
				if (this.#failed) return false;
				if (this.#depthStopped) return this.#hasAuditId && this.#hasStage;
				if (this.#lineEnded || this.#observed >= fileSize) try {
					this.#feed(this.#decoder.decode());
					this.#feed(none);
				} catch {
					return false;
				}
				else if (!this.#done) return undefined;
				return this.#hasAuditId && this.#hasStage;
			}
			#feed(value) {
				const tokens = this.#tokens?.(value);
				if (isMany(tokens)) for (const token of getManyValues(tokens)) this.#consume(token);
			}
			#consume(token) {
				if (token.name === "startObject" || token.name === "startArray") {
					if (this.#depth === 1) this.#field = undefined;
					this.#depth += 1;
					return;
				}
				if (token.name === "endObject" || token.name === "endArray") {
					this.#depth -= 1;
					return;
				}
				if (this.#depth !== 1) return;
				switch (token.name) {
					case "startKey":
						this.#capture = "key";
						this.#text = "";
						break;
					case "endKey":
						this.#field = this.#text === "auditID" || this.#text === "stage" ? this.#text : undefined;
						if (this.#field === "auditID") this.#hasAuditId = false;
						if (this.#field === "stage") this.#hasStage = false;
						this.#capture = undefined;
						break;
					case "startString":
						if (this.#field === "stage") {
							this.#capture = "stage";
							this.#text = "";
						}
						break;
					case "stringChunk":
						if (this.#capture !== undefined && this.#text.length <= IDENTITY_TOKEN_LIMIT) this.#text += token.value.slice(0, IDENTITY_TOKEN_LIMIT + 1 - this.#text.length);
						break;
					case "endString":
						if (this.#field === "auditID") this.#hasAuditId = true;
						if (this.#field === "stage") this.#hasStage = kubernetesAuditStageOf(this.#text) !== null;
						this.#capture = undefined;
						this.#field = undefined;
						break;
					case "startNumber":
					case "nullValue":
					case "trueValue":
					case "falseValue":
						this.#field = undefined;
						break;
					case "endNumber":
					case "numberChunk":
					case "whitespace":
					case "keyValue":
					case "numberValue":
					case "stringValue": break;
				}
			}
		};
	})))();
}

// dist/domain/luaBytecode.js
var LUA_BYTECODE_FORMAT, SIGNATURE, LUA_BYTECODE_RECOGNITION_BYTES, LUAC_DATA, LUAC_INT, LUAC_NUM_BITS, LUA_BYTECODE_MAX_BYTES, LUA_BYTECODE_FILE_BYTES_LIMIT, LUA_BYTECODE_MAX_PROTOTYPES, LUA_BYTECODE_PROTOTYPE_LIMIT, LUA_BYTECODE_MAX_DEPTH, LUA_BYTECODE_DEPTH_LIMIT, LUA_BYTECODE_MAX_PATH_BYTES, LUA_BYTECODE_PATH_BYTES_LIMIT, MAX_SOURCE_BYTES, MAX_RETAINED_LIMITATIONS, MAX_LINE_NUMBER, VERSIONS, hasLuaBytecodeHeader, sizesSchema, checksSchema, luaBytecodeMetadataSchema, luaBytecodeEntryMetadataSchema, hex, ChunkCursor, dataCheck, assertDeclaredSizes, parseHeader, recordLimitation, readCount, readLineNumber, readStringSize, storedStringBytes, skipString, readString, constantPayload, pathFailure, parsePrototype, parseLuaBytecode;
function init_luaBytecode() {
	return (init_luaBytecode = __esmMin((() => {
		init_byteToHex();
		init_budget();
		init_binaryContainer();
		init_primitives();
		init_parseFailure();
		init_strictUtf8();
		LUA_BYTECODE_FORMAT = "lua-bytecode";
		SIGNATURE = [
			27,
			76,
			117,
			97
		];
		LUA_BYTECODE_RECOGNITION_BYTES = 5;
		LUAC_DATA = [
			25,
			147,
			13,
			10,
			26,
			10
		];
		LUAC_INT = 22136n;
		LUAC_NUM_BITS = 4645225521121067008n;
		LUA_BYTECODE_MAX_BYTES = 32 * 1024 * 1024;
		LUA_BYTECODE_FILE_BYTES_LIMIT = "lua_bytecode.file_bytes";
		LUA_BYTECODE_MAX_PROTOTYPES = 65536;
		LUA_BYTECODE_PROTOTYPE_LIMIT = "lua_bytecode.prototypes";
		LUA_BYTECODE_MAX_DEPTH = 64;
		LUA_BYTECODE_DEPTH_LIMIT = "lua_bytecode.depth";
		LUA_BYTECODE_MAX_PATH_BYTES = 8 * 1024 * 1024;
		LUA_BYTECODE_PATH_BYTES_LIMIT = "lua_bytecode.path_bytes";
		MAX_SOURCE_BYTES = 512;
		MAX_RETAINED_LIMITATIONS = 16;
		MAX_LINE_NUMBER = 0xffffffff;
		VERSIONS = {
			81: "5.1",
			82: "5.2",
			83: "5.3",
			84: "5.4"
		};
		hasLuaBytecodeHeader = (prefix) => prefix.length >= 5 && SIGNATURE.every((byte, index) => prefix[index] === byte);
		sizesSchema = z.strictObject({
			/** `sizeof(int)`, the width of counts and line numbers before 5.4. */
			int: uint8.nullable(),
			/** `sizeof(size_t)`, the width of a 5.1-5.3 string length. */
			size_t: uint8.nullable(),
			/** `sizeof(Instruction)`: four bytes in every version. */
			instruction: uint8.nullable(),
			/** `sizeof(lua_Integer)`; 5.3 and 5.4 only. */
			integer: uint8.nullable(),
			/** `sizeof(lua_Number)`. */
			number: uint8.nullable()
		});
		checksSchema = z.strictObject({
			/** LUAC_DATA matched; null when the version writes none. */
			data: z.boolean().nullable(),
			/** LUAC_INT matched; null when the version writes none. */
			integer: z.boolean().nullable(),
			/** LUAC_NUM matched; null when the version writes none. */
			number: z.boolean().nullable()
		});
		luaBytecodeMetadataSchema = z.strictObject({
			kind: z.literal("lua-bytecode"),
			version: z.enum([
				"5.1",
				"5.2",
				"5.3",
				"5.4"
			]),
			version_byte: uint8,
			format_byte: uint8,
			endianness: z.enum(["little", "big"]),
			header_bytes: offset$1,
			sizes: sizesSchema,
			checks: checksSchema,
			/** The `is lua_Number integral?` flag; only 5.1 and 5.2 write it. */
			integral_numbers: z.boolean().nullable(),
			/** Declared upvalue count of the main chunk; only 5.3 and 5.4 write it. */
			main_upvalues: uint8.nullable(),
			prototype_count: offset$1,
			max_depth: offset$1,
			/** Source name of the main chunk, when the chunk carries one. */
			source: z.string().nullable(),
			/** Bytes after the main chunk that the parser did not consume. */
			trailing_bytes: offset$1
		});
		luaBytecodeEntryMetadataSchema = z.strictObject({
			kind: z.literal("lua-bytecode-entry"),
			/** Depth-first index; the main chunk is 0. */
			prototype: offset$1,
			parent: offset$1.nullable(),
			depth: offset$1,
			source: z.string().nullable(),
			linedefined: uint32,
			lastlinedefined: uint32,
			parameters: uint8,
			is_vararg: z.boolean(),
			max_stack: uint8,
			/** Declared code length in instructions, and the range those bytes occupy. */
			instructions: offset$1,
			code: z.strictObject({
				offset: offset$1,
				length: offset$1
			}),
			constants: offset$1,
			upvalues: offset$1,
			children: offset$1,
			/** Whether the chunk kept a line-info table for this prototype. */
			line_info: z.boolean()
		});
		hex = (value) => `0x${byteToHex(value)}`;
		ChunkCursor = class {
			bytes;
			little;
			at = 0;
			constructor(bytes, little) {
				this.bytes = bytes;
				this.little = little;
			}
			#need(count, field) {
				const available = Math.max(this.bytes.length - this.at, 0);
				if (available < count) throw truncatedInput(LUA_BYTECODE_FORMAT, `Lua chunk ${field} needs ${String(count)} bytes at offset ${String(this.at)}; ${String(available)} remain`, {
					offset: this.at,
					field,
					extent: {
						availableBytes: available,
						requiredBytes: count
					}
				});
			}
			byte(field) {
				this.#need(1, field);
				return this.bytes[this.at++];
			}
			/** Read an unsigned fixed-width integer in the chunk's byte order. */
			fixed(width, field) {
				const at = this.at;
				if (width === 1) return this.byte(field);
				this.#need(width, field);
				const value = width === 4 ? readUint32At(this.bytes, at, this.little) : Number(readUint64At(this.bytes, at, this.little));
				if (!Number.isSafeInteger(value)) throw malformedInput(LUA_BYTECODE_FORMAT, `Lua chunk ${field} at offset ${String(at)} does not fit a safe integer`, {
					offset: at,
					field
				});
				this.at += width;
				return value;
			}
			int32(field) {
				const at = this.at;
				this.#need(4, field);
				const value = readInt32At(this.bytes, at, this.little);
				this.at += 4;
				return value;
			}
			bytesOf(count, field) {
				this.#need(count, field);
				const value = this.bytes.subarray(this.at, this.at + count);
				this.at += count;
				return value;
			}
			skip(count, field) {
				this.#need(count, field);
				this.at += count;
			}
			/** The 5.4 unsigned integer: seven bits per byte, the last one marked 0x80. */
			varUnsigned(field) {
				let value = 0;
				for (;;) {
					const at = this.at;
					const byte = this.byte(field);
					if (value > Number.MAX_SAFE_INTEGER / 128) throw malformedInput(LUA_BYTECODE_FORMAT, `Lua chunk ${field} at offset ${String(at)} does not fit a safe integer`, {
						offset: at,
						field
					});
					value = value * 128 + (byte & 127);
					if ((byte & 128) !== 0) return value;
				}
			}
		};
		dataCheck = (cursor) => {
			const found = cursor.bytesOf(LUAC_DATA.length, "LUAC_DATA");
			return LUAC_DATA.every((byte, index) => found[index] === byte);
		};
		assertDeclaredSizes = (version, sizes, integralNumbers, offsets) => {
			const at = (field) => offsets.get(field) ?? 0;
			if (sizes.int !== null && sizes.int !== 4) throw unsupportedInput(LUA_BYTECODE_FORMAT, `Lua ${version} chunk declares sizeof(int) ${String(sizes.int)}; only 4-byte counts are decoded`, {
				offset: at("int"),
				field: "sizes.int",
				undecodedContent: true
			});
			if (sizes.instruction !== 4) throw unsupportedInput(LUA_BYTECODE_FORMAT, `Lua ${version} chunk declares sizeof(Instruction) ${String(sizes.instruction)}; only 4-byte instructions are decoded`, {
				offset: at("instruction"),
				field: "sizes.instruction",
				undecodedContent: true
			});
			if (sizes.number !== 8) throw unsupportedInput(LUA_BYTECODE_FORMAT, `Lua ${version} chunk declares sizeof(lua_Number) ${String(sizes.number)}; only 8-byte numbers are decoded`, {
				offset: at("number"),
				field: "sizes.number",
				undecodedContent: true
			});
			if (sizes.integer !== null && sizes.integer !== 8) throw unsupportedInput(LUA_BYTECODE_FORMAT, `Lua ${version} chunk declares sizeof(lua_Integer) ${String(sizes.integer)}; only 8-byte integers are decoded`, {
				offset: at("integer"),
				field: "sizes.integer",
				undecodedContent: true
			});
			if (integralNumbers === true) throw unsupportedInput(LUA_BYTECODE_FORMAT, `Lua ${version} chunk declares integral lua_Number values; only floating-point numbers are decoded`, {
				offset: at("integral_numbers"),
				field: "integral_numbers",
				undecodedContent: true
			});
			if (sizes.size_t !== null && sizes.size_t !== 4 && sizes.size_t !== 8) throw unsupportedInput(LUA_BYTECODE_FORMAT, `Lua ${version} chunk declares sizeof(size_t) ${String(sizes.size_t)}; only 4- and 8-byte string lengths are decoded`, {
				offset: at("size_t"),
				field: "sizes.size_t",
				undecodedContent: true
			});
		};
		parseHeader = (bytes) => {
			if (!hasLuaBytecodeHeader(bytes)) throw unrecognizedInput(LUA_BYTECODE_FORMAT, "the bytes do not start with the Lua signature", {
				offset: 0,
				field: "signature"
			});
			const versionByte = bytes[4];
			const version = VERSIONS[versionByte];
			if (version === undefined) throw unsupportedInput(LUA_BYTECODE_FORMAT, `Lua bytecode version byte ${hex(versionByte)} is not 5.1-5.4`, {
				offset: 4,
				field: "version"
			});
			const formatByte = bytes[5];
			if (formatByte === undefined) throw truncatedInput(LUA_BYTECODE_FORMAT, "Lua chunk format byte is missing", {
				offset: 5,
				field: "format",
				extent: {
					availableBytes: bytes.length,
					requiredBytes: 6
				}
			});
			if (formatByte !== 0) throw malformedInput(LUA_BYTECODE_FORMAT, `Lua chunk format ${hex(formatByte)} is not the official format 0x00`, {
				offset: 5,
				field: "format"
			});
			const early = version === "5.1" || version === "5.2";
			const declared = early ? bytes[6] : undefined;
			if (early && declared !== 0 && declared !== 1) throw malformedInput(LUA_BYTECODE_FORMAT, `Lua chunk endianness byte ${declared === undefined ? "is missing" : hex(declared)} is not 0 or 1`, {
				offset: 6,
				field: "endianness"
			});
			const cursor = new ChunkCursor(bytes, declared !== 0);
			cursor.at = early ? 7 : 6;
			const sizeOffsets = new Map();
			const readSize = (field) => {
				sizeOffsets.set(field, cursor.at);
				return cursor.byte(`sizes.${field}`);
			};
			const sizes = {
				int: null,
				size_t: null,
				instruction: null,
				integer: null,
				number: null
			};
			let integralNumbers = null;
			let checks = {
				data: null,
				integer: null,
				number: null
			};
			if (early) {
				sizes.int = readSize("int");
				sizes.size_t = readSize("size_t");
				sizes.instruction = readSize("instruction");
				sizes.number = readSize("number");
				sizeOffsets.set("integral_numbers", cursor.at);
				integralNumbers = cursor.byte("integral_numbers") !== 0;
				if (version === "5.2") checks = {
					...checks,
					data: dataCheck(cursor)
				};
			} else {
				checks = {
					...checks,
					data: dataCheck(cursor)
				};
				if (version === "5.3") {
					sizes.int = readSize("int");
					sizes.size_t = readSize("size_t");
				}
				sizes.instruction = readSize("instruction");
				sizes.integer = readSize("integer");
				sizes.number = readSize("number");
			}
			assertDeclaredSizes(version, sizes, integralNumbers, sizeOffsets);
			let little = declared !== 0;
			if (!early) {
				const at = cursor.at;
				cursor.skip(8, "LUAC_INT");
				if (readUint64At(bytes, at, true) === LUAC_INT) little = true;
				else if (readUint64At(bytes, at, false) === LUAC_INT) little = false;
				else throw malformedInput(LUA_BYTECODE_FORMAT, `Lua chunk LUAC_INT at offset ${String(at)} is not ${String(LUAC_INT)} in either byte order`, {
					offset: at,
					field: "LUAC_INT"
				});
				const numAt = cursor.at;
				cursor.skip(8, "LUAC_NUM");
				checks = {
					...checks,
					integer: true,
					number: readUint64At(bytes, numAt, little) === LUAC_NUM_BITS
				};
			}
			const headerBytes = cursor.at;
			const resolved = new ChunkCursor(bytes, little);
			resolved.at = headerBytes;
			const sizeT = sizes.size_t ?? 8;
			if (checks.data === false) throw malformedInput(LUA_BYTECODE_FORMAT, "Lua chunk LUAC_DATA does not match the six conversion-check bytes", {
				offset: early ? 12 : 6,
				field: "LUAC_DATA"
			});
			return {
				metadata: {
					kind: "lua-bytecode",
					version,
					version_byte: versionByte,
					format_byte: formatByte,
					endianness: little ? "little" : "big",
					header_bytes: headerBytes,
					sizes,
					checks,
					integral_numbers: integralNumbers
				},
				sizeT
			};
		};
		recordLimitation = (context, message) => {
			if (context.limitations.length < MAX_RETAINED_LIMITATIONS) {
				context.limitations.push(message);
				return;
			}
			if (context.limitations.length === MAX_RETAINED_LIMITATIONS) context.limitations.push(`Further Lua chunk limitations are not listed after the first ${String(MAX_RETAINED_LIMITATIONS)}.`);
		};
		readCount = (context, field) => {
			const at = context.cursor.at;
			const value = context.version === "5.4" ? context.cursor.varUnsigned(field) : context.cursor.int32(field);
			if (value < 0) throw malformedInput(LUA_BYTECODE_FORMAT, `Lua chunk ${field} is negative (${String(value)}) at offset ${String(at)}`, {
				offset: at,
				field
			});
			return value;
		};
		readLineNumber = (context, field) => {
			const at = context.cursor.at;
			const value = context.version === "5.4" ? context.cursor.varUnsigned(field) : context.cursor.int32(field);
			if (value < 0 || value > MAX_LINE_NUMBER) throw malformedInput(LUA_BYTECODE_FORMAT, `Lua chunk ${field} ${String(value)} at offset ${String(at)} is outside 0 to ${String(MAX_LINE_NUMBER)}`, {
				offset: at,
				field
			});
			return value;
		};
		readStringSize = (context, field) => {
			const { cursor } = context;
			if (context.version === "5.4") return cursor.varUnsigned(`${field}.size`);
			if (context.version === "5.3") {
				const short = cursor.byte(`${field}.size`);
				return short === 255 ? cursor.fixed(context.sizeT, `${field}.size`) : short;
			}
			return cursor.fixed(context.sizeT, `${field}.size`);
		};
		storedStringBytes = (context, length) => context.version === "5.1" || context.version === "5.2" ? length + 1 : length;
		skipString = (context, field) => {
			const size = readStringSize(context, field);
			if (size === 0) return;
			context.cursor.skip(storedStringBytes(context, size - 1), field);
		};
		readString = (context, field) => {
			const { cursor } = context;
			const size = readStringSize(context, field);
			if (size === 0) return {
				declared: false,
				text: null
			};
			const length = size - 1;
			const start = cursor.at;
			const bytes = cursor.bytesOf(storedStringBytes(context, length), field).subarray(0, length);
			if (length > MAX_SOURCE_BYTES) {
				recordLimitation(context, `Lua chunk ${field} at offset ${String(start)} is ${String(length)} bytes, longer than the ${String(MAX_SOURCE_BYTES)}-byte text allowance; its length is reported instead of its text.`);
				return {
					declared: true,
					text: null
				};
			}
			const text = decodeUtf8PreservingBomOrNull(bytes);
			if (text === null) {
				recordLimitation(context, `Lua chunk ${field} at offset ${String(start)} is not valid UTF-8; its ${String(length)} bytes are reported by length only.`);
				return {
					declared: true,
					text: null
				};
			}
			return {
				declared: true,
				text
			};
		};
		constantPayload = (context, tag, field) => {
			const { version } = context;
			if (version === "5.1" || version === "5.2") {
				if (tag === 0) return "none";
				if (tag === 1) {
					context.cursor.skip(1, `${field}.boolean`);
					return "none";
				}
				if (tag === 3) {
					context.cursor.skip(8, `${field}.number`);
					return "none";
				}
				if (tag === 4) return "string";
			} else if (version === "5.3") {
				if (tag === 0) return "none";
				if (tag === 1) {
					context.cursor.skip(1, `${field}.boolean`);
					return "none";
				}
				if (tag === 3) {
					context.cursor.skip(8, `${field}.float`);
					return "none";
				}
				if (tag === 19) {
					context.cursor.skip(8, `${field}.integer`);
					return "none";
				}
				if (tag === 4 || tag === 20) return "string";
			} else {
				if (tag === 0 || tag === 1 || tag === 17) return "none";
				if (tag === 3 || tag === 19) {
					context.cursor.skip(8, `${field}.number`);
					return "none";
				}
				if (tag === 4 || tag === 20) return "string";
			}
			throw malformedInput(LUA_BYTECODE_FORMAT, `Lua ${version} constant tag ${hex(tag)} at offset ${String(context.cursor.at - 1)} is not a constant type this version writes`, {
				offset: context.cursor.at - 1,
				field
			});
		};
		pathFailure = (required) => decodeLimit(LUA_BYTECODE_FORMAT, `Lua chunk prototype paths exceed the ${String(LUA_BYTECODE_MAX_PATH_BYTES)}-byte allowance.`, {
			name: LUA_BYTECODE_PATH_BYTES_LIMIT,
			maximum: LUA_BYTECODE_MAX_PATH_BYTES,
			required
		}, { field: "prototypes" });
		parsePrototype = (context, parent, depth, inheritedSource) => {
			const { cursor, version } = context;
			const index = context.regions.length;
			if (index >= 65536) throw decodeLimit(LUA_BYTECODE_FORMAT, `Lua chunk declares more than the ${String(LUA_BYTECODE_MAX_PROTOTYPES)}-prototype allowance.`, {
				name: LUA_BYTECODE_PROTOTYPE_LIMIT,
				maximum: LUA_BYTECODE_MAX_PROTOTYPES,
				required: index + 1
			}, { field: "prototypes" });
			if (depth > 64) throw decodeLimit(LUA_BYTECODE_FORMAT, `Lua chunk nests prototypes deeper than the ${String(64)}-level allowance.`, {
				name: LUA_BYTECODE_DEPTH_LIMIT,
				maximum: 64,
				required: depth
			}, { field: "prototypes" });
			const path = `prototypes/${String(index).padStart(4, "0")}/code.bin`;
			context.pathBudget.charge(path.length, () => pathFailure(context.pathBudget.used + path.length));
			context.regions.push(undefined);
			let source = inheritedSource;
			if (version === "5.1" || version === "5.3" || version === "5.4") {
				const declared = readString(context, "source");
				if (declared.declared) source = declared.text;
			}
			const linedefined = readLineNumber(context, "linedefined");
			const lastlinedefined = readLineNumber(context, "lastlinedefined");
			let upvalues = 0;
			if (version === "5.1") upvalues = cursor.byte("upvalues");
			const parameters = cursor.byte("parameters");
			const isVararg = cursor.byte("is_vararg") !== 0;
			const maxStack = cursor.byte("max_stack");
			const instructions = readCount(context, "code.count");
			const codeOffset = cursor.at;
			cursor.skip(instructions * 4, "code");
			const constants = readCount(context, "constants.count");
			for (let constant = 0; constant < constants; constant += 1) {
				const tag = cursor.byte("constants.tag");
				if (constantPayload(context, tag, "constants") === "string") skipString(context, "constants.string");
			}
			if (version === "5.3" || version === "5.4") {
				upvalues = readCount(context, "upvalues.count");
				const descriptor = version === "5.4" ? 3 : 2;
				cursor.skip(upvalues * descriptor, "upvalues");
			}
			const children = readCount(context, "prototypes.count");
			for (let child = 0; child < children; child += 1) parsePrototype(context, index, depth + 1, source);
			if (version === "5.2") {
				upvalues = readCount(context, "upvalues.count");
				cursor.skip(upvalues * 2, "upvalues");
			}
			if (version === "5.2") {
				const debugSource = readString(context, "source");
				if (debugSource.declared) source = debugSource.text;
			}
			const lineCount = readCount(context, "line_info.count");
			cursor.skip(lineCount * (version === "5.4" ? 1 : 4), "line_info");
			if (version === "5.4") {
				const absolute = readCount(context, "abs_line_info.count");
				for (let entry = 0; entry < absolute; entry += 1) {
					cursor.varUnsigned("abs_line_info.pc");
					cursor.varUnsigned("abs_line_info.line");
				}
			}
			const locals = readCount(context, "locals.count");
			for (let local = 0; local < locals; local += 1) {
				skipString(context, "locals.name");
				readCount(context, "locals.start");
				readCount(context, "locals.end");
			}
			let upvalueNames = readCount(context, "upvalue_names.count");
			if (version === "5.4" && upvalueNames !== 0) upvalueNames = upvalues;
			for (let name = 0; name < upvalueNames; name += 1) skipString(context, "upvalue_names.name");
			context.regions[index] = {
				path,
				offset: codeOffset,
				length: instructions * 4,
				metadata: {
					kind: "lua-bytecode-entry",
					prototype: index,
					parent,
					depth,
					source,
					linedefined,
					lastlinedefined,
					parameters,
					is_vararg: isVararg,
					max_stack: maxStack,
					instructions,
					code: {
						offset: codeOffset,
						length: instructions * 4
					},
					constants,
					upvalues,
					children,
					line_info: lineCount > 0
				}
			};
			return index;
		};
		parseLuaBytecode = (bytes) => {
			if (bytes.length > 33554432) throw decodeLimit(LUA_BYTECODE_FORMAT, `Lua chunk is ${String(bytes.length)} bytes, exceeding the fixed ${String(LUA_BYTECODE_MAX_BYTES)}-byte ceiling.`, {
				name: LUA_BYTECODE_FILE_BYTES_LIMIT,
				maximum: LUA_BYTECODE_MAX_BYTES,
				required: bytes.length
			}, { field: "header" });
			const header = parseHeader(bytes);
			const context = {
				cursor: new ChunkCursor(bytes, header.metadata.endianness === "little"),
				version: header.metadata.version,
				sizeT: header.sizeT,
				regions: [],
				pathBudget: new Budget(LUA_BYTECODE_MAX_PATH_BYTES),
				limitations: []
			};
			context.cursor.at = header.metadata.header_bytes;
			const mainUpvalues = context.version === "5.3" || context.version === "5.4" ? context.cursor.byte("main_upvalues") : null;
			const main = parsePrototype(context, null, 0, null);
			const trailing = bytes.length - context.cursor.at;
			if (trailing > 0) recordLimitation(context, `Lua chunk has ${String(trailing)} byte(s) after the main prototype at offset ${String(context.cursor.at)}; they are not decoded.`);
			const regions = context.regions.map((region) => {
				if (region === undefined) throw new Error("Lua prototype slot was not filled");
				return region;
			});
			let maxDepth = 0;
			for (const region of regions) maxDepth = Math.max(maxDepth, region.metadata.depth);
			return {
				metadata: {
					...header.metadata,
					main_upvalues: mainUpvalues,
					prototype_count: regions.length,
					max_depth: maxDepth,
					source: regions[main]?.metadata.source ?? null,
					trailing_bytes: trailing
				},
				regions,
				limitations: context.limitations,
				complete: context.limitations.length === 0
			};
		};
	})))();
}

// dist/domain/unaccountedBytes.js
var unaccountedBytes;
function init_unaccountedBytes() {
	return (init_unaccountedBytes = __esmMin((() => {
		unaccountedBytes = (start, end, extents) => {
			const ordered = extents.filter((extent) => extent.size > 0).map((extent) => [extent.offset, extent.offset + extent.size]).sort((left, right) => left[0] - right[0]);
			let reach = start;
			let bytes = 0;
			let ranges = 0;
			let firstOffset = null;
			const gapUntil = (limit) => {
				if (limit <= reach) return;
				bytes += limit - reach;
				ranges += 1;
				firstOffset ??= reach;
			};
			for (const [offset, extentEnd] of ordered) {
				gapUntil(offset);
				reach = Math.max(reach, extentEnd);
			}
			gapUntil(end);
			return {
				bytes,
				ranges,
				firstOffset
			};
		};
	})))();
}

// dist/domain/ndsRom.js
var NDS_FORMAT, NDS_HEADER_BYTES, HEADER_CRC_OFFSET, LOGO_OFFSET, LOGO_CRC_OFFSET, NDS_RECOGNITION_BYTES, NDS_LOGO_CRC, NDS_CAPACITY_UNIT, FIRST_DIRECTORY_ID, NDS_MAX_FILES, NDS_MAX_DIRECTORIES, FAT_ENTRY_BYTES, OVERLAY_ENTRY_BYTES, FNT_MAIN_ENTRY_BYTES, MAX_NAME_BYTES, NDS_MAX_FAT_BYTES, NDS_MAX_OVERLAY_TABLE_BYTES, NDS_MAX_FNT_BYTES, NDS_MAX_DIRECTORY_DEPTH, NDS_MAX_PATH_BYTES, NDS_DIRECTORY_DEPTH_LIMIT, NDS_PATH_BYTES_LIMIT, ndsCrc16, UNIT_CODES, hasNdsHeader, binarySchema, tableSchema, crcSchema, ndsMetadataSchema, overlaySchema, ndsEntryMetadataSchema, hex16, ascii, binaryAt, tableAt, parseNdsHeader, ndsTableReadRange, isSafeName, NDS_LIMITATION_EXAMPLES, fntSubtableEnds, parseNdsLayout;
function init_ndsRom() {
	return (init_ndsRom = __esmMin((() => {
		init_byteToHex();
		init_binaryContainer();
		init_budget();
		init_parseFailure();
		init_portablePathSegment();
		init_unaccountedBytes();
		init_primitives();
		NDS_FORMAT = "nds";
		NDS_HEADER_BYTES = 512;
		HEADER_CRC_OFFSET = 350;
		LOGO_OFFSET = 192;
		LOGO_CRC_OFFSET = 348;
		NDS_RECOGNITION_BYTES = HEADER_CRC_OFFSET + 2;
		NDS_LOGO_CRC = 53078;
		NDS_CAPACITY_UNIT = 128 * 1024;
		FIRST_DIRECTORY_ID = 61440;
		NDS_MAX_FILES = FIRST_DIRECTORY_ID;
		NDS_MAX_DIRECTORIES = 65536 - FIRST_DIRECTORY_ID;
		FAT_ENTRY_BYTES = 8;
		OVERLAY_ENTRY_BYTES = 32;
		FNT_MAIN_ENTRY_BYTES = 8;
		MAX_NAME_BYTES = 127;
		NDS_MAX_FAT_BYTES = NDS_MAX_FILES * FAT_ENTRY_BYTES;
		NDS_MAX_OVERLAY_TABLE_BYTES = NDS_MAX_FILES * OVERLAY_ENTRY_BYTES;
		NDS_MAX_FNT_BYTES = NDS_MAX_DIRECTORIES * FNT_MAIN_ENTRY_BYTES + NDS_MAX_FILES * (1 + MAX_NAME_BYTES) + NDS_MAX_DIRECTORIES * (1 + MAX_NAME_BYTES + 2) + NDS_MAX_DIRECTORIES;
		NDS_MAX_DIRECTORY_DEPTH = 64;
		NDS_MAX_PATH_BYTES = 16 * 1024 * 1024;
		NDS_DIRECTORY_DEPTH_LIMIT = "nds.directory_depth";
		NDS_PATH_BYTES_LIMIT = "nds.path_bytes";
		ndsCrc16 = (bytes) => {
			let crc = 65535;
			for (const byte of bytes) {
				crc ^= byte;
				for (let bit = 0; bit < 8; bit++) crc = crc & 1 ? crc >>> 1 ^ 40961 : crc >>> 1;
			}
			return crc;
		};
		UNIT_CODES = {
			0: "nds",
			2: "nds-dsi",
			3: "dsi"
		};
		hasNdsHeader = (prefix) => {
			if (prefix.length < 352) return false;
			if (readUint16At(prefix, LOGO_CRC_OFFSET, true) !== 53078) return false;
			if (!Object.hasOwn(UNIT_CODES, prefix[18])) return false;
			if (readUint32At(prefix, 32, true) < 512) return false;
			return ndsCrc16(prefix.subarray(LOGO_OFFSET, LOGO_CRC_OFFSET)) === 53078 || ndsCrc16(prefix.subarray(0, HEADER_CRC_OFFSET)) === readUint16At(prefix, HEADER_CRC_OFFSET, true);
		};
		binarySchema = z.strictObject({
			rom_offset: uint32,
			entry_address: uint32,
			ram_address: uint32,
			size: uint32
		});
		tableSchema = z.strictObject({
			offset: uint32,
			length: uint32
		});
		crcSchema = z.strictObject({
			declared: uint16,
			computed: uint16
		});
		ndsMetadataSchema = z.strictObject({
			kind: z.literal("nds"),
			/**
			* Up to 12 printable ASCII characters before the first NUL; unprintable
			* bytes appear as `?` and any lossy decoding (unprintable bytes before the
			* first NUL or non-zero bytes after it) is reported in limitations with the
			* raw bytes.
			*/
			title: z.string(),
			game_code: z.string(),
			maker_code: z.string(),
			unit_code: uint8,
			/** `nds`, `nds-dsi` or `dsi`, from the unit code. */
			unit: z.enum([
				"nds",
				"nds-dsi",
				"dsi"
			]),
			device_capacity: uint8,
			rom_version: uint8,
			arm9: binarySchema,
			arm7: binarySchema,
			fnt: tableSchema,
			fat: tableSchema,
			arm9_overlay_table: tableSchema,
			arm7_overlay_table: tableSchema,
			banner_offset: uint32,
			total_used_rom_size: uint32,
			header_size: uint32,
			logo_crc: crcSchema,
			header_crc: crcSchema,
			/** FAT entries examined; each is one file ID. */
			file_count: offset$1,
			/** FNT directories reached from the root. */
			directory_count: offset$1,
			arm9_overlay_count: offset$1,
			arm7_overlay_count: offset$1
		});
		overlaySchema = z.strictObject({
			overlay_id: uint32,
			ram_address: uint32,
			ram_size: uint32,
			bss_size: uint32,
			static_init_start: uint32,
			static_init_end: uint32,
			/** The word after the file ID; newer SDKs keep compression flags here. */
			flags: uint32
		});
		ndsEntryMetadataSchema = z.strictObject({
			kind: z.literal("nds-entry"),
			role: z.enum([
				"arm9",
				"arm7",
				"arm9-overlay",
				"arm7-overlay",
				"file"
			]),
			/** FAT file ID; null for the ARM9 and ARM7 binaries. */
			file_id: uint16.nullable(),
			/** RAM load and entry addresses the header declares for a CPU binary. */
			ram_address: uint32.nullable(),
			entry_address: uint32.nullable(),
			overlay: overlaySchema.nullable()
		});
		hex16 = (value) => `0x${value.toString(16).padStart(4, "0")}`;
		ascii = (header, field, at, length, limitations) => {
			const bytes = header.subarray(at, at + length);
			let text = "";
			let seenNul = false;
			let lossy = false;
			for (const byte of bytes) {
				if (seenNul) {
					if (byte !== 0) lossy = true;
					continue;
				}
				if (byte === 0) {
					seenNul = true;
					continue;
				}
				if (byte >= 32 && byte <= 126) text += String.fromCharCode(byte);
				else {
					text += "?";
					lossy = true;
				}
			}
			if (lossy) {
				const raw = Array.from(bytes, byteToHex).join(" ");
				limitations.push(`DS header ${field} at ${hex16(at)} is not clean NUL-padded ASCII; raw bytes ${raw}; the shown text replaces unprintable bytes with ? and drops bytes after the first NUL.`);
			}
			return text;
		};
		binaryAt = (header, at) => ({
			rom_offset: readUint32At(header, at, true),
			entry_address: readUint32At(header, at + 4, true),
			ram_address: readUint32At(header, at + 8, true),
			size: readUint32At(header, at + 12, true)
		});
		tableAt = (header, at) => ({
			offset: readUint32At(header, at, true),
			length: readUint32At(header, at + 4, true)
		});
		parseNdsHeader = (header) => {
			if (header.length < 352) throw truncatedInput("nds", `DS cartridge header needs ${String(352)} bytes; the file has ${String(header.length)}`, {
				offset: 0,
				field: "header",
				extent: {
					availableBytes: header.length,
					requiredBytes: 352
				}
			});
			const unitCode = header[18];
			const unit = UNIT_CODES[unitCode];
			if (unit === undefined) throw malformedInput("nds", `DS cartridge unit code ${String(unitCode)} is not 0, 2 or 3`, {
				offset: 18,
				field: "unit_code"
			});
			const logoCrc = {
				declared: readUint16At(header, LOGO_CRC_OFFSET, true),
				computed: ndsCrc16(header.subarray(LOGO_OFFSET, LOGO_CRC_OFFSET))
			};
			const headerCrc = {
				declared: readUint16At(header, HEADER_CRC_OFFSET, true),
				computed: ndsCrc16(header.subarray(0, HEADER_CRC_OFFSET))
			};
			const limitations = [];
			if (logoCrc.declared !== logoCrc.computed) limitations.push(`DS logo CRC does not match: declared ${hex16(logoCrc.declared)}, computed ${hex16(logoCrc.computed)}.`);
			if (headerCrc.declared !== headerCrc.computed) limitations.push(`DS header CRC does not match: declared ${hex16(headerCrc.declared)}, computed ${hex16(headerCrc.computed)}; header fields may be corrupt.`);
			const title = ascii(header, "title", 0, 12, limitations);
			const gameCode = ascii(header, "game_code", 12, 4, limitations);
			const makerCode = ascii(header, "maker_code", 16, 2, limitations);
			return {
				metadata: {
					kind: "nds",
					title,
					game_code: gameCode,
					maker_code: makerCode,
					unit_code: unitCode,
					unit,
					device_capacity: header[20],
					rom_version: header[30],
					arm9: binaryAt(header, 32),
					arm7: binaryAt(header, 48),
					fnt: tableAt(header, 64),
					fat: tableAt(header, 72),
					arm9_overlay_table: tableAt(header, 80),
					arm7_overlay_table: tableAt(header, 88),
					banner_offset: readUint32At(header, 104, true),
					total_used_rom_size: readUint32At(header, 128, true),
					header_size: readUint32At(header, 132, true),
					logo_crc: logoCrc,
					header_crc: headerCrc
				},
				limitations
			};
		};
		ndsTableReadRange = (name, table, fileSize, ceiling) => {
			if (table.length === 0) return {
				offset: undefined,
				limitations: []
			};
			if (table.offset >= fileSize) return {
				offset: undefined,
				limitations: [`DS ${name} at ${String(table.offset)} starts past the ${String(fileSize)}-byte file; it was not read.`]
			};
			const limitations = [];
			let length = table.length;
			if (table.offset + length > fileSize) {
				length = fileSize - table.offset;
				limitations.push(`DS ${name} declares ${String(table.length)} bytes at ${String(table.offset)} but the file ends after ${String(length)}; the remainder was not read.`);
			}
			if (length > ceiling) {
				limitations.push(`DS ${name} declares ${String(table.length)} bytes, more than the ${String(ceiling)} the 16-bit file ID space can describe; only the first ${String(ceiling)} were read.`);
				length = ceiling;
			}
			return {
				offset: table.offset,
				length,
				limitations
			};
		};
		isSafeName = (name) => /^[\x20-\x7e]+$/u.test(name) && isPortablePathSegment(name);
		NDS_LIMITATION_EXAMPLES = 8;
		fntSubtableEnds = (fnt, mainTableBytes, directories) => {
			const starts = new Map();
			for (let index = 0; index < directories; index++) {
				const start = readUint32At(fnt, index * FNT_MAIN_ENTRY_BYTES, true);
				if (start >= mainTableBytes && start < fnt.length) starts.set(start, (starts.get(start) ?? 0) + 1);
			}
			const ordered = [...starts.keys()].sort((left, right) => left - right);
			const ends = new Map();
			for (const [index, start] of ordered.entries()) {
				if (starts.get(start) === 1) ends.set(start, ordered[index + 1] ?? fnt.length);
			}
			return ends;
		};
		parseNdsLayout = (header, tables, fileSize, tableLimitations = [], limits) => {
			const maxDirectoryDepth = limits?.maxDirectoryDepth ?? 64;
			const maxPathBytes = limits?.maxPathBytes ?? 16777216;
			const pathBudget = new Budget(maxPathBytes);
			const pathLimitFailure = (required) => decodeLimit("nds", `DS ROM expanded member paths exceed the ${String(maxPathBytes)}-byte allowance.`, {
				name: NDS_PATH_BYTES_LIMIT,
				maximum: maxPathBytes,
				required
			}, { field: "fnt" });
			const chargePath = (pathBytes) => {
				pathBudget.charge(pathBytes, () => pathLimitFailure(pathBudget.used + pathBytes));
			};
			const limitations = [...header.limitations, ...tableLimitations];
			const repeated = new Map();
			const note = (kind, message) => {
				const count = (repeated.get(kind) ?? 0) + 1;
				repeated.set(kind, count);
				if (count <= 8) limitations.push(message);
			};
			const regions = [];
			const { metadata } = header;
			for (const [role, binary] of [["arm9", metadata.arm9], ["arm7", metadata.arm7]]) {
				if (binary.rom_offset + binary.size > fileSize) {
					limitations.push(`DS ${role.toUpperCase()} binary at ${String(binary.rom_offset)} (${String(binary.size)} bytes) ends past the ${String(fileSize)}-byte file; it is not listed.`);
					continue;
				}
				const path = `${role}.bin`;
				chargePath(path.length);
				regions.push({
					path,
					offset: binary.rom_offset,
					length: binary.size,
					metadata: {
						kind: "nds-entry",
						role,
						file_id: null,
						ram_address: binary.ram_address,
						entry_address: binary.entry_address,
						overlay: null
					}
				});
			}
			const fat = [];
			if (tables.fat !== undefined) {
				if (tables.fat.length % FAT_ENTRY_BYTES !== 0) limitations.push(`DS FAT is ${String(tables.fat.length)} bytes, not a multiple of ${String(FAT_ENTRY_BYTES)}; the trailing bytes were ignored.`);
				for (let at = 0; at + FAT_ENTRY_BYTES <= tables.fat.length; at += FAT_ENTRY_BYTES) {
					const id = at / FAT_ENTRY_BYTES;
					const start = readUint32At(tables.fat, at, true);
					const end = readUint32At(tables.fat, at + 4, true);
					if (end < start || end > fileSize) {
						note("FAT entry", `DS FAT entry ${String(id)} spans ${String(start)}-${String(end)}, outside the ${String(fileSize)}-byte file; file ${String(id)} is not listed.`);
						fat.push(undefined);
					} else fat.push({
						start,
						end
					});
				}
			}
			const claimed = new Set();
			const fileRegion = (id, path, role, overlay) => {
				const range = fat[id];
				if (range === undefined) return;
				claimed.add(id);
				regions.push({
					path,
					offset: range.start,
					length: range.end - range.start,
					metadata: {
						kind: "nds-entry",
						role,
						file_id: id,
						ram_address: null,
						entry_address: null,
						overlay
					}
				});
			};
			const overlayCounts = {
				arm9: 0,
				arm7: 0
			};
			for (const [cpu, bytes] of [["arm9", tables.arm9Overlays], ["arm7", tables.arm7Overlays]]) {
				if (bytes === undefined) continue;
				if (bytes.length % OVERLAY_ENTRY_BYTES !== 0) limitations.push(`DS ${cpu.toUpperCase()} overlay table is ${String(bytes.length)} bytes, not a multiple of ${String(OVERLAY_ENTRY_BYTES)}; the trailing bytes were ignored.`);
				const seen = new Set();
				for (let at = 0; at + OVERLAY_ENTRY_BYTES <= bytes.length; at += OVERLAY_ENTRY_BYTES) {
					overlayCounts[cpu] += 1;
					const overlay = {
						overlay_id: readUint32At(bytes, at, true),
						ram_address: readUint32At(bytes, at + 4, true),
						ram_size: readUint32At(bytes, at + 8, true),
						bss_size: readUint32At(bytes, at + 12, true),
						static_init_start: readUint32At(bytes, at + 16, true),
						static_init_end: readUint32At(bytes, at + 20, true),
						flags: readUint32At(bytes, at + 28, true)
					};
					const fileId = readUint32At(bytes, at + 24, true);
					if (seen.has(overlay.overlay_id)) {
						note("overlay entry", `DS ${cpu.toUpperCase()} overlay ${String(overlay.overlay_id)} is declared more than once; only the first is listed.`);
						continue;
					}
					seen.add(overlay.overlay_id);
					if (fileId >= fat.length || fat[fileId] === undefined) note("overlay entry", `DS ${cpu.toUpperCase()} overlay ${String(overlay.overlay_id)} names file ${String(fileId)}, which has no valid FAT entry; it is not listed.`);
					else if (claimed.has(fileId)) note("overlay entry", `DS ${cpu.toUpperCase()} overlay ${String(overlay.overlay_id)} names file ${String(fileId)}, which another entry already claimed; it is not listed.`);
					else {
						const overlayPath = `overlays/${cpu}/overlay_${String(overlay.overlay_id).padStart(4, "0")}.bin`;
						chargePath(overlayPath.length);
						fileRegion(fileId, overlayPath, `${cpu}-overlay`, overlay);
					}
				}
			}
			let directoryCount = 0;
			const fnt = tables.fnt;
			if (fnt !== undefined && fnt.length > 0) {
				if (fnt.length < FNT_MAIN_ENTRY_BYTES) limitations.push("DS FNT is shorter than its root directory entry; no names were read.");
				else {
					const declaredDirectories = readUint16At(fnt, 6, true);
					const mainTableBytes = declaredDirectories * FNT_MAIN_ENTRY_BYTES;
					const presentDirectories = Math.floor(fnt.length / FNT_MAIN_ENTRY_BYTES);
					if (mainTableBytes > fnt.length) {
						const missingDirectories = declaredDirectories - presentDirectories;
						limitations.push(`DS FNT main table is missing ${String(missingDirectories)} of its ${String(declaredDirectories)} declared directory rows.`);
					}
					if (readUint32At(fnt, 0, true) < mainTableBytes) note("FNT subtable", "DS FNT root subtable starts inside the declared main table.");
					const walkableDirectories = Math.min(declaredDirectories, presentDirectories, NDS_MAX_DIRECTORIES);
					const visited = new Set();
					const pending = [{
						id: FIRST_DIRECTORY_ID,
						path: "",
						depth: 0
					}];
					const subtableEnds = fntSubtableEnds(fnt, mainTableBytes, walkableDirectories);
					while (pending.length > 0) {
						const { id, path, depth } = pending.pop();
						const index = id - FIRST_DIRECTORY_ID;
						if (visited.has(id)) {
							note("FNT directory", `DS FNT directory ${String(id)} is reached more than once (a loop or shared subdirectory); only its first path is listed.`);
							continue;
						}
						visited.add(id);
						if (index >= walkableDirectories) {
							note("FNT directory", `DS FNT directory ${String(id)} at /${path} has no usable main-table row; its contents are not listed.`);
							continue;
						}
						directoryCount += 1;
						const main = index * FNT_MAIN_ENTRY_BYTES;
						let at = readUint32At(fnt, main, true);
						const subtableEnd = subtableEnds.get(at);
						if (subtableEnd === undefined) {
							note("FNT subtable", `DS FNT subtables overlap or have an unusable start: directory ${String(id)} starts at byte ${String(at)}; its names are not listed.`);
							continue;
						}
						let fileId = readUint16At(fnt, main + 4, true);
						const names = new Set();
						for (;;) {
							if (at >= subtableEnd) {
								note("FNT subtable", `DS FNT subtable for directory ${String(id)} runs past its subtable bounds; its remaining names are not listed.`);
								break;
							}
							const type = fnt[at];
							const length = type & 127;
							const isDirectory = type > 128;
							const end = type === 0 ? at + 1 : at + 1 + length + (isDirectory ? 2 : 0);
							if (type === 0) break;
							if (type === 128) {
								note("FNT subtable", `DS FNT directory ${String(id)} uses reserved entry type 0x80; its remaining names are not listed.`);
								break;
							}
							if (end > subtableEnd) {
								note("FNT subtable", `DS FNT entry in directory ${String(id)} runs past its subtable bounds; its remaining names are not listed.`);
								break;
							}
							const raw = fnt.subarray(at + 1, at + 1 + length);
							const name = Buffer.from(raw).toString("latin1");
							const safe = isSafeName(name) && !names.has(name);
							if (!safe) note("FNT name", names.has(name) ? `DS FNT directory ${String(id)} names ${JSON.stringify(name)} twice; the later entry is listed by file ID.` : `DS FNT name ${JSON.stringify(name)} in directory ${String(id)} is not a portable path segment; it is listed by file ID.`);
							names.add(name);
							const childBytes = path === "" ? name.length : path.length + 1 + name.length;
							if (isDirectory) {
								const childId = readUint16At(fnt, at + 1 + length, true);
								if (childId < FIRST_DIRECTORY_ID) note("FNT subdirectory", `DS FNT subdirectory ${JSON.stringify(name)} names ID ${String(childId)}, which is not a directory ID; it is not listed.`);
								else if (safe) {
									const childDepth = depth + 1;
									if (childDepth > maxDirectoryDepth) throw decodeLimit("nds", `DS FNT directory depth exceeds the ${String(maxDirectoryDepth)}-level allowance.`, {
										name: NDS_DIRECTORY_DEPTH_LIMIT,
										maximum: maxDirectoryDepth,
										required: childDepth
									}, { field: "fnt" });
									if (5 + childBytes > maxPathBytes) throw pathLimitFailure(5 + childBytes);
									pending.push({
										id: childId,
										path: path === "" ? name : `${path}/${name}`,
										depth: childDepth
									});
								} else note("FNT subdirectory", `DS FNT subdirectory ${String(childId)} has no usable name; its files are listed by file ID.`);
							} else {
								if (fileId >= 61440 || fileId >= fat.length) note("FNT file", `DS FNT file ${JSON.stringify(path === "" ? name : `${path}/${name}`)} is file ${String(fileId)}, which has no FAT entry; it is not listed.`);
								else if (safe && claimed.has(fileId)) note("FNT file", `DS FNT file ${JSON.stringify(path === "" ? name : `${path}/${name}`)} is file ${String(fileId)}, which another entry already claimed; the name is not listed.`);
								else if (safe && fat[fileId] !== undefined) {
									chargePath(5 + childBytes);
									const child = path === "" ? name : `${path}/${name}`;
									fileRegion(fileId, `data/${child}`, "file", null);
								}
								fileId += 1;
							}
							at = end;
						}
					}
					const unreachableDirectories = walkableDirectories - directoryCount;
					if (unreachableDirectories > 0) limitations.push(`DS FNT has ${String(unreachableDirectories)} declared directory row(s) not reached from the root.`);
				}
			}
			for (let id = 0; id < fat.length; id++) if (!claimed.has(id) && fat[id] !== undefined) {
				const fatPath = `fat/${String(id).padStart(5, "0")}.bin`;
				chargePath(fatPath.length);
				fileRegion(id, fatPath, "file", null);
			}
			for (const [kind, count] of repeated) if (count > 8) limitations.push(`DS ${kind}: ${String(count - 8)} more limitations of this kind are not itemized.`);
			if (metadata.unit !== "dsi" || metadata.game_code.startsWith("D")) {
				const capacity = NDS_CAPACITY_UNIT * 2 ** metadata.device_capacity;
				const lastDeclaredEnd = regions.reduce((end, region) => Math.max(end, region.offset + region.length), capacity);
				const tail = unaccountedBytes(lastDeclaredEnd, fileSize, []);
				if (tail.bytes > 0) limitations.push(`${String(tail.bytes)} byte(s) after the declared ${String(capacity)}-byte cartridge capacity, starting at offset ${String(tail.firstOffset)}, were not exposed as entries.`);
			}
			return {
				metadata: {
					...metadata,
					file_count: fat.length,
					directory_count: directoryCount,
					arm9_overlay_count: overlayCounts.arm9,
					arm7_overlay_count: overlayCounts.arm7
				},
				regions,
				limitations,
				complete: limitations.length === 0
			};
		};
	})))();
}

// dist/domain/inesContainer.js
var malformed, truncated, unsupported, nesContainerFormat, headerHexSchema, byteSchema, nibbleSchema, mirroringSchema, NES_2_CONSOLE_TYPES, NES_2_TIMINGS, NES_2_BYTE_13_RESERVED, twoBits, declaredRamBytesSchema, classicInesHeaderSchema, nes2HeaderSchema, inesInventorySchema, classicMirroring, classicDeclaration, nes2RomArea, declaredRamBytes, nes2Declaration, parseInesLayout;
function init_inesContainer() {
	return (init_inesContainer = __esmMin((() => {
		init_binaryContainer();
		init_result();
		malformed = (detail, at = {}) => err({
			kind: "malformed",
			format: "ines",
			detail,
			...at
		});
		truncated = (detail, at = {}) => err({
			kind: "truncated",
			format: "ines",
			detail,
			...at
		});
		unsupported = (detail, at = {}) => err({
			kind: "unsupported",
			format: "ines",
			detail,
			undecodedContent: true,
			...at
		});
		nesContainerFormat = (prefix) => {
			if (prefix.length < 4) return undefined;
			if (prefix[0] === 85 && prefix[1] === 78 && prefix[2] === 73 && prefix[3] === 70) return "unif";
			if (prefix[0] !== 78 || prefix[1] !== 69 || prefix[2] !== 83 || prefix[3] !== 26) return undefined;
			return prefix.length >= 8 && (prefix[7] & 12) === 8 ? "nes-2.0" : "ines";
		};
		headerHexSchema = z.string().regex(/^[a-f0-9]{32}$/u);
		byteSchema = z.number().int().min(0).max(255);
		nibbleSchema = z.number().int().min(0).max(15);
		mirroringSchema = z.enum([
			"horizontal",
			"vertical",
			"four-screen"
		]);
		NES_2_CONSOLE_TYPES = [
			"nes-famicom",
			"vs-system",
			"playchoice-10",
			"extended"
		];
		NES_2_TIMINGS = [
			"ntsc",
			"pal",
			"multiple-region",
			"dendy"
		];
		NES_2_BYTE_13_RESERVED = [
			255,
			0,
			255,
			240
		];
		twoBits = (value) => value & 3;
		declaredRamBytesSchema = z.number().int().min(0).max(64 << 15);
		classicInesHeaderSchema = z.strictObject({
			format: z.literal("ines"),
			header_hex: headerHexSchema,
			prg_rom_units_16k: z.number().int().min(1).max(255),
			chr_rom_units_8k: z.number().int().min(0).max(255),
			mapper: byteSchema,
			flags_6: byteSchema,
			flags_7: byteSchema,
			trainer_present: z.boolean(),
			battery_flag: z.boolean(),
			mirroring: mirroringSchema
		});
		nes2HeaderSchema = z.strictObject({
			format: z.literal("nes-2.0"),
			header_hex: headerHexSchema,
			prg_rom_units_16k: z.number().int().min(1).max(3839).exactOptional(),
			chr_rom_units_8k: z.number().int().min(0).max(3839).exactOptional(),
			prg_rom_bytes: z.number().int().min(1).max(Number.MAX_SAFE_INTEGER),
			chr_rom_bytes: z.number().int().min(0).max(Number.MAX_SAFE_INTEGER),
			mapper: z.number().int().min(0).max(4095),
			submapper: nibbleSchema,
			flags_6: byteSchema,
			flags_7: byteSchema,
			trainer_present: z.boolean(),
			battery_flag: z.boolean(),
			nametable_layout_flags: z.strictObject({
				arrangement_bit: z.boolean(),
				alternative_layout_bit: z.boolean()
			}),
			console_type: z.enum(NES_2_CONSOLE_TYPES),
			vs_ppu_type: nibbleSchema.exactOptional(),
			vs_hardware_type: nibbleSchema.exactOptional(),
			extended_console_type: nibbleSchema.exactOptional(),
			cpu_ppu_timing: z.enum(NES_2_TIMINGS),
			prg_ram_bytes: declaredRamBytesSchema,
			prg_nvram_bytes: declaredRamBytesSchema,
			chr_ram_bytes: declaredRamBytesSchema,
			chr_nvram_bytes: declaredRamBytesSchema,
			misc_rom_count: z.number().int().min(0).max(3),
			default_expansion_device: z.number().int().min(0).max(127)
		});
		inesInventorySchema = z.strictObject({
			header: z.discriminatedUnion("format", [classicInesHeaderSchema, nes2HeaderSchema]),
			reconstruction: z.strictObject({
				region_order: z.array(z.string().min(1)).min(2),
				bytes: z.number().int().min(16).max(Number.MAX_SAFE_INTEGER),
				sha256: z.string().regex(/^[a-f0-9]{64}$/u),
				verified: z.literal(true)
			})
		});
		classicMirroring = (flags6) => (flags6 & 8) !== 0 ? "four-screen" : (flags6 & 1) !== 0 ? "vertical" : "horizontal";
		classicDeclaration = (reader) => {
			const prgUnits = reader.u8(4);
			const chrUnits = reader.u8(5);
			const flags6 = reader.u8(6);
			const flags7 = reader.u8(7);
			if ((flags7 & 12) !== 0) return unsupported("unsupported iNES header variant", {
				offset: 7,
				field: "flags 7"
			});
			if (reader.range(12, 4, "reserved header bytes").some((byte) => byte !== 0)) return malformed("ambiguous iNES mapper: reserved header bytes 12..15 are nonzero", {
				offset: 12,
				field: "bytes 12..15"
			});
			if (prgUnits === 0) return malformed("iNES requires at least one PRG-ROM unit", {
				offset: 4,
				field: "PRG-ROM size"
			});
			return ok({
				prg: {
					bytes: prgUnits * 16384,
					unitBytes: 16384
				},
				chr: {
					bytes: chrUnits * 8192,
					unitBytes: 8192
				},
				header: {
					format: "ines",
					header_hex: reader.range(0, 16, "header").toString("hex"),
					prg_rom_units_16k: prgUnits,
					chr_rom_units_8k: chrUnits,
					mapper: flags6 >>> 4 | flags7 & 240,
					flags_6: flags6,
					flags_7: flags7,
					trainer_present: (flags6 & 4) !== 0,
					battery_flag: (flags6 & 2) !== 0,
					mirroring: classicMirroring(flags6)
				}
			});
		};
		nes2RomArea = (lsb, msb, unitBytes) => msb === 15 ? { bytes: 2 ** (lsb >>> 2) * ((lsb & 3) * 2 + 1) } : {
			bytes: (msb << 8 | lsb) * unitBytes,
			unitBytes
		};
		declaredRamBytes = (shift) => shift === 0 ? 0 : 64 << shift;
		nes2Declaration = (reader) => {
			const byte = (index) => reader.u8(index);
			const flags6 = byte(6);
			const flags7 = byte(7);
			const consoleType = twoBits(flags7);
			for (const [index, reserved] of [
				[12, 252],
				[13, NES_2_BYTE_13_RESERVED[consoleType]],
				[14, 252],
				[15, 128]
			]) if ((byte(index) & reserved) !== 0) return malformed(`reserved NES 2.0 header bits are nonzero in byte ${index}`, {
				offset: index,
				field: `byte ${index}`
			});
			const prg = nes2RomArea(byte(4), byte(9) & 15, 16384);
			const chr = nes2RomArea(byte(5), byte(9) >>> 4, 8192);
			if (prg.bytes === 0) return malformed("NES 2.0 requires at least one PRG-ROM unit", {
				offset: 4,
				field: "PRG-ROM size"
			});
			return ok({
				prg,
				chr,
				header: {
					format: "nes-2.0",
					header_hex: reader.range(0, 16, "header").toString("hex"),
					...prg.unitBytes === undefined ? {} : { prg_rom_units_16k: prg.bytes / prg.unitBytes },
					...chr.unitBytes === undefined ? {} : { chr_rom_units_8k: chr.bytes / chr.unitBytes },
					prg_rom_bytes: prg.bytes,
					chr_rom_bytes: chr.bytes,
					mapper: (byte(8) & 15) << 8 | flags7 & 240 | flags6 >>> 4,
					submapper: byte(8) >>> 4,
					flags_6: flags6,
					flags_7: flags7,
					trainer_present: (flags6 & 4) !== 0,
					battery_flag: (flags6 & 2) !== 0,
					nametable_layout_flags: {
						arrangement_bit: (flags6 & 1) !== 0,
						alternative_layout_bit: (flags6 & 8) !== 0
					},
					console_type: NES_2_CONSOLE_TYPES[consoleType],
					...consoleType === 1 ? {
						vs_ppu_type: byte(13) & 15,
						vs_hardware_type: byte(13) >>> 4
					} : {},
					...consoleType === 3 ? { extended_console_type: byte(13) & 15 } : {},
					cpu_ppu_timing: NES_2_TIMINGS[twoBits(byte(12))],
					prg_ram_bytes: declaredRamBytes(byte(10) & 15),
					prg_nvram_bytes: declaredRamBytes(byte(10) >>> 4),
					chr_ram_bytes: declaredRamBytes(byte(11) & 15),
					chr_nvram_bytes: declaredRamBytes(byte(11) >>> 4),
					misc_rom_count: byte(14) & 3,
					default_expansion_device: byte(15) & 127
				}
			});
		};
		parseInesLayout = (prefix, fileSize) => {
			const format = nesContainerFormat(prefix);
			if (format === undefined) return malformed("missing iNES byte signature", {
				offset: 0,
				field: "signature"
			});
			if (format === "unif") return unsupported("unif containers are not supported by the iNES lane", {
				offset: 0,
				field: "signature"
			});
			const reader = new BinaryReader(prefix, true, "ines");
			if (!Number.isSafeInteger(fileSize) || fileSize < 0) return malformed("invalid iNES file extent: expected a nonnegative safe integer", { field: "file extent" });
			if (fileSize < 16 || prefix.length < 16) return truncated("truncated iNES header: expected 16 bytes", {
				offset: 0,
				field: "header"
			});
			const declared = format === "ines" ? classicDeclaration(reader) : nes2Declaration(reader);
			if (!declared.ok) return declared;
			const { header, prg, chr } = declared.value;
			const label = header.format === "ines" ? "iNES" : "NES 2.0";
			const trainer = header.trainer_present;
			const miscRomCount = header.format === "ines" ? 0 : header.misc_rom_count;
			const declaredEnd = BigInt(16 + (trainer ? 512 : 0)) + BigInt(prg.bytes) + BigInt(chr.bytes);
			if (declaredEnd > BigInt(fileSize)) return truncated(`truncated ${label} payload: header declares ${declaredEnd} bytes; file has ${fileSize}`, { field: "payload" });
			const regions = [];
			let offset = 0;
			const appendRegion = (path, length) => {
				regions.push({
					path,
					offset,
					length
				});
				offset += length;
			};
			appendRegion("header.bin", 16);
			if (trainer) appendRegion("trainer.bin", 512);
			for (const [kind, area] of [["prg", prg], ["chr", chr]]) {
				if (area.unitBytes === undefined) {
					appendRegion(`${kind}.bin`, area.bytes);
					continue;
				}
				for (let index = 0; index < area.bytes / area.unitBytes; index += 1) appendRegion(`${kind}/${String(index).padStart(3, "0")}.bin`, area.unitBytes);
			}
			if (offset < fileSize) appendRegion(miscRomCount > 0 ? "misc-rom.bin" : "trailing.bin", fileSize - offset);
			else if (miscRomCount > 0) return truncated(`${label} declares ${miscRomCount} miscellaneous ROM${miscRomCount === 1 ? "" : "s"} but no bytes follow CHR-ROM`, {
				offset,
				field: "miscellaneous ROM"
			});
			return ok({
				header,
				regions
			});
		};
	})))();
}

export { AUDITD_LOG_MAX_FILE_BYTES, AuditLogLines, IMAGE4_COMPRESSIONS, IMAGE4_DER_DEPTH_LIMIT, IMAGE4_DER_ELEMENTS_LIMIT, IMAGE4_MAX_ELEMENTS, IMAGE4_MAX_STRING_BYTES, IMAGE4_PAYLOAD_MAGICS, IMAGE4_PROPERTIES_LIMIT, IMAGE4_STRING_BYTES_LIMIT, KUBERNETES_AUDIT_STAGES, KubernetesAuditEventProbe, LUA_BYTECODE_DEPTH_LIMIT, LUA_BYTECODE_FILE_BYTES_LIMIT, LUA_BYTECODE_MAX_BYTES, LUA_BYTECODE_MAX_PATH_BYTES, LUA_BYTECODE_PATH_BYTES_LIMIT, LUA_BYTECODE_PROTOTYPE_LIMIT, MCUBOOT_FLAG_NAMES, MCUBOOT_INVENTORY_SCOPE, MCUBOOT_MAGIC, MCUBOOT_PROTECTED_TLV_MAGIC, MCUBOOT_TLV_MAGIC, MCUBOOT_V1_REFUSAL, NDS_DIRECTORY_DEPTH_LIMIT, NDS_MAX_FAT_BYTES, NDS_MAX_FNT_BYTES, NDS_MAX_OVERLAY_TABLE_BYTES, NDS_PATH_BYTES_LIMIT, QUALCOMM_MBN_MAX_HEADER_BYTES, auditLogFileSizeLimit, byteRange, createAuditdLogDecoder, createJournalDecoder, createMftDecoder, flagNames, hasAuditdLogRecord, hasImage4Prefix, hasKubernetesAuditEvent, hasLuaBytecodeHeader, hasMftFileRecordHeader, hasNdsHeader, hasQualcommMbnHeader, hasSystemdJournalHeader, hasVerifiedMftRecordIdentity, inesInventorySchema, init_auditLogLines, init_auditdLog, init_flagNames, init_image4, init_inesContainer, init_kubernetesAuditEventProbe, init_luaBytecode, init_mcuboot, init_ndsRom, init_ntfsMft, init_ntfsMftAttributes, init_primitives, init_qualcommMbnImage, init_systemdJournal, init_unaccountedBytes, inspectImage4, inspectQualcommMbnElf, inspectQualcommMbnImage, kubernetesAuditNeedsMore, kubernetesAuditStageOf, luaBytecodeEntryMetadataSchema, luaBytecodeMetadataSchema, malformedAuditLog, ndsEntryMetadataSchema, ndsMetadataSchema, ndsTableReadRange, nesContainerFormat, ntfsAttributeIssueSchema, ntfsAttributeListResolutionSchema, ntfsAttributeSchema, ntfsFileNameSchema, ntfsFileReferenceSchema, offset$1 as offset, parseInesLayout, parseLuaBytecode, parseMcubootHeader, parseMcubootTlvArea, parseMcubootTlvInfo, parseMftIndex, parseNdsHeader, parseNdsLayout, qualcommMbnElfTableSpan, qualcommMbnHashHeaderSpan, qualcommMbnInventoryCoverage, qualcommMbnStoredRegions, recognizeMcubootPrefix, selectMftMetadata, sha256Hex, uint16, uint32, uint8, unaccountedBytes };