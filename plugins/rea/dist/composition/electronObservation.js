import { runtimeAsarHeaderAdmission } from "../config/runtimeAnalysisSettings.js";
import { CdpElectronProvider } from "../browser/CdpElectronProvider.js";
export const createElectronObservationProvider = (environment, settings) => new CdpElectronProvider(runtimeAsarHeaderAdmission(environment, settings));
