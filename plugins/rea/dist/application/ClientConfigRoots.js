import { join, posix, resolve, win32 } from "node:path";
import { err, ok } from "../domain/result.js";
import { isQualifiedCallerPath } from "../filesystem/callerPath.js";
import { HOST_PLATFORM } from "../platform/HostPlatform.js";
import { windowsAppDataRoots } from "./MsixPackageStorage.js";
export const xdgConfigHomeOrDefault = ({ home, env, platform = "linux", }) => {
    return env.XDG_CONFIG_HOME || joinClientPath(home, platform, ".config");
};
export const absoluteXdgConfigHome = ({ home, env, }) => {
    const value = env.XDG_CONFIG_HOME;
    return value !== undefined && posix.isAbsolute(value)
        ? value
        : posix.join(home, ".config");
};
export const mcporterExpandHome = (value, home, platform = HOST_PLATFORM.platform) => {
    const pathApi = platform === "win32" ? win32 : posix;
    return value === "~"
        ? home
        : value.startsWith("~/") || value.startsWith("~\\")
            ? pathApi.join(home, value.slice(2))
            : value;
};
export const mcporterXdgConfigHome = ({ home, platform, env, }) => {
    const value = mcporterExpandHome(env.XDG_CONFIG_HOME?.trim() ?? "", home, platform);
    return (platform === "win32" ? win32 : posix).isAbsolute(value)
        ? value
        : undefined;
};
export const vscodeUserDirectory = ({ home, platform, env }, dataFolder = "Code") => {
    const pathApi = platform === "win32" ? win32 : posix;
    const joinDataPath = (root, ...parts) => env.VSCODE_CWD &&
        isQualifiedCallerPath(env.VSCODE_CWD, platform) &&
        !pathApi.isAbsolute(root)
        ? pathApi.join(root, ...parts)
        : joinClientPath(root, platform, ...parts);
    const userData = env.VSCODE_PORTABLE && dataFolder === "Code"
        ? joinDataPath(env.VSCODE_PORTABLE, "user-data")
        : env.VSCODE_APPDATA
            ? joinDataPath(env.VSCODE_APPDATA, dataFolder)
            : platform === "win32"
                ? joinDataPath(windowsAppDataRoots(home, env).roaming, dataFolder)
                : platform === "darwin"
                    ? joinDataPath(home, "Library", "Application Support", dataFolder)
                    : joinDataPath(xdgConfigHomeOrDefault({ home, env }), dataFolder);
    let absoluteUserData;
    if (isQualifiedCallerPath(userData, platform)) {
        absoluteUserData = pathApi.resolve(userData);
    }
    else {
        const cwd = env.VSCODE_CWD || process.cwd();
        absoluteUserData = isQualifiedCallerPath(cwd, platform)
            ? pathApi.resolve(cwd, userData)
            : resolve(cwd, userData);
    }
    return joinClientPath(absoluteUserData, platform, "User");
};
export const joinClientPath = (base, platform, ...segments) => isQualifiedCallerPath(base, platform)
    ? (platform === "win32" ? win32 : posix).join(base, ...segments)
    : join(base, ...segments);
export const clientPathDependence = (path, platform) => {
    if (isQualifiedCallerPath(path, platform))
        return undefined;
    return platform === "win32" && win32.isAbsolute(path)
        ? "driveless"
        : "relative";
};
export const absoluteClientRoot = (path, variable, client, platform) => {
    const dependence = clientPathDependence(path, platform);
    return dependence === undefined
        ? ok(path)
        : err({
            path,
            message: dependence === "relative"
                ? `${variable} is relative, so the location ${client} reads depends on its working directory. Set an absolute ${variable} before configuring ${client}.`
                : `${variable} has no drive, so the location ${client} reads depends on its current drive. Set ${variable} to a path with a drive letter or a UNC path before configuring ${client}.`,
        });
};
