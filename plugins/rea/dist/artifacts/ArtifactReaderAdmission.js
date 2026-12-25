export const splitArtifactReaderAdmission = (admitted) => admitted !== undefined && "kind" in admitted
    ? { source: admitted.source, format: admitted }
    : { source: admitted, format: undefined };
