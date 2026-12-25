import { FirmwareMmioService } from "../../application/binaryDiagnostics/FirmwareMmioService.js";
import { FirmwareMmioProvider } from "../../firmware/mmio/FirmwareMmioProvider.js";
export const createFirmwareMmioService = () => new FirmwareMmioService(new FirmwareMmioProvider());
