import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";

// dist/kernel/hexDigitValue.js
var hexDigitValue;
function init_hexDigitValue() {
	return (init_hexDigitValue = __esmMin((() => {
		hexDigitValue = (code) => {
			if (code >= 48 && code <= 57) return code - 48;
			if (code >= 65 && code <= 70) return code - 55;
			if (code >= 97 && code <= 102) return code - 87;
			return -1;
		};
	})))();
}

export { hexDigitValue, init_hexDigitValue };