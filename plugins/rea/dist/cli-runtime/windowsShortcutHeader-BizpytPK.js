import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { BinaryReader, init_binaryContainer } from "./peSectionHeader-DEa34S86.js";
import { formatBinaryGuid, init_binaryGuid } from "./binaryGuid-CfiCX8JP.js";

// dist/domain/windows/windowsShortcutHeader.js
var SHELL_LINK_HEADER_BYTES, SHELL_LINK_CLSID, formatWindowsGuid, hasWindowsShortcutHeader;
function init_windowsShortcutHeader() {
	return (init_windowsShortcutHeader = __esmMin((() => {
		init_binaryGuid();
		init_binaryContainer();
		SHELL_LINK_HEADER_BYTES = 76;
		SHELL_LINK_CLSID = "00021401-0000-0000-C000-000000000046";
		formatWindowsGuid = (reader, offset) => formatBinaryGuid(reader, offset).toUpperCase();
		hasWindowsShortcutHeader = (prefix) => {
			if (prefix.length < 20) return false;
			const reader = new BinaryReader(prefix, true, "windows-shortcut");
			return reader.u32(0) === 76 && formatWindowsGuid(reader, 4) === "00021401-0000-0000-C000-000000000046";
		};
	})))();
}

export { SHELL_LINK_CLSID, formatWindowsGuid, hasWindowsShortcutHeader, init_windowsShortcutHeader };