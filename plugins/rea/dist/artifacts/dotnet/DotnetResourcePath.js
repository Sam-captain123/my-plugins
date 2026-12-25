import { ArtifactReaderFailure, normalizeArtifactPath, } from "../../resources/index.js";
export const logicalResourcePath = (name) => {
    try {
        return normalizeArtifactPath(name);
    }
    catch (cause) {
        if (!(cause instanceof ArtifactReaderFailure) || cause.reason !== "path")
            throw cause;
        return null;
    }
};
