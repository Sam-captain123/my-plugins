import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { init_jsonValueByteLength, jsonValueByteLength } from "./cliOutput-BEhRRYpR.js";
import { ANALYSIS_VIEW_PAGE_BYTES, init_analysisViewErrors } from "./analysisViewErrors-CSxe6oNc.js";

// dist/domain/analysisView/analysisViewPageBudget.js
var DIGEST_BYTES, VIEW_PROJECTION_BYTES, viewPageBytesWithDigest, fallbackEnvelopeTooLarge, createRowByteBudget, WIDEST_VIEW_PAGE_COVERAGE;
function init_analysisViewPageBudget() {
	return (init_analysisViewPageBudget = __esmMin((() => {
		init_jsonValueByteLength();
		init_analysisViewErrors();
		DIGEST_BYTES = jsonValueByteLength({ view_digest: "0".repeat(64) }) - 1;
		VIEW_PROJECTION_BYTES = ANALYSIS_VIEW_PAGE_BYTES - DIGEST_BYTES;
		viewPageBytesWithDigest = (envelope, maxBytes = ANALYSIS_VIEW_PAGE_BYTES) => DIGEST_BYTES + jsonValueByteLength(envelope, maxBytes - DIGEST_BYTES);
		fallbackEnvelopeTooLarge = (rowCount, envelope, coverage) => rowCount <= 1 && viewPageBytesWithDigest({
			...envelope,
			coverage
		}) > 1048576;
		createRowByteBudget = (envelope, oversizedFirstRow) => {
			let bytes = viewPageBytesWithDigest(envelope);
			const envelopeFits = bytes <= ANALYSIS_VIEW_PAGE_BYTES;
			let count = 0;
			let full = false;
			return {
				envelopeFits,
				canAdmitMore: () => !full,
				admit: (row) => {
					if (full) return false;
					const remaining = Math.max(0, ANALYSIS_VIEW_PAGE_BYTES - bytes);
					const size = jsonValueByteLength(row, remaining) + Number(count > 0);
					if (bytes + size > 1048576) {
						full = true;
						if (count === 0 && oversizedFirstRow === "retain") {
							count = 1;
							return true;
						}
						return false;
					}
					bytes += size;
					count += 1;
					return true;
				}
			};
		};
		WIDEST_VIEW_PAGE_COVERAGE = {
			status: "complete-within-view",
			examined: Number.MAX_SAFE_INTEGER,
			total: Number.MAX_SAFE_INTEGER,
			next_offset: Number.MAX_SAFE_INTEGER,
			exhausted: false
		};
	})))();
}

export { VIEW_PROJECTION_BYTES, WIDEST_VIEW_PAGE_COVERAGE, createRowByteBudget, fallbackEnvelopeTooLarge, init_analysisViewPageBudget, viewPageBytesWithDigest };