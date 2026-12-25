import { err, ok } from "../result.js";
import { BinaryReader } from "../binaryContainer.js";
import { classifyFatContainerEvidence, fatSliceOverlapReason, findOverlappingFatSlices, inspectFatSliceRange, machoFailure, readFatContainerHeader, readMachoHeaderPrefixFacts, validateFatSliceIdentity, } from "./machoContainer.js";
import { readByteSourceSlice } from "../byteSource.js";
const targetFailure = (failure) => ({
    kind: "target",
    message: failure.detail,
    failure,
});
const unparsedHeaderFailure = (fat) => {
    if (fat.state === "malformed")
        return targetFailure(machoFailure.malformed(fat.reason));
    if (fat.state === "needs-data")
        return targetFailure(machoFailure.changed("Universal Mach-O header read came up short of the measured file"));
    return targetFailure(machoFailure.truncated(fat.reason, { extent: fat.extent }));
};
const sliceFailure = (slice, containerSize, tableEnd, prefix) => {
    const range = inspectFatSliceRange(slice, containerSize, tableEnd);
    if (range !== null)
        return targetFailure(range);
    if (prefix.identity === null)
        return targetFailure(machoFailure.truncated(`FAT architecture ${slice.index} has a truncated Mach-O identity`, { offset: slice.offset }));
    const mismatch = validateFatSliceIdentity(slice, prefix.identity);
    return mismatch === null
        ? null
        : targetFailure(machoFailure.malformed(mismatch, { offset: slice.offset }));
};
const admitUniversalMachoImage = (fat, bytes, sliceHeadersByOffset) => {
    const identity = classifyFatContainerEvidence(fat, bytes, sliceHeadersByOffset);
    if (identity.state === "failed")
        return err(targetFailure(identity.failure));
    if (identity.state !== "mach-o")
        return ok(null);
    const overlap = findOverlappingFatSlices(fat.slices);
    return overlap === null
        ? ok(fat)
        : err(targetFailure(machoFailure.malformed(fatSliceOverlapReason(overlap))));
};
export const readUniversalMachoImage = (bytes) => {
    const fat = readFatContainerHeader(bytes, bytes.byteLength);
    if (fat.state === "not-fat")
        return ok(null);
    if (fat.state !== "parsed")
        return err(unparsedHeaderFailure(fat));
    return admitUniversalMachoImage(fat, bytes);
};
export const readUniversalMachoSlice = (bytes, header, slice) => {
    const image = bytes.subarray(slice.offset, slice.offset + slice.size);
    const failure = sliceFailure(slice, bytes.length, header.tableEnd, readMachoHeaderPrefixFacts(image));
    return failure === null ? ok(image) : err(failure);
};
export const readUniversalMachoImageFromReader = async (source) => {
    const initial = await readByteSourceSlice(source, 0, Math.min(4096, source.size));
    let fat = readFatContainerHeader(initial, source.size);
    let tableBytes = initial;
    if (fat.state === "needs-data" && initial.length < source.size) {
        if (initial.length >= 8) {
            const headerReader = new BinaryReader(initial, false, "macho");
            const magic = headerReader.u32(0);
            const count = headerReader.u32(4);
            const entryBytes = magic === 0xcafebabf ? 32 : 20;
            const needed = Math.min(source.size, 8 + Math.min(count, 4096) * entryBytes);
            if (needed > initial.length) {
                tableBytes = await readByteSourceSlice(source, 0, needed);
                fat = readFatContainerHeader(tableBytes, source.size);
            }
        }
    }
    if (fat.state === "not-fat")
        return ok(null);
    if (fat.state !== "parsed")
        return err(unparsedHeaderFailure(fat));
    const sliceHeadersByOffset = new Map();
    for (const [index, slice] of fat.slices.entries()) {
        if (fat.rangeIssues[index] !== null || slice.size < 4)
            continue;
        if (sliceHeadersByOffset.has(slice.offset))
            continue;
        const slicePrefix = await readByteSourceSlice(source, slice.offset, Math.min(16, slice.size));
        sliceHeadersByOffset.set(slice.offset, readMachoHeaderPrefixFacts(slicePrefix));
    }
    const admitted = admitUniversalMachoImage(fat, tableBytes, sliceHeadersByOffset);
    if (!admitted.ok)
        return admitted;
    const header = admitted.value;
    return ok(header === null
        ? null
        : { header, tableBytes: tableBytes.subarray(0, header.tableEnd) });
};
export const validateUniversalMachoSliceFromReader = async (source, header, slice) => {
    const prefix = await readByteSourceSlice(source, slice.offset, Math.min(16, slice.size));
    const failure = sliceFailure(slice, source.size, header.tableEnd, readMachoHeaderPrefixFacts(prefix));
    return failure === null ? ok(undefined) : err(failure);
};
