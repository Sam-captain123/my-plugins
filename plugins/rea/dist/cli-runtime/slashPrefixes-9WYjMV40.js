import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";

// dist/kernel/slashPrefixes.js
var slashPrefixes;
function init_slashPrefixes() {
	return (init_slashPrefixes = __esmMin((() => {
		slashPrefixes = (text) => {
			const prefixes = [];
			for (let at = text.indexOf("/"); at >= 0; at = text.indexOf("/", at + 1)) prefixes.push(text.slice(0, at));
			return prefixes;
		};
	})))();
}

export { init_slashPrefixes, slashPrefixes };