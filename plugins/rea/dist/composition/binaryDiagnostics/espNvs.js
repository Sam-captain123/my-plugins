import { EspNvsService } from "../../application/binaryDiagnostics/EspNvsService.js";
import { EspNvsProvider } from "../../firmware/espNvs/EspNvsProvider.js";
export const createEspNvsService = () => new EspNvsService(new EspNvsProvider());
