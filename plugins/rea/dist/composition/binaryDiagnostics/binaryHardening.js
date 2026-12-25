import { BinaryHardeningService } from "../../application/binaryDiagnostics/BinaryHardeningService.js";
import { BinaryHardeningProvider } from "../../native/hardening/BinaryHardeningProvider.js";
export const createBinaryHardeningService = () => new BinaryHardeningService(new BinaryHardeningProvider());
