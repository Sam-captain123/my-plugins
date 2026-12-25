import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { realpathSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { init_runtimeVersion, javaScriptRuntime } from "./cliOutput-BEhRRYpR.js";
import { absoluteCallerPath, init_callerPath } from "./peSectionHeader-DEa34S86.js";

// dist/process/CurrentEntrypointPath.js
var normalizeEntrypointPath, CURRENT_ENTRYPOINT_PATH, isDirectEntrypoint;
function init_CurrentEntrypointPath() {
	return (init_CurrentEntrypointPath = __esmMin((() => {
		init_runtimeVersion();
		init_callerPath();
		normalizeEntrypointPath = (entrypoint, runtime = javaScriptRuntime(process.versions).id) => entrypoint === undefined || entrypoint.length === 0 ? undefined : runtime === "bun" ? absoluteCallerPath(entrypoint) : resolve(entrypoint);
		CURRENT_ENTRYPOINT_PATH = normalizeEntrypointPath(process.argv[1]);
		isDirectEntrypoint = (entryPath, moduleUrl) => {
			if (entryPath === undefined) return false;
			try {
				return pathToFileURL(realpathSync(entryPath)).href === moduleUrl;
			} catch {
				return false;
			}
		};
	})))();
}

export { CURRENT_ENTRYPOINT_PATH, init_CurrentEntrypointPath, isDirectEntrypoint, normalizeEntrypointPath };