import { ArtifactReaderFailure, malformedArtifact, truncatedArtifact, } from "../../resources/index.js";
const FORMAT = "pyinstaller";
export const pyInstallerReaderFailure = (error) => {
    switch (error.reason) {
        case "integrity":
            return new ArtifactReaderFailure(error.reason, error.message, {
                integrityCheck: error.integrityCheck,
            });
        case "malformed":
            return malformedArtifact(FORMAT, error.message);
        case "truncated":
            return truncatedArtifact(FORMAT, error.message);
        case "limit":
            return new ArtifactReaderFailure(error.reason, error.message);
    }
};
export const pyInstallerFailure = (reason, message) => ({ reason, message });
export const pyInstallerLayoutFailure = (message) => ({
    reason: "integrity",
    message,
    integrityCheck: "layout-consistency",
});
