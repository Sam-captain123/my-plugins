import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { z } from "zod";
import { init_parameterBudget, parameterBudgetLimit } from "./cliOutput-BEhRRYpR.js";
import { DEFAULT_NATIVE_STRUCTURE_BYTES, NATIVE_STRUCTURE_LIMIT, init_binaryContainer, isNativeStructureFailure } from "./peSectionHeader-DEa34S86.js";
import { init_parseFailureAnalysisError, parseLimitConstraint } from "./zstandardFrameAllowance-mH_4UiF7.js";

// dist/domain/native/nativeStructureBudget.js
var NATIVE_STRUCTURE_BYTES, maxStructureBytesSchema, nativeStructureLimit, nativeStructureConstraint;
function init_nativeStructureBudget() {
	return (init_nativeStructureBudget = __esmMin((() => {
		init_binaryContainer();
		init_parameterBudget();
		init_parseFailureAnalysisError();
		NATIVE_STRUCTURE_BYTES = {
			/** An ELF64 file header. */
			minimum: 64,
			maximum: 512 * 1024 * 1024,
			default_value: DEFAULT_NATIVE_STRUCTURE_BYTES
		};
		maxStructureBytesSchema = z.number().int().min(NATIVE_STRUCTURE_BYTES.minimum).max(NATIVE_STRUCTURE_BYTES.maximum).optional().describe("Maximum bytes of one native header, section or load-command table this reader decodes, and of the section names decoded from it (default 16 MiB)");
		nativeStructureLimit = (effectiveValue) => parameterBudgetLimit(NATIVE_STRUCTURE_LIMIT, {
			...NATIVE_STRUCTURE_BYTES,
			unit: "bytes"
		}, effectiveValue);
		nativeStructureConstraint = (operation, failure, path) => isNativeStructureFailure(failure) ? parseLimitConstraint(operation, "memory", failure, {
			...path === undefined ? {} : { path },
			retryable: false,
			limit: nativeStructureLimit(failure.maximum_bytes)
		}) : undefined;
	})))();
}

export { NATIVE_STRUCTURE_BYTES, init_nativeStructureBudget, maxStructureBytesSchema, nativeStructureConstraint, nativeStructureLimit };