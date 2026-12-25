import { t as __esmMin } from "./rolldown-runtime-2uK-DVrA.js";

// dist/kernel/reportedSystemCode.js
var readStringCode, reportedSystemCode, systemCodeFromError;
function init_reportedSystemCode() {
	return (init_reportedSystemCode = __esmMin((() => {
		readStringCode = (value) => {
			if (!("code" in value)) return undefined;
			const code = value.code;
			return typeof code === "string" ? code : undefined;
		};
		reportedSystemCode = (cause) => typeof cause === "object" && cause !== null ? readStringCode(cause) : undefined;
		systemCodeFromError = (cause) => cause instanceof Error ? readStringCode(cause) : undefined;
	})))();
}

export { reportedSystemCode as n, systemCodeFromError as r, init_reportedSystemCode as t };