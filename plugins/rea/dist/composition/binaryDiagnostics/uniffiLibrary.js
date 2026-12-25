import { UniffiLibraryService } from "../../application/binaryDiagnostics/UniffiLibraryService.js";
import { UniffiLibraryProvider } from "../../native/uniffi/UniffiLibraryProvider.js";
export const createUniffiLibraryService = () => new UniffiLibraryService(new UniffiLibraryProvider());
