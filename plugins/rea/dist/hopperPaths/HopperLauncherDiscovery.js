import { windowsNativeHostSupported } from "../domain/windowsNativeArtifactHost.js";
import { isExecutableFileSync } from "../filesystem/regularFileProbe.js";
import { homeDirectoryFromEnvironment } from "../config/homeDirectory.js";
import { linuxHopperLauncherCandidates, REA_MANAGED_LINUX_HOPPER_LAUNCHER, } from "./LinuxHopperPaths.js";
import { localMacHopperRenamedLauncherCandidates, MAC_HOPPER_SYSTEM_LAUNCHER, macHopperCanonicalLauncherCandidates, } from "./MacHopperPaths.js";
/** Hopper runs only on macOS and Linux; every other host has no Hopper provider. */
export const hopperHostSupported = (platform) => platform === "darwin" || platform === "linux";
/**
 * Plain-language advice for a host `hopperHostSupported` rejects: why Hopper
 * is unavailable, and the native providers people can set up instead.
 */
export const unsupportedHopperHostAdvice = (host) => ({
    reason: `Hopper does not run on ${host.platform === "win32" ? "Windows" : host.platform}, so setup cannot install it.`,
    alternative: windowsNativeHostSupported(host)
        ? "For native analysis, set GHIDRA_INSTALL_DIR to your Ghidra folder or set up IDA"
        : "For native analysis, use REA on a supported Linux, macOS, or Windows x64 computer",
});
/** Select the automatic Hopper launcher candidates for one platform. */
export const hopperLauncherDiscovery = (platform, homeDirectory) => {
    const completeness = homeDirectory === undefined
        ? { stopsAtUnresolvedHome: true }
        : {};
    if (platform === "darwin")
        return {
            candidates: macHopperCanonicalLauncherCandidates(homeDirectory),
            ...completeness,
            probesMacApplicationBundles: true,
            fallback: MAC_HOPPER_SYSTEM_LAUNCHER,
        };
    if (platform === "linux")
        return {
            candidates: linuxHopperLauncherCandidates(homeDirectory),
            ...completeness,
            probesMacApplicationBundles: false,
            fallback: REA_MANAGED_LINUX_HOPPER_LAUNCHER,
        };
    return {
        candidates: [],
        probesMacApplicationBundles: false,
        fallback: MAC_HOPPER_SYSTEM_LAUNCHER,
    };
};
/**
 * The launcher automatic discovery selects: the first executable candidate,
 * then renamed macOS application bundles, else the platform's fallback.
 */
export const defaultHopperLauncherPath = (platform, homeDirectory, executable = isExecutableFileSync) => {
    const discovery = hopperLauncherDiscovery(platform, homeDirectory);
    for (const candidate of discovery.candidates)
        if (executable(candidate))
            return candidate;
    if (discovery.probesMacApplicationBundles)
        for (const candidate of localMacHopperRenamedLauncherCandidates(homeDirectory))
            if (executable(candidate))
                return candidate;
    return discovery.fallback;
};
/**
 * The launcher the Hopper provider uses: the caller's `HOPPER_LAUNCHER_PATH`
 * spelling unchanged, else the one automatic discovery selects from the
 * caller environment's home.
 */
export const selectedHopperLauncherPath = (configured, platform, environment) => configured ??
    defaultHopperLauncherPath(platform, homeDirectoryFromEnvironment(environment, platform));
