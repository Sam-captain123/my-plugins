import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { BinaryFormatFailure, declaredFileRange, init_binaryContainer, init_dosMz, init_peCoffHeader, init_peOptionalHeader, init_peSectionHeader, mzWindowsHeaderLayoutLimitation, observePeHeaderExtent, parseMzHeaderEvidence, peOptionalHeaderReadBytes, readPeCoffHeader, readPeSectionHeader, requireBinaryTableBudget } from "./peSectionHeader-DEa34S86.js";
import { init_peMachine, readPeOptionalHeader } from "./peMachine-DfqfFDvE.js";

// dist/domain/native/peImage.js
/** Decode each record before requesting the bytes it locates. */
function* readPeImageRecords(pe, fileSize, sections, structureBytes) {
	const optional = pe + 24;
	const coff = readPeCoffHeader(yield {
		offset: pe + 4,
		size: 20
	});
	if (!coff.ok) throw new BinaryFormatFailure(coff.error.kind, coff.error.message);
	const { machine, sectionCount: count, optionalHeaderSize: optionalSize } = coff.value;
	const optionalRange = peOptionalHeaderRange(fileSize, optional, optionalSize);
	requireBinaryTableBudget(BigInt(optionalRange.size), "PE optional header", structureBytes);
	const optionalBytes = yield optionalRange;
	const facts = readPeOptionalHeader(optionalBytes, machine);
	if (!facts.ok) throw new BinaryFormatFailure(facts.error.kind, facts.error.message);
	const sectionRange = sectionTableRange(fileSize, optional, optionalSize, count);
	requireBinaryTableBudget(BigInt(sectionRange.size), "PE sections", structureBytes);
	const sectionTable = yield sectionRange;
	return buildPeImage(fileSize, optional, optionalSize, machine, count, facts.value, sectionTable, sections);
}
var requireFileRange, admitPeHeaderEvidence, peDeclaredFileMappings, peOptionalHeaderRange, optionalHeaderAnomalies, buildPeImage, sectionTableRange, readPeImage, peImageRangeReader, readPeImageFromReader, peImageSection;
function init_peImage() {
	return (init_peImage = __esmMin((() => {
		init_peCoffHeader();
		init_peMachine();
		init_peSectionHeader();
		init_peOptionalHeader();
		init_dosMz();
		init_binaryContainer();
		requireFileRange = (fileSize, offset, size, label) => {
			if (size === 0n && offset >= 0n && offset <= BigInt(fileSize)) return {
				offset: Number(offset),
				size: 0
			};
			const range = declaredFileRange(fileSize, offset, size);
			if (!range.file_backed) throw new BinaryFormatFailure("truncated", `${label} range exceeds the artifact size`);
			return {
				offset: range.offset,
				size: range.size
			};
		};
		admitPeHeaderEvidence = (evidence, fileSize) => {
			if (evidence.magic === "other") throw new BinaryFormatFailure("unrecognized", "Missing DOS MZ signature");
			if (!evidence.declarations.ok) throw new BinaryFormatFailure("malformed", evidence.declarations.error);
			const { windowsHeader } = evidence;
			if (windowsHeader.state === "candidate") throw new BinaryFormatFailure(evidence.dos.ok ? "unsupported" : "malformed", "MZ Windows new-header candidate is unresolved");
			if (windowsHeader.state !== "declared") {
				const dos = evidence.dos;
				if (!dos.ok) throw new BinaryFormatFailure("malformed", dos.error);
				throw new BinaryFormatFailure("unsupported", "DOS MZ images are outside the supported ELF, PE and thin Mach-O formats");
			}
			const { offset: pe } = windowsHeader;
			const limitation = mzWindowsHeaderLayoutLimitation(windowsHeader);
			if (limitation !== undefined) throw new BinaryFormatFailure("unsupported", limitation);
			if ([
				"NE",
				"LE",
				"LX"
			].includes(windowsHeader.signature)) throw new BinaryFormatFailure("unsupported", `${windowsHeader.signature} images are outside the supported ELF, PE and thin Mach-O formats`);
			if (windowsHeader.signature !== "PE") throw new BinaryFormatFailure("malformed", "PE signature is invalid or overlaps the DOS header");
			requireFileRange(fileSize, BigInt(pe), 24n, "PE signature and COFF header");
			return pe;
		};
		peDeclaredFileMappings = (image) => {
			const mappings = [image.pe_header_mapping];
			for (const section of image.sections) {
				if (!section.file_backed) continue;
				mappings.push({
					address: image.image_base + BigInt(section.virtual_address),
					offset: section.offset,
					size: section.size
				});
			}
			return mappings;
		};
		peOptionalHeaderRange = (fileSize, optional, optionalSize) => requireFileRange(fileSize, BigInt(optional), BigInt(peOptionalHeaderReadBytes(optionalSize, fileSize - optional)), "PE optional header");
		optionalHeaderAnomalies = (facts, optional, optionalSize, sectionCount, fileSize) => {
			const anomalies = [];
			const fieldsEnd = facts.directoryOffset + facts.directoryCount * 8;
			if (optionalSize < fieldsEnd) anomalies.push({
				code: "optional_header_size_below_fields",
				message: `SizeOfOptionalHeader ${String(optionalSize)} ends before the ${String(fieldsEnd)} bytes of fixed fields and data directories; they were read at their fixed offsets, and the value only locates the section table.`
			});
			if (facts.declaredDirectoryCount > 16) anomalies.push({
				code: "directory_count_above_maximum",
				message: `NumberOfRvaAndSizes ${String(facts.declaredDirectoryCount)} exceeds ${String(16)}; only the first ${String(16)} data directories were read.`
			});
			const { sizeOfHeadersState } = observePeHeaderExtent({
				optionalHeaderOffset: optional,
				optionalHeaderSize: optionalSize,
				sectionCount,
				sizeOfHeaders: facts.sizeOfHeaders,
				fileSize
			});
			if (sizeOfHeadersState !== "valid") anomalies.push({
				code: "size_of_headers_inconsistent",
				message: sizeOfHeadersState === "past-file-end" ? `SizeOfHeaders ${String(facts.sizeOfHeaders)} extends past the ${String(fileSize)}-byte file; only file-backed header bytes are mapped.` : `SizeOfHeaders ${String(facts.sizeOfHeaders)} ends before the section table; headers were read at their declared offsets.`
			});
			return anomalies;
		};
		buildPeImage = (fileSize, optional, optionalSize, machine, count, factsValue, sectionTable, admission) => {
			const dllCharacteristics = factsValue.dllCharacteristics;
			const anomalies = optionalHeaderAnomalies(factsValue, optional, optionalSize, count, fileSize);
			const { bits, dataDirectories, sizeOfHeaders, imageBase, sectionAlignment, fileAlignment } = factsValue;
			const headerMapping = {
				address: imageBase,
				offset: 0,
				size: Math.min(sizeOfHeaders, fileSize)
			};
			const mappings = [];
			const executableMappings = [];
			const zeroFills = [];
			const sections = [];
			for (let index = 0; index < count; index++) {
				const entry = index * 40;
				const section = readPeSectionHeader(sectionTable.subarray(entry, entry + 40));
				if (!section.ok) throw new BinaryFormatFailure(section.error.kind, section.error.message);
				const { name: sectionName, virtual_size: virtualSize, virtual_address: virtualAddress, raw_size: size, offset, characteristics, size: contentSize } = section.value;
				sections.push(peImageSection({
					fileSize,
					name: sectionName,
					size: contentSize,
					offset,
					characteristics,
					virtualAddress,
					virtualSize,
					rawSize: size,
					fileAlignment
				}));
				const address = imageBase + BigInt(virtualAddress);
				if (address + BigInt(Math.max(size, virtualSize)) > 1n << BigInt(bits)) throw new BinaryFormatFailure("malformed", "PE section virtual address overflows its address width");
				const unread = admission === "headers" && !declaredFileRange(fileSize, BigInt(offset), BigInt(size)).file_backed;
				const mapping = {
					...size === 0 || unread ? {
						offset: 0,
						size: 0
					} : requireFileRange(fileSize, BigInt(offset), BigInt(size), "PE section"),
					address
				};
				if (mapping.size !== 0) {
					mappings.push(mapping);
					if ((characteristics & 536870912) !== 0) executableMappings.push({
						...mapping,
						size: contentSize
					});
				}
				if (virtualSize > size) zeroFills.push({
					address: address + BigInt(size),
					size: BigInt(virtualSize - size)
				});
			}
			const architecture = factsValue.machine?.architecture;
			return {
				format: "pe",
				image_base: imageBase,
				pe_machine: machine,
				pe_section_alignment: sectionAlignment,
				pe_file_alignment: fileAlignment,
				pe_data_directories: dataDirectories,
				pe_optional_header_file_offset: optional,
				pe_size_of_headers: sizeOfHeaders,
				pe_header_anomalies: anomalies,
				dll_characteristics: dllCharacteristics,
				dll_characteristics_file_offset: optional + 70,
				pe_header_mapping: headerMapping,
				architecture: architecture === "x86" ? "386" : architecture === "x86_64" ? "amd64" : architecture ?? `pe-machine-${machine}`,
				bits,
				byte_order: "little",
				mappings,
				executable_mappings: executableMappings,
				zero_fills: zeroFills,
				sections
			};
		};
		sectionTableRange = (fileSize, optional, optionalSize, sectionCount) => requireFileRange(fileSize, BigInt(optional + optionalSize), BigInt(sectionCount * 40), "PE sections");
		readPeImage = (bytes, sections = "mapped", structureBytes) => {
			const pe = admitPeHeaderEvidence(parseMzHeaderEvidence(bytes), bytes.length);
			const records = readPeImageRecords(pe, bytes.length, sections, structureBytes);
			let next = records.next();
			while (!next.done) {
				const { offset, size } = next.value;
				next = records.next(bytes.subarray(offset, offset + size));
			}
			return next.value;
		};
		peImageRangeReader = (source) => (offset, length) => {
			if (length === 0) return Promise.resolve(Buffer.alloc(0));
			if (offset >= 0 && offset + length <= source.prefix.length) return Promise.resolve(source.prefix.subarray(offset, offset + length));
			return source.readRange(offset, length);
		};
		readPeImageFromReader = async (source, sections = "mapped", structureBytes) => {
			const readBytes = peImageRangeReader(source);
			let evidence = parseMzHeaderEvidence(source.prefix, source.size);
			if (evidence.windowsHeader.state === "signature-needed") {
				const sigOffset = evidence.windowsHeader.offset;
				const sigLength = Math.min(4, Math.max(0, source.size - sigOffset));
				const sigBytes = await readBytes(sigOffset, sigLength);
				evidence = parseMzHeaderEvidence(source.prefix, source.size, {
					offset: sigOffset,
					bytes: sigBytes
				});
			}
			const pe = admitPeHeaderEvidence(evidence, source.size);
			const records = readPeImageRecords(pe, source.size, sections, structureBytes);
			let next = records.next();
			while (!next.done) {
				const { offset, size } = next.value;
				next = records.next(await readBytes(offset, size));
			}
			return next.value;
		};
		peImageSection = ({ fileSize, name, size, offset, characteristics, virtualAddress, virtualSize, rawSize, fileAlignment }) => {
			const range = declaredFileRange(fileSize, BigInt(offset), BigInt(size));
			const readOnly = range.file_backed && (characteristics & 0x40000000) !== 0 && (characteristics & 0x80000000) === 0 && (characteristics & 536870912) === 0 && (characteristics & 64) !== 0;
			return {
				format: "pe",
				name,
				virtual_address: virtualAddress,
				virtual_size: virtualSize,
				raw_size: rawSize,
				raw_offset: offset,
				file_alignment: fileAlignment,
				characteristics,
				...range,
				read_only: readOnly,
				compressed: false
			};
		};
	})))();
}

export { init_peImage, peDeclaredFileMappings, peImageRangeReader, readPeImage, readPeImageFromReader };