import { ByteEntropyService } from "../../application/binaryDiagnostics/ByteEntropyService.js";
export const createByteEntropyService = (resources) => new ByteEntropyService(undefined, resources);
