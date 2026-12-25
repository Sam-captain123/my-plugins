import { AsarArtifactReader } from "../AsarArtifactReader.js";
import { DirectoryArtifactReader } from "../../resources/index.js";
export const createJavaScriptArtifactReader = (path, format, asarHeaderAdmission, selectedPath) => format === "asar"
    ? new AsarArtifactReader(path, {
        ...(asarHeaderAdmission === undefined
            ? {}
            : { headerAdmission: asarHeaderAdmission }),
        ...(selectedPath === undefined ? {} : { selectedPath }),
    })
    : new DirectoryArtifactReader(path, "omit");
