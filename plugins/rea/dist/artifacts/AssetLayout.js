import { malformedInput, } from "../domain/parseFailure.js";
export const assetLayoutEntries = (layout, entryFor) => ({
    entries: layout.regions.map(entryFor),
    coverage: {
        status: layout.metadata.extent_check === "consistent" &&
            layout.regionsExamined === "complete"
            ? "complete"
            : "unknown",
        limitations: [...layout.limitations],
    },
    formatMetadata: layout.metadata,
});
export const fitRegions = (format, regions, fileSize, declaredEnd) => {
    const kept = [];
    const limitations = [];
    for (const region of regions)
        if (region.offset + region.length <= fileSize)
            kept.push(region);
        else
            limitations.push(`${format} ${region.role} ${String(region.index)} declares bytes ${String(region.offset)}..${String(region.offset + region.length)} but the file ends at ${String(fileSize)}; the file is truncated and the region was not listed.`);
    if (limitations.length === 0 && declaredEnd > fileSize)
        limitations.push(`${format} declares ${String(declaredEnd)} bytes but the file holds ${String(fileSize)}; the file is truncated.`);
    const extent = limitations.length > 0
        ? "truncated"
        : declaredEnd < fileSize
            ? "trailing-bytes"
            : "consistent";
    if (extent === "trailing-bytes")
        limitations.push(`${String(fileSize - declaredEnd)} byte(s) follow the last declared ${format} region at offset ${String(declaredEnd)}; they were not interpreted.`);
    return { regions: kept, limitations, extent };
};
export const malformed = (format, detail, offset) => malformedInput(format, detail, { offset });
