import { runtimeAsarHeaderAdmission } from "../config/runtimeAnalysisSettings.js";
import { ReleaseExposureReader } from "../artifacts/ReleaseExposureReader.js";
import { ReleaseExposureService } from "../application/releaseExposure/ReleaseExposureService.js";
import { createDesktopApplicationService } from "./desktop.js";
import { createElectronFuseService } from "./electronFuses.js";
import { createGoBinaryService } from "./go.js";
import { createRustBinaryService } from "./rust.js";
export const createReleaseExposureService = (environment = process.env, settings) => new ReleaseExposureService({
    reader: new ReleaseExposureReader(runtimeAsarHeaderAdmission(environment, settings)),
    electronFuses: createElectronFuseService(),
    desktop: createDesktopApplicationService(),
    goBinaries: createGoBinaryService(),
    rustBinaries: createRustBinaryService(),
});
