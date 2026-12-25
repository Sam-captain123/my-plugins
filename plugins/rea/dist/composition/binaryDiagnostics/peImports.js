import { PeImportsService } from "../../application/binaryDiagnostics/PeImportsService.js";
import { PeImportsProvider } from "../../native/pe/PeImportsProvider.js";
export const createPeImportsService = () => new PeImportsService(new PeImportsProvider());
