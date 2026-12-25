import { KernelModuleService } from "../../application/binaryDiagnostics/KernelModuleService.js";
import { KernelModuleProvider } from "../../native/elf/KernelModuleProvider.js";
export const createKernelModuleService = () => new KernelModuleService(new KernelModuleProvider());
