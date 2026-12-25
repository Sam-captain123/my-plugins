import { BinaryLayoutService } from "../../application/binaryDiagnostics/BinaryLayoutService.js";
import { PwntoolsLayoutProvider } from "../../native/pwntools/PwntoolsLayoutProvider.js";
import { HOST_PLATFORM, } from "../../platform/HostPlatform.js";
export const createBinaryLayoutService = (environment = process.env, host = HOST_PLATFORM) => new BinaryLayoutService(new PwntoolsLayoutProvider(environment, undefined, undefined, host));
