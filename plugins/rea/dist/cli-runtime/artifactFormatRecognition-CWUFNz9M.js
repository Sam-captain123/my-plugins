import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { Budget, DEFAULT_ANDROID_DTBO_READER_LIMITS, DEFAULT_ANDROID_SUPER_IMAGE_READER_LIMITS, DEFAULT_ANDROID_VBMETA_READER_LIMITS, DEFAULT_ISO9660_READER_LIMITS, ParseFailureError, captureParseFailure, decodeLimit, decodeUtf8PreservingBomOrNull, init_artifactReaderLimits, init_budget, init_configurationErrors, init_internalInvariant, init_parseFailure, init_sha256Hex, init_strictUtf8, invariantViolation, isStrictUtf8, malformedInput, sha256Hex, truncatedInput, unrecognizedInput, unsupportedInput } from "./cliOutput-BEhRRYpR.js";
import { BinaryFormatFailure, BinaryReader as BinaryReader$1, artifactExpansionBudgetBytes, hexLiteral, init_artifactExpansionBudget, init_artifactIdentity, init_binaryContainer, init_hexLiteral, init_symlinkTarget, logicalPathNfc, matchesMagic, observedSymlinkTarget, readUint16At, readUint32At, readUint64At } from "./peSectionHeader-DEa34S86.js";
import { err, init_result, ok } from "./cliBuiltinArguments-0yBMiUKC.js";
import { crc32 } from "node:zlib";
import { init_zstandardFrameAllowance, zstandardWorkLimitFacts } from "./zstandardFrameAllowance-mH_4UiF7.js";
import { init_gregorianCalendar, isGregorianCalendarDay } from "./gregorianCalendar-DvkaphP_.js";
import { hasBinaryPlistSignature, init_appleArchiveFormat } from "./appleArchiveFormat-jCT-T5ku.js";
import { hexWord, init_hexWord } from "./targetIdentity-c6pV2Yxi.js";
import { BinaryReader, WireType } from "@bufbuild/protobuf/wire";
import { constants as constants$1 } from "node:buffer";
import { createHash } from "node:crypto";
import { win32 } from "node:path";
import { hasZipSignature, init_zipPackageFormat } from "./zipPackageFormat-Cm6wJOeF.js";
import { boundedList, describeBoundedList, init_boundedList } from "./boundedList-DSoe_Ykn.js";
import { arArchiveKind, init_arFormat } from "./arFormat-CDl0z1vO.js";
import { hasDotnetResourcesHeader, init_dotnetResources } from "./dotnetResources-DsARovk2.js";
import { MCUBOOT_V1_REFUSAL, flagNames as flagNames$1, hasAuditdLogRecord, hasImage4Prefix, hasKubernetesAuditEvent, hasLuaBytecodeHeader, hasMftFileRecordHeader, hasNdsHeader, hasQualcommMbnHeader, hasSystemdJournalHeader, init_auditdLog, init_flagNames, init_image4, init_inesContainer, init_kubernetesAuditEventProbe, init_luaBytecode, init_mcuboot, init_ndsRom, init_ntfsMft, init_qualcommMbnImage, init_systemdJournal, kubernetesAuditNeedsMore, nesContainerFormat, parseInesLayout, recognizeMcubootPrefix } from "./inesContainer-CkTm6uul.js";
import { byteToHex, hexBytes as hexBytes$1, init_byteToHex } from "./byteToHex-Dt4L2mVr.js";
import { hasBamlHeader, init_baml } from "./baml-D3rDuJc8.js";
import { LABVIEW_RSRC_MAGIC, init_labviewArtifact } from "./labviewArtifact-D6sLD-Ci.js";
import { ESP8266_REFUSAL, hasUImageMagic, init_espImage, init_uimageFormat, recognizeEspImage } from "./uimageFormat-kVAvCP_2.js";
import { hasDevicetreeMagic, init_devicetreeHeader, readDevicetreeHeader } from "./devicetreeHeader-DEMcZQcl.js";
import { init_printableAscii, isPrintableAsciiByte, nulTerminatedPrintableAscii, printableAscii } from "./printableAscii-Hiy6lxGk.js";
import { hasGodotPckHeader, hasUnityFsHeader, init_godotPckFormat, init_unityfsFormat } from "./unityfsFormat-D5X4q5HN.js";
import { decodeZstandardFramesCooperative, init_zstandardExactFrame } from "./zstandardExactFrame-CnQft4GE.js";
import { claimsExecutableHeader, init_binaryTarget } from "./binaryTarget-D30Ns0oD.js";
import { hasSqliteHeader, init_sqliteFormat } from "./stateFormats-C7BJ7nk9.js";
import { gunzip, init_gzipDocument } from "./gzipDocument-CB_y5FC0.js";
import { hasWindowsShortcutHeader, init_windowsShortcutHeader } from "./windowsShortcutHeader-BizpytPK.js";
import { hasEspNvsHeader, init_espNvsParser } from "./espNvsParser-XIf3NpRT.js";
import { hasDebPackageHeader, init_debPackage, init_tarFormat, recognizeTarPrefix, tarHeaderRefusal } from "./tarFormat-yERF7TY-.js";
import { init_pythonBytecodeIdentity, observePythonBytecodePrefix } from "./pythonBytecodeIdentity-DuPbz0i1.js";

// dist/domain/androidBootImageFormat.js
var ANDROID_BOOT_MAGIC, VENDOR_BOOT_MAGIC, ANDROID_BOOT_MAGIC_BYTES, VENDOR_BOOT_MAGIC_BYTES, hasAndroidBootImageMagic;
function init_androidBootImageFormat() {
	return (init_androidBootImageFormat = __esmMin((() => {
		ANDROID_BOOT_MAGIC = "ANDROID!";
		VENDOR_BOOT_MAGIC = "VNDRBOOT";
		ANDROID_BOOT_MAGIC_BYTES = Buffer.from(ANDROID_BOOT_MAGIC);
		VENDOR_BOOT_MAGIC_BYTES = Buffer.from(VENDOR_BOOT_MAGIC);
		hasAndroidBootImageMagic = (prefix) => prefix.length >= 8 && (prefix.subarray(0, 8).equals(ANDROID_BOOT_MAGIC_BYTES) || prefix.subarray(0, 8).equals(VENDOR_BOOT_MAGIC_BYTES));
	})))();
}

// dist/domain/firmware/androidDtboFormat.js
function hasAndroidDtboMagic(prefix) {
	if (prefix.byteLength < 4) return false;
	return prefix[0] === 215 && prefix[1] === 183 && prefix[2] === 171 && prefix[3] === 30;
}
function decodeDtboCompression(flags) {
	switch (flags & DT_COMPRESSION_INFO_MASK) {
		case 0: return "none";
		case 1: return "zlib";
		case 2: return "gzip";
		default: return "unknown";
	}
}
function parseAndroidDtboHeader(prefix, fileSize, limits = DEFAULT_ANDROID_DTBO_READER_LIMITS) {
	if (prefix.byteLength < 4 || fileSize < 4) {
		return truncatedField("Android DTBO image is smaller than the 4-byte magic.", {
			offset: 0,
			field: "magic"
		}, Math.min(prefix.byteLength, fileSize), 32);
	}
	if (!hasAndroidDtboMagic(prefix)) {
		return malformedField("Missing Android DTBO dt_table_header magic (expected 0xd7b7ab1e).", {
			offset: 0,
			field: "magic"
		});
	}
	if (prefix.byteLength < 32 || fileSize < 32) {
		return truncatedField(`Android DTBO image (${fileSize} bytes) is smaller than the 32-byte dt_table_header.`, {
			offset: 0,
			field: "dt_table_header"
		}, Math.min(prefix.byteLength, fileSize), 32);
	}
	const reader = new BinaryReader$1(prefix, false, ANDROID_DTBO_FORMAT);
	const magic = reader.u32(HEADER.magic);
	const totalSize = reader.u32(HEADER.totalSize);
	const headerSize = reader.u32(HEADER.headerSize);
	const dtEntrySize = reader.u32(HEADER.dtEntrySize);
	const dtEntryCount = reader.u32(HEADER.dtEntryCount);
	const dtEntriesOffset = reader.u32(HEADER.dtEntriesOffset);
	const pageSize = reader.u32(HEADER.pageSize);
	const rawVersion = reader.u32(HEADER.version);
	if (rawVersion !== 0 && rawVersion !== 1) {
		return err(unsupportedInput(ANDROID_DTBO_FORMAT, `Android DTBO header version ${rawVersion} is unsupported (expected 0 or 1).`, {
			offset: 28,
			field: "version",
			undecodedContent: true
		}));
	}
	if (headerSize < 32) {
		return malformedField(`Android DTBO header_size ${headerSize} is smaller than ${32} bytes.`, {
			offset: 8,
			field: "header_size"
		});
	}
	if (totalSize < headerSize) {
		return malformedField(`Android DTBO total_size (${totalSize}) is smaller than header_size (${headerSize}).`, {
			offset: 4,
			field: "total_size"
		});
	}
	if (fileSize < totalSize) {
		const [field, offset, requiredBytes] = fileSize < headerSize ? [
			"header_size",
			8,
			headerSize
		] : [
			"total_size",
			4,
			totalSize
		];
		return truncatedField(`Android DTBO image (${fileSize} bytes) is shorter than declared ${field} (${requiredBytes}).`, {
			offset,
			field
		}, fileSize, requiredBytes);
	}
	if (dtEntriesOffset < headerSize) {
		return malformedField(`Android DTBO dt_entries_offset (${dtEntriesOffset}) overlaps dt_table_header (${headerSize} bytes).`, {
			offset: 20,
			field: "dt_entries_offset"
		});
	}
	if (dtEntriesOffset > totalSize) {
		return malformedField(`Android DTBO dt_entries_offset (${dtEntriesOffset}) exceeds declared total_size (${totalSize}).`, {
			offset: 20,
			field: "dt_entries_offset"
		});
	}
	if (dtEntrySize < 32 && (dtEntryCount > 0 || dtEntrySize !== 0)) {
		return malformedField(`Android DTBO dt_entry_size ${dtEntrySize} is smaller than ${32} bytes.`, {
			offset: 12,
			field: "dt_entry_size"
		});
	}
	const tableSize = dtEntryCount * dtEntrySize;
	const tableEnd = dtEntriesOffset + tableSize;
	if (!Number.isSafeInteger(tableSize) || !Number.isSafeInteger(tableEnd) || tableEnd > totalSize) {
		return malformedField(`Android DTBO entry table (${dtEntryCount} entries * ${dtEntrySize} bytes at ${dtEntriesOffset}) exceeds total_size (${totalSize}).`, {
			offset: 16,
			field: "dt_entry_count"
		});
	}
	if (tableSize > limits.entry_table_bytes) {
		return err(decodeLimit(ANDROID_DTBO_FORMAT, `Android DTBO entry table requires ${tableSize} bytes, exceeding ${ANDROID_DTBO_LIMITS.entryTableBytes.parameter} (${limits.entry_table_bytes} bytes).`, {
			name: ANDROID_DTBO_LIMITS.entryTableBytes.name,
			maximum: limits.entry_table_bytes,
			required: tableSize
		}, {
			offset: 12,
			field: "dt_entry_size"
		}));
	}
	if (dtEntryCount > limits.entry_count) {
		return err(decodeLimit(ANDROID_DTBO_FORMAT, `Android DTBO dt_entry_count ${dtEntryCount} exceeds ${ANDROID_DTBO_LIMITS.entryCount.parameter} (${limits.entry_count} entries).`, {
			name: ANDROID_DTBO_LIMITS.entryCount.name,
			maximum: limits.entry_count,
			required: dtEntryCount
		}, {
			offset: 16,
			field: "dt_entry_count"
		}));
	}
	const limitations = [];
	if (headerSize > 32) {
		limitations.push(`${headerSize - 32} extra header bytes beyond the 32-byte dt_table_header were not decoded.`);
	}
	if (dtEntryCount > 0 && dtEntrySize > 32) {
		limitations.push(`Each dt_table_entry reserves ${dtEntrySize} bytes; ${dtEntrySize - 32} trailing bytes per entry beyond 32 bytes were not decoded.`);
	}
	if (fileSize > totalSize) {
		limitations.push(`${fileSize - totalSize} trailing bytes follow declared total_size (${totalSize}) and were not decoded.`);
	}
	return ok({
		magic,
		totalSize,
		headerSize,
		dtEntrySize,
		dtEntryCount,
		dtEntriesOffset,
		pageSize,
		version: rawVersion,
		tableSize,
		limitations
	});
}
function parseAndroidDtboEntries(header, tableBuffer) {
	if (header.dtEntryCount === 0) {
		return ok({
			entries: [],
			limitations: ["Android DTBO header declares dt_entry_count 0; no child device tree blobs are present."],
			unaccountedRanges: unaccountedRanges(header, [])
		});
	}
	if (tableBuffer.byteLength < header.tableSize) {
		return truncatedField(`Android DTBO entry table (${tableBuffer.byteLength} bytes) is shorter than declared ${header.tableSize} bytes.`, {
			offset: header.dtEntriesOffset,
			field: "dt_entries_offset"
		}, tableBuffer.byteLength, header.tableSize);
	}
	const reader = new BinaryReader$1(tableBuffer, false, ANDROID_DTBO_FORMAT);
	const tableStart = header.dtEntriesOffset;
	const tableEnd = tableStart + header.tableSize;
	const parsed = [];
	const limitations = [];
	for (let index = 0; index < header.dtEntryCount; index++) {
		const rowOffset = index * header.dtEntrySize;
		const absRowOffset = tableStart + rowOffset;
		const dtSize = reader.u32(rowOffset + ENTRY.dtSize);
		const dtOffset = reader.u32(rowOffset + ENTRY.dtOffset);
		const id = reader.u32(rowOffset + ENTRY.id);
		const rev = reader.u32(rowOffset + ENTRY.rev);
		let flags = null;
		let compression = null;
		let custom;
		if (header.version === 0) {
			custom = ENTRY.customV0.map((at) => reader.u32(rowOffset + at));
		} else {
			flags = reader.u32(rowOffset + ENTRY.flagsV1);
			compression = decodeDtboCompression(flags);
			custom = ENTRY.customV1.map((at) => reader.u32(rowOffset + at));
		}
		const entryEnd = dtOffset + dtSize;
		if (!Number.isSafeInteger(entryEnd)) {
			return malformedField(`DTBO entry ${index} overflows integer range (dt_offset ${dtOffset}, dt_size ${dtSize}).`, {
				offset: absRowOffset,
				field: "dt_offset"
			});
		}
		if (dtSize === 0) {
			if (dtOffset > header.totalSize) {
				return malformedField(`Empty DTBO entry ${index} offset (${dtOffset}) exceeds declared total_size (${header.totalSize}).`, {
					offset: absRowOffset + 4,
					field: "dt_offset"
				});
			}
			limitations.push(`DTBO entry ${index} (offset ${dtOffset}) declares dt_size 0 and was omitted.`);
			continue;
		}
		if (dtOffset < header.headerSize) {
			return malformedField(`DTBO entry ${index} payload [${dtOffset}, ${entryEnd}) overlaps dt_table_header (${header.headerSize} bytes).`, {
				offset: absRowOffset + 4,
				field: "dt_offset"
			});
		}
		if (dtOffset < tableEnd && entryEnd > tableStart) {
			return malformedField(`DTBO entry ${index} payload [${dtOffset}, ${entryEnd}) overlaps dt_table_entry table [${tableStart}, ${tableEnd}).`, {
				offset: absRowOffset + 4,
				field: "dt_offset"
			});
		}
		if (entryEnd > header.totalSize) {
			return malformedField(`DTBO entry ${index} payload [${dtOffset}, ${entryEnd}) exceeds declared total_size (${header.totalSize}).`, {
				offset: absRowOffset,
				field: "dt_offset"
			});
		}
		parsed.push({
			index,
			absRowOffset,
			dtSize,
			dtOffset,
			id,
			rev,
			flags,
			compression,
			custom
		});
	}
	const orderedByOffset = [...parsed].sort((left, right) => left.dtOffset - right.dtOffset || left.index - right.index);
	for (let i = 1; i < orderedByOffset.length; i++) {
		const prev = orderedByOffset[i - 1];
		const curr = orderedByOffset[i];
		if (!prev || !curr) continue;
		const prevEnd = prev.dtOffset + prev.dtSize;
		if (prev.dtOffset === curr.dtOffset && prev.dtSize === curr.dtSize) {
			limitations.push(`DTBO entries ${prev.index} and ${curr.index} share the stored payload [${curr.dtOffset}, ${prevEnd}).`);
			continue;
		}
		if (prevEnd > curr.dtOffset) {
			return malformedField(`DTBO entry ${prev.index} [${prev.dtOffset}, ${prevEnd}) overlaps DTBO entry ${curr.index} [${curr.dtOffset}, ${curr.dtOffset + curr.dtSize}).`, {
				offset: curr.absRowOffset + 4,
				field: "dt_table_entry_overlap"
			});
		}
	}
	return ok({
		entries: parsed,
		limitations,
		unaccountedRanges: unaccountedRanges(header, orderedByOffset)
	});
}
var ANDROID_DTBO_FORMAT, ANDROID_DTBO_MAGIC, ANDROID_DTBO_HEADER_MIN_SIZE, ANDROID_DTBO_ENTRY_MIN_SIZE, HEADER, ENTRY, DT_COMPRESSION_INFO_MASK, ANDROID_DTBO_LIMITS, malformedField, truncatedField, unaccountedRanges;
function init_androidDtboFormat() {
	return (init_androidDtboFormat = __esmMin((() => {
		init_artifactReaderLimits();
		init_binaryContainer();
		init_parseFailure();
		init_result();
		ANDROID_DTBO_FORMAT = "android-dtbo";
		ANDROID_DTBO_MAGIC = 0xd7b7ab1e;
		ANDROID_DTBO_HEADER_MIN_SIZE = 32;
		ANDROID_DTBO_ENTRY_MIN_SIZE = 32;
		HEADER = {
			magic: 0,
			totalSize: 4,
			headerSize: 8,
			dtEntrySize: 12,
			dtEntryCount: 16,
			dtEntriesOffset: 20,
			pageSize: 24,
			version: 28
		};
		ENTRY = {
			dtSize: 0,
			dtOffset: 4,
			id: 8,
			rev: 12,
			customV0: [
				16,
				20,
				24,
				28
			],
			flagsV1: 16,
			customV1: [
				20,
				24,
				28
			]
		};
		DT_COMPRESSION_INFO_MASK = 15;
		ANDROID_DTBO_LIMITS = {
			entryTableBytes: {
				name: "Android DTBO entry table bytes",
				parameter: "artifact_limits.android_dtbo.entry_table_bytes",
				maximum: DEFAULT_ANDROID_DTBO_READER_LIMITS.entry_table_bytes,
				unit: "bytes"
			},
			entryCount: {
				name: "Android DTBO entry count",
				parameter: "artifact_limits.android_dtbo.entry_count",
				maximum: DEFAULT_ANDROID_DTBO_READER_LIMITS.entry_count,
				unit: "count"
			}
		};
		malformedField = (detail, site) => err(malformedInput(ANDROID_DTBO_FORMAT, detail, site));
		truncatedField = (detail, site, availableBytes, requiredBytes) => err(truncatedInput(ANDROID_DTBO_FORMAT, detail, {
			...site,
			extent: {
				availableBytes,
				requiredBytes
			}
		}));
		unaccountedRanges = (header, ordered) => {
			const claimed = [
				[0, header.headerSize],
				[header.dtEntriesOffset, header.dtEntriesOffset + header.tableSize],
				...ordered.map((entry) => [entry.dtOffset, entry.dtOffset + entry.dtSize])
			].sort((left, right) => left[0] - right[0]);
			const gaps = [];
			let reached = 0;
			for (const [start, end] of claimed) {
				if (start > reached) gaps.push([reached, start]);
				reached = Math.max(reached, end);
			}
			if (header.totalSize > reached) gaps.push([reached, header.totalSize]);
			return gaps;
		};
	})))();
}

// dist/domain/firmware/crc32Complement.js
var crc32Complement;
function init_crc32Complement() {
	return (init_crc32Complement = __esmMin((() => {
		crc32Complement = (bytes) => ~crc32(bytes) >>> 0;
	})))();
}

// dist/domain/firmware/regionDecoder.js
var regionFileSizeLimit, createBufferedRegionDecoder;
function init_regionDecoder() {
	return (init_regionDecoder = __esmMin((() => {
		init_result();
		regionFileSizeLimit = (fileBytes, maximumBytes) => Number.isSafeInteger(fileBytes) && fileBytes >= 0 && fileBytes <= maximumBytes ? undefined : err({
			kind: "limit",
			boundary: "file-size",
			message: `file is ${String(fileBytes)} bytes, exceeding the fixed ${String(maximumBytes)}-byte (${String(maximumBytes / (1024 * 1024))} MiB) ceiling`
		});
		createBufferedRegionDecoder = (fileBytes, decode) => {
			const bytes = new Uint8Array(fileBytes);
			let length = 0;
			return {
				write(chunk) {
					if (length + chunk.length > bytes.length) return err({
						kind: "limit",
						boundary: "file-size",
						message: "file grew beyond its admitted size while being read"
					});
					bytes.set(chunk, length);
					length += chunk.length;
					return ok(undefined);
				},
				finish: () => decode(bytes.subarray(0, length))
			};
		};
	})))();
}

// dist/domain/firmware/dfuse.js
var PREFIX_BYTES, TARGET_PREFIX_BYTES, TARGET_NAME_OFFSET, TARGET_NAME_BYTES, ELEMENT_HEADER_BYTES, DFUSE_SUFFIX_BYTES, DFUSE_VERSION, DFU_SUFFIX_VERSION, ADDRESS_SPACE$1, NAMED_ELEMENTS, SIGNATURE, TARGET_SIGNATURE, SUFFIX_SIGNATURE, DFUSE_MAX_FILE_BYTES, DFUSE_MAX_ELEMENTS, readUint16, readUint32, startsWith, hasDfuSePrefix, hasDfuSeSuffix, isDfuSeFile, createDfuSeDecoder, malformedAt, named, parseDfuSe, TargetWalk, latin1UntilNul, elementText, overlappingElements;
function init_dfuse() {
	return (init_dfuse = __esmMin((() => {
		init_crc32Complement();
		init_hexWord();
		init_boundedList();
		init_result();
		init_regionDecoder();
		PREFIX_BYTES = 11;
		TARGET_PREFIX_BYTES = 274;
		TARGET_NAME_OFFSET = 11;
		TARGET_NAME_BYTES = 255;
		ELEMENT_HEADER_BYTES = 8;
		DFUSE_SUFFIX_BYTES = 16;
		DFUSE_VERSION = 1;
		DFU_SUFFIX_VERSION = 282;
		ADDRESS_SPACE$1 = 4294967296;
		NAMED_ELEMENTS = 4;
		SIGNATURE = [
			68,
			102,
			117,
			83,
			101
		];
		TARGET_SIGNATURE = [
			84,
			97,
			114,
			103,
			101,
			116
		];
		SUFFIX_SIGNATURE = [
			85,
			70,
			68
		];
		DFUSE_MAX_FILE_BYTES = 128 * 1024 * 1024;
		DFUSE_MAX_ELEMENTS = 65536;
		readUint16 = (bytes, offset) => (bytes[offset] ?? 0) | (bytes[offset + 1] ?? 0) << 8;
		readUint32 = (bytes, offset) => (readUint16(bytes, offset) | readUint16(bytes, offset + 2) << 16) >>> 0;
		startsWith = (bytes, offset, signature) => signature.every((byte, index) => bytes[offset + index] === byte);
		hasDfuSePrefix = (prefix) => startsWith(prefix, 0, SIGNATURE) && prefix[5] === DFUSE_VERSION;
		hasDfuSeSuffix = (suffix) => suffix.length === 16 && readUint16(suffix, 6) === DFU_SUFFIX_VERSION && startsWith(suffix, 8, SUFFIX_SIGNATURE) && suffix[11] === 16;
		isDfuSeFile = (prefix, suffix, fileBytes) => fileBytes >= PREFIX_BYTES + 16 && hasDfuSePrefix(prefix) && hasDfuSeSuffix(suffix);
		createDfuSeDecoder = (fileBytes) => regionFileSizeLimit(fileBytes, 0x8000000) ?? ok(createBufferedRegionDecoder(fileBytes, parseDfuSe));
		malformedAt = (offset, detail) => err({
			kind: "malformed",
			message: `byte offset ${String(offset)}: ${detail}`
		});
		named = (items, total = items.length) => describeBoundedList(boundedList(items, NAMED_ELEMENTS, total - items.length), "; ");
		parseDfuSe = (bytes) => {
			const suffixStart = bytes.length - 16;
			if (bytes.length < PREFIX_BYTES + 16 || !hasDfuSePrefix(bytes) || !hasDfuSeSuffix(bytes.subarray(suffixStart))) return malformedAt(0, "the file does not begin with a DfuSe prefix and end with a DFU 1.1a suffix");
			const imageSize = readUint32(bytes, 6);
			const suffixCrc = readUint32(bytes, suffixStart + 12);
			const computedCrc = crc32Complement(bytes.subarray(0, bytes.length - 4));
			if (imageSize !== suffixStart && imageSize !== bytes.length) return malformedAt(6, `DFUImageSize declares ${String(imageSize)} bytes, but the DFU suffix begins at byte ${String(suffixStart)} and the file holds ${String(bytes.length)} bytes; the suffix CRC ${suffixCrc === computedCrc ? "matches" : "does not match"} the file`);
			const targetCount = bytes[10] ?? 0;
			const walk = new TargetWalk(bytes, suffixStart);
			let offset = PREFIX_BYTES;
			for (let targetIndex = 0; targetIndex < targetCount; targetIndex += 1) {
				const next = walk.target(targetIndex, offset);
				if (!next.ok) return next;
				offset = next.value;
			}
			if (offset !== suffixStart) return malformedAt(offset, `${String(targetCount)} target(s) end at byte ${String(offset)}, but the DFU suffix begins at byte ${String(suffixStart)}`);
			const { elements } = walk;
			const overlaps = overlappingElements(elements);
			return ok({
				metadata: {
					kind: "dfuse",
					image_size: imageSize,
					target_count: targetCount,
					element_count: walk.elementCount,
					empty_element_count: walk.emptyElements,
					overlapping_element_count: overlaps.count,
					data_bytes: elements.reduce((sum, element) => sum + element.bytes.length, 0),
					device_version: readUint16(bytes, suffixStart),
					product_id: readUint16(bytes, suffixStart + 2),
					vendor_id: readUint16(bytes, suffixStart + 4),
					suffix_crc: suffixCrc,
					computed_crc: computedCrc
				},
				elements,
				limitations: [...overlaps.count === 0 ? [] : [`${String(overlaps.count)} DfuSe element(s) overlap an element earlier in address order within the same alternate setting; each stays a separate entry and no bytes were merged: ${named(overlaps.descriptions, overlaps.count)}.`], ...walk.unlistedCount === 0 ? [] : [`DfuSe declarations without bytes have no entry: ${named(walk.unlisted, walk.unlistedCount)}.`]]
			});
		};
		TargetWalk = class {
			bytes;
			suffixStart;
			elements = [];
			/**
			* The first NAMED_ELEMENTS empty elements and element-less targets, which no
			* entry can show. A file can hold millions of empty elements, so the rest
			* are only counted in `unlistedCount`.
			*/
			unlisted = [];
			unlistedCount = 0;
			elementCount = 0;
			emptyElements = 0;
			constructor(bytes, suffixStart) {
				this.bytes = bytes;
				this.suffixStart = suffixStart;
			}
			/** Parse one target at `offset`; the result is the offset after its elements. */
			target(targetIndex, offset) {
				const { bytes } = this;
				if (offset + TARGET_PREFIX_BYTES > this.suffixStart) return malformedAt(offset, `target ${String(targetIndex)} prefix needs ${String(TARGET_PREFIX_BYTES)} bytes, but the image ends at byte ${String(this.suffixStart)}`);
				if (!startsWith(bytes, offset, TARGET_SIGNATURE)) return malformedAt(offset, `target ${String(targetIndex)} does not begin with the "Target" signature`);
				const targetSize = readUint32(bytes, offset + 266);
				const declaredElements = readUint32(bytes, offset + 270);
				const bodyStart = offset + TARGET_PREFIX_BYTES;
				const bodyEnd = bodyStart + targetSize;
				if (bodyEnd > this.suffixStart) return malformedAt(offset + 266, `target ${String(targetIndex)} declares ${String(targetSize)} bytes, but the image ends at byte ${String(this.suffixStart)}`);
				const target = {
					targetIndex,
					alternateSetting: bytes[offset + 6] ?? 0,
					targetName: readUint32(bytes, offset + 7) === 0 ? null : latin1UntilNul(bytes.subarray(offset + TARGET_NAME_OFFSET, offset + TARGET_NAME_OFFSET + TARGET_NAME_BYTES))
				};
				if (declaredElements === 0) this.#unlisted(() => `target ${String(targetIndex)} (alternate setting ${String(target.alternateSetting)}) declares no elements`);
				let position = bodyStart;
				for (let index = 0; index < declaredElements; index += 1) {
					const next = this.#element(target, index, position, bodyEnd);
					if (!next.ok) return next;
					position = next.value;
				}
				return position === bodyEnd ? ok(bodyEnd) : malformedAt(position, `target ${String(targetIndex)} declares ${String(targetSize)} bytes, but its ${String(declaredElements)} element(s) end ${String(bodyEnd - position)} bytes earlier`);
			}
			#element(target, elementIndex, position, bodyEnd) {
				const name = `target ${String(target.targetIndex)} element ${String(elementIndex)}`;
				if (position + ELEMENT_HEADER_BYTES > bodyEnd) return malformedAt(position, `${name} header lies beyond the target's end at byte ${String(bodyEnd)}`);
				const address = readUint32(this.bytes, position);
				const size = readUint32(this.bytes, position + 4);
				const dataOffset = position + ELEMENT_HEADER_BYTES;
				if (dataOffset + size > bodyEnd) return malformedAt(position + 4, `${name} declares ${String(size)} bytes, but its target ends at byte ${String(bodyEnd)}`);
				if (address + size > ADDRESS_SPACE$1) return malformedAt(position, `${name} at ${hexWord(address)} with ${String(size)} bytes wraps past 0xffffffff`);
				if (size > 0 && this.elements.length >= 65536) return err({
					kind: "limit",
					boundary: "capacity",
					message: `byte offset ${String(position)}: the file holds more than ${String(DFUSE_MAX_ELEMENTS)} elements with bytes, the most retained as entries`
				});
				this.elementCount += 1;
				if (size === 0) {
					this.emptyElements += 1;
					this.#unlisted(() => `${name} at ${hexWord(address)} (alternate setting ${String(target.alternateSetting)}) holds no bytes`);
				} else this.elements.push({
					...target,
					elementIndex,
					address,
					dataOffset,
					bytes: this.bytes.subarray(dataOffset, dataOffset + size)
				});
				return ok(dataOffset + size);
			}
			/** Count a declaration without bytes; describe only the first few. */
			#unlisted(describe) {
				this.unlistedCount += 1;
				if (this.unlisted.length < NAMED_ELEMENTS) this.unlisted.push(describe());
			}
		};
		latin1UntilNul = (field) => {
			const end = field.indexOf(0);
			return String.fromCharCode(...field.subarray(0, end < 0 ? field.length : end));
		};
		elementText = (element) => `target ${String(element.targetIndex)} element ${String(element.elementIndex)} (${hexWord(element.address)}-${hexWord(element.address + element.bytes.length - 1)})`;
		overlappingElements = (elements) => {
			const ordered = [...elements].sort((left, right) => left.alternateSetting - right.alternateSetting || left.address - right.address);
			let count = 0;
			const descriptions = [];
			let reach;
			for (const element of ordered) {
				if (reach === undefined || reach.alternateSetting !== element.alternateSetting) {
					reach = element;
					continue;
				}
				const reachEnd = reach.address + reach.bytes.length;
				if (element.address < reachEnd) {
					count += 1;
					if (descriptions.length < NAMED_ELEMENTS) descriptions.push(`${elementText(element)} overlaps ${elementText(reach)} in alternate setting ${String(element.alternateSetting)}`);
				}
				if (element.address + element.bytes.length > reachEnd) reach = element;
			}
			return {
				count,
				descriptions
			};
		};
	})))();
}

// dist/domain/firmware/fitImage.js
var hasFitImagesNode;
function init_fitImage() {
	return (init_fitImage = __esmMin((() => {
		init_binaryContainer();
		init_devicetreeHeader();
		hasFitImagesNode = (prefix) => {
			if (!hasDevicetreeMagic(prefix)) return false;
			const bytes = prefix.subarray(0, 4096);
			let extent;
			try {
				extent = readDevicetreeHeader(bytes);
			} catch (cause) {
				if (cause instanceof BinaryFormatFailure) return false;
				throw cause;
			}
			const start = extent.header.off_dt_struct;
			const end = Math.min(bytes.length, extent.header.totalsize, extent.structureEnd);
			const structurePrefix = bytes.subarray(0, end);
			const reader = new BinaryReader$1(structurePrefix, false, "fit");
			let cursor = start;
			let depth = 0;
			while (cursor <= end - 4) {
				const token = reader.u32(cursor);
				if (token === 1) {
					const nul = structurePrefix.indexOf(0, cursor + 4);
					if (nul < 0) return false;
					const next = Math.ceil((nul + 1) / 4) * 4;
					if (next > end) return false;
					const name = String.fromCharCode(...bytes.subarray(cursor + 4, nul));
					if (depth === 0 && name !== "") return false;
					if (depth === 1 && name === "images") return true;
					depth += 1;
					cursor = next;
				} else if (token === 2) {
					depth -= 1;
					if (depth <= 0) return false;
					cursor += 4;
				} else if (token === 3) {
					if (cursor > end - 12) return false;
					cursor += Math.ceil((12 + reader.u32(cursor + 4)) / 4) * 4;
				} else if (token === 4) cursor += 4;
				else return false;
			}
			return false;
		};
	})))();
}

// dist/domain/firmware/addressRuns.js
var runEnd, mergeArenaRuns, mergeRange;
function init_addressRuns() {
	return (init_addressRuns = __esmMin((() => {
		init_result();
		runEnd = (run) => run.address + run.length;
		mergeArenaRuns = (runs, arena, space = () => 0) => {
			const ordered = [...runs].sort((left, right) => space(left) - space(right) || left.address - right.address);
			const ranges = [];
			let duplicateBytes = 0;
			let first = 0;
			while (first < ordered.length) {
				const head = ordered[first];
				if (head === undefined) break;
				let next = first + 1;
				let end = runEnd(head);
				while (next < ordered.length) {
					const candidate = ordered[next];
					if (candidate === undefined || space(candidate) !== space(head) || candidate.address > end) break;
					end = Math.max(end, runEnd(candidate));
					next += 1;
				}
				const range = mergeRange(ordered.slice(first, next), head, end, arena);
				if (!range.ok) return range;
				ranges.push(range.value.range);
				duplicateBytes += range.value.duplicateBytes;
				first = next;
			}
			return ok({
				ranges,
				duplicateBytes
			});
		};
		mergeRange = (group, head, end, arena) => {
			const start = head.address;
			const bytes = new Uint8Array(end - start);
			let written = start;
			let duplicateBytes = 0;
			const source = {
				sourceCount: 0,
				firstSource: head.firstSource,
				lastSource: head.lastSource
			};
			for (const run of group) {
				source.sourceCount += run.sourceCount;
				source.firstSource = Math.min(source.firstSource, run.firstSource);
				source.lastSource = Math.max(source.lastSource, run.lastSource);
				const overlapEnd = Math.min(written, runEnd(run));
				for (let address = run.address; address < overlapEnd; address += 1) {
					const existing = bytes[address - start] ?? 0;
					const incoming = arena[run.offset + address - run.address] ?? 0;
					if (existing !== incoming) return err({
						address,
						writer: group.find((candidate) => candidate !== run && candidate.address <= address && address < runEnd(candidate)) ?? run,
						run,
						existing,
						incoming
					});
				}
				duplicateBytes += Math.max(overlapEnd - run.address, 0);
				if (runEnd(run) > written) {
					bytes.set(arena.subarray(run.offset + written - run.address, run.offset + run.length), written - start);
					written = runEnd(run);
				}
			}
			return ok({
				range: {
					start,
					end: end - 1,
					bytes,
					head,
					...source
				},
				duplicateBytes
			});
		};
	})))();
}

// dist/domain/firmware/hexRecordSyntax.js
var INTEL_HEX_MAX_LINE_CHARS, SREC_MAX_LINE_CHARS, LF, CR, COLON, LETTER_S, SREC_ADDRESS_BYTES, SREC_DATA_LIMITS, SREC_WIDTH_OF, HEX_VALUES, hex$3, readBigEndian, maxLineChars, trimTrailingBlanks, decodeHexDigits, byteSum, startCharacterFailure, INTEL_RECORD_TYPES, parseIntelRecord, parseSrecRecord, parseRecord;
function init_hexRecordSyntax() {
	return (init_hexRecordSyntax = __esmMin((() => {
		init_result();
		INTEL_HEX_MAX_LINE_CHARS = 521;
		SREC_MAX_LINE_CHARS = 514;
		LF = 10;
		CR = 13;
		COLON = 58;
		LETTER_S = 83;
		SREC_ADDRESS_BYTES = [
			2,
			2,
			3,
			4,
			undefined,
			2,
			3,
			4,
			3,
			2
		];
		SREC_DATA_LIMITS = {
			S1: 65535,
			S2: 0xffffff,
			S3: 0xffffffff
		};
		SREC_WIDTH_OF = {
			S1: "S19",
			S2: "S28",
			S3: "S37",
			S9: "S19",
			S8: "S28",
			S7: "S37"
		};
		HEX_VALUES = (() => {
			const table = new Int8Array(256).fill(-1);
			for (const [value, digit] of [..."0123456789abcdef"].entries()) {
				table[digit.charCodeAt(0)] = value;
				table[digit.toUpperCase().charCodeAt(0)] = value;
			}
			return table;
		})();
		hex$3 = (value, digits) => value.toString(16).padStart(digits, "0");
		readBigEndian = (bytes) => {
			let value = 0;
			for (let index = 0; index < bytes.length; index += 1) value = value * 256 + bytes[index];
			return value;
		};
		maxLineChars = (encoding) => encoding === "intel-hex" ? INTEL_HEX_MAX_LINE_CHARS : SREC_MAX_LINE_CHARS;
		trimTrailingBlanks = (line, length) => {
			let end = length;
			while (end > 0 && (line[end - 1] === 32 || line[end - 1] === 9)) end -= 1;
			return end;
		};
		decodeHexDigits = (line, from, scratch) => {
			for (let column = from; column < line.length; column += 1) if (HEX_VALUES[line[column] ?? 0] === -1) return err(`invalid character 0x${hex$3(line[column] ?? 0, 2)} at column ${String(column + 1)}`);
			if ((line.length - from) % 2 !== 0) return err(`odd number of hex digits (${String(line.length - from)})`);
			const byteLength = (line.length - from) / 2;
			const bytes = scratch !== undefined && scratch.length >= byteLength ? scratch.subarray(0, byteLength) : new Uint8Array(byteLength);
			for (let index = 0; index < byteLength; index += 1) bytes[index] = (HEX_VALUES[line[from + index * 2] ?? 0] ?? 0) * 16 + (HEX_VALUES[line[from + index * 2 + 1] ?? 0] ?? 0);
			return ok(bytes);
		};
		byteSum = (bytes, end = bytes.length) => {
			let sum = 0;
			for (let index = 0; index < end; index += 1) sum += bytes[index];
			return sum;
		};
		startCharacterFailure = (line, expected) => `invalid character 0x${hex$3(line[0] ?? 0, 2)} at column 1; a record starts with '${expected}'`;
		INTEL_RECORD_TYPES = [
			undefined,
			0,
			2,
			4,
			2,
			4
		].map((fixed, code) => ({
			name: hex$3(code, 2),
			fixed
		}));
		parseIntelRecord = (line, scratch) => {
			if (line[0] !== 58) return err(startCharacterFailure(line, ":"));
			const decoded = decodeHexDigits(line, 1, scratch);
			if (!decoded.ok) return decoded;
			const bytes = decoded.value;
			if (bytes.length < 5) return err(`record holds ${String(bytes.length)} bytes; count, address, type and checksum need 5`);
			const count = bytes[0] ?? 0;
			const typeCode = bytes[3] ?? 0;
			const recordType = INTEL_RECORD_TYPES[typeCode];
			const type = recordType?.name ?? hex$3(typeCode, 2);
			if (bytes.length !== count + 5) return err(`record type ${type} byte count 0x${hex$3(count, 2)} declares ${String(count)} data bytes, but the line holds ${String(bytes.length - 5)}`);
			const declared = bytes[bytes.length - 1] ?? 0;
			const computed = -byteSum(bytes, bytes.length - 1) & 255;
			if (declared !== computed) return err(`record type ${type} checksum 0x${hex$3(declared, 2)} does not match computed 0x${hex$3(computed, 2)}`);
			if (recordType === undefined) return err(`unknown record type ${type}`);
			const fixed = recordType.fixed;
			if (fixed !== undefined && count !== fixed) return err(`record type ${type} requires ${String(fixed)} data bytes, found ${String(count)}`);
			const address = readBigEndian(bytes.subarray(1, 3));
			if (typeCode >= 2 && address !== 0) return err(`record type ${type} requires address 0x0000, found 0x${hex$3(address, 4)}`);
			return ok({
				type,
				address,
				data: bytes.subarray(4, 4 + count)
			});
		};
		parseSrecRecord = (line, scratch) => {
			if (line[0] !== 83) return err(startCharacterFailure(line, "S"));
			if (line.length < 2) return err("record has no type character");
			const digit = (line[1] ?? 0) - 48;
			if (digit < 0 || digit > 9) return err(`invalid record type character 0x${hex$3(line[1] ?? 0, 2)} at column 2`);
			const type = `S${String(digit)}`;
			const decoded = decodeHexDigits(line, 2, scratch);
			if (!decoded.ok) return decoded;
			const bytes = decoded.value;
			const count = bytes[0] ?? 0;
			if (bytes.length === 0 || bytes.length !== count + 1) return err(`record type ${type} byte count 0x${hex$3(count, 2)} declares ${String(count)} bytes after the count, but the line holds ${String(Math.max(bytes.length - 1, 0))}`);
			const declared = bytes[bytes.length - 1] ?? 0;
			const computed = ~byteSum(bytes.subarray(0, -1)) & 255;
			if (declared !== computed) return err(`record type ${type} checksum 0x${hex$3(declared, 2)} does not match computed 0x${hex$3(computed, 2)}`);
			const addressBytes = SREC_ADDRESS_BYTES[digit];
			if (addressBytes === undefined) return err(`reserved record type ${type}`);
			if (count < addressBytes + 1 || digit >= 5 && count !== addressBytes + 1) return err(`record type ${type} byte count 0x${hex$3(count, 2)} does not fit its ${String(addressBytes)}-byte address and checksum`);
			return ok({
				type,
				address: readBigEndian(bytes.subarray(1, 1 + addressBytes)),
				data: bytes.subarray(1 + addressBytes, -1)
			});
		};
		parseRecord = (encoding, line, scratch) => encoding === "intel-hex" ? parseIntelRecord(line, scratch) : parseSrecRecord(line, scratch);
	})))();
}

// dist/domain/firmware/hexRecords.js
var HEX_RECORD_MAX_FILE_BYTES, HEX_RECORD_MAX_RUNS, HEX_RECORD_ENCODING_LABELS, detectHexRecordEncoding, createHexRecordDecoder, formatFailure, StreamingHexRecordDecoder, startRecord, lineSpan, conflict$1;
function init_hexRecords() {
	return (init_hexRecords = __esmMin((() => {
		init_printableAscii();
		init_byteToHex();
		init_result();
		init_addressRuns();
		init_regionDecoder();
		init_hexRecordSyntax();
		HEX_RECORD_MAX_FILE_BYTES = 128 * 1024 * 1024;
		HEX_RECORD_MAX_RUNS = 65536;
		HEX_RECORD_ENCODING_LABELS = {
			"intel-hex": "Intel HEX",
			srec: "S-record"
		};
		detectHexRecordEncoding = (prefix) => {
			const encoding = prefix[0] === 58 ? "intel-hex" : prefix[0] === 83 ? "srec" : null;
			if (encoding === null) return undefined;
			const max = maxLineChars(encoding);
			const window = prefix.subarray(0, max + 2);
			const lf = window.indexOf(10);
			let length = lf < 0 ? window.length : lf;
			if (lf >= 0 && window[length - 1] === 13) length -= 1;
			if (length > max) return undefined;
			const line = window.subarray(0, trimTrailingBlanks(window, length));
			return parseRecord(encoding, line).ok ? encoding : undefined;
		};
		createHexRecordDecoder = (encoding, fileBytes) => regionFileSizeLimit(fileBytes, 0x8000000) ?? ok(new StreamingHexRecordDecoder(encoding, fileBytes));
		formatFailure = (line, detail) => ({
			kind: "malformed",
			message: `line ${String(line)}: ${detail}`
		});
		StreamingHexRecordDecoder = class {
			#encoding;
			#line;
			#scratch;
			#runs = [];
			#arena;
			#arenaWriteOffset = 0;
			#lineLength = 0;
			#lineNumber = 0;
			#recordCount = 0;
			#dataRecordCount = 0;
			#termination;
			#base = 0;
			#baseRecord;
			#segmentRecords = false;
			#linearRecords = false;
			#start;
			#startSegment;
			#header;
			#declaredCount;
			#dataTypes = new Set();
			constructor(encoding, fileBytes) {
				this.#encoding = encoding;
				const maxChars = maxLineChars(encoding);
				this.#line = new Uint8Array(maxChars + 1);
				this.#scratch = new Uint8Array(Math.ceil(maxChars / 2));
				this.#arena = new Uint8Array(Math.floor(fileBytes / 2));
			}
			write(chunk) {
				let from = 0;
				while (from < chunk.length) {
					const lf = chunk.indexOf(10, from);
					const piece = chunk.subarray(from, lf < 0 ? chunk.length : lf);
					if (this.#lineLength + piece.length > this.#line.length) return err(this.#overlong(this.#lineNumber + 1));
					this.#line.set(piece, this.#lineLength);
					this.#lineLength += piece.length;
					if (lf < 0) break;
					const ended = this.#endLine(true);
					if (!ended.ok) return ended;
					from = lf + 1;
				}
				return ok(undefined);
			}
			finish() {
				if (this.#lineLength > 0) {
					const ended = this.#endLine(false);
					if (!ended.ok) return ended;
				}
				const merged = mergeArenaRuns(this.#runs, this.#arena);
				this.#arena = new Uint8Array(0);
				if (!merged.ok) return err(conflict$1(merged.error));
				const { ranges, duplicateBytes } = merged.value;
				const regions = ranges.map((range) => ({
					start: range.start,
					end: range.end,
					bytes: range.bytes,
					recordCount: range.sourceCount,
					firstLine: range.firstSource,
					lastLine: range.lastSource
				}));
				return ok({
					metadata: this.#metadata(regions, duplicateBytes),
					regions,
					terminated: this.#termination !== undefined,
					limitations: this.#limitations()
				});
			}
			#overlong(line) {
				return formatFailure(line, `line exceeds the ${String(maxLineChars(this.#encoding))}-character ${HEX_RECORD_ENCODING_LABELS[this.#encoding]} maximum`);
			}
			#endLine(lfTerminated) {
				this.#lineNumber += 1;
				let length = this.#lineLength;
				this.#lineLength = 0;
				if (lfTerminated && this.#line[length - 1] === 13) length -= 1;
				if (length > maxLineChars(this.#encoding)) return err(this.#overlong(this.#lineNumber));
				length = trimTrailingBlanks(this.#line, length);
				if (length === 0) return ok(undefined);
				const parsed = parseRecord(this.#encoding, this.#line.subarray(0, length), this.#scratch);
				if (!parsed.ok) return this.#invalidRecord(parsed.error);
				if (this.#termination !== undefined) return this.#invalidRecord(`record follows the termination record at line ${String(this.#termination.line)}`);
				this.#recordCount += 1;
				return this.#encoding === "intel-hex" ? this.#applyIntel(parsed.value) : this.#applySrec(parsed.value);
			}
			#invalidRecord(detail) {
				return err(formatFailure(this.#lineNumber, detail));
			}
			#applyIntel(record) {
				switch (record.type) {
					case "00": return this.#intelData(record);
					case "01":
						this.#termination = {
							value: record.type,
							line: this.#lineNumber
						};
						return ok(undefined);
					case "02":
					case "04": {
						const value = readBigEndian(record.data);
						this.#segmentRecords ||= record.type === "02";
						this.#linearRecords ||= record.type === "04";
						this.#baseRecord = record.type;
						this.#base = record.type === "02" ? value * 16 : value * 65536;
						return ok(undefined);
					}
					case "03": {
						const value = readBigEndian(record.data);
						return this.#declareStartSegment([value >>> 16, value & 65535]);
					}
					default: {
						const value = readBigEndian(record.data);
						this.#linearRecords = true;
						return this.#declareStart(value, record.type);
					}
				}
			}
			#intelData({ address, data }) {
				this.#dataRecordCount += 1;
				const start = this.#base + address;
				if (this.#baseRecord === "04") {
					const beforeWrap = 4294967296 - start;
					if (data.length <= beforeWrap) return this.#addData(start, data);
					const first = this.#addData(start, data.subarray(0, beforeWrap));
					return first.ok ? this.#addData(0, data.subarray(beforeWrap)) : first;
				}
				if (address + data.length > 65536) return this.#invalidRecord(`data at offset 0x${hex$3(address, 4)} with ${String(data.length)} bytes wraps past 0xffff; producers disagree on the wrapped address`);
				if (this.#baseRecord === "02" && start + data.length - 1 > 0xfffff) return this.#invalidRecord(`I16HEX data at 0x${hex$3(start, 8)} with ${String(data.length)} bytes exceeds the 20-bit address 0xfffff`);
				return this.#addData(start, data);
			}
			#applySrec(record) {
				switch (record.type) {
					case "S0":
						if (this.#header !== undefined) return this.#invalidRecord(`second S0 header record; the first is at line ${String(this.#header.line)}`);
						this.#header = {
							value: record.data.slice(),
							line: this.#lineNumber
						};
						return ok(undefined);
					case "S1":
					case "S2":
					case "S3": return this.#srecData(record);
					case "S5":
					case "S6":
						if (record.address !== this.#dataRecordCount) return this.#invalidRecord(`record type ${record.type} declares ${String(record.address)} data records, but ${String(this.#dataRecordCount)} precede it`);
						this.#declaredCount = {
							value: record.address,
							line: this.#lineNumber
						};
						return ok(undefined);
					default:
						this.#termination = {
							value: record.type,
							line: this.#lineNumber
						};
						return this.#declareStart(record.address, record.type);
				}
			}
			#srecData({ type, address, data }) {
				this.#dataRecordCount += 1;
				this.#dataTypes.add(type);
				const limit = SREC_DATA_LIMITS[type] ?? 0;
				if (address + data.length - 1 > limit) return this.#invalidRecord(`record type ${type} data at 0x${hex$3(address, 8)} with ${String(data.length)} bytes crosses 0x${hex$3(limit, 2)}`);
				return this.#addData(address, data);
			}
			#declareStart(value, record) {
				const existing = this.#start;
				if (existing !== undefined && existing.value !== value) return this.#invalidRecord(`start address 0x${hex$3(value, 8)} conflicts with 0x${hex$3(existing.value, 8)} declared at line ${String(existing.line)}`);
				this.#start ??= {
					value,
					line: this.#lineNumber,
					record
				};
				return ok(undefined);
			}
			#declareStartSegment(value) {
				this.#segmentRecords = true;
				const existing = this.#startSegment;
				if (existing !== undefined && (existing.value[0] !== value[0] || existing.value[1] !== value[1])) return this.#invalidRecord(`start segment 0x${hex$3(value[0], 4)}:0x${hex$3(value[1], 4)} conflicts with 0x${hex$3(existing.value[0], 4)}:0x${hex$3(existing.value[1], 4)} declared at line ${String(existing.line)}`);
				this.#startSegment ??= {
					value,
					line: this.#lineNumber
				};
				return ok(undefined);
			}
			#addData(address, data) {
				if (data.length === 0) return ok(undefined);
				if (this.#arenaWriteOffset + data.length > this.#arena.length) return err({
					kind: "limit",
					boundary: "file-size",
					message: `line ${String(this.#lineNumber)}: decoded bytes exceed half of the admitted file size`
				});
				const run = this.#runs.at(-1);
				if (run !== undefined && run.address + run.length === address) {
					run.length += data.length;
					run.sourceCount += 1;
					run.lastSource = this.#lineNumber;
				} else {
					if (this.#runs.length >= 65536) return err({
						kind: "limit",
						boundary: "capacity",
						message: `line ${String(this.#lineNumber)}: data starts more than ${String(HEX_RECORD_MAX_RUNS)} address-discontiguous record runs`
					});
					this.#runs.push({
						address,
						offset: this.#arenaWriteOffset,
						length: data.length,
						sourceCount: 1,
						firstSource: this.#lineNumber,
						lastSource: this.#lineNumber
					});
				}
				this.#arena.set(data, this.#arenaWriteOffset);
				this.#arenaWriteOffset += data.length;
				return ok(undefined);
			}
			#variant() {
				if (this.#encoding === "intel-hex") {
					if (this.#segmentRecords && this.#linearRecords) return "mixed";
					if (this.#linearRecords) return "I32HEX";
					return this.#segmentRecords ? "I16HEX" : "I8HEX";
				}
				if (this.#dataTypes.size > 1) return "mixed";
				const [dataType] = this.#dataTypes;
				const type = dataType ?? this.#termination?.value;
				return type === undefined ? null : SREC_WIDTH_OF[type] ?? null;
			}
			#limitations() {
				const limitations = [];
				const count = this.#declaredCount;
				if (count !== undefined && count.value < this.#dataRecordCount) limitations.push(`S-record line ${String(count.line)}: the final count covers ${String(count.value)} of ${String(this.#dataRecordCount)} data records. Data after the count is retained.`);
				const termination = this.#termination?.value;
				if (termination === undefined) {
					const label = HEX_RECORD_ENCODING_LABELS[this.#encoding];
					limitations.push(`${label} has no termination record; the file may be truncated.`);
				} else if (this.#encoding === "srec") {
					const mismatched = [...this.#dataTypes].filter((type) => SREC_WIDTH_OF[type] !== SREC_WIDTH_OF[termination]);
					if (mismatched.length > 0) limitations.push(`S-record termination ${termination} does not match the address width of ${mismatched.sort().join(", ")} data records.`);
				}
				return limitations;
			}
			#metadata(regions, duplicateBytes) {
				const header = this.#header?.value;
				const declaredStart = this.#start;
				return {
					kind: "hex-records",
					encoding: this.#encoding,
					variant: this.#variant(),
					line_count: this.#lineNumber,
					record_count: this.#recordCount,
					data_record_count: this.#dataRecordCount,
					data_bytes: regions.reduce((sum, region) => sum + region.bytes.length, 0),
					duplicate_bytes: duplicateBytes,
					region_count: regions.length,
					lowest_address: regions[0]?.start ?? null,
					highest_address: regions.at(-1)?.end ?? null,
					termination: this.#termination === undefined ? "absent" : "present",
					start_address: declaredStart?.value ?? null,
					start_address_record: startRecord(declaredStart?.record),
					start_segment_cs: this.#startSegment?.value[0] ?? null,
					start_segment_ip: this.#startSegment?.value[1] ?? null,
					header_hex: header === undefined ? null : hexBytes$1(header),
					header_text: header?.every(isPrintableAsciiByte) === true ? String.fromCharCode(...header) : null,
					declared_data_record_count: this.#declaredCount?.value ?? null
				};
			}
		};
		startRecord = (record) => record === "05" || record === "S7" || record === "S8" || record === "S9" ? record : null;
		lineSpan = (run) => run.firstSource === run.lastSource ? `line ${String(run.firstSource)}` : `lines ${String(run.firstSource)}-${String(run.lastSource)}`;
		conflict$1 = ({ address, writer, run, existing, incoming }) => ({
			kind: "malformed",
			message: `address 0x${hex$3(address, 8)} written with different values at ${lineSpan(writer)} (0x${hex$3(existing, 2)}) and ${lineSpan(run)} (0x${hex$3(incoming, 2)})`
		});
	})))();
}

// dist/domain/firmware/uf2Families.js
var UF2_FAMILY_REGISTRY, UF2_FAMILY_NAMES, uf2FamilyName;
function init_uf2Families() {
	return (init_uf2Families = __esmMin((() => {
		UF2_FAMILY_REGISTRY = "microsoft/uf2 cf3bd7f9 utils/uf2families.json";
		UF2_FAMILY_NAMES = new Map([
			[475996592, "ESP32"],
			[0xbfdd4eee, "ESP32S2"],
			[0xc47e5767, "ESP32S3"],
			[822212545, "ESP32S31"],
			[730387100, "ESP32C2"],
			[0xd42ba06c, "ESP32C3"],
			[0xf71c0343, "ESP32C5"],
			[0x540ddf62, "ESP32C6"],
			[0x77d850c4, "ESP32C61"],
			[858203894, "ESP32H2"],
			[0xb6dd00af, "ESP32H21"],
			[0x9e0baa8a, "ESP32H4"],
			[0x3d308e94, "ESP32P4"],
			[0x7eab61ed, "ESP8266"],
			[0xe48bff56, "RP2040"],
			[0xe48bff57, "RP2XXX_ABSOLUTE"],
			[0xe48bff58, "RP2XXX_DATA"],
			[0xe48bff59, "RP2350_ARM_S"],
			[0xe48bff5a, "RP2350_RISCV"],
			[0xe48bff5b, "RP2350_ARM_NS"],
			[0x57755a57, "STM32F4"],
			[0xada52840, "NRF52840"],
			[0x68ed2b88, "SAMD21"],
			[0x55114460, "SAMD51"],
			[0x9fffd543, "RTL8710A"],
			[585160444, "RTL8710B"],
			[0xe08f7564, "RTL8720C"],
			[863621090, "RTL8720D"],
			[0x675a40b0, "BK7231U"],
			[0x7b3ef230, "BK7231N"],
			[0x6a82cc42, "BK7251"],
			[0xde1270b7, "BL602"]
		]);
		uf2FamilyName = (familyId) => UF2_FAMILY_NAMES.get(familyId) ?? null;
	})))();
}

// dist/domain/firmware/uf2.js
var UF2_BLOCK_BYTES, UF2_DATA_OFFSET, UF2_DATA_BYTES, UF2_MD5_BYTES, UF2_MAGIC_START0, UF2_MAGIC_START1, UF2_MAGIC_END, UF2_FLAG_NOT_MAIN_FLASH, UF2_FLAG_FILE_CONTAINER, UF2_FLAG_FAMILY_ID, UF2_FLAG_MD5, UF2_FLAG_EXTENSION_TAGS, ADDRESS_SPACE, NAMED_GROUPS, UF2_MAX_FILE_BYTES, UF2_MAX_REGIONS, magicFault, isRp2350Workaround, familyText, groupText, hasUf2Block, createUf2Decoder, numberingFacts, StreamingUf2Decoder, blockSpan, conflict;
function init_uf2() {
	return (init_uf2 = __esmMin((() => {
		init_hexWord();
		init_binaryContainer();
		init_boundedList();
		init_result();
		init_addressRuns();
		init_regionDecoder();
		init_uf2Families();
		init_byteToHex();
		UF2_BLOCK_BYTES = 512;
		UF2_DATA_OFFSET = 32;
		UF2_DATA_BYTES = 476;
		UF2_MD5_BYTES = 24;
		UF2_MAGIC_START0 = 0xa324655;
		UF2_MAGIC_START1 = 0x9e5d5157;
		UF2_MAGIC_END = 0xab16f30;
		UF2_FLAG_NOT_MAIN_FLASH = 1;
		UF2_FLAG_FILE_CONTAINER = 4096;
		UF2_FLAG_FAMILY_ID = 8192;
		UF2_FLAG_MD5 = 16384;
		UF2_FLAG_EXTENSION_TAGS = 32768;
		ADDRESS_SPACE = 4294967296;
		NAMED_GROUPS = 4;
		UF2_MAX_FILE_BYTES = 128 * 1024 * 1024;
		UF2_MAX_REGIONS = 65536;
		magicFault = (block) => readUint32At(block, 0, true) !== UF2_MAGIC_START0 || readUint32At(block, 4, true) !== UF2_MAGIC_START1 ? "start magic numbers do not match" : readUint32At(block, 512 - 4, true) !== UF2_MAGIC_END ? "end magic number does not match" : undefined;
		isRp2350Workaround = (block) => {
			const flags = readUint32At(block, 8, true);
			if ((flags & ~UF2_FLAG_EXTENSION_TAGS) !== UF2_FLAG_FAMILY_ID || readUint32At(block, 28, true) !== 0xe48bff57 || readUint32At(block, 16, true) !== 256 || readUint32At(block, 20, true) !== 0 || readUint32At(block, 24, true) !== 2 || (flags & UF2_FLAG_EXTENSION_TAGS) !== 0 && readUint32At(block, UF2_DATA_OFFSET + 256, true) !== 0x9957e304) return false;
			return block.subarray(UF2_DATA_OFFSET, UF2_DATA_OFFSET + 256).every((byte) => byte === 239);
		};
		familyText = (familyId) => {
			if (familyId === null) return "no familyID";
			const name = uf2FamilyName(familyId);
			return name === null ? `family ${hexWord(familyId)}` : `family ${hexWord(familyId)} (${name})`;
		};
		groupText = (group) => `${familyText(group.familyId)} with ${String(group.declared)} numbered blocks`;
		hasUf2Block = (prefix) => prefix.length >= 512 && magicFault(prefix) === undefined;
		createUf2Decoder = (fileBytes) => regionFileSizeLimit(fileBytes, 0x8000000) ?? ok(new StreamingUf2Decoder(fileBytes));
		numberingFacts = (groups) => {
			let missing = 0;
			const absent = [];
			const ambiguous = [];
			let absentOmitted = 0;
			let ambiguousOmitted = 0;
			for (const group of groups) {
				const seen = group.first.size;
				if (seen < group.declared) {
					missing += group.declared - seen;
					if (absent.length < NAMED_GROUPS) absent.push(`${groupText(group)} has ${String(seen)} of them`);
					else absentOmitted += 1;
				}
				if (group.further.size === 0) continue;
				let most = 1;
				let fewest = group.further.size < group.addressedNumbers ? 1 : Number.MAX_SAFE_INTEGER;
				for (const further of group.further.values()) {
					most = Math.max(most, further.size + 1);
					fewest = Math.min(fewest, further.size + 1);
				}
				if (most !== fewest) {
					if (ambiguous.length < NAMED_GROUPS) ambiguous.push(`${groupText(group)} has some numbers at ${String(fewest)} address(es) and others at ${String(most)}`);
					else ambiguousOmitted += 1;
				}
			}
			return {
				missing,
				absent: boundedList(absent, NAMED_GROUPS, absentOmitted),
				ambiguous: boundedList(ambiguous, NAMED_GROUPS, ambiguousOmitted)
			};
		};
		StreamingUf2Decoder = class {
			#block = new Uint8Array(512);
			#runs = [];
			#groups = new Map();
			#families = new Set();
			#arena;
			#arenaWriteOffset = 0;
			#blockLength = 0;
			#blockCount = 0;
			#invalid = 0;
			#firstInvalid;
			#flash = 0;
			#notMainFlash = 0;
			#notMainFlashBytes = 0;
			#fileContainer = 0;
			#md5 = 0;
			#extensionTags = 0;
			#repeated = 0;
			#outOfOrder = 0;
			#outOfRange = 0;
			constructor(fileBytes) {
				this.#arena = new Uint8Array(Math.floor(fileBytes / 512) * UF2_DATA_BYTES);
			}
			write(chunk) {
				let from = 0;
				while (from < chunk.length) {
					const count = Math.min(512 - this.#blockLength, chunk.length - from);
					this.#block.set(chunk.subarray(from, from + count), this.#blockLength);
					this.#blockLength += count;
					from += count;
					if (this.#blockLength < 512) break;
					this.#blockLength = 0;
					const decoded = this.#decodeBlock(this.#block);
					if (!decoded.ok) return decoded;
				}
				return ok(undefined);
			}
			finish() {
				const merged = mergeArenaRuns(this.#runs, this.#arena, (run) => run.familyId ?? -1);
				this.#arena = new Uint8Array(0);
				if (!merged.ok) return err(conflict(merged.error));
				const { ranges, duplicateBytes } = merged.value;
				const regions = ranges.map((range) => {
					const { familyId } = range.head;
					return {
						familyId,
						familyName: familyId === null ? null : uf2FamilyName(familyId),
						start: range.start,
						end: range.end,
						bytes: range.bytes,
						blockCount: range.sourceCount,
						firstFileBlock: range.firstSource,
						lastFileBlock: range.lastSource
					};
				});
				if (regions.length > 65536) return err({
					kind: "limit",
					boundary: "capacity",
					message: `payloads form ${String(regions.length)} address-discontiguous regions, more than the ${String(UF2_MAX_REGIONS)} retained as entries`
				});
				const numbering = numberingFacts(this.#ordinaryNumberingGroups());
				const limitations = this.#limitations(numbering);
				return ok({
					metadata: this.#metadata(regions, duplicateBytes, numbering),
					regions,
					complete: limitations.unknown.length === 0,
					limitations: [...limitations.unknown, ...limitations.known]
				});
			}
			/** Keep raw declarations; the standalone workaround is not an ordinary sequence. */
			*#ordinaryNumberingGroups() {
				for (const group of this.#groups.values()) if (!group.onlyRp2350Workarounds) yield group;
			}
			#decodeBlock(block) {
				const index = this.#blockCount;
				this.#blockCount += 1;
				const flags = readUint32At(block, 8, true);
				const fileContainer = (flags & UF2_FLAG_FILE_CONTAINER) !== 0;
				const nonflash = !fileContainer && (flags & UF2_FLAG_NOT_MAIN_FLASH) !== 0;
				const address = nonflash ? null : readUint32At(block, 12, true);
				const size = readUint32At(block, 16, true);
				const fault = magicFault(block) ?? (size > UF2_DATA_BYTES ? `payload size ${String(size)} exceeds the ${String(UF2_DATA_BYTES)}-byte data area` : (flags & UF2_FLAG_MD5) !== 0 && size > UF2_DATA_BYTES - UF2_MD5_BYTES ? "payload overlaps the reserved MD5 checksum metadata" : address !== null && address + size > ADDRESS_SPACE ? `payload at ${hexWord(address)} with ${String(size)} bytes wraps past 0xffffffff` : undefined);
				if (fault !== undefined) {
					this.#invalid += 1;
					this.#firstInvalid ??= {
						block: index,
						reason: fault
					};
					return ok(undefined);
				}
				const familyId = (flags & UF2_FLAG_FAMILY_ID) !== 0 ? readUint32At(block, 28, true) : null;
				if ((flags & UF2_FLAG_MD5) !== 0) this.#md5 += 1;
				if ((flags & UF2_FLAG_EXTENSION_TAGS) !== 0) this.#extensionTags += 1;
				this.#number(familyId, readUint32At(block, 24, true), readUint32At(block, 20, true), address, isRp2350Workaround(block));
				if (fileContainer) {
					this.#fileContainer += 1;
					return ok(undefined);
				}
				if (address === null) {
					this.#notMainFlash += 1;
					this.#notMainFlashBytes += size;
					return ok(undefined);
				}
				this.#flash += 1;
				if (familyId !== null) this.#families.add(familyId);
				return this.#addData(index, familyId, address, block.subarray(UF2_DATA_OFFSET, UF2_DATA_OFFSET + size));
			}
			/** Numbering is per familyID and block count, as bootloaders ignore other families. */
			#number(familyId, declared, blockNo, address, rp2350Workaround) {
				if (declared === 0 || blockNo >= declared) {
					this.#outOfRange += 1;
					return;
				}
				const key = `${familyId === null ? "none" : String(familyId)}:${String(declared)}`;
				let group = this.#groups.get(key);
				if (group === undefined) {
					group = {
						familyId,
						declared,
						onlyRp2350Workarounds: true,
						first: new Map(),
						addressedNumbers: 0,
						further: new Map(),
						previous: -1
					};
					this.#groups.set(key, group);
				}
				group.onlyRp2350Workarounds &&= rp2350Workaround;
				const first = group.first.get(blockNo);
				if (first !== undefined) this.#repeated += 1;
				if (first === undefined || first === null && address !== null) {
					group.first.set(blockNo, address);
					if (address !== null) group.addressedNumbers += 1;
				} else if (address !== null && first !== address) {
					let further = group.further.get(blockNo);
					if (further === undefined) {
						further = new Set();
						group.further.set(blockNo, further);
					}
					further.add(address);
				}
				if (blockNo <= group.previous) this.#outOfOrder += 1;
				group.previous = blockNo;
			}
			#addData(block, familyId, address, data) {
				if (data.length === 0) return ok(undefined);
				if (this.#arenaWriteOffset + data.length > this.#arena.length) return err({
					kind: "limit",
					boundary: "file-size",
					message: `block ${String(block)}: payload bytes exceed ${String(UF2_DATA_BYTES)} per complete block of the admitted file size`
				});
				const run = this.#runs.at(-1);
				if (run !== undefined && run.familyId === familyId && run.address + run.length === address) {
					run.length += data.length;
					run.sourceCount += 1;
					run.lastSource = block;
				} else this.#runs.push({
					familyId,
					address,
					offset: this.#arenaWriteOffset,
					length: data.length,
					sourceCount: 1,
					firstSource: block,
					lastSource: block
				});
				this.#arena.set(data, this.#arenaWriteOffset);
				this.#arenaWriteOffset += data.length;
				return ok(undefined);
			}
			/** Limitations that leave coverage unknown, then facts that do not. */
			#limitations(numbering) {
				const unknown = [];
				const known = [];
				for (const group of this.#groups.values()) if (group.onlyRp2350Workarounds) {
					known.push("RP2350-E10 workaround blocks deliberately declare block 0 of 2 but are complete on their own; raw blocks and their payload regions are retained.");
					break;
				}
				if (this.#blockLength > 0) unknown.push(`UF2 file ends with ${String(this.#blockLength)} bytes after its last complete 512-byte block; the file may be truncated.`);
				if (this.#firstInvalid !== undefined) unknown.push(`${String(this.#invalid)} UF2 block(s) are invalid and were excluded; the first is block ${String(this.#firstInvalid.block)} at byte offset ${String(this.#firstInvalid.block * 512)}: ${this.#firstInvalid.reason}.`);
				if (numbering.missing > 0) unknown.push(`UF2 numbering declares ${String(numbering.missing)} block(s) that are absent: ${describeBoundedList(numbering.absent, "; ")}.`);
				if (numbering.ambiguous.items.length + numbering.ambiguous.omitted > 0) unknown.push(`UF2 numbering cannot show that every copy of a block sequence is complete: ${describeBoundedList(numbering.ambiguous, "; ")}.`);
				if (this.#outOfRange > 0) unknown.push(`${String(this.#outOfRange)} UF2 block(s) have a block number at or above their block count, so their numbering cannot establish completeness.`);
				if (this.#fileContainer > 0) unknown.push(`${String(this.#fileContainer)} UF2 block(s) belong to file containers (flag 0x1000); their files were not reconstructed.`);
				if (this.#notMainFlash > 0) known.push(`${String(this.#notMainFlash)} UF2 block(s) are flagged not main flash (flag 0x1); their ${String(this.#notMainFlashBytes)} payload bytes are in no region.`);
				if (this.#md5 > 0 || this.#extensionTags > 0) known.push(`${String(this.#md5)} UF2 block(s) declare an MD5 flash region (flag 0x4000) and ${String(this.#extensionTags)} declare extension tags (flag 0x8000); both are counted, not decoded or verified.`);
				return {
					unknown,
					known
				};
			}
			#metadata(regions, duplicateBytes, numbering) {
				return {
					kind: "uf2",
					block_count: this.#blockCount,
					trailing_bytes: this.#blockLength,
					invalid_block_count: this.#invalid,
					flash_block_count: this.#flash,
					not_main_flash_block_count: this.#notMainFlash,
					file_container_block_count: this.#fileContainer,
					md5_block_count: this.#md5,
					extension_tag_block_count: this.#extensionTags,
					family_count: this.#families.size,
					family_name_registry: UF2_FAMILY_REGISTRY,
					numbering_group_count: this.#groups.size,
					missing_block_count: numbering.missing,
					ambiguous_numbering_group_count: numbering.ambiguous.items.length + numbering.ambiguous.omitted,
					repeated_block_count: this.#repeated,
					out_of_order_block_count: this.#outOfOrder,
					block_number_out_of_range_count: this.#outOfRange,
					region_count: regions.length,
					data_bytes: regions.reduce((sum, region) => sum + region.bytes.length, 0),
					duplicate_bytes: duplicateBytes
				};
			}
		};
		blockSpan = (run) => run.firstSource === run.lastSource ? `block ${String(run.firstSource)}` : `blocks ${String(run.firstSource)}-${String(run.lastSource)}`;
		conflict = ({ address, writer, run, existing, incoming }) => ({
			kind: "malformed",
			message: `${familyText(run.familyId)} address ${hexWord(address)} is written with different values by ${blockSpan(writer)} (0x${byteToHex(existing)}) and ${blockSpan(run)} (0x${byteToHex(incoming)})`
		});
	})))();
}

// dist/domain/megaDriveRom.js
var MEGA_DRIVE_MAX_ROM_BYTES, MEGA_DRIVE_SMD_HEADER_BYTES, MEGA_DRIVE_SMD_BLOCK_BYTES, MEGA_DRIVE_MAX_SMD_BLOCKS, VECTOR_BYTES, HEADER_BYTES, MIN_IMAGE_BYTES, CHECKSUM_START, SEGA, TEXT_FIELDS, CHECKSUM_OFFSET, ROM_START_OFFSET, ROM_END_OFFSET, RAM_START_OFFSET, RAM_END_OFFSET, EXTERNAL_RAM, SYSTEM_OFFSET, SMD_MARK_OFFSET, SMD_MARK, SMD_SPLIT_FOLLOWS, DEVICE_LETTERS, REGION_LETTERS, M68000_ADDRESS_MASK, WORK_RAM_BYTES, WORK_RAM_MIRROR_START, WORK_RAM_MIRROR_END, busAddress, busRange, busOrdered, busRangeWithin, addressesWorkRam, addressesRom, EXTERNAL_RAM_TYPES, hasSegaAt, SMD_ODD_HALF, SMD_EVEN_HALF, smdSegaFileOffset, LAYOUT_PROBE_BYTES, smdBlockCount, romByteLimit, smdBlockLimit, fileLimitFailure, megaDriveFileCeiling, ceilingBeforeHeader, plausibleSmd, smdSegaAgrees, recognizeMegaDriveRom, megaDriveWordSum, vectorName, textField$1, deviceLetters, deinterleaveSmd, parseMegaDriveImage, decodeMegaDriveRom, createMegaDriveRomDecoder, concatBytes, copyBytes, RetainingMegaDriveDecoder;
function init_megaDriveRom() {
	return (init_megaDriveRom = __esmMin((() => {
		init_byteToHex();
		init_binaryContainer();
		init_result();
		MEGA_DRIVE_MAX_ROM_BYTES = 8 * 1024 * 1024;
		MEGA_DRIVE_SMD_HEADER_BYTES = 512;
		MEGA_DRIVE_SMD_BLOCK_BYTES = 16 * 1024;
		MEGA_DRIVE_MAX_SMD_BLOCKS = 512;
		VECTOR_BYTES = 256;
		HEADER_BYTES = 256;
		MIN_IMAGE_BYTES = VECTOR_BYTES + HEADER_BYTES;
		CHECKSUM_START = 512;
		SEGA = [
			83,
			69,
			71,
			65
		];
		TEXT_FIELDS = {
			system: {
				offset: 256,
				length: 16,
				label: "system type"
			},
			copyright: {
				offset: 272,
				length: 16,
				label: "copyright"
			},
			domesticTitle: {
				offset: 288,
				length: 48,
				label: "domestic title"
			},
			overseasTitle: {
				offset: 336,
				length: 48,
				label: "overseas title"
			},
			serial: {
				offset: 384,
				length: 12,
				label: "serial"
			},
			revision: {
				offset: 396,
				length: 2,
				label: "revision"
			},
			deviceSupport: {
				offset: 400,
				length: 16,
				label: "device support"
			},
			modem: {
				offset: 444,
				length: 12,
				label: "modem"
			},
			memo: {
				offset: 456,
				length: 40,
				label: "memo"
			},
			region: {
				offset: 496,
				length: 16,
				label: "region"
			}
		};
		CHECKSUM_OFFSET = 398;
		ROM_START_OFFSET = 416;
		ROM_END_OFFSET = 420;
		RAM_START_OFFSET = 424;
		RAM_END_OFFSET = 428;
		EXTERNAL_RAM = {
			offset: 432,
			length: 12,
			marker: [82, 65],
			typeOffset: 2,
			startOffset: 4,
			endOffset: 8
		};
		SYSTEM_OFFSET = TEXT_FIELDS.system.offset;
		SMD_MARK_OFFSET = 8;
		SMD_MARK = [170, 187];
		SMD_SPLIT_FOLLOWS = 64;
		DEVICE_LETTERS = new Set([
			"J",
			"6",
			"0",
			"4",
			"K",
			"P",
			"B",
			"F",
			"L",
			"M",
			"C",
			"R",
			"T",
			"V",
			"S"
		]);
		REGION_LETTERS = new Set([
			"J",
			"U",
			"E",
			"A",
			"B"
		]);
		M68000_ADDRESS_MASK = 0xffffff;
		WORK_RAM_BYTES = 65536;
		WORK_RAM_MIRROR_START = 0xe00000;
		WORK_RAM_MIRROR_END = 0xffffff;
		busAddress = (declared) => (declared & M68000_ADDRESS_MASK) >>> 0;
		busRange = (start, end) => ({
			start,
			end,
			bus_start: busAddress(start),
			bus_end: busAddress(end)
		});
		busOrdered = (start, end) => busAddress(end) >= busAddress(start);
		busRangeWithin = (start, end, outer) => {
			return busOrdered(start, end) && busAddress(start) >= outer.start && busAddress(end) <= outer.end;
		};
		addressesWorkRam = (start, end) => busRangeWithin(start, end, {
			start: WORK_RAM_MIRROR_START,
			end: WORK_RAM_MIRROR_END
		}) && busAddress(end) - busAddress(start) + 1 <= WORK_RAM_BYTES;
		addressesRom = (address, romStart, romEnd) => busRangeWithin(address, address, {
			start: busAddress(romStart),
			end: busAddress(romEnd)
		});
		EXTERNAL_RAM_TYPES = {
			160: {
				access: "word",
				battery: false
			},
			176: {
				access: "byte-even",
				battery: false
			},
			184: {
				access: "byte-odd",
				battery: false
			},
			224: {
				access: "word",
				battery: true
			},
			240: {
				access: "byte-even",
				battery: true
			},
			248: {
				access: "byte-odd",
				battery: true
			}
		};
		hasSegaAt = (bytes, offset) => offset >= 0 && offset + SEGA.length <= bytes.length && SEGA.every((byte, index) => bytes[offset + index] === byte);
		SMD_ODD_HALF = 0;
		SMD_EVEN_HALF = MEGA_DRIVE_SMD_BLOCK_BYTES / 2;
		smdSegaFileOffset = (imageOffset) => {
			const block = Math.floor(imageOffset / MEGA_DRIVE_SMD_BLOCK_BYTES);
			const within = imageOffset % MEGA_DRIVE_SMD_BLOCK_BYTES;
			const pair = Math.floor(within / 2);
			const odd = (within & 1) === 1;
			const blockOffset = (odd ? SMD_ODD_HALF : SMD_EVEN_HALF) + pair;
			return 512 + block * MEGA_DRIVE_SMD_BLOCK_BYTES + blockOffset;
		};
		LAYOUT_PROBE_BYTES = smdSegaFileOffset(SYSTEM_OFFSET + 3) + 1;
		smdBlockCount = (fileBytes) => {
			if (!Number.isSafeInteger(fileBytes) || fileBytes < 512 + 16384) return undefined;
			const body = fileBytes - 512;
			if (body % 16384 !== 0) return undefined;
			const blocks = body / MEGA_DRIVE_SMD_BLOCK_BYTES;
			return blocks >= 1 ? blocks : undefined;
		};
		romByteLimit = (fileBytes) => ({
			ceiling: "rom-bytes",
			message: `file is ${String(fileBytes)} bytes, exceeding the fixed ${String(MEGA_DRIVE_MAX_ROM_BYTES)}-byte Mega Drive ROM ceiling`
		});
		smdBlockLimit = (blocks) => ({
			ceiling: "smd-blocks",
			message: `SMD image declares ${String(blocks)} blocks, exceeding the fixed ${String(512)}-block ceiling`
		});
		fileLimitFailure = (ceiling) => ({
			kind: "limit",
			boundary: "file-size",
			ceiling: ceiling.ceiling,
			message: ceiling.message
		});
		megaDriveFileCeiling = (fileBytes, layout) => {
			if (!Number.isSafeInteger(fileBytes) || fileBytes < 0) return {
				ceiling: "rom-bytes",
				message: `file size ${String(fileBytes)} is not a byte count`
			};
			if (layout === "plain") {
				if (fileBytes <= 8388608) return undefined;
				return romByteLimit(fileBytes);
			}
			if (layout === "smd") {
				const blocks = smdBlockCount(fileBytes);
				if (blocks !== undefined && blocks <= 512) return undefined;
				if (blocks !== undefined) return smdBlockLimit(blocks);
				return romByteLimit(fileBytes);
			}
			if (fileBytes <= 8388608) return undefined;
			const blocks = smdBlockCount(fileBytes);
			if (blocks !== undefined && blocks > 512) return smdBlockLimit(blocks);
			return romByteLimit(fileBytes);
		};
		ceilingBeforeHeader = (fileBytes) => {
			const ceiling = megaDriveFileCeiling(fileBytes);
			if (ceiling === undefined) return undefined;
			const blocks = smdBlockCount(fileBytes);
			if (ceiling.ceiling === "rom-bytes" && blocks !== undefined && blocks <= 512) return undefined;
			return ceiling;
		};
		plausibleSmd = (prefix, fileSize) => {
			if (prefix.length < SMD_MARK_OFFSET + 2) return false;
			if (prefix[SMD_MARK_OFFSET] !== SMD_MARK[0] || prefix[SMD_MARK_OFFSET + 1] !== SMD_MARK[1]) return false;
			const blocks = smdBlockCount(fileSize);
			if (blocks === undefined) return false;
			return prefix[0] === (blocks & 255);
		};
		smdSegaAgrees = (prefix) => {
			let seen = 0;
			for (let index = 0; index < SEGA.length; index += 1) {
				const fileOffset = smdSegaFileOffset(SYSTEM_OFFSET + index);
				if (fileOffset >= prefix.length) continue;
				if (prefix[fileOffset] !== SEGA[index]) return false;
				seen += 1;
			}
			const oddE = smdSegaFileOffset(SYSTEM_OFFSET + 1);
			const oddA = smdSegaFileOffset(SYSTEM_OFFSET + 3);
			return seen > 0 && oddE < prefix.length && oddA < prefix.length;
		};
		recognizeMegaDriveRom = (prefix, fileSize) => {
			if (hasSegaAt(prefix, SYSTEM_OFFSET) && Number.isSafeInteger(fileSize) && fileSize >= prefix.length) return "plain";
			if (!plausibleSmd(prefix, fileSize) || !smdSegaAgrees(prefix)) return undefined;
			return "smd";
		};
		megaDriveWordSum = (image, romEnd) => {
			if (!Number.isInteger(romEnd) || romEnd < CHECKSUM_START) return {
				computed: 0,
				summedBytes: 0,
				empty: true,
				bounded: false
			};
			const lastAvailable = image.length - 1;
			const last = romEnd < lastAvailable ? romEnd : lastAvailable;
			let computed = 0;
			let summedBytes = 0;
			for (let offset = CHECKSUM_START; offset + 1 <= last; offset += 2) {
				computed = computed + ((image[offset] ?? 0) << 8 | (image[offset + 1] ?? 0)) & 65535;
				summedBytes += 2;
			}
			return {
				computed,
				summedBytes,
				empty: false,
				bounded: romEnd > lastAvailable
			};
		};
		vectorName = (index) => {
			if (index === 0) return "initial_ssp";
			if (index === 1) return "reset_pc";
			if (index === 2) return "bus_error";
			if (index === 3) return "address_error";
			if (index === 4) return "illegal_instruction";
			if (index === 5) return "zero_divide";
			if (index === 6) return "chk";
			if (index === 7) return "trapv";
			if (index === 8) return "privilege_violation";
			if (index === 9) return "trace";
			if (index === 10) return "line_1010";
			if (index === 11) return "line_1111";
			if (index === 15) return "uninitialized_interrupt";
			if (index === 24) return "spurious_interrupt";
			if (index >= 25 && index <= 31) return `interrupt_level_${String(index - 24)}`;
			if (index >= 32 && index <= 47) return `trap_${String(index - 32)}`;
			return "reserved";
		};
		textField$1 = (bytes) => {
			let end = bytes.length;
			while (end > 0 && bytes[end - 1] === 32) end -= 1;
			let text = "";
			let unprintable = false;
			for (let index = 0; index < end; index += 1) {
				const byte = bytes[index] ?? 0;
				if (byte === 32) text += " ";
				else if (byte >= 33 && byte <= 126) text += String.fromCharCode(byte);
				else {
					text += "?";
					unprintable = true;
				}
			}
			return {
				text,
				raw_hex: hexBytes$1(bytes),
				unprintable
			};
		};
		deviceLetters = (bytes) => {
			const devices = [];
			let unknown = "";
			for (const byte of bytes) {
				if (byte === 32) continue;
				const printable = byte >= 33 && byte <= 126;
				const char = printable ? String.fromCharCode(byte) : "?";
				if (printable && DEVICE_LETTERS.has(char)) devices.push(char);
				else unknown += char;
			}
			return {
				devices,
				unknown
			};
		};
		deinterleaveSmd = (file) => {
			const blocks = smdBlockCount(file.length);
			if (blocks === undefined) return undefined;
			const image = new Uint8Array(blocks * MEGA_DRIVE_SMD_BLOCK_BYTES);
			const pairs = MEGA_DRIVE_SMD_BLOCK_BYTES / 2;
			for (let block = 0; block < blocks; block += 1) {
				const src = 512 + block * MEGA_DRIVE_SMD_BLOCK_BYTES;
				const dst = block * MEGA_DRIVE_SMD_BLOCK_BYTES;
				for (let pair = 0; pair < pairs; pair += 1) {
					image[dst + pair * 2] = file[src + SMD_EVEN_HALF + pair] ?? 0;
					image[dst + pair * 2 + 1] = file[src + SMD_ODD_HALF + pair] ?? 0;
				}
			}
			return image;
		};
		parseMegaDriveImage = (image, layout, smd) => {
			if (image.length < MIN_IMAGE_BYTES) return err({
				kind: "truncated",
				message: `the image is ${String(image.length)} bytes, shorter than the ${String(MIN_IMAGE_BYTES)}-byte vector table and header`,
				extent: {
					availableBytes: image.length,
					requiredBytes: MIN_IMAGE_BYTES
				}
			});
			if (!hasSegaAt(image, SYSTEM_OFFSET)) return err({
				kind: "malformed",
				message: "system type at 0x100 does not begin with SEGA"
			});
			const limitations = [];
			const note = (message) => {
				limitations.push(message);
			};
			const fieldBytes = (name) => {
				const { offset, length } = TEXT_FIELDS[name];
				return image.subarray(offset, offset + length);
			};
			const readText = (name) => {
				const decoded = textField$1(fieldBytes(name));
				if (decoded.unprintable) note(`The ${TEXT_FIELDS[name].label} field contains bytes outside printable ASCII; raw_hex keeps them and text shows ? for each one.`);
				return {
					text: decoded.text,
					raw_hex: decoded.raw_hex
				};
			};
			const system = readText("system");
			let systemKind;
			if (system.text.includes("32X")) {
				systemKind = "32x";
				note("The system string names 32X; 32X structures are not decoded.");
			} else if (system.text.includes("MEGA-CD") || system.text.includes("CD")) {
				systemKind = "sega-cd";
				note("The system string names Sega CD; disc structures are not decoded.");
			} else if (system.text === "SEGA GENESIS") systemKind = "genesis";
			else if (system.text === "SEGA MEGA DRIVE") systemKind = "mega-drive";
			else systemKind = "other";
			const copyright = readText("copyright");
			const domesticTitle = readText("domesticTitle");
			const overseasTitle = readText("overseasTitle");
			const serial = readText("serial");
			const revision = readText("revision");
			const deviceSupport = readText("deviceSupport");
			const devices = deviceLetters(fieldBytes("deviceSupport"));
			if (devices.unknown.length > 0) note(`Device support includes characters outside the known set (${devices.unknown}).`);
			const region = readText("region");
			const regionCharacters = [];
			for (let index = 0; index < region.text.length; index += 1) regionCharacters.push(region.text.charAt(index));
			const lettersOnly = region.text.length > 0 && regionCharacters.every((char) => REGION_LETTERS.has(char));
			const hexDigit = /^[0-9A-Fa-f]$/u.test(region.text);
			let regionStyle;
			let regionMask = null;
			if (region.text.length === 0) regionStyle = "empty";
			else if (lettersOnly && hexDigit) {
				regionStyle = "ambiguous";
				regionMask = Number.parseInt(region.text, 16);
				note(`The region field ${region.text} reads either as the classic region letter ${region.text} or as the region mask 0x${regionMask.toString(16)}; the header does not say which form it uses.`);
			} else if (lettersOnly) regionStyle = "letters";
			else if (hexDigit) {
				regionStyle = "hex";
				regionMask = Number.parseInt(region.text, 16);
			} else regionStyle = "other";
			const modem = readText("modem");
			const memo = readText("memo");
			const romStart = readUint32At(image, ROM_START_OFFSET, false);
			const romEnd = readUint32At(image, ROM_END_OFFSET, false);
			const ramStart = readUint32At(image, RAM_START_OFFSET, false);
			const ramEnd = readUint32At(image, RAM_END_OFFSET, false);
			const romBusStart = busAddress(romStart);
			const romBusEnd = busAddress(romEnd);
			const romOrdered = busOrdered(romStart, romEnd);
			if (!romOrdered) note(`Declared ROM end 0x${romEnd.toString(16)} is before ROM start 0x${romStart.toString(16)}.`);
			else {
				const declared = BigInt(romBusEnd) - BigInt(romBusStart) + 1n;
				const imageBytes = BigInt(image.length);
				if (declared > imageBytes) note(`Declared ROM range 0x${romStart.toString(16)}-0x${romEnd.toString(16)} is ${declared.toString()} bytes, longer than the ${imageBytes.toString()}-byte image.`);
				else if (declared < imageBytes) note(`The image is ${imageBytes.toString()} bytes and the declared ROM range covers ${declared.toString()} bytes; bytes after that range stay in program.bin.`);
			}
			if (romBusStart !== 0) note(`Declared ROM start is 0x${romStart.toString(16)}; file offset 0 is mapped at that address, and the checksum still sums image offset 0x200.`);
			if (!busOrdered(ramStart, ramEnd)) note(`Declared RAM end 0x${ramEnd.toString(16)} is before RAM start 0x${ramStart.toString(16)}.`);
			else if (!addressesWorkRam(ramStart, ramEnd)) note(`Declared RAM range 0x${ramStart.toString(16)}-0x${ramEnd.toString(16)} is not within the 64 KiB work RAM, which the 68000's 24-bit bus mirrors through 0x${WORK_RAM_MIRROR_START.toString(16)}-0x${WORK_RAM_MIRROR_END.toString(16)}.`);
			const externalRaw = image.subarray(EXTERNAL_RAM.offset, EXTERNAL_RAM.offset + EXTERNAL_RAM.length);
			const externalPresent = externalRaw[0] === EXTERNAL_RAM.marker[0] && externalRaw[1] === EXTERNAL_RAM.marker[1];
			const externalType = externalRaw[EXTERNAL_RAM.typeOffset] ?? 0;
			const knownExternal = EXTERNAL_RAM_TYPES[externalType];
			const externalStart = readUint32At(externalRaw, EXTERNAL_RAM.startOffset, false);
			const externalEnd = readUint32At(externalRaw, EXTERNAL_RAM.endOffset, false);
			if (externalPresent && knownExternal === undefined) note(`External RAM type byte 0x${externalType.toString(16)} is not a known access and battery value.`);
			if (externalPresent && !busOrdered(externalStart, externalEnd)) note(`External RAM end 0x${externalEnd.toString(16)} is before its start 0x${externalStart.toString(16)}.`);
			const summed = megaDriveWordSum(image, romBusEnd);
			if (summed.empty) note(`Declared ROM end 0x${romEnd.toString(16)} is below 0x200, so the checksum window is empty and the computed sum is 0.`);
			else if (summed.bounded) note(`Declared ROM end 0x${romEnd.toString(16)} is past the image; the checksum sums the ${String(summed.summedBytes)} bytes present from 0x200.`);
			const declaredChecksum = readUint16At(image, CHECKSUM_OFFSET, false);
			if (declaredChecksum !== summed.computed) note(`Declared checksum 0x${declaredChecksum.toString(16)} does not match the computed word sum 0x${summed.computed.toString(16)}.`);
			const vectors = Array.from({ length: 64 }, (_, index) => ({
				index,
				name: vectorName(index),
				value: readUint32At(image, index * 4, false)
			}));
			const initialSsp = vectors[0]?.value ?? 0;
			const resetPc = vectors[1]?.value ?? 0;
			if (resetPc % 2 !== 0) note(`Reset PC 0x${resetPc.toString(16)} is odd; a 68000 fetches instructions from even addresses.`);
			if (romOrdered && !addressesRom(resetPc, romStart, romEnd)) note(`Reset PC 0x${resetPc.toString(16)} lies outside the declared ROM range 0x${romStart.toString(16)}-0x${romEnd.toString(16)}.`);
			if (smd !== undefined && (smd.splitFlag & SMD_SPLIT_FOLLOWS) !== 0) note(`SMD copier header byte 2 is 0x${smd.splitFlag.toString(16)}, so more split parts follow; the file is still read as one image.`);
			const metadata = {
				kind: "mega-drive-rom",
				layout,
				system_kind: systemKind,
				system,
				copyright,
				domestic_title: domesticTitle,
				overseas_title: overseasTitle,
				serial,
				revision,
				device_support: deviceSupport,
				devices: devices.devices,
				unknown_device_characters: devices.unknown,
				region,
				region_characters: regionCharacters,
				region_style: regionStyle,
				region_mask: regionMask,
				modem,
				memo,
				initial_ssp: initialSsp,
				reset_pc: resetPc,
				reset_pc_bus: busAddress(resetPc),
				vectors,
				checksum: {
					declared: declaredChecksum,
					computed: summed.computed,
					matches: declaredChecksum === summed.computed,
					summed_bytes: summed.summedBytes
				},
				rom: busRange(romStart, romEnd),
				ram: busRange(ramStart, ramEnd),
				external_ram: {
					present: externalPresent,
					raw_hex: hexBytes$1(externalRaw),
					type: externalPresent ? externalType : null,
					battery_backed: externalPresent ? knownExternal?.battery ?? null : null,
					access: externalPresent ? knownExternal?.access ?? null : null,
					start: externalPresent ? externalStart : null,
					end: externalPresent ? externalEnd : null
				},
				image_bytes: image.length,
				smd_blocks: smd?.blocks ?? null
			};
			const buildRegion = (role, imageOffset, bytes) => ({
				path: `${role}.bin`,
				fileOffset: layout === "plain" ? imageOffset : null,
				metadata: {
					kind: "mega-drive-rom-entry",
					role,
					image_offset: imageOffset
				},
				bytes
			});
			return ok({
				metadata,
				limitations,
				complete: limitations.length === 0,
				regions: [
					buildRegion("vectors", 0, image.subarray(0, VECTOR_BYTES)),
					buildRegion("header", SYSTEM_OFFSET, image.subarray(SYSTEM_OFFSET, MIN_IMAGE_BYTES)),
					buildRegion("program", 0, image)
				]
			});
		};
		decodeMegaDriveRom = (bytes) => {
			const layout = recognizeMegaDriveRom(bytes, bytes.length);
			if (layout === undefined) return err({
				kind: "malformed",
				message: "file is not a Mega Drive ROM or an SMD dump"
			});
			const ceiling = megaDriveFileCeiling(bytes.length, layout);
			if (ceiling !== undefined) return err(fileLimitFailure(ceiling));
			if (layout === "plain") return parseMegaDriveImage(bytes, "plain");
			const image = deinterleaveSmd(bytes);
			if (image === undefined) return err({
				kind: "malformed",
				message: "SMD blocks do not fill the file"
			});
			return parseMegaDriveImage(image, "smd", {
				blocks: image.length / MEGA_DRIVE_SMD_BLOCK_BYTES,
				splitFlag: bytes[2] ?? 0
			});
		};
		createMegaDriveRomDecoder = (fileBytes) => {
			const ceiling = ceilingBeforeHeader(fileBytes);
			if (ceiling !== undefined) return err(fileLimitFailure(ceiling));
			return ok(new RetainingMegaDriveDecoder(fileBytes));
		};
		concatBytes = (left, right) => {
			const merged = new Uint8Array(left.length + right.length);
			merged.set(left, 0);
			merged.set(right, left.length);
			return merged;
		};
		copyBytes = (bytes) => {
			const copy = new Uint8Array(bytes.length);
			copy.set(bytes);
			return copy;
		};
		RetainingMegaDriveDecoder = class {
			#fileBytes;
			/** Present once the layout ceiling admits the file. */
			#bytes;
			#length = 0;
			/** Header bytes held until an over-8 MiB file is confirmed as SMD. */
			#pending = new Uint8Array(0);
			#failure;
			constructor(fileBytes) {
				this.#fileBytes = fileBytes;
				if (fileBytes <= 8388608) this.#bytes = new Uint8Array(fileBytes);
			}
			write(chunk) {
				if (this.#failure !== undefined) return err(this.#failure);
				if (this.#bytes === undefined) return this.#writeBeforeLayout(chunk);
				return this.#writeAdmitted(chunk);
			}
			finish() {
				if (this.#failure !== undefined) return err(this.#failure);
				if (this.#bytes === undefined) {
					const ceiling = megaDriveFileCeiling(this.#fileBytes, "plain");
					if (ceiling !== undefined) return err(fileLimitFailure(ceiling));
					return decodeMegaDriveRom(this.#pending);
				}
				return decodeMegaDriveRom(this.#bytes.subarray(0, this.#length));
			}
			#writeAdmitted(chunk) {
				const bytes = this.#bytes;
				if (bytes === undefined || this.#length + chunk.length > bytes.length) return err({
					kind: "limit",
					boundary: "file-size",
					message: "file grew beyond its admitted size while being read"
				});
				bytes.set(chunk, this.#length);
				this.#length += chunk.length;
				return ok(undefined);
			}
			/**
			* Above 8 MiB, keep only a header probe until the layout is SMD. A plain
			* image is the ROM byte ceiling and its body is not buffered.
			*/
			#writeBeforeLayout(chunk) {
				if (this.#pending.length + chunk.length > this.#fileBytes) return err({
					kind: "limit",
					boundary: "file-size",
					message: "file grew beyond its admitted size while being read"
				});
				const incoming = this.#pending.length === 0 ? chunk : concatBytes(this.#pending, chunk);
				if (incoming.length < LAYOUT_PROBE_BYTES) {
					this.#pending = incoming === chunk ? copyBytes(chunk) : incoming;
					return ok(undefined);
				}
				const layout = recognizeMegaDriveRom(incoming.subarray(0, LAYOUT_PROBE_BYTES), this.#fileBytes);
				const ceiling = megaDriveFileCeiling(this.#fileBytes, layout === "smd" ? "smd" : "plain");
				if (ceiling !== undefined) {
					this.#pending = new Uint8Array(0);
					this.#failure = fileLimitFailure(ceiling);
					return err(this.#failure);
				}
				this.#bytes = new Uint8Array(this.#fileBytes);
				this.#bytes.set(incoming);
				this.#length = incoming.length;
				this.#pending = new Uint8Array(0);
				return ok(undefined);
			}
		};
	})))();
}

// dist/domain/gameBoyRomHeader.js
var GAME_BOY_FORMAT, GAME_BOY_HEADER_OFFSET, GAME_BOY_HEADER_END, GAME_BOY_LOGO_OFFSET, GAME_BOY_LOGO_BYTES, GAME_BOY_LOGO_TOP_HALF_BYTES, GAME_BOY_RECOGNITION_BYTES, GAME_BOY_FIELD, LOGO_SHA256$1, LOGO_TOP_HALF_SHA256, GAME_BOY_HEADER_ENTRY, GAME_BOY_PROGRAM_ENTRY, CARTRIDGE_TYPES, RAM_BYTES, MAX_ROM_SIZE_CODE, SPECIAL_ROM_BYTES, testLogos$1, testTopHalves, registerGameBoyTestLogo, hex$2, logoStatus, truncatedHeader$1, gameBoyRomRecognition, gameBoyHeaderChecksum, addGameBoyGlobalChecksum, entryJumpTarget, cgbMode, manufacturerCode, gameBoyRomRegions, parseGameBoyRom;
function init_gameBoyRomHeader() {
	return (init_gameBoyRomHeader = __esmMin((() => {
		init_printableAscii();
		init_byteToHex();
		init_binaryContainer();
		init_sha256Hex();
		init_parseFailure();
		GAME_BOY_FORMAT = "game-boy-rom";
		GAME_BOY_HEADER_OFFSET = 256;
		GAME_BOY_HEADER_END = 336;
		GAME_BOY_LOGO_OFFSET = 260;
		GAME_BOY_LOGO_BYTES = 48;
		GAME_BOY_LOGO_TOP_HALF_BYTES = 24;
		GAME_BOY_RECOGNITION_BYTES = 260 + 24;
		GAME_BOY_FIELD = {
			title: [308, 324],
			manufacturerCode: [319, 323],
			cgbFlag: 323,
			newLicensee: [324, 326],
			sgbFlag: 326,
			cartridgeType: 327,
			romSize: 328,
			ramSize: 329,
			destination: 330,
			oldLicensee: 331,
			version: 332,
			headerChecksum: 333,
			globalChecksum: 334
		};
		LOGO_SHA256$1 = "daf4cabdc852baa0291849203f0b41fd0b4ecd58e0d7aff4a509f5de4d7f9a2e";
		LOGO_TOP_HALF_SHA256 = "bb66a9cb4abb502bbc966828af0f70be5e61cb9eeb5e5ae37f78b0c6660e1b08";
		GAME_BOY_HEADER_ENTRY = "header.bin";
		GAME_BOY_PROGRAM_ENTRY = "program.bin";
		CARTRIDGE_TYPES = {
			0: ["none"],
			1: ["mbc1"],
			2: ["mbc1", "ram"],
			3: [
				"mbc1",
				"ram",
				"battery"
			],
			5: ["mbc2"],
			6: ["mbc2", "battery"],
			8: ["none", "ram"],
			9: [
				"none",
				"ram",
				"battery"
			],
			11: ["mmm01"],
			12: ["mmm01", "ram"],
			13: [
				"mmm01",
				"ram",
				"battery"
			],
			15: [
				"mbc3",
				"timer",
				"battery"
			],
			16: [
				"mbc3",
				"timer",
				"ram",
				"battery"
			],
			17: ["mbc3"],
			18: ["mbc3", "ram"],
			19: [
				"mbc3",
				"ram",
				"battery"
			],
			21: ["mbc4"],
			22: ["mbc4", "ram"],
			23: [
				"mbc4",
				"ram",
				"battery"
			],
			25: ["mbc5"],
			26: ["mbc5", "ram"],
			27: [
				"mbc5",
				"ram",
				"battery"
			],
			28: ["mbc5", "rumble"],
			29: [
				"mbc5",
				"rumble",
				"ram"
			],
			30: [
				"mbc5",
				"rumble",
				"ram",
				"battery"
			],
			32: ["mbc6"],
			34: [
				"mbc7",
				"sensor",
				"rumble",
				"ram",
				"battery"
			],
			252: ["pocket-camera"],
			253: ["tama5"],
			254: ["huc3"],
			255: [
				"huc1",
				"ram",
				"battery"
			]
		};
		RAM_BYTES = {
			0: 0,
			1: 2 * 1024,
			2: 8 * 1024,
			3: 32 * 1024,
			4: 128 * 1024,
			5: 64 * 1024
		};
		MAX_ROM_SIZE_CODE = 8;
		SPECIAL_ROM_BYTES = {
			82: 72 * 16 * 1024,
			83: 80 * 16 * 1024,
			84: 96 * 16 * 1024
		};
		testLogos$1 = new Set();
		testTopHalves = new Set();
		registerGameBoyTestLogo = (logo) => {
			if (logo.length !== 48) throw new Error(`test logo must be ${String(48)} bytes`);
			const full = sha256Hex(logo);
			const top = sha256Hex(logo.subarray(0, 24));
			if (full === LOGO_SHA256$1 || top === LOGO_TOP_HALF_SHA256) throw new Error("test logo collides with the published boot logo");
			testLogos$1.add(full);
			testTopHalves.add(top);
		};
		hex$2 = (value, digits) => `0x${value.toString(16).padStart(digits, "0")}`;
		logoStatus = (prefix) => {
			const logo = prefix.subarray(260, 260 + 48);
			if (logo.length === 48) {
				const full = sha256Hex(logo);
				if (full === LOGO_SHA256$1 || testLogos$1.has(full)) return "match";
			}
			const top = sha256Hex(logo.subarray(0, 24));
			return top === LOGO_TOP_HALF_SHA256 || testTopHalves.has(top) ? "top-half" : "mismatch";
		};
		truncatedHeader$1 = (fileSize) => truncatedInput(GAME_BOY_FORMAT, `Game Boy cartridge header ends at ${hex$2(336, 3)}; the file ends at offset ${hex$2(fileSize, 3)}.`, {
			offset: fileSize,
			field: "header",
			extent: {
				availableBytes: fileSize,
				requiredBytes: 336
			}
		});
		gameBoyRomRecognition = (prefix, fileSize) => {
			if (prefix.length < 284) return undefined;
			if (logoStatus(prefix) === "mismatch") return undefined;
			if (fileSize < 336) return {
				state: "refused",
				reason: truncatedHeader$1(fileSize).message.replace(/\.$/u, "")
			};
			return { state: "recognized" };
		};
		gameBoyHeaderChecksum = (header) => {
			let sum = 0;
			for (let offset = 308; offset <= 332; offset++) sum = sum - (header[offset] ?? 0) - 1 & 255;
			return sum;
		};
		addGameBoyGlobalChecksum = (sum, chunk, chunkOffset) => {
			let total = sum;
			for (let index = 0; index < chunk.length; index++) {
				const position = chunkOffset + index;
				if (position === GAME_BOY_FIELD.globalChecksum || position === GAME_BOY_FIELD.globalChecksum + 1) continue;
				total += chunk[index] ?? 0;
			}
			return total & 65535;
		};
		entryJumpTarget = (reader) => {
			const first = reader.u8(256);
			const at = first === 195 ? 256 : first === 0 && reader.u8(256 + 1) === 195 ? 256 + 1 : -1;
			return at < 0 ? null : reader.u16(at + 1);
		};
		cgbMode = (flag) => {
			if (flag === 128) return "compatible";
			if (flag === 192) return "required";
			return (flag & 128) === 0 ? "none" : "other";
		};
		manufacturerCode = (header, cgbFlag) => {
			if ((cgbFlag & 128) === 0) return null;
			const [start, end] = GAME_BOY_FIELD.manufacturerCode;
			const bytes = header.subarray(start, end);
			const code = String.fromCharCode(...bytes);
			return /^[0-9A-Z]{4}$/u.test(code) ? code : null;
		};
		gameBoyRomRegions = (fileSize) => [{
			path: GAME_BOY_HEADER_ENTRY,
			offset: 256,
			length: 336 - 256,
			metadata: {
				kind: "game-boy-rom-entry",
				role: "header"
			}
		}, {
			path: GAME_BOY_PROGRAM_ENTRY,
			offset: 0,
			length: fileSize,
			metadata: {
				kind: "game-boy-rom-entry",
				role: "program"
			}
		}];
		parseGameBoyRom = (header, fileSize, globalSum) => {
			if (fileSize < 336) throw truncatedHeader$1(fileSize);
			if (header.length < 336) throw malformedInput(GAME_BOY_FORMAT, `The header needs ${String(336)} leading bytes; ${String(header.length)} were supplied.`, {
				offset: 0,
				field: "header"
			});
			const limitations = [];
			const reader = BinaryReader$1.fromView(header, true, GAME_BOY_FORMAT);
			const byte = (offset) => reader.u8(offset);
			const nintendoLogo = logoStatus(header);
			if (nintendoLogo === "top-half") limitations.push("Logo bytes 0x11C..0x134 differ from the boot logo. The Game Boy Color boot ROM compares only 0x104..0x11C; the original Game Boy compares all 48 bytes.");
			else if (nintendoLogo === "mismatch") limitations.push("Logo bytes 0x104..0x134 differ from the boot logo the boot ROM compares.");
			const cgbFlag = byte(GAME_BOY_FIELD.cgbFlag);
			const manufacturer = manufacturerCode(header, cgbFlag);
			const [titleStart, titleEnd] = GAME_BOY_FIELD.title;
			const titleSpanEnd = manufacturer !== null ? GAME_BOY_FIELD.manufacturerCode[0] : (cgbFlag & 128) !== 0 ? GAME_BOY_FIELD.cgbFlag : titleEnd;
			const typeByte = byte(GAME_BOY_FIELD.cartridgeType);
			const type = CARTRIDGE_TYPES[typeByte];
			if (type === undefined) limitations.push(`Cartridge type ${hex$2(typeByte, 2)} is outside the documented table, so the mapper is unknown.`);
			const romSizeCode = byte(GAME_BOY_FIELD.romSize);
			const declaredRomBytes = romSizeCode <= MAX_ROM_SIZE_CODE ? 32768 << romSizeCode : SPECIAL_ROM_BYTES[romSizeCode] ?? null;
			if (declaredRomBytes === null) limitations.push(`ROM size code ${hex$2(romSizeCode, 2)} is outside the documented table, so the declared ROM size is unknown.`);
			else if (fileSize < declaredRomBytes) limitations.push(`The header declares ${String(declaredRomBytes)} ROM bytes; the file ends at offset ${hex$2(fileSize, 1)}, ${String(declaredRomBytes - fileSize)} bytes short.`);
			else if (fileSize > declaredRomBytes) limitations.push(`The header declares ${String(declaredRomBytes)} ROM bytes; the ${String(fileSize - declaredRomBytes)} bytes from offset ${hex$2(declaredRomBytes, 1)} to the end of the file are outside it.`);
			const ramSizeCode = byte(GAME_BOY_FIELD.ramSize);
			const declaredRamBytes = RAM_BYTES[ramSizeCode] ?? null;
			if (declaredRamBytes === null) limitations.push(`RAM size code ${hex$2(ramSizeCode, 2)} has no documented size, so the declared RAM size is unknown.`);
			const destinationCode = byte(GAME_BOY_FIELD.destination);
			const oldLicensee = byte(GAME_BOY_FIELD.oldLicensee);
			const sgbFlag = byte(GAME_BOY_FIELD.sgbFlag);
			const declaredHeader = byte(GAME_BOY_FIELD.headerChecksum);
			const computedHeader = gameBoyHeaderChecksum(header);
			if (declaredHeader !== computedHeader) limitations.push(`Declared header checksum ${hex$2(declaredHeader, 2)} differs from computed ${hex$2(computedHeader, 2)} over 0x134..0x14C.`);
			const declaredGlobal = byte(GAME_BOY_FIELD.globalChecksum) << 8 | byte(GAME_BOY_FIELD.globalChecksum + 1);
			const computedGlobal = globalSum & 65535;
			if (declaredGlobal !== computedGlobal) limitations.push(`Declared global checksum ${hex$2(declaredGlobal, 4)} differs from the computed 16-bit sum ${hex$2(computedGlobal, 4)} of the file's bytes outside 0x14E..0x150.`);
			const [licenseeStart, licenseeEnd] = GAME_BOY_FIELD.newLicensee;
			const metadata = {
				kind: "game-boy-rom",
				rom_bytes: fileSize,
				entry_hex: hexBytes$1(header.subarray(256, 260)),
				entry_jump_target: entryJumpTarget(reader),
				nintendo_logo: nintendoLogo,
				title_raw_hex: hexBytes$1(header.subarray(titleStart, titleEnd)),
				title: nulTerminatedPrintableAscii(header.subarray(titleStart, titleSpanEnd)),
				manufacturer_code: manufacturer,
				cgb_flag: cgbFlag,
				cgb: cgbMode(cgbFlag),
				sgb_flag: sgbFlag,
				sgb_supported: sgbFlag === 3 && oldLicensee === 51,
				cartridge_type: typeByte,
				mapper: type?.[0] ?? null,
				features: type === undefined ? [] : type.slice(1),
				rom_size_code: romSizeCode,
				declared_rom_bytes: declaredRomBytes,
				ram_size_code: ramSizeCode,
				declared_ram_bytes: declaredRamBytes,
				destination_code: destinationCode,
				destination: destinationCode === 0 ? "japan" : destinationCode === 1 ? "overseas" : null,
				old_licensee_code: oldLicensee,
				new_licensee_code: printableAscii(header.subarray(licenseeStart, licenseeEnd)),
				version: byte(GAME_BOY_FIELD.version),
				header_checksum: {
					status: declaredHeader === computedHeader ? "match" : "mismatch",
					declared: declaredHeader,
					computed: computedHeader
				},
				global_checksum: {
					status: declaredGlobal === computedGlobal ? "match" : "mismatch",
					declared: declaredGlobal,
					computed: computedGlobal
				}
			};
			return {
				metadata,
				limitations,
				entries: gameBoyRomRegions(fileSize)
			};
		};
	})))();
}

// dist/domain/gbaRomHeader.js
var GBA_FORMAT, GBA_HEADER_BYTES, GBA_MULTIBOOT_HEADER_END, GBA_MULTIBOOT_MAX_BYTES, GBA_FIELD, GBA_FIXED_VALUE, LOGO_SHA256, GBA_HEADER_ENTRY, GBA_PROGRAM_ENTRY, headerReader, isArmBranch, armBranchTarget, branchAt, gbaComplementCheck, testLogos, GBA_LOGO_BYTES, registerGbaTestLogo, logoMatches, hasGbaEntry, hasGbaRomHeader, gbaRomRecognition, gbaRomRegions, GBA_ROM_WINDOW_BYTES, parseGbaRom;
function init_gbaRomHeader() {
	return (init_gbaRomHeader = __esmMin((() => {
		init_byteToHex();
		init_binaryContainer();
		init_sha256Hex();
		init_gameBoyRomHeader();
		init_printableAscii();
		init_parseFailure();
		GBA_FORMAT = "gba-rom";
		GBA_HEADER_BYTES = 192;
		GBA_MULTIBOOT_HEADER_END = 228;
		GBA_MULTIBOOT_MAX_BYTES = 262144;
		GBA_FIELD = {
			entry: 0,
			logo: [4, 160],
			title: [160, 172],
			gameCode: [172, 176],
			makerCode: [176, 178],
			fixedValue: 178,
			unitCode: 179,
			deviceType: 180,
			reserved: [181, 188],
			softwareVersion: 188,
			complement: 189,
			reservedTail: [190, 192],
			ramEntry: 192,
			bootMode: 196,
			slaveId: 197,
			joybusEntry: 224
		};
		GBA_FIXED_VALUE = 150;
		LOGO_SHA256 = "08a0153cfd6b0ea54b938f7d209933fa849da0d56f5a34c481060c9ff2fad818";
		GBA_HEADER_ENTRY = "header.bin";
		GBA_PROGRAM_ENTRY = "program.bin";
		headerReader = (bytes) => BinaryReader$1.fromView(bytes, true, GBA_FORMAT);
		isArmBranch = (word) => word >>> 24 === 234;
		armBranchTarget = (word, at) => {
			if (!isArmBranch(word)) return null;
			const immediate = word & 0xffffff;
			const signed = immediate & 8388608 ? immediate - 16777216 : immediate;
			const target = at + 8 + signed * 4;
			return target >= 0 ? target : null;
		};
		branchAt = (reader, at) => {
			const instruction = reader.u32(at);
			return {
				instruction,
				target_offset: armBranchTarget(instruction, at)
			};
		};
		gbaComplementCheck = (header) => {
			let sum = 0;
			for (let offset = 160; offset <= 188; offset++) sum += header[offset] ?? 0;
			return -(sum + 25) & 255;
		};
		testLogos = new Set();
		GBA_LOGO_BYTES = GBA_FIELD.logo[1] - GBA_FIELD.logo[0];
		registerGbaTestLogo = (logo) => {
			if (logo.length !== GBA_LOGO_BYTES) throw new Error(`test logo must be ${String(GBA_LOGO_BYTES)} bytes`);
			const digest = sha256Hex(logo);
			if (digest === LOGO_SHA256) throw new Error("test logo collides with the published boot logo");
			testLogos.add(digest);
		};
		logoMatches = (header) => {
			const [start, end] = GBA_FIELD.logo;
			const digest = sha256Hex(header.subarray(start, end));
			return digest === LOGO_SHA256 || testLogos.has(digest);
		};
		hasGbaEntry = (prefix) => prefix.length > GBA_FIELD.fixedValue && isArmBranch(headerReader(prefix).u32(GBA_FIELD.entry)) && prefix[GBA_FIELD.fixedValue] === 150;
		hasGbaRomHeader = (prefix) => prefix.length >= 192 && hasGbaEntry(prefix) && (logoMatches(prefix) || gbaComplementCheck(prefix) === prefix[GBA_FIELD.complement]);
		gbaRomRecognition = (prefix, fileSize) => {
			if (fileSize < 192) return hasGbaEntry(prefix) ? {
				state: "refused",
				reason: `GBA cartridge header ends at ${hex$2(192, 2)}; the file ends at offset ${hex$2(fileSize, 2)}`
			} : undefined;
			return hasGbaRomHeader(prefix) ? { state: "recognized" } : undefined;
		};
		gbaRomRegions = (fileSize) => [{
			path: GBA_HEADER_ENTRY,
			offset: 0,
			length: 192,
			metadata: {
				kind: "gba-rom-entry",
				role: "header"
			}
		}, {
			path: GBA_PROGRAM_ENTRY,
			offset: 0,
			length: fileSize,
			metadata: {
				kind: "gba-rom-entry",
				role: "program"
			}
		}];
		GBA_ROM_WINDOW_BYTES = 33554432;
		parseGbaRom = (header, fileSize) => {
			if (fileSize < 192) throw truncatedInput(GBA_FORMAT, `GBA cartridge header ends at ${hex$2(192, 2)}; the file ends at offset ${hex$2(fileSize, 2)}.`, {
				offset: fileSize,
				field: "header",
				extent: {
					availableBytes: fileSize,
					requiredBytes: 192
				}
			});
			const supplied = Math.min(fileSize, 228);
			if (header.length < supplied) throw malformedInput(GBA_FORMAT, `The header needs ${String(supplied)} leading bytes; ${String(header.length)} were supplied.`, {
				offset: 0,
				field: "header"
			});
			const limitations = [];
			const reader = headerReader(header);
			const byte = (offset) => reader.u8(offset);
			const entry = branchAt(reader, GBA_FIELD.entry);
			if (entry.target_offset === null) limitations.push(`The word at 0x00 is ${hex$2(entry.instruction, 8)}, not an ARM branch, so the entry point is unknown.`);
			const logo = logoMatches(header) ? "match" : "mismatch";
			if (logo === "mismatch") limitations.push("Logo bytes 0x04..0xA0 differ from the boot logo the BIOS compares.");
			const fixedValue = byte(GBA_FIELD.fixedValue);
			if (fixedValue !== 150) limitations.push(`The fixed value at 0xB2 is ${hex$2(fixedValue, 2)}, not 0x96.`);
			const declaredComplement = byte(GBA_FIELD.complement);
			const computedComplement = gbaComplementCheck(header);
			if (declaredComplement !== computedComplement) limitations.push(`Declared complement check ${hex$2(declaredComplement, 2)} differs from computed ${hex$2(computedComplement, 2)} over 0xA0..0xBC.`);
			const [reservedStart, reservedEnd] = GBA_FIELD.reserved;
			const [tailStart, tailEnd] = GBA_FIELD.reservedTail;
			const reserved = header.subarray(reservedStart, reservedEnd);
			const tail = header.subarray(tailStart, tailEnd);
			if (![...reserved, ...tail].every((value) => value === 0)) limitations.push(`Reserved header bytes at 0xB5..0xBC are ${hexBytes$1(reserved)} and at 0xBE..0xC0 are ${hexBytes$1(tail)}.`);
			if (fileSize > GBA_ROM_WINDOW_BYTES) limitations.push(`The ${String(fileSize - GBA_ROM_WINDOW_BYTES)} bytes from offset ${hex$2(GBA_ROM_WINDOW_BYTES, 1)} lie past the 32 MiB cartridge window.`);
			const ramEntry = fileSize >= GBA_FIELD.ramEntry + 4 ? branchAt(reader, GBA_FIELD.ramEntry) : undefined;
			const multiboot = fileSize <= 262144 && ramEntry !== undefined && ramEntry.target_offset !== null ? {
				ram_entry: ramEntry,
				boot_mode: fileSize > GBA_FIELD.bootMode ? byte(GBA_FIELD.bootMode) : null,
				slave_id: fileSize > GBA_FIELD.slaveId ? byte(GBA_FIELD.slaveId) : null,
				joybus_entry: fileSize >= 228 ? branchAt(reader, GBA_FIELD.joybusEntry) : null
			} : null;
			if (multiboot !== null && fileSize < 228) limitations.push(`The multiboot fields run to ${hex$2(228, 2)}; the file ends at offset ${hex$2(fileSize, 2)}, so the fields past it are unknown.`);
			const [titleStart, titleEnd] = GBA_FIELD.title;
			const [gameStart, gameEnd] = GBA_FIELD.gameCode;
			const [makerStart, makerEnd] = GBA_FIELD.makerCode;
			const metadata = {
				kind: "gba-rom",
				rom_bytes: fileSize,
				entry,
				nintendo_logo: logo,
				title_raw_hex: hexBytes$1(header.subarray(titleStart, titleEnd)),
				title: nulTerminatedPrintableAscii(header.subarray(titleStart, titleEnd)),
				game_code: printableAscii(header.subarray(gameStart, gameEnd)),
				maker_code: printableAscii(header.subarray(makerStart, makerEnd)),
				fixed_value: fixedValue,
				unit_code: byte(GBA_FIELD.unitCode),
				device_type: byte(GBA_FIELD.deviceType),
				software_version: byte(GBA_FIELD.softwareVersion),
				complement_check: {
					status: declaredComplement === computedComplement ? "match" : "mismatch",
					declared: declaredComplement,
					computed: computedComplement
				},
				multiboot_layout: multiboot === null ? "not-applicable" : "possible",
				multiboot
			};
			return {
				metadata,
				limitations,
				entries: gbaRomRegions(fileSize)
			};
		};
	})))();
}

// dist/domain/n64Rom.js
var N64_FORMAT, N64_HEADER_BYTES, N64_IPL3_OFFSET, N64_IPL3_END, N64_CHECKSUM_LENGTH, N64_CHECKSUM_END, N64_MAX_ROM_BYTES, N64_ROM_BYTES_LIMIT, N64_MAGIC, N64_HEADER_FIELD, N64_CIC_6105_TABLE_OFFSET, N64_KSEG0_START, N64_KSEG1_END, N64_HEADER_ENTRY, N64_IPL3_ENTRY, N64_PROGRAM_ENTRY, N64_CIC_VARIANTS, productionCic, testCic, registerN64TestCic, cicForHash, hex32, readBe, n64ByteOrder, N64_SWAP_UNIT, n64AlignmentFailure, swapN64Bytes, rol32, n64ChecksumWindow, n64CartridgeCrc, n64BootAddressPlausible, bootAddressFailure, n64RomSizeFailure, refusalReason, n64RomRecognition, MEDIA_NAMES, DESTINATION_NAMES, fieldBytes, reservedLimitation, entryFor, n64RomRegions, n64RomMemberBytes, parseN64Rom;
function init_n64Rom() {
	return (init_n64Rom = __esmMin((() => {
		init_byteToHex();
		init_printableAscii();
		init_parseFailure();
		N64_FORMAT = "n64-rom";
		N64_HEADER_BYTES = 64;
		N64_IPL3_OFFSET = 64;
		N64_IPL3_END = 4096;
		N64_CHECKSUM_LENGTH = 1048576;
		N64_CHECKSUM_END = N64_IPL3_END + N64_CHECKSUM_LENGTH;
		N64_MAX_ROM_BYTES = 64 * 1024 * 1024;
		N64_ROM_BYTES_LIMIT = "n64.rom_bytes";
		N64_MAGIC = {
			z64: 0x80371240,
			v64: 931151890,
			n64: 0x40123780
		};
		N64_HEADER_FIELD = {
			piDom1Config: 0,
			clockRate: 4,
			bootAddress: 8,
			libultraRelease: 12,
			crc1: 16,
			crc2: 20,
			reservedLow: [24, 32],
			title: [32, 52],
			reservedHigh: [52, 59],
			media: 59,
			cartridgeId: [60, 62],
			destination: 62,
			version: 63
		};
		N64_CIC_6105_TABLE_OFFSET = 1872;
		N64_KSEG0_START = 0x80000000;
		N64_KSEG1_END = 0xbfffffff;
		N64_HEADER_ENTRY = "header.bin";
		N64_IPL3_ENTRY = "ipl3.bin";
		N64_PROGRAM_ENTRY = "program.z64";
		N64_CIC_VARIANTS = [
			{
				id: "6101",
				ipl3Crc32: 0x6170a4a1,
				seed: 0xf8ca4ddc,
				usesLut: false
			},
			{
				id: "6102/7101",
				ipl3Crc32: 0x90bb6cb5,
				seed: 0xf8ca4ddc,
				usesLut: false
			},
			{
				id: "6103/7103",
				ipl3Crc32: 0xb050ee0,
				seed: 0xa3886759,
				usesLut: false
			},
			{
				id: "6105/7105",
				ipl3Crc32: 0x98bc2c86,
				seed: 0xdf26f436,
				usesLut: true
			},
			{
				id: "6106/7106",
				ipl3Crc32: 0xacc8580a,
				seed: 535454074,
				usesLut: false
			}
		];
		productionCic = new Map(N64_CIC_VARIANTS.map((variant) => [variant.ipl3Crc32, variant]));
		testCic = new Map();
		registerN64TestCic = (variant) => {
			const hash = variant.ipl3Crc32 >>> 0;
			if (productionCic.has(hash)) throw new Error(`test CIC CRC32 ${hex32(hash)} collides with published IPL3 ${productionCic.get(hash)?.id ?? ""}`);
			testCic.set(hash, {
				...variant,
				ipl3Crc32: hash
			});
		};
		cicForHash = (hash) => productionCic.get(hash) ?? testCic.get(hash);
		hex32 = (value) => `0x${(value >>> 0).toString(16).padStart(8, "0")}`;
		readBe = (bytes, offset) => {
			if (offset < 0 || offset + 4 > bytes.length) return 0;
			return ((bytes[offset] ?? 0) << 24 | (bytes[offset + 1] ?? 0) << 16 | (bytes[offset + 2] ?? 0) << 8 | (bytes[offset + 3] ?? 0)) >>> 0;
		};
		n64ByteOrder = (prefix) => {
			if (prefix.length < 4) return undefined;
			const word = readBe(prefix, N64_HEADER_FIELD.piDom1Config);
			for (const order of [
				"z64",
				"v64",
				"n64"
			]) if (word === N64_MAGIC[order]) return order;
			return undefined;
		};
		N64_SWAP_UNIT = {
			z64: 1,
			v64: 2,
			n64: 4
		};
		n64AlignmentFailure = (length, order) => {
			const unit = N64_SWAP_UNIT[order];
			if (length % unit === 0) return undefined;
			return malformedInput(N64_FORMAT, `Nintendo 64 ${order} ROM length ${String(length)} is not a multiple of ${String(unit)}, so its byte order cannot be normalized.`, {
				offset: 0,
				field: "byte_order"
			});
		};
		swapN64Bytes = (bytes, order) => {
			const alignment = n64AlignmentFailure(bytes.length, order);
			if (alignment !== undefined) throw alignment;
			if (order === "z64") return bytes;
			const out = new Uint8Array(bytes.length);
			if (order === "v64") {
				for (let index = 0; index < bytes.length; index += 2) {
					out[index] = bytes[index + 1] ?? 0;
					out[index + 1] = bytes[index] ?? 0;
				}
				return out;
			}
			for (let index = 0; index < bytes.length; index += 4) {
				out[index] = bytes[index + 3] ?? 0;
				out[index + 1] = bytes[index + 2] ?? 0;
				out[index + 2] = bytes[index + 1] ?? 0;
				out[index + 3] = bytes[index] ?? 0;
			}
			return out;
		};
		rol32 = (value, bits) => {
			const word = value >>> 0;
			const shift = bits & 31;
			if (shift === 0) return word;
			return (word << shift | word >>> 32 - shift) >>> 0;
		};
		n64ChecksumWindow = (normalized) => {
			if (normalized.length >= 1052672) return normalized;
			const window = new Uint8Array(N64_CHECKSUM_END);
			window.set(normalized);
			return window;
		};
		n64CartridgeCrc = (normalized, variant) => {
			const window = n64ChecksumWindow(normalized);
			let t1 = variant.seed >>> 0;
			let t2 = t1;
			let t3 = t1;
			let t4 = t1;
			let t5 = t1;
			let t6 = t1;
			for (let offset = N64_IPL3_END; offset < N64_CHECKSUM_END; offset += 4) {
				const data = readBe(window, offset);
				const sum = t6 + data >>> 0;
				if (sum < t6) t4 = t4 + 1 >>> 0;
				t6 = sum;
				t3 = (t3 ^ data) >>> 0;
				const rotated = rol32(data, data & 31);
				t5 = t5 + rotated >>> 0;
				t2 = t2 > data ? (t2 ^ rotated) >>> 0 : (t2 ^ t6 ^ data) >>> 0;
				const mix = variant.usesLut ? readBe(window, N64_CIC_6105_TABLE_OFFSET + (offset & 255)) : t5;
				t1 = t1 + ((mix ^ data) >>> 0) >>> 0;
			}
			if (variant.id === "6103/7103") return {
				crc1: ((t6 ^ t4) >>> 0) + t3 >>> 0,
				crc2: ((t5 ^ t2) >>> 0) + t1 >>> 0
			};
			if (variant.id === "6106/7106") return {
				crc1: Math.imul(t6, t4) + t3 >>> 0,
				crc2: Math.imul(t5, t2) + t1 >>> 0
			};
			return {
				crc1: (t6 ^ t4 ^ t3) >>> 0,
				crc2: (t5 ^ t2 ^ t1) >>> 0
			};
		};
		n64BootAddressPlausible = (bootAddress) => (bootAddress & 3) === 0 && bootAddress >= N64_KSEG0_START && bootAddress <= N64_KSEG1_END;
		bootAddressFailure = (header) => {
			const bootAddress = readBe(header, N64_HEADER_FIELD.bootAddress);
			if (n64BootAddressPlausible(bootAddress)) return undefined;
			return malformedInput(N64_FORMAT, `Boot address ${hex32(bootAddress)} lies outside KSEG0/KSEG1 or is not 4-byte aligned.`, {
				offset: N64_HEADER_FIELD.bootAddress,
				field: "boot_address"
			});
		};
		n64RomSizeFailure = (fileSize, order) => {
			if (!Number.isSafeInteger(fileSize) || fileSize < 0) return malformedInput(N64_FORMAT, `Nintendo 64 ROM length ${String(fileSize)} is not a byte count.`, {
				offset: 0,
				field: "rom_bytes"
			});
			if (fileSize < 64) return truncatedInput(N64_FORMAT, `Nintendo 64 ROM header needs ${String(64)} bytes; the file has ${String(fileSize)}.`, {
				offset: 0,
				field: "header",
				extent: {
					availableBytes: fileSize,
					requiredBytes: 64
				}
			});
			const alignment = order === undefined ? undefined : n64AlignmentFailure(fileSize, order);
			if (alignment !== undefined) return alignment;
			if (fileSize > 67108864) return decodeLimit(N64_FORMAT, `Nintendo 64 ROM is ${String(fileSize)} bytes. The fixed ceiling is ${String(N64_MAX_ROM_BYTES)} bytes (64 MiB). This release has no runtime override.`, {
				name: N64_ROM_BYTES_LIMIT,
				maximum: N64_MAX_ROM_BYTES,
				required: fileSize
			}, {
				offset: 0,
				field: "rom_bytes"
			});
			return undefined;
		};
		refusalReason = (detail) => detail.replace(/\.$/u, "");
		n64RomRecognition = (prefix, fileSize) => {
			const order = n64ByteOrder(prefix);
			if (order === undefined || prefix.length < 64) return undefined;
			const size = n64RomSizeFailure(fileSize, order);
			if (size !== undefined && size.kind !== "limit") return {
				state: "refused",
				reason: refusalReason(size.message)
			};
			const boot = bootAddressFailure(swapN64Bytes(prefix.subarray(0, 64), order));
			if (boot !== undefined) return {
				state: "refused",
				reason: refusalReason(boot.message)
			};
			return { state: "recognized" };
		};
		MEDIA_NAMES = {
			78: "cartridge",
			68: "64dd",
			67: "expandable-cartridge",
			69: "expandable-64dd",
			90: "aleck64"
		};
		DESTINATION_NAMES = {
			65: "Asia",
			66: "Brazil",
			67: "China",
			68: "Germany",
			69: "North America",
			70: "France",
			71: "Gateway 64 NTSC",
			72: "Netherlands",
			73: "Italy",
			74: "Japan",
			75: "Korea",
			76: "Gateway 64 PAL",
			78: "Canada",
			80: "Europe",
			83: "Spain",
			85: "Australia",
			87: "Scandinavia",
			88: "Europe",
			89: "Europe",
			55: "Beta"
		};
		fieldBytes = (header, [start, end]) => header.subarray(start, end);
		reservedLimitation = (header) => {
			const low = fieldBytes(header, N64_HEADER_FIELD.reservedLow);
			const high = fieldBytes(header, N64_HEADER_FIELD.reservedHigh);
			const blank = (bytes) => bytes.every((byte) => byte === 0);
			if (blank(low) && blank(high)) return undefined;
			return `Header reserved bytes at 0x18..0x1F are ${hexBytes$1(low)} and at 0x34..0x3A are ${hexBytes$1(high)}.`;
		};
		entryFor = (path, offset, length, order, role) => ({
			path,
			offset,
			length,
			metadata: {
				kind: "n64-rom-entry",
				role,
				source_order: order,
				decoded: order !== "z64"
			}
		});
		n64RomRegions = (fileSize, order) => [
			entryFor(N64_HEADER_ENTRY, 0, 64, order, "header"),
			...fileSize >= 4096 ? [entryFor(N64_IPL3_ENTRY, 64, N64_IPL3_END - 64, order, "ipl3")] : [],
			entryFor(N64_PROGRAM_ENTRY, 0, fileSize, order, "program")
		];
		n64RomMemberBytes = (fileSize, order) => {
			let bytes = 0n;
			for (const region of n64RomRegions(fileSize, order)) bytes += BigInt(region.length) * (order === "z64" ? 1n : 2n);
			return bytes;
		};
		parseN64Rom = (bytes, fileSize) => {
			const order = n64ByteOrder(bytes);
			const sizeFailure = n64RomSizeFailure(fileSize, order);
			if (sizeFailure !== undefined) throw sizeFailure;
			if (order === undefined) throw malformedInput(N64_FORMAT, "Nintendo 64 ROM magic is absent from the first word.", {
				offset: 0,
				field: "pi_dom1_config"
			});
			const covered = Math.min(fileSize, N64_CHECKSUM_END);
			if (bytes.length < covered) throw malformedInput(N64_FORMAT, `Checksum window needs ${String(covered)} leading bytes; ${String(bytes.length)} were supplied.`, {
				offset: 0,
				field: "crc"
			});
			const normalized = swapN64Bytes(bytes.subarray(0, covered), order);
			const bootFailure = bootAddressFailure(normalized);
			if (bootFailure !== undefined) throw bootFailure;
			const bootAddress = readBe(normalized, N64_HEADER_FIELD.bootAddress);
			const limitations = [];
			const reserved = reservedLimitation(normalized);
			if (reserved !== undefined) limitations.push(reserved);
			const ipl3Complete = fileSize >= N64_IPL3_END;
			const ipl3Crc32 = ipl3Complete ? crc32(normalized.subarray(64, N64_IPL3_END)) >>> 0 : null;
			const variant = ipl3Crc32 === null ? undefined : cicForHash(ipl3Crc32);
			if (!ipl3Complete) limitations.push(`The file has ${String(fileSize)} bytes. IPL3 is the 4032 bytes at 0x40..0x1000, so the boot code is incomplete, the CIC variant stays unknown, and the cartridge CRC pair stays unchecked.`);
			else if (variant === undefined) limitations.push(`IPL3 CRC32 ${hex32(ipl3Crc32 ?? 0)} matches none of the known CIC variants 6101, 6102/7101, 6103/7103, 6105/7105 and 6106/7106. The cartridge CRC pair stays unchecked.`);
			const crc = {
				status: "not-checked",
				declared_crc1: readBe(normalized, N64_HEADER_FIELD.crc1),
				declared_crc2: readBe(normalized, N64_HEADER_FIELD.crc2),
				computed_crc1: null,
				computed_crc2: null
			};
			if (variant !== undefined) {
				if (fileSize < 1052672) limitations.push(`The checksum window is ${String(N64_CHECKSUM_LENGTH)} bytes starting at 0x1000. The file has ${String(fileSize)} bytes, so the ${String(N64_CHECKSUM_END - fileSize)} bytes past the file were taken as zero.`);
				const computed = n64CartridgeCrc(normalized, variant);
				const matches = computed.crc1 === crc.declared_crc1 && computed.crc2 === crc.declared_crc2;
				crc.status = matches ? "match" : "mismatch";
				crc.computed_crc1 = computed.crc1;
				crc.computed_crc2 = computed.crc2;
				if (!matches) limitations.push(`Declared CRC1 ${hex32(crc.declared_crc1)} and CRC2 ${hex32(crc.declared_crc2)} differ from computed CRC1 ${hex32(computed.crc1)} and CRC2 ${hex32(computed.crc2)} for CIC ${variant.id}.`);
			}
			const title = fieldBytes(normalized, N64_HEADER_FIELD.title);
			const cartridge = fieldBytes(normalized, N64_HEADER_FIELD.cartridgeId);
			const mediaByte = normalized[N64_HEADER_FIELD.media] ?? 0;
			const destinationByte = normalized[N64_HEADER_FIELD.destination] ?? 0;
			const metadata = {
				kind: "n64-rom",
				source_order: order,
				rom_bytes: fileSize,
				pi_dom1_config: readBe(normalized, N64_HEADER_FIELD.piDom1Config),
				clock_rate: readBe(normalized, N64_HEADER_FIELD.clockRate),
				boot_address: bootAddress,
				libultra_release: readBe(normalized, N64_HEADER_FIELD.libultraRelease),
				crc,
				ipl3_crc32: ipl3Crc32,
				cic: variant?.id ?? "unknown",
				title_raw_hex: hexBytes$1(title),
				title_ascii: printableAscii(title, "."),
				media_byte: mediaByte,
				media_name: MEDIA_NAMES[mediaByte] ?? null,
				cartridge_id: printableAscii(cartridge),
				cartridge_id_hex: hexBytes$1(cartridge),
				destination_byte: destinationByte,
				destination_code: printableAscii(Uint8Array.of(destinationByte)),
				destination_name: DESTINATION_NAMES[destinationByte] ?? null,
				version: normalized[N64_HEADER_FIELD.version] ?? 0
			};
			return {
				metadata,
				limitations,
				entries: n64RomRegions(fileSize, order)
			};
		};
	})))();
}

// dist/domain/psxExe.js
var PSX_EXE_FORMAT, PSX_EXE_MAGIC, PSX_EXE_HEADER_BYTES, PSX_EXE_FIELD, PSX_EXE_HEADER_ENTRY, PSX_EXE_TEXT_ENTRY, REGIONS, hasPsxExeMagic, truncatedHeader, psxExeRecognition, parsePsxExe;
function init_psxExe() {
	return (init_psxExe = __esmMin((() => {
		init_hexLiteral();
		init_printableAscii();
		init_binaryContainer();
		init_parseFailure();
		PSX_EXE_FORMAT = "psx-exe";
		PSX_EXE_MAGIC = "PS-X EXE";
		PSX_EXE_HEADER_BYTES = 2048;
		PSX_EXE_FIELD = {
			initialPc: 16,
			initialGp: 20,
			textAddress: 24,
			textSize: 28,
			dataAddress: 32,
			dataSize: 36,
			bssAddress: 40,
			bssSize: 44,
			stackBase: 48,
			stackOffset: 52,
			regionMarker: 76
		};
		PSX_EXE_HEADER_ENTRY = "header.bin";
		PSX_EXE_TEXT_ENTRY = "text.bin";
		REGIONS = new Map([
			["Sony Computer Entertainment Inc. for North America area", "north-america"],
			["Sony Computer Entertainment Inc. for Japan area", "japan"],
			["Sony Computer Entertainment Inc. for Europe area", "europe"]
		]);
		hasPsxExeMagic = (prefix) => prefix.length >= "PS-X EXE".length && Buffer.from(prefix.subarray(0, "PS-X EXE".length)).toString("latin1") === "PS-X EXE";
		truncatedHeader = (fileSize) => truncatedInput(PSX_EXE_FORMAT, `PS-X EXE header ends at ${hexLiteral(PSX_EXE_HEADER_BYTES)}; the file ends at offset ${hexLiteral(fileSize)}.`, {
			offset: fileSize,
			field: "header",
			extent: {
				availableBytes: fileSize,
				requiredBytes: PSX_EXE_HEADER_BYTES
			}
		});
		psxExeRecognition = (prefix, fileSize) => {
			if (!Number.isSafeInteger(fileSize) || fileSize < 0) return undefined;
			if (!hasPsxExeMagic(prefix)) return undefined;
			if (fileSize < 2048) return {
				state: "refused",
				reason: truncatedHeader(fileSize).message.replace(/\.$/u, "")
			};
			return { state: "recognized" };
		};
		parsePsxExe = (header, fileSize) => {
			if (!Number.isSafeInteger(fileSize) || fileSize < 0) throw malformedInput(PSX_EXE_FORMAT, `The file size ${String(fileSize)} is not a non-negative integer.`, {
				offset: 0,
				field: "header"
			});
			if (!hasPsxExeMagic(header)) throw malformedInput(PSX_EXE_FORMAT, `The file does not start with "${PSX_EXE_MAGIC}".`, {
				offset: 0,
				field: "magic"
			});
			if (fileSize < 2048) throw truncatedHeader(fileSize);
			if (header.length < 2048) throw malformedInput(PSX_EXE_FORMAT, `The header needs ${String(PSX_EXE_HEADER_BYTES)} leading bytes; ${String(header.length)} were supplied.`, {
				offset: 0,
				field: "header"
			});
			const reader = BinaryReader$1.fromView(header, true, PSX_EXE_FORMAT);
			const word = (at) => reader.u32(at);
			const limitations = [];
			const text = {
				address: word(PSX_EXE_FIELD.textAddress),
				size: word(PSX_EXE_FIELD.textSize)
			};
			const declaredFileBytes = PSX_EXE_HEADER_BYTES + text.size;
			const available = fileSize - PSX_EXE_HEADER_BYTES;
			if (fileSize < declaredFileBytes) limitations.push(available === 0 ? `The header declares ${String(text.size)} text bytes ending at offset ${hexLiteral(declaredFileBytes)}; the file ends at offset ${hexLiteral(fileSize)}, ${String(declaredFileBytes - fileSize)} bytes short, so no text.bin is served.` : `The header declares ${String(text.size)} text bytes ending at offset ${hexLiteral(declaredFileBytes)}; the file ends at offset ${hexLiteral(fileSize)}, ${String(declaredFileBytes - fileSize)} bytes short, so text.bin holds ${String(available)} bytes.`);
			else if (fileSize > declaredFileBytes) limitations.push(`The header declares ${String(text.size)} text bytes ending at offset ${hexLiteral(declaredFileBytes)}; the ${String(fileSize - declaredFileBytes)} bytes from there to the end of the file are outside the text image.`);
			if (text.size % 2048 !== 0) limitations.push(`The text size ${hexLiteral(text.size)} is not a multiple of 2048 bytes, the sector size the BIOS loader reads.`);
			const stack = {
				base: word(PSX_EXE_FIELD.stackBase),
				offset: word(PSX_EXE_FIELD.stackOffset)
			};
			const marker = nulTerminatedPrintableAscii(header.subarray(PSX_EXE_FIELD.regionMarker, PSX_EXE_HEADER_BYTES));
			const region = REGIONS.get(marker) ?? null;
			const textLength = Math.min(text.size, available);
			const metadata = {
				kind: "psx-exe",
				file_bytes: fileSize,
				initial_pc: word(PSX_EXE_FIELD.initialPc),
				initial_gp: word(PSX_EXE_FIELD.initialGp),
				text,
				data: {
					address: word(PSX_EXE_FIELD.dataAddress),
					size: word(PSX_EXE_FIELD.dataSize)
				},
				bss: {
					address: word(PSX_EXE_FIELD.bssAddress),
					size: word(PSX_EXE_FIELD.bssSize)
				},
				stack,
				initial_sp: stack.base === 0 ? null : stack.base + stack.offset >>> 0,
				region_marker: marker,
				region,
				declared_file_bytes: declaredFileBytes,
				size_agrees: fileSize === declaredFileBytes
			};
			const entries = [{
				path: PSX_EXE_HEADER_ENTRY,
				offset: 0,
				length: PSX_EXE_HEADER_BYTES,
				metadata: {
					kind: "psx-exe-entry",
					role: "header",
					load_address: null
				}
			}];
			if (textLength > 0) entries.push({
				path: PSX_EXE_TEXT_ENTRY,
				offset: PSX_EXE_HEADER_BYTES,
				length: textLength,
				metadata: {
					kind: "psx-exe-entry",
					role: "text",
					load_address: text.address
				}
			});
			return {
				metadata,
				limitations,
				entries
			};
		};
	})))();
}

// dist/domain/iso9660/iso9660Dates.js
var pad, utcOffset, formatDate, signedByte, decodeIso9660RecordDate, decodeIso9660VolumeDate;
function init_iso9660Dates() {
	return (init_iso9660Dates = __esmMin((() => {
		init_gregorianCalendar();
		pad = (value) => String(value).padStart(2, "0");
		utcOffset = (quarterHours) => {
			if (quarterHours < -48 || quarterHours > 52) return null;
			const minutes = Math.abs(quarterHours) * 15;
			return `${quarterHours < 0 ? "-" : "+"}${pad(Math.floor(minutes / 60))}:${pad(minutes % 60)}`;
		};
		formatDate = ({ year, month, day, hour, minute, second }, quarterHours, fraction = "") => {
			const offset = utcOffset(quarterHours);
			if (offset === null || !isGregorianCalendarDay(year, month, day) || !(hour <= 23 && minute <= 59 && second <= 59)) return null;
			return `${String(year).padStart(4, "0")}-${pad(month)}-${pad(day)}T${pad(hour)}:${pad(minute)}:${pad(second)}${fraction}${offset}`;
		};
		signedByte = (bytes, at) => {
			const value = bytes[at] ?? 0;
			return value > 127 ? value - 256 : value;
		};
		decodeIso9660RecordDate = (bytes, at) => {
			const [years = 0, month = 0, day = 0, hour = 0, minute = 0, second = 0] = bytes.subarray(at, at + 6);
			return formatDate({
				year: 1900 + years,
				month,
				day,
				hour,
				minute,
				second
			}, signedByte(bytes, at + 6));
		};
		decodeIso9660VolumeDate = (bytes, at) => {
			const digits = Buffer.from(bytes.subarray(at, at + 16)).toString("latin1");
			if (!/^\d{16}$/u.test(digits)) return null;
			const field = (start) => digits.slice(start, start + 2);
			const clock = {
				year: Number(digits.slice(0, 4)),
				month: Number(field(4)),
				day: Number(field(6)),
				hour: Number(field(8)),
				minute: Number(field(10)),
				second: Number(field(12))
			};
			return formatDate(clock, signedByte(bytes, at + 16), `.${field(14)}`);
		};
	})))();
}

// dist/domain/iso9660/iso9660Structures.js
/**
* A directory extent's records and the zero padding at sector ends, one step
* at a time. The extent must open with its `.` and `..` records, referencing
* its own and its parent's extents; padding or the end of the extent before
* them is a damaged directory, not an empty one.
*/
function* parseIso9660DirectoryExtent(bytes, base, charge, volume, links) {
	let at = 0;
	let index = 0;
	while (at < bytes.length) {
		const sectorEnd = Math.min(bytes.length, (Math.floor(at / ISO9660_SECTOR_BYTES) + 1) * ISO9660_SECTOR_BYTES);
		const length = bytes[at] ?? 0;
		if (length === 0) {
			if (index < 2) throw missingMandatoryRecord(index, base + at);
			const discrepancy = bytes.subarray(at, sectorEnd).findIndex((byte) => byte !== 0);
			if (discrepancy !== -1) throw iso9660Malformed("nonzero byte in directory sector padding", base + at + discrepancy, "directory_padding");
			yield {
				kind: "padding",
				offset: base + at,
				length: sectorEnd - at
			};
			at = sectorEnd;
			continue;
		}
		charge();
		const record = iso9660DirectoryRecordAt(bytes, at, base, sectorEnd);
		if (index < 2 && (record.identifier.length !== 1 || record.identifier[0] !== index || (record.flags & 2) === 0)) throw missingMandatoryRecord(index, record.offset);
		if (index < 2) assertMandatoryLink(record, index, links);
		if (index >= 2 && special(record.identifier)) throw iso9660Malformed(`identifier 0x0${String(record.identifier[0])} is reserved for the opening . and .. records`, record.offset + 33, "file_identifier");
		assertIso9660Volume(record, volume);
		yield {
			kind: "record",
			record
		};
		index += 1;
		at += length;
	}
	if (index < 2) throw missingMandatoryRecord(index, base + at);
}
var ISO9660_FORMAT, ISO9660_SECTOR_BYTES, ISO9660_DESCRIPTOR_OFFSET, ISO9660_SIGNATURE_BYTES, ISO9660_RECOGNITION_BYTES, ISO9660_MINIMUM_IMAGE_BYTES, ISO9660_STANDARD_IDENTIFIER, ISO9660_DIRECTORY_RECORD_HEADER_BYTES, ISO9660_FLAG_DIRECTORY, ISO9660_FLAG_MULTI_EXTENT, limitSpec, ISO9660_LIMITS, hasIso9660Signature, iso9660Malformed, iso9660LimitFailure, bothEndianHalves, iso9660HalvesDisagree, readBothEndian, readBothEndian32, readBothEndian16, iso9660DirectoryRecordAt, ISO9660_MANDATORY_RECORDS, special, missingMandatoryRecord, assertMandatoryLink, assertIso9660Volume, extentOf, physicalEnd, admitIso9660Extent, iso9660DirectoryIsInterleaved;
function init_iso9660Structures() {
	return (init_iso9660Structures = __esmMin((() => {
		init_binaryContainer();
		init_artifactReaderLimits();
		init_iso9660Dates();
		init_parseFailure();
		ISO9660_FORMAT = "iso9660";
		ISO9660_SECTOR_BYTES = 2048;
		ISO9660_DESCRIPTOR_OFFSET = 16 * ISO9660_SECTOR_BYTES;
		ISO9660_SIGNATURE_BYTES = 7;
		ISO9660_RECOGNITION_BYTES = ISO9660_DESCRIPTOR_OFFSET + 7;
		ISO9660_MINIMUM_IMAGE_BYTES = ISO9660_DESCRIPTOR_OFFSET + ISO9660_SECTOR_BYTES;
		ISO9660_STANDARD_IDENTIFIER = Buffer.from("CD001", "latin1");
		ISO9660_DIRECTORY_RECORD_HEADER_BYTES = 33;
		ISO9660_FLAG_DIRECTORY = 2;
		ISO9660_FLAG_MULTI_EXTENT = 128;
		limitSpec = (field, name, unit) => ({
			name,
			parameter: `artifact_limits.iso9660.${field}`,
			maximum: DEFAULT_ISO9660_READER_LIMITS[field],
			unit
		});
		ISO9660_LIMITS = {
			/** Descriptors read before the set terminator; real images use a handful. */
			descriptors: limitSpec("descriptor_count", "ISO 9660 volume descriptor count", "count"),
			depth: limitSpec("directory_depth", "ISO 9660 directory depth", "count"),
			records: limitSpec("record_count", "ISO 9660 directory record count", "count"),
			/** Directory extents are read whole; their sum bounds retained record bytes. */
			directoryBytes: limitSpec("directory_bytes", "ISO 9660 directory extent bytes", "bytes"),
			/**
			* Every entry retains its full path and source path, so a deep tree of short
			* records expands far past its directory bytes; the UTF-8 sum is bounded.
			*/
			pathBytes: limitSpec("path_bytes", "ISO 9660 expanded path bytes", "bytes")
		};
		hasIso9660Signature = (descriptor) => descriptor.length >= 7 && Buffer.from(descriptor.subarray(1, 6)).equals(ISO9660_STANDARD_IDENTIFIER);
		iso9660Malformed = (detail, offset, field) => malformedInput(ISO9660_FORMAT, `ISO 9660 image is malformed: ${detail}`, {
			offset,
			field
		});
		iso9660LimitFailure = (limit, required, maximum = limit.maximum) => decodeLimit(ISO9660_FORMAT, `ISO 9660 image exceeds the ${limit.name} allowance of ${String(maximum)} ${limit.unit}`, {
			name: limit.name,
			maximum,
			required
		});
		bothEndianHalves = (bytes, at, width) => {
			const little = new BinaryReader$1(bytes, true, ISO9660_FORMAT);
			const big = new BinaryReader$1(bytes, false, ISO9660_FORMAT);
			return width === 4 ? {
				value: little.u32(at),
				copy: big.u32(at + width)
			} : {
				value: little.u16(at),
				copy: big.u16(at + width)
			};
		};
		iso9660HalvesDisagree = (offset, field) => iso9660Malformed(`both-endian ${field} halves disagree`, offset, field);
		readBothEndian = (bytes, at, width, base, field) => {
			const { value, copy } = bothEndianHalves(bytes, at, width);
			if (value !== copy) throw iso9660HalvesDisagree(base + at, field);
			return value;
		};
		readBothEndian32 = (bytes, at, base, field) => readBothEndian(bytes, at, 4, base, field);
		readBothEndian16 = (bytes, at, base, field) => readBothEndian(bytes, at, 2, base, field);
		iso9660DirectoryRecordAt = (bytes, at, base, limit, fixedExtent) => {
			const length = fixedExtent?.extent ?? bytes[at] ?? 0;
			if (length < 33 + 1) throw iso9660Malformed(`directory record length ${String(length)} is shorter than its fixed fields`, base + at, "length");
			if (at + length > limit) throw iso9660Malformed("directory record crosses a sector boundary", base + at, "length");
			const identifierLength = fixedExtent?.identifierLength ?? bytes[at + 32] ?? 0;
			const padded = identifierLength % 2 === 0;
			const identifierEnd = at + 33 + identifierLength;
			if (identifierLength === 0 || identifierEnd + (padded ? 1 : 0) > at + length) throw iso9660Malformed(`directory record identifier length ${String(identifierLength)} does not fit its record`, base + at + 32, "identifier_length");
			if (length % 2 !== 0) throw iso9660Malformed("directory record length must be even", base + at, "length");
			const flags = bytes[at + 25] ?? 0;
			if ((flags & 96) !== 0) throw iso9660Malformed("directory record has reserved file flags set", base + at + 25, "file_flags");
			if ((flags & 2) !== 0 && (flags & 12) !== 0) throw iso9660Malformed("directory record has an associated-file or record-format flag set", base + at + 25, "file_flags");
			if ((flags & 2) !== 0 && (flags & 128) !== 0) throw iso9660Malformed("a directory record cannot be part of a multi-extent file", base + at + 25, "file_flags");
			const fileUnitSize = bytes[at + 26] ?? 0;
			const interleaveGapSize = bytes[at + 27] ?? 0;
			if (fileUnitSize === 0 && interleaveGapSize !== 0) throw iso9660Malformed(`interleave gap size ${String(interleaveGapSize)} is declared without a file unit size`, base + at + 27, "interleave_gap_size");
			const extendedAttributeLength = bytes[at + 1] ?? 0;
			if (extendedAttributeLength === 0 && (flags & 24) !== 0) throw iso9660Malformed("record-format and protection flags require an extended attribute record", base + at + 25, "file_flags");
			if (fileUnitSize && extendedAttributeLength && extendedAttributeLength !== fileUnitSize) throw iso9660Malformed("interleaved extended attributes must occupy the entire first file unit", base + at + 1, "extended_attribute_length");
			const systemUseStart = identifierEnd + (padded ? 1 : 0);
			const dataLength = bothEndianHalves(bytes, at + 10, 4);
			return {
				offset: base + at,
				extendedAttributeLength,
				extentLocation: readBothEndian32(bytes, at + 2, base, "extent_location"),
				dataLength: dataLength.value,
				dataLengthBigEndian: dataLength.copy === dataLength.value ? null : dataLength.copy,
				recordingDate: decodeIso9660RecordDate(bytes, at + 18),
				flags,
				fileUnitSize,
				interleaveGapSize,
				volumeSequenceNumber: readBothEndian16(bytes, at + 28, base, "volume_sequence_number"),
				...systemUseStart < at + length ? { systemUse: bytes.subarray(systemUseStart, at + length) } : {},
				identifier: Buffer.from(bytes.subarray(at + 33, identifierEnd))
			};
		};
		ISO9660_MANDATORY_RECORDS = 2;
		special = (identifier) => identifier.length === 1 && (identifier[0] === 0 || identifier[0] === 1);
		missingMandatoryRecord = (index, offset) => iso9660Malformed(`directory extent lacks its ${index === 0 ? "self (.)" : "parent (..)"} record`, offset, "directory_record");
		assertMandatoryLink = (record, index, links) => {
			const role = index === 0 ? "self (.)" : "parent (..)";
			const expected = index === 0 || links.parentMayBeSelf === true && record.extentLocation === links.self.extentLocation ? links.self : links.parent;
			if (iso9660DirectoryIsInterleaved(record)) throw iso9660Malformed(`the ${role} record declares interleaving for a contiguous directory`, record.offset + 26, "file_unit_size");
			if (record.extentLocation !== expected.extentLocation) throw iso9660Malformed(`the ${role} record references block ${String(record.extentLocation)}, not the ${index === 0 ? "directory's own" : "parent directory's"} extent at block ${String(expected.extentLocation)}`, record.offset + 2, "extent_location");
			if (record.dataLength !== expected.dataLength) throw iso9660Malformed(`${role} record conflicts with the ${index === 0 ? "directory's" : "parent directory's"} data length`, record.offset + 10, "data_length");
			if (record.extendedAttributeLength !== expected.extendedAttributeLength) throw iso9660Malformed(`${role} record conflicts with the ${index === 0 ? "directory's" : "parent directory's"} extended attribute length`, record.offset + 1, "extended_attribute_length");
		};
		assertIso9660Volume = (record, volume) => {
			const declared = record.volumeSequenceNumber;
			if (declared === volume.sequence) return;
			const site = {
				offset: record.offset + 28,
				field: "volume_sequence_number"
			};
			if (declared === 0 || declared > volume.size) throw iso9660Malformed(`directory record volume sequence number ${String(declared)} is outside the volume set of ${String(volume.size)}`, site.offset, site.field);
			throw unsupportedInput(ISO9660_FORMAT, `Directory record refers to volume ${String(declared)} of the set, not volume ${String(volume.sequence)}`, site);
		};
		extentOf = (record) => ({
			recordOffset: record.offset,
			location: record.extentLocation,
			extendedAttributeLength: record.extendedAttributeLength,
			dataLength: record.dataLength,
			dataOffset: (record.extentLocation + record.extendedAttributeLength + (record.extendedAttributeLength > 0 ? record.interleaveGapSize : 0)) * ISO9660_SECTOR_BYTES,
			fileUnitSize: record.fileUnitSize,
			interleaveGapSize: record.interleaveGapSize,
			leadingRunBytes: record.fileUnitSize === 0 ? record.dataLength : Math.min(record.dataLength, record.fileUnitSize * ISO9660_SECTOR_BYTES)
		});
		physicalEnd = (extent) => {
			if (extent.fileUnitSize === 0 || extent.dataLength === 0) return extent.dataOffset + extent.dataLength;
			const unitBytes = extent.fileUnitSize * ISO9660_SECTOR_BYTES;
			const gaps = Math.ceil(extent.dataLength / unitBytes) - 1;
			return extent.dataOffset + extent.dataLength + gaps * extent.interleaveGapSize * ISO9660_SECTOR_BYTES;
		};
		admitIso9660Extent = (extent, fileSize, volumeBytes) => captureParseFailure(() => {
			if (extent.dataLength === 0 && extent.extendedAttributeLength === 0) return;
			if (extent.dataOffset > volumeBytes) throw iso9660Malformed(`extent at block ${String(extent.location)} starts past the end of the declared volume`, extent.recordOffset + 2, "extent_location");
			const end = physicalEnd(extent);
			if (end > volumeBytes) throw iso9660Malformed(`extent at block ${String(extent.location)} ends past the end of the declared volume`, extent.recordOffset + 10, "data_length");
			if (extent.dataOffset > fileSize) throw truncatedInput(ISO9660_FORMAT, `ISO 9660 image is truncated before the extent at block ${String(extent.location)}`, {
				offset: extent.recordOffset + 2,
				field: "extent_location"
			});
			if (end > fileSize) throw truncatedInput(ISO9660_FORMAT, `ISO 9660 image is truncated: the extent at block ${String(extent.location)} ends past the end of the image`, {
				offset: extent.recordOffset + 10,
				field: "data_length"
			});
		});
		iso9660DirectoryIsInterleaved = (record) => record.fileUnitSize !== 0 || record.interleaveGapSize !== 0;
	})))();
}

// dist/domain/firmware/androidOtaPayload.js
function* reconstructAndroidOtaPartitionSteps(partition, blockSize, readBlob, options = {}) {
	const refused = androidOtaExtractRefusalError(partition);
	if (refused !== null) return err(refused);
	const size = partition.newPartitionInfo.size;
	const budget = chargeReconstructionWork(partition.operations, blockSize);
	if (!budget.ok) return budget;
	const image = Buffer.alloc(size);
	const blobHashes = new WeakMap();
	try {
		for (const [index, operation] of partition.operations.entries()) {
			if (operation.typeCode === 6) {
				const written = writeExtents(image, operation.dstExtents, blockSize, new Uint8Array(), true);
				if (!written.ok) return written;
				continue;
			}
			const raw = operation.dataLength === 0 ? new Uint8Array() : readBlob(operation.dataOffset, operation.dataLength);
			if (raw.length !== operation.dataLength) return truncated$2(`operation data for ${partition.name} is truncated: expected ${String(operation.dataLength)} bytes`);
			if (operation.dataHashHex !== null) {
				const observed = blobHashes.get(raw) ?? sha256Hex(raw);
				blobHashes.set(raw, observed);
				if (operation.dataHashHex !== observed) return err({
					_tag: "AndroidOtaPayloadIntegrityFailure",
					message: `Android OTA partition ${partition.name} operation ${String(index)} data hash mismatch`,
					declaredHashHex: operation.dataHashHex,
					observedHashHex: observed
				});
			}
			let payload = raw;
			if (operation.typeCode === 14) {
				const dstBytes = destinationExtentBytes(operation.dstExtents, blockSize);
				if (!dstBytes.ok) return dstBytes;
				const maxOutputLength = Math.max(1, Math.min(dstBytes.value, ANDROID_OTA_MAX_EXTRACT_BYTES));
				const decoded = yield {
					raw,
					maxOutputLength
				};
				if (!decoded.ok) {
					if (decoded.reason === "invalid_allowance" && decoded.configuration !== undefined) return err(decoded.configuration);
					if (decoded.reason === "work_limit") return err(zstdWorkRefusal(decoded));
					if (decoded.reason === "output_limit") return err(capacity$1("REPLACE_ZSTD decoded output", maxOutputLength, "byte"));
					return err(malformedInput(ANDROID_OTA_FORMAT, "REPLACE_ZSTD operation payload is not a valid Zstandard frame", {
						offset: decoded.offset,
						field: decoded.reason
					}));
				}
				payload = decoded.bytes;
			}
			const written = writeExtents(image, operation.dstExtents, blockSize, payload, false);
			if (!written.ok) return written;
		}
	} catch (cause) {
		return err(malformed$3(cause instanceof Error ? `Android OTA partition ${partition.name} could not be reconstructed: ${cause.message}` : `Android OTA partition ${partition.name} could not be reconstructed`));
	}
	if (!hasCompleteExtentCoverage(partition.operations, size, blockSize)) return err(malformed$3(`Android OTA partition ${partition.name} destination extents do not cover the full ${String(size)}-byte image`));
	if (options.verifyDeclaredHash === false) return ok(image);
	const observed = sha256Hex(image);
	const declared = partition.newPartitionInfo.hashHex;
	if (declared !== null && declared !== observed) return err({
		_tag: "AndroidOtaPayloadIntegrityFailure",
		message: `Android OTA partition ${partition.name} hash mismatch`,
		declaredHashHex: declared,
		observedHashHex: observed
	});
	return ok(image);
}
var ANDROID_OTA_MAGIC, ANDROID_OTA_MAGIC_BYTES, ANDROID_OTA_MAJOR_VERSION, ANDROID_OTA_HEADER_V2_BYTES, ANDROID_OTA_MAX_MANIFEST_BYTES, ANDROID_OTA_MAX_PARTITIONS, ANDROID_OTA_MAX_OPERATIONS, ANDROID_OTA_MAX_OPERATIONS_TOTAL, ANDROID_OTA_MAX_EXTENTS_TOTAL, ANDROID_OTA_MAX_SIGNATURE_BYTES, ANDROID_OTA_MAX_SIGNATURES, ANDROID_OTA_MAX_GROUPS, ANDROID_OTA_MAX_GROUP_PARTITION_NAMES, ANDROID_OTA_MAX_APEX, ANDROID_OTA_MAX_EXTRACT_BYTES, ANDROID_OTA_MAX_OPERATION_DATA_BYTES, ANDROID_OTA_DEFAULT_BLOCK_SIZE, ANDROID_OTA_PAYLOAD_LIMITATIONS, androidOtaExtractRefusalLimitation, INSTALL_OPERATION_NAMES, EXTRACTABLE_TYPES, ANDROID_OTA_FORMAT, malformed$3, truncated$2, unsupportedVersion$1, capacity$1, zstdWorkRefusal, androidOtaUnsupportedVersion, hasAndroidOtaPayloadMagic, readAndroidOtaMajorVersion, recognizeAndroidOtaPayload, asSafeInt, asSafeUint, hex$1, protobufFailure, fail$1, unwrap, readSafeUint, walk, parseAndroidOtaHeader, emptyPartitionInfo, decodeExtent, decodePartitionInfo, decodeOperation, decodePartition, decodeGroup, decodeApex, decodeDynamicMetadata, countAndroidOtaSignatures, decodeManifest, partitionFileName, operationCountsOf, isExtractable, parseAndroidOtaPayload, withAndroidOtaPayloadSignature, writeExtents, destinationExtentBytes, androidOtaDistinctOperationDataBytes, androidOtaExtractRefusalError, chargeReconstructionWork, hasCompleteExtentCoverage, reconstructAndroidOtaPartitionCooperative;
function init_androidOtaPayload() {
	return (init_androidOtaPayload = __esmMin((() => {
		init_binaryContainer();
		init_zstandardExactFrame();
		init_zstandardFrameAllowance();
		init_configurationErrors();
		init_sha256Hex();
		init_parseFailure();
		init_result();
		ANDROID_OTA_MAGIC = "CrAU";
		ANDROID_OTA_MAGIC_BYTES = Buffer.from(ANDROID_OTA_MAGIC, "latin1");
		ANDROID_OTA_MAJOR_VERSION = 2n;
		ANDROID_OTA_HEADER_V2_BYTES = 24;
		ANDROID_OTA_MAX_MANIFEST_BYTES = 16 * 1024 * 1024;
		ANDROID_OTA_MAX_PARTITIONS = 4096;
		ANDROID_OTA_MAX_OPERATIONS = 65536;
		ANDROID_OTA_MAX_OPERATIONS_TOTAL = 262144;
		ANDROID_OTA_MAX_EXTENTS_TOTAL = 1048576;
		ANDROID_OTA_MAX_SIGNATURE_BYTES = 1024 * 1024;
		ANDROID_OTA_MAX_SIGNATURES = 64;
		ANDROID_OTA_MAX_GROUPS = 256;
		ANDROID_OTA_MAX_GROUP_PARTITION_NAMES = 4096;
		ANDROID_OTA_MAX_APEX = 4096;
		ANDROID_OTA_MAX_EXTRACT_BYTES = 32 * 1024 * 1024;
		ANDROID_OTA_MAX_OPERATION_DATA_BYTES = 32 * 1024 * 1024;
		ANDROID_OTA_DEFAULT_BLOCK_SIZE = 4096;
		ANDROID_OTA_PAYLOAD_LIMITATIONS = {
			inventoryScope: "Android OTA payload inventory reads the CrAU header and DeltaArchiveManifest. Signatures are not verified, delta operations are not applied, and partition images are reconstructed only from REPLACE, ZERO, and REPLACE_ZSTD operations.",
			signaturesUnverified: "Metadata and payload signatures were parsed for size and signature count only; they were not verified.",
			blobTruncated: "The payload blob is truncated; partition inventory comes from the manifest and operation data past the end of the file was not read.",
			unsupportedOperations: "Delta and compressed operations other than REPLACE_ZSTD are not applied; those partitions cannot be reconstructed.",
			missingPartitionSize: "A partition without a new_partition_info size cannot be reconstructed.",
			partitionSizeLimit: `A partition larger than the fixed ${String(32 * 1024 * 1024)}-byte extraction ceiling is inventoried but not reconstructed.`,
			partitionBlobTruncated: "A partition whose operation data extends past the end of the payload file cannot be reconstructed."
		};
		androidOtaExtractRefusalLimitation = (refusal) => ({
			unsupported_operations: ANDROID_OTA_PAYLOAD_LIMITATIONS.unsupportedOperations,
			missing_size: ANDROID_OTA_PAYLOAD_LIMITATIONS.missingPartitionSize,
			size_limit: ANDROID_OTA_PAYLOAD_LIMITATIONS.partitionSizeLimit,
			blob_truncated: ANDROID_OTA_PAYLOAD_LIMITATIONS.partitionBlobTruncated
		})[refusal];
		INSTALL_OPERATION_NAMES = {
			0: "REPLACE",
			1: "REPLACE_BZ",
			2: "MOVE",
			3: "BSDIFF",
			4: "SOURCE_COPY",
			5: "SOURCE_BSDIFF",
			6: "ZERO",
			7: "DISCARD",
			8: "REPLACE_XZ",
			9: "PUFFDIFF",
			10: "BROTLI_BSDIFF",
			11: "ZUCCHINI",
			12: "LZ4DIFF_BSDIFF",
			13: "LZ4DIFF_PUFFDIFF",
			14: "REPLACE_ZSTD"
		};
		EXTRACTABLE_TYPES = new Set([
			0,
			6,
			14
		]);
		ANDROID_OTA_FORMAT = "android-ota-payload";
		malformed$3 = (message) => malformedInput(ANDROID_OTA_FORMAT, message);
		truncated$2 = (message) => err(truncatedInput(ANDROID_OTA_FORMAT, message));
		unsupportedVersion$1 = (majorVersion) => unsupportedInput(ANDROID_OTA_FORMAT, androidOtaUnsupportedVersion(majorVersion), {
			offset: 4,
			field: "major_version"
		});
		capacity$1 = (name, maximum, unit) => decodeLimit(ANDROID_OTA_FORMAT, `Android OTA payload ${name} exceeds the fixed ${String(maximum)}-${unit} ceiling`, {
			name: `Android OTA payload ${name}`,
			maximum
		});
		zstdWorkRefusal = (decoded) => {
			const facts = zstandardWorkLimitFacts({
				maxFrames: decoded.value ?? 0,
				source: decoded.source ?? "default"
			});
			return {
				_tag: "ZstandardFrameWorkRefusal",
				...facts,
				offset: decoded.offset,
				message: `${facts.setting} is ${String(facts.value)} (source ${facts.source}, range ${String(facts.minimum)}..${String(facts.maximum)})`
			};
		};
		androidOtaUnsupportedVersion = (version) => `Android OTA payload major version ${String(version)} is unsupported; this reader supports version 2 only`;
		hasAndroidOtaPayloadMagic = (prefix) => prefix.length >= 4 && prefix.subarray(0, 4).equals(ANDROID_OTA_MAGIC_BYTES);
		readAndroidOtaMajorVersion = (bytes) => bytes.length < 12 ? undefined : readUint64At(bytes, 4, false);
		recognizeAndroidOtaPayload = (prefix) => {
			if (!hasAndroidOtaPayloadMagic(prefix)) return undefined;
			const version = readAndroidOtaMajorVersion(prefix);
			return version === undefined || version === 2n ? { state: "recognized" } : {
				state: "refused",
				reason: androidOtaUnsupportedVersion(version)
			};
		};
		asSafeInt = (value) => {
			const numeric = Number(BigInt(value));
			return Number.isSafeInteger(numeric) ? numeric : null;
		};
		asSafeUint = (value, label) => {
			const numeric = asSafeInt(value);
			if (numeric === null || numeric < 0) return err(malformed$3(`${label} is not an exact nonnegative extent`));
			return ok(numeric);
		};
		hex$1 = (bytes) => Buffer.from(bytes.buffer, bytes.byteOffset, bytes.byteLength).toString("hex");
		protobufFailure = (cause) => malformed$3(cause instanceof Error ? `DeltaArchiveManifest protobuf is truncated or malformed: ${cause.message}` : "DeltaArchiveManifest protobuf is truncated or malformed");
		fail$1 = (failure) => {
			throw failure;
		};
		unwrap = (result) => {
			if (result.ok) return result.value;
			return fail$1(result.error);
		};
		readSafeUint = (reader, label) => unwrap(asSafeUint(reader.uint64(), label));
		walk = (bytes, visit) => {
			try {
				const reader = new BinaryReader(bytes);
				while (reader.pos < reader.len) {
					const [field, wire] = reader.tag();
					visit(field, wire, reader);
				}
				return ok(undefined);
			} catch (cause) {
				return err(cause instanceof ParseFailureError ? cause : protobufFailure(cause));
			}
		};
		parseAndroidOtaHeader = (bytes, fileSize) => {
			if (!Number.isSafeInteger(fileSize) || fileSize < 0) return err(malformed$3("Android OTA payload size is not an exact nonnegative extent"));
			if (bytes.length < 4 || Buffer.from(bytes.subarray(0, 4)).toString("latin1") !== "CrAU") return err(malformed$3("Android OTA payload magic mismatch: expected CrAU"));
			const majorVersion = readAndroidOtaMajorVersion(bytes);
			if (majorVersion !== undefined && majorVersion !== 2n) return err(unsupportedVersion$1(majorVersion));
			if (bytes.length < 24) return truncated$2(`Android OTA payload header is truncated: ${String(bytes.length)} bytes, expected ${String(24)}`);
			const manifestSize = readUint64At(bytes, 12, false);
			const metadataSignatureSize = readUint32At(bytes, 20, false);
			const size = asSafeUint(manifestSize, "manifest_size");
			if (!size.ok) return size;
			const manifestEnd = 24 + size.value;
			const blobOffset = manifestEnd + metadataSignatureSize;
			if (!Number.isSafeInteger(blobOffset)) return err(malformed$3("Android OTA payload header extents overflow"));
			if (fileSize < manifestEnd) return truncated$2(`Android OTA payload manifest is truncated: header declares ${String(size.value)} manifest bytes but the file ends at ${String(fileSize)}`);
			if (size.value > 16777216) return err(capacity$1("manifest size", ANDROID_OTA_MAX_MANIFEST_BYTES, "byte"));
			const metadataSignatureFits = blobOffset <= fileSize;
			if (metadataSignatureFits && metadataSignatureSize > 1048576) return err(capacity$1("metadata signature size", ANDROID_OTA_MAX_SIGNATURE_BYTES, "byte"));
			return ok({
				magic: ANDROID_OTA_MAGIC,
				majorVersion: 2,
				manifestSize: size.value,
				metadataSignatureSize,
				manifestOffset: 24,
				metadataPrefixEnd: metadataSignatureFits ? blobOffset : manifestEnd,
				blobOffset
			});
		};
		emptyPartitionInfo = () => ({
			size: null,
			hashHex: null
		});
		decodeExtent = (bytes) => {
			const extent = {
				startBlock: null,
				numBlocks: 0
			};
			const walked = walk(bytes, (field, wire, reader) => {
				if (field === 1 && wire === WireType.Varint) {
					const start = BigInt(reader.uint64());
					extent.startBlock = start === 18446744073709551615n ? null : Number(start);
					if (extent.startBlock !== null && !Number.isSafeInteger(extent.startBlock)) fail$1(malformed$3("extent start_block is not an exact nonnegative extent"));
					return;
				}
				if (field === 2 && wire === WireType.Varint) {
					extent.numBlocks = readSafeUint(reader, "extent num_blocks");
					return;
				}
				reader.skip(wire);
			});
			return walked.ok ? ok(extent) : walked;
		};
		decodePartitionInfo = (bytes, info) => {
			const walked = walk(bytes, (field, wire, reader) => {
				if (field === 1 && wire === WireType.Varint) {
					info.size = readSafeUint(reader, "partition size");
					return;
				}
				if (field === 2 && wire === WireType.LengthDelimited) {
					info.hashHex = hex$1(reader.bytes());
					return;
				}
				reader.skip(wire);
			});
			return walked.ok ? ok(info) : walked;
		};
		decodeOperation = (bytes, extentTotal) => {
			const operation = {
				hasType: false,
				typeCode: 0,
				dataOffset: 0,
				dataLength: 0,
				dataHashHex: null,
				srcExtents: [],
				dstExtents: []
			};
			const walked = walk(bytes, (field, wire, reader) => {
				if (field === 1 && wire === WireType.Varint) {
					operation.hasType = true;
					operation.typeCode = reader.int32();
					if (operation.typeCode < 0) fail$1(malformed$3("InstallOperation type is negative"));
					return;
				}
				if (field === 2 && wire === WireType.Varint) {
					operation.dataOffset = readSafeUint(reader, "operation data_offset");
					return;
				}
				if (field === 3 && wire === WireType.Varint) {
					operation.dataLength = readSafeUint(reader, "operation data_length");
					return;
				}
				if ((field === 4 || field === 6) && wire === WireType.LengthDelimited) {
					if (extentTotal.count >= 1048576) fail$1(capacity$1("extent total", ANDROID_OTA_MAX_EXTENTS_TOTAL, "extent"));
					extentTotal.count += 1;
					(field === 4 ? operation.srcExtents : operation.dstExtents).push(unwrap(decodeExtent(reader.bytes())));
					return;
				}
				if (field === 8 && wire === WireType.LengthDelimited) {
					const digest = reader.bytes();
					if (digest.length !== 0 && digest.length !== 32) fail$1(malformed$3("operation data_sha256_hash must be 32 bytes or empty"));
					operation.dataHashHex = digest.length === 0 ? null : hex$1(digest);
					return;
				}
				reader.skip(wire);
			});
			if (!walked.ok) return walked;
			if (!operation.hasType) return err(malformed$3("InstallOperation is missing type"));
			return ok(operation);
		};
		decodePartition = (bytes, operationTotal, extentTotal) => {
			const partition = {
				name: undefined,
				runPostinstall: null,
				postinstallPath: null,
				filesystemType: null,
				oldPartitionInfo: null,
				newPartitionInfo: emptyPartitionInfo(),
				operations: [],
				version: null,
				mergeOperationCount: 0,
				estimateCowSize: null
			};
			const walked = walk(bytes, (field, wire, reader) => {
				if (field === 1 && wire === WireType.LengthDelimited) {
					partition.name = reader.string();
					return;
				}
				if (field === 2 && wire === WireType.Varint) {
					partition.runPostinstall = reader.bool();
					return;
				}
				if (field === 3 && wire === WireType.LengthDelimited) {
					partition.postinstallPath = reader.string();
					return;
				}
				if (field === 4 && wire === WireType.LengthDelimited) {
					partition.filesystemType = reader.string();
					return;
				}
				if (field === 6 && wire === WireType.LengthDelimited) {
					partition.oldPartitionInfo = unwrap(decodePartitionInfo(reader.bytes(), partition.oldPartitionInfo ?? emptyPartitionInfo()));
					return;
				}
				if (field === 7 && wire === WireType.LengthDelimited) {
					partition.newPartitionInfo = unwrap(decodePartitionInfo(reader.bytes(), partition.newPartitionInfo));
					return;
				}
				if (field === 8 && wire === WireType.LengthDelimited) {
					if (partition.operations.length >= 65536) fail$1(capacity$1("operations per partition", ANDROID_OTA_MAX_OPERATIONS, "operation"));
					if (operationTotal.count >= 262144) fail$1(capacity$1("operation total", ANDROID_OTA_MAX_OPERATIONS_TOTAL, "operation"));
					partition.operations.push(unwrap(decodeOperation(reader.bytes(), extentTotal)));
					operationTotal.count += 1;
					return;
				}
				if (field === 17 && wire === WireType.LengthDelimited) {
					partition.version = reader.string();
					return;
				}
				if (field === 18 && wire === WireType.LengthDelimited) {
					reader.skip(wire);
					partition.mergeOperationCount += 1;
					return;
				}
				if (field === 19 && wire === WireType.Varint) {
					partition.estimateCowSize = readSafeUint(reader, "estimate_cow_size");
					return;
				}
				reader.skip(wire);
			});
			if (!walked.ok) {
				const cause = walked.error;
				return err(cause);
			}
			if (partition.name === undefined) return err(malformed$3("PartitionUpdate is missing partition_name"));
			return ok(partition);
		};
		decodeGroup = (bytes, partitionNameTotal) => {
			const group = {
				name: undefined,
				size: null,
				partitionNames: []
			};
			const walked = walk(bytes, (field, wire, reader) => {
				if (field === 1 && wire === WireType.LengthDelimited) {
					group.name = reader.string();
					return;
				}
				if (field === 2 && wire === WireType.Varint) {
					group.size = readSafeUint(reader, "dynamic partition group size");
					return;
				}
				if (field === 3 && wire === WireType.LengthDelimited) {
					if (partitionNameTotal.count >= 4096) fail$1(capacity$1("dynamic partition group partition_names total", ANDROID_OTA_MAX_GROUP_PARTITION_NAMES, "name"));
					partitionNameTotal.count += 1;
					group.partitionNames.push(reader.string());
					return;
				}
				reader.skip(wire);
			});
			if (!walked.ok) return walked;
			if (group.name === undefined) return err(malformed$3("DynamicPartitionGroup is missing name"));
			return ok(group);
		};
		decodeApex = (bytes) => {
			const apex = {
				packageName: null,
				version: null,
				isCompressed: null,
				decompressedSize: null
			};
			const walked = walk(bytes, (field, wire, reader) => {
				if (field === 1 && wire === WireType.LengthDelimited) {
					apex.packageName = reader.string();
					return;
				}
				if (field === 2 && wire === WireType.Varint) {
					apex.version = asSafeInt(reader.int64());
					return;
				}
				if (field === 3 && wire === WireType.Varint) {
					apex.isCompressed = reader.bool();
					return;
				}
				if (field === 4 && wire === WireType.Varint) {
					apex.decompressedSize = asSafeInt(reader.int64());
					return;
				}
				reader.skip(wire);
			});
			return walked.ok ? ok(apex) : walked;
		};
		decodeDynamicMetadata = (bytes, draft) => {
			draft.hasDynamicMetadata = true;
			return walk(bytes, (field, wire, reader) => {
				if (field === 1 && wire === WireType.LengthDelimited) {
					if (draft.groups.length >= 256) fail$1(capacity$1("dynamic partition groups", 256, "group"));
					draft.groups.push(unwrap(decodeGroup(reader.bytes(), draft.groupPartitionNameTotal)));
					return;
				}
				if (field === 2 && wire === WireType.Varint) {
					draft.snapshotEnabled = reader.bool();
					return;
				}
				if (field === 3 && wire === WireType.Varint) {
					draft.vabcEnabled = reader.bool();
					return;
				}
				if (field === 4 && wire === WireType.LengthDelimited) {
					draft.vabcCompressionParam = reader.string();
					return;
				}
				reader.skip(wire);
			});
		};
		countAndroidOtaSignatures = (bytes) => {
			let count = 0;
			const walked = walk(bytes, (field, wire, reader) => {
				if (field === 1 && wire === WireType.LengthDelimited) {
					reader.skip(wire);
					count += 1;
					if (count > 64) fail$1(capacity$1("signature count", 64, "signature"));
					return;
				}
				reader.skip(wire);
			});
			return walked.ok ? ok(count) : walked;
		};
		decodeManifest = (bytes) => {
			const draft = {
				blockSize: ANDROID_OTA_DEFAULT_BLOCK_SIZE,
				signaturesOffset: null,
				signaturesSize: null,
				minorVersion: 0,
				partitions: [],
				maxTimestamp: null,
				partialUpdate: null,
				securityPatchLevel: null,
				groups: [],
				snapshotEnabled: null,
				vabcEnabled: null,
				vabcCompressionParam: null,
				hasDynamicMetadata: false,
				apex: [],
				operationTotal: 0,
				groupPartitionNameTotal: { count: 0 }
			};
			const operationTotal = { count: 0 };
			const extentTotal = { count: 0 };
			const walked = walk(bytes, (field, wire, reader) => {
				if (field === 3 && wire === WireType.Varint) {
					const size = readSafeUint(reader, "block_size");
					if (size === 0) fail$1(malformed$3("manifest block_size is zero"));
					draft.blockSize = size;
					return;
				}
				if (field === 4 && wire === WireType.Varint) {
					draft.signaturesOffset = readSafeUint(reader, "signatures_offset");
					return;
				}
				if (field === 5 && wire === WireType.Varint) {
					draft.signaturesSize = readSafeUint(reader, "signatures_size");
					return;
				}
				if (field === 12 && wire === WireType.Varint) {
					draft.minorVersion = readSafeUint(reader, "minor_version");
					return;
				}
				if (field === 13 && wire === WireType.LengthDelimited) {
					if (draft.partitions.length >= 4096) fail$1(capacity$1("partition count", ANDROID_OTA_MAX_PARTITIONS, "partition"));
					draft.partitions.push(unwrap(decodePartition(reader.bytes(), operationTotal, extentTotal)));
					return;
				}
				if (field === 14 && wire === WireType.Varint) {
					draft.maxTimestamp = reader.int64();
					return;
				}
				if (field === 15 && wire === WireType.LengthDelimited) {
					unwrap(decodeDynamicMetadata(reader.bytes(), draft));
					return;
				}
				if (field === 16 && wire === WireType.Varint) {
					draft.partialUpdate = reader.bool();
					return;
				}
				if (field === 17 && wire === WireType.LengthDelimited) {
					if (draft.apex.length >= 4096) fail$1(capacity$1("apex_info count", ANDROID_OTA_MAX_APEX, "entry"));
					draft.apex.push(unwrap(decodeApex(reader.bytes())));
					return;
				}
				if (field === 18 && wire === WireType.LengthDelimited) {
					draft.securityPatchLevel = reader.string();
					return;
				}
				reader.skip(wire);
			});
			if (!walked.ok) return walked;
			draft.operationTotal = operationTotal.count;
			return ok(draft);
		};
		partitionFileName = (name, index, state) => {
			const stem = name.replace(/[^A-Za-z0-9._-]+/gu, "_").replace(/^\.+/u, "") || `partition-${String(index)}`;
			const withExt = stem.endsWith(".img") ? stem : `${stem}.img`;
			let candidate = withExt;
			if (state.used.has(candidate)) {
				let suffix = state.nextSuffix.get(stem) ?? 1;
				do {
					candidate = `${stem}-${String(suffix)}.img`;
					suffix += 1;
				} while (state.used.has(candidate));
				state.nextSuffix.set(stem, suffix);
			}
			state.used.add(candidate);
			return candidate;
		};
		operationCountsOf = (operations) => {
			const counts = new Map();
			for (const operation of operations) counts.set(operation.typeCode, (counts.get(operation.typeCode) ?? 0) + 1);
			return [...counts.entries()].sort((left, right) => left[0] - right[0]).map(([type_code, count]) => ({
				type: INSTALL_OPERATION_NAMES[type_code] ?? "unknown",
				type_code,
				count
			}));
		};
		isExtractable = (operations) => operations.length > 0 && operations.every((operation) => EXTRACTABLE_TYPES.has(operation.typeCode));
		parseAndroidOtaPayload = (header, metadata, fileSize) => {
			if (metadata.length < header.manifestSize) return truncated$2(`Android OTA payload manifest is truncated: header declares ${String(header.manifestSize)} bytes starting at ${String(header.manifestOffset)}`);
			const manifest = decodeManifest(metadata.subarray(0, header.manifestSize));
			if (!manifest.ok) return manifest;
			let metadataSignatureCount = null;
			const metadataBytes = header.metadataPrefixEnd - header.manifestOffset;
			if (metadataBytes > header.manifestSize && metadata.length >= metadataBytes) {
				const counted = countAndroidOtaSignatures(metadata.subarray(header.manifestSize, metadataBytes));
				if (!counted.ok) return counted;
				metadataSignatureCount = counted.value;
			}
			const { signaturesOffset, signaturesSize } = manifest.value;
			const signatureDeclaration = signaturesOffset === null || signaturesSize === null ? null : {
				blobOffset: signaturesOffset,
				size: signaturesSize
			};
			let payloadSignatureRange = null;
			let blobTruncated = fileSize < header.blobOffset;
			let declaredBlobEnd = 0;
			if (signatureDeclaration !== null) {
				const { blobOffset, size } = signatureDeclaration;
				const offset = header.blobOffset + blobOffset;
				const end = offset + size;
				if (!Number.isSafeInteger(end) || end > fileSize) blobTruncated = true;
				else {
					if (size > 1048576) return err(capacity$1("payload signature size", ANDROID_OTA_MAX_SIGNATURE_BYTES, "byte"));
					if (size > 0) payloadSignatureRange = {
						offset,
						bytes: size
					};
					declaredBlobEnd = blobOffset + size;
				}
			}
			const blobAvailable = Math.max(0, fileSize - header.blobOffset);
			for (const partition of manifest.value.partitions) {
				for (const operation of partition.operations) {
					if (operation.dataLength === 0) continue;
					const end = operation.dataOffset + operation.dataLength;
					if (!Number.isSafeInteger(end) || end < operation.dataOffset) return err(malformed$3("operation data extent overflows"));
					if (signatureDeclaration !== null && end > signatureDeclaration.blobOffset) return err(malformed$3(`operation data extent ${String(operation.dataOffset)}+${String(operation.dataLength)} overruns the ${String(signatureDeclaration.blobOffset)}-byte payload blob`));
					if (end > blobAvailable) blobTruncated = true;
					declaredBlobEnd = Math.max(declaredBlobEnd, end);
				}
			}
			const nameState = {
				used: new Set(),
				nextSuffix: new Map()
			};
			const partitions = manifest.value.partitions.map((partition, index) => {
				const sourceOps = partition.operations;
				const operations = new Array(sourceOps.length);
				let needsBlob = false;
				let blobFits = true;
				for (let opIndex = 0; opIndex < sourceOps.length; opIndex += 1) {
					const operation = sourceOps[opIndex];
					if (operation.dataLength > 0) {
						needsBlob = true;
						if (operation.dataOffset + operation.dataLength > blobAvailable) blobFits = false;
					}
					operations[opIndex] = {
						typeCode: operation.typeCode,
						typeName: INSTALL_OPERATION_NAMES[operation.typeCode] ?? "unknown",
						dataOffset: operation.dataOffset,
						dataLength: operation.dataLength,
						dataHashHex: operation.dataHashHex,
						srcExtents: operation.srcExtents,
						dstExtents: operation.dstExtents
					};
				}
				const size = partition.newPartitionInfo.size;
				const extractRefusal = !isExtractable(partition.operations) ? "unsupported_operations" : size === null ? "missing_size" : size > 33554432 ? "size_limit" : needsBlob && !blobFits ? "blob_truncated" : null;
				return {
					index,
					name: partition.name,
					path: partitionFileName(partition.name, index, nameState),
					newPartitionInfo: {
						size: partition.newPartitionInfo.size,
						hashHex: partition.newPartitionInfo.hashHex
					},
					oldPartitionInfo: partition.oldPartitionInfo === null ? null : {
						size: partition.oldPartitionInfo.size,
						hashHex: partition.oldPartitionInfo.hashHex
					},
					version: partition.version,
					runPostinstall: partition.runPostinstall,
					postinstallPath: partition.postinstallPath,
					filesystemType: partition.filesystemType,
					operations,
					operationCounts: operationCountsOf(partition.operations),
					totalDataLength: operations.reduce((total, operation) => total + operation.dataLength, 0),
					mergeOperationCount: partition.mergeOperationCount,
					estimateCowSize: partition.estimateCowSize,
					extractable: extractRefusal === null,
					extractRefusal
				};
			});
			const unclaimedSuffixBytes = blobTruncated ? 0 : blobAvailable - declaredBlobEnd;
			const limitations = [ANDROID_OTA_PAYLOAD_LIMITATIONS.inventoryScope, ANDROID_OTA_PAYLOAD_LIMITATIONS.signaturesUnverified];
			if (blobTruncated) limitations.push(ANDROID_OTA_PAYLOAD_LIMITATIONS.blobTruncated);
			if (unclaimedSuffixBytes > 0) limitations.push(`Android OTA payload has ${String(unclaimedSuffixBytes)} byte(s) at offset ${String(fileSize - unclaimedSuffixBytes)} after the declared data and signature; they were not inventoried.`);
			for (const refusal of new Set(partitions.flatMap((partition) => partition.extractRefusal === null ? [] : [partition.extractRefusal]))) limitations.push(androidOtaExtractRefusalLimitation(refusal));
			const rawTimestamp = manifest.value.maxTimestamp;
			const maxTimestamp = rawTimestamp === null ? null : asSafeInt(rawTimestamp);
			if (rawTimestamp !== null && maxTimestamp === null) limitations.push("max_timestamp is outside the exact integer range this reader reports.");
			return ok({
				header,
				fileSize,
				blockSize: manifest.value.blockSize,
				minorVersion: manifest.value.minorVersion,
				payloadKind: manifest.value.minorVersion === 0 ? "full" : "delta",
				maxTimestamp,
				partialUpdate: manifest.value.partialUpdate,
				securityPatchLevel: manifest.value.securityPatchLevel,
				signaturesOffset: manifest.value.signaturesOffset,
				signaturesSize: manifest.value.signaturesSize,
				metadataSignatureBlobSize: header.metadataSignatureSize,
				metadataSignatureCount,
				payloadSignatureBlobSize: signatureDeclaration?.size ?? null,
				payloadSignatureRange,
				payloadSignatureCount: null,
				partitions,
				dynamicPartitionGroups: manifest.value.groups.map((group) => ({
					name: group.name,
					size: group.size,
					partitionNames: group.partitionNames
				})),
				snapshotEnabled: manifest.value.hasDynamicMetadata ? manifest.value.snapshotEnabled : null,
				vabcEnabled: manifest.value.hasDynamicMetadata ? manifest.value.vabcEnabled : null,
				vabcCompressionParam: manifest.value.hasDynamicMetadata ? manifest.value.vabcCompressionParam : null,
				apexInfo: manifest.value.apex,
				blobTruncated,
				unclaimedSuffixBytes,
				limitations
			});
		};
		withAndroidOtaPayloadSignature = (payload, signature) => {
			if (payload.payloadSignatureRange?.bytes !== signature.length) return err(malformed$3("payload signature blob length does not match signatures_size"));
			const count = countAndroidOtaSignatures(signature);
			return count.ok ? ok({
				...payload,
				payloadSignatureCount: count.value
			}) : count;
		};
		writeExtents = (image, extents, blockSize, data, fillZero) => {
			const blockAlignedEnd = Math.ceil(image.length / blockSize) * blockSize;
			let cursor = 0;
			let span = 0;
			for (const extent of extents) {
				if (extent.numBlocks === 0) continue;
				if (extent.startBlock === null) return err(malformed$3("InstallOperation destination extent has no start_block"));
				const start = extent.startBlock * blockSize;
				const extentBytes = extent.numBlocks * blockSize;
				if (!Number.isSafeInteger(start) || start < 0 || start >= image.length || extentBytes > blockAlignedEnd - start) return err(malformed$3("InstallOperation destination extent overruns the partition image"));
				const length = Math.min(extentBytes, image.length - start);
				span += extentBytes;
				if (fillZero) {
					image.fill(0, start, start + length);
					continue;
				}
				if (data.length - cursor < length) return err(malformed$3("InstallOperation data is shorter than its destination extents"));
				image.set(data.subarray(cursor, cursor + length), start);
				cursor += extentBytes;
			}
			if (!fillZero && data.length > span) return err(malformed$3("InstallOperation data is longer than its destination extents"));
			return ok(undefined);
		};
		destinationExtentBytes = (extents, blockSize) => {
			let total = 0;
			for (const extent of extents) {
				if (!Number.isSafeInteger(extent.numBlocks) || extent.numBlocks < 0) return err(capacity$1("REPLACE_ZSTD decoded output", ANDROID_OTA_MAX_EXTRACT_BYTES, "byte"));
				if (extent.numBlocks > 0 && blockSize > Math.floor(Number.MAX_SAFE_INTEGER / extent.numBlocks)) return err(capacity$1("REPLACE_ZSTD decoded output", ANDROID_OTA_MAX_EXTRACT_BYTES, "byte"));
				const bytes = extent.numBlocks * blockSize;
				if (total > Number.MAX_SAFE_INTEGER - bytes) return err(capacity$1("REPLACE_ZSTD decoded output", ANDROID_OTA_MAX_EXTRACT_BYTES, "byte"));
				total += bytes;
			}
			return ok(total);
		};
		androidOtaDistinctOperationDataBytes = (operations) => {
			const seen = new Set();
			let total = 0;
			for (const operation of operations) {
				if (operation.dataLength === 0) continue;
				const key = `${String(operation.dataOffset)}:${String(operation.dataLength)}`;
				if (seen.has(key)) continue;
				seen.add(key);
				if (!Number.isSafeInteger(operation.dataLength) || operation.dataLength < 0 || total > Number.MAX_SAFE_INTEGER - operation.dataLength) return err(capacity$1("partition operation data", ANDROID_OTA_MAX_OPERATION_DATA_BYTES, "byte"));
				total += operation.dataLength;
			}
			if (total > 33554432) return err(capacity$1("partition operation data", ANDROID_OTA_MAX_OPERATION_DATA_BYTES, "byte"));
			return ok(total);
		};
		androidOtaExtractRefusalError = (partition) => {
			switch (partition.extractRefusal) {
				case null: return null;
				case "unsupported_operations": {
					const unsupported = partition.operations.find((operation) => !EXTRACTABLE_TYPES.has(operation.typeCode));
					return {
						_tag: "AndroidOtaPayloadUnsupportedOperation",
						message: `Android OTA partition ${partition.name} uses unsupported operation ${unsupported?.typeName ?? "unknown"}`,
						typeCode: unsupported?.typeCode ?? -1
					};
				}
				case "missing_size": return malformed$3(`Android OTA partition ${partition.name} has no new_partition_info size`);
				case "size_limit": return capacity$1("extracted partition size", ANDROID_OTA_MAX_EXTRACT_BYTES, "byte");
				case "blob_truncated": return {
					_tag: "AndroidOtaPayloadBlobTruncated",
					message: `Android OTA partition ${partition.name} reads operation data past the end of the payload file`
				};
			}
		};
		chargeReconstructionWork = (operations, blockSize) => {
			if (blockSize <= 0 || !Number.isSafeInteger(blockSize)) return err(malformed$3("block_size is not a positive extent"));
			let work = 0;
			for (const operation of operations) {
				const dstBytes = destinationExtentBytes(operation.dstExtents, blockSize);
				if (!dstBytes.ok) return dstBytes;
				work += dstBytes.value;
				if (work > 33554432) return err(capacity$1("partition reconstruction work", ANDROID_OTA_MAX_EXTRACT_BYTES, "byte"));
			}
			return ok(work);
		};
		hasCompleteExtentCoverage = (operations, imageSize, blockSize) => {
			const blockCount = Math.ceil(imageSize / blockSize);
			if (blockCount === 0) return true;
			const spans = [];
			for (const operation of operations) {
				for (const extent of operation.dstExtents) {
					if (extent.numBlocks === 0) continue;
					if (extent.startBlock === null) return false;
					spans.push([extent.startBlock, extent.startBlock + extent.numBlocks]);
				}
			}
			spans.sort((left, right) => left[0] - right[0]);
			let coveredUntil = 0;
			for (const [start, end] of spans) {
				if (start > coveredUntil) return false;
				if (end > coveredUntil) coveredUntil = end;
				if (coveredUntil >= blockCount) return true;
			}
			return false;
		};
		reconstructAndroidOtaPartitionCooperative = async (partition, blockSize, readBlob, pause, options = {}) => {
			const steps = reconstructAndroidOtaPartitionSteps(partition, blockSize, readBlob, options);
			let step = steps.next();
			while (!step.done) {
				const { raw, maxOutputLength } = step.value;
				step = steps.next(await decodeZstandardFramesCooperative(raw, { maxOutputLength }, pause));
			}
			return step.value;
		};
	})))();
}

// dist/domain/firmware/androidVbmeta.js
var AVB_MAGIC, AVB_MAGIC_BYTES, AVB_HEADER_SIZE, AVB_RELEASE_STRING_SIZE, AVB_BLOCK_ALIGNMENT, AVB_DESCRIPTOR_ALIGNMENT, AVB_UNKNOWN_TAGS_NAMED, AVB_SUPPORTED_MAJOR, AVB_ALGORITHM, ALGORITHM_NAMES, AVB_HEADER_FLAG, AVB_HASHTREE_FLAG, AVB_HASH_FLAG, AVB_CHAIN_PARTITION_FLAG, AVB_KERNEL_CMDLINE_FLAG, AVB_DESCRIPTOR_TAG, HEADER_FLAGS, HASHTREE_FLAGS, HASH_FLAGS, CHAIN_FLAGS, CMDLINE_FLAGS, FORMAT$2, AUTHENTICATION_BLOCK_LIMIT, AUXILIARY_BLOCK_LIMIT, DESCRIPTOR_BYTES_LIMIT, DESCRIPTOR_COUNT_LIMIT, HEX_FIELD_LIMIT, androidVbmetaHostBounds, ANDROID_VBMETA_LIMIT_SETTINGS, ANDROID_VBMETA_LIMITATIONS, hasAndroidVbmetaMagic, caught, malformed$2, truncated$1, capacity, requireFileSize, readers, readerFor, u32, u64, requireAdmitted, u64Decimal, u64Safe, rangeInside, requireBlockAligned, flagNames, hexField, textField, cStringField, nonzero, androidVbmetaImageExtent, requireBody, tailParts, partitionName, parseProperty, parseHashDescriptor, parseCmdline, parseChain, parseDescriptor, unknownTagsLimitation, descriptorFailureLimitation, countDescriptorHeaders, readDescriptor, walkDescriptors, parseAndroidVbmeta;
function init_androidVbmeta() {
	return (init_androidVbmeta = __esmMin((() => {
		init_flagNames();
		init_sha256Hex();
		init_artifactReaderLimits();
		init_binaryContainer();
		init_boundedList();
		init_parseFailure();
		init_result();
		init_strictUtf8();
		AVB_MAGIC = "AVB0";
		AVB_MAGIC_BYTES = Buffer.from(AVB_MAGIC);
		AVB_HEADER_SIZE = 256;
		AVB_RELEASE_STRING_SIZE = 48;
		AVB_BLOCK_ALIGNMENT = 64;
		AVB_DESCRIPTOR_ALIGNMENT = 8;
		AVB_UNKNOWN_TAGS_NAMED = 8;
		AVB_SUPPORTED_MAJOR = 1;
		AVB_ALGORITHM = {
			NONE: 0,
			SHA256_RSA2048: 1,
			SHA256_RSA4096: 2,
			SHA256_RSA8192: 3,
			SHA512_RSA2048: 4,
			SHA512_RSA4096: 5,
			SHA512_RSA8192: 6
		};
		ALGORITHM_NAMES = [
			"NONE",
			"SHA256_RSA2048",
			"SHA256_RSA4096",
			"SHA256_RSA8192",
			"SHA512_RSA2048",
			"SHA512_RSA4096",
			"SHA512_RSA8192"
		];
		AVB_HEADER_FLAG = {
			HASHTREE_DISABLED: 1,
			VERIFICATION_DISABLED: 2
		};
		AVB_HASHTREE_FLAG = {
			DO_NOT_USE_AB: 1,
			CHECK_AT_MOST_ONCE: 2
		};
		AVB_HASH_FLAG = { DO_NOT_USE_AB: 1 };
		AVB_CHAIN_PARTITION_FLAG = { DO_NOT_USE_AB: 1 };
		AVB_KERNEL_CMDLINE_FLAG = {
			USE_ONLY_IF_HASHTREE_NOT_DISABLED: 1,
			USE_ONLY_IF_HASHTREE_DISABLED: 2
		};
		AVB_DESCRIPTOR_TAG = {
			PROPERTY: 0,
			HASHTREE: 1,
			HASH: 2,
			KERNEL_CMDLINE: 3,
			CHAIN_PARTITION: 4
		};
		HEADER_FLAGS = [[AVB_HEADER_FLAG.HASHTREE_DISABLED, "HASHTREE_DISABLED"], [AVB_HEADER_FLAG.VERIFICATION_DISABLED, "VERIFICATION_DISABLED"]];
		HASHTREE_FLAGS = [[AVB_HASHTREE_FLAG.DO_NOT_USE_AB, "DO_NOT_USE_AB"], [AVB_HASHTREE_FLAG.CHECK_AT_MOST_ONCE, "CHECK_AT_MOST_ONCE"]];
		HASH_FLAGS = [[AVB_HASH_FLAG.DO_NOT_USE_AB, "DO_NOT_USE_AB"]];
		CHAIN_FLAGS = [[AVB_CHAIN_PARTITION_FLAG.DO_NOT_USE_AB, "DO_NOT_USE_AB"]];
		CMDLINE_FLAGS = [[AVB_KERNEL_CMDLINE_FLAG.USE_ONLY_IF_HASHTREE_NOT_DISABLED, "USE_ONLY_IF_HASHTREE_NOT_DISABLED"], [AVB_KERNEL_CMDLINE_FLAG.USE_ONLY_IF_HASHTREE_DISABLED, "USE_ONLY_IF_HASHTREE_DISABLED"]];
		FORMAT$2 = "android-vbmeta";
		AUTHENTICATION_BLOCK_LIMIT = "Android vbmeta authentication block";
		AUXILIARY_BLOCK_LIMIT = "Android vbmeta auxiliary block";
		DESCRIPTOR_BYTES_LIMIT = "Android vbmeta descriptor bytes";
		DESCRIPTOR_COUNT_LIMIT = "Android vbmeta descriptor count";
		HEX_FIELD_LIMIT = "Android vbmeta hex field bytes";
		androidVbmetaHostBounds = { maxStringLength: constants$1.MAX_STRING_LENGTH };
		ANDROID_VBMETA_LIMIT_SETTINGS = new Map([
			[AUTHENTICATION_BLOCK_LIMIT, {
				setting: "authentication_block_bytes",
				unit: "bytes"
			}],
			[AUXILIARY_BLOCK_LIMIT, {
				setting: "auxiliary_block_bytes",
				unit: "bytes"
			}],
			[DESCRIPTOR_BYTES_LIMIT, {
				setting: "descriptor_bytes",
				unit: "bytes"
			}],
			[DESCRIPTOR_COUNT_LIMIT, {
				setting: "descriptor_count",
				unit: "count"
			}]
		]);
		ANDROID_VBMETA_LIMITATIONS = {
			unverified: "Signatures, hashes, and hashtree digests are recorded and not verified.",
			untrusted: "Release strings, property values, kernel command lines, and partition names are target-derived and untrusted."
		};
		hasAndroidVbmetaMagic = (prefix) => prefix.length >= 4 && prefix.subarray(0, 4).equals(AVB_MAGIC_BYTES);
		caught = (read) => {
			try {
				return ok(read());
			} catch (cause) {
				if (!(cause instanceof ParseFailureError)) throw cause;
				return err(cause);
			}
		};
		malformed$2 = (detail, field, offset) => {
			throw malformedInput(FORMAT$2, detail, {
				...field === undefined ? {} : { field },
				...offset === undefined ? {} : { offset }
			});
		};
		truncated$1 = (detail, field, offset) => {
			throw truncatedInput(FORMAT$2, detail, {
				field,
				offset
			});
		};
		capacity = (detail, limit, field, offset) => {
			throw decodeLimit(FORMAT$2, detail, limit, {
				field,
				offset
			});
		};
		requireFileSize = (fileSize) => {
			if (!Number.isSafeInteger(fileSize) || fileSize < 0) malformed$2("file size is not a safe nonnegative integer", "file_size");
		};
		readers = new WeakMap();
		readerFor = (bytes) => {
			let reader = readers.get(bytes);
			if (reader === undefined) {
				reader = new BinaryReader$1(bytes, false, FORMAT$2);
				readers.set(bytes, reader);
			}
			return reader;
		};
		u32 = (bytes, offset) => readerFor(bytes).u32(offset);
		u64 = (bytes, offset) => readerFor(bytes).word(offset, 64);
		requireAdmitted = (value, offset, field, maximum, name) => {
			if (value > maximum) capacity(`${field} of ${String(value)} bytes exceeds the selected ${String(maximum)}-byte admission`, {
				name,
				maximum,
				required: BigInt(value)
			}, field, offset);
		};
		u64Decimal = (bytes, offset) => u64(bytes, offset).toString();
		u64Safe = (bytes, offset, field, carrierBase = 0) => {
			const value = u64(bytes, offset);
			if (value > BigInt(Number.MAX_SAFE_INTEGER)) malformed$2(`${field} exceeds a safe integer`, field, carrierBase + offset);
			return Number(value);
		};
		rangeInside = (start, size, block, field, offsetField) => {
			if (start > block || size > block - start) malformed$2(`${field} extends past its block`, field, start > block ? offsetField : offsetField + 8);
		};
		requireBlockAligned = (size, field) => {
			if (size % AVB_BLOCK_ALIGNMENT !== 0) malformed$2(`${field} size ${String(size)} is not a multiple of 64`, field);
		};
		flagNames = (flags, table) => {
			const names = flagNames$1(flags, table);
			const known = table.reduce((mask, [bit]) => mask | bit, 0);
			const unknown = (flags & ~known) >>> 0;
			if (unknown !== 0) names.push(`0x${unknown.toString(16)}`);
			return names;
		};
		hexField = (bytes, field, at) => {
			const maximum = Math.floor(androidVbmetaHostBounds.maxStringLength / 2);
			if (bytes.length > maximum) capacity(`${field} of ${String(bytes.length)} bytes exceeds the ${String(maximum)}-byte host string bound for hex encoding`, {
				name: HEX_FIELD_LIMIT,
				maximum,
				required: bytes.length
			}, field, at);
			return bytes.toString("hex");
		};
		textField = (bytes, field, at) => {
			const hex = hexField(bytes, field, at);
			return {
				text: decodeUtf8PreservingBomOrNull(bytes),
				hex
			};
		};
		cStringField = (field, name, at) => {
			const nul = field.indexOf(0);
			if (nul === -1) malformed$2(`${name} is not NUL-terminated`, name, at);
			return {
				text: decodeUtf8PreservingBomOrNull(field.subarray(0, nul)),
				hex: hexField(field, name, at)
			};
		};
		nonzero = (bytes) => bytes.some((byte) => byte !== 0);
		androidVbmetaImageExtent = (bytes, fileSize, limits = DEFAULT_ANDROID_VBMETA_READER_LIMITS) => caught(() => {
			requireFileSize(fileSize);
			if (bytes.length < 256) truncated$1(`header is truncated: ${String(bytes.length)} bytes available, 256 required`, "header", bytes.length);
			if (!hasAndroidVbmetaMagic(bytes)) malformed$2("magic is not AVB0", "magic", 0);
			const authenticationSize = u64Safe(bytes, 12, "authentication block");
			const auxiliarySize = u64Safe(bytes, 20, "auxiliary block");
			requireBlockAligned(authenticationSize, "authentication block");
			requireBlockAligned(auxiliarySize, "auxiliary block");
			const hashOffset = u64Safe(bytes, 32, "hash offset");
			const hashSize = u64Safe(bytes, 40, "hash size");
			const signatureOffset = u64Safe(bytes, 48, "signature offset");
			const signatureSize = u64Safe(bytes, 56, "signature size");
			const publicKeyOffset = u64Safe(bytes, 64, "public key offset");
			const publicKeySize = u64Safe(bytes, 72, "public key size");
			const publicKeyMetadataOffset = u64Safe(bytes, 80, "public key metadata offset");
			const publicKeyMetadataSize = u64Safe(bytes, 88, "public key metadata size");
			const descriptorsOffset = u64Safe(bytes, 96, "descriptors offset");
			const descriptorsSize = u64Safe(bytes, 104, "descriptor bytes");
			rangeInside(hashOffset, hashSize, authenticationSize, "hash", 32);
			rangeInside(signatureOffset, signatureSize, authenticationSize, "signature", 48);
			rangeInside(publicKeyOffset, publicKeySize, auxiliarySize, "public key", 64);
			rangeInside(publicKeyMetadataOffset, publicKeyMetadataSize, auxiliarySize, "public key metadata", 80);
			rangeInside(descriptorsOffset, descriptorsSize, auxiliarySize, "descriptors", 96);
			const declaredEnd = BigInt(256) + BigInt(authenticationSize) + BigInt(auxiliarySize);
			if (declaredEnd > BigInt(fileSize)) truncated$1(`image is truncated: vbmeta ends at byte ${declaredEnd.toString()} but the file is ${String(fileSize)} bytes`, "image", fileSize);
			const imageSize = Number(declaredEnd);
			requireAdmitted(authenticationSize, 12, "authentication block", limits.authentication_block_bytes, AUTHENTICATION_BLOCK_LIMIT);
			requireAdmitted(auxiliarySize, 20, "auxiliary block", limits.auxiliary_block_bytes, AUXILIARY_BLOCK_LIMIT);
			requireAdmitted(descriptorsSize, 104, "descriptor bytes", limits.descriptor_bytes, DESCRIPTOR_BYTES_LIMIT);
			const releaseEnd = 128 + AVB_RELEASE_STRING_SIZE - 1;
			if (bytes[releaseEnd] !== 0) malformed$2("release string is not NUL-terminated in its final byte", "release string", releaseEnd);
			const release = cStringField(bytes.subarray(128, 128 + AVB_RELEASE_STRING_SIZE), "release string", 128);
			return {
				major: u32(bytes, 4),
				minor: u32(bytes, 8),
				authenticationSize,
				auxiliarySize,
				algorithmType: u32(bytes, 28),
				hashOffset,
				hashSize,
				signatureOffset,
				signatureSize,
				publicKeyOffset,
				publicKeySize,
				publicKeyMetadataOffset,
				publicKeyMetadataSize,
				descriptorsOffset,
				descriptorsSize,
				rollbackIndex: u64Decimal(bytes, 112),
				flags: u32(bytes, 120),
				rollbackIndexLocation: u32(bytes, 124),
				release,
				imageSize,
				reservedNonZero: nonzero(bytes.subarray(176, 256))
			};
		});
		requireBody = (body, fixed, field, at) => {
			if (body.length < fixed) malformed$2(`${field} descriptor is shorter than its fixed header`, field, at);
		};
		tailParts = (body, fixed, lengths, descriptor, at) => {
			let cursor = fixed;
			const parts = [];
			for (const { length, field, bodyOffset } of lengths) {
				if (cursor > body.length || length > body.length - cursor) malformed$2(`${descriptor} descriptor ${field} extends past the descriptor`, field, at + 16 + bodyOffset);
				parts.push(body.subarray(cursor, cursor + length));
				cursor += length;
			}
			if (body.length - cursor >= AVB_DESCRIPTOR_ALIGNMENT) malformed$2(`${descriptor} descriptor padding is not smaller than 8 bytes`, "num_bytes_following", at + 8);
			return parts;
		};
		partitionName = (bytes, at) => textField(bytes, "partition name", at);
		parseProperty = (body, at) => {
			requireBody(body, 16, "property", at);
			const keyLength = u64Safe(body, 0, "property key length", at + 16);
			const valueLength = u64Safe(body, 8, "property value length", at + 16);
			const keyStart = 16;
			if (keyLength > body.length - keyStart) malformed$2("property key extends past the descriptor", "property", at + 16);
			const keyNul = keyStart + keyLength;
			if (keyNul >= body.length || body[keyNul] !== 0) malformed$2("property key is not NUL-terminated", "property", at + 16 + keyNul);
			const valueStart = keyNul + 1;
			if (valueLength > body.length - valueStart) malformed$2("property value extends past the descriptor", "property", at + 24);
			const valueNul = valueStart + valueLength;
			if (valueNul >= body.length || body[valueNul] !== 0) malformed$2("property value is not NUL-terminated", "property", at + 16 + valueNul);
			if (body.length - (valueNul + 1) >= AVB_DESCRIPTOR_ALIGNMENT) malformed$2("property descriptor padding is not smaller than 8 bytes", "property", at);
			const key = textField(body.subarray(keyStart, keyNul), "property key", at);
			const value = textField(body.subarray(valueStart, valueNul), "property value", at);
			return {
				tag: AVB_DESCRIPTOR_TAG.PROPERTY,
				tag_name: "PROPERTY",
				offset: at,
				num_bytes_following: body.length,
				key: key.text,
				key_bytes_hex: key.hex,
				value: value.text,
				value_bytes_hex: value.hex
			};
		};
		parseHashDescriptor = (body, at, kind) => {
			const algorithmOffset = kind === "hash" ? 8 : 56;
			const lengthsOffset = algorithmOffset + 32;
			const flagsOffset = lengthsOffset + 12;
			const reservedOffset = flagsOffset + 4;
			const tailOffset = reservedOffset + 60;
			requireBody(body, tailOffset, kind, at);
			const lengthFields = [
				"partition name length",
				"salt length",
				kind === "hash" ? "digest length" : "root digest length"
			];
			const [name, salt, digest] = tailParts(body, tailOffset, lengthFields.map((field, index) => {
				const bodyOffset = lengthsOffset + index * 4;
				return {
					length: u32(body, bodyOffset),
					field,
					bodyOffset
				};
			}), kind, at);
			const algorithm = cStringField(body.subarray(algorithmOffset, lengthsOffset), "hash algorithm", at + 16 + algorithmOffset);
			const partition = partitionName(name, at);
			const identity = {
				offset: at,
				num_bytes_following: body.length,
				partition_name: partition.text,
				partition_name_bytes_hex: partition.hex
			};
			const hash = {
				hash_algorithm: algorithm.text,
				hash_algorithm_bytes_hex: algorithm.hex,
				salt_hex: hexField(salt, "salt", at)
			};
			const digestHex = hexField(digest, "digest", at);
			const flags = u32(body, flagsOffset);
			const flagFields = {
				flags,
				flag_names: flagNames(flags, kind === "hash" ? HASH_FLAGS : HASHTREE_FLAGS)
			};
			const descriptor = kind === "hash" ? {
				tag: AVB_DESCRIPTOR_TAG.HASH,
				tag_name: "HASH",
				...identity,
				image_size: u64Decimal(body, 0),
				...hash,
				digest_hex: digestHex,
				...flagFields
			} : {
				tag: AVB_DESCRIPTOR_TAG.HASHTREE,
				tag_name: "HASHTREE",
				...identity,
				dm_verity_version: u32(body, 0),
				image_size: u64Decimal(body, 4),
				tree_offset: u64Decimal(body, 12),
				tree_size: u64Decimal(body, 20),
				data_block_size: u32(body, 28),
				hash_block_size: u32(body, 32),
				fec_num_roots: u32(body, 36),
				fec_offset: u64Decimal(body, 40),
				fec_size: u64Decimal(body, 48),
				...hash,
				root_digest_hex: digestHex,
				...flagFields
			};
			return {
				descriptor,
				reservedNonZero: nonzero(body.subarray(reservedOffset, tailOffset))
			};
		};
		parseCmdline = (body, at) => {
			requireBody(body, 8, "kernel cmdline", at);
			const flags = u32(body, 0);
			const length = u32(body, 4);
			const [cmdline] = tailParts(body, 8, [{
				length,
				field: "kernel cmdline length",
				bodyOffset: 4
			}], "kernel cmdline", at);
			const text = textField(cmdline, "kernel cmdline", at);
			return {
				tag: AVB_DESCRIPTOR_TAG.KERNEL_CMDLINE,
				tag_name: "KERNEL_CMDLINE",
				offset: at,
				num_bytes_following: body.length,
				flags,
				flag_names: flagNames(flags, CMDLINE_FLAGS),
				cmdline: text.text,
				cmdline_bytes_hex: text.hex
			};
		};
		parseChain = (body, at) => {
			requireBody(body, 76, "chain partition", at);
			const rollbackIndexLocation = u32(body, 0);
			if (rollbackIndexLocation < 1) malformed$2("chain partition rollback index location is 0; libavb requires at least 1", "rollback index location", at + 16);
			const nameLength = u32(body, 4);
			const keyLength = u32(body, 8);
			const [name, key] = tailParts(body, 76, [{
				length: nameLength,
				field: "partition name length",
				bodyOffset: 4
			}, {
				length: keyLength,
				field: "public key length",
				bodyOffset: 8
			}], "chain partition", at);
			const partition = partitionName(name, at);
			const flags = u32(body, 12);
			return {
				reserved: body.subarray(16, 76),
				descriptor: {
					tag: AVB_DESCRIPTOR_TAG.CHAIN_PARTITION,
					tag_name: "CHAIN_PARTITION",
					offset: at,
					num_bytes_following: body.length,
					rollback_index_location: rollbackIndexLocation,
					partition_name: partition.text,
					partition_name_bytes_hex: partition.hex,
					public_key_size: keyLength,
					public_key_sha256: sha256Hex(key),
					flags,
					flag_names: flagNames(flags, CHAIN_FLAGS)
				}
			};
		};
		parseDescriptor = (tag, body, at) => {
			if (tag === BigInt(AVB_DESCRIPTOR_TAG.PROPERTY)) return {
				descriptor: parseProperty(body, at),
				reservedNonZero: false
			};
			if (tag === BigInt(AVB_DESCRIPTOR_TAG.HASHTREE)) return parseHashDescriptor(body, at, "hashtree");
			if (tag === BigInt(AVB_DESCRIPTOR_TAG.HASH)) return parseHashDescriptor(body, at, "hash");
			if (tag === BigInt(AVB_DESCRIPTOR_TAG.KERNEL_CMDLINE)) return {
				descriptor: parseCmdline(body, at),
				reservedNonZero: false
			};
			if (tag === BigInt(AVB_DESCRIPTOR_TAG.CHAIN_PARTITION)) {
				const parsed = parseChain(body, at);
				return {
					descriptor: parsed.descriptor,
					reservedNonZero: nonzero(parsed.reserved)
				};
			}
			return {
				descriptor: {
					tag: tag.toString(),
					tag_name: "UNKNOWN",
					offset: at,
					num_bytes_following: body.length
				},
				reservedNonZero: false
			};
		};
		unknownTagsLimitation = (count, tags) => {
			const named = describeBoundedList(boundedList([...tags], 8), ", ");
			const subject = count === 1 ? "1 descriptor with an unknown AVB tag" : `${String(count)} descriptors with unknown AVB tags`;
			return `${subject} (${named}) ${count === 1 ? "is" : "are"} retained with ${count === 1 ? "its" : "their"} tag, size, and file offset.`;
		};
		descriptorFailureLimitation = (failure, decoded) => `Descriptor walk stopped at file offset ${String(failure.descriptor_offset)}: ${failure.detail}. ${decoded === 1 ? "The 1 descriptor" : `The ${String(decoded)} descriptors`} before it ${decoded === 1 ? "is" : "are"} decoded; the remaining ${String(failure.unexamined_bytes)} bytes of the descriptor table were not examined.`;
		countDescriptorHeaders = (table, start) => {
			let count = 0;
			let cursor = start;
			while (table.length - cursor >= 16) {
				const following = u64(table, cursor + 8);
				if (following % BigInt(AVB_DESCRIPTOR_ALIGNMENT) !== 0n || following > BigInt(table.length - cursor - 16)) break;
				count += 1;
				cursor += 16 + Number(following);
			}
			return count;
		};
		readDescriptor = (table, cursor, fileOffset, descriptorCount, maxDescriptors) => {
			if (table.length - cursor < 16) malformed$2("descriptor header does not fit in the descriptors block", "descriptor", fileOffset + cursor);
			const tag = u64(table, cursor);
			const following = u64Safe(table, cursor + 8, "descriptor size", fileOffset);
			if (following % AVB_DESCRIPTOR_ALIGNMENT !== 0) malformed$2(`descriptor size ${String(following)} is not a multiple of 8`, "num_bytes_following", fileOffset + cursor + 8);
			if (following > table.length - cursor - 16) malformed$2("descriptor extends past the descriptors block", "descriptor", fileOffset + cursor + 8);
			if (descriptorCount >= maxDescriptors) capacity(`descriptor count exceeds the selected ${String(maxDescriptors)}-descriptor admission`, {
				name: DESCRIPTOR_COUNT_LIMIT,
				maximum: maxDescriptors,
				required: descriptorCount + countDescriptorHeaders(table, cursor)
			}, "descriptors", fileOffset + cursor);
			const body = table.subarray(cursor + 16, cursor + 16 + following);
			return {
				...parseDescriptor(tag, body, fileOffset + cursor),
				next: cursor + 16 + following
			};
		};
		walkDescriptors = (table, fileOffset, maxDescriptors) => {
			const descriptors = [];
			const children = [];
			const limitations = [];
			const unknownTags = new Set();
			let unknownCount = 0;
			let cursor = 0;
			let reservedNonZero = false;
			let failure = null;
			while (cursor < table.length) {
				const read = caught(() => readDescriptor(table, cursor, fileOffset, descriptors.length, maxDescriptors));
				if (!read.ok) {
					const facts = read.error.failure;
					if (facts.kind !== "malformed" && facts.kind !== "truncated") throw read.error;
					failure = {
						kind: facts.kind,
						detail: facts.detail,
						field: facts.field ?? null,
						offset: facts.offset ?? fileOffset + cursor,
						descriptor_offset: fileOffset + cursor,
						unexamined_bytes: table.length - cursor
					};
					break;
				}
				const parsed = read.value;
				const index = descriptors.length;
				const name = parsed.descriptor.tag_name.toLowerCase().replaceAll("_", "-");
				children.push({
					path: `descriptor-${String(index)}-${name}.bin`,
					role: "descriptor",
					offset: parsed.descriptor.offset,
					size: parsed.next - cursor,
					index,
					descriptor: parsed.descriptor
				});
				if (parsed.descriptor.tag_name === "UNKNOWN") {
					unknownCount += 1;
					unknownTags.add(parsed.descriptor.tag);
				}
				reservedNonZero ||= parsed.reservedNonZero;
				descriptors.push(parsed.descriptor);
				cursor = parsed.next;
			}
			if (failure !== null) limitations.push(descriptorFailureLimitation(failure, descriptors.length));
			if (unknownCount > 0) limitations.push(unknownTagsLimitation(unknownCount, unknownTags));
			if (reservedNonZero) limitations.push("A descriptor reserved field contains non-zero bytes.");
			return {
				descriptors,
				children,
				limitations,
				failure
			};
		};
		parseAndroidVbmeta = (bytes, fileSize, limits = DEFAULT_ANDROID_VBMETA_READER_LIMITS) => caught(() => {
			const extent = androidVbmetaImageExtent(bytes, fileSize, limits);
			if (!extent.ok) throw extent.error;
			const header = extent.value;
			if (bytes.length < header.imageSize) truncated$1(`image is truncated: vbmeta ends at byte ${String(header.imageSize)} but ${String(bytes.length)} bytes were read`, "image", bytes.length);
			const auxiliaryOffset = 256 + header.authenticationSize;
			const table = bytes.subarray(auxiliaryOffset + header.descriptorsOffset, auxiliaryOffset + header.descriptorsOffset + header.descriptorsSize);
			const walked = walkDescriptors(table, auxiliaryOffset + header.descriptorsOffset, limits.descriptor_count);
			const publicKey = header.publicKeySize === 0 ? null : bytes.subarray(auxiliaryOffset + header.publicKeyOffset, auxiliaryOffset + header.publicKeyOffset + header.publicKeySize);
			const algorithmName = ALGORITHM_NAMES[header.algorithmType] ?? "UNKNOWN";
			const limitations = [
				ANDROID_VBMETA_LIMITATIONS.unverified,
				ANDROID_VBMETA_LIMITATIONS.untrusted,
				...walked.limitations
			];
			const layoutSupported = header.major === AVB_SUPPORTED_MAJOR;
			if (!layoutSupported) limitations.push(`Required libavb version ${String(header.major)}.${String(header.minor)} is not a supported major version. Its header, descriptors, and child ranges were decoded with the version-1 layout as an assumption and are unconfirmed.`);
			if (algorithmName === "UNKNOWN") limitations.push(`Algorithm type ${String(header.algorithmType)} is not a known AVB algorithm; the raw value is retained.`);
			if (header.reservedNonZero) limitations.push("The header reserved field contains non-zero bytes.");
			const children = [];
			if (header.authenticationSize > 0) children.push({
				path: "authentication_block",
				role: "authentication-block",
				offset: 256,
				size: header.authenticationSize
			});
			if (header.publicKeySize > 0) children.push({
				path: "public_key",
				role: "public-key",
				offset: auxiliaryOffset + header.publicKeyOffset,
				size: header.publicKeySize
			});
			if (header.publicKeyMetadataSize > 0) children.push({
				path: "public_key_metadata",
				role: "public-key-metadata",
				offset: auxiliaryOffset + header.publicKeyMetadataOffset,
				size: header.publicKeyMetadataSize
			});
			for (const child of walked.children) children.push(child);
			return {
				imageSize: header.imageSize,
				layoutSupported,
				children,
				limitations,
				metadata: {
					magic: AVB_MAGIC,
					required_libavb_version_major: header.major,
					required_libavb_version_minor: header.minor,
					algorithm_type: header.algorithmType,
					algorithm_name: algorithmName,
					authentication_data_block_size: header.authenticationSize,
					auxiliary_data_block_size: header.auxiliarySize,
					hash_offset: header.hashOffset,
					hash_size: header.hashSize,
					signature_offset: header.signatureOffset,
					signature_size: header.signatureSize,
					public_key_offset: header.publicKeyOffset,
					public_key_size: header.publicKeySize,
					public_key_sha256: publicKey === null ? null : sha256Hex(publicKey),
					public_key_metadata_offset: header.publicKeyMetadataOffset,
					public_key_metadata_size: header.publicKeyMetadataSize,
					descriptors_offset: header.descriptorsOffset,
					descriptors_size: header.descriptorsSize,
					rollback_index: header.rollbackIndex,
					rollback_index_location: header.rollbackIndexLocation,
					flags: header.flags,
					flag_names: flagNames(header.flags, HEADER_FLAGS),
					release_string: header.release.text,
					release_string_bytes_hex: header.release.hex,
					image_size: header.imageSize,
					trailing_bytes: fileSize - header.imageSize,
					signatures_verified: false,
					descriptors: walked.descriptors,
					descriptor_failure: walked.failure
				}
			};
		});
	})))();
}

// dist/domain/firmware/androidSuperTables.js
var ANDROID_SUPER_FORMAT, ANDROID_SUPER_PARTITION_RECORD_BYTES, SECTOR_BYTES, SECTOR, MAX_SECTORS, NAME_BYTES, androidSuperFields, malformedSuper, TABLES, readTable, readSuperTableDescriptors, readNameBytes, readMetadataName, readDevice, readGroup, readExtent, readSuperPartitions;
function init_androidSuperTables() {
	return (init_androidSuperTables = __esmMin((() => {
		init_binaryContainer();
		init_parseFailure();
		init_strictUtf8();
		ANDROID_SUPER_FORMAT = "android-super-image";
		ANDROID_SUPER_PARTITION_RECORD_BYTES = 52;
		SECTOR_BYTES = 512;
		SECTOR = BigInt(512);
		MAX_SECTORS = 18446744073709551615n / SECTOR;
		NAME_BYTES = 36;
		androidSuperFields = (bytes) => new BinaryReader$1(bytes, true, ANDROID_SUPER_FORMAT);
		malformedSuper = (detail, field, offset) => malformedInput(ANDROID_SUPER_FORMAT, detail, {
			field,
			offset
		});
		TABLES = {
			partitions: {
				descriptor: 80,
				stride: 52
			},
			extents: {
				descriptor: 92,
				stride: 24
			},
			groups: {
				descriptor: 104,
				stride: 48
			},
			block_devices: {
				descriptor: 116,
				stride: 64
			}
		};
		readTable = (name, header, tablesSize, copyOffset) => {
			const { descriptor, stride } = TABLES[name];
			const start = header.u32(descriptor);
			const count = header.u32(descriptor + 4);
			const end = start + count * stride;
			if (header.u32(descriptor + 8) !== stride || end > tablesSize) throw malformedSuper(`Invalid Android super ${name} table stride or range`, name, copyOffset + descriptor);
			return {
				start,
				count,
				end
			};
		};
		readSuperTableDescriptors = (header, tablesSize, copyOffset) => {
			const tables = {
				partitions: readTable("partitions", header, tablesSize, copyOffset),
				extents: readTable("extents", header, tablesSize, copyOffset),
				groups: readTable("groups", header, tablesSize, copyOffset),
				block_devices: readTable("block_devices", header, tablesSize, copyOffset)
			};
			if (tables.block_devices.count === 0) throw malformedSuper("Android super metadata has no block devices", "block_devices", copyOffset + TABLES.block_devices.descriptor);
			const occupied = Object.keys(tables).filter((name) => tables[name].count !== 0).sort((left, right) => tables[left].start - tables[right].start);
			let end = 0;
			for (const name of occupied) {
				if (tables[name].start !== end) throw malformedSuper(`Android super table overlaps another table or follows a gap: ${name}`, name, copyOffset + TABLES[name].descriptor);
				end = tables[name].end;
			}
			if (end !== tablesSize) throw malformedSuper("Android super table region has trailing bytes", "tables_size", copyOffset + 44);
			return tables;
		};
		readNameBytes = (bytes, offset) => {
			const field = bytes.subarray(0, NAME_BYTES);
			const zero = field.indexOf(0);
			if (zero === 0 || zero > 0 && field.subarray(zero).some((byte) => byte !== 0)) throw malformedSuper("Invalid Android super name or padding", "name", offset);
			return zero < 0 ? field : field.subarray(0, zero);
		};
		readMetadataName = (record, offset) => {
			const bytes = readNameBytes(record, offset);
			const text = decodeUtf8PreservingBomOrNull(bytes);
			return {
				text,
				rawHex: text === null ? bytes.toString("hex") : null
			};
		};
		readDevice = (record, offset, index, metadataEnd) => {
			const fields = androidSuperFields(record);
			const first = fields.word(0, 64);
			const bytes = fields.word(16, 64);
			const sectors = bytes / SECTOR;
			if (bytes === 0n || bytes % SECTOR !== 0n || first >= sectors || index === 0 && first * SECTOR < BigInt(metadataEnd)) throw malformedSuper("Invalid Android super block device size or first usable sector", "block_devices", offset);
			return {
				first,
				sectors,
				name: readMetadataName(record.subarray(24), offset + 24),
				flags: fields.u32(60)
			};
		};
		readGroup = (record, offset) => {
			const fields = androidSuperFields(record);
			return {
				name: readMetadataName(record, offset),
				flags: fields.u32(36),
				maximumBytes: fields.word(40, 64),
				maximumSizeOffset: offset + 40,
				allocatedBytes: 0n
			};
		};
		readExtent = (record, offset, index, devices, rawFileSize, sectorsPerBlock) => {
			const fields = androidSuperFields(record);
			const sectors = fields.word(0, 64);
			const type = fields.u32(8);
			const physicalSector = fields.word(12, 64);
			const deviceIndex = fields.u32(20);
			if (sectors === 0n || sectors > MAX_SECTORS) throw malformedSuper("Invalid Android super extent sector count", "num_sectors", offset);
			if (sectors % sectorsPerBlock !== 0n) throw malformedSuper("Android super extent size is not aligned to the logical block size", "num_sectors", offset);
			const length = sectors * SECTOR;
			const common = {
				index,
				record_offset: offset,
				length_bytes: String(length)
			};
			if (type === 1) {
				if (physicalSector !== 0n || deviceIndex !== 0) throw malformedSuper("Android super zero extent declares physical mapping", "target_data", offset + 12);
				return {
					length,
					facts: {
						...common,
						kind: "zero"
					}
				};
			}
			if (type !== 0) throw unsupportedInput(ANDROID_SUPER_FORMAT, `Unsupported Android super extent target ${String(type)}`, {
				field: "target_type",
				offset: offset + 8,
				undecodedContent: true
			});
			const device = devices[deviceIndex];
			if (device === undefined) throw malformedSuper("Android super extent names an absent block device", "target_source", offset + 20);
			if (physicalSector < device.first || physicalSector + sectors > device.sectors) throw malformedSuper("Android super extent exceeds its block device range", "target_data", offset + 12);
			const physical = physicalSector * SECTOR;
			const imageRangeStatus = rawFileSize === null || deviceIndex !== 0 ? "not-in-image" : physical + length > rawFileSize ? "truncated" : "present";
			return {
				length,
				facts: {
					...common,
					kind: "linear",
					device_index: deviceIndex,
					device_name: device.name.text,
					device_name_bytes_hex: device.name.rawHex,
					device_flags: device.flags,
					physical_offset: String(physical),
					image_offset: imageRangeStatus === "present" ? Number(physical) : null,
					image_range_status: imageRangeStatus
				},
				physical: {
					deviceIndex,
					start: physicalSector,
					end: physicalSector + sectors
				}
			};
		};
		readSuperPartitions = (bytes, tablesOffset, tables, { slot, metadataEnd, rawFileSize, logicalBlockSize }, minorVersion) => {
			const records = (name, parse) => {
				const table = tables[name];
				const { stride } = TABLES[name];
				return Array.from({ length: table.count }, (_, index) => {
					const start = table.start + index * stride;
					return parse(bytes.subarray(start, start + stride), tablesOffset + start, index);
				});
			};
			const groups = records("groups", readGroup);
			const devices = records("block_devices", (record, offset, index) => readDevice(record, offset, index, metadataEnd));
			const sectorsPerBlock = BigInt(logicalBlockSize) / SECTOR;
			const capturedBytes = rawFileSize === null ? null : BigInt(rawFileSize);
			const extents = records("extents", (record, offset, index) => readExtent(record, offset, index, devices, capturedBytes, sectorsPerBlock));
			const claimed = new Set();
			const names = new Set();
			const partitions = records("partitions", (record, offset, index) => {
				const name = readNameBytes(record, offset).toString("latin1");
				if (!/^[A-Za-z0-9_]+$/u.test(name)) throw malformedSuper("Invalid Android super partition name", "name", offset);
				if (names.has(name)) throw malformedSuper("Duplicate Android super partition name", "name", offset);
				names.add(name);
				const fields = androidSuperFields(record);
				const attributes = fields.u32(36);
				if (attributes > (minorVersion === 0 ? 3 : 15)) throw malformedSuper("Invalid Android super partition attributes for this version", "attributes", offset + 36);
				const firstExtent = fields.u32(40);
				const extentCount = fields.u32(44);
				if (firstExtent + extentCount > extents.length) throw malformedSuper("Android super partition extent list exceeds its table", "extent_list", offset + 40);
				const groupIndex = fields.u32(48);
				const group = groups[groupIndex];
				if (group === undefined) throw malformedSuper("Android super partition names an absent group", "group_index", offset + 48);
				let logical = 0n;
				const partitionExtents = [];
				for (let i = firstExtent; i < firstExtent + extentCount; i++) {
					if (claimed.has(i)) throw malformedSuper("Android super partitions share extent records", "extent_list", offset + 40);
					claimed.add(i);
					const extent = extents[i];
					partitionExtents.push({
						...extent.facts,
						logical_offset: String(logical)
					});
					logical += extent.length;
					if (extent.facts.kind === "linear") group.allocatedBytes += extent.length;
					if (logical > MAX_SECTORS * SECTOR) throw malformedSuper("Android super logical partition size overflows 64 bits", "extent_list", offset + 40);
				}
				if (group.maximumBytes !== 0n && group.allocatedBytes > group.maximumBytes) throw malformedSuper(`Android super group allocates ${String(group.allocatedBytes)} bytes and exceeds its declared maximum of ${String(group.maximumBytes)} bytes`, "maximum_size", group.maximumSizeOffset);
				return {
					kind: "android-super-partition",
					slot,
					index,
					record_offset: offset,
					name,
					attributes,
					group_index: groupIndex,
					group_name: group.name.text,
					group_name_bytes_hex: group.name.rawHex,
					group_flags: group.flags,
					logical_bytes: String(logical),
					extents: partitionExtents
				};
			});
			if (claimed.size !== extents.length) throw malformedSuper("Android super metadata contains unclaimed extent records", "extents", tablesOffset + tables.extents.start);
			const mapped = extents.flatMap(({ physical, facts }) => physical === undefined ? [] : [{
				...physical,
				offset: facts.record_offset
			}]).sort((left, right) => left.deviceIndex - right.deviceIndex || (left.start < right.start ? -1 : left.start > right.start ? 1 : 0));
			let previous;
			for (const extent of mapped) {
				if (previous?.deviceIndex === extent.deviceIndex && extent.start < previous.end) throw malformedSuper("Android super linear extents overlap on a block device", "target_data", extent.offset + 12);
				previous = extent;
			}
			return partitions;
		};
	})))();
}

// dist/domain/firmware/androidSuperImage.js
var GEOMETRY_MAGIC, HEADER_MAGIC, GEOMETRY_BLOCK, GEOMETRY_SIZE, PRIMARY_GEOMETRY, BACKUP_GEOMETRY, PRIMARY_METADATA, ANDROID_SUPER_RECOGNITION_BYTES, ANDROID_SUPER_INVENTORY_SCOPE, geometryMagicAt, hasGeometryHeaderAt, hasAndroidSuperGeometry, LEGACY_HEADER_BYTES, EXPANDED_HEADER_BYTES, SHA256_BYTES, admit, sha256, verifyChecksum, checkRange, readGeometry, readCopy, copyFailure, attemptRead, readRedundant, bothGeometryFailures, readSelectedGeometry, readAndroidSuperImage;
function init_androidSuperImage() {
	return (init_androidSuperImage = __esmMin((() => {
		init_artifactReaderLimits();
		init_binaryContainer();
		init_androidSuperTables();
		init_internalInvariant();
		init_parseFailure();
		init_result();
		GEOMETRY_MAGIC = 0x616c4467;
		HEADER_MAGIC = 0x414c5030;
		GEOMETRY_BLOCK = 4096;
		GEOMETRY_SIZE = 52;
		PRIMARY_GEOMETRY = 4096;
		BACKUP_GEOMETRY = PRIMARY_GEOMETRY + GEOMETRY_BLOCK;
		PRIMARY_METADATA = BACKUP_GEOMETRY + GEOMETRY_BLOCK;
		ANDROID_SUPER_RECOGNITION_BYTES = BACKUP_GEOMETRY + 8;
		ANDROID_SUPER_INVENTORY_SCOPE = "Android super inventory reports checksummed logical partition metadata. Partition contents, filesystems, AVB authenticity, and unused redundant copies are outside this inventory. Expand Android sparse images first.";
		geometryMagicAt = (bytes, offset) => bytes.length >= offset + 4 && readUint32At(bytes, offset, true) === GEOMETRY_MAGIC;
		hasGeometryHeaderAt = (bytes, offset) => bytes.length >= offset + 8 && geometryMagicAt(bytes, offset) && readUint32At(bytes, offset + 4, true) === GEOMETRY_SIZE;
		hasAndroidSuperGeometry = (prefix) => geometryMagicAt(prefix, 0) || hasGeometryHeaderAt(prefix, PRIMARY_GEOMETRY) || hasGeometryHeaderAt(prefix, BACKUP_GEOMETRY);
		LEGACY_HEADER_BYTES = 128;
		EXPANDED_HEADER_BYTES = 256;
		SHA256_BYTES = 32;
		admit = (limit, field, offset, required, maximum) => {
			if (required > maximum) throw decodeLimit(ANDROID_SUPER_FORMAT, `Android super ${field} requires ${String(required)}, exceeding the limit of ${String(maximum)}`, {
				name: `artifact_limits.android_super_image.${limit}`,
				maximum,
				required
			}, {
				field,
				offset
			});
		};
		sha256 = (bytes) => createHash("sha256").update(bytes).digest();
		verifyChecksum = (bytes, expected, field, offset, zeroAt) => {
			const input = zeroAt === undefined ? bytes : Buffer.from(bytes);
			if (zeroAt !== undefined) input.fill(0, zeroAt, zeroAt + SHA256_BYTES);
			const observed = sha256(input);
			if (!observed.equals(expected)) throw malformedSuper(`Android super ${field} does not match the stored SHA-256`, field, offset);
			return observed.toString("hex");
		};
		checkRange = (fileSize, offset, length, field) => {
			if (length > fileSize - offset) throw truncatedInput(ANDROID_SUPER_FORMAT, `Android super ${field} extends past the image`, {
				offset,
				field,
				extent: {
					availableBytes: Math.max(0, fileSize - offset),
					requiredBytes: length
				}
			});
		};
		readGeometry = async (read, fileSize, offset) => {
			checkRange(fileSize, offset, GEOMETRY_SIZE, "geometry");
			const bytes = await read(offset, GEOMETRY_SIZE);
			if (!hasGeometryHeaderAt(bytes, 0)) throw malformedSuper("Invalid Android super geometry magic or structure size", "geometry", offset);
			const geometrySha256 = verifyChecksum(bytes, bytes.subarray(8, 40), "geometry_checksum", offset + 8, 8);
			const geometryFields = androidSuperFields(bytes);
			const metadataMaxSize = geometryFields.u32(40);
			const slotCount = geometryFields.u32(44);
			const blockSize = geometryFields.u32(48);
			if (metadataMaxSize < 512 || metadataMaxSize % 512 !== 0) throw malformedSuper("Invalid Android super metadata slot size", "metadata_max_size", offset + 40);
			if (slotCount === 0) throw malformedSuper("Android super geometry declares zero metadata slots", "metadata_slot_count", offset + 44);
			if (blockSize === 0 || blockSize % 512 !== 0) throw malformedSuper("Invalid Android super logical block size", "logical_block_size", offset + 48);
			return {
				offset,
				geometrySha256,
				metadataMaxSize,
				slotCount,
				blockSize
			};
		};
		readCopy = async (read, fileSize, geometry, metadataEnd, location, admitRecords) => {
			const { metadata_offset: offset } = location;
			checkRange(fileSize, offset, LEGACY_HEADER_BYTES, "header");
			const prefix = await read(offset, LEGACY_HEADER_BYTES);
			const prefixFields = androidSuperFields(prefix);
			if (prefixFields.u32(0) !== HEADER_MAGIC) throw malformedSuper("Invalid Android super metadata header magic", "header", offset);
			const major = prefixFields.u16(4);
			const minor = prefixFields.u16(6);
			if (major !== 10 || minor > 2) throw unsupportedInput(ANDROID_SUPER_FORMAT, `Unsupported Android super metadata version ${String(major)}.${String(minor)}`, {
				field: "metadata_version",
				offset: offset + 4,
				undecodedContent: true
			});
			const headerSize = minor === 2 ? EXPANDED_HEADER_BYTES : LEGACY_HEADER_BYTES;
			if (prefixFields.u32(8) !== headerSize) throw malformedSuper("Invalid Android super metadata header size", "header_size", offset + 8);
			checkRange(fileSize, offset, headerSize, "header");
			const header = headerSize === prefix.length ? prefix : Buffer.concat([prefix, await read(offset + prefix.length, headerSize - prefix.length)]);
			const headerSha256 = verifyChecksum(header, header.subarray(12, 44), "header_checksum", offset + 12, 12);
			const headerFields = header === prefix ? prefixFields : androidSuperFields(header);
			const tablesSize = headerFields.u32(44);
			if (tablesSize > geometry.metadataMaxSize - headerSize) throw malformedSuper("Android super header and tables exceed the metadata slot", "tables_size", offset + 44);
			const descriptors = readSuperTableDescriptors(headerFields, tablesSize, offset);
			const tablesOffset = offset + headerSize;
			checkRange(fileSize, tablesOffset, tablesSize, "tables");
			const bytes = await read(tablesOffset, tablesSize);
			const tablesSha256 = verifyChecksum(bytes, header.subarray(48, 80), "tables_checksum", offset + 48);
			const recordCount = Object.values(descriptors).reduce((total, table) => total + table.count, 0);
			admitRecords(recordCount, offset);
			const copy = {
				...location,
				major_version: major,
				minor_version: minor,
				header_size: headerSize,
				header_sha256: headerSha256,
				tables_size: tablesSize,
				tables_sha256: tablesSha256,
				flags: minor === 2 ? headerFields.u32(128) : null,
				partition_count: descriptors.partitions.count,
				extent_count: descriptors.extents.count,
				group_count: descriptors.groups.count,
				block_device_count: descriptors.block_devices.count
			};
			return {
				copy,
				partitions: readSuperPartitions(bytes, tablesOffset, descriptors, {
					slot: copy.slot,
					metadataEnd,
					rawFileSize: location.copy === "template" ? null : fileSize,
					logicalBlockSize: geometry.blockSize
				}, minor)
			};
		};
		copyFailure = (failure) => {
			if (failure.kind !== "malformed" && failure.kind !== "truncated" && failure.kind !== "unsupported") {
				throw invariantViolation(`Android super metadata parser does not record ${failure.kind} failures`);
			}
			return failure;
		};
		attemptRead = async (read) => {
			try {
				return ok(await read());
			} catch (cause) {
				if (!(cause instanceof ParseFailureError) || cause.failure.kind === "limit") throw cause;
				return err(copyFailure(cause.failure));
			}
		};
		readRedundant = async (primary, backup, onPrimaryFailure) => {
			const first = await attemptRead(primary);
			if (first.ok) return {
				kind: "primary",
				value: first.value
			};
			onPrimaryFailure?.(first.error);
			const second = await attemptRead(backup);
			return second.ok ? {
				kind: "backup",
				value: second.value,
				primaryFailure: first.error
			} : {
				kind: "unreadable",
				primaryFailure: first.error,
				backupFailure: second.error
			};
		};
		bothGeometryFailures = (primary, backup) => new ParseFailureError({
			...primary,
			detail: `Primary geometry (${primary.kind}) — ${primary.detail}. Backup geometry (${backup.kind}) — ${backup.detail}.`
		});
		readSelectedGeometry = async (read, fileSize, template, limitations) => {
			if (template) return readGeometry(read, fileSize, 0);
			const result = await readRedundant(() => readGeometry(read, fileSize, PRIMARY_GEOMETRY), () => readGeometry(read, fileSize, BACKUP_GEOMETRY));
			if (result.kind === "unreadable") throw bothGeometryFailures(result.primaryFailure, result.backupFailure);
			if (result.kind === "backup") limitations.push(`Used backup Android super geometry after ${result.primaryFailure.detail}.`);
			return result.value;
		};
		readAndroidSuperImage = async (fileSize, read, limits = DEFAULT_ANDROID_SUPER_IMAGE_READER_LIMITS) => {
			try {
				checkRange(fileSize, 0, 4, "image");
				const template = geometryMagicAt(await read(0, 4), 0);
				const limitations = [];
				const geometry = await readSelectedGeometry(read, fileSize, template, limitations);
				admit("slot_count", "metadata_slot_count", geometry.offset + 44, geometry.slotCount, limits.slot_count);
				const metadataSpan = geometry.metadataMaxSize * geometry.slotCount;
				const metadataEnd = PRIMARY_METADATA + 2 * metadataSpan;
				admit("metadata_bytes", "metadata_max_size", geometry.offset + 40, template ? geometry.metadataMaxSize : 2 * metadataSpan, limits.metadata_bytes);
				let examinedRecords = 0;
				const admitRecords = (count, offset) => {
					examinedRecords += count;
					admit("record_count", "table_records", offset, examinedRecords, limits.record_count);
				};
				const readAt = (location) => readCopy(read, fileSize, geometry, metadataEnd, location, admitRecords);
				const copies = [];
				const failedCopies = [];
				let coverage = "complete";
				let recordLimit;
				const partitions = [];
				if (template) {
					const parsed = await readAt({
						slot: null,
						copy: "template",
						metadata_offset: GEOMETRY_BLOCK
					});
					copies.push(parsed.copy);
					partitions.push(...parsed.partitions);
				} else {
					for (let slot = 0; slot < geometry.slotCount; slot++) {
						const primary = {
							slot,
							copy: "primary",
							metadata_offset: PRIMARY_METADATA + slot * geometry.metadataMaxSize
						};
						const backup = {
							slot,
							copy: "backup",
							metadata_offset: primary.metadata_offset + metadataSpan
						};
						let result;
						try {
							result = await readRedundant(() => readAt(primary), () => readAt(backup), (failure) => failedCopies.push({
								...primary,
								failure
							}));
						} catch (cause) {
							if (!(cause instanceof ParseFailureError) || cause.failure.kind !== "limit" || copies.length === 0) throw cause;
							recordLimit = cause;
							coverage = "unknown";
							limitations.push(`Android super record limit stopped inventory at slot ${String(slot)}. Remaining slots are unknown.`);
							break;
						}
						if (result.kind === "unreadable") {
							failedCopies.push({
								...backup,
								failure: result.backupFailure
							});
							coverage = "unknown";
							limitations.push(`Android super slot ${String(slot)} metadata is unavailable from both copies.`);
							continue;
						}
						if (result.kind === "backup") {
							if (result.primaryFailure.kind === "unsupported") coverage = "unknown";
							limitations.push(`Used backup Android super slot ${String(slot)} metadata after ${result.primaryFailure.detail}.`);
						}
						copies.push(result.value.copy);
						partitions.push(...result.value.partitions);
					}
					const firstFailure = failedCopies[0];
					if (copies.length === 0 && firstFailure !== undefined) throw new ParseFailureError({
						...firstFailure.failure,
						detail: failedCopies.map(({ slot, copy, failure }) => `Slot ${String(slot)} ${copy} metadata (${failure.kind}) — ${failure.detail}`).join(". ")
					});
				}
				if (partitions.some(({ extents }) => extents.some((extent) => extent.kind === "linear" && extent.image_range_status === "truncated"))) limitations.push("Some Android super linear extents extend beyond the captured image.");
				const inventory = {
					metadata: {
						kind: ANDROID_SUPER_FORMAT,
						layout: template ? "metadata-only" : "raw",
						geometry_offset: geometry.offset,
						geometry_sha256: geometry.geometrySha256,
						metadata_max_size: geometry.metadataMaxSize,
						metadata_slot_count: geometry.slotCount,
						logical_block_size: geometry.blockSize,
						copies,
						failed_copies: failedCopies
					},
					partitions,
					limitations,
					coverage
				};
				return recordLimit === undefined ? ok(inventory) : {
					ok: false,
					error: recordLimit,
					partial: inventory
				};
			} catch (cause) {
				if (cause instanceof ParseFailureError) return err(cause);
				throw cause;
			}
		};
	})))();
}

// dist/domain/firmware/androidSparseImage.js
var ANDROID_SPARSE_MAGIC, ANDROID_SPARSE_MAJOR_VERSION, ANDROID_SPARSE_FILE_HEADER_BYTES, ANDROID_SPARSE_CHUNK_HEADER_BYTES, ANDROID_SPARSE_LISTED_CHUNKS, UNDECODED_HEX_BYTES, ANDROID_SPARSE_CHUNK_RAW, ANDROID_SPARSE_CHUNK_FILL, ANDROID_SPARSE_CHUNK_DONT_CARE, ANDROID_SPARSE_CHUNK_CRC32, EXPANDED_LIMIT, ANDROID_SPARSE_FIXED_LIMITS, ANDROID_SPARSE_IMAGE_LIMITATIONS, FORMAT$1, malformed$1, truncated, androidSparseUnsupportedMajor, fields, hexBytes, hasAndroidSparseImageMagic, recognizeAndroidSparseImage, expandedCeiling, outputBytesFor, parseAndroidSparseFileHeader, parseAndroidSparseHeader, androidSparseDeclaredExpandedBytes, parseAndroidSparseChunk, parseAndroidSparseImage, AndroidSparseImageAccumulator;
function init_androidSparseImage() {
	return (init_androidSparseImage = __esmMin((() => {
		init_parseFailure();
		init_result();
		init_binaryContainer();
		ANDROID_SPARSE_MAGIC = 0xed26ff3a;
		ANDROID_SPARSE_MAJOR_VERSION = 1;
		ANDROID_SPARSE_FILE_HEADER_BYTES = 28;
		ANDROID_SPARSE_CHUNK_HEADER_BYTES = 12;
		ANDROID_SPARSE_LISTED_CHUNKS = 16;
		UNDECODED_HEX_BYTES = 64;
		ANDROID_SPARSE_CHUNK_RAW = 51905;
		ANDROID_SPARSE_CHUNK_FILL = 51906;
		ANDROID_SPARSE_CHUNK_DONT_CARE = 51907;
		ANDROID_SPARSE_CHUNK_CRC32 = 51908;
		EXPANDED_LIMIT = {
			name: "Android sparse expanded image",
			maximum: Number.MAX_SAFE_INTEGER
		};
		ANDROID_SPARSE_FIXED_LIMITS = new Map([[EXPANDED_LIMIT.name, {
			...EXPANDED_LIMIT,
			unit: "bytes"
		}]]);
		ANDROID_SPARSE_IMAGE_LIMITATIONS = {
			inventoryScope: "Android sparse image inventory reads the sparse header and chunk table and expands one raw partition image offline. No host tool, decompression, or mount is used.",
			checksumUnverified: "The stored image checksum and CRC32 chunk values were recorded and not verified.",
			dontCare: "DONT_CARE chunks were expanded as zeros; the original block contents are unknown.",
			fileHeaderExtra: "File header bytes past the 28-byte structure were not decoded.",
			chunkHeaderExtra: "Chunk header bytes past the 12-byte structure were not decoded."
		};
		FORMAT$1 = "android-sparse-image";
		malformed$1 = (detail, offset, field) => err(malformedInput(FORMAT$1, detail, {
			offset,
			field
		}));
		truncated = (detail, offset, field) => err(truncatedInput(FORMAT$1, detail, {
			offset,
			field
		}));
		androidSparseUnsupportedMajor = (major) => `Android sparse image major version ${String(major)} is unsupported; this reader supports version 1 only`;
		fields = (bytes) => BinaryReader$1.fromView(bytes, true, FORMAT$1);
		hexBytes = (bytes) => Buffer.from(bytes.subarray(0, UNDECODED_HEX_BYTES)).toString("hex");
		hasAndroidSparseImageMagic = (prefix) => prefix.length >= 4 && fields(prefix).u32(0) === 0xed26ff3a;
		recognizeAndroidSparseImage = (prefix) => {
			if (!hasAndroidSparseImageMagic(prefix)) return undefined;
			if (prefix.length < 6) return { state: "recognized" };
			const major = fields(prefix).u16(4);
			return major === 1 ? { state: "recognized" } : {
				state: "refused",
				reason: androidSparseUnsupportedMajor(major)
			};
		};
		expandedCeiling = (required) => decodeLimit(FORMAT$1, "Android sparse expanded image exceeds the largest safe integer byte count", {
			...EXPANDED_LIMIT,
			required
		}, { field: "total_blks" });
		outputBytesFor = (header, blocks) => {
			const output = BigInt(blocks) * BigInt(header.blockSize);
			if (output > BigInt(Number.MAX_SAFE_INTEGER)) return err(expandedCeiling(output));
			return ok(Number(output));
		};
		parseAndroidSparseFileHeader = (bytes, fileSize) => {
			const recognition = recognizeAndroidSparseImage(bytes.subarray(0, fileSize));
			if (recognition === undefined) return malformed$1("magic is not 0xed26ff3a", 0, "magic");
			if (recognition.state === "refused") return err(unsupportedInput(FORMAT$1, recognition.reason, {
				offset: 4,
				field: "major_version"
			}));
			if (fileSize < 28 || bytes.length < 28) return truncated("sparse header is truncated", 0, "sparse_header");
			const reader = fields(bytes);
			const minorVersion = reader.u16(6);
			const fileHeaderSize = reader.u16(8);
			const chunkHeaderSize = reader.u16(10);
			const blockSize = reader.u32(12);
			const totalBlocks = reader.u32(16);
			const totalChunks = reader.u32(20);
			const imageChecksum = reader.u32(24);
			if (fileHeaderSize < 28) return malformed$1(`file_hdr_sz ${String(fileHeaderSize)} is smaller than the 28-byte structure`, 8, "file_hdr_sz");
			if (chunkHeaderSize < 12) return malformed$1(`chunk_hdr_sz ${String(chunkHeaderSize)} is smaller than the 12-byte structure`, 10, "chunk_hdr_sz");
			if (blockSize === 0) return malformed$1("block size is zero", 12, "blk_sz");
			if (blockSize % 4 !== 0) return malformed$1(`block size ${String(blockSize)} is not a multiple of 4`, 12, "blk_sz");
			if (fileHeaderSize > fileSize) return truncated(`sparse header declares file_hdr_sz ${String(fileHeaderSize)} but the file has ${String(fileSize)} bytes`, 8, "file_hdr_sz");
			const chunkTableBytes = totalChunks * chunkHeaderSize;
			if (chunkTableBytes > fileSize - fileHeaderSize) return truncated(`total_chunks ${String(totalChunks)} needs at least ${String(chunkTableBytes)} chunk-header bytes but ${String(fileSize - fileHeaderSize)} follow the sparse header`, 20, "total_chunks");
			return ok({
				magic: ANDROID_SPARSE_MAGIC,
				majorVersion: 1,
				minorVersion,
				fileHeaderSize,
				chunkHeaderSize,
				blockSize,
				totalBlocks,
				totalChunks,
				imageChecksum
			});
		};
		parseAndroidSparseHeader = (bytes, fileSize) => {
			const parsed = parseAndroidSparseFileHeader(bytes, fileSize);
			if (!parsed.ok) return parsed;
			const header = parsed.value;
			if (bytes.length < header.fileHeaderSize) return truncated(`sparse header declares file_hdr_sz ${String(header.fileHeaderSize)} but ${String(bytes.length)} header bytes were supplied`, 8, "file_hdr_sz");
			return ok({
				header,
				undecoded: bytes.subarray(28, header.fileHeaderSize)
			});
		};
		androidSparseDeclaredExpandedBytes = (header) => outputBytesFor(header, header.totalBlocks);
		parseAndroidSparseChunk = (header, bytes, fileOffset, fileSize, index) => {
			if (fileSize - fileOffset < header.chunkHeaderSize || bytes.length < 12) return truncated(`chunk ${String(index)} header is truncated`, fileOffset, "chunk_header");
			const reader = fields(bytes);
			const type = reader.u16(0);
			const chunkBlocks = reader.u32(4);
			const totalSize = reader.u32(8);
			if (type !== 51905 && type !== 51906 && type !== 51907 && type !== 51908) return malformed$1(`chunk ${String(index)} type 0x${type.toString(16)} is unknown`, fileOffset, "chunk_type");
			if (totalSize < header.chunkHeaderSize) return malformed$1(`chunk ${String(index)} total_sz ${String(totalSize)} is smaller than its chunk header`, fileOffset + 8, "total_sz");
			if (totalSize > fileSize - fileOffset) return truncated(type === 51905 ? `chunk ${String(index)} raw data is truncated` : `chunk ${String(index)} is truncated`, fileOffset, "total_sz");
			if (bytes.length < header.chunkHeaderSize) return truncated(`chunk ${String(index)} header is truncated`, fileOffset, "chunk_header");
			if (type === 51908 && chunkBlocks !== 0) return malformed$1(`chunk ${String(index)} CRC32 chunk_sz ${String(chunkBlocks)} must be 0`, fileOffset + 4, "chunk_sz");
			if (chunkBlocks > header.totalBlocks) return malformed$1(`chunk ${String(index)} chunk_sz ${String(chunkBlocks)} exceeds total_blks ${String(header.totalBlocks)}`, fileOffset + 4, "chunk_sz");
			const output = type === 51908 ? ok(0) : outputBytesFor(header, chunkBlocks);
			if (!output.ok) return output;
			const outputBytes = output.value;
			if (type === 51905 && outputBytes > Number.MAX_SAFE_INTEGER - header.chunkHeaderSize) return malformed$1(`chunk ${String(index)} output does not fit beside its chunk header`, fileOffset + 4, "chunk_sz");
			const expected = type === 51905 ? header.chunkHeaderSize + outputBytes : type === 51906 || type === 51908 ? header.chunkHeaderSize + 4 : header.chunkHeaderSize;
			if (totalSize !== expected) return malformed$1(`chunk ${String(index)} total_sz ${String(totalSize)} does not match the ${String(expected)} bytes its type requires`, fileOffset + 8, "total_sz");
			const base = {
				index,
				fileOffset,
				totalSize
			};
			if (type === 51905) return ok({
				...base,
				kind: "raw",
				outputBytes,
				dataOffset: fileOffset + header.chunkHeaderSize
			});
			if (type === 51907) return ok({
				...base,
				kind: "dont-care",
				outputBytes
			});
			if (bytes.length < header.chunkHeaderSize + 4) return truncated(`chunk ${String(index)} is truncated`, fileOffset + header.chunkHeaderSize, "chunk_data");
			if (type === 51906) return ok({
				...base,
				kind: "fill",
				outputBytes,
				pattern: Uint8Array.from(bytes.subarray(header.chunkHeaderSize, header.chunkHeaderSize + 4))
			});
			return ok({
				...base,
				kind: "crc32",
				outputBytes: 0,
				value: reader.u32(header.chunkHeaderSize)
			});
		};
		parseAndroidSparseImage = (bytes) => {
			const fileSize = bytes.length;
			const parsed = parseAndroidSparseHeader(bytes, fileSize);
			if (!parsed.ok) return parsed;
			const { header, undecoded } = parsed.value;
			const accumulator = new AndroidSparseImageAccumulator(header, undecoded);
			for (let index = 0; index < header.totalChunks; index += 1) {
				const chunk = parseAndroidSparseChunk(header, bytes.subarray(accumulator.nextOffset), accumulator.nextOffset, fileSize, index);
				if (!chunk.ok) return chunk;
				accumulator.add(chunk.value);
			}
			return accumulator.finish(fileSize);
		};
		AndroidSparseImageAccumulator = class {
			#header;
			#undecodedFileHeader;
			#walked = 0;
			#blocks = 0n;
			#end;
			#counts = {
				raw: 0,
				fill: 0,
				dontCare: 0,
				crc32: 0
			};
			#covered = {
				raw: 0,
				fill: 0,
				dontCare: 0
			};
			#fillPatterns = new Set();
			#fillPatternsOmitted = false;
			#crc32Chunks = [];
			#runs = [];
			constructor(header, undecodedFileHeader) {
				this.#header = header;
				this.#undecodedFileHeader = undecodedFileHeader;
				this.#end = header.fileHeaderSize;
			}
			/** File offset of the next chunk header. */
			get nextOffset() {
				return this.#end;
			}
			add(chunk) {
				this.#walked += 1;
				this.#blocks += BigInt(chunk.outputBytes) / BigInt(this.#header.blockSize);
				this.#end += chunk.totalSize;
				if (chunk.kind === "crc32") {
					this.#counts.crc32 += 1;
					if (this.#crc32Chunks.length < 16) this.#crc32Chunks.push({
						fileOffset: chunk.fileOffset,
						value: chunk.value
					});
					return;
				}
				const key = chunk.kind === "dont-care" ? "dontCare" : chunk.kind;
				const length = chunk.outputBytes;
				this.#counts[key] += 1;
				this.#covered[key] += length;
				if (chunk.kind === "fill") {
					const pattern = Buffer.from(chunk.pattern).toString("hex");
					if (!this.#fillPatterns.has(pattern)) {
						if (this.#fillPatterns.size < 16) this.#fillPatterns.add(pattern);
						else this.#fillPatternsOmitted = true;
					}
				}
				if (length <= 0) return;
				if (chunk.kind === "raw") this.#runs.push({
					kind: "raw",
					offset: chunk.dataOffset,
					length
				});
				else if (chunk.kind === "fill") this.#runs.push({
					kind: "fill",
					pattern: chunk.pattern,
					length
				});
				else this.#runs.push({
					kind: "dont-care",
					length
				});
			}
			/** Check the walked chunks against the header and build the image. */
			finish(fileSize) {
				const header = this.#header;
				const counts = { ...this.#counts };
				const fillPatterns = [...this.#fillPatterns];
				const crc32Chunks = [...this.#crc32Chunks];
				if (this.#walked !== header.totalChunks) return err(malformedInput(FORMAT$1, `walked ${String(this.#walked)} chunks but total_chunks is ${String(header.totalChunks)}`, { field: "total_chunks" }));
				if (this.#blocks !== BigInt(header.totalBlocks)) return malformed$1(`output block count ${this.#blocks.toString()} does not equal total_blks ${String(header.totalBlocks)}`, 16, "total_blks");
				const expanded = androidSparseDeclaredExpandedBytes(header);
				if (!expanded.ok) return expanded;
				const undecodedFileHeader = this.#undecodedFileHeader;
				const trailingBytes = fileSize - this.#end;
				const limitations = [ANDROID_SPARSE_IMAGE_LIMITATIONS.checksumUnverified];
				if (header.minorVersion !== 0) limitations.push(`Minor version ${String(header.minorVersion)} is newer than 0; only the version 1.0 header and chunk fields were decoded.`);
				if (undecodedFileHeader.length > 0) limitations.push(ANDROID_SPARSE_IMAGE_LIMITATIONS.fileHeaderExtra);
				if (undecodedFileHeader.length > UNDECODED_HEX_BYTES) limitations.push(`The hex preview shows the first ${String(UNDECODED_HEX_BYTES)} extension bytes and omits ${String(undecodedFileHeader.length - UNDECODED_HEX_BYTES)} bytes.`);
				if (header.chunkHeaderSize > 12) limitations.push(ANDROID_SPARSE_IMAGE_LIMITATIONS.chunkHeaderExtra);
				if (counts.dontCare > 0) limitations.push(ANDROID_SPARSE_IMAGE_LIMITATIONS.dontCare);
				if (this.#fillPatternsOmitted) limitations.push(`Fill patterns after the first ${String(16)} distinct values were omitted.`);
				if (counts.crc32 > crc32Chunks.length) limitations.push(`CRC32 chunks after the first ${String(16)} were counted and not listed.`);
				if (trailingBytes > 0) limitations.push(`${String(trailingBytes)} bytes after the declared chunks were not decoded.`);
				return ok({
					header,
					expandedBytes: expanded.value,
					counts,
					coveredBytes: { ...this.#covered },
					fillPatterns,
					crc32Chunks,
					undecodedFileHeaderBytes: undecodedFileHeader.length,
					undecodedFileHeaderHex: hexBytes(undecodedFileHeader),
					chunkHeaderExtraBytes: header.chunkHeaderSize - 12,
					trailingBytes,
					runs: this.#runs,
					limitations
				});
			}
		};
	})))();
}

// dist/domain/firmware/ubiImage.js
function* ubiEcHeaderOffsets(chunk, chunkOffset, start, admit) {
	const aligned = Math.ceil(Math.max(chunkOffset, start) / UBI_PEB_ALIGNMENT) * UBI_PEB_ALIGNMENT;
	for (let offset = aligned; offset + UBI_HEADER_BYTES <= chunkOffset + chunk.length; offset += UBI_PEB_ALIGNMENT) {
		const at = offset - chunkOffset;
		if (!admit(offset) || !hasMagic(chunk, at, UBI_EC_MAGIC)) continue;
		const read = readEcHeader(chunk.subarray(at, at + UBI_HEADER_BYTES));
		if (read.state === "valid") yield {
			offset,
			header: read.header
		};
	}
}
/**
* File offsets on a passed-over candidate's grid that lie outside both
* `geometry`'s eraseblock grid and every mapped non-layout LEB's data area.
* `knownHeader` is true at `candidateOffset`, which the search already
* validated as an EC header; later multiples need an EC header check.
*/
function* ubiPassedOverBoundaryProbes(candidateOffset, geometry, pebs, fileSize) {
	for (let offset = candidateOffset; offset + UBI_HEADER_BYTES <= fileSize; offset += candidateOffset) {
		if (offset % geometry.pebSize === 0) continue;
		if (ubiOffsetInMappedLebData(offset, geometry, pebs)) continue;
		yield {
			offset,
			knownHeader: offset === candidateOffset
		};
	}
}
var UBI_EC_MAGIC, UBI_VID_MAGIC, UBI_HEADER_BYTES, UBI_VERSION, UBI_LAYOUT_VOLUME_ID, UBI_MAX_VOLUMES, UBI_VTBL_RECORD_BYTES, UBI_VOLUME_NAME_MAX, UBI_PEB_ALIGNMENT, UBI_MAX_PEB_BYTES, UBI_MAX_PEBS, UBI_MAX_CACHED_EC_HEADERS, UBI_MAX_CACHED_GRID_POSITIONS, UBI_PEB_SIZE_LIMIT, UBI_PEB_COUNT_LIMIT, UBI_STATIC_PAYLOAD_CRC_LIMIT, UBI_SPACING_CHECK_PEBS, SCAN_CHUNK_BYTES, UBI_FORMAT, HEADER_CRC_BYTES, VTBL_CRC_BYTES, VOLUME_TYPE_DYNAMIC, VOLUME_TYPE_STATIC, VTBL_AUTORESIZE_FLAG, UBI_IMAGE_LIMITATIONS, ubiVolumeExtractRefusalLimitation, malformed, hasMagic, isErased, headerDefect, readEcHeader, unsupportedVersion, recognizeUbiImage, parseUbiFirstEcHeader, ubiPebSearchStart, imageSeqsAgree, ubiHasMappedSecondPeb, ubiHasValidEcHeader, ubiOffsetInMappedLebData, ubiSmallerDivisors, ubiCandidateGridOffsets, ubiSpacingCheckRange, ubiSpacingConflict, ubiGeometry, ubiSmallerPebSizes, ubiSmallerGridPositionPlausible, ubiSmallerPebSizePlausible, ubiAmbiguousPebSize, readVidHeader, isVolumeType, ubiVidMinPebSize, classifyUbiPeb, pebEcFacts, checkUbiPebs, decodeVolumeName, parseVolumeTableCopy, ubiVolumeTableBytes, parseUbiVolumeTable, ubiCopiesToVerify, winningLebs, isValidLayoutVid, ubiLayoutVolumePebs, volumePath, assembleVolume, counterRange, assembleUbiImage, judgeUbiPebCandidate, verifyUbiPayload, scanNextEcHeaderChunk, streamEcHeader, findCachedEcHeader, findSpacingConflict, findPassedOverBoundary, findSmallerGridError, firstNonErasedByte, appendErasedRange, mergeSorted, mergeErasedRanges, mergeSortedNumbers, verifyErasedPebBodies, readVerifiedUbiTableCopies, evaluateUbiPebCandidate, resolvePendingFailure, resolveUnacceptedUbiImage, parseUbiImage;
function init_ubiImage() {
	return (init_ubiImage = __esmMin((() => {
		init_crc32Complement();
		init_binaryContainer();
		init_parseFailure();
		init_result();
		init_strictUtf8();
		UBI_EC_MAGIC = "UBI#";
		UBI_VID_MAGIC = "UBI!";
		UBI_HEADER_BYTES = 64;
		UBI_VERSION = 1;
		UBI_LAYOUT_VOLUME_ID = 0x7fffefff;
		UBI_MAX_VOLUMES = 128;
		UBI_VTBL_RECORD_BYTES = 172;
		UBI_VOLUME_NAME_MAX = 127;
		UBI_PEB_ALIGNMENT = 512;
		UBI_MAX_PEB_BYTES = 16 * 1024 * 1024;
		UBI_MAX_PEBS = 262144;
		UBI_MAX_CACHED_EC_HEADERS = 65536;
		UBI_MAX_CACHED_GRID_POSITIONS = 65536;
		UBI_PEB_SIZE_LIMIT = "UBI eraseblock size";
		UBI_PEB_COUNT_LIMIT = "UBI eraseblock count";
		UBI_STATIC_PAYLOAD_CRC_LIMIT = "UBI static payload CRC bytes";
		UBI_SPACING_CHECK_PEBS = 4;
		SCAN_CHUNK_BYTES = 64 * 1024;
		UBI_FORMAT = "ubi-image";
		HEADER_CRC_BYTES = 60;
		VTBL_CRC_BYTES = 168;
		VOLUME_TYPE_DYNAMIC = 1;
		VOLUME_TYPE_STATIC = 2;
		VTBL_AUTORESIZE_FLAG = 1;
		UBI_IMAGE_LIMITATIONS = {
			inventoryScope: "UBI image inventory reads erase-counter and volume-identifier headers and the volume table. Volumes are reassembled from their logical eraseblocks; UBIFS and other volume contents are not decoded, data CRCs are verified only for wear-leveling copies that compete with another copy of the same logical eraseblock, and nothing is mounted.",
			corruptPebs: "Physical eraseblocks with a bad header magic, version, CRC or size were skipped; corrupt_peb_count records how many.",
			volumeTableDisagreement: "The two volume table copies disagree; the first valid copy was used.",
			volumeTableSingleCopy: "Only one valid volume table copy was found; the other copy is missing or invalid.",
			ignoredLebs: "Logical eraseblocks whose volume has no volume table record, or whose number lies outside their volume, were ignored; ignored_leb_count records how many.",
			missingLebs: "A volume with missing logical eraseblocks is inventoried but not reassembled; missing bytes are not invented.",
			invalidStaticSize: "A static volume whose eraseblocks disagree on used_ebs, declare zero used_ebs, declare more data than a logical eraseblock holds, or hold less than a full logical eraseblock before the last one, is inventoried but not reassembled.",
			vidRecordMismatch: "A volume whose VID headers declare a volume type or data_pad other than its volume table record is inventoried but not reassembled.",
			interruptedCopy: "A newer wear-leveling copy of a logical eraseblock failed its data CRC, so the older copy was used.",
			unverifiedCopy: "A volume whose logical eraseblock is left with only wear-leveling copies that failed their data CRC is inventoried but not reassembled.",
			lostLebs: "A volume whose end cannot be established in an image with corrupt physical eraseblocks (no mapped logical eraseblocks, or a dynamic volume with fewer mapped eraseblocks than reserved_pebs) is inventoried but not reassembled, since the corrupt eraseblocks may have held its data.",
			updateMarker: "The volume table marks an interrupted update for this volume; its reassembled bytes may be incomplete."
		};
		ubiVolumeExtractRefusalLimitation = (refusal) => ({
			missing_lebs: UBI_IMAGE_LIMITATIONS.missingLebs,
			invalid_static_size: UBI_IMAGE_LIMITATIONS.invalidStaticSize,
			vid_record_mismatch: UBI_IMAGE_LIMITATIONS.vidRecordMismatch,
			unverified_copy: UBI_IMAGE_LIMITATIONS.unverifiedCopy,
			lost_lebs: UBI_IMAGE_LIMITATIONS.lostLebs
		})[refusal];
		malformed = (detail, offset) => malformedInput(UBI_FORMAT, detail, offset === undefined ? {} : { offset });
		hasMagic = (bytes, at, magic) => bytes.length >= at + 4 && Buffer.from(bytes.buffer, bytes.byteOffset + at, 4).toString("latin1") === magic;
		isErased = (bytes) => bytes.every((byte) => byte === 255);
		headerDefect = (bytes, name) => {
			const magic = name === "erase-counter" ? UBI_EC_MAGIC : UBI_VID_MAGIC;
			if (bytes.length < UBI_HEADER_BYTES || !hasMagic(bytes, 0, magic)) return `${name} header magic is absent`;
			const declared = readUint32At(bytes, HEADER_CRC_BYTES, false);
			const computed = crc32Complement(bytes.subarray(0, HEADER_CRC_BYTES));
			return declared === computed ? undefined : `${name} header CRC mismatch: declared 0x${declared.toString(16)}, computed 0x${computed.toString(16)}`;
		};
		readEcHeader = (bytes) => {
			const reason = headerDefect(bytes, "erase-counter");
			if (reason !== undefined) return {
				state: "invalid",
				reason
			};
			return {
				state: "valid",
				header: {
					version: bytes[4] ?? 0,
					eraseCounter: readUint64At(bytes, 8, false),
					vidHeaderOffset: readUint32At(bytes, 16, false),
					dataOffset: readUint32At(bytes, 20, false),
					imageSeq: readUint32At(bytes, 24, false)
				}
			};
		};
		unsupportedVersion = (version) => `UBI header version ${String(version)} is unsupported; this reader supports version ${String(UBI_VERSION)} only`;
		recognizeUbiImage = (prefix, fileSize) => {
			if (!hasMagic(prefix, 0, UBI_EC_MAGIC)) return undefined;
			if (fileSize < UBI_HEADER_BYTES) return {
				state: "refused",
				reason: `UBI erase-counter header is truncated: the file holds ${String(fileSize)} of its ${String(UBI_HEADER_BYTES)} bytes`
			};
			if (prefix.length < UBI_HEADER_BYTES) return { state: "recognized" };
			const read = readEcHeader(prefix);
			if (read.state === "invalid") return {
				state: "refused",
				reason: `UBI ${read.reason} at offset 0`
			};
			return read.header.version === UBI_VERSION ? { state: "recognized" } : {
				state: "refused",
				reason: unsupportedVersion(read.header.version)
			};
		};
		parseUbiFirstEcHeader = (bytes, fileSize) => {
			const read = readEcHeader(bytes);
			if (read.state === "invalid") return err(malformed(read.reason, 0));
			const { header } = read;
			if (header.version !== UBI_VERSION) return err(unsupportedInput(UBI_FORMAT, unsupportedVersion(header.version), {
				offset: 4,
				field: "version"
			}));
			if (header.vidHeaderOffset < UBI_HEADER_BYTES || header.dataOffset < header.vidHeaderOffset + UBI_HEADER_BYTES || header.dataOffset >= fileSize) return err(malformed(`erase-counter header declares vid_hdr_offset ${String(header.vidHeaderOffset)} and data_offset ${String(header.dataOffset)}, which do not fit a ${String(fileSize)}-byte image`, 16));
			return ok(header);
		};
		ubiPebSearchStart = (first) => (Math.floor(first.dataOffset / UBI_PEB_ALIGNMENT) + 1) * UBI_PEB_ALIGNMENT;
		imageSeqsAgree = (left, right) => left === 0 || right === 0 || left === right;
		ubiHasMappedSecondPeb = (vidBytes, first, header, pebSize) => {
			if (header.version !== UBI_VERSION || header.vidHeaderOffset !== first.vidHeaderOffset || header.dataOffset !== first.dataOffset || !imageSeqsAgree(first.imageSeq, header.imageSeq)) return false;
			const minSize = ubiVidMinPebSize(vidBytes, first);
			return minSize > 0 && minSize <= pebSize;
		};
		ubiHasValidEcHeader = (bytes) => readEcHeader(bytes).state === "valid";
		ubiOffsetInMappedLebData = (headerOffset, geometry, pebs) => {
			const pebIndex = Math.floor(headerOffset / geometry.pebSize);
			const inPeb = headerOffset % geometry.pebSize;
			if (inPeb < geometry.dataOffset) return false;
			const peb = pebs[pebIndex];
			if (peb?.state !== "mapped" || peb.vid.volId === 0x7fffefff) return false;
			const dataEnd = peb.vid.volType === VOLUME_TYPE_STATIC ? geometry.dataOffset + peb.vid.dataSize : geometry.pebSize - peb.vid.dataPad;
			return inPeb + UBI_HEADER_BYTES <= dataEnd;
		};
		ubiSmallerDivisors = (pebSize, dataOffset) => {
			const units = pebSize / UBI_PEB_ALIGNMENT;
			const sizes = [];
			for (let d = 1; d * d <= units; d += 1) {
				if (units % d !== 0) continue;
				const high = d === 1 ? 0 : units / d * UBI_PEB_ALIGNMENT;
				if (high > dataOffset) sizes.push(high);
				const low = d * UBI_PEB_ALIGNMENT;
				if (low !== high && low < pebSize && low > dataOffset) sizes.push(low);
			}
			return sizes.sort((left, right) => right - left);
		};
		ubiCandidateGridOffsets = (pebSize, dataOffset, admit = () => true) => {
			const offsets = new Set();
			for (const size of ubiSmallerDivisors(pebSize, dataOffset)) {
				if (!admit(size)) continue;
				for (let offset = size; offset < pebSize; offset += size) offsets.add(offset);
			}
			return offsets;
		};
		ubiSpacingCheckRange = (pebSize, fileSize) => ({
			start: pebSize,
			end: Math.min(fileSize, (UBI_SPACING_CHECK_PEBS + 1) * pebSize)
		});
		ubiSpacingConflict = (pebSize, headerOffset) => malformed(`UBI erase-counter header at offset ${String(headerOffset)} contradicts the ${String(pebSize)}-byte eraseblock size found at the second erase-counter header, so the eraseblock size is ambiguous`, headerOffset);
		ubiGeometry = (first, nextHeaderOffset, fileSize, conflictingHeaderOffset) => {
			if (nextHeaderOffset === null) return err(fileSize > 16777216 ? decodeLimit(UBI_FORMAT, `UBI image has no second erase-counter header within the fixed ${String(UBI_MAX_PEB_BYTES)}-byte eraseblock ceiling`, {
				name: UBI_PEB_SIZE_LIMIT,
				maximum: UBI_MAX_PEB_BYTES
			}) : malformed("UBI image has no second erase-counter header, so its eraseblock size cannot be determined"));
			const pebSize = nextHeaderOffset;
			if (conflictingHeaderOffset !== null) return err(ubiSpacingConflict(pebSize, conflictingHeaderOffset));
			if (fileSize % pebSize !== 0) return err(malformed(`UBI image size ${String(fileSize)} is not a multiple of the ${String(pebSize)}-byte eraseblock size found at the second erase-counter header`));
			const pebCount = fileSize / pebSize;
			if (pebCount > 262144) return err(decodeLimit(UBI_FORMAT, `UBI image eraseblock count ${String(pebCount)} exceeds the fixed ${String(UBI_MAX_PEBS)}-eraseblock ceiling`, {
				name: UBI_PEB_COUNT_LIMIT,
				maximum: UBI_MAX_PEBS,
				required: pebCount
			}));
			const lebSize = pebSize - first.dataOffset;
			return ok({
				pebSize,
				lebSize,
				pebCount,
				vidHeaderOffset: first.vidHeaderOffset,
				dataOffset: first.dataOffset,
				imageSeq: first.imageSeq,
				headerReadBytes: first.vidHeaderOffset + UBI_HEADER_BYTES,
				volumeTableSlots: Math.min(UBI_MAX_VOLUMES, Math.floor(lebSize / UBI_VTBL_RECORD_BYTES))
			});
		};
		ubiSmallerPebSizes = (geometry) => ubiSmallerDivisors(geometry.pebSize, geometry.dataOffset);
		ubiSmallerGridPositionPlausible = (bytes, geometry) => {
			if (bytes.length < geometry.headerReadBytes) return false;
			const ecBytes = bytes.subarray(0, UBI_HEADER_BYTES);
			const vidBytes = bytes.subarray(geometry.vidHeaderOffset, geometry.vidHeaderOffset + UBI_HEADER_BYTES);
			return isErased(ecBytes) && isErased(vidBytes) || hasMagic(ecBytes, 0, UBI_EC_MAGIC) || readVidHeader(vidBytes).state === "valid";
		};
		ubiSmallerPebSizePlausible = async (ctx, geometry, pebs, smallerPebSize, tableCopies) => {
			const lebSize = smallerPebSize - geometry.dataOffset;
			const smaller = {
				...geometry,
				pebSize: smallerPebSize,
				lebSize,
				pebCount: geometry.pebCount * geometry.pebSize / smallerPebSize,
				volumeTableSlots: Math.min(UBI_MAX_VOLUMES, Math.floor(lebSize / UBI_VTBL_RECORD_BYTES))
			};
			const tableBytes = ubiVolumeTableBytes(smaller);
			const [left, right] = tableCopies;
			const smallerTable = parseUbiVolumeTable([left?.subarray(0, tableBytes) ?? null, right?.subarray(0, tableBytes) ?? null], smaller);
			if (!smallerTable.ok) return ok(false);
			const staticRecords = new Map();
			for (const record of smallerTable.value.records) if (record.type === "static") staticRecords.set(record.id, record);
			for (const [index, peb] of pebs.entries()) {
				if (peb.state !== "mapped" || peb.vid.volType !== VOLUME_TYPE_STATIC || peb.vid.volId === 0x7fffefff) continue;
				const record = staticRecords.get(peb.vid.volId);
				if (record === undefined || peb.vid.lnum >= record.reservedPebs || peb.vid.dataPad !== record.dataPad || peb.vid.dataSize <= lebSize - peb.vid.dataPad) continue;
				const offset = index * geometry.pebSize + geometry.dataOffset;
				if (offset + peb.vid.dataSize > ctx.fileSize) continue;
				const matches = await verifyUbiPayload(ctx, offset, peb.vid);
				if (!matches.ok) return matches;
				if (matches.value) return ok(false);
			}
			return ok(true);
		};
		ubiAmbiguousPebSize = (geometry, smallerPebSize) => malformed(`UBI image also fits a ${String(smallerPebSize)}-byte eraseblock size, because every header position on that grid between the ${String(geometry.pebSize)}-byte eraseblocks is erased or holds a damaged UBI header, so the eraseblock size is ambiguous`);
		readVidHeader = (vidBytes) => {
			const reason = headerDefect(vidBytes, "VID");
			if (reason !== undefined) return {
				state: "invalid",
				reason
			};
			if ((vidBytes[4] ?? 0) !== UBI_VERSION) return {
				state: "invalid",
				reason: unsupportedVersion(vidBytes[4] ?? 0)
			};
			return {
				state: "valid",
				vid: {
					volType: vidBytes[5] ?? 0,
					copyFlag: vidBytes[6] ?? 0,
					compat: vidBytes[7] ?? 0,
					volId: readUint32At(vidBytes, 8, false),
					lnum: readUint32At(vidBytes, 12, false),
					dataSize: readUint32At(vidBytes, 20, false),
					usedEbs: readUint32At(vidBytes, 24, false),
					dataPad: readUint32At(vidBytes, 28, false),
					dataCrc: readUint32At(vidBytes, 32, false),
					sqnum: readUint64At(vidBytes, 40, false)
				}
			};
		};
		isVolumeType = (volType) => volType === VOLUME_TYPE_DYNAMIC || volType === VOLUME_TYPE_STATIC;
		ubiVidMinPebSize = (vidBytes, ec) => {
			const read = readVidHeader(vidBytes.subarray(0, UBI_HEADER_BYTES));
			if (read.state === "invalid" || !isVolumeType(read.vid.volType)) return 0;
			const { dataPad, dataSize } = read.vid;
			return ec.dataOffset + dataPad + Math.max(dataSize, 1);
		};
		classifyUbiPeb = (bytes, index, geometry) => {
			const ecBytes = bytes.subarray(0, UBI_HEADER_BYTES);
			const vidBytes = bytes.subarray(geometry.vidHeaderOffset, geometry.vidHeaderOffset + UBI_HEADER_BYTES);
			if (isErased(ecBytes)) return ok(!isErased(vidBytes) ? {
				state: "corrupt",
				reason: "erased erase-counter header before a written VID header",
				ec: null
			} : !isErased(bytes) ? {
				state: "corrupt",
				reason: "erased headers before written eraseblock bytes",
				ec: null
			} : { state: "erased" });
			const ec = readEcHeader(ecBytes);
			if (ec.state === "invalid") return ok({
				state: "corrupt",
				reason: ec.reason,
				ec: null
			});
			if (ec.header.version !== UBI_VERSION) return ok({
				state: "corrupt",
				reason: unsupportedVersion(ec.header.version),
				ec: null
			});
			if (ec.header.vidHeaderOffset !== geometry.vidHeaderOffset || ec.header.dataOffset !== geometry.dataOffset) return err(malformed(`UBI eraseblock ${String(index)} declares vid_hdr_offset ${String(ec.header.vidHeaderOffset)} and data_offset ${String(ec.header.dataOffset)}, which differ from eraseblock 0`, index * geometry.pebSize));
			const { eraseCounter, imageSeq } = ec.header;
			if (isErased(vidBytes)) return ok({
				state: "free",
				eraseCounter,
				imageSeq
			});
			const facts = {
				eraseCounter,
				imageSeq
			};
			const read = readVidHeader(vidBytes);
			if (read.state === "invalid") return ok({
				state: "corrupt",
				reason: read.reason,
				ec: facts
			});
			const { vid } = read;
			if (!isVolumeType(vid.volType) || vid.dataPad >= geometry.lebSize || vid.dataSize > geometry.lebSize - vid.dataPad) return ok({
				state: "corrupt",
				reason: `VID header declares vol_type ${String(vid.volType)}, data_size ${String(vid.dataSize)} and data_pad ${String(vid.dataPad)}, which do not fit a ${String(geometry.lebSize)}-byte logical eraseblock`,
				ec: facts,
				...isVolumeType(vid.volType) ? { vidMinPebSize: geometry.dataOffset + vid.dataPad + Math.max(vid.dataSize, 1) } : {},
				...vid.volType === VOLUME_TYPE_STATIC && vid.volId !== 0x7fffefff && vid.dataSize > geometry.lebSize ? { spanningStaticVid: vid } : {}
			});
			return ok({
				state: "mapped",
				eraseCounter,
				imageSeq,
				vid
			});
		};
		pebEcFacts = (peb) => peb.state === "corrupt" ? peb.ec : peb.state === "erased" ? null : peb;
		checkUbiPebs = (geometry, pebs) => {
			let imageSeq = 0;
			const sqnums = new Map();
			for (const [index, peb] of pebs.entries()) {
				const ec = pebEcFacts(peb);
				if (ec === null) continue;
				if (!imageSeqsAgree(imageSeq, ec.imageSeq)) return err(malformed(`UBI eraseblock ${String(index)} declares image_seq ${String(ec.imageSeq)}, which differs from image_seq ${String(imageSeq)} of earlier eraseblocks`, index * geometry.pebSize));
				if (imageSeq === 0) imageSeq = ec.imageSeq;
				if (peb.state !== "mapped") continue;
				const { volId, lnum, sqnum } = peb.vid;
				const key = `${String(volId)}/${String(lnum)}/${String(sqnum)}`;
				const other = sqnums.get(key);
				if (other !== undefined) return err(malformed(`UBI eraseblocks ${String(other)} and ${String(index)} both hold LEB ${String(lnum)} of volume ${String(volId)} with sqnum ${String(sqnum)}, so neither copy is newer`, index * geometry.pebSize));
				sqnums.set(key, index);
			}
			return ok({
				...geometry,
				imageSeq
			});
		};
		decodeVolumeName = (bytes) => {
			const stored = Buffer.from(bytes);
			return {
				name: stored.toString("utf8"),
				nameBytesHex: isStrictUtf8(stored) ? null : stored.toString("hex")
			};
		};
		parseVolumeTableCopy = (bytes, geometry) => {
			const records = [];
			const empty = new Uint8Array(VTBL_CRC_BYTES);
			const emptyCrc = crc32Complement(empty);
			for (let id = 0; id < geometry.volumeTableSlots; id += 1) {
				const record = bytes.subarray(id * UBI_VTBL_RECORD_BYTES, (id + 1) * UBI_VTBL_RECORD_BYTES);
				if (record.length < UBI_VTBL_RECORD_BYTES) return {
					valid: false,
					reason: `record ${String(id)} is truncated`
				};
				const crc = readUint32At(record, VTBL_CRC_BYTES, false);
				if (crc !== crc32Complement(record.subarray(0, VTBL_CRC_BYTES))) return {
					valid: false,
					reason: `record ${String(id)} CRC mismatch`
				};
				const reservedPebs = readUint32At(record, 0, false);
				if (reservedPebs === 0) {
					if (crc !== emptyCrc || !record.subarray(0, VTBL_CRC_BYTES).every((byte) => byte === 0)) return {
						valid: false,
						reason: `empty record ${String(id)} is not all zero`
					};
					continue;
				}
				const alignment = readUint32At(record, 4, false);
				const dataPad = readUint32At(record, 8, false);
				const volType = record[12] ?? 0;
				const updateMarker = record[13] ?? 0;
				const nameLength = (record[14] ?? 0) << 8 | (record[15] ?? 0);
				if (volType !== VOLUME_TYPE_DYNAMIC && volType !== VOLUME_TYPE_STATIC || updateMarker > 1 || alignment === 0 || alignment > geometry.lebSize || dataPad !== geometry.lebSize % alignment || nameLength === 0 || nameLength > UBI_VOLUME_NAME_MAX) return {
					valid: false,
					reason: `record ${String(id)} declares fields outside the UBI layout`
				};
				records.push({
					id,
					reservedPebs,
					alignment,
					dataPad,
					type: volType === VOLUME_TYPE_STATIC ? "static" : "dynamic",
					updateMarker: updateMarker === 1,
					...decodeVolumeName(record.subarray(16, 16 + nameLength)),
					flags: record[144] ?? 0
				});
			}
			return {
				valid: true,
				records
			};
		};
		ubiVolumeTableBytes = (geometry) => geometry.volumeTableSlots * UBI_VTBL_RECORD_BYTES;
		parseUbiVolumeTable = (copies, geometry) => {
			const parsed = copies.map((bytes) => bytes === null ? null : parseVolumeTableCopy(bytes, geometry));
			const copiesFound = parsed.filter((copy) => copy !== null).length;
			const validIndex = parsed.findIndex((copy) => copy?.valid === true);
			if (validIndex === -1) {
				const reasons = parsed.map((copy, lnum) => copy === null ? `copy ${String(lnum)} is missing` : copy.valid ? null : `copy ${String(lnum)}: ${copy.reason}`).filter((reason) => reason !== null);
				return err(malformed(`UBI image has no valid volume table (${reasons.join("; ")})`));
			}
			const copiesValid = parsed.filter((copy) => copy?.valid === true).length;
			const [left, right] = copies;
			const copiesAgree = copiesValid === 2 && left !== null && right !== null ? Buffer.from(left).equals(Buffer.from(right)) : null;
			const chosen = parsed[validIndex];
			return ok({
				records: chosen.records,
				copiesFound,
				copiesValid,
				copiesAgree,
				sourceLnum: validIndex === 0 ? 0 : 1,
				limitations: [...copiesValid < 2 ? [UBI_IMAGE_LIMITATIONS.volumeTableSingleCopy] : [], ...copiesAgree === false ? [UBI_IMAGE_LIMITATIONS.volumeTableDisagreement] : []]
			});
		};
		ubiCopiesToVerify = (pebs) => {
			const copies = new Map();
			const key = (vid) => `${String(vid.volId)}/${String(vid.lnum)}`;
			for (const peb of pebs) if (peb.state === "mapped") copies.set(key(peb.vid), (copies.get(key(peb.vid)) ?? 0) + 1);
			const indices = [];
			pebs.forEach((peb, index) => {
				if (peb.state === "mapped" && peb.vid.copyFlag !== 0 && (copies.get(key(peb.vid)) ?? 0) > 1) indices.push(index);
			});
			return indices;
		};
		winningLebs = (pebs, verifiedCopies) => {
			const lebs = new Map();
			const stale = new Map();
			let interrupted = 0;
			pebs.forEach((peb, index) => {
				if (peb.state !== "mapped") return;
				const { vid } = peb;
				const volume = lebs.get(vid.volId) ?? new Map();
				lebs.set(vid.volId, volume);
				const current = volume.get(vid.lnum);
				const candidate = {
					peb: index,
					vid,
					unverified: false
				};
				if (current === undefined) {
					volume.set(vid.lnum, candidate);
					return;
				}
				stale.set(vid.volId, (stale.get(vid.volId) ?? 0) + 1);
				const [newer, older] = vid.sqnum > current.vid.sqnum ? [candidate, current] : [current, candidate];
				const winner = newer.vid.copyFlag !== 0 && !verifiedCopies.has(newer.peb) ? older : newer;
				if (winner === older) interrupted += 1;
				volume.set(vid.lnum, {
					...winner,
					unverified: winner.vid.copyFlag !== 0 && !verifiedCopies.has(winner.peb)
				});
			});
			return {
				lebs,
				stale,
				interrupted
			};
		};
		isValidLayoutVid = (vid, geometry, tableBytes) => vid.volType === VOLUME_TYPE_DYNAMIC && vid.dataPad === 0 && geometry.lebSize - vid.dataPad >= tableBytes && (vid.copyFlag === 0 || vid.dataSize >= tableBytes);
		ubiLayoutVolumePebs = (pebs, verifiedCopies, geometry) => {
			const layout = winningLebs(pebs, verifiedCopies).lebs.get(UBI_LAYOUT_VOLUME_ID);
			const tableBytes = ubiVolumeTableBytes(geometry);
			const usable = (lnum) => {
				const winner = layout?.get(lnum);
				return winner === undefined || winner.unverified || !isValidLayoutVid(winner.vid, geometry, tableBytes) ? null : winner.peb;
			};
			return [usable(0), usable(1)];
		};
		volumePath = (name, id, used) => {
			const stem = name.replace(/[^A-Za-z0-9._-]+/gu, "_").replace(/^\.+/u, "") || `volume-${String(id)}`;
			let candidate = stem;
			for (let suffix = 1; used.has(candidate); suffix += 1) candidate = `${stem}-${String(suffix)}`;
			used.add(candidate);
			return `volumes/${candidate}`;
		};
		assembleVolume = (record, lebs, staleLebCopyCount, geometry, path, corruptPebsPresent) => {
			const usableLebSize = geometry.lebSize - record.dataPad;
			const inRange = [...lebs.entries()].filter(([lnum]) => lnum < record.reservedPebs).sort(([left], [right]) => left - right);
			let ignored = lebs.size - inRange.length;
			const lost = corruptPebsPresent && (record.type === "dynamic" ? inRange.length < record.reservedPebs : inRange.length === 0);
			const usedEbsValues = new Set(inRange.map(([, leb]) => leb.vid.usedEbs));
			const usedEbs = record.type === "static" ? usedEbsValues.size === 0 ? lost ? null : 0 : usedEbsValues.size === 1 ? [...usedEbsValues][0] : null : null;
			const vidType = record.type === "static" ? VOLUME_TYPE_STATIC : VOLUME_TYPE_DYNAMIC;
			let refusal = inRange.some(([, leb]) => leb.vid.volType !== vidType || leb.vid.dataPad !== record.dataPad) ? "vid_record_mismatch" : inRange.some(([, leb]) => leb.unverified) ? "unverified_copy" : lost ? "lost_lebs" : null;
			let contentLebs;
			if (record.type === "static") {
				const lastLnum = (usedEbs ?? 0) - 1;
				if (refusal === null && (usedEbs === null || usedEbs === 0 && inRange.length > 0 || usedEbs > record.reservedPebs || inRange.some(([lnum, leb]) => leb.vid.dataSize > usableLebSize || lnum < lastLnum && leb.vid.dataSize !== usableLebSize))) refusal = "invalid_static_size";
				contentLebs = usedEbs ?? 0;
				const beyond = inRange.filter(([lnum]) => lnum >= contentLebs).length;
				ignored += refusal === null ? beyond : 0;
			} else {
				contentLebs = inRange.length === 0 ? 0 : inRange.at(-1)[0] + 1;
			}
			const ranges = [];
			let missingLebCount = 0;
			let firstMissingLeb = null;
			const gapSpan = Math.min(contentLebs, record.reservedPebs);
			let expected = 0;
			for (const [lnum, leb] of inRange) {
				if (lnum >= gapSpan) break;
				if (lnum > expected) {
					missingLebCount += lnum - expected;
					firstMissingLeb ??= expected;
				}
				expected = lnum + 1;
				if (refusal === null) {
					ranges.push({
						lnum,
						peb: leb.peb,
						offset: leb.peb * geometry.pebSize + geometry.dataOffset,
						length: record.type === "static" ? leb.vid.dataSize : usableLebSize
					});
				}
			}
			if (expected < gapSpan) {
				missingLebCount += gapSpan - expected;
				firstMissingLeb ??= expected;
			}
			if (refusal === null && missingLebCount > 0) refusal = "missing_lebs";
			const dataBytes = refusal === null ? ranges.reduce((total, range) => total + range.length, 0) : null;
			return {
				ignored,
				volume: {
					id: record.id,
					name: record.name,
					nameBytesHex: record.nameBytesHex,
					path,
					type: record.type,
					reservedPebs: record.reservedPebs,
					alignment: record.alignment,
					dataPad: record.dataPad,
					updateMarker: record.updateMarker,
					flags: record.flags,
					autoresize: (record.flags & VTBL_AUTORESIZE_FLAG) !== 0,
					usableLebSize,
					usedEbs,
					mappedLebCount: inRange.length,
					staleLebCopyCount,
					missingLebCount,
					firstMissingLeb,
					dataBytes,
					ranges: refusal === null ? ranges : [],
					extractRefusal: refusal,
					limitations: [...refusal === null ? [] : [ubiVolumeExtractRefusalLimitation(refusal)], ...record.updateMarker ? [UBI_IMAGE_LIMITATIONS.updateMarker] : []]
				}
			};
		};
		counterRange = (pebs) => {
			let min = null;
			let max = null;
			for (const peb of pebs) {
				const ec = pebEcFacts(peb);
				if (ec === null) continue;
				if (min === null || ec.eraseCounter < min) min = ec.eraseCounter;
				if (max === null || ec.eraseCounter > max) max = ec.eraseCounter;
			}
			const safe = (value) => value === null || value > BigInt(Number.MAX_SAFE_INTEGER) ? null : Number(value);
			return {
				min: safe(min),
				max: safe(max)
			};
		};
		assembleUbiImage = (geometry, pebs, volumeTable, verifiedCopies) => {
			const { lebs, stale, interrupted } = winningLebs(pebs, verifiedCopies);
			const used = new Set();
			let ignoredLebCount = 0;
			const known = new Set(volumeTable.records.map((record) => record.id));
			for (const [volId, volume] of lebs) if (volId !== 0x7fffefff && !known.has(volId)) ignoredLebCount += volume.size;
			const stateCounts = {
				mapped: 0,
				free: 0,
				erased: 0,
				corrupt: 0
			};
			let layoutPebCount = 0;
			for (const peb of pebs) {
				stateCounts[peb.state] += 1;
				if (peb.state === "mapped" && peb.vid.volId === 0x7fffefff) layoutPebCount += 1;
			}
			const corruptPebCount = stateCounts.corrupt;
			const volumes = volumeTable.records.map((record) => {
				const assembled = assembleVolume(record, lebs.get(record.id) ?? new Map(), stale.get(record.id) ?? 0, geometry, volumePath(record.name, record.id, used), corruptPebCount > 0);
				ignoredLebCount += assembled.ignored;
				return assembled.volume;
			});
			const { min, max } = counterRange(pebs);
			return {
				geometry,
				mappedPebCount: stateCounts.mapped,
				freePebCount: stateCounts.free,
				erasedPebCount: stateCounts.erased,
				corruptPebCount,
				layoutPebCount,
				staleLebCopyCount: [...stale.values()].reduce((total, value) => total + value, 0),
				interruptedCopyCount: interrupted,
				ignoredLebCount,
				minEraseCounter: min,
				maxEraseCounter: max,
				volumeTable,
				volumes,
				limitations: [
					...volumeTable.limitations,
					...corruptPebCount > 0 ? [UBI_IMAGE_LIMITATIONS.corruptPebs] : [],
					...ignoredLebCount > 0 ? [UBI_IMAGE_LIMITATIONS.ignoredLebs] : [],
					...interrupted > 0 ? [UBI_IMAGE_LIMITATIONS.interruptedCopy] : [],
					...new Set(volumes.flatMap((volume) => volume.limitations))
				]
			};
		};
		judgeUbiPebCandidate = async (ctx, { geometry, pebs, tableCopies, verifiedCopies, pebError, smallerGridError, passedOverHeaderOffset = null }) => {
			if (smallerGridError !== null) return {
				state: "reject",
				error: smallerGridError
			};
			const table = parseUbiVolumeTable(tableCopies, geometry);
			if (!table.ok) return {
				state: "retry",
				error: pebError ?? table.error
			};
			const errorOffset = pebError?.failure.offset;
			const undersized = pebs.findIndex((peb, index) => {
				if (peb.state !== "corrupt" || peb.vidMinPebSize === undefined || peb.vidMinPebSize <= geometry.pebSize) return false;
				if (pebError === null) return true;
				if (errorOffset === undefined) return false;
				const distance = errorOffset - index * geometry.pebSize;
				return distance >= geometry.pebSize && distance < peb.vidMinPebSize;
			});
			if (pebError !== null) {
				if (undersized !== -1) return {
					state: "retry",
					error: pebError
				};
				for (const [index, peb] of pebs.entries()) {
					if (peb.state !== "corrupt" || peb.spanningStaticVid === undefined) continue;
					const vid = peb.spanningStaticVid;
					const offset = index * geometry.pebSize + geometry.dataOffset;
					if (geometry.dataOffset + vid.dataSize + vid.dataPad > 16777216 || offset + vid.dataSize > ctx.fileSize) continue;
					const matches = await verifyUbiPayload(ctx, offset, vid);
					if (!matches.ok) return {
						state: "limit",
						error: matches.error
					};
					if (matches.value) return {
						state: "retry",
						error: pebError
					};
				}
				return {
					state: "reject",
					error: pebError
				};
			}
			if (passedOverHeaderOffset !== null) return {
				state: "retry",
				error: ubiSpacingConflict(geometry.pebSize, passedOverHeaderOffset)
			};
			const verifiedPebs = await verifyErasedPebBodies(ctx, geometry, pebs);
			const image = assembleUbiImage(geometry, verifiedPebs, table.value, verifiedCopies);
			if (undersized !== -1) {
				const peb = pebs[undersized];
				const needed = peb?.state === "corrupt" ? peb.vidMinPebSize ?? 0 : 0;
				return {
					state: "retry",
					error: malformed(`UBI eraseblock ${String(undersized)} has a valid VID header that needs a ${String(needed)}-byte eraseblock, larger than ${String(geometry.pebSize)} bytes`, undersized * geometry.pebSize),
					fallback: image
				};
			}
			return {
				state: "accept",
				image
			};
		};
		verifyUbiPayload = async (ctx, offset, vid) => {
			const key = `${String(offset)}/${String(vid.dataSize)}`;
			const cached = ctx.payloadCrcs.get(key);
			if (cached !== undefined) return ok(cached === vid.dataCrc);
			if (vid.volType === VOLUME_TYPE_STATIC) {
				const maximum = 2 * ctx.fileSize;
				if (vid.dataSize > maximum - ctx.staticPayloadCrcBytes) return err(decodeLimit(UBI_FORMAT, `UBI static payload CRC verification exceeds the ${String(maximum)}-byte per-image budget`, {
					name: UBI_STATIC_PAYLOAD_CRC_LIMIT,
					maximum
				}, { offset }));
				ctx.staticPayloadCrcBytes += vid.dataSize;
			}
			await ctx.checkpoint?.(true);
			const data = await ctx.read(offset, vid.dataSize);
			const crc = data.length === vid.dataSize ? crc32Complement(data) : null;
			ctx.payloadCrcs.set(key, crc);
			return ok(crc === vid.dataCrc);
		};
		scanNextEcHeaderChunk = async (ctx, limit, yieldControl) => {
			const start = ctx.ecHeaderScanEnd;
			const boundedLimit = Math.min(ctx.fileSize, limit);
			const previousCount = ctx.validEcHeaderOffsets.length;
			if (start >= boundedLimit || ctx.validEcHeaderOffsets.length >= 65536) return previousCount;
			await ctx.checkpoint?.(yieldControl);
			const readEnd = Math.min(ctx.fileSize, Math.min(start + SCAN_CHUNK_BYTES, Math.max(boundedLimit, start + UBI_HEADER_BYTES)));
			const length = readEnd - start;
			if (length < UBI_HEADER_BYTES) {
				ctx.ecHeaderScanEnd = ctx.fileSize;
				return previousCount;
			}
			const chunk = await ctx.read(start, length);
			for (const { offset, header } of ubiEcHeaderOffsets(chunk, start, start, () => true)) {
				if (ctx.validEcHeaderOffsets.length >= 65536) {
					ctx.ecHeaderCacheCapped = true;
					ctx.ecHeaderScanEnd = offset;
					return previousCount;
				}
				ctx.validEcHeaderOffsets.push(offset);
				ctx.validEcHeaderOffsetSet.add(offset);
				if (offset + UBI_HEADER_BYTES <= ctx.candidateScanEnd) ctx.pendingCandidateHeaders.set(offset, header);
			}
			const lastChecked = start + Math.floor((length - UBI_HEADER_BYTES) / UBI_PEB_ALIGNMENT) * UBI_PEB_ALIGNMENT;
			ctx.ecHeaderScanEnd = Math.min(ctx.fileSize, lastChecked + UBI_PEB_ALIGNMENT);
			return previousCount;
		};
		streamEcHeader = async (ctx, start, end, admit, initialChunks) => {
			const boundedEnd = Math.min(ctx.fileSize, end);
			let chunks = initialChunks;
			let scan = Math.ceil(start / UBI_PEB_ALIGNMENT) * UBI_PEB_ALIGNMENT;
			while (scan < boundedEnd) {
				const readEnd = Math.min(ctx.fileSize, Math.min(scan + SCAN_CHUNK_BYTES, Math.max(boundedEnd, scan + UBI_HEADER_BYTES)));
				const length = readEnd - scan;
				if (length < UBI_HEADER_BYTES) return null;
				await ctx.checkpoint?.(chunks % 16 === 0);
				chunks += 1;
				const chunk = await ctx.read(scan, length);
				for (const { offset } of ubiEcHeaderOffsets(chunk, scan, scan, admit)) {
					if (offset >= boundedEnd) return null;
					return offset;
				}
				const lastChecked = scan + Math.floor((length - UBI_HEADER_BYTES) / UBI_PEB_ALIGNMENT) * UBI_PEB_ALIGNMENT;
				scan = lastChecked + UBI_PEB_ALIGNMENT;
			}
			return null;
		};
		findCachedEcHeader = async (ctx, start, end, admit) => {
			const boundedEnd = Math.min(ctx.fileSize, end);
			if (start >= boundedEnd) return null;
			for (const offset of ctx.validEcHeaderOffsets) {
				if (offset >= boundedEnd) return null;
				if (offset >= start && admit(offset)) return offset;
			}
			let chunks = 0;
			while (ctx.ecHeaderScanEnd < boundedEnd && ctx.validEcHeaderOffsets.length < 65536) {
				const fromIndex = await scanNextEcHeaderChunk(ctx, boundedEnd, chunks % 16 === 0);
				chunks += 1;
				for (let index = fromIndex; index < ctx.validEcHeaderOffsets.length; index += 1) {
					const offset = ctx.validEcHeaderOffsets[index];
					if (offset >= boundedEnd) return null;
					if (offset >= start && admit(offset)) return offset;
				}
			}
			if (ctx.ecHeaderScanEnd < boundedEnd) {
				ctx.ecHeaderCacheCapped = true;
				return streamEcHeader(ctx, Math.max(start, ctx.ecHeaderScanEnd), boundedEnd, admit, chunks);
			}
			return null;
		};
		findSpacingConflict = (ctx, pebSize, candidates) => {
			const { start, end } = ubiSpacingCheckRange(pebSize, ctx.fileSize);
			return findCachedEcHeader(ctx, start, end, (offset) => candidates.has(offset % pebSize));
		};
		findPassedOverBoundary = async (ctx, geometry, pebs, passedOver) => {
			let probes = 0;
			for (const candidateOffset of passedOver) {
				for (const probe of ubiPassedOverBoundaryProbes(candidateOffset, geometry, pebs, ctx.fileSize)) {
					if (probe.knownHeader) return probe.offset;
					if (probe.offset < ctx.ecHeaderScanEnd) {
						if (ctx.validEcHeaderOffsetSet.has(probe.offset)) return probe.offset;
						continue;
					}
					await ctx.checkpoint?.(probes % 256 === 0);
					probes += 1;
					const bytes = await ctx.read(probe.offset, UBI_HEADER_BYTES);
					if (ubiHasValidEcHeader(bytes)) return probe.offset;
				}
			}
			return null;
		};
		findSmallerGridError = async (ctx, measured, pebs, tableCopies) => {
			const plausibleSizes = [];
			for (const smaller of ubiSmallerPebSizes(measured)) {
				const holds = await ubiSmallerPebSizePlausible(ctx, measured, pebs, smaller, tableCopies);
				if (!holds.ok) return holds;
				if (holds.value) plausibleSizes.push(smaller);
			}
			if (plausibleSizes.length === 0) return ok(null);
			const plausibleOffsets = new Set();
			for (const size of plausibleSizes) for (let offset = size; offset < measured.pebSize; offset += size) plausibleOffsets.add(offset);
			const header = await findCachedEcHeader(ctx, ubiPebSearchStart(ctx.first), ctx.fileSize, (offset) => plausibleOffsets.has(offset % measured.pebSize));
			if (header !== null) return ok(ubiSpacingConflict(measured.pebSize, header));
			for (const smaller of plausibleSizes) {
				let fits = true;
				let probes = 0;
				for (let offset = smaller; fits && offset < ctx.fileSize; offset += smaller, probes += 1) {
					if (offset % measured.pebSize === 0) continue;
					await ctx.checkpoint?.(probes % 256 === 0);
					const cached = ctx.smallerGridPositions.get(offset);
					if (cached !== undefined) {
						fits = cached;
					} else {
						fits = ubiSmallerGridPositionPlausible(await ctx.read(offset, measured.headerReadBytes), measured);
						if (ctx.smallerGridPositions.size < 65536) ctx.smallerGridPositions.set(offset, fits);
					}
				}
				if (fits) return ok(ubiAmbiguousPebSize(measured, smaller));
			}
			return ok(null);
		};
		firstNonErasedByte = (bytes) => {
			for (let i = 0; i < bytes.length; i += 1) if (bytes[i] !== 255) return i;
			return -1;
		};
		appendErasedRange = (ranges, start, end) => {
			if (start >= end) return;
			const last = ranges.at(-1);
			if (last !== undefined && last.end >= start) {
				if (end > last.end) ranges[ranges.length - 1] = {
					start: last.start,
					end
				};
				return;
			}
			ranges.push({
				start,
				end
			});
		};
		mergeSorted = (left, right, key, append) => {
			if (left.length === 0) return [...right];
			if (right.length === 0) return [...left];
			const merged = [];
			let leftIndex = 0;
			let rightIndex = 0;
			while (leftIndex < left.length || rightIndex < right.length) {
				const takeLeft = rightIndex === right.length || leftIndex < left.length && key(left[leftIndex]) <= key(right[rightIndex]);
				append(merged, takeLeft ? left[leftIndex++] : right[rightIndex++]);
			}
			return merged;
		};
		mergeErasedRanges = (left, right) => mergeSorted(left, right, ({ start }) => start, (merged, { start, end }) => appendErasedRange(merged, start, end));
		mergeSortedNumbers = (left, right) => mergeSorted(left, right, (offset) => offset, (merged, offset) => {
			if (merged.at(-1) !== offset) merged.push(offset);
		});
		verifyErasedPebBodies = async (ctx, geometry, pebs) => {
			let verified = null;
			let erasedCursor = 0;
			let nonErasedCursor = 0;
			let chunks = 0;
			let rangeWalkSteps = 0;
			const newErasedRanges = [];
			const newNonErasedOffsets = [];
			for (let index = 0; index < pebs.length; index += 1) {
				const peb = pebs[index];
				if (peb.state !== "erased") continue;
				const pebStart = index * geometry.pebSize;
				const bodyStart = pebStart + geometry.headerReadBytes;
				const pebEnd = pebStart + geometry.pebSize;
				appendErasedRange(newErasedRanges, pebStart, bodyStart);
				rangeWalkSteps += 1;
				while (nonErasedCursor < ctx.nonErasedOffsets.length && ctx.nonErasedOffsets[nonErasedCursor] < bodyStart) {
					nonErasedCursor += 1;
					rangeWalkSteps += 1;
				}
				let erased = true;
				if (nonErasedCursor < ctx.nonErasedOffsets.length && ctx.nonErasedOffsets[nonErasedCursor] < pebEnd) {
					erased = false;
				} else if (bodyStart < pebEnd) {
					while (erasedCursor < ctx.erasedRanges.length && ctx.erasedRanges[erasedCursor].end <= bodyStart) {
						erasedCursor += 1;
						rangeWalkSteps += 1;
					}
					const gaps = [];
					let cursor = bodyStart;
					while (erasedCursor < ctx.erasedRanges.length) {
						const range = ctx.erasedRanges[erasedCursor];
						if (range.start >= pebEnd) break;
						rangeWalkSteps += 1;
						if (range.start > cursor) gaps.push({
							start: cursor,
							end: range.start
						});
						cursor = Math.max(cursor, range.end);
						if (cursor >= pebEnd) break;
						erasedCursor += 1;
					}
					if (cursor < pebEnd) gaps.push({
						start: cursor,
						end: pebEnd
					});
					for (const gap of gaps) {
						for (let offset = gap.start; offset < gap.end; offset += SCAN_CHUNK_BYTES, chunks += 1) {
							await ctx.checkpoint?.(chunks % 16 === 0);
							const length = Math.min(SCAN_CHUNK_BYTES, gap.end - offset);
							const chunk = await ctx.read(offset, length);
							if (chunk.length < length) {
								erased = false;
								break;
							}
							const nonErased = firstNonErasedByte(chunk);
							if (nonErased !== -1) {
								appendErasedRange(newErasedRanges, offset, offset + nonErased);
								newNonErasedOffsets.push(offset + nonErased);
								rangeWalkSteps += 1;
								erased = false;
								break;
							}
							appendErasedRange(newErasedRanges, offset, offset + length);
							rangeWalkSteps += 1;
						}
						if (!erased) break;
					}
				}
				if (!erased) {
					verified ??= [...pebs];
					verified[index] = {
						state: "corrupt",
						reason: "erased headers before written eraseblock bytes",
						ec: null
					};
				}
			}
			if (newErasedRanges.length > 0) {
				rangeWalkSteps += ctx.erasedRanges.length + newErasedRanges.length;
				ctx.erasedRanges = mergeErasedRanges(ctx.erasedRanges, newErasedRanges);
			}
			if (newNonErasedOffsets.length > 0) {
				rangeWalkSteps += ctx.nonErasedOffsets.length + newNonErasedOffsets.length;
				ctx.nonErasedOffsets = mergeSortedNumbers(ctx.nonErasedOffsets, newNonErasedOffsets);
			}
			ctx.onErasedBodyVerification?.({
				erasedRangeCount: ctx.erasedRanges.length,
				nonErasedOffsetCount: ctx.nonErasedOffsets.length,
				rangeWalkSteps
			});
			return verified ?? pebs;
		};
		readVerifiedUbiTableCopies = async (ctx, geometry, pebs) => {
			const verifiedCopies = new Set();
			for (const index of ubiCopiesToVerify(pebs)) {
				const peb = pebs[index];
				if (peb?.state !== "mapped") continue;
				const matches = await verifyUbiPayload(ctx, index * geometry.pebSize + geometry.dataOffset, peb.vid);
				if (!matches.ok) return matches;
				if (matches.value) verifiedCopies.add(index);
			}
			const tableBytes = ubiVolumeTableBytes(geometry);
			const copies = [];
			for (const peb of ubiLayoutVolumePebs(pebs, verifiedCopies, geometry)) copies.push(peb === null ? null : await ctx.read(peb * geometry.pebSize + geometry.dataOffset, tableBytes));
			return ok({
				verifiedCopies,
				tableCopies: [copies[0] ?? null, copies[1] ?? null]
			});
		};
		evaluateUbiPebCandidate = async (ctx, candidate, passedOver) => {
			const measured = ubiGeometry(ctx.first, candidate, ctx.fileSize, null);
			if (!measured.ok) return {
				state: "retry",
				error: measured.error
			};
			const pebs = [];
			let pebError = null;
			for (let index = 0; index < measured.value.pebCount; index += 1) {
				await ctx.checkpoint?.(index % 256 === 0);
				const peb = classifyUbiPeb(await ctx.read(index * measured.value.pebSize, measured.value.headerReadBytes), index, measured.value);
				if (peb.ok) {
					pebs.push(peb.value);
				} else {
					pebError ??= peb.error;
					pebs.push({
						state: "corrupt",
						reason: peb.error.message,
						ec: null
					});
				}
			}
			let geometry = measured.value;
			if (pebError === null) {
				const checked = checkUbiPebs(measured.value, pebs);
				if (checked.ok) geometry = checked.value;
				else pebError = checked.error;
			}
			const copies = await readVerifiedUbiTableCopies(ctx, geometry, pebs);
			if (!copies.ok) return {
				state: "limit",
				error: copies.error
			};
			const { verifiedCopies, tableCopies } = copies.value;
			const smallerGrid = await findSmallerGridError(ctx, measured.value, pebs, tableCopies);
			if (!smallerGrid.ok) return {
				state: "limit",
				error: smallerGrid.error
			};
			const smallerGridError = smallerGrid.value;
			const passedOverHeaderOffset = smallerGridError === null && pebError === null && (tableCopies[0] !== null || tableCopies[1] !== null) && passedOver.length > 0 ? await findPassedOverBoundary(ctx, geometry, pebs, passedOver) : null;
			return judgeUbiPebCandidate(ctx, {
				geometry,
				pebs,
				tableCopies,
				verifiedCopies,
				pebError,
				smallerGridError,
				passedOverHeaderOffset
			});
		};
		resolvePendingFailure = async (ctx, failure) => {
			if (failure.kind === "error") return failure.error;
			const conflict = await findSpacingConflict(ctx, failure.candidate, ubiCandidateGridOffsets(failure.candidate, ctx.first.dataOffset));
			const measured = ubiGeometry(ctx.first, failure.candidate, ctx.fileSize, conflict);
			if (!measured.ok) return measured.error;
			return malformed("UBI image eraseblock size could not be determined");
		};
		resolveUnacceptedUbiImage = async (ctx, firstFailure, anyNext) => {
			if (firstFailure !== null) return err(await resolvePendingFailure(ctx, firstFailure));
			const conflict = anyNext === null ? null : await findSpacingConflict(ctx, anyNext, ubiCandidateGridOffsets(anyNext, ctx.first.dataOffset));
			const measured = ubiGeometry(ctx.first, anyNext, ctx.fileSize, conflict);
			if (!measured.ok) return measured;
			return err(malformed("UBI image eraseblock size could not be determined"));
		};
		parseUbiImage = async (fileSize, read, options) => {
			const first = parseUbiFirstEcHeader(await read(0, Math.min(fileSize, UBI_HEADER_BYTES)), fileSize);
			if (!first.ok) return first;
			const candidateScanEnd = Math.min(fileSize, UBI_MAX_PEB_BYTES + UBI_HEADER_BYTES);
			const ctx = {
				fileSize,
				candidateScanEnd,
				staticPayloadCrcBytes: 0,
				payloadCrcs: new Map(),
				erasedRanges: [],
				nonErasedOffsets: [],
				ecHeaderScanEnd: Math.min(fileSize, ubiPebSearchStart(first.value)),
				ecHeaderCacheCapped: false,
				validEcHeaderOffsets: [],
				validEcHeaderOffsetSet: new Set(),
				pendingCandidateHeaders: new Map(),
				smallerGridPositions: new Map(),
				first: first.value,
				read,
				checkpoint: options?.checkpoint,
				onErasedBodyVerification: options?.onErasedBodyVerification,
				onEcHeaderCacheStats: options?.onEcHeaderCacheStats,
				onSmallerGridCacheStats: options?.onSmallerGridCacheStats
			};
			let fallback = null;
			let anyNext = null;
			let firstFailure = null;
			const passedOver = [];
			let candidateIndex = 0;
			try {
				for (;;) {
					if (candidateIndex >= ctx.validEcHeaderOffsets.length) {
						if (ctx.ecHeaderScanEnd >= ctx.candidateScanEnd) break;
						await scanNextEcHeaderChunk(ctx, ctx.candidateScanEnd, false);
						continue;
					}
					const candidate = ctx.validEcHeaderOffsets[candidateIndex];
					candidateIndex += 1;
					if (candidate + UBI_HEADER_BYTES > ctx.candidateScanEnd) break;
					const header = ctx.pendingCandidateHeaders.get(candidate);
					ctx.pendingCandidateHeaders.delete(candidate);
					anyNext ??= candidate;
					if (fileSize % candidate === 0) {
						const verdict = await evaluateUbiPebCandidate(ctx, candidate, passedOver);
						if (verdict.state === "limit") return err(verdict.error);
						if (verdict.state === "accept") return ok(verdict.image);
						if (verdict.state === "reject") return fallback !== null ? ok(fallback) : err(firstFailure === null ? verdict.error : await resolvePendingFailure(ctx, firstFailure));
						fallback ??= verdict.fallback ?? null;
						firstFailure ??= {
							kind: "error",
							error: verdict.error
						};
						passedOver.push(candidate);
						continue;
					}
					const candidateVid = candidate + first.value.vidHeaderOffset;
					if (header !== undefined && candidateVid + UBI_HEADER_BYTES <= fileSize && ubiHasMappedSecondPeb(await read(candidateVid, UBI_HEADER_BYTES), first.value, header, candidate)) {
						firstFailure ??= {
							kind: "non-dividing",
							candidate
						};
						passedOver.push(candidate);
					}
				}
				return fallback !== null ? ok(fallback) : await resolveUnacceptedUbiImage(ctx, firstFailure, anyNext);
			} finally {
				ctx.onSmallerGridCacheStats?.({ cachedPositionCount: ctx.smallerGridPositions.size });
				ctx.onEcHeaderCacheStats?.({
					cachedHeaderCount: ctx.validEcHeaderOffsets.length,
					ecHeaderScanEnd: ctx.ecHeaderScanEnd,
					cacheCapped: ctx.ecHeaderCacheCapped
				});
			}
		};
	})))();
}

// dist/domain/firmware/romfs.js
/**
* Parse a Linux romfs filesystem image offline using bounded reads.
* Verifies the superblock checksum, walks directories with cycle, depth,
* entry-count, filename-length and path-budget bounds, preserves symlinks
* without following them, and reports special nodes as omissions.
*/
async function parseRomfsImage(fileSize, options) {
	const result = await inventoryRomfsImage(fileSize, options);
	if (result.ok && result.value.stoppedBy !== undefined) return err(result.value.stoppedBy);
	return result;
}
/**
* Like {@link parseRomfsImage}, but a failure met during the directory walk
* returns the entries, omissions and superblock facts established before it,
* with the failure in `stoppedBy` and coverage incomplete. Superblock failures
* still fail the parse, since nothing about the image is established yet.
*/
async function inventoryRomfsImage(fileSize, options) {
	const maxDirectoryDepth = options.maxDirectoryDepth ?? 64;
	const maxVisitedEntries = options.maxVisitedEntries ?? 65536;
	const maxNameBytes = options.maxNameBytes ?? 1024;
	const maxPathBytes = options.maxPathBytes ?? 16777216;
	const maxSymlinkTargetBytes = options.maxSymlinkTargetBytes ?? 16777216;
	if (!Number.isSafeInteger(fileSize) || fileSize < 0) return err(malformedInput(ROMFS_FORMAT, "romfs file size is invalid"));
	if (fileSize < ROMFS_MAGIC_BYTES.length) return err(unrecognizedInput(ROMFS_FORMAT, "Input is shorter than the 8-byte romfs magic", {
		offset: 0,
		field: "magic"
	}));
	const prefixLen = Math.min(fileSize, 16);
	const prefix = await options.read(0, prefixLen);
	for (let i = 0; i < ROMFS_MAGIC_BYTES.length; i++) {
		if (prefix[i] !== ROMFS_MAGIC_BYTES[i]) return err(unrecognizedInput(ROMFS_FORMAT, "Input does not start with the -rom1fs- magic", {
			offset: 0,
			field: "magic"
		}));
	}
	if (fileSize < 16) return err(truncatedInput(ROMFS_FORMAT, `romfs superblock requires ${String(16)} bytes but only ${String(fileSize)} are available`, {
		offset: 0,
		field: "superblock",
		extent: {
			availableBytes: fileSize,
			requiredBytes: 16
		}
	}));
	const superblockReader = new BinaryReader$1(prefix, false, ROMFS_FORMAT);
	const fullSize = superblockReader.u32(8);
	const declaredChecksum = superblockReader.u32(12);
	if (fullSize < 16) return err(malformedInput(ROMFS_FORMAT, `romfs superblock declares full_size ${String(fullSize)} smaller than the ${String(16)}-byte superblock prefix`, {
		offset: 8,
		field: "full_size"
	}));
	const maxPaddedNameBytes = romfsPaddedStringBytes(maxNameBytes);
	const volumeReadLen = Math.min(maxPaddedNameBytes, Math.max(0, fileSize - 16));
	const volumeSlice = volumeReadLen > 0 ? await options.read(16, volumeReadLen) : Buffer.alloc(0);
	const volumeNul = volumeSlice.indexOf(0);
	if (volumeNul === -1) {
		if (16 + volumeReadLen >= fileSize) return err(truncatedInput(ROMFS_FORMAT, "romfs superblock volume name is not NUL-terminated before end of file", {
			offset: 16,
			field: "volume_name"
		}));
		return err(decodeLimit(ROMFS_FORMAT, `romfs superblock volume name exceeds the ${String(maxNameBytes)}-byte filename allowance`, {
			name: ROMFS_NAME_BYTES_LIMIT,
			maximum: maxNameBytes,
			required: maxNameBytes + 1
		}, {
			offset: 16,
			field: "volume_name"
		}));
	}
	if (volumeNul > maxNameBytes) return err(decodeLimit(ROMFS_FORMAT, `romfs superblock volume name (${String(volumeNul)} bytes) exceeds the ${String(maxNameBytes)}-byte filename allowance`, {
		name: ROMFS_NAME_BYTES_LIMIT,
		maximum: maxNameBytes,
		required: volumeNul
	}, {
		offset: 16,
		field: "volume_name"
	}));
	const paddedVolumeBytes = romfsPaddedStringBytes(volumeNul);
	const firstHeaderOffset = 16 + paddedVolumeBytes;
	if (firstHeaderOffset > fullSize) return err(malformedInput(ROMFS_FORMAT, `romfs superblock volume name ends at offset ${String(firstHeaderOffset)}, past declared full_size ${String(fullSize)}`, {
		offset: 16,
		field: "volume_name"
	}));
	if (firstHeaderOffset > fileSize) return err(truncatedInput(ROMFS_FORMAT, `romfs superblock volume name padding requires ${String(firstHeaderOffset)} bytes but only ${String(fileSize)} are available`, {
		offset: 16,
		field: "volume_name",
		extent: {
			availableBytes: fileSize,
			requiredBytes: firstHeaderOffset
		}
	}));
	const rawVolumeName = volumeSlice.subarray(0, volumeNul);
	const volumeNameIsUtf8 = isStrictUtf8(rawVolumeName);
	const volumeName = volumeNameIsUtf8 ? rawVolumeName.toString("utf8") : null;
	const volumeNameHex = volumeNameIsUtf8 ? null : rawVolumeName.toString("hex");
	const limitations = [];
	let complete = true;
	if (!volumeNameIsUtf8) {
		limitations.push("romfs volume name contains non-UTF-8 bytes; raw bytes are preserved in volume_name_hex.");
	}
	const checksumWindow = Math.min(512, fullSize);
	let superblockChecksum;
	if (fileSize < checksumWindow) {
		superblockChecksum = {
			declared: declaredChecksum,
			computed_sum: null,
			valid: false
		};
		complete = false;
		limitations.push(`romfs image is truncated before the ${String(checksumWindow)}-byte superblock checksum window ends; superblock checksum could not be verified.`);
	} else {
		const checksumBytes = await options.read(0, checksumWindow);
		const computedSum = romfsWordSum(checksumBytes);
		const alignedWindow = checksumWindow % 4 === 0;
		const valid = alignedWindow && computedSum === 0;
		superblockChecksum = {
			declared: declaredChecksum,
			computed_sum: computedSum,
			valid
		};
		if (!valid) {
			complete = false;
			limitations.push(alignedWindow ? `romfs superblock checksum mismatch: declared ${formatHex32(declaredChecksum)}, computed 32-bit word sum ${formatHex32(computedSum)} over ${String(checksumWindow)} bytes (expected 0x00000000).` : `romfs superblock checksum window (${String(checksumWindow)} bytes) is not 4-byte aligned; checksum is invalid.`);
		}
	}
	const trailingBytes = fileSize > fullSize ? fileSize - fullSize : 0;
	const paddingBytes = (ROMFS_IMAGE_ALIGNMENT - fullSize % ROMFS_IMAGE_ALIGNMENT) % ROMFS_IMAGE_ALIGNMENT;
	let verifiedPadding = false;
	if (trailingBytes > 0 && trailingBytes === paddingBytes) {
		await options.checkpoint?.(false);
		const padding = await options.read(fullSize, trailingBytes);
		await options.checkpoint?.(false);
		verifiedPadding = padding.length === trailingBytes && padding.every((byte) => byte === 0);
	}
	if (fileSize < fullSize) {
		complete = false;
		limitations.push(`romfs image is truncated: superblock declares full_size ${String(fullSize)} bytes, but only ${String(fileSize)} bytes are present.`);
	} else if (trailingBytes > 0 && !verifiedPadding) {
		complete = false;
		limitations.push(`romfs image has ${String(trailingBytes)} trailing byte${trailingBytes === 1 ? "" : "s"} after declared full_size (${String(fullSize)}); bytes past full_size are outside the filesystem.`);
	}
	const availableLimit = Math.min(fileSize, fullSize);
	const entries = [];
	const omissions = [];
	const visitedOffsets = new Set();
	const pathBudget = new Budget(maxPathBytes);
	const symlinkTargetBudget = new Budget(maxSymlinkTargetBytes);
	let visitedCount = 0;
	let directoryCount = 0;
	let fileCount = 0;
	let symlinkCount = 0;
	let hardlinkCount = 0;
	let specialNodeCount = 0;
	let invalidHeaderChecksumCount = 0;
	let truncatedHeaderEncountered = false;
	let truncatedFileEncountered = false;
	let unreadSymlinkEncountered = false;
	const maxHeaderRead = 16 + maxPaddedNameBytes;
	const readHeader = async (currentOffset, pointerField) => {
		const offsetError = validateHeaderOffset(currentOffset, firstHeaderOffset, fullSize, pointerField);
		if (offsetError !== undefined) return err(offsetError);
		visitedCount += 1;
		if (visitedCount > maxVisitedEntries) return err(decodeLimit(ROMFS_FORMAT, `romfs entry count exceeds the ${String(maxVisitedEntries)}-entry allowance`, {
			name: ROMFS_VISITED_ENTRIES_LIMIT,
			maximum: maxVisitedEntries,
			required: visitedCount
		}, {
			offset: currentOffset,
			field: pointerField
		}));
		if (options.checkpoint !== undefined) {
			await options.checkpoint(visitedCount % 256 === 0);
		}
		if (currentOffset + 16 > availableLimit) {
			truncatedHeaderEncountered = true;
			complete = false;
			return ok(null);
		}
		const readLen = Math.min(maxHeaderRead, availableLimit - currentOffset);
		const headerBuf = await options.read(currentOffset, readLen);
		const headerReader = new BinaryReader$1(headerBuf, false, ROMFS_FORMAT);
		const nextFilehdr = headerReader.u32(0);
		const nextOffset = (nextFilehdr >>> 4) * 16;
		const executable = (nextFilehdr & 8) !== 0;
		const rawType = nextFilehdr & 7;
		const specInfo = headerReader.u32(4);
		const size = headerReader.u32(8);
		const nameRegion = headerBuf.subarray(16);
		const nameNul = nameRegion.indexOf(0);
		if (nameNul === -1) {
			if (currentOffset + readLen >= availableLimit) {
				if (fileSize < fullSize) {
					truncatedHeaderEncountered = true;
					complete = false;
					return ok(null);
				}
				return err(malformedInput(ROMFS_FORMAT, `romfs file header name at offset ${formatHex32(currentOffset)} is not NUL-terminated before declared full_size`, {
					offset: currentOffset + 16,
					field: "name"
				}));
			}
			return err(decodeLimit(ROMFS_FORMAT, `romfs filename at offset ${formatHex32(currentOffset)} exceeds the ${String(maxNameBytes)}-byte filename allowance`, {
				name: ROMFS_NAME_BYTES_LIMIT,
				maximum: maxNameBytes,
				required: maxNameBytes + 1
			}, {
				offset: currentOffset + 16,
				field: "name"
			}));
		}
		if (nameNul > maxNameBytes) return err(decodeLimit(ROMFS_FORMAT, `romfs filename at offset ${formatHex32(currentOffset)} (${String(nameNul)} bytes) exceeds the ${String(maxNameBytes)}-byte filename allowance`, {
			name: ROMFS_NAME_BYTES_LIMIT,
			maximum: maxNameBytes,
			required: nameNul
		}, {
			offset: currentOffset + 16,
			field: "name"
		}));
		const paddedNameBytes = romfsPaddedStringBytes(nameNul);
		const headerTotalBytes = 16 + paddedNameBytes;
		if (currentOffset + headerTotalBytes > fullSize) return err(malformedInput(ROMFS_FORMAT, `romfs file header at offset ${formatHex32(currentOffset)} extends past declared full_size ${String(fullSize)}`, {
			offset: currentOffset + 16,
			field: "name"
		}));
		if (currentOffset + headerTotalBytes > availableLimit) {
			truncatedHeaderEncountered = true;
			complete = false;
			return ok(null);
		}
		const headerChecksumValid = romfsWordSum(headerBuf.subarray(0, headerTotalBytes)) === 0;
		if (!headerChecksumValid) {
			invalidHeaderChecksumCount += 1;
			complete = false;
		}
		const rawName = nameRegion.subarray(0, nameNul);
		const nameIsUtf8 = isStrictUtf8(rawName);
		const sourceName = nameIsUtf8 ? rawName.toString("utf8") : rawName.toString("latin1");
		const sourceNameBytesHex = nameIsUtf8 ? null : rawName.toString("hex");
		const dataOffset = currentOffset + headerTotalBytes;
		return ok({
			nextOffset,
			executable,
			rawType,
			specInfo,
			size,
			headerChecksumValid,
			nameIsUtf8,
			sourceName,
			sourceNameBytesHex,
			dataOffset,
			prefetchedSymlinkTarget: rawType === 3 && headerTotalBytes + size <= headerBuf.length ? headerBuf.subarray(headerTotalBytes, headerTotalBytes + size) : undefined
		});
	};
	const walk = async () => {
		const rootHeaders = new Map();
		let rootDirectoryOffset;
		let rootChildOffset = 0;
		let rootPointerField = "next_filehdr";
		if (firstHeaderOffset < fullSize) {
			let offset = firstHeaderOffset;
			let pointerField = "next_filehdr";
			while (true) {
				if (rootHeaders.has(offset)) return err(cycleError(offset, pointerField));
				const header = await readHeader(offset, pointerField);
				if (!header.ok) return header;
				if (header.value === null) break;
				rootHeaders.set(offset, header.value);
				if (header.value.rawType === 0) {
					offset = header.value.specInfo;
					pointerField = "spec_info";
					continue;
				}
				if (header.value.rawType === 1) {
					rootDirectoryOffset = offset;
					rootChildOffset = header.value.specInfo;
					rootPointerField = "spec_info";
				} else {
					rootChildOffset = firstHeaderOffset;
				}
				break;
			}
		}
		const stack = rootChildOffset === 0 ? [] : [{
			firstHeaderOffset: rootChildOffset,
			path: "",
			sourcePath: "",
			depth: 0
		}];
		while (stack.length > 0) {
			const directory = stack.pop();
			const usedNames = new Set();
			const childDirectories = [];
			let currentOffset = directory.firstHeaderOffset;
			let pointerField = directory.depth === 0 ? rootPointerField : "spec_info";
			while (currentOffset !== 0) {
				if (visitedOffsets.has(currentOffset)) return err(cycleError(currentOffset, pointerField));
				visitedOffsets.add(currentOffset);
				const cachedHeader = rootHeaders.get(currentOffset);
				const header = cachedHeader === undefined ? await readHeader(currentOffset, pointerField) : ok(cachedHeader);
				if (!header.ok) return header;
				if (header.value === null) break;
				const { nextOffset, executable, rawType, specInfo, size, headerChecksumValid, nameIsUtf8, sourceName, sourceNameBytesHex, dataOffset, prefetchedSymlinkTarget } = header.value;
				pointerField = "next_filehdr";
				const sourceNameFacts = sourceNameBytesHex === null ? {} : { source_name_bytes_hex: sourceNameBytesHex };
				if (currentOffset === rootDirectoryOffset || nameIsUtf8 && (sourceName === "." || sourceName === "..")) {
					currentOffset = nextOffset;
					continue;
				}
				const entryIndex = entries.length + omissions.length;
				const { segment, renamed } = romfsPathSegment(sourceName, entryIndex, usedNames, rawType === 1 && directory.path === "");
				const logicalPath = directory.path === "" ? segment : `${directory.path}/${segment}`;
				const sourcePath = directory.sourcePath === "" ? sourceName : `${directory.sourcePath}/${sourceName}`;
				const pathCharge = Buffer.byteLength(logicalPath, "utf8") + Buffer.byteLength(sourcePath, "utf8");
				if (!pathBudget.tryCharge(pathCharge)) return err(decodeLimit(ROMFS_FORMAT, `romfs expanded paths exceed the ${String(maxPathBytes)}-byte path budget`, {
					name: ROMFS_PATH_BYTES_LIMIT,
					maximum: maxPathBytes,
					required: pathBudget.used + pathCharge
				}, {
					offset: currentOffset + 16,
					field: "name"
				}));
				const specialKind = SPECIAL_OMISSION_KINDS[rawType];
				if (specialKind !== undefined) {
					specialNodeCount += 1;
					omissions.push({
						path: logicalPath,
						kind: specialKind
					});
					currentOffset = nextOffset;
					continue;
				}
				const entryLimitations = [];
				if (!headerChecksumValid) {
					entryLimitations.push(`romfs header checksum at offset ${formatHex32(currentOffset)} is invalid.`);
				}
				if (!nameIsUtf8) {
					entryLimitations.push("romfs filename contains non-UTF-8 bytes; source_name shows the raw bytes as Latin-1 and source_name_bytes_hex keeps the stored bytes.");
				}
				if (renamed) {
					entryLimitations.push(`romfs filename is not a safe path segment and is listed as ${segment}; source_path keeps the stored name.`);
				}
				if (rawType === 1) {
					directoryCount += 1;
					entries.push({
						path: logicalPath,
						sourcePath,
						kind: "directory",
						entryType: "directory",
						headerOffset: currentOffset,
						dataOffset: null,
						size: null,
						specInfo,
						executable,
						headerChecksumValid,
						sourceName,
						truncated: false,
						limitations: entryLimitations,
						metadata: {
							kind: "romfs-entry",
							header_offset: currentOffset,
							entry_type: "directory",
							spec_info: specInfo,
							executable,
							header_checksum_valid: headerChecksumValid,
							source_name: sourceName,
							...sourceNameFacts
						}
					});
					if (specInfo !== 0) {
						if (directory.depth + 1 > maxDirectoryDepth) return err(decodeLimit(ROMFS_FORMAT, `romfs directory nesting depth (${String(directory.depth + 1)}) exceeds the ${String(maxDirectoryDepth)}-level allowance`, {
							name: ROMFS_DIRECTORY_DEPTH_LIMIT,
							maximum: maxDirectoryDepth,
							required: directory.depth + 1
						}, {
							offset: currentOffset + 4,
							field: "spec_info"
						}));
						const childOffsetErr = validateHeaderOffset(specInfo, firstHeaderOffset, fullSize, "spec_info");
						if (childOffsetErr !== undefined) return err(childOffsetErr);
						if (visitedOffsets.has(specInfo)) return err(cycleError(specInfo, "spec_info"));
						childDirectories.push({
							firstHeaderOffset: specInfo,
							path: logicalPath,
							sourcePath,
							depth: directory.depth + 1
						});
					}
				} else if (rawType === 2) {
					fileCount += 1;
					const dataEnd = dataOffset + size;
					const exceedsFullSize = dataEnd > fullSize;
					const exceedsFileSize = dataEnd > fileSize;
					const truncated = exceedsFullSize || exceedsFileSize;
					let truncation;
					if (truncated) {
						truncatedFileEncountered = true;
						complete = false;
						const range = `[${formatHex32(dataOffset)}, ${formatHex32(dataEnd)})`;
						truncation = exceedsFullSize ? {
							boundary: "full_size",
							message: `romfs file data range ${range} extends past declared full_size (${String(fullSize)}) and cannot be read.`
						} : {
							boundary: "file_size",
							message: `romfs file data range ${range} is truncated past file size (${String(fileSize)}) and cannot be read.`
						};
						entryLimitations.push(truncation.message);
					}
					entries.push({
						path: logicalPath,
						sourcePath,
						kind: "file",
						entryType: "file",
						headerOffset: currentOffset,
						dataOffset,
						size,
						specInfo,
						executable,
						headerChecksumValid,
						sourceName,
						truncated,
						...truncation === undefined ? {} : { truncation },
						limitations: entryLimitations,
						metadata: {
							kind: "romfs-entry",
							header_offset: currentOffset,
							entry_type: "file",
							spec_info: specInfo,
							executable,
							header_checksum_valid: headerChecksumValid,
							source_name: sourceName,
							...sourceNameFacts
						}
					});
				} else if (rawType === 3) {
					symlinkCount += 1;
					let linkTarget;
					let truncated = false;
					if (size > 4096) {
						unreadSymlinkEncountered = true;
						complete = false;
						entryLimitations.push(`romfs symlink target declares ${String(size)} bytes, exceeding the ${String(ROMFS_MAX_SYMLINK_TARGET_BYTES)}-byte inline target bound; target was not read.`);
					} else if (dataOffset + size > availableLimit) {
						truncated = true;
						unreadSymlinkEncountered = true;
						complete = false;
						entryLimitations.push(`romfs symlink target range extends past available image bytes (${String(availableLimit)}); target was not read.`);
					} else if (!symlinkTargetBudget.tryCharge(size)) {
						return err(decodeLimit(ROMFS_FORMAT, `romfs symlink targets exceed the ${String(maxSymlinkTargetBytes)}-byte symlink target budget`, {
							name: ROMFS_SYMLINK_TARGET_BYTES_LIMIT,
							maximum: maxSymlinkTargetBytes,
							required: symlinkTargetBudget.used + size
						}, {
							offset: dataOffset,
							field: "symlink_target"
						}));
					} else {
						const targetBytes = prefetchedSymlinkTarget ?? await options.read(dataOffset, size);
						linkTarget = observedSymlinkTarget(targetBytes);
					}
					entries.push({
						path: logicalPath,
						sourcePath,
						kind: "symlink",
						entryType: "symlink",
						headerOffset: currentOffset,
						dataOffset,
						size,
						specInfo,
						executable: false,
						headerChecksumValid,
						sourceName,
						...linkTarget === undefined ? {} : { linkTarget },
						truncated,
						limitations: entryLimitations,
						metadata: {
							kind: "romfs-entry",
							header_offset: currentOffset,
							entry_type: "symlink",
							spec_info: specInfo,
							executable,
							header_checksum_valid: headerChecksumValid,
							source_name: sourceName,
							...sourceNameFacts
						}
					});
				} else {
					hardlinkCount += 1;
					entryLimitations.push(`romfs hardlink references header offset ${formatHex32(specInfo)}; hardlinks are listed without dereferencing.`);
					entries.push({
						path: logicalPath,
						sourcePath,
						kind: "metadata",
						entryType: "hardlink",
						headerOffset: currentOffset,
						dataOffset: null,
						size: null,
						specInfo,
						executable,
						headerChecksumValid,
						sourceName,
						truncated: false,
						limitations: entryLimitations,
						metadata: {
							kind: "romfs-entry",
							header_offset: currentOffset,
							entry_type: "hardlink",
							spec_info: specInfo,
							executable,
							header_checksum_valid: headerChecksumValid,
							source_name: sourceName,
							...sourceNameFacts
						}
					});
				}
				currentOffset = nextOffset;
			}
			for (let i = childDirectories.length - 1; i >= 0; i--) {
				stack.push(childDirectories[i]);
			}
		}
		return ok(undefined);
	};
	const walked = await walk();
	let stoppedBy = walked.ok ? undefined : walked.error;
	if (stoppedBy !== undefined) complete = false;
	const pathsByHeaderOffset = new Map(entries.map((entry) => [entry.headerOffset, entry.path]));
	let invalidHardlinkTargetCount = 0;
	let hardlinkTargetsExhausted = false;
	let targetResolutionLimit;
	const budgetSpentLimitation = `romfs hardlink target was not resolved because expanded paths reached the ${String(maxPathBytes)}-byte path budget; hardlink_target is unknown.`;
	const resolvedEntries = entries.map((entry) => {
		if (entry.entryType !== "hardlink") return entry;
		const invalidTarget = validateHeaderOffset(entry.specInfo, firstHeaderOffset, fullSize, "spec_info");
		const listedTarget = invalidTarget === undefined ? pathsByHeaderOffset.get(entry.specInfo) ?? null : null;
		let hardlinkTarget = null;
		let limitation;
		if (invalidTarget !== undefined) {
			invalidHardlinkTargetCount += 1;
			complete = false;
			limitation = `${invalidTarget.message}; hardlink_target is unknown.`;
		} else if (listedTarget === null) {
			limitation = `romfs hardlink target header ${formatHex32(entry.specInfo)} is not a listed entry; hardlink_target is unknown.`;
		} else if (hardlinkTargetsExhausted) {
			limitation = budgetSpentLimitation;
		} else {
			const targetCharge = Buffer.byteLength(listedTarget, "utf8");
			if (pathBudget.tryCharge(targetCharge)) {
				hardlinkTarget = listedTarget;
			} else {
				hardlinkTargetsExhausted = true;
				complete = false;
				const spentLimit = decodeLimit(ROMFS_FORMAT, `romfs expanded paths exceed the ${String(maxPathBytes)}-byte path budget`, {
					name: ROMFS_PATH_BYTES_LIMIT,
					maximum: maxPathBytes,
					required: pathBudget.used + targetCharge
				}, {
					offset: entry.headerOffset + 4,
					field: "spec_info"
				});
				if (stoppedBy === undefined) stoppedBy = spentLimit;
				else targetResolutionLimit = spentLimit;
				limitation = budgetSpentLimitation;
			}
		}
		return {
			...entry,
			limitations: limitation === undefined ? entry.limitations : [...entry.limitations, limitation],
			metadata: {
				...entry.metadata,
				hardlink_target: hardlinkTarget
			}
		};
	});
	if (invalidHardlinkTargetCount > 0) {
		limitations.push(`romfs contains ${String(invalidHardlinkTargetCount)} invalid hardlink target header pointer${invalidHardlinkTargetCount === 1 ? "" : "s"}.`);
	}
	if (invalidHeaderChecksumCount > 0) {
		limitations.push(`romfs contains ${String(invalidHeaderChecksumCount)} file header${invalidHeaderChecksumCount === 1 ? "" : "s"} with an invalid 32-bit word-sum checksum.`);
	}
	if (truncatedHeaderEncountered) {
		limitations.push("romfs directory walk stopped early because a file header extends past the end of the image.");
	}
	if (truncatedFileEncountered) {
		limitations.push("One or more romfs regular files extend past the declared or available image size and cannot be extracted.");
	}
	if (unreadSymlinkEncountered) {
		limitations.push("One or more romfs symlink targets could not be read within bounds.");
	}
	if (stoppedBy !== undefined) {
		limitations.push(`romfs directory walk stopped early: ${stoppedBy.message}`);
	}
	if (targetResolutionLimit !== undefined) {
		limitations.push(`romfs hardlink target resolution stopped early: ${targetResolutionLimit.message}`);
	}
	return ok({
		metadata: {
			kind: "romfs",
			volume_name: volumeName,
			volume_name_hex: volumeNameHex,
			full_size: fullSize,
			file_size: fileSize,
			trailing_bytes: trailingBytes,
			superblock_checksum: superblockChecksum,
			first_header_offset: firstHeaderOffset,
			directory_count: directoryCount,
			file_count: fileCount,
			symlink_count: symlinkCount,
			hardlink_count: hardlinkCount,
			special_node_count: specialNodeCount,
			invalid_header_checksum_count: invalidHeaderChecksumCount
		},
		entries: resolvedEntries,
		omissions,
		complete,
		limitations,
		...stoppedBy === undefined ? {} : { stoppedBy },
		...targetResolutionLimit === undefined ? {} : { targetResolutionLimit }
	});
}
var ROMFS_FORMAT, ROMFS_MAGIC, ROMFS_SUPERBLOCK_MIN_BYTES, ROMFS_HEADER_BYTES, ROMFS_ALIGNMENT, ROMFS_IMAGE_ALIGNMENT, ROMFS_SUPERBLOCK_CHECKSUM_BYTES, ROMFS_MAX_DIRECTORY_DEPTH, ROMFS_MAX_VISITED_ENTRIES, ROMFS_MAX_NAME_BYTES, ROMFS_MAX_PATH_BYTES, ROMFS_MAX_SYMLINK_TARGET_BYTES, ROMFS_MAX_SYMLINK_TARGET_TOTAL_BYTES, ROMFS_DIRECTORY_DEPTH_LIMIT, ROMFS_VISITED_ENTRIES_LIMIT, ROMFS_NAME_BYTES_LIMIT, ROMFS_PATH_BYTES_LIMIT, ROMFS_SYMLINK_TARGET_BYTES_LIMIT, ROMFS_MAGIC_BYTES, SPECIAL_OMISSION_KINDS, hasRomfsMagic, romfsPaddedStringBytes, romfsWordSum, formatHex32, hasControlCharacter, isUnsafeSegment, romfsPathSegment, alignError, rangeError, cycleError, validateHeaderOffset;
function init_romfs() {
	return (init_romfs = __esmMin((() => {
		init_artifactIdentity();
		init_binaryContainer();
		init_budget();
		init_parseFailure();
		init_result();
		init_strictUtf8();
		init_symlinkTarget();
		ROMFS_FORMAT = "romfs";
		ROMFS_MAGIC = "-rom1fs-";
		ROMFS_SUPERBLOCK_MIN_BYTES = 16;
		ROMFS_HEADER_BYTES = 16;
		ROMFS_ALIGNMENT = 16;
		ROMFS_IMAGE_ALIGNMENT = 1024;
		ROMFS_SUPERBLOCK_CHECKSUM_BYTES = 512;
		ROMFS_MAX_DIRECTORY_DEPTH = 64;
		ROMFS_MAX_VISITED_ENTRIES = 65536;
		ROMFS_MAX_NAME_BYTES = 1024;
		ROMFS_MAX_PATH_BYTES = 16 * 1024 * 1024;
		ROMFS_MAX_SYMLINK_TARGET_BYTES = 4096;
		ROMFS_MAX_SYMLINK_TARGET_TOTAL_BYTES = 16 * 1024 * 1024;
		ROMFS_DIRECTORY_DEPTH_LIMIT = "romfs_directory_depth";
		ROMFS_VISITED_ENTRIES_LIMIT = "romfs_visited_entries";
		ROMFS_NAME_BYTES_LIMIT = "romfs_name_bytes";
		ROMFS_PATH_BYTES_LIMIT = "romfs_path_bytes";
		ROMFS_SYMLINK_TARGET_BYTES_LIMIT = "romfs_symlink_target_bytes";
		ROMFS_MAGIC_BYTES = [
			45,
			114,
			111,
			109,
			49,
			102,
			115,
			45
		];
		SPECIAL_OMISSION_KINDS = {
			4: "block-device",
			5: "character-device",
			6: "socket",
			7: "fifo"
		};
		hasRomfsMagic = (prefix) => {
			if (prefix.length < 16) return false;
			for (let i = 0; i < ROMFS_MAGIC_BYTES.length; i++) {
				if (prefix[i] !== ROMFS_MAGIC_BYTES[i]) return false;
			}
			return true;
		};
		romfsPaddedStringBytes = (nameBytes) => (Math.floor(nameBytes / 16) + 1) * 16;
		romfsWordSum = (bytes) => {
			const wordEnd = bytes.length - bytes.length % 4;
			const reader = new BinaryReader$1(Buffer.from(bytes.buffer, bytes.byteOffset, wordEnd), false, ROMFS_FORMAT);
			let sum = 0;
			for (let offset = 0; offset < wordEnd; offset += 4) {
				sum = sum + reader.u32(offset) >>> 0;
			}
			return sum;
		};
		formatHex32 = (value) => `0x${(value >>> 0).toString(16).padStart(8, "0")}`;
		hasControlCharacter = (name) => {
			for (let index = 0; index < name.length; index++) {
				const code = name.charCodeAt(index);
				if (code < 32 || code === 127) return true;
			}
			return false;
		};
		isUnsafeSegment = (name) => name.length === 0 || name === "." || name === ".." || name.includes("/") || name.includes("\\") || hasControlCharacter(name);
		romfsPathSegment = (name, index, used, rootDirectory) => {
			const renamed = isUnsafeSegment(name) || rootDirectory && win32.isAbsolute(`${name}/`);
			const base = renamed ? `entry-${String(index)}` : logicalPathNfc(name);
			let unique = used.has(base) ? `${base}-${String(index)}` : base;
			let extra = 2;
			while (used.has(unique)) {
				unique = `${base}-${String(index)}-${String(extra)}`;
				extra += 1;
			}
			used.add(unique);
			return {
				segment: unique,
				renamed
			};
		};
		alignError = (offset, field) => malformedInput(ROMFS_FORMAT, `romfs ${field} pointer ${formatHex32(offset)} is not 16-byte aligned`, {
			offset,
			field
		});
		rangeError = (offset, fullSize, firstHeaderOffset, field) => malformedInput(ROMFS_FORMAT, `romfs ${field} pointer ${formatHex32(offset)} falls outside the header area [${formatHex32(firstHeaderOffset)}, ${formatHex32(fullSize)})`, {
			offset,
			field
		});
		cycleError = (offset, field) => malformedInput(ROMFS_FORMAT, `romfs ${field} pointer ${formatHex32(offset)} creates a cycle to an already visited header`, {
			offset,
			field
		});
		validateHeaderOffset = (offset, firstHeaderOffset, fullSize, field) => {
			if (offset % 16 !== 0) return alignError(offset, field);
			if (offset < firstHeaderOffset || offset + 16 > fullSize) return rangeError(offset, fullSize, firstHeaderOffset, field);
			return undefined;
		};
	})))();
}

// dist/domain/amigaHunk.js
var FORMAT, AMIGA_HUNK_MAX_FILE_BYTES, AMIGA_HUNK_MAX_HUNKS, AMIGA_HUNK_MAX_RELOCATIONS, AMIGA_HUNK_MAX_RELOCATION_RECORDS, AMIGA_HUNK_MAX_SYMBOL_BYTES, AMIGA_HUNK_MAX_HEADER_PREFIX_BYTES, amigaHunkPrefixGrowth, AMIGA_HUNK_HUNK_LIMIT, AMIGA_HUNK_RELOCATION_LIMIT, AMIGA_HUNK_RELOCATION_RECORD_LIMIT, AMIGA_HUNK_SYMBOL_LIMIT, HUNK_UNIT, HUNK_NAME, HUNK_CODE, HUNK_DATA, HUNK_BSS, HUNK_RELOC32, HUNK_EXT, HUNK_SYMBOL, HUNK_DEBUG, HUNK_END, HUNK_HEADER, HUNK_DREL32, HUNK_RELOC32SHORT, HUNK_TYPE_MASK, HUNKF_ADVISORY, HUNKF_CHIP, HUNKF_FAST, HUNKF_EXTENDED, HUNK_MEM_MASK, HUNK_SIZE_MASK, HUNK_BLOCK_LAST, HUNK_BLOCK_UNASSIGNED, readWord, OBJECT_BLOCKS, spanPastPrefix, admittedNameBytes, amigaHunkPrefixDecision, hasAmigaHunkMagic, loadHeaderDecision, objectUnitDecision, latin1Name, resolveLimits, draftHunk, memoryFromFlags, isRecognizedHunkBlock, parseAmigaHunk, amigaHunkMetadata, amigaHunkEntryMetadata, AmigaHunkParser, bodyKind, publishHunk;
function init_amigaHunk() {
	return (init_amigaHunk = __esmMin((() => {
		init_binaryContainer();
		init_budget();
		init_parseFailure();
		FORMAT = "amiga-hunk";
		AMIGA_HUNK_MAX_FILE_BYTES = 64 * 1024 * 1024;
		AMIGA_HUNK_MAX_HUNKS = 1024;
		AMIGA_HUNK_MAX_RELOCATIONS = 65536;
		AMIGA_HUNK_MAX_RELOCATION_RECORDS = 65536;
		AMIGA_HUNK_MAX_SYMBOL_BYTES = 65536;
		AMIGA_HUNK_MAX_HEADER_PREFIX_BYTES = 4 + 2 * AMIGA_HUNK_MAX_SYMBOL_BYTES + 4 + 12;
		amigaHunkPrefixGrowth = (prefixLength, neededBytes, fileSize) => Math.min(fileSize, AMIGA_HUNK_MAX_HEADER_PREFIX_BYTES, Math.max(neededBytes, 2 * prefixLength));
		AMIGA_HUNK_HUNK_LIMIT = "amiga-hunk.hunks";
		AMIGA_HUNK_RELOCATION_LIMIT = "amiga-hunk.relocations";
		AMIGA_HUNK_RELOCATION_RECORD_LIMIT = "amiga-hunk.relocation-records";
		AMIGA_HUNK_SYMBOL_LIMIT = "amiga-hunk.symbol-bytes";
		HUNK_UNIT = 999;
		HUNK_NAME = 1e3;
		HUNK_CODE = 1001;
		HUNK_DATA = 1002;
		HUNK_BSS = 1003;
		HUNK_RELOC32 = 1004;
		HUNK_EXT = 1007;
		HUNK_SYMBOL = 1008;
		HUNK_DEBUG = 1009;
		HUNK_END = 1010;
		HUNK_HEADER = 1011;
		HUNK_DREL32 = 1015;
		HUNK_RELOC32SHORT = 1020;
		HUNK_TYPE_MASK = 536870911;
		HUNKF_ADVISORY = 536870912;
		HUNKF_CHIP = 0x40000000;
		HUNKF_FAST = 0x80000000;
		HUNKF_EXTENDED = 0xc0000000;
		HUNK_MEM_MASK = 0xc0000000;
		HUNK_SIZE_MASK = 0x3fffffff;
		HUNK_BLOCK_LAST = 1022;
		HUNK_BLOCK_UNASSIGNED = 1012;
		readWord = (prefix, at) => {
			if (at < 0 || prefix.length < at + 4) return undefined;
			return ((prefix[at] ?? 0) << 24 | (prefix[at + 1] ?? 0) << 16 | (prefix[at + 2] ?? 0) << 8 | (prefix[at + 3] ?? 0)) >>> 0;
		};
		OBJECT_BLOCKS = new Set([
			999,
			HUNK_NAME,
			HUNK_CODE,
			HUNK_DATA,
			HUNK_BSS,
			HUNK_RELOC32,
			HUNK_EXT,
			HUNK_SYMBOL,
			HUNK_DEBUG,
			HUNK_END,
			HUNK_DREL32,
			HUNK_RELOC32SHORT
		]);
		spanPastPrefix = (prefix, fileSize, end) => {
			if (!Number.isSafeInteger(end) || end > fileSize) return undefined;
			if (end > prefix.length) return {
				state: "needs-prefix",
				bytes: end
			};
			return { state: "recognized" };
		};
		admittedNameBytes = (nlongs, used) => {
			const bytes = nlongs * 4;
			if (!Number.isSafeInteger(bytes) || bytes > AMIGA_HUNK_MAX_SYMBOL_BYTES - used) return undefined;
			return bytes;
		};
		amigaHunkPrefixDecision = (prefix, fileSize = prefix.length) => {
			const magic = readWord(prefix, 0);
			if (magic === 1011) return loadHeaderDecision(prefix, fileSize);
			if (magic === 999) return objectUnitDecision(prefix, fileSize);
			return undefined;
		};
		hasAmigaHunkMagic = (prefix, fileSize = prefix.length) => amigaHunkPrefixDecision(prefix, fileSize)?.state === "recognized";
		loadHeaderDecision = (prefix, fileSize) => {
			let at = 4;
			let used = 0;
			for (;;) {
				const count = spanPastPrefix(prefix, fileSize, at + 4);
				if (count?.state !== "recognized") return count;
				const nlongs = readWord(prefix, at);
				if (nlongs === undefined) return undefined;
				at += 4;
				if (nlongs === 0) break;
				const nameBytes = admittedNameBytes(nlongs, used);
				if (nameBytes === undefined) return undefined;
				used += nameBytes;
				const name = spanPastPrefix(prefix, fileSize, at + nameBytes);
				if (name?.state !== "recognized") return name;
				at += nameBytes;
			}
			const table = spanPastPrefix(prefix, fileSize, at + 12);
			if (table?.state !== "recognized") return table;
			const tableSize = readWord(prefix, at);
			const first = readWord(prefix, at + 4);
			const last = readWord(prefix, at + 8);
			if (tableSize === undefined || first === undefined || last === undefined) return undefined;
			return first <= last && last < tableSize ? { state: "recognized" } : undefined;
		};
		objectUnitDecision = (prefix, fileSize) => {
			const count = spanPastPrefix(prefix, fileSize, 8);
			if (count?.state !== "recognized") return count;
			const nlongs = readWord(prefix, 4);
			if (nlongs === undefined) return undefined;
			const nameBytes = admittedNameBytes(nlongs, 0);
			if (nameBytes === undefined) return undefined;
			const nameEnd = 8 + nameBytes;
			if (nameEnd === fileSize) return spanPastPrefix(prefix, fileSize, nameEnd);
			const named = spanPastPrefix(prefix, fileSize, nameEnd + 4);
			if (named?.state !== "recognized") return named;
			const block = readWord(prefix, nameEnd);
			return block !== undefined && ((block & 536870912) !== 0 || OBJECT_BLOCKS.has(block & HUNK_TYPE_MASK)) ? { state: "recognized" } : undefined;
		};
		latin1Name = (bytes) => {
			const end = bytes.indexOf(0);
			const body = end < 0 ? bytes : bytes.subarray(0, end);
			return Buffer.from(body).toString("latin1");
		};
		resolveLimits = (limits) => ({
			maxHunks: limits?.maxHunks ?? AMIGA_HUNK_MAX_HUNKS,
			maxRelocations: limits?.maxRelocations ?? AMIGA_HUNK_MAX_RELOCATIONS,
			maxRelocationRecords: limits?.maxRelocationRecords ?? AMIGA_HUNK_MAX_RELOCATION_RECORDS,
			maxSymbolBytes: limits?.maxSymbolBytes ?? AMIGA_HUNK_MAX_SYMBOL_BYTES
		});
		draftHunk = (index, memory, extendedFlags, declaredLongwords, unitIndex) => ({
			index,
			unitIndex,
			type: null,
			memory,
			extendedFlags,
			declaredLongwords,
			storedLongwords: null,
			storedBytes: null,
			fileOffset: null,
			blockOffset: 0,
			name: null,
			relocations: new Map(),
			relocCount: 0,
			symbols: [],
			debug: false,
			debugLongwords: 0,
			ended: false,
			badTarget: false,
			badOffset: false,
			missingEnd: false
		});
		memoryFromFlags = (flags) => {
			const mem = (flags & HUNK_MEM_MASK) >>> 0;
			if (mem === 0x40000000) return "chip";
			if (mem === 0x80000000) return "fast";
			if (mem === 0xc0000000) return "extended";
			return "any";
		};
		isRecognizedHunkBlock = (type) => type >= 999 && type <= HUNK_BLOCK_LAST && type !== HUNK_BLOCK_UNASSIGNED;
		parseAmigaHunk = (bytes, limits) => {
			if (bytes.length < 4) throw truncatedInput(FORMAT, "Amiga Hunk header is shorter than 4 bytes.", {
				offset: 0,
				field: "magic"
			});
			const parser = new AmigaHunkParser(bytes, resolveLimits(limits));
			parser.parse();
			return parser.file();
		};
		amigaHunkMetadata = (file) => ({
			kind: "amiga-hunk",
			file_kind: file.fileKind,
			resident_libraries: [...file.residentLibraries],
			table_size: file.tableSize,
			first_hunk: file.firstHunk,
			last_hunk: file.lastHunk,
			hunks: file.hunks.map((hunk) => ({
				index: hunk.index,
				unit: hunk.unit,
				type: hunk.type,
				memory: hunk.memory,
				extended_flags: hunk.extendedFlags,
				declared_longwords: hunk.declaredLongwords,
				stored_longwords: hunk.storedLongwords,
				stored_bytes: hunk.storedBytes,
				file_offset: hunk.fileOffset,
				name: hunk.name,
				relocations: hunk.relocations.map((reloc) => ({
					kind: reloc.kind,
					target_hunk: reloc.targetHunk,
					count: reloc.count
				})),
				symbols: hunk.symbols.map((symbol) => ({
					name: symbol.name,
					offset: symbol.offset
				})),
				debug: hunk.debug,
				debug_longwords: hunk.debugLongwords
			})),
			units: file.units.map((unit) => ({
				index: unit.index,
				name: unit.name,
				offset: unit.offset
			})),
			limitations: file.limitations.map((item) => ({
				kind: item.kind,
				offset: item.offset,
				detail: item.detail
			}))
		});
		amigaHunkEntryMetadata = (entry) => ({
			kind: "amiga-hunk-entry",
			hunk: entry.hunk,
			role: entry.role,
			memory: entry.memory,
			extended_flags: entry.extendedFlags,
			declared_bytes: entry.declaredBytes,
			stored_bytes: entry.storedBytes
		});
		AmigaHunkParser = class {
			bytes;
			limits;
			reader;
			offset = 0;
			fileKind = "load";
			libraries = [];
			tableSize = null;
			firstHunk = null;
			lastHunk = null;
			hunks = [];
			units = [];
			limitations = [];
			entries = [];
			symbolBytes = 0;
			aborted = false;
			next = 0;
			unitHunk = 0;
			open;
			fileDebugOpen = false;
			currentUnit;
			pendingName;
			pendingNameOffset = 0;
			pendingNameReplaced = false;
			relocRecords;
			constructor(bytes, limits) {
				this.bytes = bytes;
				this.limits = limits;
				const buffer = Buffer.isBuffer(bytes) ? bytes : Buffer.from(bytes.buffer, bytes.byteOffset, bytes.byteLength);
				this.reader = new BinaryReader$1(buffer, false, FORMAT);
				this.relocRecords = new Budget(limits.maxRelocationRecords);
			}
			parse() {
				const magic = this.u32();
				if (magic === 1011) {
					this.parseLoad();
					return;
				}
				if (magic === 999) {
					this.fileKind = "object";
					this.offset = 0;
					this.walk();
					return;
				}
				throw malformedInput(FORMAT, `Amiga Hunk magic 0x${(magic ?? 0).toString(16)} is not HUNK_HEADER or HUNK_UNIT.`, {
					offset: 0,
					field: "magic"
				});
			}
			file() {
				return {
					fileKind: this.fileKind,
					residentLibraries: this.libraries,
					tableSize: this.tableSize,
					firstHunk: this.firstHunk,
					lastHunk: this.lastHunk,
					hunks: this.hunks.map(publishHunk),
					units: this.units.map((unit) => ({
						index: unit.index,
						name: unit.name,
						offset: unit.offset
					})),
					limitations: this.limitations,
					entries: this.entries
				};
			}
			parseLoad() {
				if (!this.readLibraries()) return;
				const at = this.offset;
				const tableSize = this.u32();
				const first = this.u32();
				const last = this.u32();
				if (tableSize === undefined || first === undefined || last === undefined) {
					this.failTruncated(at, "hunk header");
					return;
				}
				this.tableSize = tableSize;
				this.firstHunk = first;
				this.lastHunk = last;
				if (first > last) {
					this.note("header", at, `Hunk header first hunk ${first} is after last hunk ${last}.`);
					return;
				}
				const count = last - first + 1;
				const minimumTableBytes = count * 4;
				const tableFits = Number.isSafeInteger(count) && Number.isSafeInteger(minimumTableBytes) && minimumTableBytes <= this.bytes.length - this.offset;
				if (tableFits && count > this.limits.maxHunks) throw decodeLimit(FORMAT, `Amiga Hunk file lists ${count} hunks, above ${this.limits.maxHunks}.`, {
					name: AMIGA_HUNK_HUNK_LIMIT,
					maximum: this.limits.maxHunks
				});
				if (last >= tableSize) this.note("header", at, `Hunk header table size ${tableSize} does not cover last hunk ${last}.`);
				const tableAt = this.offset;
				const retainedCount = Math.min(count, this.limits.maxHunks);
				if (!this.readSizeTable(first, retainedCount)) return;
				if (!tableFits) {
					this.failTruncated(tableAt, "hunk size table");
					return;
				}
				this.walk();
			}
			readLibraries() {
				while (!this.aborted) {
					const at = this.offset;
					const nlongs = this.u32();
					if (nlongs === undefined) {
						this.failTruncated(at, "resident library list");
						return false;
					}
					if (nlongs === 0) return true;
					const name = this.readName(nlongs);
					if (name === undefined) return false;
					this.libraries.push(name);
				}
				return false;
			}
			readSizeTable(first, count) {
				for (let index = 0; index < count; index += 1) {
					if (!this.readSizeWord(first + index)) return false;
				}
				return true;
			}
			/**
			* Bits 31-30 of a header size word or an object block type select
			* memory. Both bits set consume the next longword as raw flags.
			*/
			readMemoryFlags(word) {
				const memory = memoryFromFlags(word);
				if (memory !== "extended") return {
					memory,
					extendedFlags: null
				};
				const flagsAt = this.offset;
				const extendedFlags = this.u32();
				if (extendedFlags === undefined) {
					this.failTruncated(flagsAt, "extended memory flags");
					return undefined;
				}
				return {
					memory,
					extendedFlags
				};
			}
			readSizeWord(index) {
				const at = this.offset;
				const word = this.u32();
				if (word === undefined) {
					this.failTruncated(at, "hunk size table");
					return false;
				}
				const decoded = this.readMemoryFlags(word);
				this.hunks.push(draftHunk(index, decoded?.memory ?? "extended", decoded?.extendedFlags ?? null, word & HUNK_SIZE_MASK, null));
				return decoded !== undefined;
			}
			walk() {
				while (!this.aborted && this.offset <= this.bytes.length - 4) {
					if (this.trailingAfterLoadHunks()) break;
					this.dispatchBlock();
				}
				this.finish();
			}
			/**
			* Listed load hunks are closed. Padding, a short remainder, or a word
			* that is not a hunk block id is a tail. A recognized block stays in
			* the walk, so an overlay or a name before another body is named
			* instead of reported as bare trailing bytes.
			*/
			trailingAfterLoadHunks() {
				if (this.fileKind !== "load" || this.open?.ended !== true) return false;
				if (this.hunks.length === 0 || this.next !== this.hunks.length) return false;
				if (!this.fits(4)) return true;
				const raw = this.reader.u32(this.offset);
				return (raw & 536870912) === 0 && !isRecognizedHunkBlock(raw & HUNK_TYPE_MASK);
			}
			dispatchBlock() {
				const blockOffset = this.offset;
				const raw = this.u32();
				if (raw === undefined) return;
				if ((raw & 536870912) !== 0) {
					this.skipAdvisory();
					return;
				}
				const type = raw & HUNK_TYPE_MASK;
				const flags = raw & ~HUNK_TYPE_MASK;
				if (type === 999) {
					this.beginUnit(raw, blockOffset);
					return;
				}
				if (type === 1e3) {
					this.readHunkName(blockOffset);
					return;
				}
				if (type === 1001 || type === 1002 || type === 1003) {
					this.beginBody(type, flags, blockOffset);
					return;
				}
				if (type === 1004) {
					this.readLongRelocs(blockOffset, raw, "reloc32");
					return;
				}
				if (type === 1020) {
					this.readShortRelocs(blockOffset, raw, "reloc32short");
					return;
				}
				if (type === 1015) {
					if (this.fileKind === "load") this.readShortRelocs(blockOffset, raw, "drel32");
					else this.readLongRelocs(blockOffset, raw, "drel32");
					return;
				}
				if (type === 1008) {
					this.readSymbols(blockOffset, raw);
					return;
				}
				if (type === 1009) {
					this.readDebug();
					return;
				}
				if (type === 1010) {
					this.endHunk(blockOffset);
					return;
				}
				this.unknownBlock(raw, blockOffset);
			}
			skipAdvisory() {
				const at = this.offset;
				const longwords = this.u32();
				if (longwords === undefined) {
					this.failTruncated(at, "advisory length");
					return;
				}
				const byteLength = longwords * 4;
				if (!this.fits(byteLength)) {
					this.failTruncated(this.offset, "advisory payload");
					return;
				}
				this.offset += byteLength;
			}
			beginUnit(raw, blockOffset) {
				if (this.fileKind !== "object") {
					this.unknownBlock(raw, blockOffset);
					return;
				}
				if (this.currentUnit !== undefined) {
					const clean = this.open === undefined || this.open.ended;
					if (this.open !== undefined && !this.open.ended) this.noteMissingEnd(this.open);
					this.closeUnit(clean ? "clean" : "bounded");
				}
				this.retirePendingName();
				this.open = undefined;
				const at = this.offset;
				const nlongs = this.u32();
				if (nlongs === undefined) {
					this.failTruncated(at, "unit name");
					return;
				}
				const name = this.readName(nlongs);
				if (name === undefined) return;
				if (this.units.length >= this.limits.maxHunks) throw decodeLimit(FORMAT, `Amiga Hunk object file lists more than ${this.limits.maxHunks} units.`, {
					name: AMIGA_HUNK_HUNK_LIMIT,
					maximum: this.limits.maxHunks
				});
				const unit = {
					index: this.units.length,
					name,
					offset: blockOffset
				};
				this.units.push(unit);
				this.currentUnit = unit;
				this.unitHunk = 0;
			}
			beginBody(type, flags, blockOffset) {
				const kind = bodyKind(type);
				if (this.fileKind === "load") {
					this.beginLoadBody(kind, blockOffset);
					return;
				}
				this.beginObjectBody(kind, flags, blockOffset);
			}
			beginLoadBody(kind, blockOffset) {
				if (this.open !== undefined && !this.open.ended) this.noteMissingEnd(this.open);
				const hunk = this.hunks[this.next];
				if (hunk === undefined) {
					this.note("header", blockOffset, `Block at offset ${blockOffset} is past the ${this.hunks.length} hunks the header lists.`);
					this.aborted = true;
					return;
				}
				this.next += 1;
				this.openHunk(hunk, blockOffset);
				this.readBody(hunk, kind);
			}
			beginObjectBody(kind, flags, blockOffset) {
				if (this.currentUnit === undefined) {
					this.note("missing-body", blockOffset, `Hunk block 0x${kind === "data" ? HUNK_DATA.toString(16) : kind === "bss" ? HUNK_BSS.toString(16) : HUNK_CODE.toString(16)} at offset ${blockOffset} is outside a unit.`);
					this.aborted = true;
					return;
				}
				const decoded = this.readMemoryFlags(flags);
				if (this.open !== undefined && !this.open.ended) this.noteMissingEnd(this.open);
				const hunk = draftHunk(this.unitHunk, decoded?.memory ?? "extended", decoded?.extendedFlags ?? null, null, this.currentUnit.index);
				if (decoded === undefined) hunk.type = kind;
				else this.readBody(hunk, kind);
				if (this.hunks.length >= this.limits.maxHunks) {
					if (this.aborted) return;
					throw decodeLimit(FORMAT, `Amiga Hunk file lists more than ${this.limits.maxHunks} hunks.`, {
						name: AMIGA_HUNK_HUNK_LIMIT,
						maximum: this.limits.maxHunks
					});
				}
				this.unitHunk += 1;
				this.hunks.push(hunk);
				this.openHunk(hunk, blockOffset);
			}
			openHunk(hunk, blockOffset) {
				this.fileDebugOpen = false;
				hunk.blockOffset = blockOffset;
				hunk.ended = false;
				if (this.pendingName !== undefined) {
					hunk.name = this.pendingName;
					this.pendingName = undefined;
					this.pendingNameReplaced = false;
				}
				this.open = hunk;
			}
			readBody(hunk, kind) {
				hunk.type = kind;
				const at = this.offset;
				const nlongs = this.u32();
				if (nlongs === undefined) {
					this.failTruncated(at, "hunk size");
					return;
				}
				const declared = hunk.declaredLongwords;
				if (this.fileKind === "object" || declared === null) hunk.declaredLongwords = nlongs;
				else if (nlongs > declared) this.note("size-mismatch", hunk.blockOffset, `Hunk ${hunk.index} header allocates ${declared} longwords and the block stores ${nlongs}.`);
				hunk.storedLongwords = nlongs;
				if (kind === "bss") return;
				const byteLength = nlongs * 4;
				if (!this.fits(byteLength)) {
					this.failTruncated(at, "hunk bytes");
					return;
				}
				hunk.storedBytes = byteLength;
				hunk.fileOffset = this.offset;
				this.offset += byteLength;
				if (this.fileKind === "load") this.addLoadEntry(hunk);
			}
			addLoadEntry(hunk) {
				if (hunk.type !== "code" && hunk.type !== "data") return;
				if (hunk.storedBytes === null || hunk.fileOffset === null || hunk.declaredLongwords === null) return;
				this.entries.push({
					path: `hunk-${hunk.index}-${hunk.type}.bin`,
					role: hunk.type,
					hunk: hunk.index,
					memory: hunk.memory,
					extendedFlags: hunk.extendedFlags,
					declaredBytes: hunk.declaredLongwords * 4,
					storedBytes: hunk.storedBytes,
					byteOffset: hunk.fileOffset
				});
			}
			readLongRelocs(blockOffset, raw, kind) {
				const hunk = this.requireBody(blockOffset, raw);
				if (hunk === undefined) return;
				while (!this.aborted) {
					const at = this.offset;
					const count = this.u32();
					if (count === undefined) {
						this.failTruncated(at, "relocation table");
						return;
					}
					if (count === 0) return;
					if (!this.fits((count + 1) * 4)) {
						this.failTruncated(at, "relocation table");
						return;
					}
					this.chargeRelocs(hunk, count);
					if (!this.readRelocGroup(hunk, kind, count, 4)) return;
				}
			}
			readShortRelocs(blockOffset, raw, kind) {
				const hunk = this.requireBody(blockOffset, raw);
				if (hunk === undefined) return;
				while (!this.aborted) {
					const at = this.offset;
					const count = this.u16();
					if (count === undefined) {
						this.failTruncated(at, "short relocation table");
						return;
					}
					if (count === 0) {
						this.align4();
						return;
					}
					if (!this.fits((count + 1) * 2)) {
						this.failTruncated(at, "short relocation table");
						return;
					}
					this.chargeRelocs(hunk, count);
					if (!this.readRelocGroup(hunk, kind, count, 2)) return;
				}
			}
			readRelocGroup(hunk, kind, count, width) {
				const at = this.offset;
				const target = width === 4 ? this.u32() : this.u16();
				if (target === undefined) {
					this.failTruncated(at, "relocation target");
					return false;
				}
				const declared = hunk.declaredLongwords;
				const size = declared === null ? null : declared * 4;
				let badOffset = false;
				for (let index = 0; index < count; index += 1) {
					const offAt = this.offset;
					const off = width === 4 ? this.u32() : this.u16();
					if (off === undefined) {
						this.failTruncated(offAt, "relocation offset");
						return false;
					}
					if (size !== null && (size < 4 || off > size - 4)) badOffset = true;
				}
				this.addReloc(hunk, kind, target, count);
				this.noteRelocTarget(hunk, target);
				if (badOffset && size !== null) this.noteRelocOffset(hunk, size);
				return true;
			}
			chargeRelocs(hunk, count) {
				if (count > this.limits.maxRelocations - hunk.relocCount) throw decodeLimit(FORMAT, `Amiga Hunk relocations in hunk ${hunk.index} exceed ${this.limits.maxRelocations}.`, {
					name: AMIGA_HUNK_RELOCATION_LIMIT,
					maximum: this.limits.maxRelocations
				});
				hunk.relocCount += count;
			}
			addReloc(hunk, kind, target, count) {
				const key = `${kind}:${target}`;
				const existing = hunk.relocations.get(key);
				if (existing !== undefined) {
					existing.count += count;
					return;
				}
				this.relocRecords.charge(1, () => decodeLimit(FORMAT, `Amiga Hunk relocation records across the file exceed ${this.limits.maxRelocationRecords}.`, {
					name: AMIGA_HUNK_RELOCATION_RECORD_LIMIT,
					maximum: this.limits.maxRelocationRecords
				}));
				hunk.relocations.set(key, {
					kind,
					targetHunk: target,
					count
				});
			}
			noteRelocTarget(hunk, target) {
				if (this.fileKind !== "load" || hunk.badTarget) return;
				const tableSize = this.tableSize;
				if (tableSize !== null && target < tableSize) return;
				hunk.badTarget = true;
				this.note("relocation-target", hunk.blockOffset, tableSize === null ? `Hunk ${hunk.index} has a relocation targeting slot ${target}, but the hunk table size is unknown.` : `Hunk ${hunk.index} has a relocation targeting slot ${target}, which is outside the hunk table (table size ${tableSize}).`);
			}
			noteRelocOffset(hunk, size) {
				if (hunk.badOffset) return;
				hunk.badOffset = true;
				this.note("relocation-offset", hunk.blockOffset, `Hunk ${hunk.index} has a relocation past its ${size}-byte size.`);
			}
			readSymbols(blockOffset, raw) {
				const hunk = this.fileDebugOpen ? undefined : this.requireBody(blockOffset, raw);
				while (!this.aborted) {
					const at = this.offset;
					const nlongs = this.u32();
					if (nlongs === undefined) {
						this.failTruncated(at, "symbol table");
						return;
					}
					if (nlongs === 0) return;
					const name = this.readName(nlongs, 4);
					if (name === undefined) return;
					const value = this.reader.u32(this.offset);
					this.offset += 4;
					hunk?.symbols.push({
						name,
						offset: value
					});
				}
			}
			readDebug() {
				const hunk = this.open !== undefined && this.open.type !== null && !this.open.ended ? this.open : undefined;
				const at = this.offset;
				const nlongs = this.u32();
				if (nlongs === undefined) {
					this.failTruncated(at, "debug hunk");
					return;
				}
				if (hunk !== undefined) hunk.debug = true;
				const byteLength = nlongs * 4;
				if (!this.fits(byteLength)) {
					this.failTruncated(at, "debug hunk");
					return;
				}
				this.offset += byteLength;
				if (hunk === undefined && this.fileKind === "load") this.fileDebugOpen = true;
				if (hunk !== undefined) hunk.debugLongwords += nlongs;
			}
			readHunkName(blockOffset) {
				const at = this.offset;
				const nlongs = this.u32();
				if (nlongs === undefined) {
					this.failTruncated(at, "hunk name");
					return;
				}
				const name = this.readName(nlongs);
				if (name === undefined) return;
				if (this.pendingName !== undefined && !this.pendingNameReplaced) {
					this.pendingNameReplaced = true;
					this.note("header", blockOffset, `Hunk name at offset ${blockOffset} replaces a name that was not followed by a hunk.`);
				}
				this.pendingName = name;
				this.pendingNameOffset = blockOffset;
			}
			endHunk(blockOffset) {
				if (this.fileDebugOpen) {
					this.fileDebugOpen = false;
					return;
				}
				if (this.open === undefined || this.open.ended) {
					this.note("missing-end", blockOffset, `HUNK_END at offset ${blockOffset} has no open hunk.`);
					this.aborted = true;
					return;
				}
				this.open.ended = true;
			}
			requireBody(blockOffset, raw) {
				if (this.open !== undefined && this.open.type !== null && !this.open.ended) return this.open;
				const type = raw & HUNK_TYPE_MASK;
				this.note("missing-body", blockOffset, `Hunk block 0x${type.toString(16)} at offset ${blockOffset} has no open hunk.`);
				this.aborted = true;
				return undefined;
			}
			unknownBlock(raw, blockOffset) {
				const type = raw & HUNK_TYPE_MASK;
				const flags = raw & ~HUNK_TYPE_MASK;
				const flagDetails = flags !== 0 ? ` (block word 0x${(raw >>> 0).toString(16)})` : "";
				this.note("unknown-block", blockOffset, `Unknown hunk block 0x${type.toString(16)} at offset ${blockOffset}${flagDetails}.`);
				this.aborted = true;
			}
			retirePendingName() {
				if (this.pendingName === undefined) return;
				this.note("header", this.pendingNameOffset, "A hunk name was not followed by a hunk.");
				this.pendingName = undefined;
				this.pendingNameReplaced = false;
			}
			finish() {
				if (!this.aborted) this.retirePendingName();
				if (!this.aborted && this.open !== undefined && !this.open.ended) this.noteMissingEnd(this.open);
				if (!this.aborted && this.fileKind === "load" && this.next < this.hunks.length) this.note("header", this.offset, `The header lists ${this.hunks.length} hunks and the file ends after ${this.next}.`);
				if (!this.aborted && this.fileKind === "object") this.closeUnit("clean");
				if (!this.aborted && this.offset < this.bytes.length) this.note("trailing-bytes", this.offset, `Trailing ${this.bytes.length - this.offset} bytes at offset ${this.offset} follow the last hunk.`);
			}
			closeUnit(mode) {
				const unit = this.currentUnit;
				if (unit === undefined) return;
				this.currentUnit = undefined;
				if (mode === "clean" && this.open !== undefined && !this.open.ended) return;
				if (mode === "clean") this.checkObjectTargets(unit.index);
			}
			checkObjectTargets(unitIndex) {
				const hunks = this.hunks.filter((hunk) => hunk.unitIndex === unitIndex);
				const seen = new Set(hunks.map((hunk) => hunk.index));
				for (const hunk of hunks) {
					for (const reloc of hunk.relocations.values()) {
						if (seen.has(reloc.targetHunk) || hunk.badTarget) continue;
						hunk.badTarget = true;
						this.note("relocation-target", hunk.blockOffset, `Hunk ${hunk.index} has a relocation targeting hunk ${reloc.targetHunk}, which this unit does not list.`);
					}
				}
			}
			noteMissingEnd(hunk) {
				if (hunk.missingEnd) return;
				hunk.missingEnd = true;
				this.note("missing-end", hunk.blockOffset, `Hunk ${hunk.index} has no HUNK_END.`);
			}
			readName(nlongs, trailingBytes = 0) {
				const byteLength = nlongs * 4;
				if (!this.fits(byteLength + trailingBytes)) {
					this.failTruncated(this.offset, trailingBytes === 0 ? "name" : "symbol");
					return undefined;
				}
				if (byteLength > this.limits.maxSymbolBytes - this.symbolBytes) throw decodeLimit(FORMAT, `Amiga Hunk name of ${byteLength} bytes exceeds the ${this.limits.maxSymbolBytes}-byte name allowance (${this.symbolBytes} bytes already retained).`, {
					name: AMIGA_HUNK_SYMBOL_LIMIT,
					maximum: this.limits.maxSymbolBytes
				});
				const slice = this.bytes.subarray(this.offset, this.offset + byteLength);
				this.offset += byteLength;
				this.symbolBytes += byteLength;
				return latin1Name(slice);
			}
			align4() {
				const pad = (4 - this.offset % 4) % 4;
				if (pad === 0) return true;
				if (!this.fits(pad)) {
					this.failTruncated(this.offset, "relocation padding");
					return false;
				}
				this.offset += pad;
				return true;
			}
			fits(byteLength) {
				return byteLength <= this.bytes.length - this.offset;
			}
			u32() {
				if (!this.fits(4)) return undefined;
				const value = this.reader.u32(this.offset);
				this.offset += 4;
				return value;
			}
			u16() {
				if (!this.fits(2)) return undefined;
				const value = this.reader.u16(this.offset);
				this.offset += 2;
				return value;
			}
			failTruncated(at, what) {
				this.note("truncated", at, `Truncated Amiga Hunk ${what} at offset ${at}.`);
				this.aborted = true;
			}
			note(kind, offset, detail) {
				this.limitations.push({
					kind,
					offset,
					detail
				});
			}
		};
		bodyKind = (type) => {
			if (type === 1002) return "data";
			if (type === 1003) return "bss";
			return "code";
		};
		publishHunk = (hunk) => ({
			index: hunk.index,
			unit: hunk.unitIndex,
			type: hunk.type,
			memory: hunk.memory,
			extendedFlags: hunk.extendedFlags,
			declaredLongwords: hunk.declaredLongwords,
			storedLongwords: hunk.storedLongwords,
			storedBytes: hunk.storedBytes,
			fileOffset: hunk.fileOffset,
			name: hunk.name,
			relocations: [...hunk.relocations.values()],
			symbols: hunk.symbols,
			debug: hunk.debug,
			debugLongwords: hunk.debugLongwords
		});
	})))();
}

// dist/domain/bfltExecutable.js
var BFLT_HEADER_SIZE, BFLT_MAGIC, OLD_FLAT_VERSION, KNOWN_REVISIONS, RELOCATION_BYTES, FLAG_NAMES, KNOWN_FLAGS, FLAG_GZIP, FLAG_GZDATA, BFLT_MAX_FILE_BYTES, BFLT_MAX_INFLATED_BYTES, BFLT_LISTED_RELOCATIONS, hasBfltMagic, hex, createBfltDecoder, storedImage, inflatedImage, inflateBody, parseBflt;
function init_bfltExecutable() {
	return (init_bfltExecutable = __esmMin((() => {
		init_hexLiteral();
		init_flagNames();
		init_binaryContainer();
		init_artifactExpansionBudget();
		init_gzipDocument();
		init_result();
		init_regionDecoder();
		BFLT_HEADER_SIZE = 64;
		BFLT_MAGIC = [
			98,
			70,
			76,
			84
		];
		OLD_FLAT_VERSION = 2;
		KNOWN_REVISIONS = new Set([OLD_FLAT_VERSION, 4]);
		RELOCATION_BYTES = 4;
		FLAG_NAMES = [
			[1, "ram"],
			[2, "gotpic"],
			[4, "gzip"],
			[8, "gzdata"],
			[16, "ktrace"],
			[32, "l1stk"]
		];
		KNOWN_FLAGS = FLAG_NAMES.reduce((mask, [bit]) => mask | bit, 0);
		FLAG_GZIP = 4;
		FLAG_GZDATA = 8;
		BFLT_MAX_FILE_BYTES = 128 * 1024 * 1024;
		BFLT_MAX_INFLATED_BYTES = 128 * 1024 * 1024;
		BFLT_LISTED_RELOCATIONS = 64;
		hasBfltMagic = (prefix) => BFLT_MAGIC.every((byte, index) => prefix[index] === byte);
		hex = hexLiteral;
		createBfltDecoder = (fileBytes, expandedBytes) => {
			const refusal = regionFileSizeLimit(fileBytes, BFLT_MAX_FILE_BYTES);
			if (refusal !== undefined) return refusal;
			const expansionBudget = expandedBytes ?? artifactExpansionBudgetBytes(fileBytes);
			return ok(createBufferedRegionDecoder(fileBytes, (bytes) => parseBflt(bytes, expansionBudget)));
		};
		storedImage = (bytes) => ({
			length: bytes.length,
			range: (from, to) => bytes.subarray(from, to)
		});
		inflatedImage = (bytes, compressedFrom, inflated) => ({
			length: compressedFrom + inflated.length,
			range: (from, to) => {
				if (to <= compressedFrom) return bytes.subarray(from, to);
				if (from >= compressedFrom) return inflated.subarray(from - compressedFrom, to - compressedFrom);
				const joined = new Uint8Array(to - from);
				joined.set(bytes.subarray(from, compressedFrom), 0);
				joined.set(inflated.subarray(0, to - compressedFrom), compressedFrom - from);
				return joined;
			}
		});
		inflateBody = (bytes, compressedFrom, expandedBytes, maxInflatedBytes) => {
			if (compressedFrom < 64) return {
				image: null,
				inflatedBytes: null,
				limitation: `The compressed body is declared to start at byte ${String(compressedFrom)}, inside the ${String(64)}-byte header; it was not inflated.`
			};
			if (compressedFrom > bytes.length) return {
				image: null,
				inflatedBytes: null,
				limitation: `The compressed body is declared to start at byte ${String(compressedFrom)}, past the ${String(bytes.length)}-byte file; it was not inflated.`
			};
			const callerBound = expandedBytes < maxInflatedBytes;
			const effectiveLimit = Math.max(0, callerBound ? expandedBytes : maxInflatedBytes);
			const inflated = gunzip(bytes.subarray(compressedFrom), effectiveLimit);
			if (inflated.ok) return {
				image: inflatedImage(bytes, compressedFrom, inflated.value),
				inflatedBytes: inflated.value.length
			};
			return {
				image: null,
				inflatedBytes: null,
				limitation: inflated.error === "too_large" ? callerBound ? `The gzip body inflates past the ${String(effectiveLimit)}-byte artifact_limits.expanded_bytes budget; only the stored compressed bytes are exposed. Raise artifact_limits.expanded_bytes (up to ${String(maxInflatedBytes)} bytes) to inflate it.` : `The gzip body inflates past the fixed ${String(maxInflatedBytes)}-byte in-memory inflation ceiling; only the stored compressed bytes are exposed. Extract compressed-body.gz to decompress it externally.` : "The gzip body is not a readable gzip stream; only the stored compressed bytes are exposed."
			};
		};
		parseBflt = (bytes, expandedBytes = artifactExpansionBudgetBytes(bytes.length), maxInflatedBytes = BFLT_MAX_INFLATED_BYTES) => {
			if (bytes.length < 64 || !hasBfltMagic(bytes)) return err({
				kind: "malformed",
				message: bytes.length < 64 ? `bFLT header is truncated: ${String(bytes.length)} bytes, expected ${String(64)}` : "the file does not begin with the bFLT magic"
			});
			const revision = readUint32At(bytes, 4, false);
			const entry = readUint32At(bytes, 8, false);
			const dataStart = readUint32At(bytes, 12, false);
			const dataEnd = readUint32At(bytes, 16, false);
			const bssEnd = readUint32At(bytes, 20, false);
			const stackSize = readUint32At(bytes, 24, false);
			const relocStart = readUint32At(bytes, 28, false);
			const relocCount = readUint32At(bytes, 32, false);
			const flags = readUint32At(bytes, 36, false);
			const buildDate = readUint32At(bytes, 40, false);
			const limitations = [];
			let complete = true;
			if (!KNOWN_REVISIONS.has(revision)) limitations.push(`Revision ${String(revision)} is not a known bFLT revision (2 or 4); header fields are reported using the revision 4 layout.`);
			const oldFormat = revision === OLD_FLAT_VERSION;
			if (oldFormat) limitations.push("Revision 2 loaders ignore the stored flags, so the body is read as stored. Old-format relocation entries pack a segment type beside an offset whose bit order and base segment depend on the target CPU; entries are listed as stored and not range-checked.");
			const unknownFlags = (flags & ~KNOWN_FLAGS) >>> 0;
			if (unknownFlags !== 0) limitations.push(`Flag bits ${hex(unknownFlags)} are not defined by flat.h; they are reported in unknown_flags.`);
			const compression = oldFormat ? "none" : (flags & FLAG_GZIP) !== 0 ? "gzip" : (flags & FLAG_GZDATA) !== 0 ? "gzdata" : "none";
			const compressedFrom = compression === "gzip" ? 64 : compression === "gzdata" ? dataStart : undefined;
			let image = storedImage(bytes);
			let inflatedBytes = null;
			if (compressedFrom !== undefined) {
				const inflation = inflateBody(bytes, compressedFrom, expandedBytes, maxInflatedBytes);
				image = inflation.image;
				inflatedBytes = inflation.inflatedBytes;
				if (inflation.limitation !== undefined) {
					limitations.push(inflation.limitation);
					complete = false;
				}
			}
			const segmentsConsistent = dataStart >= 64 && dataEnd >= dataStart;
			if (!segmentsConsistent) {
				limitations.push(`Header segment offsets are inconsistent: data_start ${hex(dataStart)} and data_end ${hex(dataEnd)} must satisfy ${hex(64)} <= data_start <= data_end; text and data are not served.`);
				complete = false;
			}
			if (bssEnd < dataEnd) limitations.push(`bss_end ${hex(bssEnd)} precedes data_end ${hex(dataEnd)}; the bss size is unknown.`);
			if (segmentsConsistent && (entry < 64 || entry >= dataStart)) limitations.push(`The entry point ${hex(entry)} lies outside the text segment [${hex(64)}, ${hex(dataStart)}).`);
			const segments = [];
			const addSegment = (segment, path, from, to) => {
				if (image === null || to <= from) return;
				segments.push({
					path,
					fileOffset: compressedFrom === undefined || to <= compressedFrom ? from : null,
					metadata: {
						kind: "bflt-segment",
						segment,
						image_offset: from,
						length: to - from
					},
					bytes: image.range(from, to)
				});
			};
			if (image !== null && segmentsConsistent) {
				if (dataStart <= image.length) addSegment("text", "text.bin", 0, dataStart);
				if (dataEnd <= image.length) {
					addSegment("data", "data.bin", dataStart, dataEnd);
				} else {
					const omitted = dataStart <= image.length ? "data is" : "text and data are";
					limitations.push(`The data segment ends at ${hex(dataEnd)}, past the ${String(image.length)}-byte ${compressedFrom === undefined ? "file" : "inflated image"}; ${omitted} not served.`);
					complete = false;
				}
			}
			if (image === null && compressedFrom !== undefined) {
				if (compression === "gzdata" && segmentsConsistent && dataStart <= bytes.length) segments.push({
					path: "text.bin",
					fileOffset: 0,
					metadata: {
						kind: "bflt-segment",
						segment: "text",
						image_offset: 0,
						length: dataStart
					},
					bytes: bytes.subarray(0, dataStart)
				});
				if (compressedFrom >= 64 && compressedFrom < bytes.length) segments.push({
					path: "compressed-body.gz",
					fileOffset: compressedFrom,
					metadata: {
						kind: "bflt-segment",
						segment: "compressed-body",
						image_offset: null,
						length: bytes.length - compressedFrom
					},
					bytes: bytes.subarray(compressedFrom)
				});
			}
			const relocLimit = !oldFormat && dataStart >= 64 && dataEnd >= dataStart && bssEnd >= dataEnd ? bssEnd - 64 : null;
			const relocations = [];
			let outOfRange = null;
			let tableRead = false;
			const relocEnd = relocStart + relocCount * RELOCATION_BYTES;
			if (image !== null && relocCount > 0) {
				if (relocStart < Math.max(64, dataStart, dataEnd)) {
					limitations.push(`The relocation table starts before the end of the data segment at ${hex(relocStart)}; relocations are not listed.`);
					complete = false;
				} else if (relocEnd > image.length) {
					limitations.push(`The relocation table [${hex(relocStart)}, ${hex(relocEnd)}) runs past the ${String(image.length)}-byte ${compressedFrom === undefined ? "file" : "inflated image"}; relocations are not listed.`);
					complete = false;
				} else {
					const table = image.range(relocStart, relocEnd);
					tableRead = true;
					outOfRange = relocLimit === null ? null : 0;
					for (let index = 0; index < relocCount; index += 1) {
						const value = readUint32At(table, index * RELOCATION_BYTES, false);
						if (index < 64) relocations.push(value);
						if (outOfRange !== null && relocLimit !== null && value > relocLimit) outOfRange += 1;
					}
					addSegment("relocations", "relocations.bin", relocStart, relocEnd);
					if (outOfRange !== null && relocLimit !== null && outOfRange > 0) limitations.push(`${String(outOfRange)} of ${String(relocCount)} relocation entries point past the end of bss (offset ${hex(relocLimit)} from the byte after the header).`);
				}
			} else if (relocCount === 0 && !oldFormat) {
				outOfRange = 0;
			}
			if (complete && image !== null) {
				const source = compressedFrom === undefined ? "file" : "inflated image";
				const reportUnmapped = (from, to) => {
					if (to <= from) return;
					limitations.push(`${String(to - from)} unmapped byte(s) at offset ${hex(from)} in the ${source} are not exposed as entries.`);
					complete = false;
				};
				if (tableRead) reportUnmapped(dataEnd, relocStart);
				reportUnmapped(tableRead ? relocEnd : dataEnd, image.length);
			}
			const truncated = relocations.length < relocCount && tableRead;
			if (truncated) limitations.push(`${String(relocCount)} relocations are present; the first ${String(64)} are listed inline and relocations.bin holds the complete table.`);
			return ok({
				metadata: {
					kind: "bflt",
					revision,
					entry,
					data_start: dataStart,
					data_end: dataEnd,
					bss_end: bssEnd,
					stack_size: stackSize,
					reloc_start: relocStart,
					reloc_count: relocCount,
					flags,
					flag_names: flagNames$1(flags, FLAG_NAMES),
					unknown_flags: unknownFlags,
					build_date: oldFormat || buildDate === 0 ? null : buildDate,
					build_date_iso: oldFormat || buildDate === 0 ? null : new Date(buildDate * 1e3).toISOString(),
					compression,
					text_size: segmentsConsistent ? dataStart : null,
					data_size: segmentsConsistent ? dataEnd - dataStart : null,
					bss_size: bssEnd >= dataEnd ? bssEnd - dataEnd : null,
					inflated_bytes: inflatedBytes,
					relocations,
					relocations_truncated: truncated,
					out_of_range_relocation_count: outOfRange
				},
				segments,
				limitations,
				complete
			});
		};
	})))();
}

// dist/domain/mqlProgram.js
var MQL_PROGRAM_FORMAT, MQL_PROGRAM_HEADER_BYTES, MQL_PROGRAM_RESOURCE_RECORD_BYTES, MQL_PROGRAM_MAX_RESOURCES, MQL_PROGRAM_RESOURCES_LIMIT, MAGICS, PROGRAM_TYPES, PROPERTY_SLOTS, RECORD_NAME_OFFSET, RECORD_NAME_BYTES, UNKNOWN_FIELDS, mqlProgramContainer, hasMqlProgramMagic, reader, STRICT_UTF16LE, utf16Text, propertySlot, parseMqlProgramHeader, mqlProgramResourceTableRange, resourcePath, parseMqlProgramLayout;
function init_mqlProgram() {
	return (init_mqlProgram = __esmMin((() => {
		init_binaryContainer();
		init_parseFailure();
		MQL_PROGRAM_FORMAT = "mql-program";
		MQL_PROGRAM_HEADER_BYTES = 744;
		MQL_PROGRAM_RESOURCE_RECORD_BYTES = 156;
		MQL_PROGRAM_MAX_RESOURCES = 65536;
		MQL_PROGRAM_RESOURCES_LIMIT = "mql_program_resources";
		MAGICS = {
			ex4: [
				69,
				88,
				45
			],
			ex5: [
				69,
				88,
				53
			]
		};
		PROGRAM_TYPES = {
			ex4: {
				1: "script",
				2: "expert",
				3: "library",
				4: "indicator"
			},
			ex5: {
				1: "script",
				2: "expert",
				4: "indicator"
			}
		};
		PROPERTY_SLOTS = {
			copyright: {
				offset: 168,
				bytes: 256
			},
			link: {
				offset: 424,
				bytes: 256
			},
			version: {
				offset: 680,
				bytes: 64
			}
		};
		RECORD_NAME_OFFSET = 28;
		RECORD_NAME_BYTES = 156 - RECORD_NAME_OFFSET;
		UNKNOWN_FIELDS = [
			[4, 2],
			[8, 4],
			[12, 2],
			[14, 2],
			[16, 4],
			...Array.from({ length: (120 - 48) / 4 }, (_, index) => [48 + index * 4, 4])
		];
		mqlProgramContainer = (prefix) => Object.keys(MAGICS).find((container) => MAGICS[container].every((byte, index) => prefix[index] === byte));
		hasMqlProgramMagic = (prefix) => mqlProgramContainer(prefix) !== undefined;
		reader = (bytes) => BinaryReader$1.fromView(bytes, true, MQL_PROGRAM_FORMAT);
		STRICT_UTF16LE = new TextDecoder("utf-16le", {
			fatal: true,
			ignoreBOM: true
		});
		utf16Text = (bytes) => {
			const data = reader(bytes);
			let units = 0;
			while (units * 2 + 1 < bytes.length && data.u16(units * 2) !== 0) units += 1;
			if (units === 0) return "";
			try {
				return STRICT_UTF16LE.decode(bytes.subarray(0, units * 2));
			} catch {
				return null;
			}
		};
		propertySlot = (header, { offset, bytes }) => {
			const text = utf16Text(header.subarray(offset, offset + bytes));
			if (text === "") return {
				offset,
				state: "empty",
				text: null
			};
			return text === null ? {
				offset,
				state: "malformed",
				text: null
			} : {
				offset,
				state: "declared",
				text
			};
		};
		parseMqlProgramHeader = (bytes, fileSize) => {
			const container = mqlProgramContainer(bytes);
			if (container === undefined) throw unrecognizedInput(MQL_PROGRAM_FORMAT, "EX4 or EX5 magic is absent.", {
				offset: 0,
				field: "magic"
			});
			if (fileSize < 744 || bytes.length < 744) throw truncatedInput(MQL_PROGRAM_FORMAT, `${container.toUpperCase()} header needs ${String(744)} bytes; the file has ${String(fileSize)}.`, {
				offset: 0,
				field: "header",
				extent: {
					availableBytes: fileSize,
					requiredBytes: 744
				}
			});
			const data = reader(bytes);
			const unknownFields = UNKNOWN_FIELDS.flatMap(([offset, width]) => {
				const value = width === 2 ? data.u16(offset) : data.u32(offset);
				return value === 0 ? [] : [{
					offset,
					width,
					value
				}];
			});
			return {
				container,
				programTypeCode: data.u8(3),
				build: data.u16(6),
				properties: {
					copyright: propertySlot(bytes, PROPERTY_SLOTS.copyright),
					link: propertySlot(bytes, PROPERTY_SLOTS.link),
					version: propertySlot(bytes, PROPERTY_SLOTS.version)
				},
				resourceCount: data.u32(20),
				resourceTableOffset: data.u32(24),
				resourceSectionBytes: data.u32(28),
				unknownFields
			};
		};
		mqlProgramResourceTableRange = (header, fileSize) => {
			const { resourceCount: count, resourceTableOffset: offset } = header;
			const label = header.container.toUpperCase();
			if (count === 0) return undefined;
			if (count > 65536) throw new ParseFailureError({
				kind: "limit",
				format: MQL_PROGRAM_FORMAT,
				detail: `${label} declares ${String(count)} resources, above the ${String(MQL_PROGRAM_MAX_RESOURCES)}-record allowance. This release has no runtime override.`,
				offset: 20,
				field: "resource_count",
				limit: {
					name: MQL_PROGRAM_RESOURCES_LIMIT,
					maximum: MQL_PROGRAM_MAX_RESOURCES,
					required: count
				}
			});
			const length = count * 156;
			if (offset < 744) throw malformedInput(MQL_PROGRAM_FORMAT, `${label} resource table offset 0x${offset.toString(16)} is inside the ${String(744)}-byte header.`, {
				offset: 24,
				field: "resource_table_offset"
			});
			if (offset + length > fileSize) throw truncatedInput(MQL_PROGRAM_FORMAT, `${label} resource table of ${String(count)} records at 0x${offset.toString(16)} ends past the ${String(fileSize)}-byte file.`, {
				offset,
				field: "resource_table",
				extent: {
					availableBytes: fileSize,
					requiredBytes: offset + length
				}
			});
			if (offset + header.resourceSectionBytes !== fileSize) throw malformedInput(MQL_PROGRAM_FORMAT, `${label} resource section of ${String(header.resourceSectionBytes)} bytes at 0x${offset.toString(16)} does not end at the ${String(fileSize)}-byte file end.`, {
				offset: 28,
				field: "resource_section_bytes"
			});
			return {
				offset,
				length
			};
		};
		resourcePath = (index) => `resources/${String(index).padStart(4, "0")}.stored`;
		parseMqlProgramLayout = (header, table, fileSize) => {
			const label = header.container.toUpperCase();
			const limitations = [];
			const regions = [];
			const tableOffset = table === undefined ? undefined : header.resourceTableOffset;
			if (table === undefined && (header.resourceTableOffset !== 0 || header.resourceSectionBytes !== 0)) limitations.push(`${label} declares no resources but a resource table offset of 0x${header.resourceTableOffset.toString(16)} and a section of ${String(header.resourceSectionBytes)} bytes; the body is reported to the end of the file.`);
			const bodyEnd = tableOffset ?? fileSize;
			const body = {
				offset: 744,
				length: bodyEnd - 744
			};
			if (body.length > 0) regions.push({
				path: "body.stored",
				...body,
				metadata: {
					kind: "mql-program-entry",
					role: "body",
					table_index: null,
					name: null,
					resource_kind: null,
					record_index: null,
					unpacked_size: null
				}
			});
			if (table !== undefined && tableOffset !== undefined) {
				const data = reader(table);
				const payloadStart = tableOffset + table.length;
				const payloadBytes = fileSize - payloadStart;
				for (let index = 0; index < header.resourceCount; index += 1) {
					const record = index * 156;
					const payloadOffset = data.u32(record);
					const unpackedSize = data.u32(record + 4);
					const storedSize = data.u32(record + 8);
					const name = utf16Text(table.subarray(record + RECORD_NAME_OFFSET, record + RECORD_NAME_OFFSET + RECORD_NAME_BYTES));
					if (name === null) limitations.push(`${label} resource record ${String(index)} name is not well-formed UTF-16LE.`);
					if (payloadOffset + storedSize > payloadBytes) {
						limitations.push(`${label} resource record ${String(index)} payload of ${String(storedSize)} bytes at payload offset ${String(payloadOffset)} ends past the ${String(payloadBytes)}-byte payload area; it is omitted.`);
						continue;
					}
					regions.push({
						path: resourcePath(index),
						offset: payloadStart + payloadOffset,
						length: storedSize,
						metadata: {
							kind: "mql-program-entry",
							role: "resource",
							table_index: index,
							name,
							resource_kind: data.u32(record + 12),
							record_index: data.u32(record + 16),
							unpacked_size: unpackedSize
						}
					});
				}
			}
			return {
				metadata: {
					kind: "mql-program",
					container: header.container,
					program_type: PROGRAM_TYPES[header.container][header.programTypeCode] ?? "unknown",
					program_type_code: header.programTypeCode,
					build: header.build,
					properties: header.properties,
					body,
					resource_count: header.resourceCount,
					resource_section: tableOffset === undefined ? null : {
						offset: tableOffset,
						length: header.resourceSectionBytes
					},
					unknown_header_fields: header.unknownFields
				},
				regions,
				limitations
			};
		};
	})))();
}

// dist/domain/switchExecutable.js
var NSO_HEADER_SIZE, NRO_HEADER_SIZE, NRO_ASSET_HEADER_SIZE, NRO_MAGIC_OFFSET, SWITCH_SEGMENT_NAMES, NSO_KNOWN_FLAGS, fail, ascii, hasNsoMagic, hasNroMagic, readSwitchHeader, extent, parseNsoHeader, SWITCH_TEXT_PREFIX_SIZE, MOD0_MAGIC, parseTextMod0Offset, nroMod0MagicExtent, hasMod0Magic, nroFileRange, parseNroHeader, parseNroAssetSection;
function init_switchExecutable() {
	return (init_switchExecutable = __esmMin((() => {
		init_binaryContainer();
		init_parseFailure();
		init_result();
		NSO_HEADER_SIZE = 256;
		NRO_HEADER_SIZE = 128;
		NRO_ASSET_HEADER_SIZE = 56;
		NRO_MAGIC_OFFSET = 16;
		SWITCH_SEGMENT_NAMES = [
			"text",
			"rodata",
			"data"
		];
		NSO_KNOWN_FLAGS = 63;
		fail = (failure) => err(new ParseFailureError(failure));
		ascii = (bytes, offset, magic) => bytes.length >= offset + magic.length && bytes.toString("latin1", offset, offset + magic.length) === magic;
		hasNsoMagic = (prefix) => ascii(prefix, 0, "NSO0");
		hasNroMagic = (prefix) => ascii(prefix, NRO_MAGIC_OFFSET, "NRO0");
		readSwitchHeader = (bytes, fileSize, format) => {
			const label = format.toUpperCase();
			if (!(format === "nso" ? hasNsoMagic(bytes) : hasNroMagic(bytes))) return fail({
				kind: "malformed",
				format,
				detail: `${label} magic ${label}0 is missing`,
				offset: format === "nso" ? 0 : NRO_MAGIC_OFFSET,
				field: "magic"
			});
			const requiredBytes = format === "nso" ? 256 : 128;
			if (bytes.length < requiredBytes || fileSize < requiredBytes) {
				const availableBytes = Math.min(bytes.length, fileSize);
				return fail({
					kind: "truncated",
					format,
					detail: `${label} header is truncated: ${String(availableBytes)} of ${String(requiredBytes)} bytes`,
					offset: 0,
					field: "header",
					extent: {
						availableBytes,
						requiredBytes
					}
				});
			}
			return ok(new BinaryReader$1(bytes, true, format));
		};
		extent = (reader, at) => ({
			offset: reader.u32(at),
			size: reader.u32(at + 4)
		});
		parseNsoHeader = (bytes, fileSize) => {
			const header = readSwitchHeader(bytes, fileSize, "nso");
			if (!header.ok) return header;
			const reader = header.value;
			const flags = reader.u32(12);
			const segments = SWITCH_SEGMENT_NAMES.map((name, index) => {
				const at = 16 + index * 16;
				const compressed = (flags & 1 << index) !== 0;
				const size = reader.u32(at + 8);
				const fileOffset = reader.u32(at);
				const stored = compressed ? reader.u32(96 + index * 4) : size;
				return {
					name,
					fileOffset,
					memoryOffset: reader.u32(at + 4),
					size,
					fileSize: stored,
					compressed,
					hashChecked: (flags & 1 << index + 3) !== 0,
					sha256: bytes.toString("hex", 160 + index * 32, 192 + index * 32),
					truncated: fileOffset + stored > fileSize
				};
			});
			for (const [index, segment] of segments.entries()) if (segment.fileOffset < 256 && segment.fileSize > 0) return fail({
				kind: "malformed",
				format: "nso",
				detail: `NSO ${segment.name} segment offset ${String(segment.fileOffset)} overlaps the header`,
				offset: 16 + index * 16,
				field: `${segment.name}_segment.file_offset`
			});
			return ok({
				format: "nso",
				version: reader.u32(4),
				flags,
				unknownFlags: (flags & ~NSO_KNOWN_FLAGS) >>> 0,
				moduleId: bytes.toString("hex", 64, 96),
				bssSize: reader.u32(60),
				embedded: extent(reader, 136),
				dynstr: extent(reader, 144),
				dynsym: extent(reader, 152),
				segments
			});
		};
		SWITCH_TEXT_PREFIX_SIZE = 8;
		MOD0_MAGIC = "MOD0";
		parseTextMod0Offset = (textPrefix) => textPrefix.length < 8 ? null : new BinaryReader$1(textPrefix, true, "nso").u32(4);
		nroMod0MagicExtent = (header, fileSize) => header.mod0Offset + MOD0_MAGIC.length <= fileSize ? {
			offset: header.mod0Offset,
			size: MOD0_MAGIC.length
		} : undefined;
		hasMod0Magic = (bytes) => ascii(bytes, 0, MOD0_MAGIC);
		nroFileRange = (name, fileOffset, size, fileSize) => ({
			name,
			fileOffset,
			size,
			truncated: fileOffset + size > fileSize
		});
		parseNroHeader = (bytes, fileSize) => {
			const header = readSwitchHeader(bytes, fileSize, "nro");
			if (!header.ok) return header;
			const reader = header.value;
			const size = reader.u32(24);
			if (size < 128) return fail({
				kind: "malformed",
				format: "nro",
				detail: `NRO declares size ${String(size)}, smaller than its ${String(128)}-byte header`,
				offset: 24,
				field: "size"
			});
			const segments = SWITCH_SEGMENT_NAMES.map((name, index) => {
				const at = 32 + index * 8;
				return nroFileRange(name, reader.u32(at), reader.u32(at + 4), fileSize);
			});
			for (const [index, segment] of segments.entries()) if (segment.fileOffset + segment.size > size) return fail({
				kind: "malformed",
				format: "nro",
				detail: `NRO ${segment.name} segment ends at ${String(segment.fileOffset + segment.size)}, past the declared image size ${String(size)}`,
				offset: 32 + index * 8,
				field: `${segment.name}_segment`
			});
			return ok({
				format: "nro",
				version: reader.u32(20),
				flags: reader.u32(28),
				size,
				mod0Offset: reader.u32(4),
				moduleId: bytes.toString("hex", 64, 96),
				bssSize: reader.u32(56),
				embedded: extent(reader, 104),
				dynstr: extent(reader, 112),
				dynsym: extent(reader, 120),
				segments
			});
		};
		parseNroAssetSection = (bytes, offset, fileSize) => {
			if (!ascii(bytes, 0, "ASET")) return ok(undefined);
			if (bytes.length < 56) return fail({
				kind: "truncated",
				format: "nro",
				detail: `NRO asset header is truncated: ${String(bytes.length)} of ${String(56)} bytes`,
				offset,
				field: "asset_header",
				extent: {
					availableBytes: bytes.length,
					requiredBytes: 56
				}
			});
			const reader = new BinaryReader$1(bytes, true, "nro");
			const assets = [];
			const rejected = [];
			const names = [
				"icon",
				"nacp",
				"romfs"
			];
			for (const [index, name] of names.entries()) {
				const at = 8 + index * 16;
				const relative = reader.word(at, 64);
				const size = reader.word(at + 8, 64);
				if (size === 0n) continue;
				if (relative < BigInt(56)) {
					rejected.push(`NRO ${name} asset starts inside the ASET header`);
					continue;
				}
				const absolute = BigInt(offset) + relative;
				if (absolute + size > BigInt(Number.MAX_SAFE_INTEGER)) {
					rejected.push(`NRO ${name} asset range exceeds a safe file offset`);
					continue;
				}
				assets.push(nroFileRange(name, Number(absolute), Number(size), fileSize));
			}
			return ok({
				offset,
				version: reader.u32(4),
				assets,
				rejected
			});
		};
	})))();
}

// dist/domain/javascript/hermesBytecode.js
var HERMES_BYTECODE_MAGIC, hasHermesBytecodeHeader;
function init_hermesBytecode() {
	return (init_hermesBytecode = __esmMin((() => {
		HERMES_BYTECODE_MAGIC = Uint8Array.of(198, 31, 188, 3, 193, 3, 25, 31);
		hasHermesBytecodeHeader = (prefix) => prefix.length >= HERMES_BYTECODE_MAGIC.length && HERMES_BYTECODE_MAGIC.every((byte, index) => prefix[index] === byte);
	})))();
}

// dist/domain/evtxArchive/evtxArchiveFormat.js
var hasEvtxHeader;
function init_evtxArchiveFormat() {
	return (init_evtxArchiveFormat = __esmMin((() => {
		hasEvtxHeader = (bytes) => bytes.length >= 8 && bytes[0] === 69 && bytes[1] === 108 && bytes[2] === 102 && bytes[3] === 70 && bytes[4] === 105 && bytes[5] === 108 && bytes[6] === 101 && bytes[7] === 0;
	})))();
}

// dist/domain/gpuAssetFormats.js
var DDS_MAGIC, GLB_MAGIC, KTX1_IDENTIFIER, KTX2_IDENTIFIER, hasDdsHeader, hasGlbHeader, hasKtx1Identifier, hasKtx2Identifier;
function init_gpuAssetFormats() {
	return (init_gpuAssetFormats = __esmMin((() => {
		init_binaryContainer();
		DDS_MAGIC = Buffer.from("DDS ", "latin1");
		GLB_MAGIC = Buffer.from("glTF", "latin1");
		KTX1_IDENTIFIER = Buffer.from([
			171,
			75,
			84,
			88,
			32,
			49,
			49,
			187,
			13,
			10,
			26,
			10
		]);
		KTX2_IDENTIFIER = Buffer.from([
			171,
			75,
			84,
			88,
			32,
			50,
			48,
			187,
			13,
			10,
			26,
			10
		]);
		hasDdsHeader = (prefix) => prefix.length >= 8 && matchesMagic(prefix, DDS_MAGIC) && readUint32At(prefix, 4, true) === 124;
		hasGlbHeader = (prefix) => prefix.length >= 8 && matchesMagic(prefix, GLB_MAGIC) && readUint32At(prefix, 4, true) === 2;
		hasKtx1Identifier = (prefix) => matchesMagic(prefix, KTX1_IDENTIFIER);
		hasKtx2Identifier = (prefix) => matchesMagic(prefix, KTX2_IDENTIFIER);
	})))();
}

// dist/domain/mediaAssetFormats.js
var OGG_CAPTURE, OPUS_HEAD, RIFF_MAGIC, WAVE_MAGIC, BINK2_MAGIC, WAVE_FORMAT_XMA2, VK_PIPELINE_CACHE_HEADER_VERSION_ONE, VK_PIPELINE_CACHE_HEADER_SIZE, hasOggOpusHeader, RIFF_XMA2_SIGNATURE_BYTES, hasRiffXma2Header, hasBink2Header, hasVulkanPipelineCacheHeader;
function init_mediaAssetFormats() {
	return (init_mediaAssetFormats = __esmMin((() => {
		init_binaryContainer();
		OGG_CAPTURE = Buffer.from("OggS", "latin1");
		OPUS_HEAD = Buffer.from("OpusHead", "latin1");
		RIFF_MAGIC = Buffer.from("RIFF", "latin1");
		WAVE_MAGIC = Buffer.from("WAVE", "latin1");
		BINK2_MAGIC = Buffer.from("KB2", "latin1");
		WAVE_FORMAT_XMA2 = 358;
		VK_PIPELINE_CACHE_HEADER_VERSION_ONE = 1;
		VK_PIPELINE_CACHE_HEADER_SIZE = 32;
		hasOggOpusHeader = (prefix) => {
			if (!matchesMagic(prefix, OGG_CAPTURE) || prefix.length < 28) return false;
			if (prefix[4] !== 0) return false;
			const segments = prefix[26];
			if (segments === undefined || prefix.length < 27 + segments) return false;
			let packet = 0;
			for (let index = 0; index < segments; index++) {
				const size = prefix[27 + index];
				if (size === undefined) return false;
				packet += size;
				if (size < 255) break;
			}
			const dataAt = 27 + segments;
			return prefix.length >= dataAt + OPUS_HEAD.length && matchesMagic(prefix.subarray(dataAt), OPUS_HEAD) && packet >= OPUS_HEAD.length;
		};
		RIFF_XMA2_SIGNATURE_BYTES = 22;
		hasRiffXma2Header = (prefix) => {
			if (!matchesMagic(prefix, RIFF_MAGIC)) return false;
			if (prefix.length < RIFF_XMA2_SIGNATURE_BYTES) return false;
			if (!matchesMagic(prefix.subarray(8), WAVE_MAGIC)) return false;
			if (prefix[12] !== 102 || prefix[13] !== 109 || prefix[14] !== 116 || prefix[15] !== 32) return false;
			if (readUint32At(prefix, 16, true) < 16) return false;
			return readUint16At(prefix, 20, true) === 358;
		};
		hasBink2Header = (prefix) => {
			const revision = prefix[3];
			return matchesMagic(prefix, BINK2_MAGIC) && revision !== undefined && revision >= 97 && revision <= 122;
		};
		hasVulkanPipelineCacheHeader = (prefix) => prefix.length >= 8 && readUint32At(prefix, 0, true) === 32 && readUint32At(prefix, 4, true) === 1;
	})))();
}

// dist/domain/wxapkgFormat.js
var WXAPKG_FIRST_MARK, WXAPKG_LAST_MARK, WXAPKG_HEADER_BYTES, WXAPKG_MIN_ROW_BYTES, WXAPKG_MEMBER_COUNT_BYTES, WXAPKG_ENCRYPTED_MAGIC, hasWxapkgEncryptedMagic, hasWxapkgHeader, readWxapkgHeaderFacts, spanEnd, indexLayout, resolveWxapkgIndexLayouts, memberFitsIndex, admitWxapkgMemberExtents;
function init_wxapkgFormat() {
	return (init_wxapkgFormat = __esmMin((() => {
		init_binaryContainer();
		init_result();
		WXAPKG_FIRST_MARK = 190;
		WXAPKG_LAST_MARK = 237;
		WXAPKG_HEADER_BYTES = 18;
		WXAPKG_MIN_ROW_BYTES = 12;
		WXAPKG_MEMBER_COUNT_BYTES = 4;
		WXAPKG_ENCRYPTED_MAGIC = Buffer.from("V1MMWX", "latin1");
		hasWxapkgEncryptedMagic = (bytes) => bytes.length >= WXAPKG_ENCRYPTED_MAGIC.length && Buffer.from(bytes.buffer, bytes.byteOffset, WXAPKG_ENCRYPTED_MAGIC.length).equals(WXAPKG_ENCRYPTED_MAGIC);
		hasWxapkgHeader = (bytes) => bytes.length >= 18 && bytes[0] === 190 && bytes[13] === 237;
		readWxapkgHeaderFacts = (bytes) => {
			if (!hasWxapkgHeader(bytes)) return undefined;
			const reader = BinaryReader$1.fromView(bytes, false, "wxapkg");
			const info = reader.u32(1);
			const indexLength = reader.u32(5);
			const dataLength = reader.u32(9);
			const fileCount = reader.u32(14);
			if (fileCount === 0 || indexLength < fileCount * 12) return undefined;
			return {
				info,
				indexLength,
				dataLength,
				fileCount
			};
		};
		spanEnd = (start, length) => {
			if (!Number.isSafeInteger(start) || !Number.isSafeInteger(length) || length < 0) return undefined;
			const end = start + length;
			return Number.isSafeInteger(end) ? end : undefined;
		};
		indexLayout = (facts, fileSize, includedCountBytes) => {
			if (!Number.isSafeInteger(facts.indexLength) || !Number.isSafeInteger(facts.fileCount) || facts.fileCount < 0 || facts.indexLength < includedCountBytes) return "too-small";
			const tableBytes = facts.indexLength - includedCountBytes;
			if (tableBytes < facts.fileCount * 12) return "too-small";
			const dataStart = spanEnd(18, tableBytes);
			if (dataStart === undefined || dataStart > fileSize) return "index-outside";
			const dataEnd = spanEnd(dataStart, facts.dataLength);
			if (dataEnd === undefined || dataEnd > fileSize) return "data-outside";
			return {
				tableStart: 18,
				tableBytes,
				dataStart,
				dataEnd
			};
		};
		resolveWxapkgIndexLayouts = (facts, fileSize) => {
			if (!Number.isSafeInteger(fileSize) || fileSize < 0) return err({ _tag: "IndexExceedsFile" });
			const described = [WXAPKG_MEMBER_COUNT_BYTES, 0].map((included) => indexLayout(facts, fileSize, included));
			const admissible = described.filter((layout) => typeof layout !== "string");
			if (admissible.length === 0) return err({ _tag: described.some((layout) => layout === "data-outside") ? "DataRegionExceedsFile" : "IndexExceedsFile" });
			return ok(admissible);
		};
		memberFitsIndex = (layout, member) => {
			const extentEnd = member.offset + member.size;
			return member.offset >= layout.dataStart && extentEnd <= layout.dataEnd && extentEnd >= member.offset;
		};
		admitWxapkgMemberExtents = (layouts, consumedRowBytes, members) => {
			const candidates = layouts.filter((layout) => layout.tableBytes >= consumedRowBytes);
			if (candidates.length === 0) return err({ _tag: "TruncatedRows" });
			if (candidates.some((layout) => members.every((member) => memberFitsIndex(layout, member)))) return ok(undefined);
			const outside = members.find((member) => candidates.every((layout) => !memberFitsIndex(layout, member)));
			return outside !== undefined ? err({
				_tag: "MemberOutsideDataRegion",
				member: outside
			}) : err({ _tag: "ConflictingMemberExtents" });
		};
	})))();
}

// dist/domain/swfSignature.js
var swfSignature;
function init_swfSignature() {
	return (init_swfSignature = __esmMin((() => {
		swfSignature = (bytes) => {
			if (bytes[1] !== 87 || bytes[2] !== 83) return undefined;
			switch (bytes[0]) {
				case 70: return "FWS";
				case 67: return "CWS";
				case 90: return "ZWS";
				default: return undefined;
			}
		};
	})))();
}

// dist/domain/artifactFormatRecognition.js
var STANDALONE_ARTIFACT_FORMATS, isStandaloneArtifactFormat, when, whenClaimed, megaDriveLayout, hasLabviewRsrcHeader, ARTIFACT_FORMAT_RECOGNIZERS, recognizeArtifactFormat, recognizeBoundedArtifactFormat, recognizesArtifactPrefix;
function init_artifactFormatRecognition() {
	return (init_artifactFormatRecognition = __esmMin((() => {
		init_baml();
		init_labviewArtifact();
		init_androidBootImageFormat();
		init_androidDtboFormat();
		init_appleArchiveFormat();
		init_image4();
		init_dfuse();
		init_espImage();
		init_fitImage();
		init_mcuboot();
		init_hexRecords();
		init_uf2();
		init_godotPckFormat();
		init_inesContainer();
		init_megaDriveRom();
		init_gameBoyRomHeader();
		init_gbaRomHeader();
		init_n64Rom();
		init_psxExe();
		init_luaBytecode();
		init_ndsRom();
		init_iso9660Structures();
		init_androidOtaPayload();
		init_androidVbmeta();
		init_androidSuperImage();
		init_androidSparseImage();
		init_ubiImage();
		init_romfs();
		init_binaryTarget();
		init_qualcommMbnImage();
		init_uimageFormat();
		init_amigaHunk();
		init_bfltExecutable();
		init_mqlProgram();
		init_switchExecutable();
		init_unityfsFormat();
		init_ntfsMft();
		init_systemdJournal();
		init_auditdLog();
		init_kubernetesAuditEventProbe();
		init_windowsShortcutHeader();
		init_binaryContainer();
		init_devicetreeHeader();
		init_espNvsParser();
		init_arFormat();
		init_dotnetResources();
		init_debPackage();
		init_hermesBytecode();
		init_pythonBytecodeIdentity();
		init_evtxArchiveFormat();
		init_sqliteFormat();
		init_tarFormat();
		init_gpuAssetFormats();
		init_mediaAssetFormats();
		init_wxapkgFormat();
		init_swfSignature();
		init_zipPackageFormat();
		STANDALONE_ARTIFACT_FORMATS = [
			"evtx",
			"sqlite",
			"windows-shortcut",
			"python-pyc",
			"baml",
			"devicetree",
			"esp-nvs",
			"deb",
			"labview-rsrc"
		];
		isStandaloneArtifactFormat = (format) => STANDALONE_ARTIFACT_FORMATS.includes(format);
		when = (format, claims) => ({ prefix }) => claims(prefix) ? {
			state: "recognized",
			format
		} : undefined;
		whenClaimed = (format, recognize) => ({ prefix, fileSize }) => {
			const claim = recognize(prefix, fileSize);
			if (claim === undefined) return undefined;
			return claim.state === "recognized" ? {
				state: "recognized",
				format
			} : {
				state: "refused",
				format,
				reason: claim.reason
			};
		};
		megaDriveLayout = (prefix, fileSize) => claimsExecutableHeader(prefix, fileSize) ? undefined : recognizeMegaDriveRom(prefix, fileSize);
		hasLabviewRsrcHeader = (prefix) => prefix.length >= "RSRC\r\n".length && prefix.subarray(0, "RSRC\r\n".length).toString("latin1") === "RSRC\r\n";
		ARTIFACT_FORMAT_RECOGNIZERS = [
			({ prefix, fileSize }) => {
				if (nesContainerFormat(prefix) === undefined) return undefined;
				const layout = parseInesLayout(prefix, fileSize);
				return layout.ok ? {
					state: "recognized",
					format: "ines"
				} : {
					state: "refused",
					format: "ines",
					reason: layout.error.detail
				};
			},
			whenClaimed("n64-rom", n64RomRecognition),
			whenClaimed("psx-exe", psxExeRecognition),
			when("zip", hasZipSignature),
			({ prefix }) => recognizeTarPrefix(prefix) === undefined ? undefined : {
				state: "recognized",
				format: "tar"
			},
			when("godot-pck", hasGodotPckHeader),
			when("unityfs", hasUnityFsHeader),
			when("wxapkg", (prefix) => hasWxapkgEncryptedMagic(prefix) || hasWxapkgHeader(prefix)),
			when("apple-img4", hasImage4Prefix),
			when("mql-program", hasMqlProgramMagic),
			when("romfs", hasRomfsMagic),
			({ prefix }) => {
				const reason = tarHeaderRefusal(prefix);
				return reason === undefined ? undefined : {
					state: "refused",
					format: "tar",
					reason
				};
			},
			when("dds", hasDdsHeader),
			when("glb", hasGlbHeader),
			when("ktx", hasKtx1Identifier),
			when("ktx2", hasKtx2Identifier),
			when("ogg-opus", hasOggOpusHeader),
			when("riff-xma2", hasRiffXma2Header),
			when("bink2", hasBink2Header),
			when("vulkan-pipeline-cache", hasVulkanPipelineCacheHeader),
			when("uimage", hasUImageMagic),
			({ prefix }) => {
				const mcuboot = recognizeMcubootPrefix(prefix);
				if (mcuboot === undefined) return undefined;
				return mcuboot === "mcuboot" ? {
					state: "recognized",
					format: "mcuboot"
				} : {
					state: "refused",
					format: "mcuboot",
					reason: MCUBOOT_V1_REFUSAL
				};
			},
			when("nso", hasNsoMagic),
			when("nro", hasNroMagic),
			when("android-boot-image", hasAndroidBootImageMagic),
			when("android-dtbo", hasAndroidDtboMagic),
			when("android-vbmeta", hasAndroidVbmetaMagic),
			whenClaimed("android-ota-payload", recognizeAndroidOtaPayload),
			whenClaimed("ubi-image", recognizeUbiImage),
			whenClaimed("android-sparse-image", recognizeAndroidSparseImage),
			({ prefix }) => {
				const format = detectHexRecordEncoding(prefix);
				return format === undefined ? undefined : {
					state: "recognized",
					format
				};
			},
			when("uf2", hasUf2Block),
			({ prefix, fileSize }) => {
				const claim = amigaHunkPrefixDecision(prefix, fileSize);
				if (claim === undefined) return undefined;
				return claim.state === "recognized" ? {
					state: "recognized",
					format: "amiga-hunk"
				} : {
					state: "needs-input",
					format: "amiga-hunk",
					neededPrefixBytes: claim.bytes
				};
			},
			when("bflt", hasBfltMagic),
			({ prefix, suffix, fileSize }) => {
				if (!hasDfuSePrefix(prefix)) return undefined;
				if (suffix === undefined) return {
					state: "needs-input",
					format: "dfuse"
				};
				return isDfuSeFile(prefix, suffix, fileSize) ? {
					state: "recognized",
					format: "dfuse"
				} : undefined;
			},
			({ prefix, fileSize, iso9660Descriptor }) => {
				if (fileSize < 32775) return undefined;
				const end = ISO9660_RECOGNITION_BYTES;
				const descriptor = iso9660Descriptor ?? (prefix.length >= end ? prefix.subarray(32768, end) : undefined);
				if (descriptor === undefined) return {
					state: "needs-input",
					format: "iso9660"
				};
				return hasIso9660Signature(descriptor) ? {
					state: "recognized",
					format: "iso9660"
				} : undefined;
			},
			({ prefix, fileSize }) => megaDriveLayout(prefix, fileSize) === "smd" ? {
				state: "recognized",
				format: "mega-drive-rom"
			} : undefined,
			({ espFlashLayout }) => espFlashLayout === undefined ? {
				state: "needs-input",
				format: "esp-flash-image"
			} : espFlashLayout ? {
				state: "recognized",
				format: "esp-flash-image"
			} : undefined,
			({ prefix, fileSize }) => {
				const esp = recognizeEspImage(prefix, fileSize);
				if (esp === undefined) return undefined;
				return esp === "esp-image" ? {
					state: "recognized",
					format: "esp-image"
				} : {
					state: "refused",
					format: "esp-image",
					reason: ESP8266_REFUSAL
				};
			},
			when("fit", hasFitImagesNode),
			when("swf", (prefix) => swfSignature(prefix) !== undefined),
			when("ntfs-mft", hasMftFileRecordHeader),
			when("systemd-journal", hasSystemdJournalHeader),
			when("auditd-log", hasAuditdLogRecord),
			({ prefix, fileSize, kubernetesAuditEvent }) => {
				if (kubernetesAuditEvent === undefined && kubernetesAuditNeedsMore(prefix, fileSize)) return {
					state: "needs-input",
					format: "kubernetes-audit-log"
				};
				return kubernetesAuditEvent ?? hasKubernetesAuditEvent(prefix, fileSize) ? {
					state: "recognized",
					format: "kubernetes-audit-log"
				} : undefined;
			},
			when("evtx", hasEvtxHeader),
			when("sqlite", hasSqliteHeader),
			when("hermes-bytecode", hasHermesBytecodeHeader),
			when("windows-shortcut", hasWindowsShortcutHeader),
			when("deb", hasDebPackageHeader),
			when("ar", (prefix) => arArchiveKind(prefix) !== undefined),
			when("dotnet-resources", hasDotnetResourcesHeader),
			({ prefix, fileSize }) => hasEspNvsHeader(prefix, fileSize) ? {
				state: "recognized",
				format: "esp-nvs"
			} : undefined,
			when("baml", hasBamlHeader),
			when("lua-bytecode", hasLuaBytecodeHeader),
			when("python-pyc", (prefix) => {
				const observed = observePythonBytecodePrefix(prefix);
				return observed.state === "framed" && observed.identity !== null;
			}),
			({ prefix }) => {
				if (!hasDevicetreeMagic(prefix)) return undefined;
				try {
					readDevicetreeHeader(prefix);
				} catch (cause) {
					if (!(cause instanceof BinaryFormatFailure)) throw cause;
					return {
						state: "refused",
						format: "devicetree",
						reason: cause.message
					};
				}
				return {
					state: "recognized",
					format: "devicetree"
				};
			},
			when("labview-rsrc", hasLabviewRsrcHeader),
			when("plist", hasBinaryPlistSignature),
			({ prefix, fileSize }) => megaDriveLayout(prefix, fileSize) === "plain" ? {
				state: "recognized",
				format: "mega-drive-rom"
			} : undefined,
			({ prefix, fileSize }) => hasAndroidSuperGeometry(prefix) && !claimsExecutableHeader(prefix, fileSize) ? {
				state: "recognized",
				format: "android-super-image"
			} : undefined,
			whenClaimed("game-boy-rom", gameBoyRomRecognition),
			whenClaimed("gba-rom", gbaRomRecognition),
			when("nds", hasNdsHeader),
			({ prefix, fileSize }) => !claimsExecutableHeader(prefix, fileSize) && hasQualcommMbnHeader(prefix, fileSize) ? {
				state: "recognized",
				format: "qualcomm-mbn"
			} : undefined
		];
		recognizeArtifactFormat = (input, from = 0) => {
			for (let index = from; index < ARTIFACT_FORMAT_RECOGNIZERS.length; index++) {
				const recognition = ARTIFACT_FORMAT_RECOGNIZERS[index](input);
				if (recognition !== undefined) return {
					...recognition,
					index
				};
			}
			return undefined;
		};
		recognizeBoundedArtifactFormat = (input) => {
			for (let recognition = recognizeArtifactFormat(input); recognition !== undefined; recognition = recognizeArtifactFormat(input, recognition.index + 1)) {
				if (recognition.state === "recognized" && recognition.format !== "esp-flash-image") return recognition.format;
			}
			return input.xmlPlistSignature ? "plist" : undefined;
		};
		recognizesArtifactPrefix = (prefix, fileSize) => {
			const input = {
				prefix,
				fileSize
			};
			for (let recognition = recognizeArtifactFormat(input); recognition !== undefined; recognition = recognizeArtifactFormat(input, recognition.index + 1)) if (recognition.state === "recognized") return true;
			return false;
		};
	})))();
}

export { AMIGA_HUNK_HUNK_LIMIT, AMIGA_HUNK_MAX_FILE_BYTES, AMIGA_HUNK_RELOCATION_LIMIT, AMIGA_HUNK_RELOCATION_RECORD_LIMIT, AMIGA_HUNK_SYMBOL_LIMIT, ANDROID_BOOT_MAGIC, ANDROID_DTBO_FORMAT, ANDROID_DTBO_LIMITS, ANDROID_OTA_PAYLOAD_LIMITATIONS, ANDROID_SPARSE_FIXED_LIMITS, ANDROID_SPARSE_IMAGE_LIMITATIONS, ANDROID_SUPER_FORMAT, ANDROID_SUPER_INVENTORY_SCOPE, ANDROID_SUPER_RECOGNITION_BYTES, ANDROID_VBMETA_LIMIT_SETTINGS, AndroidSparseImageAccumulator, GAME_BOY_FORMAT, GBA_FORMAT, HEX_RECORD_ENCODING_LABELS, ISO9660_DESCRIPTOR_OFFSET, ISO9660_FORMAT, ISO9660_LIMITS, ISO9660_MINIMUM_IMAGE_BYTES, ISO9660_RECOGNITION_BYTES, ISO9660_SECTOR_BYTES, ISO9660_STANDARD_IDENTIFIER, MEGA_DRIVE_MAX_ROM_BYTES, MQL_PROGRAM_RESOURCES_LIMIT, N64_CHECKSUM_END, N64_FORMAT, N64_MAX_ROM_BYTES, N64_ROM_BYTES_LIMIT, OPUS_HEAD, PSX_EXE_FORMAT, PSX_EXE_HEADER_BYTES, ROMFS_DIRECTORY_DEPTH_LIMIT, ROMFS_FORMAT, ROMFS_NAME_BYTES_LIMIT, ROMFS_PATH_BYTES_LIMIT, ROMFS_SYMLINK_TARGET_BYTES_LIMIT, ROMFS_VISITED_ENTRIES_LIMIT, UBI_IMAGE_LIMITATIONS, UBI_PEB_COUNT_LIMIT, VENDOR_BOOT_MAGIC, addGameBoyGlobalChecksum, admitIso9660Extent, admitWxapkgMemberExtents, amigaHunkEntryMetadata, amigaHunkMetadata, amigaHunkPrefixDecision, amigaHunkPrefixGrowth, androidOtaDistinctOperationDataBytes, androidOtaExtractRefusalError, androidOtaExtractRefusalLimitation, androidSparseDeclaredExpandedBytes, androidVbmetaImageExtent, assertIso9660Volume, createBfltDecoder, createBufferedRegionDecoder, createDfuSeDecoder, createHexRecordDecoder, createMegaDriveRomDecoder, createUf2Decoder, decodeIso9660VolumeDate, extentOf, gameBoyRomRegions, gbaRomRegions, hasDfuSePrefix, hasEvtxHeader, hasMod0Magic, hasWxapkgEncryptedMagic, init_amigaHunk, init_androidBootImageFormat, init_androidDtboFormat, init_androidOtaPayload, init_androidSparseImage, init_androidSuperImage, init_androidSuperTables, init_androidVbmeta, init_artifactFormatRecognition, init_bfltExecutable, init_dfuse, init_evtxArchiveFormat, init_gameBoyRomHeader, init_gbaRomHeader, init_hexRecords, init_iso9660Dates, init_iso9660Structures, init_mediaAssetFormats, init_megaDriveRom, init_mqlProgram, init_n64Rom, init_psxExe, init_regionDecoder, init_romfs, init_swfSignature, init_switchExecutable, init_ubiImage, init_uf2, init_wxapkgFormat, inventoryRomfsImage, isStandaloneArtifactFormat, iso9660DirectoryIsInterleaved, iso9660DirectoryRecordAt, iso9660HalvesDisagree, iso9660LimitFailure, iso9660Malformed, mqlProgramResourceTableRange, n64ByteOrder, n64RomMemberBytes, n64RomSizeFailure, nroMod0MagicExtent, parseAmigaHunk, parseAndroidDtboEntries, parseAndroidDtboHeader, parseAndroidOtaHeader, parseAndroidOtaPayload, parseAndroidSparseChunk, parseAndroidSparseFileHeader, parseAndroidVbmeta, parseGameBoyRom, parseGbaRom, parseIso9660DirectoryExtent, parseMqlProgramHeader, parseMqlProgramLayout, parseN64Rom, parseNroAssetSection, parseNroHeader, parseNsoHeader, parsePsxExe, parseTextMod0Offset, parseUbiImage, readAndroidSuperImage, readBothEndian16, readBothEndian32, readWxapkgHeaderFacts, recognizeArtifactFormat, recognizeBoundedArtifactFormat, recognizesArtifactPrefix, reconstructAndroidOtaPartitionCooperative, resolveWxapkgIndexLayouts, swapN64Bytes, swfSignature, ubiVolumeExtractRefusalLimitation, withAndroidOtaPayloadSignature };