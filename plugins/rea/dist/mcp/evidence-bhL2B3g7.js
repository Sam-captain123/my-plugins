import { t as __esmMin } from "./rolldown-runtime-2uK-DVrA.js";
import { z } from "zod";
import { A as ParseFailureError, D as init_isRecord, K as nulFreeStringSchema, O as isRecord, P as init_parseFailure, S as isImmutableJsonSnapshot, Tt as init_coverage, U as init_localPath, V as unsupportedInput, _ as freezeJsonSnapshot, b as immutableJsonSnapshotMember, d as jsonValueValidationSteps, g as canBorrowParsedJsonSnapshot, i as detachedJsonValueSchema, l as jsonValueSchema, o as init_jsonValue, r as detachedJsonObjectSchema, s as jsonObjectSchema, u as jsonValueValidationIssue, wt as coverageStatusSchema, x as init_immutableJson, y as freezeOwnedJsonTreeSnapshot } from "./jsonValue-CgKR-vlZ.js";
import { isDeepStrictEqual } from "node:util";
import { basename } from "node:path";
import { createHash } from "node:crypto";
import { B as init_digests, H as prefixedDigestSchema, a as init_jsonSerialization, c as jsonStringChunkEnd, t as JsonKeyEncoder, z as digestSchema } from "./jsonSerialization-6957i1gK.js";
import { n as jsonValueByteLength, r as rememberJsonValueByteLength, t as init_jsonValueByteLength } from "./jsonValueByteLength-BXgP5t-5.js";
import { A as init_zipCentralHeader, C as ZIP_EXTRA_FIELD, D as init_zipLocalHeader, O as zipLocalDataOffset, P as BinaryReader, S as zipEndUsesSingleVolume, T as lastZipExtraField, Z as init_binaryContainer, _ as readZip64Locator, a as digestCanonicalValue, b as zip64LocatorUsesSingleVolume, d as ZIP_CLASSIC_DIRECTORY_LIMITS, g as readZip64DirectoryRecord, h as init_zipEndOfCentralDirectory, j as readZipCentralExtent, k as ZIP_CENTRAL_HEADER, l as ZIP64_END, o as init_canonicalDigest, p as ZIP_MAX_COMMENT_BYTES, r as CanonicalDigestError, u as ZIP64_LOCATOR, v as zip64EndRecordOffsets, w as init_zipExtraFields, x as zipEndOfCentralDirectoryCandidates, y as zip64EndUsesSingleVolume } from "./hexLiteral-DPXOXoqi.js";
import { a as fileTargetSelectionSchema, f as unknownTargetIdentitySchema, l as sameTargetIdentity, o as init_targetIdentity, r as directoryTargetIdentitySchema, s as nonFileTargetIdentitySchema, t as binaryTargetIdentity, u as sessionTargetIdentitySchema } from "./targetIdentity-CjYPH7xw.js";
import { o as init_analysisProfile, t as analysisProfileSchema } from "./analysisProfile-ERQwtRIA.js";

// dist/domain/fixedTupleSchema.js
var fixedTupleSchema;
function init_fixedTupleSchema() {
	return (init_fixedTupleSchema = __esmMin((() => {
		fixedTupleSchema = (items) => z.tuple(items, z.union(items)).check(z.minLength(items.length), z.maxLength(items.length));
	})))();
}

// dist/domain/relationshipCoverage.js
var diagnostics, relationshipDiscoveryDirectionSchema, relationshipDiscoverySchema, discovery, completeRelationshipCoverageSchema, limitedDirections, partialRelationshipCoverageSchema, unknownRelationshipCoverageSchema, relationshipCoverageSchema, evidenceRelationshipCoverageSchema, withRequiredLimitedDirections, combineRelationshipDiscovery, relationshipCoverageLimitations;
function init_relationshipCoverage() {
	return (init_relationshipCoverage = __esmMin((() => {
		init_coverage();
		init_fixedTupleSchema();
		diagnostics = z.array(z.string().min(1)).min(1).exactOptional();
		relationshipDiscoveryDirectionSchema = z.strictObject({
			status: coverageStatusSchema,
			reason: z.string().min(1).exactOptional()
		});
		relationshipDiscoverySchema = z.strictObject({
			callers: relationshipDiscoveryDirectionSchema.exactOptional(),
			callees: relationshipDiscoveryDirectionSchema.exactOptional()
		});
		discovery = relationshipDiscoverySchema.exactOptional();
		completeRelationshipCoverageSchema = z.strictObject({
			status: z.literal("complete"),
			diagnostics,
			discovery
		});
		limitedDirections = z.union([
			fixedTupleSchema([z.literal("callers")]),
			fixedTupleSchema([z.literal("callees")]),
			fixedTupleSchema([z.literal("callers"), z.literal("callees")])
		]);
		partialRelationshipCoverageSchema = z.strictObject({
			status: z.literal("partial"),
			limitations: z.array(z.string().min(1)).min(1),
			limited_directions: limitedDirections,
			diagnostics,
			discovery
		});
		unknownRelationshipCoverageSchema = z.strictObject({
			status: z.literal("unknown"),
			reason: z.string().min(1),
			limited_directions: limitedDirections,
			diagnostics,
			discovery
		});
		relationshipCoverageSchema = z.discriminatedUnion("status", [
			completeRelationshipCoverageSchema,
			partialRelationshipCoverageSchema,
			unknownRelationshipCoverageSchema
		]);
		evidenceRelationshipCoverageSchema = z.discriminatedUnion("status", [
			completeRelationshipCoverageSchema,
			partialRelationshipCoverageSchema.extend({ limited_directions: limitedDirections.exactOptional() }),
			unknownRelationshipCoverageSchema.extend({ limited_directions: limitedDirections.exactOptional() })
		]);
		withRequiredLimitedDirections = (coverage, fallbackDirections) => {
			if (coverage.status === "complete") return coverage;
			if (coverage.limited_directions !== undefined) return {
				...coverage,
				limited_directions: coverage.limited_directions
			};
			return {
				...coverage,
				limited_directions: fallbackDirections
			};
		};
		combineRelationshipDiscovery = (current, coverage, direction) => {
			const next = coverage?.discovery?.[direction]?.status ?? "unknown";
			if (current === "partial" || next === "partial") return "partial";
			if (current === "unknown" || next === "unknown") return "unknown";
			return "complete";
		};
		relationshipCoverageLimitations = (coverage) => {
			switch (coverage?.status) {
				case undefined: return ["Provider did not report relationship coverage."];
				case "complete": return [];
				case "partial": return coverage.limitations;
				case "unknown": return [coverage.reason];
			}
		};
	})))();
}

// dist/domain/evidenceFormat.js
var EVIDENCE_FORMAT_REVISION, RECREATE_EVIDENCE_GUIDANCE, evidenceFormatSchema, EVIDENCE_BUNDLE_FORMAT, EVIDENCE_RECORD_FORMAT, isUnsupportedEvidenceFormat, admitFormat, RECORD_MEMBERS, admitEvidenceRecordFormat, admitEvidenceBundleFormat;
function init_evidenceFormat() {
	return (init_evidenceFormat = __esmMin((() => {
		init_isRecord();
		init_parseFailure();
		EVIDENCE_FORMAT_REVISION = 2;
		RECREATE_EVIDENCE_GUIDANCE = "Recreate observations with the current REA release; re-exporting an earlier bundle does not update its format or identities.";
		evidenceFormatSchema = z.literal(2, { error: `evidence_format must be ${String(2)}. ${RECREATE_EVIDENCE_GUIDANCE}` });
		EVIDENCE_BUNDLE_FORMAT = "evidence-bundle";
		EVIDENCE_RECORD_FORMAT = "evidence-record";
		isUnsupportedEvidenceFormat = (cause) => cause instanceof ParseFailureError && cause.kind === "unsupported" && (cause.failure.format === EVIDENCE_BUNDLE_FORMAT || cause.failure.format === EVIDENCE_RECORD_FORMAT);
		admitFormat = (input, format, noun) => {
			const found = Reflect.get(input, "evidence_format");
			if (found === 2) return;
			throw unsupportedInput(format, `${found === undefined ? `This ${noun} predates format revision ${String(2)}` : `${noun} format ${JSON.stringify(found)} is not format ${String(2)}`}, which this REA release reads. ${RECREATE_EVIDENCE_GUIDANCE}`, {
				field: "evidence_format",
				undecodedContent: true
			});
		};
		RECORD_MEMBERS = [
			"evidence_id",
			"provider",
			"predicate_type",
			"operation",
			"normalized_result"
		];
		admitEvidenceRecordFormat = (input) => {
			if (!isRecord(input) || !Object.hasOwn(input, "evidence_id")) return;
			if (Object.hasOwn(input, "evidence_format") || RECORD_MEMBERS.every((member) => Object.hasOwn(input, member))) admitFormat(input, EVIDENCE_RECORD_FORMAT, "Evidence record");
		};
		admitEvidenceBundleFormat = (input) => {
			if (!isRecord(input) || !Object.hasOwn(input, "records")) return;
			admitFormat(input, EVIDENCE_BUNDLE_FORMAT, "Evidence bundle");
			if (Array.isArray(input.records)) for (const record of input.records) admitEvidenceRecordFormat(record);
		};
	})))();
}

// dist/domain/mipsElfFlags.js
var EF_MIPS_NOREORDER, EF_MIPS_PIC, EF_MIPS_CPIC, EF_MIPS_ABI2, EF_MIPS_ABI_ON32, EF_MIPS_32BITMODE, EF_MIPS_FP64, EF_MIPS_NAN2008, EF_MIPS_LOW_OPTIONS, EF_MIPS_ABI, EF_MIPS_ABI_O32, EF_MIPS_MACH, EF_MIPS_ARCH_ASE, EF_MIPS_ARCH_ASE_M16, EF_MIPS_ARCH, EF_MIPS_ARCH_1, EF_MIPS_ARCH_32, EF_MIPS_ARCH_32R2, AFL_ASE_MIPS16;
function init_mipsElfFlags() {
	return (init_mipsElfFlags = __esmMin((() => {
		EF_MIPS_NOREORDER = 1;
		EF_MIPS_PIC = 2;
		EF_MIPS_CPIC = 4;
		EF_MIPS_ABI2 = 32;
		EF_MIPS_ABI_ON32 = 64;
		EF_MIPS_32BITMODE = 256;
		EF_MIPS_FP64 = 512;
		EF_MIPS_NAN2008 = 1024;
		EF_MIPS_LOW_OPTIONS = 4095;
		EF_MIPS_ABI = 61440;
		EF_MIPS_ABI_O32 = 4096;
		EF_MIPS_MACH = 0xff0000;
		EF_MIPS_ARCH_ASE = 0xf000000;
		EF_MIPS_ARCH_ASE_M16 = 67108864;
		EF_MIPS_ARCH = 0xf0000000;
		EF_MIPS_ARCH_1 = 0;
		EF_MIPS_ARCH_32 = 0x50000000;
		EF_MIPS_ARCH_32R2 = 0x70000000;
		AFL_ASE_MIPS16 = 1024;
	})))();
}

// dist/domain/binaryTargetTypes.js
var BINARY_ARCHITECTURES, RAW_ONLY_ARCHITECTURES, PE_CODEVIEW_PREFIX_BYTES, ELF_METADATA_ARCHITECTURES, HEADER_ARCHITECTURE_EXCLUSIONS, mipsLimitationMessages, MIPS_ET_EXEC, isRecordlessLegacyMipsExecHeader, isMachOFormat, isPeFormat, artifactTargetSelectedPath;
function init_binaryTargetTypes() {
	return (init_binaryTargetTypes = __esmMin((() => {
		init_mipsElfFlags();
		BINARY_ARCHITECTURES = [
			"x86",
			"x86_64",
			"arm",
			"arm64",
			"arm64_32",
			"mips",
			"6502",
			"riscv",
			"powerpc",
			"m68k",
			"hexagon",
			"xtensa",
			"8051"
		];
		RAW_ONLY_ARCHITECTURES = [
			"6502",
			"m68k",
			"8051"
		];
		PE_CODEVIEW_PREFIX_BYTES = 4096;
		ELF_METADATA_ARCHITECTURES = [
			"mips",
			"riscv",
			"powerpc",
			"xtensa"
		];
		HEADER_ARCHITECTURE_EXCLUSIONS = [
			...ELF_METADATA_ARCHITECTURES,
			...RAW_ONLY_ARCHITECTURES,
			"hexagon",
			"arm64_32"
		];
		mipsLimitationMessages = (limitations) => (limitations ?? []).map((limitation) => limitation.message);
		MIPS_ET_EXEC = 2;
		isRecordlessLegacyMipsExecHeader = (metadata) => {
			const { flags } = metadata;
			const arch = flags & EF_MIPS_ARCH;
			return metadata.elfClass === 32 && metadata.type === MIPS_ET_EXEC && (arch === 0 || arch === 0x50000000 || arch === 0x70000000) && (flags & (0xf000000 | 0xff0000 | 61440 | 32 | 64 | 256 | 512 | 1024)) === 0;
		};
		isMachOFormat = (format) => format === "mach-o" || format === "mach-o-universal";
		isPeFormat = (format) => format === "pe";
		artifactTargetSelectedPath = (target) => target.kind === "archive" || target.kind === "artifact" ? target.artifactSelectedPath ?? target.sourcePath ?? target.path : target.sourcePath ?? target.path;
	})))();
}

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

// dist/domain/targetFormats.js
var BINARY_TARGET_FORMAT_KINDS, BINARY_TARGET_FORMATS, targetFormatsOfKind, TARGET_FORMAT_HINTS, CALLER_SELECTED_ROOT_FORMATS, callerSelectedRootFormat;
function init_targetFormats() {
	return (init_targetFormats = __esmMin((() => {
		init_zipPackageFormat();
		BINARY_TARGET_FORMAT_KINDS = {
			"analysis-database": "database",
			"mach-o": "executable",
			"mach-o-universal": "executable",
			elf: "executable",
			pe: "executable",
			"dos-mz": "executable",
			"dos-com": "executable",
			"raw-binary": "executable",
			"gamecube-dol": "executable",
			...Object.fromEntries(ZIP_PACKAGE_FORMATS.map((format) => [format, "archive"])),
			asar: "archive",
			ines: "archive",
			"game-boy-rom": "archive",
			"gba-rom": "archive",
			nds: "archive",
			"lua-bytecode": "archive",
			"mega-drive-rom": "archive",
			"n64-rom": "archive",
			"psx-exe": "archive",
			"godot-pck": "archive",
			unityfs: "archive",
			wxapkg: "archive",
			tar: "archive",
			ar: "archive",
			"dotnet-resources": "archive",
			dds: "archive",
			glb: "archive",
			ktx: "archive",
			ktx2: "archive",
			"ogg-opus": "archive",
			"riff-xma2": "archive",
			bink2: "archive",
			"vulkan-pipeline-cache": "archive",
			uimage: "archive",
			nso: "archive",
			nro: "archive",
			"android-boot-image": "archive",
			"android-dtbo": "archive",
			"android-ota-payload": "archive",
			"android-vbmeta": "archive",
			"android-sparse-image": "archive",
			"android-super-image": "archive",
			"ubi-image": "archive",
			romfs: "archive",
			iso9660: "archive",
			"qualcomm-mbn": "archive",
			"apple-img4": "archive",
			"mql-program": "archive",
			dmg: "archive",
			pkg: "archive",
			"intel-hex": "archive",
			srec: "archive",
			"esp-image": "archive",
			uf2: "archive",
			dfuse: "archive",
			"amiga-hunk": "archive",
			bflt: "archive",
			"esp-flash-image": "archive",
			fit: "archive",
			swf: "archive",
			mcuboot: "archive",
			"esp8266-image": "archive",
			"ntfs-mft": "archive",
			"systemd-journal": "archive",
			"auditd-log": "archive",
			"kubernetes-audit-log": "archive",
			plist: "artifact",
			javascript: "artifact",
			uefi: "artifact",
			evtx: "artifact",
			sqlite: "artifact",
			"windows-shortcut": "artifact",
			"python-pyc": "artifact",
			baml: "artifact",
			devicetree: "artifact",
			"esp-nvs": "artifact",
			deb: "artifact",
			"labview-rsrc": "artifact",
			"hermes-bytecode": "artifact",
			"source-map": "artifact"
		};
		BINARY_TARGET_FORMATS = Object.keys(BINARY_TARGET_FORMAT_KINDS);
		targetFormatsOfKind = (kind) => BINARY_TARGET_FORMATS.filter((format) => BINARY_TARGET_FORMAT_KINDS[format] === kind);
		TARGET_FORMAT_HINTS = [
			"dos-com",
			"raw-binary",
			"gamecube-dol",
			"esp-flash-image",
			"esp8266-image"
		];
		CALLER_SELECTED_ROOT_FORMATS = ["esp8266-image"];
		callerSelectedRootFormat = (format) => CALLER_SELECTED_ROOT_FORMATS.find((selected) => selected === format);
	})))();
}

// dist/domain/evidenceSubject.js
var nonArtifactTargetFormats, trailingArchiveIndex, evidenceSubjectFormatSchema, detectedEvidenceSubjectDeclaration, rawEvidenceSubjectDeclaration, gamecubeEvidenceSubjectDeclaration, withEvidenceSubjectDeclaration;
function init_evidenceSubject() {
	return (init_evidenceSubject = __esmMin((() => {
		init_binaryTargetTypes();
		init_targetFormats();
		nonArtifactTargetFormats = BINARY_TARGET_FORMATS.filter((format) => format !== "mach-o-universal" && BINARY_TARGET_FORMAT_KINDS[format] !== "artifact");
		trailingArchiveIndex = nonArtifactTargetFormats.indexOf("intel-hex");
		evidenceSubjectFormatSchema = z.enum([
			"hopper",
			...nonArtifactTargetFormats.slice(0, trailingArchiveIndex),
			...targetFormatsOfKind("artifact"),
			"directory",
			"file",
			"unknown",
			"mach-o-universal",
			"javascript-bundle",
			"entitlements",
			"pyinstaller",
			"node-sea",
			"dotnet-bundle",
			"dotnet-assembly",
			"bun-standalone",
			"deno-standalone",
			...nonArtifactTargetFormats.slice(trailingArchiveIndex)
		]);
		detectedEvidenceSubjectDeclaration = {
			format: evidenceSubjectFormatSchema.exclude(["raw-binary", "gamecube-dol"]),
			architecture: z.enum(BINARY_ARCHITECTURES).exclude([...RAW_ONLY_ARCHITECTURES]).nullable()
		};
		rawEvidenceSubjectDeclaration = {
			format: z.literal("raw-binary"),
			architecture: z.enum(BINARY_ARCHITECTURES).nullable()
		};
		gamecubeEvidenceSubjectDeclaration = {
			format: z.literal("gamecube-dol"),
			architecture: z.literal("powerpc")
		};
		withEvidenceSubjectDeclaration = (base) => z.discriminatedUnion("format", [
			base.extend(detectedEvidenceSubjectDeclaration),
			base.extend(rawEvidenceSubjectDeclaration),
			base.extend(gamecubeEvidenceSubjectDeclaration)
		]);
	})))();
}

// dist/domain/canonicalJsonDigestSteps.js
/**
* Hash owned, validated JSON in bounded steps without a document-sized string.
* A `counted` total grows by the UTF-8 bytes hashed: the canonical text's exact
* length, which equals `jsonValueByteLength` for JSON without undefined members.
*/
function* canonicalJsonDigestSteps(value, counted) {
	const hash = createHash("sha256");
	const ancestors = new Set();
	const stack = [{
		kind: "value",
		value
	}];
	const encodedKeys = new JsonKeyEncoder();
	let buffered = "";
	let flushed = false;
	const flush = () => {
		if (counted !== undefined) counted.bytes += Buffer.byteLength(buffered, "utf8");
		hash.update(buffered);
		buffered = "";
		flushed = true;
	};
	const emit = (part) => {
		buffered += part;
		if (buffered.length >= 8192) flush();
	};
	try {
		while (stack.length > 0) {
			if (flushed) {
				flushed = false;
				yield;
			}
			const frame = stack.pop();
			if (frame === undefined) break;
			if (frame.kind === "separator") {
				emit(":");
				continue;
			}
			if (frame.kind === "string") {
				if (frame.index === frame.value.length) {
					emit("\"");
					continue;
				}
				const end = jsonStringChunkEnd(frame.value, frame.index);
				emit(JSON.stringify(frame.value.slice(frame.index, end)).slice(1, -1));
				frame.index = end;
				stack.push(frame);
				continue;
			}
			let item;
			if (frame.kind === "array") {
				if (frame.index === frame.length) {
					emit("]");
					ancestors.delete(frame.value);
					continue;
				}
				const element = frame.value[frame.index];
				if (element === undefined) throw new TypeError("Canonical JSON digest requires dense JSON arrays");
				if (frame.index++ > 0) emit(",");
				stack.push(frame);
				item = element;
			} else if (frame.kind === "object") {
				if (frame.index === frame.keys.length) {
					emit("}");
					ancestors.delete(frame.value);
					continue;
				}
				const key = frame.keys[frame.index++];
				if (key === undefined) throw new TypeError("Canonical JSON object changed during hashing");
				const property = frame.value[key];
				if (property === undefined) {
					stack.push(frame);
					continue;
				}
				if (frame.written++ > 0) emit(",");
				const encodedKey = encodedKeys.encode(key);
				if (encodedKey === undefined) {
					emit("\"");
					stack.push(frame, {
						kind: "value",
						value: property
					}, { kind: "separator" }, {
						kind: "string",
						value: key,
						index: 0
					});
					continue;
				}
				emit(encodedKey);
				emit(":");
				stack.push(frame);
				item = property;
			} else {
				item = frame.value;
			}
			if (flushed) {
				flushed = false;
				yield;
			}
			if (typeof item === "string" && item.length > 8192) {
				emit("\"");
				stack.push({
					kind: "string",
					value: item,
					index: 0
				});
			} else if (item === null || typeof item !== "object") {
				if (typeof item === "number" && !Number.isFinite(item)) throw new CanonicalDigestError(Number.isNaN(item) ? "nan" : "infinity");
				emit(JSON.stringify(item));
			} else {
				if (ancestors.has(item)) throw new CanonicalDigestError("circular");
				ancestors.add(item);
				if (Array.isArray(item)) {
					emit("[");
					stack.push({
						kind: "array",
						value: item,
						length: item.length,
						index: 0
					});
				} else {
					emit("{");
					stack.push({
						kind: "object",
						value: item,
						keys: Object.keys(item).sort(),
						index: 0,
						written: 0
					});
				}
			}
		}
		if (buffered !== "") flush();
		return hash.digest("hex");
	} finally {
		stack.length = 0;
		ancestors.clear();
		encodedKeys.clear();
		buffered = "";
	}
}
function init_canonicalJsonDigestSteps() {
	return (init_canonicalJsonDigestSteps = __esmMin((() => {
		init_canonicalDigest();
		init_jsonSerialization();
	})))();
}

// dist/domain/evidence.js
/** Create Evidence from owned immutable JSON while exposing cooperative computation steps. */
function* createImmutableEvidenceSteps(target, provider, observation) {
	if (!isImmutableJsonSnapshot(observation.result)) throw new TypeError("Cooperative Evidence requires an authenticated immutable result");
	yield* jsonValueValidationSteps(observation.result);
	const { normalized } = normalizeEvidenceObservation(target, provider, observation);
	const semantic = evidenceSemanticContent(normalized);
	const counted = { bytes: 0 };
	const digest = yield* canonicalJsonDigestSteps(semantic, counted);
	const evidence = rememberImmutableEvidence({
		...normalized,
		evidence_id: `ev_${digest}`
	});
	const semanticEnvelope = { bytes: 0 };
	yield* canonicalJsonDigestSteps({
		...semantic,
		normalized_result: null
	}, semanticEnvelope);
	rememberJsonValueByteLength(evidence, jsonValueByteLength({
		...evidence,
		normalized_result: null
	}) + counted.bytes - semanticEnvelope.bytes);
	return evidence;
}
var ANALYSIS_EVIDENCE_PREDICATE, providerSchema, SELECTION_FORMATS, subjectIdentitySchema, fileSubjectSchema, directorySubjectSchema, sessionSubjectIdentitySchema, nonFileSubjectSchema, subjectSchema, evidenceSubjectSchema, evidenceLocationSchema, evidenceAuthoritySchema, executionEnvironmentSchema, providerSelectionProvenanceSchema, callerInputPathsSchema, evidenceBaseSchema, validateAnalysisProfileProvider, evidenceSchema, detachedEvidenceSchema, evidenceIdIssue, authenticatedEvidenceSchema, indexEvidenceById, immutableEvidenceSnapshots, immutableResultSchema, immutableResultEvidenceSchema, isFileSubject, isLocalSubject, evidenceSubjectTarget, evidenceSubjectInput, evidenceSubjectTargetIdentity, rebindEvidenceSubjectTargetPath, evidenceSubject, evidenceTargetIdentity, evidenceFileTarget, evidenceLocalTarget, evidenceSubjectDisplay, evidenceSemanticContent, computeEvidenceId, parseEvidence, evidenceDisplayMetadataAgree, adoptEvidenceDisplayMetadata, mergedSubjectDisplay, immutableEvidence, authenticateParsedEvidence, rebindEvidenceToTargetPath, withEvidenceCallerInputPath, withEvidenceProviderSelection, rememberReboundEvidence, isImmutableEvidence, rememberImmutableEvidence, createEvidence, evidenceEnvelopeForAdmission, normalizeEvidenceObservation;
function init_evidence() {
	return (init_evidence = __esmMin((() => {
		init_evidenceFormat();
		init_evidenceSubject();
		init_canonicalDigest();
		init_canonicalJsonDigestSteps();
		init_jsonValueByteLength();
		init_localPath();
		init_targetIdentity();
		init_analysisProfile();
		init_jsonValue();
		init_immutableJson();
		init_digests();
		init_relationshipCoverage();
		ANALYSIS_EVIDENCE_PREDICATE = "rea.analysis";
		providerSchema = z.strictObject({
			id: z.string().min(1),
			name: z.string().min(1),
			version: z.string().nullable()
		});
		SELECTION_FORMATS = {
			"entry-point": ["raw-binary", "gamecube-dol"],
			"esp-flash": ["esp-flash-image"],
			"universal-slice": ["mach-o-universal"]
		};
		subjectIdentitySchema = withEvidenceSubjectDeclaration(z.strictObject({
			kind: z.literal("file"),
			sha256: digestSchema,
			selection: fileTargetSelectionSchema.nullable()
		})).superRefine((identity, context) => {
			if (identity.selection !== null && !SELECTION_FORMATS[identity.selection.kind].includes(identity.format)) context.addIssue({
				code: "custom",
				path: ["selection"],
				message: `A ${identity.selection.kind} selection does not apply to format ${identity.format}`
			});
		});
		fileSubjectSchema = z.strictObject({
			/** The committed target identity; the remaining members are display facts. */
			identity: subjectIdentitySchema,
			name: z.string().min(1),
			local_path: nulFreeStringSchema
		});
		directorySubjectSchema = z.strictObject({
			identity: directoryTargetIdentitySchema,
			name: z.string().min(1),
			local_path: nulFreeStringSchema
		});
		sessionSubjectIdentitySchema = sessionTargetIdentitySchema.extend({ target: z.discriminatedUnion("kind", [subjectIdentitySchema, unknownTargetIdentitySchema]) });
		nonFileSubjectSchema = z.strictObject({
			identity: z.discriminatedUnion("kind", [nonFileTargetIdentitySchema, sessionSubjectIdentitySchema]),
			name: z.null(),
			local_path: z.null()
		});
		subjectSchema = z.union([
			fileSubjectSchema,
			directorySubjectSchema,
			nonFileSubjectSchema
		]);
		evidenceSubjectSchema = subjectSchema;
		evidenceLocationSchema = z.discriminatedUnion("kind", [
			z.strictObject({
				kind: z.literal("address"),
				address: z.string().min(1)
			}),
			z.strictObject({
				kind: z.literal("address-range"),
				start: z.string().min(1),
				end: z.string().min(1)
			}),
			z.strictObject({
				kind: z.literal("artifact-path"),
				path: z.string().min(1)
			}),
			z.strictObject({
				kind: z.literal("file-offset"),
				offset: z.int().min(0)
			}),
			z.strictObject({
				kind: z.literal("file-offset-range"),
				start: z.int().min(0),
				end: z.int().min(0)
			})
		]);
		evidenceAuthoritySchema = z.enum([
			"shipped-artifact",
			"controlled-replay",
			"historical-reference",
			"external-service",
			"analyst-inference"
		]);
		executionEnvironmentSchema = z.strictObject({
			id: z.string().min(1),
			platform: z.string().min(1),
			architecture: z.string().min(1),
			isolation: z.enum([
				"none",
				"process",
				"container",
				"virtual-machine"
			])
		});
		providerSelectionProvenanceSchema = z.strictObject({
			selection_source: z.enum([
				"request",
				"environment",
				"auto-single-candidate"
			]),
			candidates: z.array(z.strictObject({
				provider: providerSchema,
				selected: z.boolean(),
				availability: z.enum([
					"available",
					"unavailable",
					"unknown"
				]),
				target_support: z.enum([
					"supported",
					"unsupported",
					"unknown"
				]),
				rejection_codes: z.array(z.string().min(1))
			})).refine((candidates) => {
				const selected = candidates.filter(({ selected }) => selected);
				if (selected.length !== 1) return false;
				const [candidate] = selected;
				return candidate !== undefined && candidate.availability === "available" && candidate.target_support === "supported" && candidate.rejection_codes.length === 0;
			}, { error: "provider selection must mark exactly one available, supported candidate selected" })
		}).describe("Selected-session provider provenance; excluded from Evidence semantic identity.");
		callerInputPathsSchema = z.record(nulFreeStringSchema, z.union([nulFreeStringSchema, z.array(nulFreeStringSchema)]));
		evidenceBaseSchema = z.object({
			evidence_id: prefixedDigestSchema("ev"),
			/** Selects the reader; not part of the committed content. */
			evidence_format: evidenceFormatSchema,
			subject: subjectSchema,
			provider: providerSchema,
			analysis_profile: analysisProfileSchema.nullable(),
			predicate_type: z.string().min(1),
			operation: z.string().min(1),
			parameters: jsonObjectSchema,
			/** Verbatim selected path; present only when the request selected one directly. */
			caller_input_path: nulFreeStringSchema.exactOptional().describe("Verbatim direct-request path; not part of semantic identity."),
			caller_input_paths: callerInputPathsSchema.exactOptional().describe("Verbatim auxiliary input paths keyed by argument name; repeated selections retain their order. Caller assertions are outside semantic identity."),
			provider_selection: providerSelectionProvenanceSchema.exactOptional().describe("Provider selection provenance of the recording session; absent on older records and outside semantic identity."),
			raw_result: jsonValueSchema.nullable(),
			normalized_result: jsonValueSchema,
			confidence: z.enum([
				"observed",
				"derived",
				"inferred"
			]),
			authority: evidenceAuthoritySchema,
			environment: executionEnvironmentSchema.nullable(),
			limitations: z.array(z.string()),
			relationship_coverage: evidenceRelationshipCoverageSchema.nullable(),
			locations: z.array(evidenceLocationSchema),
			evidence_links: z.array(prefixedDigestSchema("ev"))
		}).strict();
		validateAnalysisProfileProvider = (evidence, context) => {
			const profile = evidence.analysis_profile;
			if (profile !== null && (profile.provider.id !== evidence.provider.id || profile.provider.name !== evidence.provider.name || profile.provider.version !== evidence.provider.version)) context.addIssue({
				code: "custom",
				path: ["analysis_profile", "provider"],
				message: "Analysis profile provider does not match Evidence provider"
			});
		};
		evidenceSchema = evidenceBaseSchema.superRefine(validateAnalysisProfileProvider);
		detachedEvidenceSchema = evidenceBaseSchema.safeExtend({
			parameters: detachedJsonObjectSchema,
			raw_result: detachedJsonValueSchema.nullable(),
			normalized_result: detachedJsonValueSchema
		}).superRefine(validateAnalysisProfileProvider);
		evidenceIdIssue = (record) => {
			const { evidence_id: evidenceId, ...withoutId } = record;
			if (computeEvidenceId(withoutId) === evidenceId) return undefined;
			return {
				code: "custom",
				path: ["evidence_id"],
				message: "Evidence semantic identifier does not match its record"
			};
		};
		authenticatedEvidenceSchema = evidenceSchema.superRefine((evidence, context) => {
			const issue = evidenceIdIssue(evidence);
			if (issue !== undefined) context.addIssue(issue);
		});
		indexEvidenceById = (records) => new Map(records.map((record) => [record.evidence_id, record]));
		immutableEvidenceSnapshots = new WeakMap();
		immutableResultSchema = z.custom(isImmutableJsonSnapshot).superRefine((value, context) => {
			const issue = jsonValueValidationIssue(value);
			if (issue !== undefined) context.addIssue({
				code: "custom",
				message: issue
			});
		});
		immutableResultEvidenceSchema = evidenceSchema.safeExtend({ normalized_result: immutableResultSchema });
		isFileSubject = (subject) => subject?.identity.kind === "file";
		isLocalSubject = (subject) => subject?.identity.kind === "file" || subject?.identity.kind === "directory";
		evidenceSubjectTarget = (subject) => {
			if (!isLocalSubject(subject)) return undefined;
			const { identity } = subject;
			if (identity.kind === "directory") return {
				path: subject.local_path,
				sha256: identity.sha256,
				format: "directory",
				tree: {
					algorithm: identity.algorithm,
					version: identity.version
				},
				name: subject.name
			};
			return {
				path: subject.local_path,
				sha256: identity.sha256,
				format: identity.format,
				name: subject.name,
				...identity.architecture === null ? {} : { architecture: identity.architecture },
				...identity.selection === null ? {} : { selection: identity.selection }
			};
		};
		evidenceSubjectInput = (subject) => evidenceSubjectTarget(subject) ?? subject.identity;
		evidenceSubjectTargetIdentity = (target) => {
			if ("kind" in target) return binaryTargetIdentity(target);
			if (target.tree === undefined) return {
				kind: "file",
				sha256: target.sha256,
				format: target.format,
				architecture: target.architecture ?? null,
				selection: target.selection ?? null
			};
			if (target.format !== "directory" || target.architecture !== undefined || (target.selection ?? null) !== null) throw new TypeError("A directory subject names only its tree digest; it has no format other than directory, architecture or selection");
			return {
				kind: "directory",
				algorithm: target.tree.algorithm,
				version: target.tree.version,
				sha256: target.sha256
			};
		};
		rebindEvidenceSubjectTargetPath = (subject, target) => sameTargetIdentity(evidenceSubjectTargetIdentity(subject), evidenceSubjectTargetIdentity(target)) ? {
			...subject,
			path: target.path
		} : subject;
		evidenceSubject = (target) => subjectSchema.parse("path" in target ? {
			identity: evidenceSubjectTargetIdentity(target),
			name: ("name" in target ? target.name : undefined) ?? (basename(target.path) || "artifact"),
			local_path: target.path
		} : {
			identity: target,
			name: null,
			local_path: null
		});
		evidenceTargetIdentity = (evidence) => evidence.subject?.identity ?? null;
		evidenceFileTarget = (evidence) => {
			const identity = evidenceTargetIdentity(evidence);
			return identity?.kind === "file" ? identity : undefined;
		};
		evidenceLocalTarget = (evidence) => {
			const identity = evidenceTargetIdentity(evidence);
			return identity?.kind === "file" || identity?.kind === "directory" ? identity : undefined;
		};
		evidenceSubjectDisplay = (evidence) => {
			const subject = evidence.subject;
			return isLocalSubject(subject) ? {
				name: subject.name,
				local_path: subject.local_path
			} : undefined;
		};
		evidenceSemanticContent = (evidence) => ({
			subject: evidence.subject.identity,
			provider: evidence.provider,
			analysis_profile: evidence.analysis_profile,
			predicate_type: evidence.predicate_type,
			operation: evidence.operation,
			parameters: evidence.parameters,
			raw_result: evidence.raw_result,
			normalized_result: evidence.normalized_result,
			confidence: evidence.confidence,
			authority: evidence.authority,
			environment: evidence.environment,
			limitations: evidence.limitations,
			relationship_coverage: evidence.relationship_coverage,
			locations: evidence.locations,
			evidence_links: evidence.evidence_links
		});
		computeEvidenceId = (evidence) => `ev_${digestCanonicalValue(evidenceSemanticContent(evidence), "Evidence")}`;
		parseEvidence = (input) => {
			const immutable = typeof input === "object" && input !== null ? immutableEvidenceSnapshots.get(input) : undefined;
			if (immutable !== undefined) return immutable;
			admitEvidenceRecordFormat(input);
			return authenticatedEvidenceSchema.parse(input);
		};
		evidenceDisplayMetadataAgree = (left, right) => left.subject?.name === right.subject?.name && left.subject?.local_path === right.subject?.local_path && left.caller_input_path === right.caller_input_path && isDeepStrictEqual(left.caller_input_paths, right.caller_input_paths) && isDeepStrictEqual(left.provider_selection, right.provider_selection);
		adoptEvidenceDisplayMetadata = (retained, incoming) => {
			const subject = mergedSubjectDisplay(retained.subject, incoming.subject);
			const callerInputPath = retained.caller_input_path ?? incoming.caller_input_path;
			const callerInputPaths = retained.caller_input_paths ?? incoming.caller_input_paths;
			const providerSelection = incoming.provider_selection ?? retained.provider_selection;
			if (subject === retained.subject && callerInputPath === retained.caller_input_path && callerInputPaths === retained.caller_input_paths && isDeepStrictEqual(providerSelection, retained.provider_selection)) return retained;
			const display = { ...retained };
			delete display.subject;
			delete display.caller_input_path;
			delete display.caller_input_paths;
			delete display.provider_selection;
			if (subject !== undefined) display.subject = subject;
			if (callerInputPath !== undefined) display.caller_input_path = callerInputPath;
			if (callerInputPaths !== undefined) display.caller_input_paths = callerInputPaths;
			if (providerSelection !== undefined) display.provider_selection = providerSelection;
			return rememberReboundEvidence(retained, display);
		};
		mergedSubjectDisplay = (retained, incoming) => {
			if (retained === incoming) return retained;
			if (retained === null || incoming === null) return retained;
			if (!isFileSubject(retained) || !isFileSubject(incoming)) return retained;
			if (incoming.name === retained.name && incoming.local_path === retained.local_path) return retained;
			return {
				...retained,
				name: incoming.name,
				local_path: incoming.local_path || retained.local_path
			};
		};
		immutableEvidence = (input) => {
			const parsed = parseEvidence(input);
			return rememberImmutableEvidence(canBorrowParsedJsonSnapshot(input, parsed) ? input : parsed);
		};
		authenticateParsedEvidence = (record, seal) => {
			const immutable = immutableEvidenceSnapshots.get(record);
			if (immutable !== undefined) return immutable;
			admitEvidenceRecordFormat(record);
			const issue = evidenceIdIssue(record);
			if (issue !== undefined) throw new z.ZodError([issue]);
			if (!seal) return record;
			return rememberImmutableEvidence(freezeOwnedJsonTreeSnapshot(record));
		};
		rebindEvidenceToTargetPath = (evidence, target) => {
			const subject = evidence.subject;
			if (!isLocalSubject(subject)) return evidence;
			if (!sameTargetIdentity(subject.identity, evidenceSubjectTargetIdentity(target))) return evidence;
			if (target.path === subject.local_path && (target.name === undefined || target.name === subject.name)) return evidence;
			const reboundSubject = subjectSchema.parse({
				...subject,
				name: target.name ?? (basename(target.path) || "artifact"),
				local_path: target.path
			});
			const reboundEvidence = {
				...evidence,
				subject: reboundSubject
			};
			if (!isImmutableEvidence(evidence)) return immutableEvidence(reboundEvidence);
			return rememberReboundEvidence(evidence, reboundEvidence);
		};
		withEvidenceCallerInputPath = (evidence, rawPath, additionalPaths) => {
			const callerInputPath = rawPath === undefined ? undefined : nulFreeStringSchema.parse(rawPath);
			const owned = immutableEvidence(evidence);
			const paths = additionalPaths === undefined ? undefined : callerInputPathsSchema.parse(additionalPaths);
			const samePaths = paths === undefined || isDeepStrictEqual(owned.caller_input_paths, paths);
			if ((callerInputPath === undefined || owned.caller_input_path === callerInputPath) && samePaths) return owned;
			const rebound = {
				...owned,
				...callerInputPath === undefined ? {} : { caller_input_path: callerInputPath },
				...paths === undefined ? {} : { caller_input_paths: paths }
			};
			return rememberReboundEvidence(owned, rebound);
		};
		withEvidenceProviderSelection = (evidence, selection) => {
			if (selection === undefined) return immutableEvidence(evidence);
			const provenance = providerSelectionProvenanceSchema.parse(selection);
			const owned = immutableEvidence(evidence);
			if (isDeepStrictEqual(owned.provider_selection, provenance)) return owned;
			const rebound = {
				...owned,
				provider_selection: provenance
			};
			return rememberReboundEvidence(owned, rebound);
		};
		rememberReboundEvidence = (source, rebound) => {
			for (const key of Object.keys(source)) immutableJsonSnapshotMember(source, key);
			return rememberImmutableEvidence(rebound);
		};
		isImmutableEvidence = (evidence) => immutableEvidenceSnapshots.has(evidence);
		rememberImmutableEvidence = (evidence) => {
			freezeJsonSnapshot(evidence);
			immutableEvidenceSnapshots.set(evidence, evidence);
			return evidence;
		};
		createEvidence = (target, provider, observation, options) => {
			const { normalized, sharedResult } = normalizeEvidenceObservation(target, provider, observation, options?.callerTarget);
			const evidence = {
				...normalized,
				evidence_id: computeEvidenceId(normalized)
			};
			if (sharedResult || options?.immutable === true) {
				freezeOwnedJsonTreeSnapshot(evidence);
				immutableEvidenceSnapshots.set(evidence, evidence);
			}
			return evidence;
		};
		evidenceEnvelopeForAdmission = (target, provider, observation, callerTarget) => {
			const subject = evidenceSubject(target);
			const callerInputPath = callerTarget?.callerInputPath !== undefined && isFileSubject(subject) && subject.local_path === callerTarget.path && sameTargetIdentity(subject.identity, binaryTargetIdentity(callerTarget)) ? callerTarget.callerInputPath : undefined;
			return {
				...callerInputPath === undefined ? {} : { caller_input_path: callerInputPath },
				evidence_id: `ev_${"0".repeat(64)}`,
				evidence_format: 2,
				subject,
				provider: {
					id: provider.id,
					name: provider.name,
					version: provider.version
				},
				analysis_profile: observation.analysisProfile ?? null,
				predicate_type: observation.predicateType ?? "rea.analysis",
				operation: observation.operation,
				parameters: observation.parameters,
				raw_result: observation.rawResult ?? null,
				normalized_result: observation.result,
				confidence: observation.confidence ?? "observed",
				authority: observation.authority ?? (subject.identity.kind === "unknown" ? "analyst-inference" : "shipped-artifact"),
				environment: observation.environment ?? null,
				limitations: observation.limitations ?? [],
				...observation.relationshipCoverage === undefined ? { relationship_coverage: null } : { relationship_coverage: observation.relationshipCoverage },
				locations: observation.locations ?? [],
				evidence_links: observation.evidenceLinks ?? []
			};
		};
		normalizeEvidenceObservation = (target, provider, observation, callerTarget) => {
			const envelope = evidenceEnvelopeForAdmission(target, provider, observation, callerTarget);
			const sharedResult = typeof observation.result === "object" && observation.result !== null && isImmutableJsonSnapshot(observation.result);
			const selectedSchema = sharedResult ? immutableResultEvidenceSchema : evidenceSchema;
			const normalized = selectedSchema.parse(envelope);
			return {
				normalized,
				sharedResult
			};
		};
	})))();
}

export { BINARY_ARCHITECTURES as $, withEvidenceProviderSelection as A, partialRelationshipCoverageSchema as At, init_targetFormats as B, isImmutableEvidence as C, evidenceFormatSchema as Ct, rebindEvidenceToTargetPath as D, completeRelationshipCoverageSchema as Dt, rebindEvidenceSubjectTargetPath as E, combineRelationshipDiscovery as Et, withEvidenceSubjectDeclaration as F, fixedTupleSchema as Ft, ZIP_SIGNATURES as G, ZIP_APPLICATION_PACKAGE_FORMATS as H, BINARY_TARGET_FORMATS as I, init_fixedTupleSchema as It, hasZipSignature as J, hasTrailingZipArchive as K, BINARY_TARGET_FORMAT_KINDS as L, init_canonicalJsonDigestSteps as M, relationshipCoverageSchema as Mt, evidenceSubjectFormatSchema as N, unknownRelationshipCoverageSchema as Nt, validateAnalysisProfileProvider as O, evidenceRelationshipCoverageSchema as Ot, init_evidenceSubject as P, withRequiredLimitedDirections as Pt, zipRootPackageFormat as Q, TARGET_FORMAT_HINTS as R, init_evidence as S, admitEvidenceBundleFormat as St, providerSchema as T, isUnsupportedEvidenceFormat as Tt, ZIP_NON_ENTRY_LIMITATION as U, targetFormatsOfKind as V, ZIP_PACKAGE_FORMATS as W, isZipPackageFormat as X, init_zipPackageFormat as Y, zipPackageFormatForPath as Z, evidenceSubjectSchema as _, EF_MIPS_LOW_OPTIONS as _t, createImmutableEvidenceSteps as a, isMachOFormat as at, immutableEvidence as b, init_mipsElfFlags as bt, evidenceDisplayMetadataAgree as c, mipsLimitationMessages as ct, evidenceLocalTarget as d, EF_MIPS_ABI_O32 as dt, HEADER_ARCHITECTURE_EXCLUSIONS as et, evidenceLocationSchema as f, EF_MIPS_ARCH as ft, evidenceSubjectInput as g, EF_MIPS_ARCH_ASE_M16 as gt, evidenceSubjectDisplay as h, EF_MIPS_ARCH_ASE as ht, createEvidence as i, init_binaryTargetTypes as it, canonicalJsonDigestSteps as j, relationshipCoverageLimitations as jt, withEvidenceCallerInputPath as k, init_relationshipCoverage as kt, evidenceEnvelopeForAdmission as l, AFL_ASE_MIPS16 as lt, evidenceSubject as m, EF_MIPS_ARCH_32R2 as mt, adoptEvidenceDisplayMetadata as n, RAW_ONLY_ARCHITECTURES as nt, detachedEvidenceSchema as o, isPeFormat as ot, evidenceSchema as p, EF_MIPS_ARCH_32 as pt, hasZipLocalHeader as q, authenticateParsedEvidence as r, artifactTargetSelectedPath as rt, evidenceAuthoritySchema as s, isRecordlessLegacyMipsExecHeader as st, ANALYSIS_EVIDENCE_PREDICATE as t, PE_CODEVIEW_PREFIX_BYTES as tt, evidenceFileTarget as u, EF_MIPS_ABI as ut, evidenceSubjectTarget as v, EF_MIPS_MACH as vt, parseEvidence as w, init_evidenceFormat as wt, indexEvidenceById as x, RECREATE_EVIDENCE_GUIDANCE as xt, evidenceTargetIdentity as y, EF_MIPS_NAN2008 as yt, callerSelectedRootFormat as z };