import { NativeExportsService } from "../../application/binaryDiagnostics/NativeExportsService.js";
import { NativeExportsProvider } from "../../native/exports/NativeExportsProvider.js";
export const createNativeExportsService = () => new NativeExportsService(new NativeExportsProvider());
