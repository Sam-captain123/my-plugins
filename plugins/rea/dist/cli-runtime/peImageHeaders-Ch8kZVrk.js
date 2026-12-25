import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { init_parseFailure, malformedInput } from "./cliOutput-BEhRRYpR.js";
import { init_isSafeByteRange, isSafeByteRange } from "./peSectionHeader-DEa34S86.js";

// dist/domain/pe/peImageHeaders.js
var peFailure, requirePeExtent;
function init_peImageHeaders() {
	return (init_peImageHeaders = __esmMin((() => {
		init_parseFailure();
		init_isSafeByteRange();
		peFailure = (message) => {
			throw malformedInput("pe", message);
		};
		requirePeExtent = (fileSize, offset, length) => {
			if (!isSafeByteRange(offset, length) || offset > fileSize - length) peFailure(`PE range ${String(offset)} + ${String(length)} leaves the artifact.`);
		};
	})))();
}

export { init_peImageHeaders, peFailure, requirePeExtent };