import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { win32 } from "node:path";
import { err, init_result, ok } from "./cliBuiltinArguments-0yBMiUKC.js";
import { init_executableSearch, windowsPathCandidates } from "./executableSearch-Bv95dwDS.js";
import { init_regularFileProbe, isRegularFileSync } from "./regularFileProbe-Dfse1dUY.js";

// dist/composition/resolveWindowsProviderExecutable.js
var resolveWindowsProviderExecutable;
function init_resolveWindowsProviderExecutable() {
	return (init_resolveWindowsProviderExecutable = __esmMin((() => {
		init_regularFileProbe();
		init_result();
		init_executableSearch();
		resolveWindowsProviderExecutable = (executable, environment, lookup = {}) => {
			const cwd = lookup.cwd ?? process.cwd();
			if (win32.isAbsolute(executable) || executable.includes("/") || executable.includes("\\") || win32.parse(executable).root !== "") return ok(win32.resolve(cwd, executable));
			const candidates = windowsPathCandidates(executable, environment, { cwd });
			if (!candidates.ok) return candidates;
			for (const { path } of candidates.value) if ((lookup.isFile ?? isRegularFileSync)(path)) return ok(path);
			return err({ kind: "not_found" });
		};
	})))();
}

export { init_resolveWindowsProviderExecutable, resolveWindowsProviderExecutable };