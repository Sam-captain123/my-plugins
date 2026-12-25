import { LC } from "../../domain/apple/machoLoadCommandCodes.js";
import { Budget } from "../../domain/budget.js";
import { BinaryReader, declaredFileRange, } from "../../domain/binaryContainer.js";
import { err, ok } from "../../domain/result.js";
import { hasDosMzMagic, parseMzHeaderEvidence } from "../../domain/dosMz.js";
import { observePeCoffFrame, PE_COFF_FRAME_BYTES, } from "../../domain/peCoffHeader.js";
import { PE_SECTION_HEADER_BYTES, peSectionTableExtent, readPeSectionHeader, } from "../../domain/peSectionHeader.js";
import { readElfHeaderFacts } from "../../domain/elfFixedHeader.js";
import { readElfRawTableDeclarations } from "../../domain/elfRawTableDeclarations.js";
import { elfSectionHeaderWidth, readElfSectionHeader, } from "../../domain/elfSectionHeader.js";
import { observeElfStringTableEntry } from "../../domain/elfStringTable.js";
import { readFatContainerHeader, readMachoHeaderPrefixFacts, validateFatSliceIdentity, } from "../../domain/apple/machoContainer.js";
import { readMachoLoadCommandTableHeader, MachoLoadCommandCursor, } from "../../domain/apple/machoLoadCommands.js";
import { machoSectionBacking, machoSectionHeaderSize, readMachoSectionHeader, } from "../../domain/apple/machoSectionHeader.js";
import { admitMachoSegmentCommand, machoSegmentSectionTableFits, readMachoSegmentHeader, } from "../../domain/apple/machoSegmentHeader.js";
import { readExactArtifactSource } from "../ArtifactFileRange.js";
import { DEFAULT_BUN_READER_LIMITS, } from "../../domain/artifactReaderLimits.js";
import { ArtifactReaderFailure, malformedArtifactFor, truncatedArtifact, abortIfNeeded, artifactReaderLimitFailure, } from "../../resources/index.js";
import { isSafeByteRange } from "../../kernel/isSafeByteRange.js";
const BUN_TRAILER = Buffer.from("\n---- Bun! ----\n");
const BUN_TRAILER_BYTES = BUN_TRAILER.length;
const BUN_OFFSETS_BYTES = 32;
const BUN_GRAPH_SUFFIX_BYTES = BUN_OFFSETS_BYTES + BUN_TRAILER_BYTES;
export const BUN_LENGTH_PREFIX_BYTES = 8;
export const BUN_RECORD_BYTES_1_3_3 = 36;
export const BUN_RECORD_BYTES_1_3_9 = 52;
const MAX_PE_SECTIONS = 96;
export const BUN_LAYOUT_REVISIONS = ["bun-1.3.3", "bun-1.3.9"];
export const BUN_CARRIERS = [
    "mach-o-section",
    "pe-section",
    "elf-section",
    "appended-trailer",
];
export const probeBunStandaloneGraph = async (input, signal, limits = DEFAULT_BUN_READER_LIMITS) => {
    abortIfNeeded(signal);
    const source = { input, signal, limits };
    let claims;
    try {
        claims = [
            ...(await machOClaims(source, 0, input.size)),
            ...(await peClaims(source)),
            ...(await elfClaims(source)),
        ];
    }
    catch (cause) {
        if (!(cause instanceof ArtifactReaderFailure) || cause.reason !== "limit")
            throw cause;
        return { status: "limited", failure: cause };
    }
    const real = [];
    const rejectedSlices = [];
    let fatIdentityFailure;
    for (const claim of claims) {
        abortIfNeeded(signal);
        if ("rejectedSlice" in claim) {
            rejectedSlices.push(claim.rejectedSlice);
            fatIdentityFailure ??= claim.namedFailure;
            continue;
        }
        const evaluated = "failure" in claim
            ? presentFailure(claim.failure)
            : await evaluateSection(source, claim);
        if (evaluated.status === "present") {
            if (real.length > 0)
                return presentFailure(new ArtifactReaderFailure("unavailable", "Bun standalone module graph layout is unsupported: multiple embedded graphs were located"));
            real.push(evaluated);
        }
    }
    const only = real[0];
    if (only !== undefined)
        return only;
    const appended = await evaluateAppendedTrailer(source, rejectedSlices);
    return appended.status === "absent" && fatIdentityFailure !== undefined
        ? presentFailure(fatIdentityFailure)
        : appended;
};
export const loadBunStandaloneGraph = async (input, claim, signal, limits = DEFAULT_BUN_READER_LIMITS) => {
    if (claim.payloadLength > limits.payload_bytes)
        return {
            status: "present",
            failure: bunPayloadBytesLimit(claim.payloadLength, limits),
        };
    const parsed = await readBunSuffix(input, claim.payloadOffset, claim.payloadLength, signal);
    if (!parsed.ok)
        return { status: "present", failure: parsed.error };
    const offsets = parsed.value;
    return {
        status: "present",
        graph: {
            ...claim,
            data: new BunGraphRangeReader(input, claim.payloadOffset, claim.payloadLength - BUN_GRAPH_SUFFIX_BYTES, signal, limits.metadata_read_bytes),
            modules: readPointer(offsets, 8),
            entryPointId: offsets.u32(16),
            compileExecArgv: readPointer(offsets, 20),
            flags: offsets.u32(28),
        },
    };
};
const METADATA_CACHE_BYTES = 256 * 1024;
const METADATA_CACHE_ENTRIES = 1024;
class BunGraphRangeReader {
    input;
    start;
    length;
    signal;
    #ranges = new Map();
    #retained = new Budget(METADATA_CACHE_BYTES);
    #read;
    constructor(input, start, length, signal, maximumReadBytes) {
        this.input = input;
        this.start = start;
        this.length = length;
        this.signal = signal;
        this.#read = new Budget(maximumReadBytes);
    }
    #evictOldest = () => {
        const oldest = this.#ranges.keys().next();
        if (oldest.done === true)
            return undefined;
        const bytes = this.#ranges.get(oldest.value)?.length ?? 0;
        this.#ranges.delete(oldest.value);
        return bytes;
    };
    async read(offset, length) {
        abortIfNeeded(this.signal);
        if (!isSafeByteRange(offset, length) ||
            offset > this.length ||
            length > this.length - offset)
            throw bunFormatFailure("metadata range exceeds the Bun module graph");
        if (length === 0)
            return Buffer.alloc(0);
        const key = `${String(offset)}:${String(length)}`;
        const existing = this.#ranges.get(key);
        if (existing !== undefined) {
            this.#ranges.delete(key);
            this.#ranges.set(key, existing);
            return Buffer.from(existing);
        }
        this.#read.charge(length, () => artifactReaderLimitFailure("artifact_limits.bun.metadata_read_bytes", this.#read.maximum, "bytes", this.#read.used + length));
        const bytes = await readExact(this.input, this.start + offset, length, this.signal);
        if (length > METADATA_CACHE_BYTES)
            return bytes;
        while (this.#ranges.size >= METADATA_CACHE_ENTRIES)
            this.#retained.refund(this.#evictOldest() ?? 0);
        if (!this.#retained.chargeEvicting(length, this.#evictOldest))
            return bytes;
        this.#ranges.set(key, bytes);
        return Buffer.from(bytes);
    }
}
export const bunPayloadBytesLimit = (claimed, limits = DEFAULT_BUN_READER_LIMITS) => artifactReaderLimitFailure("artifact_limits.bun.payload_bytes", limits.payload_bytes, "bytes", claimed, "file-size");
export const bunMetadataBytesLimit = (claimed, limits = DEFAULT_BUN_READER_LIMITS) => artifactReaderLimitFailure("artifact_limits.bun.representation_bytes", limits.representation_bytes, "bytes", claimed, "memory");
export const bunModuleCountLimit = (count, limits = DEFAULT_BUN_READER_LIMITS) => artifactReaderLimitFailure("artifact_limits.bun.module_count", limits.module_count, "count", count);
export const bunFormatFailure = malformedArtifactFor("bun-standalone", "Bun standalone module graph");
const bunTruncatedFailure = (detail) => truncatedArtifact("bun-standalone", `Bun standalone module graph is truncated: ${detail}`);
const presentFailure = (failure) => ({ status: "present", failure });
const evaluateSection = async (source, claim) => {
    const { input, signal, limits } = source;
    if (claim.truncated)
        return presentFailure(bunTruncatedFailure("section extends past the end of the file"));
    if (claim.available < BUN_LENGTH_PREFIX_BYTES)
        return presentFailure(bunTruncatedFailure("trailer is truncated"));
    const prefix = new BinaryReader(await readExact(input, claim.fileOffset, BUN_LENGTH_PREFIX_BYTES, signal), true, "bun-standalone");
    let prefixBytes = BUN_LENGTH_PREFIX_BYTES;
    let payloadLength = prefix.word(0, 64);
    if (claim.carrier === "mach-o-section" || claim.carrier === "pe-section") {
        const legacyLength = prefix.u32(0);
        if (legacyLength >= BUN_GRAPH_SUFFIX_BYTES &&
            legacyLength + 4 <= claim.available) {
            const suffix = await readBunSuffix(input, claim.fileOffset + 4, legacyLength, signal);
            if (suffix.ok) {
                prefixBytes = 4;
                payloadLength = BigInt(legacyLength);
            }
        }
    }
    if (payloadLength === 0n)
        return { status: "placeholder" };
    if (payloadLength < BigInt(BUN_GRAPH_SUFFIX_BYTES) ||
        payloadLength > BigInt(claim.available - prefixBytes))
        return presentFailure(bunTruncatedFailure("trailer is truncated"));
    const length = Number(payloadLength);
    const payloadOffset = claim.fileOffset + prefixBytes;
    if (prefixBytes === BUN_LENGTH_PREFIX_BYTES) {
        const parsed = await readBunSuffix(input, payloadOffset, length, signal);
        if (!parsed.ok)
            return presentFailure(parsed.error);
    }
    if (claim.loadCommandsFailure !== undefined)
        return presentFailure(bunFormatFailure(`Mach-O load commands: ${claim.loadCommandsFailure}`));
    if (payloadLength > BigInt(limits.payload_bytes))
        return presentFailure(bunPayloadBytesLimit(payloadLength, limits));
    return {
        status: "present",
        claim: { carrier: claim.carrier, payloadOffset, payloadLength: length },
    };
};
const evaluateAppendedTrailer = async (source, rejectedSlices) => {
    const { input, signal, limits } = source;
    const fileSize = input.size;
    const outsideRejectedSlices = (start, end) => !rejectedSlices.some((slice) => start < slice.offset + slice.size && slice.offset < end);
    const readTrailer = async (end) => outsideRejectedSlices(end - BUN_GRAPH_SUFFIX_BYTES, fileSize)
        ? readExact(input, end - BUN_TRAILER_BYTES, BUN_TRAILER_BYTES, signal)
        : null;
    if (fileSize < BUN_GRAPH_SUFFIX_BYTES)
        return { status: "absent" };
    let graphEnd = fileSize;
    let trailer = await readTrailer(graphEnd);
    if (!trailer?.equals(BUN_TRAILER)) {
        if (fileSize < BUN_GRAPH_SUFFIX_BYTES + 8)
            return { status: "absent" };
        graphEnd -= 8;
        trailer = await readTrailer(graphEnd);
        if (!trailer?.equals(BUN_TRAILER))
            return { status: "absent" };
        const length = await readExact(input, graphEnd, 8, signal);
        if (new BinaryReader(length, true, "bun-standalone").word(0, 64) !==
            BigInt(fileSize))
            return presentFailure(bunFormatFailure("appended carrier length does not match file size"));
    }
    const offsets = await readExact(input, graphEnd - BUN_GRAPH_SUFFIX_BYTES, BUN_OFFSETS_BYTES, signal);
    const payloadLength = graphPayloadLength(new BinaryReader(offsets, true, "bun-standalone"));
    const payloadStart = BigInt(graphEnd) - payloadLength;
    if (!outsideRejectedSlices(payloadStart < 0n ? 0 : Number(payloadStart), graphEnd))
        return { status: "absent" };
    if (payloadStart < 0n)
        return presentFailure(bunTruncatedFailure("trailer is truncated"));
    if (payloadLength > BigInt(limits.payload_bytes))
        return presentFailure(bunPayloadBytesLimit(payloadLength, limits));
    return {
        status: "present",
        claim: {
            carrier: "appended-trailer",
            payloadOffset: Number(payloadStart),
            payloadLength: Number(payloadLength),
        },
    };
};
const graphPayloadLength = (offsets) => offsets.word(0, 64) + BigInt(BUN_GRAPH_SUFFIX_BYTES);
const readBunSuffix = async (input, payloadOffset, payloadLength, signal) => {
    const suffix = await readExact(input, payloadOffset + payloadLength - BUN_GRAPH_SUFFIX_BYTES, BUN_GRAPH_SUFFIX_BYTES, signal);
    if (!suffix.subarray(BUN_OFFSETS_BYTES).equals(BUN_TRAILER))
        return err(bunFormatFailure("trailer does not match the Bun sentinel"));
    const offsets = new BinaryReader(suffix.subarray(0, BUN_OFFSETS_BYTES), true, "bun-standalone");
    if (graphPayloadLength(offsets) !== BigInt(payloadLength))
        return err(bunFormatFailure("byte_count does not match the located payload"));
    return ok(offsets);
};
export const readPointer = (reader, offset) => ({
    offset: reader.u32(offset),
    length: reader.u32(offset + 4),
});
const machOClaims = async (source, imageOffset, imageLimit, fat) => {
    const { input, signal, limits } = source;
    const fileSize = input.size;
    if (imageOffset < 0 || imageOffset >= fileSize)
        return [];
    const imageSize = Math.min(fileSize - imageOffset, imageLimit);
    const imageEnd = imageOffset + imageSize;
    const header = await tryRead(input, imageOffset, 12, imageEnd, signal);
    if (header === null || header.length < 4)
        return [];
    const facts = readMachoHeaderPrefixFacts(header);
    if (facts.identity === null)
        return imageOffset === 0 ? fatClaims(source, header) : [];
    const identityIssue = fat === undefined ? null : validateFatSliceIdentity(fat, facts.identity);
    const rejected = fat !== undefined && identityIssue !== null ? [{ rejectedSlice: fat }] : [];
    const full = await tryRead(input, imageOffset, Math.min(32, imageSize), imageEnd, signal);
    if (full === null)
        return rejected;
    const parsed = readMachoLoadCommandTableHeader(full, imageSize);
    if (!parsed.ok || parsed.value === null)
        return rejected;
    const table = parsed.value;
    const { littleEndian, headerSize: headerBytes, commandBytes: sizeofcmds, } = table;
    if (sizeofcmds > limits.recognition_load_command_bytes) {
        if (identityIssue !== null)
            return rejected;
        throw artifactReaderLimitFailure("artifact_limits.bun.recognition_load_command_bytes", limits.recognition_load_command_bytes, "bytes", sizeofcmds);
    }
    const commands = await tryRead(input, imageOffset + headerBytes, sizeofcmds, imageEnd, signal);
    if (commands === null || commands.length !== sizeofcmds)
        return rejected;
    const claims = [];
    const cursor = new MachoLoadCommandCursor(table);
    let framingFailure;
    while (cursor.nextOffset !== null) {
        abortIfNeeded(signal);
        const read = cursor.read(commands.subarray(cursor.nextOffset));
        if (!read.ok) {
            framingFailure = read.error;
            break;
        }
        const { command: cmd, offset, size } = read.value;
        if (cmd === LC.SEGMENT_64 || cmd === LC.SEGMENT)
            for (const claim of segmentClaims(commands.subarray(offset, offset + size), littleEndian, cmd === LC.SEGMENT_64, imageOffset, imageSize)) {
                if (fat !== undefined && identityIssue !== null)
                    return [
                        {
                            rejectedSlice: fat,
                            namedFailure: bunFormatFailure(identityIssue),
                        },
                    ];
                claims.push(claim);
            }
    }
    if (rejected.length !== 0)
        return rejected;
    const complete = cursor.finish();
    if (!complete.ok)
        framingFailure ??= complete.error;
    return framingFailure === undefined
        ? claims
        : claims.map((claim) => "failure" in claim
            ? claim
            : { ...claim, loadCommandsFailure: framingFailure });
};
const segmentClaims = (command, littleEndian, wide, imageOffset, imageSize) => {
    const parsedSegment = readMachoSegmentHeader(command, wide, littleEndian);
    if (!parsedSegment.ok)
        return [];
    const segment = parsedSegment.value;
    const { headerSize, sectionCount } = segment;
    const sectionBytes = machoSectionHeaderSize(wide);
    if (!machoSegmentSectionTableFits(segment, command.length, wide))
        return [];
    const admission = admitMachoSegmentCommand(segment, command.length, wide ? 64 : 32, imageSize);
    const claims = [];
    for (let index = 0; index < sectionCount; index += 1) {
        const start = headerSize + index * sectionBytes;
        const bytes = command.subarray(start, start + sectionBytes);
        if (!exactName(bytes.subarray(0, 16), "__bun"))
            continue;
        if (!exactName(bytes.subarray(16, 32), "__BUN"))
            continue;
        const parsedSection = readMachoSectionHeader(bytes, wide, littleEndian);
        if (!parsedSection.ok)
            continue;
        const section = parsedSection.value;
        const { issue } = machoSectionBacking(section, segment);
        if (issue !== null) {
            claims.push({
                failure: bunFormatFailure(`Mach-O __bun section ${issue}`),
            });
            continue;
        }
        if (section.size > BigInt(Number.MAX_SAFE_INTEGER)) {
            claims.push({
                failure: bunFormatFailure("Mach-O __bun section size is not a safe integer"),
            });
            continue;
        }
        const window = windowFor("mach-o-section", imageOffset + section.offset, Number(section.size), imageOffset + imageSize);
        if (admission.ok || window.truncated)
            claims.push(window);
        else
            claims.push({ failure: bunFormatFailure(admission.error.message) });
    }
    return claims;
};
const fatClaims = async (source, prefix) => {
    const { input, signal } = source;
    const fileSize = input.size;
    let parsed = readFatContainerHeader(prefix, fileSize);
    if (parsed.state === "needs-data") {
        const table = await tryRead(input, 0, parsed.requiredBytes, fileSize, signal);
        if (table === null)
            return [];
        parsed = readFatContainerHeader(table, fileSize);
    }
    if (parsed.state !== "parsed")
        return [];
    const claims = [];
    for (const slice of parsed.slices) {
        abortIfNeeded(signal);
        if (parsed.rangeIssues[slice.index] !== null)
            continue;
        for (const claim of await machOClaims(source, slice.offset, slice.size, slice))
            claims.push(claim);
    }
    return claims;
};
const peClaims = async (source) => {
    const { input, signal } = source;
    const fileSize = input.size;
    const dos = await tryRead(input, 0, 64, fileSize, signal);
    if (dos === null || !hasDosMzMagic(dos))
        return [];
    const probe = observePeCoffFrame(dos, fileSize, parseMzHeaderEvidence(dos, fileSize));
    let frame = probe.next();
    while (!frame.done) {
        const { offset, size } = frame.value;
        const bytes = await tryRead(input, offset, size, fileSize, signal);
        if (bytes === null)
            return [];
        frame = probe.next(bytes);
    }
    const header = frame.value;
    if (header.kind !== "pe" ||
        header.observation.offset < dos.length ||
        !header.coff.ok)
        return [];
    const sectionCount = Math.min(header.coff.value.sectionCount, MAX_PE_SECTIONS);
    const { sectionTableOffset, sectionTableBytes } = peSectionTableExtent(header.observation.offset + PE_COFF_FRAME_BYTES, header.coff.value.optionalHeaderSize, sectionCount);
    const table = await tryRead(input, sectionTableOffset, sectionTableBytes, fileSize, signal);
    if (table === null)
        return [];
    const claims = [];
    for (let index = 0; index < sectionCount; index += 1) {
        const start = index * PE_SECTION_HEADER_BYTES;
        const entry = table.subarray(start, start + PE_SECTION_HEADER_BYTES);
        if (!exactName(entry.subarray(0, 8), ".bun"))
            continue;
        const parsed = readPeSectionHeader(entry);
        if (!parsed.ok)
            continue;
        const section = parsed.value;
        const raw = declaredFileRange(fileSize, BigInt(section.offset), BigInt(section.raw_size));
        claims.push({
            carrier: "pe-section",
            fileOffset: section.offset,
            available: section.size,
            truncated: section.raw_size > 0 && !raw.file_backed,
        });
    }
    return claims;
};
const ELF_BUN_NAME = Buffer.from(".bun");
const ELF_SHT_NULL = 0;
const ELF_SHT_STRTAB = 3;
const ELF_SHT_NOBITS = 8;
const MAX_SAFE_FILE_WORD = BigInt(Number.MAX_SAFE_INTEGER);
const elfClaims = async (source) => {
    const { input, signal, limits } = source;
    const fileSize = input.size;
    const header = await tryRead(input, 0, 64, fileSize, signal);
    if (header === null)
        return [];
    const format = readElfHeaderFacts(header, fileSize);
    if (!format.ok)
        return [];
    const { elfClass, byteOrder } = format.value;
    const declarations = readElfRawTableDeclarations(header, format.value);
    if (!declarations.ok)
        return [];
    const { offset, width, count, namesIndex } = declarations.value.sections;
    const sectionWidth = elfSectionHeaderWidth(elfClass);
    if ((width !== 0 && width !== sectionWidth) ||
        offset === 0n ||
        offset > MAX_SAFE_FILE_WORD ||
        count === 0 ||
        count === 0xffff ||
        namesIndex >= count)
        return [];
    const tableBytes = count * sectionWidth;
    if (tableBytes > limits.recognition_table_bytes)
        throw artifactReaderLimitFailure("artifact_limits.bun.recognition_table_bytes", limits.recognition_table_bytes, "bytes", tableBytes);
    const table = await tryRead(input, Number(offset), tableBytes, fileSize, signal);
    if (table === null)
        return [];
    const readSection = (index) => {
        const start = index * sectionWidth;
        const section = readElfSectionHeader(table.subarray(start, start + sectionWidth), elfClass, byteOrder === "little");
        return section.ok ? section.value : null;
    };
    const strings = readSection(namesIndex);
    if (strings === null || strings.type !== ELF_SHT_STRTAB)
        return [];
    const stringRange = declaredFileRange(fileSize, strings.offset, strings.size);
    if (!stringRange.file_backed)
        return [];
    const names = new Map();
    const claims = [];
    for (let index = 0; index < count; index += 1) {
        const section = readSection(index);
        if (section === null ||
            section.type === ELF_SHT_NULL ||
            section.type === ELF_SHT_NOBITS ||
            section.offset > MAX_SAFE_FILE_WORD ||
            section.size > MAX_SAFE_FILE_WORD)
            continue;
        const { nameOffset } = section;
        let isBun = names.get(nameOffset);
        if (isBun === undefined) {
            const name = nameOffset >= stringRange.size
                ? null
                : await tryRead(input, stringRange.offset + nameOffset, Math.min(ELF_BUN_NAME.length + 1, stringRange.size - nameOffset), fileSize, signal);
            isBun =
                name !== null &&
                    observeElfStringTableEntry(name, 0, name.length).bytes?.equals(ELF_BUN_NAME) === true;
            names.set(nameOffset, isBun);
        }
        if (!isBun)
            continue;
        claims.push(windowFor("elf-section", Number(section.offset), Number(section.size), fileSize));
    }
    return claims;
};
const windowFor = (carrier, fileOffset, declaredSize, fileSize) => {
    if (!Number.isSafeInteger(fileOffset) ||
        fileOffset < 0 ||
        fileOffset >= fileSize)
        return {
            carrier,
            fileOffset,
            available: 0,
            truncated: false,
        };
    const room = fileSize - fileOffset;
    return {
        carrier,
        fileOffset,
        available: Math.min(declaredSize, room),
        truncated: declaredSize > room,
    };
};
const exactName = (bytes, text) => {
    const encoded = Buffer.alloc(bytes.length);
    encoded.write(text, "utf8");
    return encoded.equals(bytes);
};
const tryRead = async (input, position, length, fileSize, signal) => {
    abortIfNeeded(signal);
    if (!isSafeByteRange(position, length) ||
        length === 0 ||
        position > fileSize ||
        fileSize - position < length)
        return length === 0 ? Buffer.alloc(0) : null;
    return readExact(input, position, length, signal);
};
const readExact = (input, position, length, signal) => readExactArtifactSource("Bun standalone", input, position, length, input.size, signal);
