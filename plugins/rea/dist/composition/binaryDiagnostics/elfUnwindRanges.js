import { ElfUnwindRangesService } from "../../application/binaryDiagnostics/ElfUnwindRangesService.js";
import { ElfUnwindRangesProvider } from "../../native/elf/ElfUnwindRangesProvider.js";
export const createElfUnwindRangesService = () => new ElfUnwindRangesService(new ElfUnwindRangesProvider());
