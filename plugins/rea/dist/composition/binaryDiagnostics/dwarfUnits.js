import { DwarfUnitsService } from "../../application/binaryDiagnostics/DwarfUnitsService.js";
import { DwarfUnitsProvider } from "../../native/dwarf/DwarfUnitsProvider.js";
export const createDwarfUnitsService = () => new DwarfUnitsService(new DwarfUnitsProvider());
