import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { cancelledBy, init_analysisErrorCore } from "./cliOutput-BEhRRYpR.js";
import { BinaryReader, init_binaryContainer } from "./peSectionHeader-DEa34S86.js";
import { err, init_result, ok } from "./cliBuiltinArguments-0yBMiUKC.js";
import { init_readFileHandleRange, readFileHandleRange } from "./resources-CK9M-Lve.js";
import { init_zipPackageFormat, zipPackageFormatForPath } from "./zipPackageFormat-Cm6wJOeF.js";
import { init_espImageStructures, offsetText, u16, u32 } from "./espImageStructures-BlQ69Ak1.js";
import { ESP_PARTITION_TABLE_DEFAULT_OFFSET, ESP_PARTITION_TABLE_MAX_BYTES, ESP_PARTITION_TABLE_SECTOR_BYTES, decodeEspPartitionTable, init_espPartitionTable } from "./espPartitionTable-DGjrZnU4.js";
import { init_artifactFormatRecognition, recognizesArtifactPrefix } from "./artifactFormatRecognition-CWUFNz9M.js";
import { ESP8266_REFUSAL, ESP_ROM_BOOTLOADER_OFFSETS, espChipForId, init_espChips, init_espImage, recognizeEspImage } from "./uimageFormat-kVAvCP_2.js";
import { claimsExecutableHeader, init_binaryTarget } from "./binaryTarget-D30Ns0oD.js";
import { imageRegion, init_FirmwareVolume, init_UefiBytes, scanFirmwareVolumes } from "./FirmwareVolume-2VYz7aVO.js";
import { UEFI_FIRMWARE_LIMITS, init_uefiLimits } from "./uefiLimits-B2dn3OEb.js";

// dist/uefi/UefiFormatProbe.js
/**
* Admit one aligned volume whose header passes the structural framing checks
* (header length, block-map terminator, mapped extent). Checksum mismatches
* are preserved as downstream `fv-checksum-mismatch` findings rather than
* rejecting the image pre-lane. A volume with an unsupported file-system GUID,
* such as an NVRAM variable store, is still a firmware volume: inventory
* retains it without FFS entries. Rejected signature hits stay inconclusive so
* plain bytes containing `_FVH` cannot claim the format.
*/
function admitUefiFlashImage(buffer, signatureEnd = buffer.length) {
	const region = imageRegion(buffer, 0, buffer.length);
	const scan = scanFirmwareVolumes(region, PROBE_CANDIDATE_BUDGET, { signatureEnd });
	return scan.volumes.some(({ header }) => header.absoluteBase % VOLUME_ALIGNMENT_BYTES === 0);
}
/**
* Detect a PI flash image through an aligned `_FVH` plausibility probe over
* the declared admission prefix (1 MiB). The prefix decides most misses
* cheaply; only files that actually carry the signature cost a bounded
* whole-image read. Images whose first volume lies beyond the prefix stay
* unrecognized — an honest admission gap, noted in the probe contract.
* A prefix the shared recognizer table claims, such as an ISO 9660
* descriptor set, outranks the probe in every route that calls it.
*/
async function probeUefiFlashImage(handle, signal, known) {
	const throwIfCancelled = () => {
		if (signal?.aborted === true) throw cancelledBy("resolve_binary_target", signal);
	};
	throwIfCancelled();
	const size = known?.fileSize ?? (await handle.stat()).size;
	throwIfCancelled();
	if (known?.prefix !== undefined && claimsExecutableHeader(known.prefix, size)) return false;
	const probeBytes = Math.min(UEFI_FIRMWARE_LIMITS.scanProbeBytes, size);
	let prefix;
	if (known?.prefix !== undefined && known.prefix.length >= probeBytes) {
		prefix = known.prefix.subarray(0, probeBytes);
	} else if (known?.prefix !== undefined && known.prefix.length > 0) {
		prefix = await extendPrefix(handle, known.prefix, probeBytes, throwIfCancelled);
	} else {
		prefix = await readFileHandleRange(handle, 0, probeBytes, throwIfCancelled);
	}
	throwIfCancelled();
	if (claimsExecutableHeader(prefix, size) || !prefix.includes("_FVH", "ascii") || recognizesArtifactPrefix(prefix, size)) return false;
	const readLimit = Math.min(UEFI_FIRMWARE_LIMITS.inputBytes, size);
	const observed = readLimit <= prefix.length ? prefix : await extendPrefix(handle, prefix, readLimit, throwIfCancelled);
	throwIfCancelled();
	return admitUefiFlashImage(observed, prefix.length);
}
var PROBE_CANDIDATE_BUDGET, VOLUME_ALIGNMENT_BYTES, extendPrefix;
function init_UefiFormatProbe() {
	return (init_UefiFormatProbe = __esmMin((() => {
		init_readFileHandleRange();
		init_binaryTarget();
		init_artifactFormatRecognition();
		init_analysisErrorCore();
		init_UefiBytes();
		init_FirmwareVolume();
		init_uefiLimits();
		PROBE_CANDIDATE_BUDGET = 64;
		VOLUME_ALIGNMENT_BYTES = 16;
		extendPrefix = async (handle, prefix, length, assertActive) => {
			const bytes = Buffer.alloc(length);
			prefix.copy(bytes);
			const tail = await readFileHandleRange(handle, prefix.length, length - prefix.length, assertActive, bytes.subarray(prefix.length));
			return bytes.subarray(0, prefix.length + tail.length);
		};
	})))();
}

// dist/domain/firmware/espFlashBootloader.js
var ESP_BOOTLOADER_PROBE_BYTES, locateEspBootloader, espImageSegmentsEnd, espBootloaderProbeOffsets;
function init_espFlashBootloader() {
	return (init_espFlashBootloader = __esmMin((() => {
		init_espChips();
		init_espImage();
		init_espImageStructures();
		ESP_BOOTLOADER_PROBE_BYTES = 32;
		locateEspBootloader = (probes) => {
			const limitations = [];
			let misplacedImage;
			let esp8266 = false;
			for (const probe of probes) {
				const recognized = recognizeEspImage(probe.prefix, probe.available);
				if (recognized === "esp8266") esp8266 = true;
				if (recognized !== "esp-image") continue;
				const chipId = u16(probe.prefix, 12);
				const chip = espChipForId(chipId);
				if (chip?.romBootloaderOffset === probe.flashAddress) return {
					location: {
						flashAddress: probe.flashAddress,
						fileOffset: probe.fileOffset,
						chip
					},
					limitations: [],
					misplacedImage: undefined,
					esp8266: false
				};
				if (chip !== undefined) misplacedImage ??= {
					chip,
					fileOffset: probe.fileOffset
				};
				limitations.push(chip === undefined ? `An ESP image at flash ${offsetText(probe.flashAddress)} has chip_id 0x${chipId.toString(16).padStart(4, "0")}, which is not in the chip table; it is not read as the bootloader.` : `An ${chip.target} image is at flash ${offsetText(probe.flashAddress)}, but its ROM loads the bootloader from ${offsetText(chip.romBootloaderOffset)}; the dump may not start at flash ${offsetText(probe.flashAddress - probe.fileOffset)}.`);
			}
			return {
				location: undefined,
				limitations,
				misplacedImage,
				esp8266
			};
		};
		espImageSegmentsEnd = async (read, fileOffset, fileSize) => {
			const header = await read(fileOffset, 24);
			if (header.length < 24) return fileSize;
			let cursor = fileOffset + 24;
			for (let index = 0; index < (header[1] ?? 0); index += 1) {
				const segment = await read(cursor, 8);
				if (segment.length < 8) return fileSize;
				cursor += 8 + u32(segment, 4);
				if (cursor >= fileSize) return fileSize;
			}
			return cursor;
		};
		espBootloaderProbeOffsets = (flashOffset, fileSize) => ESP_ROM_BOOTLOADER_OFFSETS.map((flashAddress) => ({
			flashAddress,
			fileOffset: flashAddress - flashOffset
		})).filter(({ fileOffset }) => fileOffset >= 0 && fileOffset < fileSize);
	})))();
}

// dist/domain/firmware/espFlashLocation.js
var SCAN_CHUNK_BYTES, MAGIC_LOW, MAGIC_HIGH, tableAt, espFlashDumpOrigin, scanForTable, locateEspFlashLayout;
function init_espFlashLocation() {
	return (init_espFlashLocation = __esmMin((() => {
		init_result();
		init_espFlashBootloader();
		init_espImage();
		init_espImageStructures();
		init_espPartitionTable();
		SCAN_CHUNK_BYTES = 65536;
		MAGIC_LOW = 170;
		MAGIC_HIGH = 80;
		tableAt = async (read, fileOffset) => decodeEspPartitionTable(await read(fileOffset, ESP_PARTITION_TABLE_MAX_BYTES));
		espFlashDumpOrigin = async (read, fileSize, image) => {
			const flashOffset = image.chip.romBootloaderOffset - image.fileOffset;
			const tableFileOffset = ESP_PARTITION_TABLE_DEFAULT_OFFSET - flashOffset;
			if (flashOffset <= 0 || tableFileOffset < image.end || tableFileOffset >= fileSize) return undefined;
			return (await tableAt(read, tableFileOffset)).ok ? {
				flashOffset,
				tableFileOffset
			} : undefined;
		};
		scanForTable = async (read, { fileSize, origin, start }, signal) => {
			const sector = ESP_PARTITION_TABLE_SECTOR_BYTES;
			const boundary = (sector - origin % sector) % sector;
			let position = start <= boundary ? boundary : boundary + Math.ceil((start - boundary) / sector) * sector;
			let chunkStart = position;
			let bytes = new Uint8Array(0);
			for (; position < fileSize; position += sector) {
				if (position - chunkStart + 2 > bytes.length) {
					signal?.throwIfAborted();
					chunkStart = position;
					bytes = await read(position, SCAN_CHUNK_BYTES);
				}
				const at = position - chunkStart;
				if (bytes[at] !== MAGIC_LOW || bytes[at + 1] !== MAGIC_HIGH) continue;
				const decoded = await tableAt(read, position);
				if (decoded.ok && decoded.value.md5.status === "valid") return {
					address: origin + position,
					table: decoded.value
				};
			}
			return undefined;
		};
		locateEspFlashLayout = async (fileSize, read, selection, { explicit, signal }) => {
			const origin = selection.flashOffset === undefined ? {
				value: 0,
				source: "default"
			} : {
				value: selection.flashOffset,
				source: "caller"
			};
			const probes = await Promise.all(espBootloaderProbeOffsets(origin.value, fileSize).map(async ({ flashAddress, fileOffset }) => ({
				flashAddress,
				fileOffset,
				prefix: await read(fileOffset, 32),
				available: fileSize - fileOffset
			})));
			const bootloader = locateEspBootloader(probes);
			const unconfirmed = bootloader.location === undefined && bootloader.misplacedImage === undefined && origin.source === "default" ? [`No bootloader at a ROM offset confirms that the dump starts at flash ${offsetText(origin.value)}; each partition's file offset assumes it. Pass flash_offset if the dump starts elsewhere.`] : [];
			const located = (tableAddress, tableMethod, table) => ok({
				origin,
				bootloader: bootloader.location,
				tableAddress,
				tableMethod,
				table,
				limitations: [...bootloader.limitations, ...unconfirmed]
			});
			const fileOffsetOf = (address) => address - origin.value;
			if (selection.partitionTableOffset !== undefined) {
				const address = selection.partitionTableOffset;
				if (fileOffsetOf(address) < 0 || fileOffsetOf(address) >= fileSize) return err(`the partition table offset ${offsetText(address)} is outside the dump, which holds flash ${offsetText(origin.value)}-${offsetText(origin.value + fileSize)}`);
				const decoded = await tableAt(read, fileOffsetOf(address));
				return decoded.ok ? located(address, "caller", decoded.value) : err(`no partition table at the given offset ${offsetText(address)}: ${decoded.error}`);
			}
			if (bootloader.location === undefined && bootloader.esp8266) return err(ESP8266_REFUSAL);
			const misplaced = bootloader.misplacedImage;
			if (bootloader.location === undefined && misplaced !== undefined) {
				const implied = await espFlashDumpOrigin(read, fileSize, {
					...misplaced,
					end: await espImageSegmentsEnd(read, misplaced.fileOffset, fileSize)
				});
				return err(`${bootloader.limitations.join(" ")} ${implied === undefined ? "Pass the flash_offset where the dump starts, or partition_table_offset" : `A partition table at file offset ${offsetText(implied.tableFileOffset)} shows the dump was read from flash ${offsetText(implied.flashOffset)}; pass flash_offset ${offsetText(implied.flashOffset)}`}`);
			}
			const imageEnd = bootloader.location === undefined ? 0 : await espImageSegmentsEnd(read, bootloader.location.fileOffset, fileSize);
			const defaultOffset = fileOffsetOf(ESP_PARTITION_TABLE_DEFAULT_OFFSET);
			if (defaultOffset >= imageEnd && defaultOffset < fileSize) {
				const decoded = await tableAt(read, defaultOffset);
				if (decoded.ok) return located(ESP_PARTITION_TABLE_DEFAULT_OFFSET, "default", decoded.value);
			}
			if (bootloader.location === undefined && !explicit) return err([`no partition table at ${offsetText(ESP_PARTITION_TABLE_DEFAULT_OFFSET)} and no bootloader at a ROM offset`, ...bootloader.limitations].join("; "));
			const scanned = await scanForTable(read, {
				fileSize,
				origin: origin.value,
				start: imageEnd
			}, signal);
			return scanned === undefined ? err(`no partition table at ${offsetText(ESP_PARTITION_TABLE_DEFAULT_OFFSET)} or in any 0x1000-aligned flash sector${bootloader.location === undefined ? "" : " after the bootloader image"} with a verified MD5; flash encryption is one cause`) : located(scanned.address, "scan", scanned.table);
		};
	})))();
}

// dist/domain/artifactNameSelection.js
var namedArtifactFormat, artifactNameForClassification;
function init_artifactNameSelection() {
	return (init_artifactNameSelection = __esmMin((() => {
		init_zipPackageFormat();
		namedArtifactFormat = (path) => {
			const lower = path.toLowerCase();
			if (lower.endsWith(".asar")) return "asar";
			if (lower.endsWith(".plist")) return "plist";
			if (lower.endsWith(".map")) return "source-map";
			return /\.(?:m?js|cjs)$/u.test(lower) ? "javascript" : undefined;
		};
		artifactNameForClassification = (selectedPath, canonicalPath) => namedArtifactFormat(selectedPath) !== undefined || zipPackageFormatForPath(selectedPath) !== undefined || /\.(?:app|pkg|dmg)$/iu.test(selectedPath) ? selectedPath : canonicalPath;
	})))();
}

// dist/domain/apple/diskImageFormat.js
var UDIF_TRAILER_BYTES, UDIF_TRAILER_SIGNATURE, GPT_BLOCK_BYTES, GPT_MIN_HEADER_BYTES, GPT_HEADER_SIGNATURE, GPT_REVISION_1_0, HFS_PLUS_HEADER_END, RAW_SIGNATURE_PREFIX_BYTES, hasDiskImageSignature, hasRawDiskImageSignature, hasGptHeader, hasApplePartitionMap, hasMbrPartitionTable, hasHfsPlusVolumeHeader;
function init_diskImageFormat() {
	return (init_diskImageFormat = __esmMin((() => {
		init_binaryContainer();
		UDIF_TRAILER_BYTES = 512;
		UDIF_TRAILER_SIGNATURE = Buffer.from("koly");
		GPT_BLOCK_BYTES = 512;
		GPT_MIN_HEADER_BYTES = 92;
		GPT_HEADER_SIGNATURE = Buffer.from("EFI PART");
		GPT_REVISION_1_0 = 65536;
		HFS_PLUS_HEADER_END = 1028;
		RAW_SIGNATURE_PREFIX_BYTES = HFS_PLUS_HEADER_END;
		hasDiskImageSignature = async (size, read) => {
			if (!Number.isSafeInteger(size) || size <= 0) return false;
			if (size >= UDIF_TRAILER_BYTES) {
				const trailer = await read(size - UDIF_TRAILER_BYTES, UDIF_TRAILER_SIGNATURE.length);
				if (Buffer.from(trailer).equals(UDIF_TRAILER_SIGNATURE)) return true;
			}
			return hasRawDiskImageSignature(Buffer.from(await read(0, Math.min(size, RAW_SIGNATURE_PREFIX_BYTES))));
		};
		hasRawDiskImageSignature = (prefix) => hasGptHeader(prefix) || hasApplePartitionMap(prefix) || hasMbrPartitionTable(prefix) || hasHfsPlusVolumeHeader(prefix);
		hasGptHeader = (prefix) => {
			const header = prefix.subarray(GPT_BLOCK_BYTES);
			if (header.length < GPT_MIN_HEADER_BYTES) return false;
			if (!header.subarray(0, 8).equals(GPT_HEADER_SIGNATURE)) return false;
			const reader = new BinaryReader(header, true, "GPT");
			const headerSize = reader.u32(12);
			return reader.u32(8) === GPT_REVISION_1_0 && headerSize >= GPT_MIN_HEADER_BYTES && headerSize <= GPT_BLOCK_BYTES && headerSize <= header.length;
		};
		hasApplePartitionMap = (prefix) => prefix.length >= 514 && prefix[0] === 69 && prefix[1] === 82 && prefix[512] === 80 && prefix[513] === 77;
		hasMbrPartitionTable = (prefix) => {
			if (prefix.length < 512 || prefix[510] !== 85 || prefix[511] !== 170) return false;
			const reader = new BinaryReader(prefix, true, "MBR");
			let used = false;
			for (let entry = 446; entry < 510; entry += 16) {
				const status = prefix[entry];
				if (status !== 0 && status !== 128) return false;
				used ||= prefix[entry + 4] !== 0 && reader.u32(entry + 12) !== 0;
			}
			return used;
		};
		hasHfsPlusVolumeHeader = (prefix) => {
			if (prefix.length < HFS_PLUS_HEADER_END || prefix[1024] !== 72) return false;
			const version = new BinaryReader(prefix, false, "HFS").u16(1026);
			return prefix[1025] === 43 && version === 4 || prefix[1025] === 88 && version === 5;
		};
	})))();
}

export { artifactNameForClassification, espFlashDumpOrigin, hasDiskImageSignature, init_UefiFormatProbe, init_artifactNameSelection, init_diskImageFormat, init_espFlashLocation, locateEspFlashLayout, namedArtifactFormat, probeUefiFlashImage };