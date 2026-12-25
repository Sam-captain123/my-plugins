import { BinaryReader } from "../binaryContainer.js";
import { err, ok } from "../result.js";
export const machoSectionHeaderSize = (wide) => wide ? 80 : 68;
export const readMachoSectionHeader = (bytes, wide, littleEndian) => {
    if (bytes.byteLength < machoSectionHeaderSize(wide))
        return err({
            kind: "malformed",
            message: "Mach-O section header is truncated",
        });
    const reader = BinaryReader.fromView(bytes, littleEndian, "macho");
    const bits = wide ? 64 : 32;
    return ok({
        nameBytes: Buffer.from(reader.range(0, 16, "Mach-O section name")),
        segmentNameBytes: Buffer.from(reader.range(16, 16, "Mach-O section segment name")),
        address: reader.word(32, bits),
        size: reader.word(wide ? 40 : 36, bits),
        offset: reader.u32(wide ? 48 : 40),
        alignmentExponent: reader.u32(wide ? 52 : 44),
        relocationOffset: reader.u32(wide ? 56 : 48),
        relocationCount: reader.u32(wide ? 60 : 52),
        flags: reader.u32(wide ? 64 : 56),
        reserved1: reader.u32(wide ? 68 : 60),
        reserved2: reader.u32(wide ? 72 : 64),
        ...(wide ? { reserved3: reader.u32(76) } : {}),
    });
};
export const isMachoZeroFillSection = (flags) => [1, 0xc, 0x12].includes(flags & 0xff);
const extentContains = (size, extentSize, delta) => delta >= 0n && delta <= extentSize && size <= extentSize - delta;
export const machoSectionBacking = (section, segment) => {
    const { size } = section;
    const zeroFill = isMachoZeroFillSection(section.flags);
    const inSegmentFile = extentContains(size, segment.fileSize, BigInt(section.offset) - segment.fileOffset);
    const inSegmentMemory = extentContains(size, segment.memorySize, section.address - segment.address);
    return {
        onDisk: !zeroFill && inSegmentFile,
        issue: zeroFill
            ? "is zero-fill"
            : !inSegmentMemory
                ? "exceeds its segment's virtual extent"
                : !inSegmentFile
                    ? "exceeds its segment's file extent"
                    : null,
    };
};
export const admitMachoSectionPayload = (section, imageBytes) => section.size === 0n ||
    isMachoZeroFillSection(section.flags) ||
    (section.offset <= imageBytes &&
        section.size <= BigInt(imageBytes - section.offset))
    ? ok(null)
    : err({
        kind: "malformed",
        message: "Mach-O section payload is outside the file",
    });
