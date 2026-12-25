import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";

// dist/domain/nonBlankString.js
var nonBlankString;
function init_nonBlankString() {
	return (init_nonBlankString = __esmMin((() => {
		nonBlankString = (value) => typeof value === "string" && value.trim() !== "" ? value : null;
	})))();
}

export { init_nonBlankString, nonBlankString };