import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { ParseFailureError, decodeLimit, init_internalInvariant, init_parseFailure, init_strictUtf8, invariantViolation, isStrictUtf8, malformedInput, truncatedInput, unsupportedInput } from "./cliOutput-BEhRRYpR.js";
import { parseBinary } from "plist";
import { BinaryReader, init_binaryContainer, init_excerpt, quotedExcerpt } from "./peSectionHeader-DEa34S86.js";
import { err, init_result, ok } from "./cliBuiltinArguments-0yBMiUKC.js";
import { byteOrderMarkEncoding, decodeXmlPlistText, init_propertyListXmlText, init_textByteOrderMark } from "./propertyListXmlText-C_SznOZr.js";
import { hasBinaryPlistSignature, init_appleArchiveFormat } from "./appleArchiveFormat-jCT-T5ku.js";
import { createPlistNumberCollector, init_plistNumbers, init_plistUid, isSafePlistInteger, markPlistDictionary } from "./plistNumbers-yJ5wFIQb.js";
import { PlistNestingLimitError, init_plistValue } from "./plistValue-UN0QIhIq.js";

// dist/domain/apple/binaryPlistLayout.js
var readBinaryPlistUnsigned64, writeBinaryPlistUnsigned, readBinaryPlistLayout;
function init_binaryPlistLayout() {
	return (init_binaryPlistLayout = __esmMin((() => {
		init_result();
		readBinaryPlistUnsigned64 = (bytes, offset, width) => {
			let value = 0n;
			for (let index = 0; index < width; index += 1) value = BigInt.asUintN(64, value << 8n | BigInt(bytes[offset + index] ?? 0));
			return value;
		};
		writeBinaryPlistUnsigned = (bytes, offset, width, value) => {
			let remaining = value;
			for (let byte = width - 1; byte >= 0; byte -= 1) {
				bytes[offset + byte] = Number(remaining & 255n);
				remaining >>= 8n;
			}
		};
		readBinaryPlistLayout = (bytes) => {
			if (bytes.byteLength < 32) return err({
				_tag: "InvalidBinaryPlistLayout",
				reason: "truncated"
			});
			const trailerOffset = bytes.byteLength - 32;
			const offsetWidth = bytes[trailerOffset + 6];
			const referenceWidth = bytes[trailerOffset + 7];
			const objectCount = readBinaryPlistUnsigned64(bytes, trailerOffset + 8, 8);
			const offsetTable = readBinaryPlistUnsigned64(bytes, trailerOffset + 24, 8);
			const objectOffset = (object) => readBinaryPlistUnsigned64(bytes, Number(offsetTable) + object * offsetWidth, offsetWidth);
			return ok({
				trailerOffset,
				offsetWidth,
				referenceWidth,
				objectCount,
				topObject: readBinaryPlistUnsigned64(bytes, trailerOffset + 16, 8),
				offsetTable,
				objectOffset,
				*objectOffsets() {
					for (let object = 0; object < Number(objectCount); object += 1) yield objectOffset(object);
				}
			});
		};
	})))();
}

// dist/domain/apple/plistScalars.js
var containsSortedOffset, UnsupportedBinaryPlistUidError, readBinaryPlistUidValue, normalizedUidWidth, binaryPlistUidNormalizationWidth, binaryPlistUidRecord, binaryPlistContainerRecord, APPLE_EPOCH_MILLISECONDS, binaryDateRequiresExactSeconds, binaryPlistObjectEnd, scanBinaryPlistScalars, decodeBinaryPlistScalars, cloneBinaryPlistObjects;
function init_plistScalars() {
	return (init_plistScalars = __esmMin((() => {
		init_binaryContainer();
		init_parseFailure();
		init_internalInvariant();
		init_binaryPlistLayout();
		init_plistNumbers();
		init_appleArchiveFormat();
		containsSortedOffset = (offsets, target) => {
			let low = 0;
			let high = offsets.length;
			while (low < high) {
				const middle = low + Math.floor((high - low) / 2);
				const value = offsets[middle];
				if (value === target) return true;
				if (value === undefined || value < target) low = middle + 1;
				else high = middle;
			}
			return false;
		};
		UnsupportedBinaryPlistUidError = class extends ParseFailureError {
			decimalValue;
			sourceWidth;
			constructor(decimalValue, sourceWidth) {
				super({
					kind: "unsupported",
					format: "binary-plist",
					detail: `binary plist UID value ${decimalValue} in ${sourceWidth}-byte encoding exceeds the exact supported range`,
					field: "uid",
					undecodedContent: true
				});
				this.decimalValue = decimalValue;
				this.sourceWidth = sourceWidth;
				this.name = "UnsupportedBinaryPlistUidError";
			}
		};
		readBinaryPlistUidValue = (bytes, offset, width) => {
			let value = 0n;
			for (let index = 0; index < width; index += 1) value = value << 8n | BigInt(bytes[offset + 1 + index] ?? 0);
			if (value > BigInt(Number.MAX_SAFE_INTEGER)) throw new UnsupportedBinaryPlistUidError(value.toString(), width);
			return value;
		};
		normalizedUidWidth = (value) => value <= 255n ? 1 : value <= 65535n ? 2 : value <= 4294967295n ? 4 : 8;
		binaryPlistUidNormalizationWidth = (bytes, offset) => {
			const marker = bytes[offset];
			if (marker === undefined || marker >> 4 !== 8) return undefined;
			const sourceWidth = (marker & 15) + 1;
			const value = readBinaryPlistUidValue(bytes, offset, sourceWidth);
			if ([
				1,
				2,
				4,
				8
			].includes(sourceWidth)) return undefined;
			const targetWidth = normalizedUidWidth(value);
			return targetWidth === sourceWidth ? undefined : targetWidth;
		};
		binaryPlistUidRecord = (bytes, offset, targetWidth) => {
			const sourceWidth = (bytes[offset] & 15) + 1;
			const value = readBinaryPlistUidValue(bytes, offset, sourceWidth);
			const width = targetWidth ?? normalizedUidWidth(value);
			const record = Buffer.alloc(width + 1);
			record[0] = 128 | width - 1;
			writeBinaryPlistUnsigned(record, 1, width, value);
			return record;
		};
		binaryPlistContainerRecord = (bytes, container, targetWidth) => {
			const record = Buffer.alloc(container.headerLength + container.references.length * targetWidth);
			bytes.copy(record, 0, container.offset, container.offset + container.headerLength);
			for (let index = 0; index < container.references.length; index += 1) writeBinaryPlistUnsigned(record, container.headerLength + index * targetWidth, targetWidth, BigInt(container.references[index] ?? 0));
			return record;
		};
		APPLE_EPOCH_MILLISECONDS = 9783072e5;
		binaryDateRequiresExactSeconds = (secondsSince2001) => {
			if (!Number.isFinite(secondsSince2001)) return false;
			const date = new Date(secondsSince2001 * 1e3 + APPLE_EPOCH_MILLISECONDS);
			return Number.isFinite(date.getTime()) && (date.getTime() - APPLE_EPOCH_MILLISECONDS) / 1e3 !== secondsSince2001;
		};
		binaryPlistObjectEnd = (bytes, offset, objectEnd, referenceWidth) => {
			const marker = bytes[offset];
			if (marker === undefined) return undefined;
			const type = marker >> 4;
			let length = marker & 15;
			let cursor = offset + 1;
			if (length === 15 && type !== 0 && type !== 8) {
				const extendedMarker = bytes[cursor];
				if (extendedMarker === undefined || extendedMarker >> 4 !== 1) return undefined;
				const width = 1 << (extendedMarker & 15);
				if (width > 8 || cursor + 1 + width > objectEnd) return undefined;
				cursor += 1;
				const extendedLength = readBinaryPlistUnsigned64(bytes, cursor, width);
				if (extendedLength > BigInt(Number.MAX_SAFE_INTEGER)) return undefined;
				length = Number(extendedLength);
				cursor += width;
			}
			let payloadLength;
			if (type === 0) payloadLength = 0;
			else if (type === 1 || type === 2) {
				if ((marker & 15) > 4) return undefined;
				payloadLength = 1 << (marker & 15);
			} else if (type === 3) {
				if (marker !== 51) return undefined;
				payloadLength = 8;
			} else if (type === 4 || type === 5 || type === 7) {
				payloadLength = length;
			} else if (type === 6) {
				payloadLength = length * 2;
			} else if (type === 8) {
				payloadLength = (marker & 15) + 1;
			} else if (type === 10 || type === 11 || type === 12) {
				payloadLength = length * referenceWidth;
			} else if (type === 13) {
				payloadLength = length * 2 * referenceWidth;
			} else return undefined;
			const end = cursor + payloadLength;
			return Number.isSafeInteger(end) && end <= objectEnd ? end : undefined;
		};
		scanBinaryPlistScalars = (bytes, scalarPlan) => {
			const output = createPlistNumberCollector();
			const wideIntegers = [];
			const exactIntegers = [];
			const dates = [];
			const result = (incomplete) => ({
				literals: output.result(incomplete),
				wideIntegers,
				exactIntegers,
				dates
			});
			if (bytes.length < 40 || !hasBinaryPlistSignature(bytes)) return result(true);
			const sourceLayoutResult = readBinaryPlistLayout(bytes);
			if (!sourceLayoutResult.ok) return result(true);
			const sourceLayout = sourceLayoutResult.value;
			const { trailerOffset: trailer, offsetWidth, referenceWidth, objectCount: countRaw, offsetTable: tableRaw } = sourceLayout;
			if (offsetWidth < 1) return result(true);
			const safeMaximum = BigInt(Number.MAX_SAFE_INTEGER);
			if (countRaw === 0n || countRaw > safeMaximum || tableRaw > safeMaximum) return result(true);
			if (tableRaw < 8n || tableRaw >= BigInt(bytes.length)) return result(true);
			const offsetTable = Number(tableRaw);
			const datesEnd = Math.min(offsetTable, trailer);
			const capacity = Math.floor((bytes.length - offsetTable) / offsetWidth);
			if (countRaw > BigInt(capacity)) return result(true);
			const count = Number(countRaw);
			const tableEnd = offsetTable + count * offsetWidth;
			if (referenceWidth < 1) return result(true);
			const reader = new BinaryReader(bytes.subarray(0, offsetTable), false, "binary-plist");
			const objectOffsets = new Set();
			let incomplete = false;
			for (let index = 0; index < count; index += 1) {
				const rawOffset = sourceLayout.objectOffset(index);
				const offset = rawOffset > safeMaximum ? undefined : Number(rawOffset);
				if (offset === undefined || offset < 8 || offset >= offsetTable && offset < tableEnd || offset >= trailer) {
					incomplete = true;
					continue;
				}
				objectOffsets.add(offset);
			}
			for (const offset of objectOffsets) {
				const marker = bytes[offset] ?? 0;
				if (marker === 51 && offset + 9 <= datesEnd && (scalarPlan === undefined || containsSortedOffset(scalarPlan.reachableDateOffsets, offset))) {
					const payloadOffset = offset + 1;
					dates.push({
						offset,
						payloadOffset,
						secondsSince2001: reader.f64(payloadOffset)
					});
				}
				if (binaryPlistObjectEnd(bytes, offset, trailer, referenceWidth) === undefined) {
					incomplete = true;
					continue;
				}
				const type = marker >> 4;
				if (type === 3 && marker === 51) {
					if (offset + 9 > offsetTable) incomplete = true;
					continue;
				}
				if (type !== 1 && type !== 2) continue;
				const width = 2 ** (marker & 15);
				if (offset + 1 + width > offsetTable) {
					incomplete = true;
					continue;
				}
				const isReachable = scalarPlan === undefined || containsSortedOffset(scalarPlan.reachableNumericOffsets, offset);
				if (type === 1 && width === 8) {
					const value = reader.i64(offset + 1);
					if (isReachable) {
						output.integer(value);
						if (!isSafePlistInteger(value)) exactIntegers.push({
							offset,
							value
						});
					}
				} else if (type === 1 && width === 16) {
					const value = BigInt.asIntN(128, reader.word(offset + 1, 64) << 64n | reader.word(offset + 9, 64));
					if (isReachable) {
						output.integer(value);
						if (!isSafePlistInteger(value)) exactIntegers.push({
							offset,
							value
						});
						if (scalarPlan === undefined || containsSortedOffset(scalarPlan.reachableWideIntegerOffsets, offset)) wideIntegers.push({
							offset,
							value
						});
					}
				} else if (type === 1 && width > 4) {
					incomplete = true;
				} else if (type === 2 && width === 4) {
					const value = reader.f32(offset + 1);
					if (isReachable) output.real(value);
				} else if (type === 2 && width === 8) {
					const value = reader.f64(offset + 1);
					if (isReachable) output.real(value);
				} else if (type === 2) {
					incomplete = true;
				}
			}
			return result(incomplete);
		};
		decodeBinaryPlistScalars = (bytes, metadata, scalarPlan) => {
			const reachableDateOffsets = new Set(scalarPlan.reachableDateOffsets);
			const overlappingDateOffsets = new Set(scalarPlan.overlappingDateOffsets);
			const reachableWideIntegerOffsets = new Set(scalarPlan.reachableWideIntegerOffsets);
			const overlappingWideIntegerOffsets = new Set(scalarPlan.overlappingWideIntegerOffsets);
			const unrepresentableDates = metadata.dates.filter(({ offset, secondsSince2001 }) => reachableDateOffsets.has(offset) && binaryDateRequiresExactSeconds(secondsSince2001));
			const reachableWideIntegers = metadata.wideIntegers.filter(({ offset }) => reachableWideIntegerOffsets.has(offset));
			const replacements = new Map();
			for (const { offset, width } of scalarPlan.uidOffsetsToNormalize) replacements.set(offset, binaryPlistUidRecord(bytes, offset, width));
			for (const { offset } of unrepresentableDates) if (overlappingDateOffsets.has(offset)) {
				const replacement = Buffer.from(bytes.subarray(offset, offset + 9));
				replacement.writeDoubleBE(Number.NaN, 1);
				replacements.set(offset, replacement);
			}
			for (const { offset, value } of reachableWideIntegers) if (overlappingWideIntegerOffsets.has(offset)) {
				const replacement = Buffer.alloc(9);
				replacement[0] = 35;
				replacement.writeDoubleBE(Number(value), 1);
				replacements.set(offset, replacement);
			}
			const sourceLayoutResult = readBinaryPlistLayout(bytes);
			if (!sourceLayoutResult.ok) throw invariantViolation("binary plist trailer was not validated by its preflight");
			const sourceLayout = sourceLayoutResult.value;
			const sourceReferenceSize = sourceLayout.referenceWidth;
			const normalizedReferenceSize = scalarPlan.normalizedReferenceSize ?? sourceReferenceSize;
			for (const container of scalarPlan.containersToNormalize ?? []) replacements.set(container.offset, binaryPlistContainerRecord(bytes, container, normalizedReferenceSize));
			const needsTableNormalization = (scalarPlan.normalizedOffsetSize ?? sourceLayout.offsetWidth) !== sourceLayout.offsetWidth || normalizedReferenceSize !== sourceReferenceSize;
			if (reachableWideIntegers.length === 0 && unrepresentableDates.length === 0 && replacements.size === 0 && !needsTableNormalization) return bytes;
			const compatible = replacements.size === 0 && !needsTableNormalization ? Buffer.from(bytes) : cloneBinaryPlistObjects(bytes, sourceLayout, replacements, scalarPlan.normalizedOffsetSize ?? sourceLayout.offsetWidth, normalizedReferenceSize);
			for (const { offset, value } of reachableWideIntegers) {
				if (overlappingWideIntegerOffsets.has(offset)) continue;
				compatible[offset] = 35;
				compatible.writeDoubleBE(Number(value), offset + 1);
			}
			for (const { offset, payloadOffset } of unrepresentableDates) {
				if (!overlappingDateOffsets.has(offset)) compatible.writeDoubleBE(Number.NaN, payloadOffset);
			}
			return compatible;
		};
		cloneBinaryPlistObjects = (bytes, sourceLayout, replacements, newOffsetSize, normalizedReferenceSize) => {
			const trailerOffset = sourceLayout.trailerOffset;
			const objectCount = Number(sourceLayout.objectCount);
			const offsets = [...sourceLayout.objectOffsets()];
			const cloneEntries = [...replacements.entries()];
			const cloneStart = bytes.length;
			const cloneBytes = cloneEntries.reduce((sum, [, record]) => sum + record.length, 0);
			const newTableOffset = cloneStart + cloneBytes;
			const newLength = bytes.length + cloneBytes + objectCount * newOffsetSize + 32;
			if (!Number.isSafeInteger(newLength)) throw unsupportedInput("plist", "binary plist cloned scalar representation is too large");
			const compatible = Buffer.alloc(newLength);
			bytes.copy(compatible, 0);
			const cloneOffsetBySource = new Map();
			let cloneCursor = cloneStart;
			cloneEntries.forEach(([sourceOffset, replacement]) => {
				const cloneOffset = cloneCursor;
				cloneOffsetBySource.set(sourceOffset, BigInt(cloneOffset));
				replacement.copy(compatible, cloneOffset);
				cloneCursor += replacement.length;
			});
			const tableStart = newTableOffset;
			const tableEnd = tableStart + objectCount * newOffsetSize;
			offsets.forEach((sourceOffset, index) => {
				const sourceNumber = sourceOffset <= BigInt(Number.MAX_SAFE_INTEGER) ? Number(sourceOffset) : undefined;
				const value = sourceNumber === undefined ? sourceOffset : cloneOffsetBySource.get(sourceNumber) ?? sourceOffset;
				writeBinaryPlistUnsigned(compatible, tableStart + index * newOffsetSize, newOffsetSize, value);
			});
			const trailer = Buffer.from(bytes.subarray(trailerOffset));
			trailer[6] = newOffsetSize;
			trailer[7] = normalizedReferenceSize;
			trailer.writeBigUInt64BE(BigInt(newTableOffset), 24);
			trailer.copy(compatible, tableEnd);
			return compatible;
		};
	})))();
}

// dist/domain/apple/propertyListDecodeBudget.js
/**
* Consume each XML span once; malformed tokens cannot restart suffix scans.
* Each token reports the DOM node it creates (none for an end tag), whether
* character data, which becomes a text node, precedes it, and the references
* the parser expands in that text and in the tag's attribute values. Opaque
* comment, CDATA, PI and declaration content holds no references.
*/
function* xmlPreflightTokens(xml) {
	const textReferences = (from, to) => {
		let count = 0;
		for (let index = from; index < to; index += 1) if (xml.charCodeAt(index) === 38) count += 1;
		return count;
	};
	let cursor = 0;
	while (cursor < xml.length) {
		const start = xml.indexOf("<", cursor);
		if (start < 0) {
			yield {
				kind: "none",
				text: true,
				attributes: 0,
				references: textReferences(cursor, xml.length),
				internalSubset: false
			};
			return;
		}
		const text = start > cursor;
		const references = textReferences(cursor, start);
		const opaqueEnd = xml.startsWith("<!--", start) ? "-->" : xml.startsWith("<![CDATA[", start) ? "]]>" : xml.startsWith("<?", start) ? "?>" : undefined;
		if (opaqueEnd !== undefined) {
			const end = xml.indexOf(opaqueEnd, start + 2);
			if (end < 0) return;
			cursor = end + opaqueEnd.length;
			yield {
				kind: "node",
				text,
				attributes: 0,
				references,
				internalSubset: false
			};
			continue;
		}
		const doctype = /^<!DOCTYPE\b/iu.test(xml.slice(start, start + 10));
		const declaration = xml[start + 1] === "!";
		const endTag = xml[start + 1] === "/";
		const element = !declaration && !endTag;
		let quote;
		let internalSubset = false;
		let attributes = 0;
		let attributeReferences = 0;
		let end = start + 1;
		for (; end < xml.length; end += 1) {
			const character = xml[end];
			if (quote !== undefined) {
				if (character === quote) quote = undefined;
				else if (element && character === "&") attributeReferences += 1;
			} else if (character === "\"" || character === "'") quote = character;
			else if (character === ">") break;
			else if (character === "=") attributes += 1;
			else if (doctype && character === "[") {
				const emptySubsetEnd = emptyInternalSubsetEnd(xml, end);
				if (emptySubsetEnd === undefined) internalSubset = true;
				else end = emptySubsetEnd;
			}
		}
		if (end === xml.length) return;
		cursor = end + 1;
		yield {
			kind: element ? "element" : declaration ? "node" : "none",
			text,
			attributes,
			references: references + attributeReferences,
			internalSubset
		};
	}
}
var DEFAULT_PLIST_DECODE_BUDGET, preflightPropertyListDecode, preflightXmlPropertyListDecode, XML_ELEMENT_BYTES, XML_NUMBER_PROJECTION_ELEMENT_BYTES, XML_NODE_BYTES, XML_REFERENCE_BYTES, estimateXmlPlistExpansion, emptyInternalSubsetEnd, MAX_BINARY_PLIST_NESTING_DEPTH, PLIST_DECODE_BYTES_LIMIT, decodeBudgetExceeded, isPlistDecodeBudgetFailure, findOverlappingScalarOffsets, TABLE_WIDTHS, binaryPlistTableWidth, estimateBinaryPlistExpansion;
function init_propertyListDecodeBudget() {
	return (init_propertyListDecodeBudget = __esmMin((() => {
		init_binaryContainer();
		init_binaryPlistLayout();
		init_propertyListXmlText();
		init_appleArchiveFormat();
		init_plistValue();
		init_parseFailure();
		init_plistScalars();
		DEFAULT_PLIST_DECODE_BUDGET = "the property list decode budget";
		preflightPropertyListDecode = (bytes, maxBytes, xmlText, options = {}) => {
			const { numberProjection = false, uidProjection = false, budget = DEFAULT_PLIST_DECODE_BUDGET } = options;
			if (hasBinaryPlistSignature(bytes)) return estimateBinaryPlistExpansion(bytes, maxBytes, {
				numberProjection,
				uidProjection,
				budget
			});
			return {
				estimatedBytes: preflightXmlPropertyListDecode(xmlText ?? decodeXmlPlistText(bytes), maxBytes, {
					numberProjection,
					budget
				}),
				datePrecisionOverlapCount: 0,
				reachableDateOffsets: [],
				overlappingDateOffsets: [],
				reachableWideIntegerOffsets: [],
				overlappingWideIntegerOffsets: [],
				reachableNumericOffsets: [],
				uidOffsetsToNormalize: [],
				containersToNormalize: [],
				normalizedOffsetSize: 1,
				normalizedReferenceSize: 1
			};
		};
		preflightXmlPropertyListDecode = (xml, maxBytes, { numberProjection = false, budget = DEFAULT_PLIST_DECODE_BUDGET } = {}) => {
			const estimatedBytes = estimateXmlPlistExpansion(xml, maxBytes, numberProjection, budget);
			if (estimatedBytes > maxBytes) throw decodeBudgetExceeded(`plist representation exceeds ${budget}`, maxBytes);
			return estimatedBytes;
		};
		XML_ELEMENT_BYTES = 1280;
		XML_NUMBER_PROJECTION_ELEMENT_BYTES = 256;
		XML_NODE_BYTES = 384;
		XML_REFERENCE_BYTES = 64;
		estimateXmlPlistExpansion = (xml, maxBytes, numberProjection, budget) => {
			let estimate = xml.length * 4;
			const elementBytes = XML_ELEMENT_BYTES + (numberProjection ? XML_NUMBER_PROJECTION_ELEMENT_BYTES : 0);
			for (const token of xmlPreflightTokens(xml)) {
				if (token.internalSubset) throw decodeBudgetExceeded(`XML plist internal entity expansion exceeds ${budget}`, maxBytes);
				if (token.text) estimate += XML_NODE_BYTES;
				estimate += token.references * XML_REFERENCE_BYTES;
				if (token.kind === "element") estimate += elementBytes + token.attributes * XML_NODE_BYTES;
				else if (token.kind === "node") estimate += XML_NODE_BYTES;
				if (estimate > maxBytes) return maxBytes + 1;
			}
			return estimate;
		};
		emptyInternalSubsetEnd = (xml, open) => {
			let close = open + 1;
			while (close < xml.length && " 	\r\n".includes(xml[close] ?? "x")) close += 1;
			return xml[close] === "]" ? close : undefined;
		};
		MAX_BINARY_PLIST_NESTING_DEPTH = 128;
		PLIST_DECODE_BYTES_LIMIT = "plist-decode-bytes";
		decodeBudgetExceeded = (detail, maximum) => decodeLimit("plist", detail, {
			name: PLIST_DECODE_BYTES_LIMIT,
			maximum
		});
		isPlistDecodeBudgetFailure = (cause) => cause instanceof ParseFailureError && cause.failure.kind === "limit" && cause.failure.limit.name === "plist-decode-bytes";
		findOverlappingScalarOffsets = (spans, scalarOffsets) => {
			let maxPriorEnd = -1;
			const overlappingOffsets = new Set();
			const activeScalars = new Map();
			for (const span of spans) {
				for (const [offset, end] of activeScalars) if (end <= span.offset) activeScalars.delete(offset);
				if (scalarOffsets.has(span.offset)) {
					if (maxPriorEnd > span.offset) {
						overlappingOffsets.add(span.offset);
						for (const activeOffset of activeScalars.keys()) overlappingOffsets.add(activeOffset);
						activeScalars.clear();
					} else activeScalars.set(span.offset, span.end);
				} else {
					for (const activeOffset of activeScalars.keys()) overlappingOffsets.add(activeOffset);
					activeScalars.clear();
				}
				maxPriorEnd = Math.max(maxPriorEnd, span.end);
			}
			return overlappingOffsets;
		};
		TABLE_WIDTHS = [
			1,
			2,
			4,
			8
		];
		binaryPlistTableWidth = (currentWidth, maximumValue) => {
			if (TABLE_WIDTHS.includes(currentWidth) && (currentWidth === 8 || maximumValue < 2 ** (currentWidth * 8))) return currentWidth;
			return TABLE_WIDTHS.find((width) => width === 8 ? maximumValue <= Number.MAX_SAFE_INTEGER : maximumValue < 2 ** (width * 8));
		};
		estimateBinaryPlistExpansion = (bytes, maxBytes, { budget = DEFAULT_PLIST_DECODE_BUDGET, bounds = "strict", numberProjection = false, uidProjection = false, maximumDepth = 128 } = {}) => {
			if (bytes.length < 40) throw truncatedInput("plist", "binary plist trailer is truncated");
			const sourceLayoutResult = readBinaryPlistLayout(bytes);
			if (!sourceLayoutResult.ok) throw truncatedInput("plist", "binary plist trailer is truncated");
			const sourceLayout = sourceLayoutResult.value;
			const { trailerOffset: trailer, offsetWidth: offsetSize, referenceWidth: referenceSize } = sourceLayout;
			if (offsetSize < 1 || referenceSize < 1) throw malformedInput("plist", "binary plist trailer integer sizes are invalid");
			const safeDeclaration = (value) => value <= BigInt(Number.MAX_SAFE_INTEGER) ? Number(value) : -1;
			const readInteger = (offset, size) => {
				if (offset < 0 || size < 1 || offset + size > bytes.length) return -1;
				return safeDeclaration(readBinaryPlistUnsigned64(bytes, offset, size));
			};
			const objectCount = safeDeclaration(sourceLayout.objectCount);
			const topObject = safeDeclaration(sourceLayout.topObject);
			const offsetTable = safeDeclaration(sourceLayout.offsetTable);
			const tableEnd = bounds === "strict" ? trailer : bytes.length;
			const objectsEnd = bounds === "strict" ? offsetTable : bytes.length;
			if (objectCount < 1 || topObject < 0 || topObject >= objectCount || offsetTable < 8 || !Number.isSafeInteger(objectCount * offsetSize) || !Number.isSafeInteger(offsetTable + objectCount * offsetSize) || offsetTable + objectCount * offsetSize > tableEnd) throw malformedInput("plist", "binary plist trailer or object table is invalid");
			if (offsetSize < 8 && offsetTable >= 2 ** (offsetSize * 8) || referenceSize < 8 && objectCount >= 2 ** (referenceSize * 8)) throw malformedInput("plist", "binary plist table width cannot address its contents");
			const normalizedReferenceSize = binaryPlistTableWidth(referenceSize, objectCount);
			if (normalizedReferenceSize === undefined) throw malformedInput("plist", "binary plist object reference count is invalid");
			const objectBytes = numberProjection || uidProjection ? 512 : 256;
			const expandedNodeBytes = numberProjection || uidProjection ? 224 : 96;
			const exceeded = (stage) => decodeBudgetExceeded(`binary plist ${stage} exceeds ${budget}`, maxBytes);
			let estimate = bytes.length * (numberProjection ? 4 : 3) + objectCount * objectBytes;
			if (estimate > maxBytes) throw exceeded("object table");
			const active = new Set();
			const pending = [{
				object: topObject,
				depth: 0,
				exit: false,
				dictionaryKey: false
			}];
			const scalarObjects = new Map();
			const sourceContainers = new Map();
			const reader = new BinaryReader(bytes.subarray(0, objectsEnd), false, "binary-plist");
			const readExtendedLength = (markerOffset) => {
				const marker = bytes[markerOffset] ?? 0;
				if (marker >> 4 !== 1 || (marker & 15) > 3) throw malformedInput("plist", "binary plist extended object size is invalid");
				const width = 1 << (marker & 15);
				const size = readInteger(markerOffset + 1, width);
				const cursor = markerOffset + 1 + width;
				if (cursor > objectsEnd) throw truncatedInput("plist", "binary plist extended object size is truncated");
				if (size < 0) throw malformedInput("plist", "binary plist extended object size is invalid");
				return {
					size,
					cursor
				};
			};
			const dictionaryKeys = new Map();
			const readDictionaryKey = (object) => {
				const prior = dictionaryKeys.get(object);
				if (prior !== undefined) return prior;
				const offset = safeDeclaration(sourceLayout.objectOffset(object));
				if (offset < 8 || offset >= objectsEnd) throw malformedInput("plist", "binary plist object offset is invalid");
				const marker = bytes[offset] ?? 0;
				const type = marker >> 4;
				if (type !== 5 && type !== 6) throw malformedInput("plist", "binary plist dictionary key is not a string");
				let size = marker & 15;
				let cursor = offset + 1;
				if (size === 15) ({size, cursor} = readExtendedLength(cursor));
				if (cursor + size * (type === 6 ? 2 : 1) > objectsEnd) throw truncatedInput("plist", "binary plist scalar object is truncated");
				let key = "";
				for (let index = 0; index < size; index += 1) key += String.fromCharCode(type === 5 ? bytes[cursor + index] : reader.u16(cursor + index * 2));
				dictionaryKeys.set(object, key);
				return key;
			};
			let pendingObjectCount = 1;
			const reachableObjectOffsets = new Set();
			const reachableDateOffsets = new Set();
			const reachableWideIntegerOffsets = new Set();
			const reachableNumericOffsets = new Set();
			const uidWidthsToNormalize = new Map();
			const containersToNormalize = new Map();
			const reachableDateOccurrences = [];
			while (pending.length > 0) {
				const entry = pending.pop();
				if (entry === undefined) break;
				if (entry.exit) {
					active.delete(entry.object);
					continue;
				}
				pendingObjectCount -= 1;
				if (entry.depth > maximumDepth) throw new PlistNestingLimitError(maximumDepth);
				if (active.has(entry.object)) throw malformedInput("plist", "binary plist object references form a cycle, which a property list cannot represent");
				estimate += expandedNodeBytes;
				if (estimate > maxBytes) throw exceeded("reference expansion");
				const offset = safeDeclaration(sourceLayout.objectOffset(entry.object));
				if (offset < 8 || offset >= objectsEnd) throw malformedInput("plist", "binary plist object offset is invalid");
				if (numberProjection) reachableObjectOffsets.add(offset);
				const marker = bytes[offset] ?? 0;
				const type = marker >> 4;
				if (type !== 10 && type !== 13) scalarObjects.set(entry.object, {
					object: entry.object,
					uid: type === 8
				});
				if (entry.dictionaryKey && type !== 5 && type !== 6) throw malformedInput("plist", "binary plist dictionary key is not a string");
				if (type === 3) {
					if (marker !== 51) throw malformedInput("plist", `binary plist date marker 0x${marker.toString(16)} is invalid`);
					if (offset + 9 > offsetTable) throw truncatedInput("plist", "binary plist date object is truncated");
					if (numberProjection) {
						reachableDateOffsets.add(offset);
						reachableDateOccurrences.push(offset);
					}
					continue;
				}
				if (type === 8) {
					const uidWidth = (marker & 15) + 1;
					if (offset + 1 + uidWidth > objectsEnd) throw truncatedInput("plist", "binary plist UID object is truncated");
					const normalizedWidth = binaryPlistUidNormalizationWidth(bytes, offset);
					if (normalizedWidth !== undefined) uidWidthsToNormalize.set(offset, normalizedWidth);
					continue;
				}
				if (type === 1 || type === 2) {
					const info = marker & 15;
					if (type === 1 && info > 4) throw malformedInput("plist", "binary plist integer width is invalid");
					if (type === 2 && info !== 2 && info !== 3) throw malformedInput("plist", "binary plist real width is invalid");
					const width = 1 << info;
					if (offset + 1 + width > offsetTable) throw truncatedInput("plist", "binary plist numeric scalar is truncated");
					if (numberProjection) {
						reachableNumericOffsets.add(offset);
						if (type === 1 && width === 16) reachableWideIntegerOffsets.add(offset);
					}
					continue;
				}
				let size = marker & 15;
				let cursor = offset + 1;
				if (size === 15 && type !== 0 && type !== 8) ({size, cursor} = readExtendedLength(cursor));
				if (type === 4 || type === 5 || type === 6) {
					const byteLength = type === 6 ? size * 2 : size;
					if (cursor + byteLength > objectsEnd) throw truncatedInput("plist", "binary plist scalar object is truncated");
					estimate += type === 4 ? size + 4 * Math.ceil(size / 3) : byteLength * 2;
					if (estimate > maxBytes) throw exceeded("scalar expansion");
					continue;
				}
				if (type !== 10 && type !== 13) continue;
				const childCount = type === 13 ? size * 2 : size;
				const refsEnd = cursor + childCount * referenceSize;
				if (!Number.isSafeInteger(refsEnd) || refsEnd > objectsEnd) throw truncatedInput("plist", "binary plist reference table is truncated");
				const availableNodes = Math.floor((maxBytes - estimate) / expandedNodeBytes);
				if (childCount > availableNodes - pendingObjectCount) throw exceeded("reference expansion");
				const references = Array.from({ length: childCount }, (_, index) => {
					const reference = readInteger(cursor + index * referenceSize, referenceSize);
					if (reference < 0 || reference >= objectCount) throw malformedInput("plist", "binary plist reference is invalid");
					return reference;
				});
				if (!sourceContainers.has(entry.object)) sourceContainers.set(entry.object, {
					object: entry.object,
					kind: type === 13 ? "dictionary" : "array",
					references: type === 13 ? references.slice(size) : references,
					...type === 13 ? { keys: references.slice(0, size).map(readDictionaryKey) } : {}
				});
				active.add(entry.object);
				pending.push({
					object: entry.object,
					depth: entry.depth,
					exit: true,
					dictionaryKey: false
				});
				for (let index = childCount - 1; index >= 0; index -= 1) {
					const reference = references[index];
					pending.push({
						object: reference,
						depth: entry.depth + 1,
						exit: false,
						dictionaryKey: type === 13 && index < size
					});
				}
				if (referenceSize !== normalizedReferenceSize && !containersToNormalize.has(offset)) containersToNormalize.set(offset, {
					offset,
					headerLength: cursor - offset,
					references
				});
				pendingObjectCount += childCount;
			}
			const uidOffsetsToNormalize = [...uidWidthsToNormalize].map(([offset, width]) => ({
				offset,
				width
			})).sort((left, right) => left.offset - right.offset);
			const normalizedContainers = [...containersToNormalize.values()].sort((left, right) => left.offset - right.offset);
			const containerCloneLengths = normalizedContainers.map(({ headerLength, references }) => {
				const cloneLength = headerLength + references.length * normalizedReferenceSize;
				if (!Number.isSafeInteger(cloneLength)) throw unsupportedInput("plist", "binary plist reference table is too large");
				return cloneLength;
			});
			const chargeCloneExpansion = (scalarOffsets) => {
				const cloneLengths = [
					...uidOffsetsToNormalize.map(({ width }) => width + 1),
					...containerCloneLengths,
					...Array.from(scalarOffsets ?? [], () => 9)
				];
				const cloneBytes = cloneLengths.reduce((sum, length) => sum + length, 0);
				const normalizedOffsetSize = cloneLengths.length === 0 && TABLE_WIDTHS.includes(offsetSize) ? offsetSize : binaryPlistTableWidth(offsetSize, bytes.length + cloneBytes);
				if (normalizedOffsetSize === undefined) throw unsupportedInput("plist", "binary plist object offset exceeds supported width");
				if (cloneLengths.length > 0 || normalizedOffsetSize !== offsetSize || normalizedReferenceSize !== referenceSize) {
					estimate += 2 * (cloneBytes + objectCount * normalizedOffsetSize + 32);
					if (estimate > maxBytes) {
						const stage = scalarOffsets === undefined ? "UID-copy" : "scalar-copy";
						throw exceeded(`${stage} expansion`);
					}
				}
				return normalizedOffsetSize;
			};
			const createBinaryValuePlan = () => ({
				topObject,
				scalars: [...scalarObjects.values()],
				containers: [...sourceContainers.values()],
				uidIdentity: uidProjection
			});
			if (!numberProjection) {
				const normalizedOffsetSize = chargeCloneExpansion();
				return {
					estimatedBytes: estimate,
					binaryValuePlan: createBinaryValuePlan(),
					datePrecisionOverlapCount: 0,
					reachableDateOffsets: [],
					overlappingDateOffsets: [],
					reachableWideIntegerOffsets: [],
					overlappingWideIntegerOffsets: [],
					reachableNumericOffsets: [],
					uidOffsetsToNormalize,
					containersToNormalize: normalizedContainers,
					normalizedOffsetSize,
					normalizedReferenceSize
				};
			}
			const reachableSpans = [...reachableObjectOffsets].map((offset) => ({
				offset,
				end: binaryPlistObjectEnd(bytes, offset, objectsEnd, referenceSize)
			})).filter((span) => span.end !== undefined).sort((left, right) => left.offset - right.offset);
			const overlappingDateOffsets = findOverlappingScalarOffsets(reachableSpans, reachableDateOffsets);
			const overlappingWideIntegerOffsets = findOverlappingScalarOffsets(reachableSpans, reachableWideIntegerOffsets);
			const precisionUnknownDateOffsets = [...overlappingDateOffsets].filter((offset) => {
				const seconds = reader.f64(offset + 1);
				return binaryDateRequiresExactSeconds(seconds);
			}).sort((left, right) => left - right);
			const cloneOffsets = new Set([...precisionUnknownDateOffsets, ...overlappingWideIntegerOffsets]);
			const normalizedOffsetSize = chargeCloneExpansion(cloneOffsets);
			const precisionUnknownOffsets = new Set(precisionUnknownDateOffsets);
			const datePrecisionOverlapCount = reachableDateOccurrences.filter((offset) => precisionUnknownOffsets.has(offset)).length;
			return {
				estimatedBytes: estimate,
				binaryValuePlan: createBinaryValuePlan(),
				datePrecisionOverlapCount,
				reachableDateOffsets: [...reachableDateOffsets].sort((left, right) => left - right),
				overlappingDateOffsets: precisionUnknownDateOffsets,
				reachableWideIntegerOffsets: [...reachableWideIntegerOffsets].sort((left, right) => left - right),
				overlappingWideIntegerOffsets: [...overlappingWideIntegerOffsets].sort((left, right) => left - right),
				reachableNumericOffsets: [...reachableNumericOffsets].sort((left, right) => left - right),
				uidOffsetsToNormalize,
				containersToNormalize: normalizedContainers,
				normalizedOffsetSize,
				normalizedReferenceSize
			};
		};
	})))();
}

// dist/domain/apple/plistDuplicateKeys.js
var NAMED_DUPLICATE_KEYS, SHOWN_KEY_LENGTH, createPlistDuplicateKeyCollector, shownKey, plistDuplicateKeyLimitations;
function init_plistDuplicateKeys() {
	return (init_plistDuplicateKeys = __esmMin((() => {
		init_excerpt();
		NAMED_DUPLICATE_KEYS = 8;
		SHOWN_KEY_LENGTH = 64;
		createPlistDuplicateKeyCollector = () => {
			let dictionaries = 0;
			let replaced = 0;
			const names = new Set();
			let namesOmitted = false;
			return {
				dictionary(keys) {
					const seen = new Set();
					let repeated = false;
					for (const key of keys) {
						if (!seen.has(key)) {
							seen.add(key);
							continue;
						}
						repeated = true;
						replaced += 1;
						if (names.size < NAMED_DUPLICATE_KEYS) names.add(key);
						else if (!names.has(key)) namesOmitted = true;
					}
					if (repeated) dictionaries += 1;
				},
				result() {
					return {
						dictionaries,
						replaced,
						names: [...names],
						namesOmitted
					};
				}
			};
		};
		shownKey = (name) => quotedExcerpt(name, SHOWN_KEY_LENGTH);
		plistDuplicateKeyLimitations = (duplicates) => duplicates.replaced === 0 ? [] : [`${String(duplicates.dictionaries)} dictionary(ies) declare a key more than once (${duplicates.names.map(shownKey).join(", ")}${duplicates.namesOmitted ? ", ..." : ""}). REA kept the last value for each key; ${String(duplicates.replaced)} earlier value(s) are not reported, and other plist readers may keep a different one.`];
	})))();
}

// dist/domain/apple/binaryPlistMaterializer.js
var scalarArrayInput, scalarOccurrence, binaryPlistDuplicateKeys, decodeBinaryPropertyList, decodeBinaryPlistValue, storedPlistPayload, wideTextDecoder, DATA_TEXT_DECODERS, decodeWideString, storedDataText, storedPlistText, decodeBinaryPlistText;
function init_binaryPlistMaterializer() {
	return (init_binaryPlistMaterializer = __esmMin((() => {
		init_internalInvariant();
		init_binaryPlistLayout();
		init_plistUid();
		init_plistDuplicateKeys();
		init_strictUtf8();
		init_textByteOrderMark();
		init_plistScalars();
		init_propertyListDecodeBudget();
		scalarArrayInput = (bytes, objects) => {
			const compatibleLayoutResult = readBinaryPlistLayout(bytes);
			if (!compatibleLayoutResult.ok) throw invariantViolation("binary plist decoder copy lost its trailer");
			const compatibleLayout = compatibleLayoutResult.value;
			const referenceWidth = compatibleLayout.referenceWidth;
			const objectCount = objects.length;
			const rootOffset = bytes.length;
			const rootLength = 10 + objects.length * referenceWidth;
			const tableOffset = rootOffset + rootLength;
			const output = Buffer.alloc(tableOffset + (objectCount + 1) * 8 + 32);
			bytes.copy(output);
			output[rootOffset] = 175;
			output[rootOffset + 1] = 19;
			output.writeBigUInt64BE(BigInt(objects.length), rootOffset + 2);
			for (const [index, object] of objects.entries()) {
				output.writeBigUInt64BE(compatibleLayout.objectOffset(object), tableOffset + index * 8);
				const offset = rootOffset + 10 + index * referenceWidth;
				writeBinaryPlistUnsigned(output, offset, referenceWidth, BigInt(index));
			}
			output.writeBigUInt64BE(BigInt(rootOffset), tableOffset + objectCount * 8);
			const nextTrailer = output.length - 32;
			output[nextTrailer + 6] = 8;
			output[nextTrailer + 7] = referenceWidth;
			output.writeBigUInt64BE(BigInt(objectCount + 1), nextTrailer + 8);
			output.writeBigUInt64BE(BigInt(objectCount), nextTrailer + 16);
			output.writeBigUInt64BE(BigInt(tableOffset), nextTrailer + 24);
			return output;
		};
		scalarOccurrence = (value, uid, identity) => {
			if (value instanceof Date) return new Date(value.getTime());
			if (value instanceof Uint8Array) return new Uint8Array(value.buffer, value.byteOffset, value.byteLength);
			if (uid && value !== null && typeof value === "object") {
				const copy = { ...value };
				if (identity) markPlistDictionary(copy, value.UID);
				return copy;
			}
			return value;
		};
		binaryPlistDuplicateKeys = (plan) => {
			const duplicates = createPlistDuplicateKeyCollector();
			for (const container of plan.binaryValuePlan?.containers ?? []) if (container.kind === "dictionary" && container.keys !== undefined) duplicates.dictionary(container.keys);
			return duplicates.result();
		};
		decodeBinaryPropertyList = (bytes, plan, metadata = scanBinaryPlistScalars(bytes, plan), options = {}) => ({
			value: decodeBinaryPlistValue(bytes, plan, metadata, options),
			numberLiterals: metadata.literals,
			duplicateKeys: binaryPlistDuplicateKeys(plan)
		});
		decodeBinaryPlistValue = (bytes, plan, metadata = scanBinaryPlistScalars(bytes, plan), { exactIntegers = false } = {}) => {
			const source = plan.binaryValuePlan;
			if (source === undefined) throw invariantViolation("Binary plist source plan is missing");
			const compatible = decodeBinaryPlistScalars(bytes, metadata, plan);
			const scalars = parseBinary(scalarArrayInput(compatible, source.scalars.map(({ object }) => object)));
			if (exactIntegers && metadata.exactIntegers.length > 0) {
				const layout = readBinaryPlistLayout(bytes);
				if (!layout.ok) throw invariantViolation("binary plist trailer was not validated by its preflight");
				const exact = new Map(metadata.exactIntegers.map(({ offset, value }) => [offset, value]));
				source.scalars.forEach(({ object }, index) => {
					const value = exact.get(Number(layout.value.objectOffset(object)));
					if (value !== undefined) scalars[index] = value;
				});
			}
			const scalarIndex = new Map(source.scalars.map((scalar, index) => [scalar.object, index]));
			const containers = new Map(source.containers.map((container) => [container.object, container]));
			const root = {};
			const pending = [{
				object: source.topObject,
				parent: root,
				key: "value"
			}];
			while (pending.length > 0) {
				const entry = pending.pop();
				const container = containers.get(entry.object);
				let value;
				if (container === undefined) {
					const index = scalarIndex.get(entry.object);
					if (index === undefined) throw invariantViolation("Binary plist scalar source is missing");
					value = scalarOccurrence(scalars[index], source.scalars[index].uid, source.uidIdentity);
				} else {
					value = container.kind === "array" ? [] : {};
					if (container.kind === "dictionary" && source.uidIdentity) markPlistDictionary(value);
					for (let index = container.references.length - 1; index >= 0; index -= 1) pending.push({
						object: container.references[index],
						parent: value,
						key: container.keys?.[index] ?? index
					});
				}
				Object.defineProperty(entry.parent, entry.key, {
					value,
					enumerable: true,
					configurable: true,
					writable: true
				});
			}
			return root.value;
		};
		storedPlistPayload = (bytes, offset, objectEnd, referenceWidth) => {
			if (offset < 8 || offset >= objectEnd) return "unreadable";
			const marker = bytes[offset];
			if (marker === undefined) return "unreadable";
			const type = marker >> 4;
			if (type !== 4 && type !== 5 && type !== 6 && type !== 7) return null;
			const end = binaryPlistObjectEnd(bytes, offset, objectEnd, referenceWidth);
			if (end === undefined) return "unreadable";
			const start = (marker & 15) === 15 ? offset + 2 + (1 << (bytes[offset + 1] & 15)) : offset + 1;
			return {
				type,
				payload: bytes.subarray(start, end)
			};
		};
		wideTextDecoder = (encoding, ignoreBOM) => {
			const fatal = new TextDecoder(encoding, {
				fatal: true,
				ignoreBOM
			});
			const lossy = new TextDecoder(encoding, { ignoreBOM });
			return (payload) => {
				try {
					return {
						text: fatal.decode(payload),
						complete: true
					};
				} catch (cause) {
					if (!(cause instanceof TypeError)) throw cause;
					return {
						text: lossy.decode(payload),
						complete: false
					};
				}
			};
		};
		DATA_TEXT_DECODERS = {
			"utf-16le": wideTextDecoder("utf-16le", false),
			"utf-16be": wideTextDecoder("utf-16be", false)
		};
		decodeWideString = wideTextDecoder("utf-16be", true);
		storedDataText = (payload) => {
			const encoding = byteOrderMarkEncoding(payload);
			if (encoding === "utf-32") return null;
			if (encoding !== null) return DATA_TEXT_DECODERS[encoding](payload);
			const text = payload.toString("utf8");
			return {
				text,
				complete: !text.startsWith("﻿") || isStrictUtf8(payload)
			};
		};
		storedPlistText = (type, payload) => {
			switch (type) {
				case 4: return storedDataText(payload);
				case 5: return {
					text: payload.toString("latin1"),
					complete: true
				};
				case 6: return decodeWideString(payload);
				default: return {
					text: payload.toString("utf8"),
					complete: isStrictUtf8(payload)
				};
			}
		};
		decodeBinaryPlistText = (bytes, maxBytes) => {
			decodeBinaryPlistValue(bytes, preflightPropertyListDecode(bytes, maxBytes));
			const layout = readBinaryPlistLayout(bytes);
			if (!layout.ok) throw invariantViolation("binary plist trailer was not validated by its preflight");
			const texts = [];
			let decoded = 0;
			let complete = true;
			const objectEnd = Number(layout.value.offsetTable);
			for (const offset of new Set(layout.value.objectOffsets())) {
				const stored = storedPlistPayload(bytes, Number(offset), objectEnd, layout.value.referenceWidth);
				if (stored === null) continue;
				if (stored === "unreadable" || decoded + stored.payload.length > maxBytes) {
					complete = false;
					continue;
				}
				decoded += stored.payload.length;
				const text = storedPlistText(stored.type, stored.payload);
				if (text?.complete !== true) complete = false;
				if (text !== null) texts.push(text.text);
			}
			return {
				text: texts.join("\n"),
				complete
			};
		};
	})))();
}

export { UnsupportedBinaryPlistUidError, createPlistDuplicateKeyCollector, decodeBinaryPlistText, decodeBinaryPropertyList, estimateBinaryPlistExpansion, init_binaryPlistMaterializer, init_plistDuplicateKeys, init_plistScalars, init_propertyListDecodeBudget, isPlistDecodeBudgetFailure, plistDuplicateKeyLimitations, preflightPropertyListDecode, preflightXmlPropertyListDecode, scanBinaryPlistScalars };