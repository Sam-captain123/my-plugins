import { t as __esmMin } from "./rolldown-runtime-2uK-DVrA.js";
import { F as AnalysisError, z as init_analysisErrorBase } from "./analysisErrorCore-b9O9_YS5.js";

// dist/domain/unknownRegistryError.js
var UnknownRegistryError;
function init_unknownRegistryError() {
	return (init_unknownRegistryError = __esmMin((() => {
		init_analysisErrorBase();
		UnknownRegistryError = class extends AnalysisError {
			_tag = "UnknownRegistryError";
			constraint;
			facts;
			reason;
			constructor(failure, options) {
				const reason = typeof failure === "string" ? failure : failure.kind === "history_gap" || failure.kind === "revision_chain" ? "integrity" : "constraint";
				super(`Residual unknown registry mutation failed: ${reason}`, options);
				this.reason = reason;
				this.constraint = typeof failure === "string" ? undefined : failure;
				this.facts = {
					...options?.currentRevision === undefined ? {} : { currentRevision: options.currentRevision },
					...options?.existingUnknownId === undefined ? {} : { existingUnknownId: options.existingUnknownId }
				};
			}
		};
	})))();
}

export { init_unknownRegistryError as n, UnknownRegistryError as t };