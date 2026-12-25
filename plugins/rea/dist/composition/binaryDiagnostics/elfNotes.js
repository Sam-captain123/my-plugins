import { ElfNotesService } from "../../application/binaryDiagnostics/ElfNotesService.js";
import { ElfNotesProvider } from "../../native/elf/ElfNotesProvider.js";
export const createElfNotesService = () => new ElfNotesService(new ElfNotesProvider());
