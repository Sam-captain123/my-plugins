import { ElfDependenciesService } from "../../application/binaryDiagnostics/ElfDependenciesService.js";
import { ElfDependenciesProvider } from "../../native/elf/ElfDependenciesProvider.js";
export const createElfDependenciesService = () => new ElfDependenciesService(new ElfDependenciesProvider());
