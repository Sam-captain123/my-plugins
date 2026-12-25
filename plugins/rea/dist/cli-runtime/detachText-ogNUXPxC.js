import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";

// dist/kernel/detachText.js
var detachText;
function init_detachText() {
	return (init_detachText = __esmMin((() => {
		detachText = (value) => Buffer.from(value, "utf16le").toString("utf16le");
	})))();
}

export { detachText, init_detachText };