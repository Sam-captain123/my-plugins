import { BinaryReader } from "../binaryContainer.js";
import { machoSectionHeaderSize } from "./machoSectionHeader.js";
import { err, ok } from "../result.js";
const SG_HIGHVM = 0x1;
export const machoSegmentHeaderSize = (wide) => wide ? 72 : 56;
export const readMachoSegmentHeader = (bytes, wide, littleEndian) => {
    const headerSize = machoSegmentHeaderSize(wide);
    if (bytes.byteLength < headerSize)
        return err({
            kind: "malformed",
            message: "Mach-O segment header is truncated",
        });
    const reader = BinaryReader.fromView(bytes, littleEndian, "macho");
    const bits = wide ? 64 : 32;
    return ok({
        headerSize,
        nameBytes: Buffer.from(reader.range(8, 16, "Mach-O segment name")),
        address: reader.word(24, bits),
        memorySize: reader.word(wide ? 32 : 28, bits),
        fileOffset: reader.word(wide ? 40 : 32, bits),
        fileSize: reader.word(wide ? 48 : 36, bits),
        maxProtection: reader.u32(wide ? 56 : 40),
        protection: reader.u32(wide ? 60 : 44),
        sectionCount: reader.u32(wide ? 64 : 48),
        flags: reader.u32(wide ? 68 : 52),
    });
};
const machoSegmentFileAddress = ({ address, memorySize, fileSize, flags, }) => fileSize > 0n && fileSize < memorySize && (flags & SG_HIGHVM) !== 0
    ? address + (memorySize - fileSize)
    : address;
const invalidSegmentExtents = "Mach-O segment addresses or sizes are invalid";
const segmentMessages = {
    "file-exceeds-vm": invalidSegmentExtents,
    "vm-overflow": invalidSegmentExtents,
    "section-table-overflow": "Mach-O section table exceeds its segment command",
    "file-range-overflow": "Mach-O segment range is outside the file",
};
const malformedSegment = (code) => err({ kind: "malformed", code, message: segmentMessages[code] });
export const admitMachoSegmentMapping = (segment, bits) => {
    const { address, memorySize, fileSize, protection } = segment;
    const unmapped = memorySize === 0n && protection === 0;
    if (!unmapped && fileSize > memorySize)
        return malformedSegment("file-exceeds-vm");
    if (address + memorySize > 1n << BigInt(bits))
        return malformedSegment("vm-overflow");
    const zeroFillSize = memorySize - fileSize;
    const fileAddress = machoSegmentFileAddress(segment);
    return ok({
        unmapped,
        fileAddress,
        zeroFill: zeroFillSize > 0n
            ? {
                address: fileAddress === address ? address + fileSize : address,
                size: zeroFillSize,
            }
            : null,
    });
};
export const machoSegmentSectionTableFits = (segment, commandBytes, wide) => segment.sectionCount <=
    Math.floor((commandBytes - segment.headerSize) / machoSectionHeaderSize(wide));
export const admitMachoSegmentCommand = (segment, commandBytes, bits, imageBytes) => {
    const mapping = admitMachoSegmentMapping(segment, bits);
    if (!mapping.ok)
        return mapping;
    if (!machoSegmentSectionTableFits(segment, commandBytes, bits === 64))
        return malformedSegment("section-table-overflow");
    const image = BigInt(imageBytes);
    if (segment.fileSize !== 0n &&
        (segment.fileOffset > image ||
            segment.fileSize > image - segment.fileOffset))
        return malformedSegment("file-range-overflow");
    return mapping;
};
