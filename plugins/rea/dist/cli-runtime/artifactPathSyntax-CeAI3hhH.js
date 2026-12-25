import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { decodeStrictUtf8, init_strictUtf8 } from "./cliOutput-BEhRRYpR.js";
import { hexDigitValue, init_hexDigitValue } from "./hexDigitValue-CV5eSEyp.js";

// dist/domain/artifactPathSyntax.js
var hasScheme, looksExternal, stripQueryAndFragment, isDirectoryPathForm, admitsCanonicalPathSyntax, isUrlTrimmed, htmlUrlText, percentDecodeUrlPath;
function init_artifactPathSyntax() {
	return (init_artifactPathSyntax = __esmMin((() => {
		init_hexDigitValue();
		init_strictUtf8();
		hasScheme = (value) => /^[A-Za-z][A-Za-z0-9+.-]*:/u.test(value);
		looksExternal = (value) => hasScheme(value) || value.startsWith("//");
		stripQueryAndFragment = (value) => value.split("#", 1)[0]?.split("?", 1)[0] ?? "";
		isDirectoryPathForm = (path) => path.endsWith("/") || path.endsWith("/.") || path.endsWith("/..") || path === "." || path === "..";
		admitsCanonicalPathSyntax = (value) => !value.includes("\0") && !value.includes("\\") && !/%(?:2e|2f|5c)/iu.test(value);
		isUrlTrimmed = (code) => code <= 32;
		htmlUrlText = (value) => {
			let start = 0;
			let end = value.length;
			while (start < end && isUrlTrimmed(value.charCodeAt(start))) start += 1;
			while (end > start && isUrlTrimmed(value.charCodeAt(end - 1))) end -= 1;
			return value.slice(start, end).replace(/[\t\n\r]/gu, "");
		};
		percentDecodeUrlPath = (value) => {
			if (!/%[0-9a-f]{2}/iu.test(value)) return value;
			const bytes = Buffer.from(value, "utf8");
			let written = 0;
			for (let read = 0; read < bytes.length; read++) {
				const byte = bytes[read];
				if (byte === 37 && read + 2 < bytes.length) {
					const high = hexDigitValue(bytes[read + 1]);
					const low = hexDigitValue(bytes[read + 2]);
					if (high >= 0 && low >= 0) {
						bytes[written++] = high << 4 | low;
						read += 2;
						continue;
					}
				}
				bytes[written++] = byte;
			}
			try {
				const decoded = decodeStrictUtf8(bytes.subarray(0, written), "preserve");
				return decoded.includes("\0") ? null : decoded;
			} catch (cause) {
				void cause;
				return null;
			}
		};
	})))();
}

export { admitsCanonicalPathSyntax, hasScheme, htmlUrlText, init_artifactPathSyntax, isDirectoryPathForm, looksExternal, percentDecodeUrlPath, stripQueryAndFragment };