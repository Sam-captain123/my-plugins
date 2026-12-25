import { BinaryReader, bufferView } from "../binaryContainer.js";
import { LC } from "./machoLoadCommandCodes.js";
import { err, ok } from "../result.js";
import { machoLoadCommandAlignment, readMachoHeaderPrefixFacts, } from "./machoContainer.js";
export const MACHO_COMMON_HEADER_BYTES = 28;
export const MAX_LOAD_COMMAND_BYTES = 16 * 1024 * 1024;
const MACHO_LOAD_COMMAND_HEADER_BYTES = 8;
export const machoWordReader = (bytes, littleEndian) => new BinaryReader(bufferView(bytes), littleEndian, "macho");
export const MACHO_HEADER_FLAGS_OFFSET = 24;
const truncatedHeader = (wide, headerSize, fileSize) => `truncated Mach-O header: a ${wide ? 64 : 32}-bit header needs ${headerSize} bytes; the file has ${fileSize}`;
export const readMachoHeaderDeclarations = (bytes, fileSize) => {
    const prefix = readMachoHeaderPrefixFacts(bytes);
    if (prefix.format === null)
        return ok(null);
    const { wide, headerSize, littleEndian } = prefix.format;
    if (bytes.byteLength < MACHO_COMMON_HEADER_BYTES || prefix.identity === null)
        return err(truncatedHeader(wide, headerSize, fileSize));
    const reader = machoWordReader(bytes, littleEndian);
    const commandBytes = reader.u32(20);
    return ok({
        headerSize,
        wide,
        littleEndian,
        commandCount: reader.u32(16),
        commandBytes,
        fileType: reader.u32(12),
        flags: reader.u32(MACHO_HEADER_FLAGS_OFFSET),
        identity: prefix.identity,
    });
};
export const readMachoLoadCommandDeclarations = (bytes, fileSize) => {
    const parsed = readMachoHeaderDeclarations(bytes, fileSize);
    if (!parsed.ok || parsed.value === null)
        return parsed;
    const { wide, headerSize } = parsed.value;
    if (bytes.byteLength < headerSize)
        return err(truncatedHeader(wide, headerSize, fileSize));
    return parsed;
};
export const machoCommandTableIssue = ({ commandBytes, commandCount, headerSize, }, fileSize) => {
    if (commandBytes > fileSize - headerSize)
        return {
            kind: "extent",
            message: `truncated Mach-O load commands: the header declares ${commandBytes} bytes after its ${headerSize}-byte header; the file has ${fileSize}`,
        };
    if (commandCount * MACHO_LOAD_COMMAND_HEADER_BYTES > commandBytes)
        return {
            kind: "count",
            message: `Mach-O load command count ${commandCount} cannot fit in its ${commandBytes}-byte command table`,
        };
    return null;
};
export const readMachoLoadCommandTableHeader = (bytes, fileSize) => {
    const parsed = readMachoLoadCommandDeclarations(bytes, fileSize);
    if (!parsed.ok || parsed.value === null)
        return parsed;
    const issue = machoCommandTableIssue(parsed.value, fileSize);
    return issue === null ? parsed : err(issue.message);
};
export const readBoundedMachoLoadCommandTableHeader = (bytes, fileSize, maxCommandBytes = MAX_LOAD_COMMAND_BYTES) => {
    const parsed = readMachoLoadCommandTableHeader(bytes, fileSize);
    if (!parsed.ok)
        return err({ kind: "malformed", message: parsed.error });
    if (parsed.value === null)
        return ok(null);
    if (parsed.value.commandBytes > maxCommandBytes)
        return err({
            kind: "limit",
            message: `load commands occupy ${String(parsed.value.commandBytes)} bytes, above the ${String(maxCommandBytes)}-byte limit`,
        });
    return ok(parsed.value);
};
export const validateMachoLoadCommandFraming = async (table, input) => {
    const commands = new MachoLoadCommandCursor(table);
    let window = input.prefix;
    let windowOffset = 0;
    while (commands.nextOffset !== null) {
        const offset = table.headerSize + commands.nextOffset;
        if (offset + MACHO_LOAD_COMMAND_HEADER_BYTES <= input.fileSize &&
            (offset < windowOffset ||
                offset + MACHO_LOAD_COMMAND_HEADER_BYTES >
                    windowOffset + window.byteLength)) {
            windowOffset = offset;
            window = await input.readWindow(offset, Math.min(4096, input.fileSize - offset));
        }
        const relative = offset - windowOffset;
        const frame = commands.read(relative >= 0
            ? window.subarray(relative, relative + MACHO_LOAD_COMMAND_HEADER_BYTES)
            : new Uint8Array(0));
        if (!frame.ok)
            return frame;
    }
    return commands.finish();
};
export class MachoLoadCommandCursor {
    table;
    #index = 0;
    #offset = 0;
    constructor(table) {
        this.table = table;
    }
    get nextOffset() {
        return this.#index < this.table.commandCount ? this.#offset : null;
    }
    read(bytes) {
        const { commandBytes, littleEndian, wide } = this.table;
        if (this.#offset + MACHO_LOAD_COMMAND_HEADER_BYTES > commandBytes ||
            bytes.byteLength < MACHO_LOAD_COMMAND_HEADER_BYTES)
            return err(`load command ${this.#index} starts beyond sizeofcmds`);
        const reader = machoWordReader(bytes, littleEndian);
        const size = reader.u32(4);
        if (size < MACHO_LOAD_COMMAND_HEADER_BYTES ||
            size % machoLoadCommandAlignment(wide) !== 0 ||
            size > commandBytes - this.#offset)
            return err(`load command ${this.#index} at offset ${this.#offset} has invalid cmdsize ${size}`);
        const frame = {
            index: this.#index,
            offset: this.#offset,
            command: reader.u32(0),
            size,
        };
        this.#index += 1;
        this.#offset += size;
        return ok(frame);
    }
    finish() {
        return this.#index === this.table.commandCount &&
            this.#offset === this.table.commandBytes
            ? ok(null)
            : err(`load commands declare ${this.table.commandCount} commands but sizeofcmds holds ${this.table.commandBytes} bytes`);
    }
}
const DYLD_INFO_WORD_FIELDS = [
    "rebase_off",
    "rebase_size",
    "bind_off",
    "bind_size",
    "weak_bind_off",
    "weak_bind_size",
    "lazy_bind_off",
    "lazy_bind_size",
    "export_off",
    "export_size",
];
const SYMTAB_WORD_FIELDS = ["symoff", "nsyms", "stroff", "strsize"];
const FIXED_WORD_FIELDS = new Map([
    [LC.SYMTAB, SYMTAB_WORD_FIELDS],
    [LC.SYMSEG, ["offset", "size"]],
    [
        LC.DYSYMTAB,
        [
            "ilocalsym",
            "nlocalsym",
            "iextdefsym",
            "nextdefsym",
            "iundefsym",
            "nundefsym",
            "tocoff",
            "ntoc",
            "modtaboff",
            "nmodtab",
            "extrefsymoff",
            "nextrefsyms",
            "indirectsymoff",
            "nindirectsyms",
            "extreloff",
            "nextrel",
            "locreloff",
            "nlocrel",
        ],
    ],
    [LC.TWOLEVEL_HINTS, ["offset", "nhints"]],
    [LC.PREBIND_CKSUM, ["cksum"]],
    [LC.CODE_SIGNATURE, ["dataoff", "datasize"]],
    [LC.SEGMENT_SPLIT_INFO, ["dataoff", "datasize"]],
    [LC.ENCRYPTION_INFO, ["cryptoff", "cryptsize", "cryptid"]],
    [LC.DYLD_INFO, DYLD_INFO_WORD_FIELDS],
    [LC.DYLD_INFO_ONLY, DYLD_INFO_WORD_FIELDS],
    [LC.FUNCTION_STARTS, ["dataoff", "datasize"]],
    [LC.DATA_IN_CODE, ["dataoff", "datasize"]],
    [LC.DYLIB_CODE_SIGN_DRS, ["dataoff", "datasize"]],
    [LC.ENCRYPTION_INFO_64, ["cryptoff", "cryptsize", "cryptid", "pad"]],
    [LC.LINKER_OPTIMIZATION_HINT, ["dataoff", "datasize"]],
    [LC.DYLD_EXPORTS_TRIE, ["dataoff", "datasize"]],
    [LC.DYLD_CHAINED_FIXUPS, ["dataoff", "datasize"]],
    [LC.ATOM_INFO, ["dataoff", "datasize"]],
    [LC.FUNCTION_VARIANTS, ["dataoff", "datasize"]],
    [LC.FUNCTION_VARIANT_FIXUPS, ["dataoff", "datasize"]],
    [LC.LAZY_LOAD_DYLIB_INFO, ["dataoff", "datasize"]],
]);
export const machoFixedWordFieldNames = (command) => FIXED_WORD_FIELDS.get(command);
export const decodeMachoFixedWordFields = (command, fieldBytes, littleEndian) => {
    const names = FIXED_WORD_FIELDS.get(command);
    return names === undefined
        ? undefined
        : decodeMachoWordFields(names, fieldBytes, littleEndian);
};
const decodeMachoWordFields = (names, fieldBytes, littleEndian) => {
    if (fieldBytes.byteLength < names.length * 4)
        return null;
    const reader = machoWordReader(fieldBytes, littleEndian);
    return Object.fromEntries(names.map((name, index) => [name, reader.u32(index * 4)]));
};
export const readMachoDyldInfoCommand = (body, littleEndian) => decodeMachoWordFields(DYLD_INFO_WORD_FIELDS, body.subarray(8), littleEndian);
export const readMachoSymtabCommand = (body, littleEndian) => decodeMachoWordFields(SYMTAB_WORD_FIELDS, body.subarray(8), littleEndian);
export const admitMachoSymtabRanges = ({ symoff, nsyms, stroff, strsize }, wide, sliceSize) => {
    const width = wide ? 16 : 12;
    const symbolsEnd = symoff + nsyms * width;
    const stringsEnd = stroff + strsize;
    return symbolsEnd <= sliceSize && stringsEnd <= sliceSize
        ? { width, symbolsEnd, stringsEnd }
        : null;
};
export const readMachoLinkeditDataCommand = (command, body, littleEndian) => {
    const fields = decodeMachoFixedWordFields(command, body.subarray(8), littleEndian);
    if (fields === null || fields === undefined)
        return null;
    const { dataoff, datasize } = fields;
    if (dataoff === undefined || datasize === undefined)
        return null;
    return { dataOffset: dataoff, dataSize: datasize };
};
export const readMachoCommandStringBytes = (body, minimumOffset, littleEndian) => {
    if (body.byteLength < 12)
        return err({
            _tag: "InvalidMachoCommandString",
            reason: "truncated-offset",
        });
    const reader = machoWordReader(body, littleEndian);
    const offset = reader.u32(8);
    if (offset < minimumOffset || offset >= body.byteLength)
        return err({
            _tag: "InvalidMachoCommandString",
            reason: "invalid-offset",
            offset,
        });
    const end = body.indexOf(0, offset);
    if (end < 0)
        return err({ _tag: "InvalidMachoCommandString", reason: "unterminated" });
    return ok({ offset, bytes: body.subarray(offset, end) });
};
