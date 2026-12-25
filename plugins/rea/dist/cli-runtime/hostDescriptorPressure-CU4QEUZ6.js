import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { errorMessage, init_analysisErrorCore, init_errorMessage, occupiedHostCapacityConstraint } from "./cliOutput-BEhRRYpR.js";
import { init_reportedSystemCode, systemCodeFromError } from "./peSectionHeader-DEa34S86.js";

// dist/process/hostDescriptorPressure.js
var DESCRIPTOR_EXHAUSTION_CODES, DESCRIPTOR_PRESSURE_REMEDIATION, hostDescriptorPressure;
function init_hostDescriptorPressure() {
	return (init_hostDescriptorPressure = __esmMin((() => {
		init_analysisErrorCore();
		init_errorMessage();
		init_reportedSystemCode();
		DESCRIPTOR_EXHAUSTION_CODES = new Set(["EMFILE", "ENFILE"]);
		DESCRIPTOR_PRESSURE_REMEDIATION = "Close unused files or raise the open-file limit of the REA process, then retry; the request does not need to change.";
		hostDescriptorPressure = (operation, cause, facts = {}) => {
			const code = systemCodeFromError(cause);
			if (code === undefined || !DESCRIPTOR_EXHAUSTION_CODES.has(code)) return undefined;
			return occupiedHostCapacityConstraint(operation, `The host ran out of file descriptors (${code}): ${errorMessage(cause)}`, {
				...facts,
				system_code: code
			}, {
				cause,
				remediationAction: DESCRIPTOR_PRESSURE_REMEDIATION
			});
		};
	})))();
}

export { hostDescriptorPressure, init_hostDescriptorPressure };