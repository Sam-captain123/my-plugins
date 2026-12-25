import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { decodeLimit, init_internalInvariant, init_parseFailure, invariantViolation, malformedInput, truncatedInput } from "./cliOutput-BEhRRYpR.js";
import { LC, LC_REQ_DYLD, MachoLoadCommandCursor, decodeMachoFixedWordFields, init_isSafeByteRange, init_machoLoadCommandCodes, init_machoLoadCommands, isSafeByteRange, machoFixedWordFieldNames, machoWordReader, readMachoLoadCommandTableHeader } from "./peSectionHeader-DEa34S86.js";
import { classifyMachoVersionMinCommand, init_machoDylibCommand, init_machoPlatform, init_machoSectionHeader, init_machoSegmentHeader, machoDylibFieldsSize, machoSectionHeaderSize, machoSegmentHeaderSize, machoSegmentSectionTableFits, readMachoDylibFields, readMachoSectionHeader, readMachoSegmentHeader } from "./resources-CK9M-Lve.js";
import { createAnalysisProfile, init_analysisProfile } from "./evidence-DV6bNxTV.js";
import { APPLE_DISPATCH_TARGET_APPLICABILITY, init_objcSwiftMetadata } from "./nativeProviderOutput-DGN_Ep3s.js";
import { NATIVE_MACOS_TOOL_CONTRACTS, init_nativeToolContracts } from "./nativeToolContracts-cLSgHt1y.js";
import { createHash } from "node:crypto";

// dist/domain/apple/machoCommandNames.js
var withoutRequiredByDyld, DYLIB_COMMANDS, LC_STR_COMMANDS, loadCommandLimit, PROJECTED_ENVELOPE_BYTES, PROJECTED_COMMAND_BYTES, PROJECTED_SECTION_BYTES, PROJECTED_CHILD_BYTES, PROJECTED_STRING_EXPANSION, DEFAULT_PROJECTED_BYTES, COMMAND_STRING_PREFIX_BYTES, projectSection, readMachoCommandNames;
function init_machoCommandNames() {
	return (init_machoCommandNames = __esmMin((() => {
		init_machoDylibCommand();
		init_machoLoadCommandCodes();
		init_machoLoadCommands();
		init_machoPlatform();
		init_machoSegmentHeader();
		init_machoSectionHeader();
		init_parseFailure();
		init_internalInvariant();
		init_isSafeByteRange();
		withoutRequiredByDyld = (code) => code & ~LC_REQ_DYLD;
		DYLIB_COMMANDS = new Set([
			LC.LOAD_DYLIB,
			LC.ID_DYLIB,
			withoutRequiredByDyld(LC.LOAD_WEAK_DYLIB),
			LC.LOAD_WEAK_DYLIB,
			withoutRequiredByDyld(LC.REEXPORT_DYLIB),
			LC.REEXPORT_DYLIB,
			LC.LAZY_LOAD_DYLIB,
			withoutRequiredByDyld(LC.LOAD_UPWARD_DYLIB),
			LC.LOAD_UPWARD_DYLIB
		]);
		LC_STR_COMMANDS = new Set([
			...DYLIB_COMMANDS,
			LC.LOADFVMLIB,
			LC.IDFVMLIB,
			LC.FVMFILE,
			LC.PREBOUND_DYLIB,
			LC.LOAD_DYLINKER,
			LC.ID_DYLINKER,
			LC.SUB_FRAMEWORK,
			LC.SUB_UMBRELLA,
			LC.SUB_CLIENT,
			LC.SUB_LIBRARY,
			LC.RPATH,
			LC.DYLD_ENVIRONMENT,
			LC.TARGET_TRIPLE
		]);
		loadCommandLimit = (maximum, unit) => decodeLimit("macho", `Mach-O load-command ${unit === "projected_bytes" ? "projected bytes" : unit} exceed the retained output budget`, {
			name: `macho_load_command_${unit}`,
			maximum
		});
		PROJECTED_ENVELOPE_BYTES = 8192;
		PROJECTED_COMMAND_BYTES = 2048;
		PROJECTED_SECTION_BYTES = 2048;
		PROJECTED_CHILD_BYTES = 256;
		PROJECTED_STRING_EXPANSION = 24;
		DEFAULT_PROJECTED_BYTES = 64 * 1024 * 1024;
		COMMAND_STRING_PREFIX_BYTES = 4096;
		projectSection = (section, retainBytes) => ({
			name: retainBytes(section.nameBytes),
			segmentName: retainBytes(section.segmentNameBytes),
			address: section.address,
			size: section.size,
			fileOffset: section.offset,
			alignmentExponent: section.alignmentExponent,
			relocationOffset: section.relocationOffset,
			relocationCount: section.relocationCount,
			reserved1: section.reserved1,
			reserved2: section.reserved2,
			...section.reserved3 === undefined ? {} : { reserved3: section.reserved3 },
			flags: section.flags
		});
		readMachoCommandNames = async (read, imageSize, maximumStringBytes, maximumRecords, maximumProjectedBytes = DEFAULT_PROJECTED_BYTES, admittedHeader) => {
			if (!Number.isSafeInteger(maximumStringBytes) || maximumStringBytes < 0 || !Number.isSafeInteger(maximumRecords) || maximumRecords < 0 || !Number.isSafeInteger(maximumProjectedBytes) || maximumProjectedBytes < 0) throw invariantViolation("Mach-O read limits must be nonnegative safe integers");
			const exact = async (offset, size) => {
				if (!isSafeByteRange(offset, size) || offset > imageSize - size) throw malformedInput("macho", "Mach-O range exceeds selected slice");
				const value = await read(offset, size);
				if (value.byteLength !== size) throw truncatedInput("macho", "Mach-O range is truncated");
				return value;
			};
			let table;
			if (admittedHeader !== undefined) {
				table = admittedHeader;
			} else {
				const header = await exact(0, Math.min(32, imageSize));
				const parsed = readMachoLoadCommandTableHeader(header, imageSize);
				if (!parsed.ok) throw malformedInput("macho", parsed.error);
				if (parsed.value === null) throw malformedInput("macho", "Selected slice is not Mach-O");
				table = parsed.value;
			}
			const cursor = new MachoLoadCommandCursor(table);
			if (table.commandCount > maximumRecords) throw loadCommandLimit(maximumRecords, "records");
			let projectedBytes = 0;
			const chargeProjection = (count, perItem) => {
				if (count > Math.floor((maximumProjectedBytes - projectedBytes) / perItem)) throw loadCommandLimit(maximumProjectedBytes, "projected_bytes");
				projectedBytes += count * perItem;
			};
			chargeProjection(1, PROJECTED_ENVELOPE_BYTES);
			chargeProjection(table.commandCount, PROJECTED_COMMAND_BYTES);
			let records = table.commandCount;
			let retainedStringBytes = 0;
			const stringAllowance = () => Math.min(maximumStringBytes - retainedStringBytes, Math.floor((maximumProjectedBytes - projectedBytes) / PROJECTED_STRING_EXPANSION));
			const admitStringBytes = (count) => {
				if (count > maximumStringBytes - retainedStringBytes) throw loadCommandLimit(maximumStringBytes, "bytes");
				if (count > stringAllowance()) throw loadCommandLimit(maximumProjectedBytes, "projected_bytes");
			};
			const retain = (bytes) => {
				admitStringBytes(bytes.byteLength);
				chargeProjection(bytes.byteLength, PROJECTED_STRING_EXPANSION);
				retainedStringBytes += bytes.byteLength;
				return Uint8Array.from(bytes);
			};
			const readString = async (offset, extent, label) => {
				const length = Math.min(extent, stringAllowance() + 1);
				let bytes = await exact(offset, Math.min(length, COMMAND_STRING_PREFIX_BYTES));
				let end = bytes.indexOf(0);
				if (end < 0 && bytes.byteLength < length) {
					bytes = await exact(offset, length);
					end = bytes.indexOf(0);
				}
				if (end < 0) {
					if (length < extent) admitStringBytes(length);
					throw malformedInput("macho", `${label} is unterminated`);
				}
				return retain(bytes.subarray(0, end));
			};
			const commands = [];
			while (cursor.nextOffset !== null) {
				const row = cursor.read(await exact(table.headerSize + cursor.nextOffset, 8));
				if (!row.ok) throw malformedInput("macho", row.error);
				const frame = row.value;
				const at = table.headerSize + frame.offset;
				const fixedNames = machoFixedWordFieldNames(frame.command);
				let fixedFields;
				if (fixedNames !== undefined) {
					const byteLength = fixedNames.length * 4;
					const decoded = frame.size < 8 + byteLength ? null : decodeMachoFixedWordFields(frame.command, await exact(at + 8, byteLength), table.littleEndian);
					if (decoded === null) throw malformedInput("macho", "Mach-O fixed command fields are truncated");
					fixedFields = decoded;
				}
				const segmentWide = frame.command === LC.SEGMENT_64 ? true : frame.command === LC.SEGMENT ? false : null;
				let segmentName;
				let segmentFacts;
				let sections;
				if (segmentWide !== null) {
					const segmentHeaderSize = machoSegmentHeaderSize(segmentWide);
					if (frame.size < segmentHeaderSize) throw malformedInput("macho", "Mach-O segment is truncated");
					const segmentBytes = await exact(at, segmentHeaderSize);
					const segment = readMachoSegmentHeader(segmentBytes, segmentWide, table.littleEndian);
					if (!segment.ok) throw malformedInput("macho", segment.error.message);
					const width = machoSectionHeaderSize(segmentWide);
					if (!machoSegmentSectionTableFits(segment.value, frame.size, segmentWide)) throw malformedInput("macho", "Mach-O section table is truncated");
					if (segment.value.sectionCount > maximumRecords - records) throw loadCommandLimit(maximumRecords, "records");
					chargeProjection(segment.value.sectionCount, PROJECTED_SECTION_BYTES);
					records += segment.value.sectionCount;
					segmentName = retain(segment.value.nameBytes);
					segmentFacts = {
						address: segment.value.address,
						memorySize: segment.value.memorySize,
						fileOffset: segment.value.fileOffset,
						fileSize: segment.value.fileSize,
						maxProtection: segment.value.maxProtection,
						protection: segment.value.protection,
						flags: segment.value.flags
					};
					sections = [];
					for (let i = 0; i < segment.value.sectionCount; i++) {
						const sectionBytes = await exact(at + segmentHeaderSize + i * width, width);
						const section = readMachoSectionHeader(sectionBytes, segmentWide, table.littleEndian);
						if (!section.ok) throw malformedInput("macho", section.error.message);
						sections.push(projectSection(section.value, retain));
					}
				}
				let commandString;
				let commandStringOffset;
				let dylib;
				if (LC_STR_COMMANDS.has(frame.command)) {
					if (frame.size < 12) throw malformedInput("macho", "Mach-O command string offset is truncated");
					const data = await exact(at + 8, 4);
					const offset = machoWordReader(data, table.littleEndian).u32(0);
					const minimum = DYLIB_COMMANDS.has(frame.command) ? 24 : frame.command === LC.LOADFVMLIB || frame.command === LC.IDFVMLIB || frame.command === LC.PREBOUND_DYLIB ? 20 : frame.command === LC.FVMFILE ? 16 : 12;
					if (offset < minimum || offset >= frame.size) throw malformedInput("macho", "Mach-O command string offset is invalid");
					commandString = await readString(at + offset, frame.size - offset, "Mach-O command string");
					commandStringOffset = offset;
					if (DYLIB_COMMANDS.has(frame.command)) dylib = readMachoDylibFields(await exact(at + 12, machoDylibFieldsSize(frame.command, offset)), frame.command, offset, table.littleEndian);
				}
				let prebound;
				if (frame.command === LC.PREBOUND_DYLIB) {
					if (frame.size < 20) throw malformedInput("macho", "Mach-O prebound dylib command is truncated");
					const data = await exact(at + 12, 8);
					const view = machoWordReader(data, table.littleEndian);
					const moduleCount = view.u32(0);
					const linkedModulesOffset = view.u32(4);
					const length = Math.ceil(moduleCount / 8);
					if (linkedModulesOffset < 20 || linkedModulesOffset > frame.size - length) throw malformedInput("macho", "Mach-O prebound module bitmap exceeds its command");
					admitStringBytes(length);
					prebound = {
						moduleCount,
						linkedModulesOffset,
						linkedModules: retain(await exact(at + linkedModulesOffset, length))
					};
				}
				let fvmlib;
				if (frame.command === LC.LOADFVMLIB || frame.command === LC.IDFVMLIB) {
					if (frame.size < 20) throw malformedInput("macho", "Mach-O fvmlib command is truncated");
					const data = await exact(at + 12, 8);
					const view = machoWordReader(data, table.littleEndian);
					fvmlib = {
						minorVersion: view.u32(0),
						headerAddress: view.u32(4)
					};
				}
				let fvmfile;
				if (frame.command === LC.FVMFILE) {
					if (frame.size < 16) throw malformedInput("macho", "Mach-O fvmfile command is truncated");
					const data = await exact(at + 12, 4);
					fvmfile = { headerAddress: machoWordReader(data, table.littleEndian).u32(0) };
				}
				let linkerOptions;
				if (frame.command === LC.LINKER_OPTION) {
					if (frame.size < 12) throw malformedInput("macho", "Mach-O linker option count is truncated");
					const countBytes = await exact(at + 8, 4);
					const count = machoWordReader(countBytes, table.littleEndian).u32(0);
					if (count > frame.size - 12) throw malformedInput("macho", "Mach-O linker option table is truncated");
					if (count > maximumRecords - records) throw loadCommandLimit(maximumRecords, "records");
					chargeProjection(count, PROJECTED_CHILD_BYTES);
					records += count;
					linkerOptions = [];
					let offset = 12;
					let current = new Uint8Array(0);
					let currentLength = 0;
					while (linkerOptions.length < count && offset < frame.size) {
						const length = Math.min(frame.size - offset, 4096);
						const bytes = await exact(at + offset, length);
						offset += length;
						for (const byte of bytes) {
							if (byte === 0) {
								linkerOptions.push(retain(current.subarray(0, currentLength)));
								current = new Uint8Array(0);
								currentLength = 0;
								if (linkerOptions.length === count) break;
							} else {
								const remaining = stringAllowance();
								if (currentLength >= remaining) admitStringBytes(currentLength + 1);
								if (currentLength === current.byteLength) {
									const capacity = Math.min(remaining, Math.max(32, current.byteLength * 2));
									const expanded = new Uint8Array(capacity);
									expanded.set(current);
									current = expanded;
								}
								current[currentLength++] = byte;
							}
						}
					}
					if (linkerOptions.length !== count) throw malformedInput("macho", "Mach-O linker option is unterminated");
				}
				let legacyBuild;
				const versionMin = classifyMachoVersionMinCommand(frame.command, frame.size);
				if (versionMin?.kind === "truncated") throw malformedInput("macho", "Mach-O minimum version command is truncated");
				if (versionMin?.kind === "exact") {
					const bytes = await exact(at + 8, 8);
					const view = machoWordReader(bytes, table.littleEndian);
					legacyBuild = {
						platform: versionMin.platform,
						version: view.u32(0),
						sdk: view.u32(4)
					};
				}
				let note;
				if (frame.command === LC.NOTE) {
					if (frame.size < 40) throw malformedInput("macho", "Mach-O note command is truncated");
					const data = await exact(at + 8, 32);
					const view = machoWordReader(data, table.littleEndian);
					note = {
						owner: retain(data.subarray(0, 16)),
						offset: view.word(16, 64),
						size: view.word(24, 64)
					};
				}
				let fileset;
				let filesetStringStartsAfterHeader = false;
				let filesetStringEnd;
				if (frame.command === LC.FILESET_ENTRY) {
					if (frame.size < 32) throw malformedInput("macho", "Mach-O fileset command is truncated");
					const data = await exact(at + 8, 24);
					const view = machoWordReader(data, table.littleEndian);
					const offset = view.u32(16);
					if (offset < 32 || offset >= frame.size) throw malformedInput("macho", "Mach-O fileset entry string offset is invalid");
					filesetStringStartsAfterHeader = offset === 32;
					const entryId = await readString(at + offset, frame.size - offset, "Mach-O fileset entry string");
					fileset = {
						address: view.word(0, 64),
						fileOffset: view.word(8, 64),
						entryId,
						reserved: view.u32(20)
					};
					filesetStringEnd = offset + entryId.byteLength + 1;
				}
				let uuid;
				if (frame.command === LC.UUID) {
					if (frame.size < 24) throw malformedInput("macho", "Mach-O UUID command is truncated");
					uuid = Uint8Array.from(await exact(at + 8, 16));
				}
				let entrypoint;
				if (frame.command === LC.MAIN) {
					if (frame.size < 24) throw malformedInput("macho", "Mach-O entrypoint command is truncated");
					const bytes = await exact(at + 8, 16);
					const view = machoWordReader(bytes, table.littleEndian);
					entrypoint = {
						offset: view.word(0, 64),
						stackSize: view.word(8, 64)
					};
				}
				let build;
				if (frame.command === LC.BUILD_VERSION) {
					if (frame.size < 24) throw malformedInput("macho", "Mach-O build version command is truncated");
					const header = await exact(at + 8, 16);
					const view = machoWordReader(header, table.littleEndian);
					const toolCount = view.u32(12);
					if (toolCount > Math.floor((frame.size - 24) / 8)) throw malformedInput("macho", "Mach-O build tool table is truncated");
					if (toolCount > maximumRecords - records) throw loadCommandLimit(maximumRecords, "records");
					chargeProjection(toolCount, PROJECTED_CHILD_BYTES);
					records += toolCount;
					const tools = [];
					for (let i = 0; i < toolCount; i++) {
						const tool = await exact(at + 24 + i * 8, 8);
						const toolView = machoWordReader(tool, table.littleEndian);
						tools.push({
							tool: toolView.u32(0),
							version: toolView.u32(4)
						});
					}
					build = {
						platform: view.u32(0),
						minimumOs: view.u32(4),
						sdk: view.u32(8),
						tools
					};
				}
				const fullyDecoded = linkerOptions !== undefined && frame.size === 12 + linkerOptions.reduce((total, option) => total + option.byteLength + 1, 0) || note !== undefined && frame.size === 40 || fileset !== undefined && filesetStringStartsAfterHeader && filesetStringEnd === frame.size || fixedNames !== undefined && frame.size === 8 + fixedNames.length * 4 || uuid !== undefined && frame.size === 24 || entrypoint !== undefined && frame.size === 24 || legacyBuild !== undefined || segmentWide !== null && sections !== undefined && frame.size === (segmentWide ? 72 : 56) + sections.length * (segmentWide ? 80 : 68) || build !== undefined && frame.size === 24 + build.tools.length * 8;
				let rawSha256 = null;
				if (!fullyDecoded && frame.size <= maximumStringBytes) {
					const digest = createHash("sha256");
					for (let position = 0; position < frame.size;) {
						const length = Math.min(64 * 1024, frame.size - position);
						digest.update(await exact(at + position, length));
						position += length;
					}
					rawSha256 = digest.digest("hex");
				}
				commands.push({
					index: frame.index,
					command: frame.command,
					offset: frame.offset,
					size: frame.size,
					fullyDecoded,
					rawSha256,
					...fixedFields === undefined ? {} : { fixedFields },
					...segmentName === undefined || sections === undefined || segmentFacts === undefined ? {} : {
						segmentName,
						segment: segmentFacts,
						sections
					},
					...commandString === undefined ? {} : { commandString },
					...commandStringOffset === undefined ? {} : { commandStringOffset },
					...dylib === undefined ? {} : { dylib },
					...legacyBuild === undefined ? {} : { legacyBuild },
					...linkerOptions === undefined ? {} : { linkerOptions },
					...note === undefined ? {} : { note },
					...fileset === undefined ? {} : { fileset },
					...prebound === undefined ? {} : { prebound },
					...fvmlib === undefined ? {} : { fvmlib },
					...fvmfile === undefined ? {} : { fvmfile },
					...uuid === undefined ? {} : { uuid },
					...entrypoint === undefined ? {} : { entrypoint },
					...build === undefined ? {} : { build }
				});
			}
			const end = cursor.finish();
			if (!end.ok) throw malformedInput("macho", end.error);
			return {
				sliceSize: imageSize,
				header: {
					wide: table.wide,
					littleEndian: table.littleEndian,
					cpuType: table.identity.cpuType,
					cpuSubtype: table.identity.cpuSubtype,
					fileType: table.fileType,
					flags: table.flags
				},
				commands
			};
		};
	})))();
}

// dist/native/NativeMacosProviderIdentity.js
var NATIVE_MACOS_PROVIDER_IDENTITY;
function init_NativeMacosProviderIdentity() {
	return (init_NativeMacosProviderIdentity = __esmMin((() => {
		NATIVE_MACOS_PROVIDER_IDENTITY = Object.freeze({
			id: "native-macos",
			name: "macOS native inspection utilities",
			version: null
		});
	})))();
}

// dist/native/NativeMacOSProviderMetadata.js
var APPLE_DISPATCH_METADATA_ANALYSIS_PROFILE, OWNED_PROCESS_OPERATIONS, nativeMacOSCapabilities;
function init_NativeMacOSProviderMetadata() {
	return (init_NativeMacOSProviderMetadata = __esmMin((() => {
		init_NativeMacosProviderIdentity();
		init_analysisProfile();
		init_nativeToolContracts();
		init_objcSwiftMetadata();
		APPLE_DISPATCH_METADATA_ANALYSIS_PROFILE = createAnalysisProfile({
			id: NATIVE_MACOS_PROVIDER_IDENTITY.id,
			name: NATIVE_MACOS_PROVIDER_IDENTITY.name,
			version: "apple-metadata-reader-9"
		}, {
			operation: "inspect_native_dispatch_metadata",
			reader: "apple-dispatch-metadata",
			revision: 9
		});
		OWNED_PROCESS_OPERATIONS = new Set(["observe_native_calls"]);
		nativeMacOSCapabilities = (platform) => {
			const available = platform === "darwin";
			return Object.freeze([...NATIVE_MACOS_TOOL_CONTRACTS, { name: "inspect_native_dispatch_metadata" }].map((contract) => {
				const availability = available ? {
					available: true,
					reason: null
				} : {
					available: false,
					availabilityCode: "unsupported_host",
					reason: "Native macOS utilities require macOS."
				};
				return Object.freeze({
					provider: NATIVE_MACOS_PROVIDER_IDENTITY,
					operation: contract.name,
					...contract.name === "inspect_native_dispatch_metadata" ? {
						analysisProfile: APPLE_DISPATCH_METADATA_ANALYSIS_PROFILE,
						targetApplicability: APPLE_DISPATCH_TARGET_APPLICABILITY
					} : {},
					...availability,
					effects: Object.freeze({
						mutatesArtifact: false,
						launchesProcess: contract.name !== "inspect_native_dispatch_metadata",
						mayShowUi: OWNED_PROCESS_OPERATIONS.has(contract.name),
						mayAccessNetwork: OWNED_PROCESS_OPERATIONS.has(contract.name),
						mayWriteFilesystem: "effects" in contract && contract.effects.writesFilesystem,
						changesPermissions: false,
						requiresRoot: false
					}),
					limitations: Object.freeze(["Availability and textual formats depend on the installed macOS/Xcode toolchain."])
				});
			}));
		};
	})))();
}

export { APPLE_DISPATCH_METADATA_ANALYSIS_PROFILE, NATIVE_MACOS_PROVIDER_IDENTITY, init_NativeMacOSProviderMetadata, init_NativeMacosProviderIdentity, init_machoCommandNames, nativeMacOSCapabilities, readMachoCommandNames };