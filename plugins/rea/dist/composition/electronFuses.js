import { ElectronFuseService } from "../application/electron/ElectronFuseService.js";
import { ElectronFuseProvider } from "../electron/ElectronFuseProvider.js";
export const createElectronFuseService = () => new ElectronFuseService(new ElectronFuseProvider());
