/** Record one attestation's checks, preserving compared values and source locations. */
export const createLoadImageChecks = () => {
    const checks = [];
    const check = (name, expected, observed, fileOffset = null, location = null) => {
        checks.push({
            name,
            matched: JSON.stringify(expected) === JSON.stringify(observed),
            expected,
            observed,
            file_offset: fileOffset,
            address: location,
        });
    };
    const checkSource = (sources, fileBytes, originalSha256, modifiedSha256 = originalSha256) => {
        check("source_file_count", 1, sources.length);
        const { size, original_sha256, modified_sha256 } = sources[0] ?? {};
        check("source_file_size", fileBytes, size ?? null);
        check("original_file_sha256", originalSha256, original_sha256 ?? null);
        check("modified_file_sha256", modifiedSha256, modified_sha256 ?? null);
    };
    return { checks, check, checkSource };
};
