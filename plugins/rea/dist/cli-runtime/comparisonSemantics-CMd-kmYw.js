import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { init_canonicalDigest, serializeCanonicalValue } from "./peSectionHeader-DEa34S86.js";

// dist/domain/comparisonSemantics.js
var absenceClaimable, canonicalJson, sameJsonValue;
function init_comparisonSemantics() {
	return (init_comparisonSemantics = __esmMin((() => {
		init_canonicalDigest();
		absenceClaimable = (coverage) => coverage.status === "complete" && coverage.truncated !== true && (coverage.omitted_count === undefined || coverage.omitted_count === 0);
		canonicalJson = (value, context = "Comparison") => {
			const encoded = serializeCanonicalValue(value);
			if (encoded === undefined) throw new TypeError(`${context} could not canonicalize data`);
			return encoded;
		};
		sameJsonValue = (left, right) => {
			const encoded = serializeCanonicalValue(left);
			return encoded !== undefined && encoded === serializeCanonicalValue(right);
		};
	})))();
}

export { absenceClaimable, canonicalJson, init_comparisonSemantics, sameJsonValue };