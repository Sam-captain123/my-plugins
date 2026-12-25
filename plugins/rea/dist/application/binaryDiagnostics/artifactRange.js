export const fileOffsetRangeLocation = (start, end) => ({
    kind: "file-offset-range",
    start,
    end,
});
export const artifactRangeLocation = ({ offset, bytes }) => fileOffsetRangeLocation(offset, offset + bytes);
export const insideArtifact = (fileBytes) => ({ offset, bytes }) => offset <= fileBytes - bytes;
