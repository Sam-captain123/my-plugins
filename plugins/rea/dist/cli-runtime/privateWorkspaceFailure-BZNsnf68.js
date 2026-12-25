import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { AnalysisResourceConstraintError, ProviderAdapterError, errorMessage, init_analysisErrorCore, init_errorMessage, init_providerAdapterError } from "./cliOutput-BEhRRYpR.js";
import { init_reportedSystemCode, systemCodeFromError } from "./peSectionHeader-DEa34S86.js";
import { hostDescriptorPressure, init_hostDescriptorPressure } from "./hostDescriptorPressure-CU4QEUZ6.js";

// dist/process/privateWorkspaceFailure.js
var STORAGE_EXHAUSTION_CODES, systemPath, privateWorkspaceFailure;
function init_privateWorkspaceFailure() {
	return (init_privateWorkspaceFailure = __esmMin((() => {
		init_reportedSystemCode();
		init_analysisErrorCore();
		init_providerAdapterError();
		init_errorMessage();
		init_hostDescriptorPressure();
		STORAGE_EXHAUSTION_CODES = new Set(["ENOSPC", "EDQUOT"]);
		systemPath = (cause) => cause instanceof Error && "path" in cause && typeof cause.path === "string" ? cause.path : null;
		privateWorkspaceFailure = (providerId, operation, cause, workspacePath) => {
			const code = systemCodeFromError(cause) ?? null;
			const path = systemPath(cause) ?? workspacePath;
			const pressure = hostDescriptorPressure(operation, cause, {
				workspace_path: workspacePath,
				path
			});
			if (pressure !== undefined) return pressure;
			const reason = errorMessage(cause);
			if (code !== null && (STORAGE_EXHAUSTION_CODES.has(code) || code === "EFBIG")) return new AnalysisResourceConstraintError(operation, "file-size", `Private analysis workspace failed (${code}): ${reason}`, {
				workspace_path: workspacePath,
				path,
				system_code: code
			}, {
				cause,
				...STORAGE_EXHAUSTION_CODES.has(code) ? { remediationAction: "Free disk space or quota on the filesystem holding details.reported_limits.path (the host temporary directory, TMPDIR), then retry." } : {}
			});
			return new ProviderAdapterError(providerId, operation, {
				cause,
				userMessage: `Cannot prepare the private analysis workspace${code === null ? "" : ` (${code})`}: ${reason}`,
				remediationAction: "Review details.diagnostics.system_code and details.diagnostics.path. Make the host temporary directory (TMPDIR) an existing directory this user can create files in on a writable filesystem, then retry.",
				diagnostics: {
					stage: "workspace",
					workspace_path: workspacePath,
					path,
					system_code: code,
					reason
				}
			});
		};
	})))();
}

export { init_privateWorkspaceFailure, privateWorkspaceFailure };