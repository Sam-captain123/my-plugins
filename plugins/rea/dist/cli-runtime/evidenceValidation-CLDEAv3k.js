import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { z } from "zod";
import { EvidenceIntegrityError, init_evidenceErrors } from "./cliOutput-BEhRRYpR.js";
import { err, init_result, ok } from "./cliBuiltinArguments-0yBMiUKC.js";
import { immutableEvidence, init_evidence, init_evidenceFormat, isUnsupportedEvidenceFormat, parseEvidence } from "./evidence-DV6bNxTV.js";
import { describeValidationFailure, firstValidationIssue, init_validationFailure } from "./validationFailure-DGzf2P5Y.js";

// dist/domain/evidenceValidation.js
var safeParseEvidence, safeParseImmutableEvidence, recognizeEvidence, unsupportedEvidenceFormatError, readEvidence, readImmutableEvidence, authenticateEvidence, readEvidencePayload, readEvidenceResult, validationIssueOptions, integrityFailure;
function init_evidenceValidation() {
	return (init_evidenceValidation = __esmMin((() => {
		init_evidence();
		init_evidenceErrors();
		init_evidenceFormat();
		init_validationFailure();
		init_result();
		safeParseEvidence = (input) => authenticateEvidence(input, parseEvidence);
		safeParseImmutableEvidence = (input) => authenticateEvidence(input, immutableEvidence);
		recognizeEvidence = (input) => typeof input === "object" && input !== null && "evidence_id" in input ? readEvidence(input) : ok(undefined);
		unsupportedEvidenceFormatError = (cause, side) => new EvidenceIntegrityError(cause.message, {
			cause,
			userMessage: cause.message,
			...side === undefined ? {} : { side }
		});
		readEvidence = (input, location) => {
			const parsed = safeParseEvidence(input);
			return parsed.ok ? parsed : err(integrityFailure(parsed.error, {
				...location,
				within: []
			}));
		};
		readImmutableEvidence = (input) => {
			const parsed = safeParseImmutableEvidence(input);
			return parsed.ok ? parsed : err(integrityFailure(parsed.error, { within: [] }));
		};
		authenticateEvidence = (input, parse) => {
			try {
				return ok(parse(input));
			} catch (cause) {
				if (cause instanceof z.ZodError || isUnsupportedEvidenceFormat(cause)) return err(cause);
				throw cause;
			}
		};
		readEvidencePayload = (schema, input, location) => {
			const parsed = schema.safeParse(input);
			return parsed.success ? ok(parsed.data) : err(integrityFailure(parsed.error, location));
		};
		readEvidenceResult = (schema, evidence) => readEvidencePayload(schema, evidence.normalized_result, { within: ["normalized_result"] });
		validationIssueOptions = (cause, within) => {
			const issue = firstValidationIssue(cause);
			if (issue === undefined) return {};
			return {
				...within === undefined ? {} : { issuePath: [...within, ...issue.path] },
				...issue.constraint === undefined ? {} : { constraint: issue.constraint },
				remainingIssueCount: issue.remainingIssueCount
			};
		};
		integrityFailure = (cause, location) => {
			if (isUnsupportedEvidenceFormat(cause)) return unsupportedEvidenceFormatError(cause, location?.side);
			const message = `Evidence validation failed ${describeValidationFailure(cause)}`;
			return new EvidenceIntegrityError(message, {
				cause,
				userMessage: message,
				...location?.side === undefined ? {} : { side: location.side },
				...validationIssueOptions(cause, location?.within)
			});
		};
	})))();
}

export { init_evidenceValidation, readEvidence, readEvidencePayload, readEvidenceResult, readImmutableEvidence, recognizeEvidence, safeParseEvidence, safeParseImmutableEvidence, unsupportedEvidenceFormatError, validationIssueOptions };