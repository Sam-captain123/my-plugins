import { FileStringsService } from "../../application/binaryDiagnostics/FileStringsService.js";
export const createFileStringsService = (resources) => new FileStringsService(undefined, resources);
