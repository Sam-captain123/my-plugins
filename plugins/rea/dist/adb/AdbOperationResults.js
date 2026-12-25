import { createAnalysisExecution } from "../ports/AnalysisProvider.js";
export const clientIdentityResult = (selection, identity) => ({
    binary_path: selection.binary,
    path_source: selection.pathSource,
    version: identity.version,
    installed_path: identity.installedPath,
});
export const pageListingItems = (items, paging) => {
    const offset = paging.offset ?? 0;
    const sliced = items.slice(offset, paging.limit === undefined ? undefined : offset + paging.limit);
    const end = offset + sliced.length;
    return {
        items: sliced,
        page: {
            offset,
            limit: paging.limit ?? null,
            returned: sliced.length,
            total: items.length,
            next_offset: end < items.length ? end : null,
        },
    };
};
export const parsedListingExecution = (result, unparsed, provider, limitations = []) => createAnalysisExecution({
    ...result,
    unparsed_lines: unparsed.sample,
    coverage: unparsed.total > 0 ? "partial" : "complete",
}, provider, {
    limitations: [
        ...limitations,
        ...(unparsed.total > unparsed.sample.length
            ? [
                `unparsed_lines reports the first ${String(unparsed.sample.length)} of ${String(unparsed.total)} unrecognized lines`,
            ]
            : []),
    ],
});
