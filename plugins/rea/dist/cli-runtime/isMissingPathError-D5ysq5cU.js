import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";

// dist/filesystem/isMissingPathError.js
var isMissingPathError;
function init_isMissingPathError() {
	return (init_isMissingPathError = __esmMin((() => {
		isMissingPathError = (cause) => cause instanceof Error && "code" in cause && (cause.code === "ENOENT" || cause.code === "ENOTDIR");
	})))();
}

export { init_isMissingPathError, isMissingPathError };