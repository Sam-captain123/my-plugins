import { addElectronIpcBoundaries } from "./ElectronBoundaryGraphIpc.js";
import { addElectronNativeBoundaries } from "./ElectronBoundaryGraphNative.js";
import { addElectronProtocolBoundaries } from "./ElectronBoundaryGraphProtocols.js";
import { addElectronDynamicCodeBoundaries } from "./ElectronBoundaryGraphDynamicCode.js";
import { addElectronWindowBoundaries } from "./ElectronBoundaryGraphWindows.js";
import { addElectronCallPaths } from "./ElectronBoundaryGraphCallPaths.js";
export const addElectronBoundaries = (context, ipc) => {
    addElectronWindowBoundaries(context);
    addElectronIpcBoundaries(context, ipc);
    addElectronNativeBoundaries(context);
    addElectronProtocolBoundaries(context);
    addElectronDynamicCodeBoundaries(context);
    addElectronCallPaths(context, ipc);
};
