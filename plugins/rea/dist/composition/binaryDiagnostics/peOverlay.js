import { PeOverlayService } from "../../application/binaryDiagnostics/PeOverlayService.js";
import { PeOverlayProvider } from "../../native/pe/PeOverlayProvider.js";
export const createPeOverlayService = () => new PeOverlayService(new PeOverlayProvider());
