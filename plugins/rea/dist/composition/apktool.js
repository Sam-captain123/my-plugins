import { ApktoolProvider } from "../apktool/ApktoolProvider.js";
import { HOST_PLATFORM } from "../platform/HostPlatform.js";
export const createApktoolResourceAnalysisProvider = (environment = process.env, platform = HOST_PLATFORM.platform) => new ApktoolProvider({ environment, platform });
