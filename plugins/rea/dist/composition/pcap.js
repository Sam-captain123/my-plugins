import { PcapProvider } from "../pcap/PcapProvider.js";
import { HOST_PLATFORM } from "../platform/HostPlatform.js";
export const createPcapAnalysisProvider = (environment = process.env, platform = HOST_PLATFORM.platform) => new PcapProvider({ environment, platform });
