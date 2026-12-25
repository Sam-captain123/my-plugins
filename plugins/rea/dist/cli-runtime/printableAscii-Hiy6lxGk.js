import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";

// dist/domain/printableAscii.js
var isPrintableAsciiByte, printableAscii, nulTerminatedPrintableAscii;
function init_printableAscii() {
	return (init_printableAscii = __esmMin((() => {
		isPrintableAsciiByte = (byte) => byte >= 32 && byte <= 126;
		printableAscii = (bytes, replacement = "?") => {
			let text = "";
			for (const byte of bytes) text += isPrintableAsciiByte(byte) ? String.fromCharCode(byte) : replacement;
			return text;
		};
		nulTerminatedPrintableAscii = (bytes) => {
			const end = bytes.indexOf(0);
			return printableAscii(end < 0 ? bytes : bytes.subarray(0, end));
		};
	})))();
}

export { init_printableAscii, isPrintableAsciiByte, nulTerminatedPrintableAscii, printableAscii };