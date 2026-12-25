import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { BinaryReader, ZIP64_END, ZIP64_LOCATOR, ZIP_CENTRAL_HEADER, ZIP_CLASSIC_DIRECTORY_LIMITS, ZIP_EXTRA_FIELD, ZIP_MAX_COMMENT_BYTES, init_binaryContainer, init_zipCentralHeader, init_zipEndOfCentralDirectory, init_zipExtraFields, init_zipLocalHeader, lastZipExtraField, readZip64DirectoryRecord, readZip64Locator, readZipCentralExtent, zip64EndRecordOffsets, zip64EndUsesSingleVolume, zip64LocatorUsesSingleVolume, zipEndOfCentralDirectoryCandidates, zipEndUsesSingleVolume, zipLocalDataOffset } from "./peSectionHeader-DEa34S86.js";

// dist/domain/zipPackageFormat.js
var ZIP_APPLICATION_PACKAGE_FORMATS, ZIP_PACKAGE_FORMATS, isZipPackageFormat, ZIP_SIGNATURES, hasZipLocalHeader, hasZipSignature, zipReader, trailingDirectory, firstLocalOffset, hasTrailingZipArchive, zipPackageFormatForPath, zipRootPackageFormat, ZIP_NON_ENTRY_LIMITATION;
function init_zipPackageFormat() {
	return (init_zipPackageFormat = __esmMin((() => {
		init_binaryContainer();
		init_zipCentralHeader();
		init_zipLocalHeader();
		init_zipExtraFields();
		init_zipEndOfCentralDirectory();
		ZIP_APPLICATION_PACKAGE_FORMATS = [
			"ipa",
			"apk",
			"msix",
			"appx",
			"hap",
			"hsp",
			"app-pack"
		];
		ZIP_PACKAGE_FORMATS = ["zip", ...ZIP_APPLICATION_PACKAGE_FORMATS];
		isZipPackageFormat = (format) => ZIP_PACKAGE_FORMATS.some((candidate) => candidate === format);
		ZIP_SIGNATURES = [
			[
				80,
				75,
				3,
				4
			],
			[
				80,
				75,
				5,
				6
			],
			[
				80,
				75,
				6,
				6
			],
			[
				80,
				75,
				7,
				8
			]
		];
		hasZipLocalHeader = (bytes) => ZIP_SIGNATURES[0].every((byte, index) => bytes[index] === byte);
		hasZipSignature = (bytes) => bytes.length >= 4 && ZIP_SIGNATURES.some((signature) => signature.every((byte, index) => bytes[index] === byte));
		zipReader = (bytes) => new BinaryReader(Buffer.from(bytes), true, "zip");
		trailingDirectory = async (end, classic, read) => {
			const locatorAt = end - ZIP64_LOCATOR.bytes;
			const locator = locatorAt < 0 ? undefined : readZip64Locator(zipReader(await read(locatorAt, ZIP64_LOCATOR.bytes)), 0);
			if (locator !== undefined) {
				for (const at of zip64EndRecordOffsets(locator.recordOffset, locatorAt)) {
					if (at < 0) continue;
					const record = readZip64DirectoryRecord(zipReader(await read(at, ZIP64_END.fixedBytes)), 0, locatorAt - at);
					if (!record.ok || record.value.end !== locatorAt - at) continue;
					if (!zipEndUsesSingleVolume(classic, "zip64Classic") || !zip64LocatorUsesSingleVolume(locator) || !zip64EndUsesSingleVolume(record.value) || record.value.entriesOnDisk !== record.value.totalEntries) return undefined;
					return {
						end: at,
						size: record.value.directorySize,
						offset: record.value.directoryOffset,
						entries: record.value.totalEntries
					};
				}
			}
			const limits = ZIP_CLASSIC_DIRECTORY_LIMITS;
			if (!zipEndUsesSingleVolume(classic) || classic.entriesOnDisk !== classic.totalEntries || classic.totalEntries === limits.count || classic.directorySize === limits.size || classic.directoryOffset === limits.offset) return undefined;
			return {
				end,
				size: BigInt(classic.directorySize),
				offset: BigInt(classic.directoryOffset),
				entries: BigInt(classic.totalEntries)
			};
		};
		firstLocalOffset = async (reader, directory, extent, read) => {
			const layout = ZIP_CENTRAL_HEADER;
			const offset = reader.u32(layout.localHeaderOffset);
			if (offset !== ZIP_CLASSIC_DIRECTORY_LIMITS.offset) return BigInt(offset);
			const length = extent.comment - extent.extra;
			const extra = Buffer.from(await read(directory + extent.extra, length));
			if (extra.length !== length) return undefined;
			const fields = new BinaryReader(extra, true, "zip");
			const selected = lastZipExtraField(fields, 0, length, ZIP_EXTRA_FIELD.zip64);
			if (!selected.ok || selected.value === undefined) return undefined;
			const { start, end } = selected.value;
			const sentinel = ZIP_CLASSIC_DIRECTORY_LIMITS.size;
			const at = start + (reader.u32(layout.uncompressedSizeOffset) === sentinel ? 8 : 0) + (reader.u32(layout.compressedSizeOffset) === sentinel ? 8 : 0);
			return at + 8 <= end ? fields.word(at, 64) : undefined;
		};
		hasTrailingZipArchive = async (size, read) => {
			if (!Number.isSafeInteger(size) || size < 22) return false;
			const tailStart = Math.max(0, size - 22 - ZIP_MAX_COMMENT_BYTES);
			const tail = Buffer.from(await read(tailStart, size - tailStart));
			if (tail.length !== size - tailStart) return false;
			for (const candidate of zipEndOfCentralDirectoryCandidates(tail)) {
				const frame = await trailingDirectory(tailStart + candidate.offset, candidate, read);
				if (frame === undefined || frame.entries === 0n || frame.size < BigInt(ZIP_CENTRAL_HEADER.bytes) || frame.size > BigInt(frame.end)) continue;
				const directoryBytes = Number(frame.size);
				const directory = frame.end - directoryBytes;
				if (frame.offset > BigInt(directory)) continue;
				const shift = directory - Number(frame.offset);
				const headerReader = zipReader(await read(directory, ZIP_CENTRAL_HEADER.bytes));
				const extent = readZipCentralExtent(headerReader, 0, directoryBytes);
				if (!extent.ok) continue;
				const declaredLocal = await firstLocalOffset(headerReader, directory, extent.value, read);
				if (declaredLocal === undefined || declaredLocal > BigInt(directory - shift)) continue;
				const localOffset = Number(declaredLocal) + shift;
				if (localOffset === 0 || localOffset > directory - 30) continue;
				const dataOffset = zipLocalDataOffset(zipReader(await read(localOffset, 30)), localOffset);
				if (dataOffset !== undefined && dataOffset <= directory) return true;
			}
			return false;
		};
		zipPackageFormatForPath = (path) => {
			const lower = path.toLowerCase();
			if (lower.endsWith(".zip")) return "zip";
			if (lower.endsWith(".ipa")) return "ipa";
			if (lower.endsWith(".aab")) return "zip";
			if (lower.endsWith(".apk")) return "apk";
			if (lower.endsWith(".msix") || lower.endsWith(".msixbundle")) return "msix";
			if (lower.endsWith(".appx") || lower.endsWith(".appxbundle")) return "appx";
			if (lower.endsWith(".hap")) return "hap";
			if (lower.endsWith(".hsp")) return "hsp";
			return undefined;
		};
		zipRootPackageFormat = (path) => path.slice(-4).toLowerCase() === ".app" ? "app-pack" : zipPackageFormatForPath(path) ?? "zip";
		ZIP_NON_ENTRY_LIMITATION = "ZIP inventory lists central-directory entries only. Non-entry bytes, including leading bytes before the first entry such as a self-extractor stub, an APK Signing Block before the central directory or a ZIP comment after it, are not occurrences.";
	})))();
}

export { ZIP_APPLICATION_PACKAGE_FORMATS, ZIP_NON_ENTRY_LIMITATION, ZIP_PACKAGE_FORMATS, ZIP_SIGNATURES, hasTrailingZipArchive, hasZipLocalHeader, hasZipSignature, init_zipPackageFormat, isZipPackageFormat, zipPackageFormatForPath, zipRootPackageFormat };