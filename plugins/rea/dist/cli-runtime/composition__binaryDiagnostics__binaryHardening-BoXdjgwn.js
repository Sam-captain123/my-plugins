import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { BinaryFormatFailure, BinaryReader, BinaryResourceFailure, DEFAULT_NATIVE_STRUCTURE_BYTES, LC, admitMachoSymtabRanges, bufferView, exactBinaryNumber, hasDosMzMagic, hasElfMagic, init_binaryContainer, init_dosMz, init_machoContainer, init_machoCpuIdentity, init_machoLoadCommandCodes, init_machoLoadCommands, init_partitionPoint, machoArchitectureName, machoKnownArm64Subtype, nativeStructureFailure, partitionPoint, readMachoLinkeditDataCommand, readMachoSymtabCommand, rejectMalformedBinary, validateFatSliceIdentity } from "./peSectionHeader-DEa34S86.js";
import { err, init_result, ok } from "./cliBuiltinArguments-0yBMiUKC.js";
import { init_parseFailureAnalysisError, isParseLimit, parseLimitConstraint } from "./zstandardFrameAllowance-mH_4UiF7.js";
import { ArtifactReaderFailure, ArtifactResourceScope, admitMachoSectionPayload, admitMachoSegmentCommand, artifactFileCeilingConstraint, artifactReadBudgetConstraint, assertArtifactReadActive, closeArtifactScope, decodeMachoFixedName, frameLoadCommands, init_ArtifactFileOperation, init_ArtifactReader, init_ArtifactResourceScope, init_StableArtifactFailure, init_appleMachoNames, init_artifactReadBudget, init_machoEncryptionReader, init_machoLoadCommandReader, init_machoSectionHeader, init_machoSegmentHeader, init_readStableArtifact, init_resources, readFailureError, readMachoContainer, readMachoEncryption, readMachoSectionHeader, readMachoSegmentHeader, readSliceCommandTable, withStableArtifactHandle, yieldArtifactRead } from "./resources-CK9M-Lve.js";
import { firstKeyed, init_keyedCollection, keyedBy, uniqueKeyed } from "./keyedCollection-B8NCwTK9.js";
import { createEvidence, init_evidence } from "./evidence-DV6bNxTV.js";
import { elfArchitecture, init_elfFixedHeader } from "./elfFixedHeader-BzaHd_aX.js";
import { admitElfLoadSegment, init_elfProgramHeader } from "./elfRawTableDeclarations-BKJiXpVG.js";
import { init_classifyProviderFailure, projectOfflineArtifactFailure } from "./classifyProviderFailure-NQTOGf6q.js";
import { BINARY_HARDENING_PROVIDER, init_investigationProviders } from "./investigationProviders-DAFzRdfl.js";
import { init_peMachine, peSubjectArchitecture } from "./peMachine-DfqfFDvE.js";
import { init_binaryTarget, machoBinaryArchitecture } from "./binaryTarget-D30Ns0oD.js";
import { init_nativeStructureBudget, nativeStructureConstraint } from "./nativeStructureBudget-KP1zkyME.js";
import { init_elfNotes } from "./peResources-uBUMet7x.js";
import { init_peAddressSpace, peImageBaseHex } from "./peAddressSpace-CjACc1O0.js";
import { BINARY_HARDENING_LIMITATIONS, BINARY_HARDENING_TABLE_ENTRY_LIMIT, ELF_HARDENING_PROPERTIES, MACHO_HARDENING_PROPERTIES, MAX_BINARY_HARDENING_SYMBOL_NAME_BYTES, MAX_BINARY_HARDENING_SYMBOL_SCAN_BYTES, MAX_INSPECT_BINARY_HARDENING_FILE_BYTES, MAX_INSPECT_PE_LOAD_CONFIG_CALLBACKS, PE_HARDENING_PROPERTIES, binaryHardeningBudgetLimit, binaryHardeningSchema, hardeningPropertiesFor, init_binaryHardening as init_binaryHardening$1, init_peLoadConfig, inspectBinaryHardeningInputSchema, loadConfigFieldLayout, normalizeBinaryHardeningTableEntryBudget, observedHardeningRow } from "./binaryDiagnosticsToolContracts-DHY5exyd.js";
import { executeArtifactInspection, init_ArtifactInspectionExecution, reportAtPath } from "./ArtifactInspectionExecution-vF9jiE7r.js";
import { bufferByteSource, init_byteSource, readByteSourceSlice } from "./byteSource-CdH7Tnnx.js";
import { elfStringTableText, init_elfStringTable, observeElfStringTableEntry, observeElfStringTableWindow } from "./elfStringTable-Bmuyadmz.js";
import { ELF_PT_GNU_PROPERTY, ELF_PT_GNU_RELRO, ELF_PT_GNU_STACK, assertElfDeclaredRangesFromBuffer, assertElfDeclaredRangesFromReader, init_nativeSectionDirectory, readElfDirectoryFromBuffer, readElfDirectoryFromReader } from "./nativeSectionDirectory-B-155NHF.js";
import { elfSymbolSize, init_elfSymbol, readElfSymbolFieldsAt } from "./elfSymbol-DHBFkH1g.js";
import { init_peImage, readPeImage, readPeImageFromReader } from "./peImage-DC-QN10B.js";
import { DT_FLAGS, DT_FLAGS_1, DT_GNU_HASH, DT_HASH, DT_RPATH, DT_RUNPATH, DT_STRSZ, DT_STRTAB, DT_SYMENT, DT_SYMTAB, elfDynamicTableGeometry, init_elfDynamicEntry, walkElfDynamicTable } from "./elfDynamicEntry-DvfHnb-j.js";
import { init_elfHashSymbolCount, readElfGnuHashSymbolCountSteps, readElfHashSymbolCount } from "./elfHashSymbolCount-7RIik7HS.js";
import { elfNoteAlignment, elfNoteSectionStorage, elfNoteSpanOverlapIndex, init_elfNoteLayout, sortElfNoteSpans } from "./elfNoteLayout-DAAxiyuc.js";
import { BinaryDiagnosticService, init_BinaryDiagnosticService } from "./BinaryDiagnosticService-BQoIWkFC.js";
import { init_artifactReadBudget as init_artifactReadBudget$1, maxFileBytesReadBudget } from "./artifactReadBudget-DrfbPg7E.js";
import { init_ElfNoteParser, readGnuPropertyWordsSteps } from "./ElfNoteParser-wQ9BRNjF.js";
import { init_PeLoadConfigParser, parsePeLoadConfigFromReader } from "./PeLoadConfigParser-Cgko490O.js";

// dist/application/binaryDiagnostics/BinaryHardeningService.js
var OPERATION$2, BinaryHardeningService, fileOffsetRange, sameLimitations, validImage, validReport;
function init_BinaryHardeningService() {
	return (init_BinaryHardeningService = __esmMin((() => {
		init_BinaryDiagnosticService();
		init_evidence();
		init_binaryHardening$1();
		init_ArtifactInspectionExecution();
		OPERATION$2 = "inspect_binary_hardening";
		BinaryHardeningService = class extends BinaryDiagnosticService {
			inspect(rawInput, options) {
				return executeArtifactInspection({
					operation: OPERATION$2,
					inputSchema: inspectBinaryHardeningInputSchema,
					outputSchema: binaryHardeningSchema,
					provider: this.provider,
					invalidOutputMessage: "Binary hardening provider returned malformed output or changed artifact identity.",
					validateReport: reportAtPath(validReport),
					buildEvidence: (value, identity, parameters) => {
						const architecture = value.images.length === 1 ? value.images[0]?.architecture : null;
						const format = value.format === "mach-o" && value.images.some((image) => image.slice !== null) ? "mach-o-universal" : value.format;
						const located = (start, end) => fileOffsetRange(start, end, value.artifact.bytes);
						const locations = [{
							kind: "artifact-path",
							path: value.artifact.path
						}, ...value.images.flatMap((image) => {
							const slice = image.slice === null ? undefined : located(image.slice.file_offset, image.slice.file_offset + image.slice.size);
							const rows = image.rows.flatMap((entry) => {
								if (entry.location === null) return [];
								const range = located(entry.location.offset, entry.location.offset + entry.location.bytes);
								return range === undefined ? [] : [range];
							});
							return slice === undefined ? rows : [slice, ...rows];
						})];
						const derived = value.images.some((image) => image.rows.some((entry) => entry.confidence === "derived"));
						return createEvidence({
							path: value.artifact.path,
							format,
							sha256: value.artifact.sha256,
							...architecture === null || architecture === undefined ? {} : { architecture }
						}, identity, {
							operation: OPERATION$2,
							parameters,
							result: value,
							confidence: derived ? "derived" : "observed",
							limitations: value.limitations,
							locations
						});
					}
				}, rawInput, options);
			}
		};
		fileOffsetRange = (start, end, bytes) => {
			if (!Number.isSafeInteger(start) || !Number.isSafeInteger(end) || start < 0 || end <= start || end > bytes) return undefined;
			return {
				kind: "file-offset-range",
				start,
				end
			};
		};
		sameLimitations = (limitations) => limitations.length === BINARY_HARDENING_LIMITATIONS.length && limitations.every((entry, index) => entry === BINARY_HARDENING_LIMITATIONS[index]);
		validImage = (image, format, bytes, requireSlice) => {
			if (image.format !== format) return false;
			if (format !== "mach-o" && (image.slice !== null || image.status !== "parsed")) return false;
			if (requireSlice && image.slice === null) return false;
			if (image.slice !== null && image.status === "parsed") {
				const end = image.slice.file_offset + image.slice.size;
				if (image.slice.size < 1 || image.slice.file_offset > bytes || end > bytes) return false;
			}
			if (image.status !== "parsed") return format === "mach-o" && image.slice !== null && image.rows.length === 0 && image.reason !== null && (image.status === "malformed" || image.status === "unknown");
			if (image.reason !== null) return false;
			const expected = hardeningPropertiesFor(format);
			if (image.rows.length !== expected.length || image.rows.some((entry, index) => entry.property !== expected[index])) return false;
			return image.rows.every((entry) => {
				if (entry.property === "hardened_runtime") return entry.state === "unknown" && entry.next_probe === "inspect_signature";
				if (entry.next_probe !== null) return false;
				if (entry.location === null) return true;
				return entry.location.offset <= bytes - entry.location.bytes && entry.location.offset + entry.location.bytes <= bytes;
			});
		};
		validReport = (report, input) => sameLimitations(report.limitations) && report.images.length >= 1 && report.images.every((image) => validImage(image, report.format, report.artifact.bytes, report.images.length > 1));
	})))();
}

// dist/native/hardening/HardeningSymbolNameWindow.js
var STREAM_WINDOW_BYTES, HardeningSymbolNameWindow;
function init_HardeningSymbolNameWindow() {
	return (init_HardeningSymbolNameWindow = __esmMin((() => {
		init_elfStringTable();
		init_binaryHardening$1();
		STREAM_WINDOW_BYTES = 65536;
		HardeningSymbolNameWindow = class {
			#start = 0;
			#bytes = Buffer.alloc(0);
			readLength(remaining) {
				return Math.min(Math.max(STREAM_WINDOW_BYTES, MAX_BINARY_HARDENING_SYMBOL_NAME_BYTES), remaining);
			}
			cachedAt(position, remaining) {
				const offset = position - this.#start;
				if (offset < 0 || offset >= this.#bytes.length) return null;
				const observed = this.#observe(offset, remaining);
				return observed.state === "truncated" && observed.scanLimited && observed.examinedBytes < 65536 ? null : observed;
			}
			replace(position, remaining, bytes) {
				this.#start = position;
				this.#bytes = bytes;
				return this.#observe(0, remaining);
			}
			#observe(offset, remaining) {
				return observeElfStringTableWindow(this.#bytes.subarray(offset, offset + MAX_BINARY_HARDENING_SYMBOL_NAME_BYTES), remaining);
			}
		};
	})))();
}

// dist/native/hardening/ElfHardening.js
function* readSlice(offset, length) {
	if (length <= 0) return Buffer.alloc(0);
	return yield {
		kind: "read",
		offset,
		length
	};
}
function* elfHardeningSteps(fileSize, directory, signal, structureBytes, maxTableEntries) {
	const { bits, little, machine, programs, sections } = directory;
	const headerWidth = bits === 64 ? 56 : 32;
	const propertyAlign = bits === 64 ? 8 : 4;
	const loads = programs.filter(isSpan).filter((program) => program.type === 1);
	for (const load of loads) {
		const admitted = admitElfLoadSegment({
			virtualAddress: load.virtual_address,
			memorySize: load.memory_size,
			fileSize: load.file_size
		}, bits);
		if (!admitted.ok) rejectMalformedBinary(admitted.error.message);
	}
	const mapVa = (va, size) => mapVirtualAddress(loads, va, size);
	const one = (type, label) => {
		const found = programs.filter((program) => program.type === type);
		if (found.length > 1) rejectMalformedBinary(`ELF image has more than one ${label}`);
		return found[0] ?? null;
	};
	const dynamicPrograms = programs.filter((program) => program.type === 2);
	if (dynamicPrograms.length > 1) rejectMalformedBinary("ELF image has more than one PT_DYNAMIC");
	const interp = one(3, "PT_INTERP");
	if (interp !== null) yield* admitInterp(interp);
	const stack = one(ELF_PT_GNU_STACK, "PT_GNU_STACK");
	const relro = one(ELF_PT_GNU_RELRO, "PT_GNU_RELRO");
	const propertyProgram = one(ELF_PT_GNU_PROPERTY, "PT_GNU_PROPERTY");
	const dynamic = dynamicPrograms[0] === undefined ? null : yield* readDynamic(fileSize, dynamicPrograms[0], bits, little, mapVa, structureBytes, maxTableEntries);
	let symbols;
	try {
		symbols = yield* readSymbols(fileSize, sections, dynamic, little, mapVa, bits, maxTableEntries, signal);
	} catch (cause) {
		if (!(cause instanceof BinaryResourceFailure)) throw cause;
		symbols = {
			state: "unresolved",
			reason: cause.message,
			...EMPTY_SYMBOL_MATCHES
		};
	}
	const features = yield* readFeatureNotes(fileSize, sections, propertyProgram, programs.filter((program) => program.type === 4), little, propertyAlign, signal);
	const rpathRow = directory.elf_type !== ET_EXEC && directory.elf_type !== ET_DYN ? row({
		property: "rpath",
		state: "not_applicable",
		confidence: "observed",
		basis: `e_type ${String(directory.elf_type)} is neither ET_EXEC nor ET_DYN, so this linked-image property does not apply.`,
		location: {
			offset: 16,
			bytes: 2
		}
	}) : programs.length === 0 ? unreadProgramsRow("rpath") : yield* pathRow("rpath", "DT_RPATH", dynamic);
	const runpathRow = directory.elf_type !== ET_EXEC && directory.elf_type !== ET_DYN ? row({
		property: "runpath",
		state: "not_applicable",
		confidence: "observed",
		basis: `e_type ${String(directory.elf_type)} is neither ET_EXEC nor ET_DYN, so this linked-image property does not apply.`,
		location: {
			offset: 16,
			bytes: 2
		}
	}) : programs.length === 0 ? unreadProgramsRow("runpath") : yield* pathRow("runpath", "DT_RUNPATH", dynamic);
	const linkedRow = (property, build) => directory.elf_type !== ET_EXEC && directory.elf_type !== ET_DYN ? row({
		property,
		state: "not_applicable",
		confidence: "observed",
		basis: `e_type ${String(directory.elf_type)} is neither ET_EXEC nor ET_DYN, so this linked-image property does not apply.`,
		location: {
			offset: 16,
			bytes: 2
		}
	}) : programs.length === 0 ? unreadProgramsRow(property) : build();
	const rows = [
		pieRow(directory.elf_type, interp, dynamic, headerWidth, programs.length),
		linkedRow("nx", () => nxRow(stack, machine, bits)),
		linkedRow("relro", () => relroRow(relro, dynamic, headerWidth)),
		symbolRow("stack_protector", symbols, symbols.stackProtector, "No __stack_chk_fail symbol was found in the dynamic symbol table. A static or stripped image can omit that import while still using a stack protector.", "The dynamic symbol table is absent, so stack protector use is unknown."),
		symbolRow("fortify", symbols, symbols.fortify, "No fortify symbol was found in the dynamic symbol table. A static or stripped image can omit those imports while still using FORTIFY.", "The dynamic symbol table is absent, so FORTIFY use is unknown."),
		featureRow("cet_ibt_shstk", machine === EM_386 || machine === EM_X86_64, features.words.get(GNU_PROPERTY_X86_FEATURE_1_AND) ?? null, "CET IBT and SHSTK", features),
		featureRow("aarch64_bti_pac", machine === EM_AARCH64, features.words.get(GNU_PROPERTY_AARCH64_FEATURE_1_AND) ?? null, "AArch64 BTI and PAC", features),
		rpathRow,
		runpathRow,
		strippedRow(sections, bits)
	];
	if (rows.map(({ property }) => property).join() !== ELF_HARDENING_PROPERTIES.join()) rejectMalformedBinary("ELF hardening rows are incomplete");
	return {
		format: "elf",
		status: "parsed",
		reason: null,
		architecture: elfArchitecture(machine) ?? null,
		bits,
		byte_order: little ? "little" : "big",
		machine,
		slice: null,
		rows
	};
}
/** PIE reads this header's presence, so it must name a loadable path. */
function* admitInterp(interp) {
	const end = exactBinaryNumber(interp.file_offset + interp.file_size, "PT_INTERP range");
	const start = exactBinaryNumber(interp.file_offset, "PT_INTERP range");
	if (interp.file_size < 2n) rejectMalformedBinary("ELF PT_INTERP is not a nonempty NUL-terminated path");
	const first = yield* readSlice(start, 1);
	const last = yield* readSlice(end - 1, 1);
	if (first[0] === 0 || last[0] !== 0) rejectMalformedBinary("ELF PT_INTERP is not a nonempty NUL-terminated path");
}
/** Read a PT_DYNAMIC span already admitted by the shared declared-range pass. */
function* readDynamic(fileSize, program, bits, little, mapVa, structureBytes, maxTableEntries) {
	const offset = exactBinaryNumber(program.offset, "PT_DYNAMIC offset");
	const size = exactBinaryNumber(program.size, "PT_DYNAMIC size");
	const { width, trailingBytes } = elfDynamicTableGeometry(size, bits);
	if (trailingBytes !== 0) rejectMalformedBinary("ELF PT_DYNAMIC size is not a whole number of entries");
	if (size > structureBytes) throw nativeStructureFailure("The ELF dynamic table", size, structureBytes);
	const count = size / width;
	budget(count, "ELF dynamic table", maxTableEntries);
	const entries = new Map();
	const dynamicSlice = yield* readSlice(offset, size);
	const walked = walkElfDynamicTable(dynamicSlice, {
		bits,
		littleEndian: little
	}, SINGULAR_DYNAMIC_TAGS, ({ tag, value, offset: entryOffset, singleton }) => {
		if (singleton) entries.set(tag, {
			value,
			offset: offset + entryOffset,
			bytes: width
		});
	});
	if (!walked.ok) return rejectMalformedBinary(walked.error.kind === "duplicate-singleton" ? `ELF dynamic tag ${walked.error.tag.toString()} is duplicated` : walked.error.error);
	if (walked.value.terminatorOffset === null) rejectMalformedBinary("ELF dynamic table has no DT_NULL terminator");
	const strtab = entries.get(DT_STRTAB);
	const strsz = entries.get(DT_STRSZ);
	if (strtab === undefined !== (strsz === undefined)) rejectMalformedBinary("ELF dynamic string table is missing DT_STRTAB or DT_STRSZ");
	let stringSize = null;
	let stringFileOffset = null;
	if (strtab !== undefined && strsz !== undefined) {
		stringSize = exactBinaryNumber(strsz.value, "DT_STRSZ");
		stringFileOffset = mapVa(strtab.value, strsz.value).offset;
		if (stringSize > fileSize - stringFileOffset) rejectMalformedBinary("ELF dynamic string table extends outside the file");
	}
	return {
		flags: entries.get(30n)?.value ?? 0n,
		flags1: entries.get(1879048187n)?.value ?? 0n,
		entries,
		stringSize,
		stringFileOffset
	};
}
/**
* The loader reads DT_SYMTAB and DT_STRTAB, so section headers cannot declare
* imports. An SHT_DYNSYM section only supplies a count DT_HASH and DT_GNU_HASH
* leave open, and only while it names the same tables.
*/
function* readSymbols(fileSize, sections, dynamic, little, mapVa, bits, maxTableEntries, signal) {
	const dynsym = uniqueKeyed(keyedBy(sections, ({ type }) => type), SHT_DYNSYM);
	if (!dynsym.ok) rejectMalformedBinary("ELF image has more than one SHT_DYNSYM");
	const section = dynsym.value;
	const symtab = dynamic?.entries.get(DT_SYMTAB);
	if (dynamic === null || symtab === undefined) return section === undefined ? {
		state: "absent",
		...EMPTY_SYMBOL_MATCHES
	} : {
		state: "unresolved",
		reason: "An SHT_DYNSYM section exists, but no DT_SYMTAB declares it, so its names are not established as imports.",
		...EMPTY_SYMBOL_MATCHES
	};
	const width = elfSymbolSize(bits);
	const syment = dynamic.entries.get(DT_SYMENT);
	if (syment !== undefined && syment.value !== BigInt(width)) rejectMalformedBinary("ELF DT_SYMENT does not match the ELF class symbol width");
	if (dynamic.stringSize === null || dynamic.stringFileOffset === null) rejectMalformedBinary("ELF DT_SYMTAB is present without a dynamic string table");
	const count = (yield* symbolCount(fileSize, dynamic, bits, little, mapVa, maxTableEntries, signal)) ?? agreeingSectionCount(sections, section, dynamic, symtab, width, mapVa, maxTableEntries);
	if (count === null) return {
		state: "unresolved",
		reason: dynamic.entries.has(1879047925n) ? "DT_GNU_HASH has no hashed symbols and no agreeing SHT_DYNSYM section gives the count, so the dynamic symbol table could not be read." : "Neither DT_HASH nor DT_GNU_HASH is present and no agreeing SHT_DYNSYM section gives the count, so the dynamic symbol table could not be read.",
		...EMPTY_SYMBOL_MATCHES
	};
	budget(count, "ELF dynamic symbol table", maxTableEntries);
	const base = mapVa(symtab.value, BigInt(count * width)).offset;
	if (count * width > fileSize - base) rejectMalformedBinary("ELF dynamic symbol table extends outside the file");
	return yield* readSymbolNames(base, count, bits, little, dynamic.stringFileOffset, dynamic.stringSize);
}
function* readSymbolNames(offset, count, bits, little, stringFileOffset, stringSize) {
	const width = elfSymbolSize(bits);
	const entriesPerChunk = Math.max(1, Math.floor(STREAM_WINDOW_BYTES / width));
	let symChunk = Buffer.alloc(0);
	let symChunkFirst = 0;
	let symChunkCount = 0;
	const stringEnd = stringFileOffset + stringSize;
	const names = new HardeningSymbolNameWindow();
	let stackProtector;
	let fortify;
	let scanned = 0;
	let unterminated = false;
	for (let index = 0; index < count; index += 1) {
		if (index < symChunkFirst || index >= symChunkFirst + symChunkCount) {
			const batch = Math.min(entriesPerChunk, count - index);
			symChunk = yield* readSlice(offset + index * width, batch * width);
			symChunkFirst = index;
			symChunkCount = batch;
		}
		const symbol = readElfSymbolFieldsAt(symChunk, (index - symChunkFirst) * width, bits, little);
		if (symbol === null) rejectMalformedBinary("ELF symbol record is truncated");
		if (symbol.name_offset === 0 || symbol.section_index !== 0 || symbol.binding === STB_LOCAL) continue;
		const nameOffset = symbol.name_offset;
		if (nameOffset < 0 || nameOffset >= stringSize) rejectMalformedBinary("ELF dynamic symbol name offset is outside the string table");
		const absPos = stringFileOffset + nameOffset;
		const remaining = stringEnd - absPos;
		const observed = names.cachedAt(absPos, remaining) ?? names.replace(absPos, remaining, yield* readSlice(absPos, names.readLength(remaining)));
		if (observed.state === "outside") rejectMalformedBinary("ELF dynamic symbol name offset is outside the string table");
		scanned += observed.examinedBytes;
		if (scanned > 16777216) return {
			state: "unresolved",
			reason: `ELF symbol name scans examined more than the ${String(MAX_BINARY_HARDENING_SYMBOL_SCAN_BYTES)}-byte structural budget, so this import sign is unknown.`,
			stackProtector,
			fortify
		};
		if (observed.state === "truncated") {
			unterminated = true;
			continue;
		}
		if ((stackProtector === undefined || fortify === undefined) && observed.contentBytes >= 5 && observed.bytes[0] === 95 && observed.bytes[1] === 95) {
			const name = elfStringTableText(observed) ?? "";
			if (stackProtector === undefined && isStackProtectorSymbol(name)) stackProtector = {
				name,
				offset: stringFileOffset + nameOffset,
				bytes: observed.contentBytes
			};
			if (fortify === undefined && isFortifySymbol(name)) fortify = {
				name,
				offset: stringFileOffset + nameOffset,
				bytes: observed.contentBytes
			};
		}
	}
	return unterminated ? {
		state: "unresolved",
		reason: `An undefined dynamic symbol name has no NUL within the string table or the ${String(MAX_BINARY_HARDENING_SYMBOL_NAME_BYTES)}-byte name budget, so this import sign is unknown.`,
		stackProtector,
		fortify
	} : {
		state: "scanned",
		stackProtector,
		fortify
	};
}
function* readHashCount(fileSize, va, little, mapVa, maxTableEntries) {
	const mapping = mapVa(va, 4n);
	const headerLen = Math.min(8, Math.max(0, fileSize - mapping.offset), Number(mapping.available < 8n ? mapping.available : 8n));
	const headerBuf = yield* readSlice(mapping.offset, headerLen);
	const headerReader = new BinaryReader(headerBuf, little, "elf");
	const readWord = (relative) => {
		const end = BigInt(relative + 4);
		if (end > mapping.backed) return err("is not file-backed in its PT_LOAD");
		if (end > mapping.available) return err("crosses another PT_LOAD mapping");
		const at = mapping.offset + relative;
		if (at > fileSize - 4) return err("extends outside the file");
		if (relative + 4 <= headerBuf.length) return ok(headerReader.u32(relative));
		return ok(0);
	};
	return admitHashCount(readElfHashSymbolCount(readWord, maxTableEntries), maxTableEntries);
}
function* readGnuHashCount(fileSize, va, bits, little, mapVa, maxTableEntries, signal) {
	const mapping = mapVa(va, 4n);
	const wordBytes = bits === 64 ? 8 : 4;
	const maxAvail = Math.min(fileSize - mapping.offset, mapping.available > BigInt(Number.MAX_SAFE_INTEGER) ? Number.MAX_SAFE_INTEGER : Number(mapping.available));
	let winStart = 0;
	let winBuf = Buffer.alloc(0);
	let winReader = new BinaryReader(winBuf, little, "elf");
	const steps = readElfGnuHashSymbolCountSteps(wordBytes, maxTableEntries);
	let next = steps.next();
	while (!next.done) {
		const step = next.value;
		if (step === undefined) {
			assertArtifactReadActive(signal);
			next = steps.next(ok(0));
			continue;
		}
		const boundsOnly = typeof step === "object";
		const relative = boundsOnly ? step.offset : step;
		const end = BigInt(relative + 4);
		if (end > mapping.backed) {
			next = steps.next(err("is not file-backed in its PT_LOAD"));
			continue;
		}
		if (end > mapping.available) {
			next = steps.next(err("crosses another PT_LOAD mapping"));
			continue;
		}
		const at = mapping.offset + relative;
		if (relative < 0 || at > fileSize - 4) {
			next = steps.next(err("extends outside the file"));
			continue;
		}
		if (boundsOnly) {
			next = steps.next(ok(0));
			continue;
		}
		if (winBuf.length === 0 || relative < winStart || relative + 4 > winStart + winBuf.length) {
			const windowSize = relative < 16 ? 16 : STREAM_WINDOW_BYTES;
			const readLen = Math.min(windowSize, Math.max(0, maxAvail - relative));
			if (readLen < 4) {
				next = steps.next(err("extends outside the file"));
				continue;
			}
			winBuf = yield* readSlice(mapping.offset + relative, readLen);
			winStart = relative;
			winReader = new BinaryReader(winBuf, little, "elf");
		}
		next = steps.next(ok(winReader.u32(relative - winStart)));
	}
	return admitHashCount(next.value, maxTableEntries);
}
function* symbolCount(fileSize, dynamic, bits, little, mapVa, maxTableEntries, signal) {
	const hash = dynamic.entries.get(DT_HASH);
	const gnu = dynamic.entries.get(DT_GNU_HASH);
	const classic = hash === undefined ? null : yield* readHashCount(fileSize, hash.value, little, mapVa, maxTableEntries);
	const gnuCount = gnu === undefined ? null : yield* readGnuHashCount(fileSize, gnu.value, bits, little, mapVa, maxTableEntries, signal);
	if (classic !== null && gnuCount !== null && classic !== gnuCount) rejectMalformedBinary("ELF DT_HASH and DT_GNU_HASH report different symbol counts");
	return classic ?? gnuCount;
}
function* readFeatureNotes(fileSize, sections, program, notePrograms, little, propertyAlign, signal) {
	assertArtifactReadActive(signal);
	const searched = sections.length > 0 || program !== null;
	const propertyProgram = program === null ? [] : [noteTable(fileSize, exactBinaryNumber(program.file_offset, "PT_GNU_PROPERTY offset"), exactBinaryNumber(program.file_size, "PT_GNU_PROPERTY size"), program.alignment, "PT_GNU_PROPERTY")];
	const propertySections = [];
	const compressedSpans = [];
	let incomplete = null;
	for (const section of sections) {
		const storage = elfNoteSectionStorage(section);
		if (storage === "not-note") continue;
		if (section.size === 0n) continue;
		if (storage === "compressed") {
			incomplete ??= "A compressed SHT_NOTE section may hold GNU property notes, and its descriptors were not read.";
			if (!section.file_backed) continue;
			compressedSpans.push({
				offset: exactBinaryNumber(section.offset, "SHT_NOTE offset"),
				size: exactBinaryNumber(section.size, "SHT_NOTE size")
			});
			continue;
		}
		if (!section.file_backed) rejectMalformedBinary("ELF SHT_NOTE is not file-backed");
		propertySections.push(noteTable(fileSize, exactBinaryNumber(section.offset, "SHT_NOTE offset"), exactBinaryNumber(section.size, "SHT_NOTE size"), section.alignment, "SHT_NOTE"));
	}
	const compressedOverlap = elfNoteSpanOverlapIndex(compressedSpans);
	const independentlyFramed = (table) => compressedOverlap(table) === "none";
	const programTables = [];
	for (const noteProgram of notePrograms) {
		const table = noteTable(fileSize, exactBinaryNumber(noteProgram.file_offset, "PT_NOTE offset"), exactBinaryNumber(noteProgram.file_size, "PT_NOTE size"), noteProgram.alignment, "PT_NOTE");
		if (independentlyFramed(table)) programTables.push(table);
	}
	const unresolvedOverlap = (overlap) => {
		incomplete ??= {
			cut: "An ELF note table starts or ends inside another note table, so its notes may not be notes of the covering stream.",
			framing: "ELF note tables name the same bytes with different note alignments, so they may frame different notes.",
			uncovered: "Overlapping ELF note tables leave uncovered bytes whose note boundaries were not resolved."
		}[overlap];
	};
	const tables = admitDisjointTables(admitDisjointTables(sortElfNoteSpans(propertyProgram).filter(independentlyFramed), propertySections.filter(independentlyFramed), unresolvedOverlap), programTables, unresolvedOverlap);
	try {
		const words = yield* readGnuPropertyWordsSteps(fileSize, little, tables, 256, propertyAlign, signal);
		return {
			words,
			searched,
			incomplete
		};
	} catch (cause) {
		if (isParseLimit(cause, "elf-notes")) return {
			words: new Map(),
			searched,
			incomplete: cause.message
		};
		throw cause;
	}
}
function* pathRow(property, tag, dynamic) {
	const entry = dynamic?.entries.get(tag === "DT_RPATH" ? DT_RPATH : DT_RUNPATH);
	if (entry === undefined || dynamic === null) return row({
		property,
		state: "disabled",
		confidence: "observed",
		basis: `${tag} is absent.`
	});
	if (dynamic.stringSize === null || dynamic.stringFileOffset === null) rejectMalformedBinary(`${tag} is present without a dynamic string table`);
	const stringOffset = exactBinaryNumber(entry.value, tag);
	if (stringOffset >= dynamic.stringSize) rejectMalformedBinary(`${tag} string offset is outside the dynamic string table`);
	const readLen = Math.min(MAX_BINARY_HARDENING_SYMBOL_NAME_BYTES, dynamic.stringSize - stringOffset);
	const slice = yield* readSlice(dynamic.stringFileOffset + stringOffset, readLen);
	const observed = observeElfStringTableEntry(slice, 0, MAX_BINARY_HARDENING_SYMBOL_NAME_BYTES);
	if (observed.state === "outside") rejectMalformedBinary(`${tag} string offset is outside the dynamic string table`);
	if (observed.state !== "terminated") return row({
		property,
		state: "unknown",
		confidence: "observed",
		basis: `${tag} is present, but its string is not a terminated name within the symbol-name budget.`,
		note: `${tag} string has no NUL within the string table or the ${String(MAX_BINARY_HARDENING_SYMBOL_NAME_BYTES)}-byte name budget.`
	});
	const text = elfStringTableText(observed) ?? "";
	return row({
		property,
		state: "enabled",
		confidence: "observed",
		basis: `${tag} is present.`,
		location: {
			offset: entry.offset,
			bytes: entry.bytes
		},
		note: text.length === 0 ? `${tag} value is an empty string.` : text
	});
}
var ET_EXEC, ET_DYN, OPERATION$1, SHT_SYMTAB, SHT_STRTAB, SHT_DYNSYM, DT_BIND_NOW, DF_BIND_NOW, DF_1_NOW, DF_1_PIE, PF_X, GNU_PROPERTY_AARCH64_FEATURE_1_AND, GNU_PROPERTY_X86_FEATURE_1_AND, SINGULAR_DYNAMIC_TAGS, EM_386, EM_PPC, EM_PPC64, EM_ARM, EM_X86_64, EM_AARCH64, EM_RISCV, EXECUTABLE_STACK_DEFAULT, NON_EXECUTABLE_STACK_DEFAULT, budgetFailure, budget, row, isSpan, readElfHardening, readElfHardeningFromHandle, mapVirtualAddress, EMPTY_SYMBOL_MATCHES, isStackProtectorSymbol, isFortifySymbol, agreeingSectionCount, STB_LOCAL, admitHashCount, noteTable, recordBoundary, alignmentChanges, changesInside, admitDisjointTables, unreadProgramsRow, pieRow, nxRow, relroRow, symbolRow, featureRow, strippedRow;
function init_ElfHardening() {
	return (init_ElfHardening = __esmMin((() => {
		init_parseFailureAnalysisError();
		init_resources();
		init_keyedCollection();
		init_elfDynamicEntry();
		init_elfFixedHeader();
		init_elfProgramHeader();
		init_elfSymbol();
		init_elfHashSymbolCount();
		init_result();
		init_binaryHardening$1();
		init_elfNoteLayout();
		init_elfNotes();
		init_elfStringTable();
		init_HardeningSymbolNameWindow();
		init_ElfNoteParser();
		init_binaryContainer();
		init_nativeSectionDirectory();
		init_byteSource();
		init_partitionPoint();
		ET_EXEC = 2;
		ET_DYN = 3;
		OPERATION$1 = "inspect_binary_hardening";
		SHT_SYMTAB = 2;
		SHT_STRTAB = 3;
		SHT_DYNSYM = 11;
		DT_BIND_NOW = 24n;
		DF_BIND_NOW = 8n;
		DF_1_NOW = 1n;
		DF_1_PIE = 134217728n;
		PF_X = 1;
		GNU_PROPERTY_AARCH64_FEATURE_1_AND = 0xc0000000;
		GNU_PROPERTY_X86_FEATURE_1_AND = 0xc0000002;
		SINGULAR_DYNAMIC_TAGS = new Set([
			DT_HASH,
			DT_STRTAB,
			DT_SYMTAB,
			DT_STRSZ,
			DT_SYMENT,
			DT_RPATH,
			DT_RUNPATH,
			DT_FLAGS,
			DT_GNU_HASH,
			DT_FLAGS_1,
			DT_BIND_NOW
		]);
		EM_386 = 3;
		EM_PPC = 20;
		EM_PPC64 = 21;
		EM_ARM = 40;
		EM_X86_64 = 62;
		EM_AARCH64 = 183;
		EM_RISCV = 243;
		EXECUTABLE_STACK_DEFAULT = new Set([
			EM_386,
			EM_PPC,
			EM_ARM
		]);
		NON_EXECUTABLE_STACK_DEFAULT = new Set([
			EM_PPC64,
			EM_X86_64,
			EM_AARCH64,
			EM_RISCV
		]);
		budgetFailure = (count, label, maxTableEntries) => new BinaryResourceFailure("structure", maxTableEntries, `${label} has ${String(count)} entries, above the ${String(maxTableEntries)}-entry max_table_entries table allowance.`, BINARY_HARDENING_TABLE_ENTRY_LIMIT, "entries", count);
		budget = (count, label, maxTableEntries) => {
			if (!(count <= maxTableEntries)) throw budgetFailure(count, label, maxTableEntries);
		};
		row = ({ property, state, confidence, basis, location = null, note = null }) => ({
			property,
			state,
			confidence,
			basis,
			location,
			note,
			next_probe: null
		});
		isSpan = (program) => program.type !== 2;
		readElfHardening = (bytes, signal, structureBytes, maxTableEntries) => {
			assertArtifactReadActive(signal);
			const directory = readElfDirectoryFromBuffer(bytes, OPERATION$1, { structureBytes });
			assertElfDeclaredRangesFromBuffer(bytes);
			const steps = elfHardeningSteps(bytes.length, directory, signal, structureBytes ?? 16777216, normalizeBinaryHardeningTableEntryBudget(maxTableEntries));
			let next = steps.next();
			while (!next.done) {
				const step = next.value;
				const end = Math.min(bytes.length, step.offset + step.length);
				next = steps.next(bytes.subarray(step.offset, end));
			}
			return next.value;
		};
		readElfHardeningFromHandle = async (source, signal, structureBytes, maxTableEntries) => {
			assertArtifactReadActive(signal);
			const directory = await readElfDirectoryFromReader(source, () => yieldArtifactRead(signal), OPERATION$1, { structureBytes });
			assertArtifactReadActive(signal);
			await assertElfDeclaredRangesFromReader(source);
			assertArtifactReadActive(signal);
			const steps = elfHardeningSteps(source.size, directory, signal, structureBytes ?? 16777216, normalizeBinaryHardeningTableEntryBudget(maxTableEntries));
			let next = steps.next();
			while (!next.done) {
				assertArtifactReadActive(signal);
				const { offset, length } = next.value;
				next = steps.next(await readByteSourceSlice(source, offset, length));
			}
			return next.value;
		};
		mapVirtualAddress = (loads, va, size) => {
			const matches = [];
			for (const load of loads) {
				if (va < load.virtual_address || va >= load.virtual_address + load.memory_size) continue;
				const delta = va - load.virtual_address;
				if (delta >= load.file_size || size > load.file_size - delta) rejectMalformedBinary("ELF virtual address range is not file-backed in its PT_LOAD");
				matches.push({
					load,
					offset: exactBinaryNumber(load.file_offset + delta, "ELF virtual address"),
					backed: load.file_size - delta
				});
			}
			const first = matches[0];
			if (first === undefined || matches.some(({ offset }) => offset !== first.offset)) rejectMalformedBinary("ELF virtual address does not map through exactly one PT_LOAD");
			const { load: owner, offset, backed } = first;
			const translation = owner.file_offset - owner.virtual_address;
			let available = backed;
			for (const load of loads) {
				if (load === owner || load.memory_size === 0n) continue;
				const equivalent = load.file_offset - load.virtual_address === translation;
				if (equivalent && load.memory_size <= load.file_size) continue;
				const start = (equivalent ? load.virtual_address + load.file_size : load.virtual_address) - va;
				if (start > 0n && start < available) available = start;
			}
			if (size > available) rejectMalformedBinary("ELF virtual address range crosses another PT_LOAD mapping");
			return {
				offset,
				backed,
				available
			};
		};
		EMPTY_SYMBOL_MATCHES = {
			stackProtector: undefined,
			fortify: undefined
		};
		isStackProtectorSymbol = (name) => name === "__stack_chk_fail" || name === "__stack_chk_fail_local";
		isFortifySymbol = (name) => name === "__fortify_fail" || name === "__chk_fail" || name.startsWith("__") && name.endsWith("_chk");
		agreeingSectionCount = (sections, dynsym, dynamic, symtab, width, mapVa, maxTableEntries) => {
			if (dynsym === undefined) return null;
			const strings = sections[dynsym.link];
			if (dynsym.compressed || strings === undefined || strings.compressed || strings.type !== SHT_STRTAB || dynsym.address !== symtab.value || strings.address !== dynamic.entries.get(5n)?.value || strings.size !== dynamic.entries.get(10n)?.value || strings.offset !== BigInt(dynamic.stringFileOffset ?? -1)) return null;
			const entry = dynsym.entry_size === 0n ? BigInt(width) : dynsym.entry_size;
			if (entry !== BigInt(width)) rejectMalformedBinary("ELF SHT_DYNSYM entry size does not match the ELF class");
			const size = exactBinaryNumber(dynsym.size, "SHT_DYNSYM size");
			if (size % width !== 0) rejectMalformedBinary("ELF SHT_DYNSYM size is not a whole number of symbols");
			const count = size / width;
			budget(count, "ELF dynamic symbol table", maxTableEntries);
			return mapVa(symtab.value, dynsym.size).offset === exactBinaryNumber(dynsym.offset, "SHT_DYNSYM offset") ? count : null;
		};
		STB_LOCAL = 0;
		admitHashCount = (counted, maxTableEntries) => {
			if (counted.ok) return counted.value;
			if (counted.error.kind === "budget") throw budgetFailure(counted.error.count, `ELF ${counted.error.label}`, maxTableEntries);
			return rejectMalformedBinary(`ELF ${counted.error.message}`);
		};
		noteTable = (fileSize, offset, size, alignment, label) => {
			if (size > fileSize - offset) rejectMalformedBinary(`ELF ${label} extends outside the file`);
			return {
				offset,
				size,
				alignment
			};
		};
		recordBoundary = (boundaries, at, alignment) => {
			const known = boundaries.get(at);
			boundaries.set(at, known === undefined || known === alignment ? alignment : null);
		};
		alignmentChanges = (accepted) => {
			const changes = [];
			let previous = null;
			for (const table of sortElfNoteSpans(accepted)) {
				const alignment = elfNoteAlignment(table.alignment);
				if (previous !== null && previous !== alignment) changes.push(table.offset);
				previous = alignment;
			}
			return changes;
		};
		changesInside = (changes, offset, end) => {
			const low = partitionPoint(changes.length, (middle) => (changes[middle] ?? 0) <= offset);
			return (changes[low] ?? end) < end;
		};
		admitDisjointTables = (accepted, candidates, unresolvedOverlap) => {
			const overlapsAccepted = elfNoteSpanOverlapIndex(accepted);
			const changes = alignmentChanges(accepted);
			const admitted = [...accepted];
			const starts = new Map();
			const ends = new Map();
			for (const { offset, size, alignment } of accepted) {
				recordBoundary(starts, offset, elfNoteAlignment(alignment));
				recordBoundary(ends, offset + size, elfNoteAlignment(alignment));
			}
			let end = -1;
			for (const candidate of sortElfNoteSpans(candidates)) {
				const candidateEnd = candidate.offset + candidate.size;
				const alignment = elfNoteAlignment(candidate.alignment);
				const overlap = overlapsAccepted(candidate);
				if (overlap === "none" && candidate.offset >= end) {
					admitted.push(candidate);
					recordBoundary(starts, candidate.offset, alignment);
					recordBoundary(ends, candidateEnd, alignment);
					end = candidateEnd;
					continue;
				}
				const covered = overlap === "covered" || overlap === "none" && candidateEnd <= end;
				if (!covered) unresolvedOverlap("uncovered");
				else if (!starts.has(candidate.offset) || !ends.has(candidateEnd)) unresolvedOverlap("cut");
				else if (starts.get(candidate.offset) !== alignment || ends.get(candidateEnd) !== alignment || overlap === "covered" && changesInside(changes, candidate.offset, candidateEnd)) unresolvedOverlap("framing");
			}
			return admitted;
		};
		unreadProgramsRow = (property) => row({
			property,
			state: "unknown",
			confidence: "observed",
			basis: "The image declares no program headers this inspection reads.",
			note: "Missing program headers do not establish that this property is absent."
		});
		pieRow = (elfType, interp, dynamic, headerWidth, programCount) => {
			const pieFlag = dynamic?.entries.get(DT_FLAGS_1);
			const pie = pieFlag !== undefined && (pieFlag.value & DF_1_PIE) !== 0n;
			if (elfType === ET_EXEC) return row({
				property: "pie",
				state: "disabled",
				confidence: "observed",
				basis: "e_type is ET_EXEC.",
				location: {
					offset: 16,
					bytes: 2
				}
			});
			if (elfType === ET_DYN && (interp !== null || pie)) return row({
				property: "pie",
				state: "enabled",
				confidence: "derived",
				basis: pie ? "e_type is ET_DYN and DF_1_PIE is set." : "e_type is ET_DYN and PT_INTERP is present.",
				location: pie && pieFlag !== undefined ? {
					offset: pieFlag.offset,
					bytes: pieFlag.bytes
				} : interp === null ? {
					offset: 16,
					bytes: 2
				} : {
					offset: interp.header_offset,
					bytes: headerWidth
				}
			});
			if (elfType === ET_DYN && programCount === 0) return unreadProgramsRow("pie");
			if (elfType === ET_DYN) return row({
				property: "pie",
				state: "not_applicable",
				confidence: "observed",
				basis: "e_type is ET_DYN without PT_INTERP or DF_1_PIE, so this is a shared object rather than a PIE executable.",
				location: {
					offset: 16,
					bytes: 2
				}
			});
			return row({
				property: "pie",
				state: "not_applicable",
				confidence: "observed",
				basis: `e_type ${String(elfType)} is neither ET_EXEC nor ET_DYN.`,
				location: {
					offset: 16,
					bytes: 2
				}
			});
		};
		nxRow = (stack, machine, bits) => {
			if (stack === null) return row({
				property: "nx",
				state: "unknown",
				confidence: "observed",
				basis: "PT_GNU_STACK is absent.",
				note: EXECUTABLE_STACK_DEFAULT.has(machine) ? "PT_GNU_STACK is absent. Linux treats that as read-implies-exec on this architecture, so the usual default is an executable stack. This inspection does not apply that default." : NON_EXECUTABLE_STACK_DEFAULT.has(machine) ? "PT_GNU_STACK is absent. The usual Linux default for this architecture is a non-executable stack. This inspection does not apply that default." : "PT_GNU_STACK is absent. This inspection does not apply an architecture default."
			});
			const executable = (stack.flags & PF_X) !== 0;
			return row({
				property: "nx",
				state: executable ? "disabled" : "enabled",
				confidence: "observed",
				basis: executable ? "PT_GNU_STACK p_flags includes PF_X." : "PT_GNU_STACK p_flags does not include PF_X.",
				location: {
					offset: stack.header_offset + (bits === 64 ? 4 : 24),
					bytes: 4
				}
			});
		};
		relroRow = (relro, dynamic, headerWidth) => {
			if (relro === null) return row({
				property: "relro",
				state: "disabled",
				confidence: "observed",
				basis: "PT_GNU_RELRO is absent."
			});
			const bindNow = dynamic !== null && (dynamic.entries.has(DT_BIND_NOW) || (dynamic.flags & DF_BIND_NOW) !== 0n || (dynamic.flags1 & DF_1_NOW) !== 0n);
			return row({
				property: "relro",
				state: bindNow ? "enabled" : "partial",
				confidence: "derived",
				basis: bindNow ? "PT_GNU_RELRO is present and BIND_NOW is set." : "PT_GNU_RELRO is present and BIND_NOW is not set.",
				location: {
					offset: relro.header_offset,
					bytes: headerWidth
				}
			});
		};
		symbolRow = (property, symbols, found, missing, absent) => {
			if (found !== undefined) return row({
				property,
				state: "enabled",
				confidence: "observed",
				basis: `Undefined dynamic symbol ${found.name} is present.`,
				location: {
					offset: found.offset,
					bytes: found.bytes
				}
			});
			const reason = symbols.state === "unresolved" ? symbols.reason : symbols.state === "absent" ? absent : missing;
			return row({
				property,
				state: "unknown",
				confidence: "observed",
				basis: reason,
				note: reason
			});
		};
		featureRow = (property, applicable, feature, label, { searched, incomplete }) => {
			if (!applicable) return row({
				property,
				state: "not_applicable",
				confidence: "observed",
				basis: `${label} notes apply to a different architecture.`
			});
			if (incomplete !== null) return row({
				property,
				state: "unknown",
				confidence: "observed",
				basis: `${label} GNU property notes were not fully read.`,
				note: incomplete
			});
			if (feature?.conflict === true) return row({
				property,
				state: "unknown",
				confidence: "observed",
				basis: `${label} GNU property notes disagree.`,
				location: {
					offset: feature.offset,
					bytes: 4
				}
			});
			if (feature === null && !searched) return row({
				property,
				state: "unknown",
				confidence: "observed",
				basis: `${label} GNU property note is unknown because section headers and PT_GNU_PROPERTY are absent.`,
				note: `${label} GNU property note is unknown because section headers and PT_GNU_PROPERTY are absent.`
			});
			if (feature === null || (feature.value & 3) === 0) return row({
				property,
				state: "disabled",
				confidence: "observed",
				basis: feature === null ? `${label} GNU property note is absent. These bits are opt-in.` : `${label} GNU property word has neither feature bit set.`,
				...feature === null ? {} : { location: {
					offset: feature.offset,
					bytes: 4
				} }
			});
			const both = (feature.value & 3) === 3;
			return row({
				property,
				state: both ? "enabled" : "partial",
				confidence: "derived",
				basis: `${label} GNU property word is 0x${feature.value.toString(16)}.`,
				location: {
					offset: feature.offset,
					bytes: 4
				}
			});
		};
		strippedRow = (sections, bits) => {
			if (sections.length === 0) return row({
				property: "stripped",
				state: "unknown",
				confidence: "observed",
				basis: "Section headers are absent, so SHT_SYMTAB presence is unknown.",
				note: "A missing section header table does not establish that the image was stripped."
			});
			const symtab = firstKeyed(keyedBy(sections, ({ type }) => type), SHT_SYMTAB, "Any SHT_SYMTAB shows the image is not stripped; the first locates it.");
			if (symtab === undefined) return row({
				property: "stripped",
				state: "enabled",
				confidence: "observed",
				basis: "Section headers are present and none has type SHT_SYMTAB."
			});
			return row({
				property: "stripped",
				state: "disabled",
				confidence: "observed",
				basis: "A section header has type SHT_SYMTAB.",
				location: {
					offset: symtab.header_offset,
					bytes: bits === 64 ? 64 : 40
				}
			});
		};
	})))();
}

// dist/native/hardening/MachoHardening.js
var MH_EXECUTE, MH_DYLIB, MH_BUNDLE, MH_ALLOW_STACK_EXECUTION, MH_PIE, MH_NO_HEAP_EXECUTION, CPU_TYPE_ARM64, MAPPING_BUDGET, readMachoHardening, readMachoHardeningFromHandle, sliceRangeIssue, sliceRefs, sliceRecord, cpuFamily, failedImage, readSliceImage, readCommandFacts, admitEncryption, admitCodeSignature, buildRows, readSegment, unknownStackBudget, encryptionRow, arm64Row, stackRow;
function init_MachoHardening() {
	return (init_MachoHardening = __esmMin((() => {
		init_machoLoadCommandCodes();
		init_machoContainer();
		init_machoCpuIdentity();
		init_machoLoadCommands();
		init_machoSectionHeader();
		init_machoSegmentHeader();
		init_binaryTarget();
		init_appleMachoNames();
		init_elfStringTable();
		init_HardeningSymbolNameWindow();
		init_binaryHardening$1();
		init_resources();
		init_binaryContainer();
		init_machoEncryptionReader();
		init_machoLoadCommandReader();
		init_byteSource();
		MH_EXECUTE = 2;
		MH_DYLIB = 6;
		MH_BUNDLE = 8;
		MH_ALLOW_STACK_EXECUTION = 131072;
		MH_PIE = 2097152;
		MH_NO_HEAP_EXECUTION = 16777216;
		CPU_TYPE_ARM64 = 16777228;
		MAPPING_BUDGET = 4096;
		readMachoHardening = async (bytes, signal, maxTableEntries) => {
			assertArtifactReadActive(signal);
			return readMachoHardeningFromHandle(bufferByteSource(bytes), signal, maxTableEntries);
		};
		readMachoHardeningFromHandle = async (source, signal, maxTableEntries) => {
			assertArtifactReadActive(signal);
			const readAt = async (offset, length) => {
				assertArtifactReadActive(signal);
				if (offset < 0) return Buffer.alloc(0);
				return readByteSourceSlice(source, offset, length);
			};
			const fileSize = source.size;
			const container = await readMachoContainer(readAt, fileSize);
			if (container.kind === "not-mach-o") throw new BinaryFormatFailure("unsupported", "File is not ELF, PE, or Mach-O");
			if (container.kind === "issue") throw readFailureError(container.failure);
			if (container.kind === "fat" && container.hidden !== null && container.hidden.status !== "declared") throw readFailureError(container.hidden.failure);
			const refs = sliceRefs(container, fileSize);
			const encryption = await readMachoEncryption(readAt, fileSize, MAPPING_BUDGET);
			if (encryption.status === "not-mach-o") throw new BinaryFormatFailure("unsupported", "File is not ELF, PE, or Mach-O");
			if (encryption.status !== "parsed") throw readFailureError(encryption.failure);
			if (encryption.slices.length !== refs.length) rejectMalformedBinary("Mach-O encryption slice coverage disagrees with the container");
			const images = [];
			for (const [index, ref] of refs.entries()) {
				const encrypted = encryption.slices[index];
				if (encrypted === undefined || encrypted.container_file_offset !== ref.offset) rejectMalformedBinary("Mach-O encryption slice order disagrees with the container");
				assertArtifactReadActive(signal);
				images.push(await readSliceImage(readAt, fileSize, ref, encrypted, normalizeBinaryHardeningTableEntryBudget(maxTableEntries)));
			}
			return images;
		};
		sliceRangeIssue = (issue) => issue === null ? null : {
			status: issue.kind === "unsupported" ? "unknown" : "malformed",
			reason: issue.detail
		};
		sliceRefs = (container, size) => {
			if (container.kind === "thin") return [{
				thin: true,
				index: 0,
				offset: 0,
				size,
				cpuType: 0,
				cpuSubtype: 0,
				rangeIssue: null
			}];
			const refs = container.header.slices.map((declaration, index) => {
				const issue = container.header.rangeIssues[index] ?? null;
				return {
					thin: false,
					index: declaration.index,
					offset: declaration.offset,
					size: declaration.size,
					cpuType: declaration.cpuType,
					cpuSubtype: declaration.cpuSubtype,
					rangeIssue: sliceRangeIssue(issue)
				};
			});
			const hidden = container.hidden;
			if (hidden !== null && hidden.status === "declared") refs.push({
				thin: false,
				index: hidden.declaration.index,
				offset: hidden.declaration.offset,
				size: hidden.declaration.size,
				cpuType: hidden.declaration.cpuType,
				cpuSubtype: hidden.declaration.cpuSubtype,
				rangeIssue: sliceRangeIssue(hidden.rangeIssue)
			});
			return refs;
		};
		sliceRecord = (ref, cpuType = ref.cpuType, cpuSubtype = ref.cpuSubtype) => ({
			index: ref.index,
			file_offset: ref.offset,
			size: ref.size,
			cpu_type: cpuType,
			cpu_subtype: cpuSubtype,
			architecture: machoArchitectureName(cpuType, cpuSubtype)
		});
		cpuFamily = (cpuType) => machoBinaryArchitecture(cpuType) ?? null;
		failedImage = (ref, status, reason, header = null) => ({
			format: "mach-o",
			status,
			reason,
			architecture: cpuFamily(header?.cpuType ?? ref.cpuType),
			bits: null,
			byte_order: header === null ? null : "little",
			machine: ref.thin ? null : ref.cpuType,
			slice: ref.thin ? null : sliceRecord(ref),
			rows: []
		});
		readSliceImage = async (readAt, fileSize, ref, encrypted, maxTableEntries) => {
			if (ref.rangeIssue !== null) return failedImage(ref, ref.rangeIssue.status, ref.rangeIssue.reason);
			const table = await readSliceCommandTable(readAt, ref.offset, ref.size);
			if (table.status !== "read") {
				if (ref.thin) throw readFailureError(table.failure);
				return failedImage(ref, table.failure.kind === "unsupported" ? "unknown" : "malformed", table.failure.detail, table.header);
			}
			const { header } = table;
			if (!ref.thin) {
				const identity = validateFatSliceIdentity(ref, header);
				if (identity !== null) return failedImage(ref, "malformed", identity, header);
			}
			try {
				const facts = readCommandFacts(table, header.wide, ref.size);
				admitEncryption(encrypted);
				const rows = await buildRows(readAt, fileSize, ref, header, facts, encrypted, maxTableEntries);
				return {
					format: "mach-o",
					status: "parsed",
					reason: null,
					architecture: cpuFamily(header.cpuType),
					bits: header.wide ? 64 : 32,
					byte_order: "little",
					machine: header.cpuType,
					slice: ref.thin ? null : sliceRecord(ref, header.cpuType, header.cpuSubtype),
					rows
				};
			} catch (cause) {
				if (cause instanceof BinaryFormatFailure && cause.kind !== "unsupported") {
					if (ref.thin) throw cause;
					return failedImage(ref, "malformed", cause.message, header);
				}
				throw cause;
			}
		};
		readCommandFacts = (table, wide, sliceSize) => {
			const facts = {
				restrict: null,
				restrictSegment: null,
				signature: null,
				symtab: null
			};
			const framed = frameLoadCommands(table, (command) => {
				const segment = readSegment(command, wide, sliceSize);
				if (segment?.name === "__RESTRICT") {
					facts.restrictSegment ??= command.offset;
					if (segment.restrictSection !== null) facts.restrict ??= command.offset + segment.restrictSection;
				}
				if (command.command === LC.CODE_SIGNATURE) {
					admitCodeSignature(command, sliceSize);
					facts.signature ??= command.offset;
				} else if (command.command === LC.SYMTAB) {
					if (facts.symtab !== null) rejectMalformedBinary("Mach-O slice has more than one LC_SYMTAB");
					facts.symtab = command;
				}
			});
			if (framed.status !== "framed") rejectMalformedBinary(framed.failure.detail);
			return facts;
		};
		admitEncryption = (encrypted) => {
			if (encrypted.status === "malformed" && encrypted.malformed_kind !== "duplicate-commands") rejectMalformedBinary(encrypted.reason ?? "Mach-O encryption load command is malformed");
		};
		admitCodeSignature = ({ body, index }, sliceSize) => {
			const data = readMachoLinkeditDataCommand(LC.CODE_SIGNATURE, body, true);
			if (data === null) return rejectMalformedBinary(`load command ${index} is too short for LC_CODE_SIGNATURE`);
			if (data.dataOffset + data.dataSize > sliceSize) rejectMalformedBinary(`load command ${index} LC_CODE_SIGNATURE data is outside the slice`);
		};
		buildRows = async (readAt, fileSize, ref, header, { restrict, restrictSegment, signature, symtab }, encrypted, maxTableEntries) => {
			const flagLocation = {
				offset: ref.offset + 24,
				bytes: 4
			};
			const bit = (property, mask, name) => {
				const set = (header.flags & mask) !== 0;
				return observedHardeningRow(property, set ? "enabled" : "disabled", `${name} is ${set ? "set" : "clear"}.`, flagLocation);
			};
			const pie = header.fileType === MH_DYLIB || header.fileType === MH_BUNDLE ? observedHardeningRow("pie", "not_applicable", header.fileType === MH_DYLIB ? "MH_DYLIB images are position-independent and do not use MH_PIE." : "MH_BUNDLE images are position-independent and do not use MH_PIE.", flagLocation) : header.fileType === MH_EXECUTE ? bit("pie", MH_PIE, "MH_PIE") : observedHardeningRow("pie", "not_applicable", `MH_PIE applies to MH_EXECUTE. This slice file type is ${String(header.fileType)}.`, flagLocation);
			const rows = [
				pie,
				bit("allow_stack_execution", MH_ALLOW_STACK_EXECUTION, "MH_ALLOW_STACK_EXECUTION"),
				bit("no_heap_execution", MH_NO_HEAP_EXECUTION, "MH_NO_HEAP_EXECUTION"),
				restrict !== null ? observedHardeningRow("restrict_segment", "enabled", "A __RESTRICT segment holds a __restrict section.", {
					offset: ref.offset + header.headerSize + restrict,
					bytes: 16
				}) : restrictSegment !== null ? observedHardeningRow("restrict_segment", "disabled", "A __RESTRICT segment holds no __restrict section, which dyld requires.", {
					offset: ref.offset + header.headerSize + restrictSegment + 8,
					bytes: 16
				}) : observedHardeningRow("restrict_segment", "disabled", "No __RESTRICT segment is present."),
				signature === null ? observedHardeningRow("code_signature_present", "disabled", "LC_CODE_SIGNATURE is absent.") : observedHardeningRow("code_signature_present", "enabled", "LC_CODE_SIGNATURE is present. This is presence, not validity.", {
					offset: ref.offset + header.headerSize + signature,
					bytes: 16
				}),
				encryptionRow(encrypted),
				arm64Row(header.cpuType, header.cpuSubtype, ref.offset),
				await stackRow(readAt, fileSize, ref, header.wide, symtab, maxTableEntries),
				observedHardeningRow("hardened_runtime", "unknown", "CodeDirectory flags are not read here.", null, "inspect_signature owns Mach-O hardened runtime.", "inspect_signature")
			];
			if (rows.map(({ property }) => property).join() !== MACHO_HARDENING_PROPERTIES.join()) rejectMalformedBinary("Mach-O hardening rows are incomplete");
			return rows;
		};
		readSegment = (command, wide, sliceSize) => {
			const expected = wide ? LC.SEGMENT_64 : LC.SEGMENT;
			if (command.command !== expected) {
				if (command.command === LC.SEGMENT || command.command === LC.SEGMENT_64) rejectMalformedBinary("Mach-O segment command width does not match the slice header");
				return null;
			}
			const header = readMachoSegmentHeader(command.body, wide, true);
			if (!header.ok) rejectMalformedBinary(header.error.message);
			const admitted = admitMachoSegmentCommand(header.value, command.body.byteLength, wide ? 64 : 32, sliceSize);
			if (!admitted.ok) rejectMalformedBinary(admitted.error.message);
			const sectionWidth = wide ? 80 : 68;
			let restrictSection = null;
			for (let index = 0; index < header.value.sectionCount; index += 1) {
				const at = header.value.headerSize + index * sectionWidth;
				const section = readMachoSectionHeader(command.body.subarray(at, at + sectionWidth), wide, true);
				if (!section.ok) rejectMalformedBinary(section.error.message);
				const payload = admitMachoSectionPayload(section.value, sliceSize);
				if (!payload.ok) rejectMalformedBinary(payload.error.message);
				if (decodeMachoFixedName(section.value.nameBytes) === "__restrict") restrictSection ??= at;
			}
			return {
				name: decodeMachoFixedName(header.value.nameBytes),
				restrictSection
			};
		};
		unknownStackBudget = (reason = "The symbol table exceeds its structural budget, so this import sign is unknown.") => observedHardeningRow("stack_protector", "unknown", reason, null, reason);
		encryptionRow = (encrypted) => {
			if (encrypted.status === "encrypted") return observedHardeningRow("encrypted", "enabled", "LC_ENCRYPTION_INFO cryptid is nonzero.");
			if (encrypted.status === "not-encrypted") return observedHardeningRow("encrypted", "disabled", "LC_ENCRYPTION_INFO cryptid is zero.");
			if (encrypted.status === "absent") return observedHardeningRow("encrypted", "disabled", "No LC_ENCRYPTION_INFO command is present.");
			return observedHardeningRow("encrypted", "unknown", encrypted.reason ?? "Mach-O encryption state is unknown.", null, encrypted.reason);
		};
		arm64Row = (cpuType, cpuSubtype, sliceOffset) => {
			const location = {
				offset: sliceOffset + 8,
				bytes: 4
			};
			if (cpuType !== CPU_TYPE_ARM64) return observedHardeningRow("arm64e", "not_applicable", `CPU type 0x${cpuType.toString(16)} is not ARM64.`, location);
			const architecture = machoKnownArm64Subtype(cpuSubtype);
			if (architecture === undefined) return observedHardeningRow("arm64e", "unknown", `Unrecognized ARM64 CPU subtype 0x${(cpuSubtype >>> 0).toString(16)}; arm64e status is unknown.`, {
				offset: sliceOffset + 8,
				bytes: 4
			});
			const enabled = architecture === "arm64e" || architecture === "arm64e.x1";
			return observedHardeningRow("arm64e", enabled ? "enabled" : "disabled", `CPU subtype names this slice ${architecture}.`, location);
		};
		stackRow = async (readAt, fileSize, ref, wide, symtab, maxTableEntries) => {
			if (symtab === null) return observedHardeningRow("stack_protector", "unknown", "LC_SYMTAB is absent, so stack protector use is unknown.", null, "LC_SYMTAB is absent, so stack protector use is unknown.");
			const fields = readMachoSymtabCommand(symtab.body, true);
			if (fields === null) rejectMalformedBinary("Mach-O LC_SYMTAB command is truncated");
			const { symoff, nsyms, stroff } = fields;
			const ranges = admitMachoSymtabRanges(fields, wide, ref.size);
			if (ranges === null) rejectMalformedBinary("Mach-O symbol or string table extends outside the slice");
			const { width, symbolsEnd, stringsEnd } = ranges;
			if (symbolsEnd > fileSize - ref.offset || stringsEnd > fileSize - ref.offset) rejectMalformedBinary("Mach-O symbol or string table extends outside the file");
			if (!(nsyms <= maxTableEntries)) return unknownStackBudget(`Mach-O LC_SYMTAB has ${String(nsyms)} symbols, above the ${String(maxTableEntries)}-entry max_table_entries budget, so this import sign is unknown.`);
			const stringAt = ref.offset + stroff;
			const stringSize = stringsEnd - stroff;
			const stringEnd = stringAt + stringSize;
			const symBase = ref.offset + symoff;
			const entriesPerChunk = Math.max(1, Math.floor(STREAM_WINDOW_BYTES / width));
			let symChunk = Buffer.alloc(0);
			let symReader = new BinaryReader(symChunk, true, "macho");
			let symChunkFirst = 0;
			let symChunkCount = 0;
			const names = new HardeningSymbolNameWindow();
			let scanned = 0;
			let unterminated = false;
			let found = null;
			for (let index = 0; index < nsyms; index += 1) {
				if (index < symChunkFirst || index >= symChunkFirst + symChunkCount) {
					const batch = Math.min(entriesPerChunk, nsyms - index);
					symChunk = bufferView(await readAt(symBase + index * width, batch * width));
					symReader = new BinaryReader(symChunk, true, "macho");
					symChunkFirst = index;
					symChunkCount = batch;
				}
				const entry = (index - symChunkFirst) * width;
				const nameOffset = symReader.u32(entry);
				if (nameOffset === 0) continue;
				const nType = symReader.u8(entry + 4);
				if ((nType & 224) !== 0 || (nType & 14) !== 0 || (nType & 1) === 0) continue;
				if (symReader.u32(entry + 8) !== 0 || wide && symReader.u32(entry + 12) !== 0) continue;
				if (found !== null) {
					if (nameOffset >= stringSize) rejectMalformedBinary("Mach-O symbol name offset is outside the string table");
					continue;
				}
				if (nameOffset >= stringSize) rejectMalformedBinary("Mach-O symbol name offset is outside the string table");
				const absPos = stringAt + nameOffset;
				const remaining = stringEnd - absPos;
				const observed = names.cachedAt(absPos, remaining) ?? names.replace(absPos, remaining, bufferView(await readAt(absPos, names.readLength(remaining))));
				if (observed.state === "outside") rejectMalformedBinary("Mach-O symbol name offset is outside the string table");
				scanned += observed.examinedBytes;
				if (scanned > 16777216) return unknownStackBudget();
				if (observed.state === "truncated") {
					unterminated = true;
					continue;
				}
				if (observed.contentBytes !== 16 && observed.contentBytes !== 17 || observed.bytes[0] !== 95 || observed.bytes[1] !== 95) continue;
				const name = elfStringTableText(observed) ?? "";
				if (name === "__stack_chk_fail" || name === "___stack_chk_fail") found = observedHardeningRow("stack_protector", "enabled", `Undefined symbol ${name} is present.`, {
					offset: stringAt + nameOffset,
					bytes: Buffer.byteLength(name)
				});
			}
			if (found !== null) return found;
			if (unterminated) return unknownStackBudget(`An undefined symbol name has no NUL within the string table or the ${String(MAX_BINARY_HARDENING_SYMBOL_NAME_BYTES)}-byte name budget, so this import sign is unknown.`);
			return observedHardeningRow("stack_protector", "unknown", "No __stack_chk_fail or ___stack_chk_fail symbol was found.", null, "No __stack_chk_fail or ___stack_chk_fail symbol was found. A stripped image can omit that symbol while still using a stack protector.");
		};
	})))();
}

// dist/native/hardening/PeHardening.js
var IMAGE_DLLCHARACTERISTICS_HIGH_ENTROPY_VA, IMAGE_DLLCHARACTERISTICS_DYNAMIC_BASE, IMAGE_DLLCHARACTERISTICS_FORCE_INTEGRITY, IMAGE_DLLCHARACTERISTICS_NX_COMPAT, IMAGE_DLLCHARACTERISTICS_NO_SEH, IMAGE_DLLCHARACTERISTICS_GUARD_CF, CERTIFICATE_DIRECTORY, DEBUG_DIRECTORY, readPeHardening, readPeHardeningFromHandle, readPeHardeningCore, cfgRow, directoryRow;
function init_PeHardening() {
	return (init_PeHardening = __esmMin((() => {
		init_resources();
		init_binaryHardening$1();
		init_peLoadConfig();
		init_binaryContainer();
		init_peMachine();
		init_peAddressSpace();
		init_peImage();
		init_PeLoadConfigParser();
		init_byteSource();
		IMAGE_DLLCHARACTERISTICS_HIGH_ENTROPY_VA = 32;
		IMAGE_DLLCHARACTERISTICS_DYNAMIC_BASE = 64;
		IMAGE_DLLCHARACTERISTICS_FORCE_INTEGRITY = 128;
		IMAGE_DLLCHARACTERISTICS_NX_COMPAT = 256;
		IMAGE_DLLCHARACTERISTICS_NO_SEH = 1024;
		IMAGE_DLLCHARACTERISTICS_GUARD_CF = 16384;
		CERTIFICATE_DIRECTORY = 4;
		DEBUG_DIRECTORY = 6;
		readPeHardening = async (bytes, artifact, signal) => {
			assertArtifactReadActive(signal);
			return readPeHardeningCore((offset, length) => Promise.resolve(bytes.subarray(offset, offset + length)), readPeImage(bytes), artifact, signal);
		};
		readPeHardeningFromHandle = async (source, artifact, signal) => {
			assertArtifactReadActive(signal);
			const readBytes = readByteSourceSlice.bind(undefined, source);
			const image = await readPeImageFromReader({
				size: source.size,
				prefix: source.prefix ?? Buffer.alloc(0),
				readRange: source.readRange
			});
			return readPeHardeningCore(readBytes, image, artifact, signal);
		};
		readPeHardeningCore = async (readBytes, image, artifact, signal) => {
			const characteristics = image.dll_characteristics;
			const flagAt = image.dll_characteristics_file_offset;
			const bit = (property, mask, note = null) => {
				const set = (characteristics & mask) !== 0;
				return observedHardeningRow(property, set ? "enabled" : "disabled", `DllCharacteristics bit 0x${mask.toString(16)} is ${set ? "set" : "clear"}.`, {
					offset: flagAt,
					bytes: 2
				}, note);
			};
			let loadConfig;
			let loadConfigFailure = "";
			try {
				loadConfig = await parsePeLoadConfigFromReader(readBytes, image, artifact, {
					path: artifact.path,
					max_file_bytes: Math.max(artifact.bytes, 64),
					max_callbacks: MAX_INSPECT_PE_LOAD_CONFIG_CALLBACKS
				}, signal);
			} catch (cause) {
				if (cause instanceof ArtifactReaderFailure && cause.reason === "cancelled") throw cause;
				if (!(cause instanceof BinaryFormatFailure) && !(cause instanceof BinaryResourceFailure)) throw cause;
				loadConfigFailure = cause.message;
			}
			assertArtifactReadActive(signal);
			const rows = [
				bit("dynamic_base", IMAGE_DLLCHARACTERISTICS_DYNAMIC_BASE),
				image.bits === 64 ? bit("high_entropy_va", IMAGE_DLLCHARACTERISTICS_HIGH_ENTROPY_VA, "HIGH_ENTROPY_VA is defined for 64-bit images.") : observedHardeningRow("high_entropy_va", "not_applicable", "HIGH_ENTROPY_VA is defined for 64-bit images.", {
					offset: flagAt,
					bytes: 2
				}, "HIGH_ENTROPY_VA is defined for 64-bit images."),
				bit("nx_compat", IMAGE_DLLCHARACTERISTICS_NX_COMPAT),
				bit("force_integrity", IMAGE_DLLCHARACTERISTICS_FORCE_INTEGRITY),
				bit("no_seh", IMAGE_DLLCHARACTERISTICS_NO_SEH),
				bit("guard_cf", IMAGE_DLLCHARACTERISTICS_GUARD_CF),
				loadConfig === undefined ? observedHardeningRow("cfg_instrumented", "unknown", "The load configuration could not be read.", null, `IMAGE_GUARD_CF_INSTRUMENTED is a linker claim, and it is unknown here: ${loadConfigFailure}`) : cfgRow(image.bits, loadConfig),
				directoryRow("authenticode_present", image.pe_data_directories[CERTIFICATE_DIRECTORY], image.pe_optional_header_file_offset, "IMAGE_DIRECTORY_ENTRY_SECURITY"),
				directoryRow("debug_record_present", image.pe_data_directories[DEBUG_DIRECTORY], image.pe_optional_header_file_offset, "IMAGE_DIRECTORY_ENTRY_DEBUG")
			];
			if (rows.map(({ property }) => property).join() !== PE_HARDENING_PROPERTIES.join()) rejectMalformedBinary("PE hardening rows are incomplete");
			return {
				format: "pe",
				status: "parsed",
				reason: null,
				architecture: peSubjectArchitecture(image.pe_machine, image.bits === 64 ? "pe32-plus" : "pe32") ?? null,
				bits: image.bits,
				byte_order: "little",
				machine: image.pe_machine,
				image_base: peImageBaseHex(image.image_base),
				slice: null,
				rows
			};
		};
		cfgRow = (bits, report) => {
			const loadConfig = report.load_config;
			if (loadConfig === null) return observedHardeningRow("cfg_instrumented", "unknown", "No load configuration directory is present.", null, "IMAGE_GUARD_CF_INSTRUMENTED is a linker claim. No load configuration directory is present, so the claim is unknown.");
			const flags = loadConfig.guard_flags;
			const field = loadConfigFieldLayout(bits, "guard_flags");
			const location = {
				offset: loadConfig.structure_location.offset + field.offset,
				bytes: field.width
			};
			if (flags === null) return observedHardeningRow("cfg_instrumented", "unknown", "Load configuration Size does not cover GuardFlags.", null, "IMAGE_GUARD_CF_INSTRUMENTED is a linker claim. GuardFlags is outside Size, so the claim is unknown.");
			const set = flags.flags.includes("IMAGE_GUARD_CF_INSTRUMENTED");
			return observedHardeningRow("cfg_instrumented", set ? "enabled" : "disabled", `GuardFlags bit IMAGE_GUARD_CF_INSTRUMENTED is ${set ? "set" : "clear"}.`, location, "IMAGE_GUARD_CF_INSTRUMENTED is a linker claim, not a check that CFG checks run.");
		};
		directoryRow = (property, entry, optionalOffset, name) => {
			if (entry === undefined) return observedHardeningRow(property, "disabled", `${name} is absent.`);
			const { address, size } = entry;
			if (address === 0 !== (size === 0)) return observedHardeningRow(property, "unknown", `${name} declares a zero address or size while the other field is nonzero.`, {
				offset: optionalOffset + entry.offset,
				bytes: 8
			}, `${name} is not a resolved directory, so presence is unknown.`);
			return observedHardeningRow(property, address === 0 ? "disabled" : "enabled", address === 0 ? `${name} address and size are zero.` : `${name} address and size are both nonzero. This is presence, not validity.`, {
				offset: optionalOffset + entry.offset,
				bytes: 8
			});
		};
	})))();
}

// dist/native/hardening/BinaryHardeningProvider.js
var OPERATION, HEADER_PREFIX_BYTES, BinaryHardeningProvider, binaryHardeningFailure;
function init_BinaryHardeningProvider() {
	return (init_BinaryHardeningProvider = __esmMin((() => {
		init_artifactReadBudget$1();
		init_dosMz();
		init_parseFailureAnalysisError();
		init_resources();
		init_classifyProviderFailure();
		init_binaryHardening$1();
		init_result();
		init_investigationProviders();
		init_binaryContainer();
		init_ElfHardening();
		init_MachoHardening();
		init_nativeStructureBudget();
		init_PeHardening();
		OPERATION = "inspect_binary_hardening";
		HEADER_PREFIX_BYTES = 4096;
		BinaryHardeningProvider = class {
			identity = BINARY_HARDENING_PROVIDER;
			#resources = new ArtifactResourceScope();
			close() {
				return closeArtifactScope(this.#resources, BINARY_HARDENING_PROVIDER, OPERATION);
			}
			async inspect(input, options) {
				let snapshot;
				try {
					return await this.#resources.run(async () => {
						const report = await withStableArtifactHandle(input.path, MAX_INSPECT_BINARY_HARDENING_FILE_BYTES, {
							readBudget: maxFileBytesReadBudget(input.max_file_bytes, MAX_INSPECT_BINARY_HARDENING_FILE_BYTES),
							signal: options?.signal,
							resourceScope: this.#resources,
							retainBytes: (size) => Math.min(size, HEADER_PREFIX_BYTES),
							onIdentity: (identity) => {
								snapshot = identity;
							}
						}, async (handle) => {
							assertArtifactReadActive(options?.signal);
							const artifact = {
								path: input.path,
								sha256: handle.sha256,
								bytes: handle.size
							};
							if (hasElfMagic(handle.prefix)) return {
								artifact,
								format: "elf",
								images: [await readElfHardeningFromHandle(handle, options?.signal, input.max_structure_bytes, input.max_table_entries)],
								limitations: [...BINARY_HARDENING_LIMITATIONS]
							};
							if (hasDosMzMagic(handle.prefix)) return {
								artifact,
								format: "pe",
								images: [await readPeHardeningFromHandle(handle, artifact, options?.signal)],
								limitations: [...BINARY_HARDENING_LIMITATIONS]
							};
							return {
								artifact,
								format: "mach-o",
								images: await readMachoHardeningFromHandle(handle, options?.signal, input.max_table_entries),
								limitations: [...BINARY_HARDENING_LIMITATIONS]
							};
						});
						assertArtifactReadActive(options?.signal);
						return ok(report);
					});
				} catch (cause) {
					return err(binaryHardeningFailure(cause, input, snapshot));
				}
			}
		};
		binaryHardeningFailure = (cause, input, snapshot) => {
			return projectOfflineArtifactFailure(cause, {
				providerId: BINARY_HARDENING_PROVIDER.id,
				operation: OPERATION,
				path: input.path,
				description: "image",
				recognise: (failure) => artifactReadBudgetConstraint(OPERATION, failure, { max_file_bytes: input.max_file_bytes }) ?? nativeStructureConstraint(OPERATION, failure, input.path) ?? (failure instanceof BinaryResourceFailure && failure.failure.limit.name === "hardening-table-entries" ? parseLimitConstraint(OPERATION, "capacity", failure, {
					path: input.path,
					retryable: false,
					limit: {
						...binaryHardeningBudgetLimit("max_table_entries", failure.failure.limit.maximum),
						...typeof failure.failure.limit.required === "number" ? { required_value: failure.failure.limit.required } : {}
					}
				}) : undefined),
				fileSize: (failure) => artifactFileCeilingConstraint(OPERATION, failure, {
					name: "The binary hardening whole-file ceiling",
					bytes: MAX_INSPECT_BINARY_HARDENING_FILE_BYTES
				}, { max_file_bytes: input.max_file_bytes })
			}, snapshot);
		};
	})))();
}

// dist/composition/binaryDiagnostics/binaryHardening.js
var createBinaryHardeningService;
function init_binaryHardening() {
	return (init_binaryHardening = __esmMin((() => {
		init_BinaryHardeningService();
		init_BinaryHardeningProvider();
		createBinaryHardeningService = () => new BinaryHardeningService(new BinaryHardeningProvider());
	})))();
}

init_binaryHardening();
export { createBinaryHardeningService };