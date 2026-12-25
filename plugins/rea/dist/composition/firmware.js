import { FirmwareProvider } from "../firmware/FirmwareProvider.js";
import { HOST_PLATFORM } from "../platform/HostPlatform.js";
export const createFirmwareAnalysisProvider = (environment = process.env, launcher, host = HOST_PLATFORM) => new FirmwareProvider(environment, launcher, host);
