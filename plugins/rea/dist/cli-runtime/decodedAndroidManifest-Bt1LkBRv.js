import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { err, init_result, ok } from "./cliBuiltinArguments-0yBMiUKC.js";
import { init_xmlDocument, isUnqualifiedXmlElement, parseXmlDocument } from "./xmlDocument-qeqMyXso.js";

// dist/domain/android/decodedAndroidManifest.js
var parseDecodedAndroidManifest;
function init_decodedAndroidManifest() {
	return (init_decodedAndroidManifest = __esmMin((() => {
		init_result();
		init_xmlDocument();
		parseDecodedAndroidManifest = (source, doctype) => {
			const parsed = parseXmlDocument(source, {
				doctype,
				lineEndings: "preserve"
			});
			if (!parsed.ok) return parsed;
			const root = parsed.value.documentElement;
			if (!isUnqualifiedXmlElement(root) || root.localName !== "manifest") return err({ kind: "unexpected-root" });
			const packageAttribute = root.getAttributeNodeNS(null, "package");
			return ok({
				root,
				packageName: packageAttribute?.value || null,
				hasPackageAttribute: packageAttribute != null
			});
		};
	})))();
}

export { init_decodedAndroidManifest, parseDecodedAndroidManifest };