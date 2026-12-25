/**
 * Bytes in `[start, end)` that no extent covers. Extents may overlap, so their
 * union is measured. Gaps before, between and after extents are all
 * unaccounted; empty extents cover nothing.
 */
export const unaccountedBytes = (start, end, extents) => {
    const ordered = extents
        .filter((extent) => extent.size > 0)
        .map((extent) => [extent.offset, extent.offset + extent.size])
        .sort((left, right) => left[0] - right[0]);
    let reach = start;
    let bytes = 0;
    let ranges = 0;
    let firstOffset = null;
    const gapUntil = (limit) => {
        if (limit <= reach)
            return;
        bytes += limit - reach;
        ranges += 1;
        firstOffset ??= reach;
    };
    for (const [offset, extentEnd] of ordered) {
        gapUntil(offset);
        reach = Math.max(reach, extentEnd);
    }
    gapUntil(end);
    return { bytes, ranges, firstOffset };
};
