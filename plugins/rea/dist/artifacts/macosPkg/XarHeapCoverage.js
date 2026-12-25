import { BinaryReader } from "../../domain/binaryContainer.js";
import { MACOS_PKG_FORMAT } from "../../domain/macosPkgFormat.js";
import { unaccountedBytes } from "../../domain/unaccountedBytes.js";
import { readArtifactFileBytes } from "../ArtifactFileRange.js";
const TRAILER_BYTES = 16;
const TRAILER_MAGIC = Buffer.from("t8lr", "latin1");
const TRAILER_VERSION = 1;
const TRAILER_TERMINATOR = 1;
const TRAILER_TICKET = 2;
const trailerFacts = (bytes) => {
    if (!bytes.subarray(0, 4).equals(TRAILER_MAGIC))
        return undefined;
    const reader = new BinaryReader(bytes, true, MACOS_PKG_FORMAT);
    if (reader.u16(4) !== TRAILER_VERSION)
        return undefined;
    return { type: reader.u16(6), length: reader.u32(8) };
};
const readStapledTicket = async (handle, fileSize, floor, signal) => {
    if (fileSize - floor < 2 * TRAILER_BYTES)
        return undefined;
    const readTrailer = async (position) => trailerFacts(await readArtifactFileBytes(MACOS_PKG_FORMAT, handle, position, TRAILER_BYTES, fileSize, signal));
    const ticket = await readTrailer(fileSize - TRAILER_BYTES);
    if (ticket?.type !== TRAILER_TICKET)
        return undefined;
    const offset = fileSize - TRAILER_BYTES - ticket.length;
    const trailerStart = offset - TRAILER_BYTES;
    if (trailerStart < floor)
        return undefined;
    const terminator = await readTrailer(trailerStart);
    if (terminator?.type !== TRAILER_TERMINATOR || terminator.length !== 0)
        return undefined;
    return { trailerStart, offset, length: ticket.length };
};
export const xarHeapCoverage = async ({ handle, fileSize, heapOffset, toc, signal, }) => {
    const heapLength = fileSize - heapOffset;
    const declared = [...toc.metadataRanges];
    for (const file of toc.files)
        if (file.data !== null)
            declared.push({ offset: file.data.offset, size: file.data.length });
    const extents = declared.filter((range) => range.offset <= heapLength && range.size <= heapLength - range.offset);
    let declaredEnd = 0;
    for (const range of extents)
        declaredEnd = Math.max(declaredEnd, range.offset + range.size);
    const ticket = await readStapledTicket(handle, fileSize, heapOffset + declaredEnd, signal);
    const heapEnd = ticket === undefined ? heapLength : ticket.trailerStart - heapOffset;
    const gap = unaccountedBytes(0, heapEnd, extents);
    return {
        stapledTicket: ticket === undefined
            ? null
            : { offset: ticket.offset, length: ticket.length },
        limitations: gap.firstOffset === null
            ? []
            : [
                `${String(gap.bytes)} byte(s) in ${String(gap.ranges)} range(s) of the XAR heap, the first at file offset ${String(heapOffset + gap.firstOffset)}, lie outside the TOC checksum, signatures, extended attributes and every stored file and were not exposed as entries.`,
            ],
    };
};
