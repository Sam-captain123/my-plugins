import { runDesktopSession, runningApplicationWindows, } from "./DesktopApplicationSession.js";
import { DesktopContentStore } from "./DesktopContentStore.js";
import { walkHomeState } from "./HomeStateWalker.js";
import { inspectLinuxApplication } from "./LinuxApplicationInventory.js";
import { resolveProgram } from "./ProgramLookup.js";
import { runReaderHere } from "./TaskReaderProcess.js";
import { X11WindowObserver } from "./X11WindowObserver.js";
export const runDesktopTaskReader = runReaderHere;
export const createDesktopCaptureProvider = () => ({
    resolveProgram,
    inspectApplication: (request, signal) => inspectLinuxApplication(request, signal),
    observeWindows: (xprop, environment) => new X11WindowObserver(xprop, environment),
    runningApplicationWindows,
    runSession: runDesktopSession,
    walkHome: walkHomeState,
    openContentStore: async (directory, maxFileBytes, maxContentBytes) => {
        const store = new DesktopContentStore(directory, maxFileBytes, maxContentBytes);
        await store.prepare();
        return store;
    },
});
