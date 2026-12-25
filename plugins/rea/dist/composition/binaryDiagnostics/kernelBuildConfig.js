import { KernelBuildConfigService } from "../../application/binaryDiagnostics/KernelBuildConfigService.js";
import { KernelBuildConfigProvider } from "../../native/elf/KernelBuildConfigProvider.js";
export const createKernelBuildConfigService = () => new KernelBuildConfigService(new KernelBuildConfigProvider());
