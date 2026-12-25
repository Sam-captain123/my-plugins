import { ARTIFACT_FORMATS, } from "./artifactFormats.js";
export function createArtifactReader(path, format, options) {
    const descriptor = ARTIFACT_FORMATS[format];
    return "createReader" in descriptor
        ? descriptor.createReader(path, options)
        : undefined;
}
