import { WebRuntimeService } from "../application/WebRuntimeService.js";
import { CdpWebRuntimeProvider } from "../browser/execution/CdpWebRuntimeProvider.js";
export const createWebRuntimeService = () => new WebRuntimeService(new CdpWebRuntimeProvider());
