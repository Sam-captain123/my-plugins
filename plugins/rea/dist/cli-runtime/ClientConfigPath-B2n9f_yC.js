import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { HOST_PLATFORM, init_HostPlatform } from "./cliOutput-BEhRRYpR.js";
import { lstat, realpath } from "node:fs/promises";
import { basename, dirname, join } from "node:path";
import { absoluteCallerPath, init_callerPath, init_reportedSystemCode, systemCodeFromError } from "./peSectionHeader-DEa34S86.js";
import { init_WindowsNativeLoader, systemWindowsNativeAuthority } from "./WindowsNativeLoader-CycqjUDZ.js";
import { init_isMissingPathError, isMissingPathError } from "./isMissingPathError-D5ysq5cU.js";

// dist/application/ClientConfigPath.js
var systemFileSystem, systemWindowsOwnerChecker, resolveClientConfigTransactionPath, resolveOwnedConfigSymlink, canonicalRegularConfigPath, isEnoentError;
function init_ClientConfigPath() {
	return (init_ClientConfigPath = __esmMin((() => {
		init_HostPlatform();
		init_WindowsNativeLoader();
		init_reportedSystemCode();
		init_callerPath();
		init_isMissingPathError();
		systemFileSystem = {
			lstat,
			realpath
		};
		systemWindowsOwnerChecker = (path) => {
			const loaded = systemWindowsNativeAuthority();
			if (!loaded.available) return undefined;
			try {
				const observed = loaded.authority.call("config_path_owner_is_current_user", [path]);
				return typeof observed === "object" && observed !== null && "owned" in observed && observed.owned === true;
			} catch {
				return undefined;
			}
		};
		resolveClientConfigTransactionPath = async (requestedPath, fileSystem = systemFileSystem, windowsOwnerChecker) => {
			const isOwnedByCurrentUser = windowsOwnerChecker ?? systemWindowsOwnerChecker;
			let requestedStats;
			try {
				requestedStats = await fileSystem.lstat(requestedPath);
			} catch (cause) {
				if (!isEnoentError(cause)) return undefined;
			}
			if (requestedStats?.isSymbolicLink() === true) return resolveOwnedConfigSymlink(requestedPath, requestedStats, fileSystem, isOwnedByCurrentUser);
			return canonicalRegularConfigPath(requestedPath, fileSystem);
		};
		resolveOwnedConfigSymlink = async (requestedPath, requestedStats, fileSystem, isOwnedByCurrentUser) => {
			if (fileSystem.realpath === undefined) return undefined;
			const currentUid = typeof process.getuid === "function" ? process.getuid() : undefined;
			const ownedByCurrentUser = (path, uid) => currentUid === undefined ? isOwnedByCurrentUser(path) === true : uid === currentUid;
			if (!ownedByCurrentUser(requestedPath, requestedStats.uid) || fileSystem.realpath === undefined) return undefined;
			try {
				const canonicalPath = await fileSystem.realpath(requestedPath);
				const targetStats = await fileSystem.lstat(canonicalPath);
				return targetStats.isFile?.() === true && ownedByCurrentUser(canonicalPath, targetStats.uid) ? canonicalPath : undefined;
			} catch (cause) {
				void cause;
				return undefined;
			}
		};
		canonicalRegularConfigPath = async (requestedPath, fileSystem) => {
			if (fileSystem.realpath === undefined) return requestedPath;
			let ancestor = absoluteCallerPath(requestedPath);
			const directoryRequired = HOST_PLATFORM.platform !== "win32" && ancestor.endsWith("/");
			const missing = [];
			while (true) {
				try {
					const canonical = join(await fileSystem.realpath(ancestor), ...missing);
					return directoryRequired && !canonical.endsWith("/") ? `${canonical}/` : canonical;
				} catch (cause) {
					if (!isMissingPathError(cause) || dirname(ancestor) === ancestor) return requestedPath;
					if (basename(ancestor) === "..") return undefined;
					missing.unshift(basename(ancestor));
					ancestor = dirname(ancestor);
				}
			}
		};
		isEnoentError = (cause) => systemCodeFromError(cause) === "ENOENT";
	})))();
}

export { init_ClientConfigPath, isEnoentError, resolveClientConfigTransactionPath };