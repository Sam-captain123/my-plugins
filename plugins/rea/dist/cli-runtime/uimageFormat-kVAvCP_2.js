import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { decodeUtf8PreservingBomOrNull, init_strictUtf8 } from "./cliOutput-BEhRRYpR.js";
import { BinaryReader, init_binaryContainer } from "./peSectionHeader-DEa34S86.js";
import { err, init_result, ok } from "./cliBuiltinArguments-0yBMiUKC.js";
import { ESP_FLASH_SECTOR_BYTES, ESP_SIGNATURE_BLOCK_BYTES, decodeEspDescriptor, decodeEspSignatureBlock, espImageHeaderChipId, espSignatureSlot, firstUnerased, hex, init_espImageStructures, offsetText, u16, u32 } from "./espImageStructures-BlQ69Ak1.js";
import { CoverageAccumulator, init_coverageAccumulator } from "./coverageAccumulator-DgxE2Gj-.js";
import { byteToHex, init_byteToHex } from "./byteToHex-Dt4L2mVr.js";
import { createHash } from "node:crypto";
import { crc32 } from "node:zlib";

// dist/domain/firmware/espChips.js
var ESP_CHIP_TABLE_SOURCE, range, C6_H2_PAGE_SIZES, CHIPS, BY_ID, espChipForId, ESP_ROM_BOOTLOADER_OFFSETS, SIXTEEN_MIB, espSegmentLengthLimit, RESERVED_ADDRESS_LIMIT, classifyEspSegment, espPageSizedMappingAmbiguity, isMapped, pageSizedHigh;
function init_espChips() {
	return (init_espChips = __esmMin((() => {
		ESP_CHIP_TABLE_SOURCE = "ESP-IDF v6.1";
		range = (low, high) => ({
			low,
			high
		});
		C6_H2_PAGE_SIZES = [
			8192,
			16384,
			32768,
			65536
		];
		CHIPS = [
			{
				chipId: 0,
				target: "esp32",
				isa: "xtensa",
				romBootloaderOffset: 4096,
				cache32BitAddressMap: false,
				mapped: [range(0x400d0000, 0x40400000), range(0x3f400000, 0x3f800000)]
			},
			{
				chipId: 2,
				target: "esp32s2",
				isa: "xtensa",
				romBootloaderOffset: 4096,
				cache32BitAddressMap: false,
				mapped: [range(0x40080000, 0x40800000), range(0x3f000000, 0x3ff80000)]
			},
			{
				chipId: 5,
				target: "esp32c3",
				isa: "riscv",
				romBootloaderOffset: 0,
				cache32BitAddressMap: false,
				mapped: [range(0x42000000, 0x42800000), range(0x3c000000, 0x3c800000)]
			},
			{
				chipId: 9,
				target: "esp32s3",
				isa: "xtensa",
				romBootloaderOffset: 0,
				cache32BitAddressMap: true,
				mapped: [range(0x42000000, 0x44000000), range(0x3c000000, 0x3e000000)]
			},
			{
				chipId: 12,
				target: "esp32c2",
				isa: "riscv",
				romBootloaderOffset: 0,
				cache32BitAddressMap: false,
				mapped: [range(0x42000000, 0x42400000), range(0x3c000000, 0x3c400000)]
			},
			{
				chipId: 13,
				target: "esp32c6",
				isa: "riscv",
				romBootloaderOffset: 0,
				cache32BitAddressMap: false,
				mapped: [],
				pageSizedMapping: {
					low: 0x42000000,
					pageSizes: C6_H2_PAGE_SIZES
				}
			},
			{
				chipId: 16,
				target: "esp32h2",
				isa: "riscv",
				romBootloaderOffset: 0,
				cache32BitAddressMap: false,
				mapped: [],
				pageSizedMapping: {
					low: 0x42000000,
					pageSizes: C6_H2_PAGE_SIZES
				}
			},
			{
				chipId: 18,
				target: "esp32p4",
				isa: "riscv",
				romBootloaderOffset: 8192,
				cache32BitAddressMap: true,
				mapped: [range(0x40000000, 0x44000000), range(0x48000000, 0x4c000000)]
			},
			{
				chipId: 20,
				target: "esp32c61",
				isa: "riscv",
				romBootloaderOffset: 0,
				cache32BitAddressMap: true,
				mapped: [range(0x42000000, 0x44000000)]
			},
			{
				chipId: 23,
				target: "esp32c5",
				isa: "riscv",
				romBootloaderOffset: 8192,
				cache32BitAddressMap: true,
				mapped: [range(0x42000000, 0x44000000)]
			},
			{
				chipId: 25,
				target: "esp32h21",
				isa: "riscv",
				romBootloaderOffset: 0,
				cache32BitAddressMap: false,
				mapped: [range(0x42000000, 0x43000000)]
			},
			{
				chipId: 28,
				target: "esp32h4",
				isa: "riscv",
				romBootloaderOffset: 8192,
				cache32BitAddressMap: true,
				mapped: [range(0x42000000, 0x44000000)]
			},
			{
				chipId: 32,
				target: "esp32s31",
				isa: "riscv",
				romBootloaderOffset: 8192,
				cache32BitAddressMap: true,
				mapped: [range(0x40000000, 0x44000000), range(0x50000000, 0x54000000)]
			}
		];
		BY_ID = new Map(CHIPS.map((chip) => [chip.chipId, chip]));
		espChipForId = (chipId) => BY_ID.get(chipId);
		ESP_ROM_BOOTLOADER_OFFSETS = [...new Set(CHIPS.map(({ romBootloaderOffset }) => romBootloaderOffset))].sort((left, right) => left - right);
		SIXTEEN_MIB = 16777216;
		espSegmentLengthLimit = (chip) => chip.cache32BitAddressMap ? undefined : SIXTEEN_MIB;
		RESERVED_ADDRESS_LIMIT = 268435456;
		classifyEspSegment = (chip, address) => {
			if (chip === undefined) return "unknown";
			const mapped = isMapped(chip, address);
			if (mapped === undefined) return "unknown";
			if (mapped) return "mapped";
			return address < RESERVED_ADDRESS_LIMIT ? "not-loaded" : "loaded";
		};
		espPageSizedMappingAmbiguity = (chip) => {
			const paged = chip.pageSizedMapping;
			return paged === undefined ? undefined : range(pageSizedHigh(paged.low, Math.min(...paged.pageSizes)), pageSizedHigh(paged.low, Math.max(...paged.pageSizes)));
		};
		isMapped = (chip, address) => {
			if (chip.mapped.some(({ low, high }) => address >= low && address < high)) return true;
			const paged = chip.pageSizedMapping;
			if (paged === undefined || address < paged.low) return false;
			if (address < pageSizedHigh(paged.low, Math.min(...paged.pageSizes))) return true;
			return address < pageSizedHigh(paged.low, Math.max(...paged.pageSizes)) ? undefined : false;
		};
		pageSizedHigh = (low, pageSize) => low + pageSize * 256;
	})))();
}

// dist/domain/firmware/espImageFacts.js
var SIGNATURE_SLOTS, hexByte, ESP_IMAGE_LIMITATIONS, deriveEspImage, ESP8266_USUAL_LOW, ESP8266_USUAL_HIGH, ESP8266_USUAL_LENGTH, deriveEsp8266Image, imageComplete, commonHeaderFacts, headerFacts, segmentFacts, segmentLimitations, truncation, checksumFacts, digestFacts, trailingFacts;
function init_espImageFacts() {
	return (init_espImageFacts = __esmMin((() => {
		init_coverageAccumulator();
		init_espChips();
		init_espImageStructures();
		init_byteToHex();
		SIGNATURE_SLOTS = 3;
		hexByte = (value) => `0x${byteToHex(value)}`;
		ESP_IMAGE_LIMITATIONS = {
			/** What an ESP image inventory reads, and what it leaves unverified. */
			inventoryScope: "ESP image inventory reads the header-declared segments, checksum, appended SHA-256, descriptor and Secure Boot v2 signature blocks. Segment classification follows ESP-IDF v6.1 should_map and should_load for a cold boot and does not check RAM ranges; signatures are not cryptographically verified, and code is not disassembled.",
			undescribedTrailing: (bytes, ranges, firstOffset) => `${String(bytes)} bytes after the ESP image, in ${String(ranges)} range(s) from offset ${offsetText(firstOffset)}, are not described by its header, erased flash or a signature sector. They may be other flash contents, a Secure Boot v1 signature, or flash segments that esptool --ram-only-header leaves out of the segment count.`,
			unknownChip: (chipId) => `ESP image chip_id 0x${chipId.toString(16).padStart(4, "0")} is not in the ${ESP_CHIP_TABLE_SOURCE} chip table; chip, ISA and segment classification are unknown.`,
			unclassifiedPages: (target, low, high) => `${target} maps flash through 256 MMU pages of the bootloader's configured size, which the image does not record; segments from ${offsetText(low)} to ${offsetText(high)} are unclassified.`,
			segmentLengthUnaligned: (index, length) => `ESP image segment ${String(index)} length ${offsetText(length)} is not a multiple of 4; ESP-IDF rejects such an image.`,
			segmentLengthTooLarge: (index, length, limit, target) => `ESP image segment ${String(index)} length ${offsetText(length)} is ${String(limit / 1048576)} MiB or more; ESP-IDF rejects such an image for ${target}.`,
			truncatedSegment: (index, declared, offset, available) => `ESP image is truncated: segment ${String(index)} declares ${String(declared)} bytes at offset ${offsetText(offset)}, but the file holds ${String(available)}.`,
			truncatedSegmentHeaders: (declared, present) => `ESP image is truncated: the header declares ${String(declared)} segments, but the file ends before the header of segment ${String(present)}.`,
			truncatedBeforeChecksum: (offset) => `ESP image is truncated before its checksum at offset ${offsetText(offset)}.`,
			checksumMismatch: (stored, offset, computed) => `ESP image checksum ${hexByte(stored)} at offset ${offsetText(offset)} does not match the computed ${hexByte(computed)}.`,
			truncatedBeforeDigest: (offset) => `ESP image is truncated before its appended SHA-256 at offset ${offsetText(offset)}.`,
			digestMismatch: (offset) => `ESP image appended SHA-256 at offset ${offsetText(offset)} does not match the SHA-256 of the bytes before it.`,
			segmentEntryTruncated: (index, declared, available) => `ESP image segment ${String(index)} is truncated: its header declares ${String(declared)} bytes; the file holds ${String(available)}.`,
			signatureDigestMismatch: (slot, offset) => `Secure Boot v2 signature block in slot ${String(slot)} at offset ${offsetText(offset)} records an image digest that does not match the bytes before its sector.`,
			invalidSignatureSlot: (slot, offset) => `Secure Boot v2 slot ${String(slot)} at offset ${offsetText(offset)} has the 0xE7 magic but not a matching CRC32 or a complete block; it is not a valid signature block.`,
			signatureSlotsCut: (fileSize, sector) => `The file ends at ${offsetText(fileSize)} in erased flash, before the Secure Boot v2 signature slots at ${offsetText(sector)} are complete; signature blocks may be missing.`,
			signatureSectorTruncated: (sector, fileSize, sectorEnd) => `Secure Boot v2 signature sector at offset ${offsetText(sector)} is truncated: the file ends at ${offsetText(fileSize)}, before ${offsetText(sectorEnd)}.`,
			/** What an ESP8266 image inventory reads, and what it leaves unverified. */
			esp8266InventoryScope: "ESP8266 image inventory reads the 8-byte header, the header-declared segments and the checksum, as esptool v5.6.0 reads an ESP8266 image with magic 0xE9. The caller named the chip; the header does not record it. Segments are not classified: ESP-IDF's should_map and should_load describe ESP32-family bootloaders, and REA models neither the ESP8266 ROM bootloader nor a second-stage loader. Code is not disassembled.",
			esp8266SegmentLengthUnaligned: (index, length) => `ESP8266 image segment ${String(index)} length ${offsetText(length)} is not a multiple of 4; esptool does not write such a segment.`,
			esp8266SuspiciousSegment: (index, address, length) => `esptool v5.6.0 warns that ESP8266 image segment ${String(index)} is suspicious: it loads ${String(length)} bytes at ${offsetText(address)}, and esptool expects at most 65536 bytes at an address from 0x3ffe0000 through 0x40200000. A file that is not an ESP8266 image also gives such segments.`,
			esp8266UndescribedTrailing: (bytes, firstOffset) => `${String(bytes)} bytes after the ESP8266 image, from offset ${offsetText(firstOffset)}, are not described by its header or erased flash. They may be other flash contents, or the SHA-256 that esptool appends to a version 3 image.`
		};
		deriveEspImage = (observed) => {
			const limitations = [];
			const chipId = espImageHeaderChipId(observed.header);
			const chip = espChipForId(chipId);
			const first = observed.segments[0];
			const descriptor = first === undefined ? null : decodeEspDescriptor(observed.descriptorBytes, first.headerOffset + 8, limitations);
			const segments = observed.segments.map((segment) => segmentFacts(observed, segment, chip));
			limitations.push(...segmentLimitations(chipId, chip, segments));
			const truncated = truncation(observed, segments, limitations);
			const checksum = checksumFacts(observed, truncated, limitations);
			const appendedSha256 = digestFacts(observed, limitations);
			const trailing = trailingFacts(observed, limitations);
			const undescribedBytes = trailing.undescribed.reduce((total, { length }) => total + length, 0);
			const firstUndescribed = trailing.undescribed[0];
			if (firstUndescribed !== undefined) limitations.push(ESP_IMAGE_LIMITATIONS.undescribedTrailing(undescribedBytes, trailing.undescribed.length, firstUndescribed.offset));
			const coverageAccumulator = new CoverageAccumulator().recordComplete();
			if (truncated) coverageAccumulator.recordUnknown("ESP image is truncated");
			if (!imageComplete(observed)) coverageAccumulator.recordUnknown("ESP image metadata is incomplete");
			if (trailing.undescribed.length > 0) coverageAccumulator.recordUnknown("ESP image has undescribed trailing bytes");
			if (trailing.truncated) coverageAccumulator.recordUnknown("ESP image trailing signature blocks are truncated");
			return {
				metadata: {
					kind: "esp-image",
					header: headerFacts(observed.header),
					chip: chip === undefined ? null : {
						target: chip.target,
						isa: chip.isa,
						source: ESP_CHIP_TABLE_SOURCE
					},
					checksum,
					appended_sha256: appendedSha256,
					image_end: observed.imageEnd ?? null,
					signature_sector_offset: trailing.blocks.length > 0 ? observed.sectorOffset ?? null : null,
					undescribed_trailing: trailing.undescribed,
					descriptor,
					flash_dump: null
				},
				segments,
				signatureBlocks: trailing.blocks,
				coverage: coverageAccumulator.finalizeCompleteOrUnknown(),
				limitations
			};
		};
		ESP8266_USUAL_LOW = 0x3ffe0000;
		ESP8266_USUAL_HIGH = 0x40200000;
		ESP8266_USUAL_LENGTH = 65536;
		deriveEsp8266Image = (observed) => {
			const limitations = [];
			const segments = observed.segments.map((segment) => segmentFacts(observed, segment, undefined));
			for (const { metadata } of segments) {
				if (metadata.data_len % 4 !== 0) limitations.push(ESP_IMAGE_LIMITATIONS.esp8266SegmentLengthUnaligned(metadata.index, metadata.data_len));
				if (metadata.load_addr > ESP8266_USUAL_HIGH || metadata.load_addr < ESP8266_USUAL_LOW || metadata.data_len > ESP8266_USUAL_LENGTH) limitations.push(ESP_IMAGE_LIMITATIONS.esp8266SuspiciousSegment(metadata.index, metadata.load_addr, metadata.data_len));
			}
			const truncated = truncation(observed, segments, limitations);
			const checksum = checksumFacts(observed, truncated, limitations);
			const first = observed.restFirstUnerased;
			const undescribed = observed.imageEnd === undefined || first === undefined ? [] : [{
				offset: first,
				length: observed.fileSize - first
			}];
			if (first !== undefined && undescribed.length > 0) limitations.push(ESP_IMAGE_LIMITATIONS.esp8266UndescribedTrailing(observed.fileSize - first, first));
			const coverageAccumulator = new CoverageAccumulator().recordComplete();
			if (truncated) coverageAccumulator.recordUnknown("ESP8266 image is truncated");
			if (!imageComplete(observed)) coverageAccumulator.recordUnknown("ESP8266 image metadata is incomplete");
			if (undescribed.length > 0) coverageAccumulator.recordUnknown("ESP8266 image has undescribed trailing bytes");
			return {
				metadata: {
					kind: "esp8266-image",
					header: commonHeaderFacts(observed.header),
					checksum,
					image_end: observed.imageEnd ?? null,
					undescribed_trailing: undescribed
				},
				segments,
				signatureBlocks: [],
				coverage: coverageAccumulator.finalizeCompleteOrUnknown(),
				limitations
			};
		};
		imageComplete = (observed) => observed.imageEnd !== undefined;
		commonHeaderFacts = (header) => ({
			segment_count: header[1] ?? 0,
			spi_mode: header[2] ?? 0,
			spi_speed: (header[3] ?? 0) & 15,
			spi_size: (header[3] ?? 0) >> 4,
			entry_addr: u32(header, 4)
		});
		headerFacts = (header) => ({
			...commonHeaderFacts(header),
			wp_pin: header[8] ?? 0,
			spi_pin_drv: hex(header.subarray(9, 12)),
			chip_id: espImageHeaderChipId(header),
			min_chip_rev: header[14] ?? 0,
			min_chip_rev_full: u16(header, 15),
			max_chip_rev_full: u16(header, 17),
			reserved: hex(header.subarray(19, 23)),
			hash_appended: header[23] === 1
		});
		segmentFacts = (observed, segment, chip) => {
			const dataOffset = segment.headerOffset + 8;
			return {
				dataOffset,
				availableLength: Math.max(0, Math.min(segment.length, observed.observedEnd - dataOffset)),
				metadata: {
					kind: "esp-image-segment",
					index: segment.index,
					load_addr: segment.loadAddress,
					data_len: segment.length,
					header_offset: segment.headerOffset,
					classification: classifyEspSegment(chip, segment.loadAddress)
				}
			};
		};
		segmentLimitations = (chipId, chip, segments) => {
			const limitations = [];
			const ambiguity = chip === undefined ? undefined : espPageSizedMappingAmbiguity(chip);
			if (chip === undefined) limitations.push(ESP_IMAGE_LIMITATIONS.unknownChip(chipId));
			else if (ambiguity !== undefined && segments.some(({ metadata }) => metadata.classification === "unknown")) limitations.push(ESP_IMAGE_LIMITATIONS.unclassifiedPages(chip.target, ambiguity.low, ambiguity.high));
			const lengthLimit = chip === undefined ? undefined : espSegmentLengthLimit(chip);
			for (const { metadata } of segments) {
				if (metadata.data_len % 4 !== 0) limitations.push(ESP_IMAGE_LIMITATIONS.segmentLengthUnaligned(metadata.index, metadata.data_len));
				if (chip !== undefined && lengthLimit !== undefined && metadata.data_len >= lengthLimit) limitations.push(ESP_IMAGE_LIMITATIONS.segmentLengthTooLarge(metadata.index, metadata.data_len, lengthLimit, chip.target));
			}
			return limitations;
		};
		truncation = (observed, segments, limitations) => {
			const declared = observed.header[1] ?? 0;
			const short = segments.find(({ availableLength, metadata }) => availableLength < metadata.data_len);
			if (short !== undefined) {
				limitations.push(ESP_IMAGE_LIMITATIONS.truncatedSegment(short.metadata.index, short.metadata.data_len, short.dataOffset, short.availableLength));
				return true;
			}
			if (segments.length < declared) {
				limitations.push(ESP_IMAGE_LIMITATIONS.truncatedSegmentHeaders(declared, segments.length));
				return true;
			}
			return false;
		};
		checksumFacts = (observed, truncated, limitations) => {
			const offset = observed.checksumOffset ?? null;
			const computed = truncated ? null : observed.checksum;
			const stored = observed.storedChecksum ?? null;
			if (offset === null || computed === null || stored === null) {
				if (!truncated && offset !== null) limitations.push(ESP_IMAGE_LIMITATIONS.truncatedBeforeChecksum(offset));
				return {
					offset,
					stored,
					computed,
					status: "unavailable"
				};
			}
			if (stored !== computed) limitations.push(ESP_IMAGE_LIMITATIONS.checksumMismatch(stored, offset, computed));
			return {
				offset,
				stored,
				computed,
				status: stored === computed ? "valid" : "invalid"
			};
		};
		digestFacts = (observed, limitations) => {
			if (observed.header[23] !== 1) return {
				offset: null,
				stored: null,
				computed: null,
				status: "not-appended"
			};
			const offset = observed.checksumOffset === undefined ? null : observed.checksumOffset + 1;
			const computed = observed.imageSha256 ?? null;
			if (offset === null || computed === null || observed.observedEnd < offset + 32) {
				if (computed !== null && offset !== null) limitations.push(ESP_IMAGE_LIMITATIONS.truncatedBeforeDigest(offset));
				return {
					offset,
					stored: null,
					computed,
					status: "unavailable"
				};
			}
			const stored = hex(observed.storedDigest);
			if (stored !== computed) limitations.push(ESP_IMAGE_LIMITATIONS.digestMismatch(offset));
			return {
				offset,
				stored,
				computed,
				status: stored === computed ? "valid" : "invalid"
			};
		};
		trailingFacts = (observed, limitations) => {
			const { imageEnd: end, sectorOffset: sector, fileSize } = observed;
			const blocks = [];
			const undescribed = [];
			if (end === undefined || sector === undefined || fileSize <= end) return {
				blocks,
				undescribed,
				truncated: false
			};
			const add = (from, to) => {
				if (from === undefined || to <= from) return;
				const last = undescribed.at(-1);
				if (last !== undefined && last.offset + last.length === from) undescribed[undescribed.length - 1] = {
					offset: last.offset,
					length: to - last.offset
				};
				else undescribed.push({
					offset: from,
					length: to - from
				});
			};
			add(observed.gapFirstUnerased, Math.min(sector, fileSize));
			const held = observed.sector.subarray(0, Math.max(0, Math.min(ESP_FLASH_SECTOR_BYTES, fileSize - sector)));
			const slots = Array.from({ length: SIGNATURE_SLOTS }, (_, index) => {
				const from = index * ESP_SIGNATURE_BLOCK_BYTES;
				const bytes = held.subarray(from, from + ESP_SIGNATURE_BLOCK_BYTES);
				return {
					index,
					offset: sector + from,
					bytes,
					kind: bytes.length === 0 ? undefined : espSignatureSlot(bytes)
				};
			});
			for (const { index, offset, bytes, kind } of slots) {
				if (kind === "block") {
					const metadata = decodeEspSignatureBlock(bytes, index, observed.signedContent);
					blocks.push({
						offset,
						metadata
					});
					if (metadata.image_digest_matches === false) limitations.push(ESP_IMAGE_LIMITATIONS.signatureDigestMismatch(index, offset));
				} else if (kind === "other" && bytes[0] === 231) limitations.push(ESP_IMAGE_LIMITATIONS.invalidSignatureSlot(index, offset));
			}
			const sectorEnd = sector + ESP_FLASH_SECTOR_BYTES;
			const slotsEnd = sector + SIGNATURE_SLOTS * ESP_SIGNATURE_BLOCK_BYTES;
			if (blocks.length === 0) {
				add(firstUnerased(held, sector), sector + held.length);
				add(observed.restFirstUnerased, fileSize);
				if (undescribed.length > 0 || fileSize >= slotsEnd) return {
					blocks,
					undescribed,
					truncated: false
				};
				limitations.push(ESP_IMAGE_LIMITATIONS.signatureSlotsCut(fileSize, sector));
				return {
					blocks,
					undescribed,
					truncated: true
				};
			}
			for (const { offset, bytes, kind } of slots) if (kind === "other") add(offset, offset + bytes.length);
			const slack = held.subarray(SIGNATURE_SLOTS * ESP_SIGNATURE_BLOCK_BYTES);
			add(firstUnerased(slack, slotsEnd), sector + held.length);
			add(observed.restFirstUnerased, fileSize);
			if (fileSize < sectorEnd) {
				limitations.push(ESP_IMAGE_LIMITATIONS.signatureSectorTruncated(sector, fileSize, sectorEnd));
				return {
					blocks,
					undescribed,
					truncated: true
				};
			}
			return {
				blocks,
				undescribed,
				truncated: false
			};
		};
	})))();
}

// dist/domain/firmware/espImage.js
var ESP_IMAGE_MAGIC, ESP_IMAGE_HEADER_BYTES, ESP8266_IMAGE_HEADER_BYTES, ESP_IMAGE_MAX_SEGMENTS, ESP8266_V2_MAGIC, CHECKSUM_SEED, SPI_SPEEDS, LAST_SPI_MODE, ESP8266_LOAD_REGIONS, ESP8266_UNNAMED, ESP8266_REFUSAL, ESP8266_REGION_REFUSAL, alignUp, recognizeHeader, recognizeEspImage, admitEsp8266ImageHeader, ESP32_LAYOUT, ESP8266_LAYOUT, createEspImageDecoder, createEsp8266ImageDecoder, StreamingEspImageDecoder;
function init_espImage() {
	return (init_espImage = __esmMin((() => {
		init_byteToHex();
		init_result();
		init_espImageFacts();
		init_espImageStructures();
		ESP_IMAGE_MAGIC = 233;
		ESP_IMAGE_HEADER_BYTES = 24;
		ESP8266_IMAGE_HEADER_BYTES = 8;
		ESP_IMAGE_MAX_SEGMENTS = 16;
		ESP8266_V2_MAGIC = 234;
		CHECKSUM_SEED = 239;
		SPI_SPEEDS = new Set([
			0,
			1,
			2,
			15
		]);
		LAST_SPI_MODE = 5;
		ESP8266_LOAD_REGIONS = [
			[0x3ffe8000, 0x40000000],
			[0x40100000, 0x40110000],
			[0x40200000, 0x40300000]
		];
		ESP8266_UNNAMED = "ESP8266 images share the 0xE9 magic with ESP32-family images, and their 8-byte header does not name the chip";
		ESP8266_REFUSAL = `REA reads an ESP8266 image only when the caller names the chip: ${ESP8266_UNNAMED}. To read this file as one, use open_binary with format esp8266-image, or inspect-artifact or extract-artifact with --target-format esp8266-image.`;
		ESP8266_REGION_REFUSAL = `The region begins with an ESP8266 image header, which REA reads only when the caller names the chip: ${ESP8266_UNNAMED}. To read it, extract the region with extract_artifact or extract-artifact, then open the extracted file with open_binary format esp8266-image, or inspect-artifact --target-format esp8266-image.`;
		alignUp = (value, alignment) => Math.ceil(value / alignment) * alignment;
		recognizeHeader = (prefix, fileSize) => {
			if (!Number.isSafeInteger(fileSize) || prefix[0] !== 233) return undefined;
			const count = prefix[1] ?? 0;
			if (count > 16) return undefined;
			if (count > 0 && prefix.length >= 16 && fileSize >= 16) {
				const firstLoad = u32(prefix, 8);
				if (ESP8266_LOAD_REGIONS.some(([low, high]) => firstLoad >= low && firstLoad < high) && u32(prefix, 12) % 4 === 0) return "esp8266";
			}
			if (fileSize < 24 || prefix.length < 24) return undefined;
			return (prefix[2] ?? 0) > LAST_SPI_MODE || !SPI_SPEEDS.has((prefix[3] ?? 0) & 15) || (prefix[23] ?? 0) > 1 ? undefined : "esp-image";
		};
		recognizeEspImage = (prefix, fileSize) => {
			const recognized = recognizeHeader(prefix, fileSize);
			const firstHeaderEnd = 24 + 8;
			if (recognized !== "esp-image") return recognized;
			if (prefix[1] === 0) return undefined;
			if (fileSize < firstHeaderEnd) return recognized;
			if (prefix.length < firstHeaderEnd) return undefined;
			return u32(prefix, 28) % 4 === 0 ? "esp-image" : undefined;
		};
		admitEsp8266ImageHeader = (header, fileSize) => {
			const held = Math.min(header.length, fileSize);
			if (held < 8) return err({
				kind: "malformed",
				message: `ESP8266 image header needs ${String(8)} bytes; the file holds ${String(held)}`
			});
			if (header[0] === ESP8266_V2_MAGIC) return err({
				kind: "unsupported",
				message: "ESP8266 v2 images (magic 0xea), which second-stage bootloaders load, are not supported; REA reads ESP8266 images with magic 0xe9, esptool's v1 layout"
			});
			if (header[0] !== 233) return err({
				kind: "malformed",
				message: `ESP8266 image header needs magic 0xe9; the file begins with 0x${byteToHex(header[0] ?? 0)}`
			});
			const count = header[1] ?? 0;
			if (count > 16) return err({
				kind: "malformed",
				message: `ESP8266 image header declares ${String(count)} segments; esptool accepts at most ${String(16)}`
			});
			return ok(null);
		};
		ESP32_LAYOUT = {
			label: "ESP image",
			headerBytes: 24,
			admitHeader: (header, fileSize) => {
				const recognized = recognizeHeader(header, fileSize);
				if (recognized === "esp-image") return undefined;
				return recognized === "esp8266" ? {
					kind: "unsupported",
					message: ESP8266_REFUSAL
				} : {
					kind: "malformed",
					message: "ESP image header is not recognized: it needs magic 0xe9, at most 16 segments, ESP-IDF flash mode and speed codes, and a hash_appended byte of 0 or 1"
				};
			},
			secured: true,
			derive: deriveEspImage
		};
		ESP8266_LAYOUT = {
			label: "ESP8266 image",
			headerBytes: 8,
			admitHeader: (header, fileSize) => {
				const admitted = admitEsp8266ImageHeader(header, fileSize);
				return admitted.ok ? undefined : admitted.error;
			},
			secured: false,
			derive: deriveEsp8266Image
		};
		createEspImageDecoder = (fileSize) => new StreamingEspImageDecoder(fileSize, ESP32_LAYOUT);
		createEsp8266ImageDecoder = (fileSize) => new StreamingEspImageDecoder(fileSize, ESP8266_LAYOUT);
		StreamingEspImageDecoder = class {
			#fileSize;
			#layout;
			#header;
			#segmentHeader = new Uint8Array(8);
			#segments = [];
			#descriptor;
			#digest;
			#sector;
			/** Hash every byte before the sector; signatures cover all of them. */
			#sha256;
			#sha384;
			#stage = "header";
			#position = 0;
			#regionStart = 0;
			#regionEnd;
			#segmentCount = 0;
			#checksum = CHECKSUM_SEED;
			#descriptorBytes = 0;
			#checksumOffset;
			#storedChecksum;
			#imageSha256;
			#imageEnd;
			#sectorOffset;
			#gapFirstUnerased;
			#restFirstUnerased;
			#contentSha256;
			#contentSha384;
			#failure;
			constructor(fileSize, layout) {
				this.#fileSize = fileSize;
				this.#layout = layout;
				this.#header = new Uint8Array(layout.headerBytes);
				this.#regionEnd = layout.headerBytes;
				this.#descriptor = layout.secured ? new Uint8Array(256) : new Uint8Array(0);
				this.#digest = layout.secured ? new Uint8Array(32) : new Uint8Array(0);
				this.#sector = layout.secured ? new Uint8Array(ESP_FLASH_SECTOR_BYTES) : new Uint8Array(0);
				this.#sha256 = layout.secured ? createHash("sha256") : undefined;
				this.#sha384 = layout.secured ? createHash("sha384") : undefined;
			}
			/**
			* Reading stops at the first byte that is not erased after the image, or
			* after the signature sector that may follow an ESP32-family image.
			*/
			get satisfied() {
				return this.#failure !== undefined || this.#stage === "rest" && this.#restFirstUnerased !== undefined;
			}
			write(chunk) {
				let index = 0;
				for (;;) {
					while (!this.satisfied && this.#position >= this.#regionEnd) this.#advance();
					if (this.satisfied || index >= chunk.length) return;
					const length = Math.min(chunk.length - index, this.#regionEnd - this.#position);
					this.#consume(chunk.subarray(index, index + length));
					index += length;
				}
			}
			finish() {
				if (this.#failure !== undefined) return err(this.#failure);
				const { label } = this.#layout;
				if (!this.satisfied && this.#position !== this.#fileSize) return err({
					kind: "malformed",
					message: `${label} input ended at offset ${offsetText(this.#position)}, before the admitted size ${offsetText(this.#fileSize)}`
				});
				if (this.#stage === "header") return err({
					kind: "malformed",
					message: `${label} header needs ${String(this.#layout.headerBytes)} bytes; the file holds ${String(this.#position)}`
				});
				return ok(this.#layout.derive({
					fileSize: this.#fileSize,
					observedEnd: this.#position,
					header: this.#header,
					segments: this.#segments,
					descriptorBytes: this.#descriptor.subarray(0, this.#descriptorBytes),
					checksum: this.#checksum,
					checksumOffset: this.#checksumOffset,
					storedChecksum: this.#storedChecksum,
					imageSha256: this.#imageSha256,
					storedDigest: this.#digest,
					imageEnd: this.#imageEnd,
					sectorOffset: this.#sectorOffset,
					gapFirstUnerased: this.#gapFirstUnerased,
					sector: this.#sector,
					restFirstUnerased: this.#restFirstUnerased,
					signedContent: {
						sha256: this.#contentSha256,
						sha384: this.#contentSha384
					}
				}));
			}
			#consume(bytes) {
				const within = this.#position - this.#regionStart;
				switch (this.#stage) {
					case "header":
						this.#header.set(bytes, this.#position);
						break;
					case "segment-header":
						this.#segmentHeader.set(bytes, within);
						break;
					case "segment-data": {
						let checksum = this.#checksum;
						for (let index = 0; index < bytes.length; index += 1) checksum ^= bytes[index] ?? 0;
						this.#checksum = checksum;
						if (this.#layout.secured && this.#segments.length === 1 && this.#descriptorBytes < 256) {
							const captured = bytes.subarray(0, 256 - this.#descriptorBytes);
							this.#descriptor.set(captured, this.#descriptorBytes);
							this.#descriptorBytes += captured.length;
						}
						break;
					}
					case "checksum":
						this.#storedChecksum = bytes[0];
						break;
					case "digest":
						this.#digest.set(bytes, within);
						break;
					case "gap":
						this.#gapFirstUnerased ??= firstUnerased(bytes, this.#position);
						break;
					case "sector":
						this.#sector.set(bytes, within);
						break;
					case "rest":
						this.#restFirstUnerased ??= firstUnerased(bytes, this.#position);
						break;
					case "padding": break;
				}
				if (this.#layout.secured && (this.#sectorOffset === undefined || this.#position < this.#sectorOffset)) {
					this.#sha256?.update(bytes);
					this.#sha384?.update(bytes);
				}
				this.#position += bytes.length;
			}
			/** Enter the next region once the current one is complete. */
			#advance() {
				switch (this.#stage) {
					case "header": {
						this.#failure = this.#layout.admitHeader(this.#header, this.#fileSize);
						if (this.#failure !== undefined) return;
						this.#segmentCount = this.#header[1] ?? 0;
						this.#nextSegment();
						return;
					}
					case "segment-header": {
						const length = u32(this.#segmentHeader, 4);
						this.#segments.push({
							index: this.#segments.length,
							headerOffset: this.#regionStart,
							loadAddress: u32(this.#segmentHeader, 0),
							length
						});
						this.#enter("segment-data", length);
						return;
					}
					case "segment-data":
						this.#nextSegment();
						return;
					case "padding":
						this.#enter("checksum", 1);
						return;
					case "checksum":
						if (!this.#layout.secured) {
							this.#endImage();
							return;
						}
						this.#imageSha256 = this.#sha256.copy().digest("hex");
						if (this.#header[23] === 1) this.#enter("digest", 32);
						else this.#endImage();
						return;
					case "digest":
						this.#endImage();
						return;
					case "gap":
						this.#contentSha256 = this.#sha256.digest("hex");
						this.#contentSha384 = this.#sha384.digest("hex");
						this.#enter("sector", ESP_FLASH_SECTOR_BYTES);
						return;
					case "sector":
						this.#enter("rest", Number.POSITIVE_INFINITY);
						return;
					case "rest": return;
				}
			}
			#enter(stage, length) {
				this.#stage = stage;
				this.#regionStart = this.#position;
				this.#regionEnd = this.#position + length;
			}
			/** Read the next declared segment, or the checksum after the last one. */
			#nextSegment() {
				if (this.#segments.length < this.#segmentCount) {
					this.#enter("segment-header", 8);
					return;
				}
				this.#checksumOffset = alignUp(this.#position + 1, 16) - 1;
				this.#enter("padding", this.#checksumOffset - this.#position);
			}
			#endImage() {
				this.#imageEnd = this.#position;
				if (!this.#layout.secured) {
					this.#enter("rest", Number.POSITIVE_INFINITY);
					return;
				}
				this.#sectorOffset = alignUp(this.#position, ESP_FLASH_SECTOR_BYTES);
				this.#enter("gap", this.#sectorOffset - this.#position);
			}
		};
	})))();
}

// dist/domain/uimageFormat.js
var UIMAGE_MAGIC, UIMAGE_HEADER_SIZE, UIMAGE_NAME_LENGTH, UIMAGE_MAX_SUB_IMAGES, UIMAGE_SIZE_ENTRY_BYTES, UIMAGE_MULTI_TABLE_WINDOW, hasUImageSizeTable, ARCH_NAMES, OS_NAMES, TYPE_NAMES, COMPRESSION_NAMES, named, malformed, hasUImageMagic, parseUImageHeaderFields, parseMultiImageTable;
function init_uimageFormat() {
	return (init_uimageFormat = __esmMin((() => {
		init_binaryContainer();
		init_result();
		init_strictUtf8();
		UIMAGE_MAGIC = 654645590;
		UIMAGE_HEADER_SIZE = 64;
		UIMAGE_NAME_LENGTH = 32;
		UIMAGE_MAX_SUB_IMAGES = 4096;
		UIMAGE_SIZE_ENTRY_BYTES = 4;
		UIMAGE_MULTI_TABLE_WINDOW = (UIMAGE_MAX_SUB_IMAGES + 1) * UIMAGE_SIZE_ENTRY_BYTES;
		hasUImageSizeTable = (type) => type === 4 || type === 6;
		ARCH_NAMES = {
			0: "invalid",
			1: "alpha",
			2: "arm",
			3: "x86",
			4: "ia64",
			5: "mips",
			6: "mips64",
			7: "ppc",
			8: "s390",
			9: "sh",
			10: "sparc",
			11: "sparc64",
			12: "m68k",
			13: "nios",
			14: "microblaze",
			15: "nios2",
			16: "blackfin",
			17: "avr32",
			18: "st200",
			19: "sandbox",
			20: "nds32",
			21: "openrisc",
			22: "arm64",
			23: "arc",
			24: "x86_64",
			25: "xtensa",
			26: "riscv"
		};
		OS_NAMES = {
			0: "invalid",
			1: "openbsd",
			2: "netbsd",
			3: "freebsd",
			4: "4_4bsd",
			5: "linux",
			6: "svr4",
			7: "esix",
			8: "solaris",
			9: "irix",
			10: "sco",
			11: "dell",
			12: "ncr",
			13: "lynxos",
			14: "vxworks",
			15: "psos",
			16: "qnx",
			17: "u-boot",
			18: "rtems",
			19: "artos",
			20: "unity",
			21: "integrity",
			22: "ose",
			23: "plan9",
			24: "openrtos",
			25: "arm-trusted-firmware",
			26: "tee",
			27: "opensbi",
			28: "efi",
			29: "elf"
		};
		TYPE_NAMES = {
			0: "invalid",
			1: "standalone",
			2: "kernel",
			3: "ramdisk",
			4: "multi",
			5: "firmware",
			6: "script",
			7: "filesystem",
			8: "flat_dt",
			9: "kwbimage",
			10: "imximage",
			11: "ublimage",
			12: "omapimage",
			13: "aisimage",
			14: "kernel_noload",
			15: "pblimage",
			16: "mxsimage",
			17: "gpimage",
			18: "atmelimage",
			19: "socfpgaimage",
			20: "x86_setup",
			21: "lpc32xximage",
			22: "loadable",
			23: "rkimage",
			24: "rksd",
			25: "rkspi",
			26: "zynqimage",
			27: "zynqmpimage",
			28: "zynqmpbif",
			29: "fpga",
			30: "vybridimage",
			31: "tee",
			32: "firmware_ivt",
			33: "pmmc",
			34: "stm32image",
			35: "socfpgaimage_v1",
			36: "mtk_image",
			37: "imx8mimage",
			38: "imx8image",
			39: "copro",
			40: "sunxi_egon",
			41: "sunxi_toc0",
			42: "fdt_legacy",
			43: "spkgimage",
			44: "sfspl",
			45: "tfa-bl31",
			46: "stm32imagev2",
			47: "amlimage"
		};
		COMPRESSION_NAMES = {
			0: "none",
			1: "gzip",
			2: "bzip2",
			3: "lzma",
			4: "lzo",
			5: "lz4",
			6: "zstd"
		};
		named = (table, value) => table[value] ?? "unknown";
		malformed = (message) => err({
			_tag: "UImageFormatFailure",
			message
		});
		hasUImageMagic = (prefix) => prefix.length >= 4 && (prefix[0] << 24 | prefix[1] << 16 | prefix[2] << 8 | prefix[3]) >>> 0 === 654645590;
		parseUImageHeaderFields = (header) => {
			if (header.length < 64) return malformed(`uImage header is truncated: ${header.length} bytes, expected ${64}`);
			const reader = new BinaryReader(header.subarray(0, 64), false, "uimage");
			const magic = reader.u32(0);
			if (magic !== 654645590) return malformed(`uImage magic mismatch: expected 0x${UIMAGE_MAGIC.toString(16)}, found 0x${magic.toString(16)}`);
			const declaredHeaderCrc = reader.u32(4);
			const zeroed = Buffer.from(reader.bytes);
			zeroed.writeUInt32BE(0, 4);
			const computedHeaderCrc = crc32(zeroed);
			if (computedHeaderCrc !== declaredHeaderCrc) return malformed(`uImage header CRC32 mismatch: declared 0x${declaredHeaderCrc.toString(16)}, computed 0x${computedHeaderCrc.toString(16)}`);
			const timestamp = reader.u32(8);
			const nameBytes = reader.range(32, 32, "uImage image name");
			const nul = nameBytes.indexOf(0);
			const name = decodeUtf8PreservingBomOrNull(nameBytes.subarray(0, nul === -1 ? 32 : nul));
			const os = reader.bytes[28] ?? 0;
			const arch = reader.bytes[29] ?? 0;
			const type = reader.bytes[30] ?? 0;
			const compression = reader.bytes[31] ?? 0;
			return ok({
				magic,
				timestamp,
				timestampIso: new Date(timestamp * 1e3).toISOString(),
				payloadSize: reader.u32(12),
				loadAddress: reader.u32(16),
				entryPoint: reader.u32(20),
				headerCrc32: declaredHeaderCrc,
				dataCrc32: reader.u32(24),
				os,
				osName: named(OS_NAMES, os),
				arch,
				archName: named(ARCH_NAMES, arch),
				type,
				typeName: named(TYPE_NAMES, type),
				compression,
				compressionName: named(COMPRESSION_NAMES, compression),
				name,
				nameBytesHex: nameBytes.toString("hex")
			});
		};
		parseMultiImageTable = (prefix, payloadSize) => {
			if (!Number.isSafeInteger(payloadSize) || payloadSize < 0) return malformed("uImage payload size is not an exact nonnegative extent");
			const table = new BinaryReader(prefix.subarray(0, Math.min(prefix.length, payloadSize)), false, "uimage");
			const sizes = [];
			let cursor = 0;
			for (;;) {
				if (cursor + UIMAGE_SIZE_ENTRY_BYTES > table.bytes.length) return malformed("uImage multi-image size table has no zero terminator inside the payload");
				const size = table.u32(cursor);
				cursor += UIMAGE_SIZE_ENTRY_BYTES;
				if (size === 0) break;
				sizes.push(size);
				if (sizes.length > 4096) {
					const minimumData = sizes.reduce((total, current, index) => total + (index + 1 < sizes.length ? Math.ceil(current / 4) * 4 : current), 0);
					if (cursor + UIMAGE_SIZE_ENTRY_BYTES + minimumData > payloadSize) return malformed("uImage multi-image table and declared sub-images cannot fit in the payload");
					return err({
						_tag: "UImageCapacityFailure",
						message: `uImage multi-image table declares more than ${UIMAGE_MAX_SUB_IMAGES} sub-images`
					});
				}
			}
			const subImages = [];
			let offset = 64 + cursor;
			for (const [index, size] of sizes.entries()) {
				if (offset + size > 64 + payloadSize) return malformed(`uImage multi-image sub-image ${index} of ${size} bytes overruns the ${payloadSize}-byte payload`);
				subImages.push({
					index,
					byteOffset: offset,
					declaredSize: size
				});
				offset += index + 1 < sizes.length ? Math.ceil(size / 4) * 4 : size;
			}
			return ok(subImages);
		};
	})))();
}

export { ESP8266_REFUSAL, ESP8266_REGION_REFUSAL, ESP_CHIP_TABLE_SOURCE, ESP_IMAGE_LIMITATIONS, ESP_ROM_BOOTLOADER_OFFSETS, UIMAGE_MULTI_TABLE_WINDOW, admitEsp8266ImageHeader, createEsp8266ImageDecoder, createEspImageDecoder, espChipForId, hasUImageMagic, hasUImageSizeTable, init_espChips, init_espImage, init_espImageFacts, init_uimageFormat, parseMultiImageTable, parseUImageHeaderFields, recognizeEspImage };