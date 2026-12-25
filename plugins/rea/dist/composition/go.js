import { GoBinaryService } from "../application/go/GoBinaryService.js";
import { GoBinaryProvider } from "../go/GoBinaryProvider.js";
export const createGoBinaryService = () => new GoBinaryService(new GoBinaryProvider());
