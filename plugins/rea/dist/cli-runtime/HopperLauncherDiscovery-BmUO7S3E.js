import { __esmMin, __exportAll } from "./rolldown-runtime-CMYIdR5l.js";
import { appendCallerPath, init_callerPath } from "./peSectionHeader-DEa34S86.js";
import { homeDirectoryFromEnvironment, init_homeDirectory } from "./homeDirectory-BFgwZQCn.js";
import { init_windowsNativeArtifactHost, windowsNativeHostSupported } from "./WindowsNativeLoader-CycqjUDZ.js";
import { init_regularFileProbe, isExecutableFileSync } from "./regularFileProbe-Dfse1dUY.js";
import { readdirSync } from "node:fs";
import { readdir } from "node:fs/promises";
import { posix } from "node:path";

// dist/hopperPaths/MacHopperPaths.js
/** Yield renamed bundles from the local filesystem, reading each root only if needed. */
function* localMacHopperRenamedLauncherCandidates(homeDirectory) {
	for (const root of macHopperApplicationRoots(homeDirectory)) yield* macHopperRenamedLauncherCandidates(homeDirectory, new Map([[root, localBundleNames(root)]]));
}
var MAC_HOPPER_APPLICATION_DIRECTORY, MAC_HOPPER_APPLICATION_NAME, MAC_HOPPER_USER_APPLICATIONS_DIRECTORY, MAC_HOPPER_SYSTEM_LAUNCHER, macHopperUserApplicationPath, macHopperApplicationRoots, macHopperCanonicalLauncherCandidates, macHopperRenamedLauncherCandidates, possibleBundleNames, localBundleNames, readMacHopperRenamedLauncherCandidates;
function init_MacHopperPaths() {
	return (init_MacHopperPaths = __esmMin((() => {
		init_callerPath();
		MAC_HOPPER_APPLICATION_DIRECTORY = "/Applications";
		MAC_HOPPER_APPLICATION_NAME = "Hopper Disassembler.app";
		MAC_HOPPER_USER_APPLICATIONS_DIRECTORY = "Applications";
		MAC_HOPPER_SYSTEM_LAUNCHER = posix.join(MAC_HOPPER_APPLICATION_DIRECTORY, MAC_HOPPER_APPLICATION_NAME, "Contents/MacOS/hopper");
		macHopperUserApplicationPath = (homeDirectory) => appendCallerPath(homeDirectory, `${MAC_HOPPER_USER_APPLICATIONS_DIRECTORY}/${MAC_HOPPER_APPLICATION_NAME}`, "darwin");
		macHopperApplicationRoots = (homeDirectory) => [MAC_HOPPER_APPLICATION_DIRECTORY, appendCallerPath(homeDirectory, MAC_HOPPER_USER_APPLICATIONS_DIRECTORY, "darwin")];
		macHopperCanonicalLauncherCandidates = (homeDirectory) => [MAC_HOPPER_SYSTEM_LAUNCHER, ...homeDirectory === undefined ? [] : [appendCallerPath(macHopperUserApplicationPath(homeDirectory), "Contents/MacOS/hopper", "darwin")]];
		macHopperRenamedLauncherCandidates = (homeDirectory, bundleNamesByRoot) => macHopperApplicationRoots(homeDirectory).flatMap((root) => [...new Set(bundleNamesByRoot.get(root) ?? [])].filter((name) => /^Hopper.*\.app$/iu.test(name) && name.toLocaleLowerCase("en-US") !== "Hopper Disassembler.app".toLocaleLowerCase("en-US")).sort().map((name) => appendCallerPath(root, `${name}/Contents/MacOS/hopper`, "darwin")));
		possibleBundleNames = (entries) => entries.filter((entry) => entry.isDirectory() || entry.isSymbolicLink()).map(({ name }) => name);
		localBundleNames = (root) => {
			try {
				return possibleBundleNames(readdirSync(root, { withFileTypes: true }));
			} catch (cause) {
				void cause;
				return [];
			}
		};
		readMacHopperRenamedLauncherCandidates = async (homeDirectory) => {
			const bundleNamesByRoot = new Map();
			for (const root of macHopperApplicationRoots(homeDirectory)) {
				try {
					bundleNamesByRoot.set(root, possibleBundleNames(await readdir(root, { withFileTypes: true })));
				} catch (cause) {
					void cause;
				}
			}
			return macHopperRenamedLauncherCandidates(homeDirectory, bundleNamesByRoot);
		};
	})))();
}

// dist/hopperPaths/LinuxHopperPaths.js
var linuxHopperLauncherPath, REA_MANAGED_LINUX_HOPPER_LAUNCHER, systemLinuxHopperLauncherCandidates, linuxHopperLauncherCandidates;
function init_LinuxHopperPaths() {
	return (init_LinuxHopperPaths = __esmMin((() => {
		init_callerPath();
		linuxHopperLauncherPath = (home) => appendCallerPath(home, ".local/share/rea/hopper/bin/Hopper", "linux");
		REA_MANAGED_LINUX_HOPPER_LAUNCHER = "/opt/hopper/bin/Hopper";
		systemLinuxHopperLauncherCandidates = ["/opt/hopper-v4/bin/hopper", "/usr/bin/hopper"];
		linuxHopperLauncherCandidates = (home) => [REA_MANAGED_LINUX_HOPPER_LAUNCHER, ...home === undefined ? [] : [linuxHopperLauncherPath(home), ...systemLinuxHopperLauncherCandidates]];
	})))();
}

// dist/hopperPaths/HopperLauncherDiscovery.js
var HopperLauncherDiscovery_exports = /* @__PURE__ */ __exportAll({ selectedHopperLauncherPath: () => selectedHopperLauncherPath });
var hopperHostSupported, unsupportedHopperHostAdvice, hopperLauncherDiscovery, defaultHopperLauncherPath, selectedHopperLauncherPath;
function init_HopperLauncherDiscovery() {
	return (init_HopperLauncherDiscovery = __esmMin((() => {
		init_windowsNativeArtifactHost();
		init_regularFileProbe();
		init_homeDirectory();
		init_LinuxHopperPaths();
		init_MacHopperPaths();
		hopperHostSupported = (platform) => platform === "darwin" || platform === "linux";
		unsupportedHopperHostAdvice = (host) => ({
			reason: `Hopper does not run on ${host.platform === "win32" ? "Windows" : host.platform}, so setup cannot install it.`,
			alternative: windowsNativeHostSupported(host) ? "For native analysis, set GHIDRA_INSTALL_DIR to your Ghidra folder or set up IDA" : "For native analysis, use REA on a supported Linux, macOS, or Windows x64 computer"
		});
		hopperLauncherDiscovery = (platform, homeDirectory) => {
			const completeness = homeDirectory === undefined ? { stopsAtUnresolvedHome: true } : {};
			if (platform === "darwin") return {
				candidates: macHopperCanonicalLauncherCandidates(homeDirectory),
				...completeness,
				probesMacApplicationBundles: true,
				fallback: MAC_HOPPER_SYSTEM_LAUNCHER
			};
			if (platform === "linux") return {
				candidates: linuxHopperLauncherCandidates(homeDirectory),
				...completeness,
				probesMacApplicationBundles: false,
				fallback: REA_MANAGED_LINUX_HOPPER_LAUNCHER
			};
			return {
				candidates: [],
				probesMacApplicationBundles: false,
				fallback: MAC_HOPPER_SYSTEM_LAUNCHER
			};
		};
		defaultHopperLauncherPath = (platform, homeDirectory, executable = isExecutableFileSync) => {
			const discovery = hopperLauncherDiscovery(platform, homeDirectory);
			for (const candidate of discovery.candidates) if (executable(candidate)) return candidate;
			if (discovery.probesMacApplicationBundles) {
				for (const candidate of localMacHopperRenamedLauncherCandidates(homeDirectory)) if (executable(candidate)) return candidate;
			}
			return discovery.fallback;
		};
		selectedHopperLauncherPath = (configured, platform, environment) => configured ?? defaultHopperLauncherPath(platform, homeDirectoryFromEnvironment(environment, platform));
	})))();
}

export { HopperLauncherDiscovery_exports, hopperHostSupported, hopperLauncherDiscovery, init_HopperLauncherDiscovery, init_MacHopperPaths, macHopperUserApplicationPath, readMacHopperRenamedLauncherCandidates, selectedHopperLauncherPath, unsupportedHopperHostAdvice };