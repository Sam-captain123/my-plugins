import { t as __esmMin } from "./rolldown-runtime-2uK-DVrA.js";
import { l as init_result, u as ok } from "./errorMessage-B_Z4p8KG.js";
import { D as init_isRecord, O as isRecord } from "./jsonValue-CgKR-vlZ.js";
import { S as init_evidence, i as createEvidence, l as evidenceEnvelopeForAdmission } from "./evidence-bhL2B3g7.js";
import { Hf as init_InvestigationRetention, If as init_SessionEvidenceReuse, Lf as sessionExecutionEvidenceMetadata, Pf as carrySessionExecutionProvenance, Rf as withSessionExecutionProvenance, Vf as admitInvestigationAuthentication } from "./createServer-CEVdzjRf.js";

// dist/application/binary/SessionLimitationContext.js
var SESSION_LIMITATIONS_FACET, sessionLimitationContextEvidence, sessionLimitationReference, deliverSessionLimitations, isSessionLimitationContext, inlineLinkedSessionLimitations;
function init_SessionLimitationContext() {
	return (init_SessionLimitationContext = __esmMin((() => {
		init_result();
		init_InvestigationRetention();
		init_SessionEvidenceReuse();
		init_evidence();
		init_isRecord();
		SESSION_LIMITATIONS_FACET = { facet: "session-limitations" };
		sessionLimitationContextEvidence = (execution, sessionLimitations, target, admit) => {
			const observation = {
				operation: "health",
				parameters: SESSION_LIMITATIONS_FACET,
				...execution.analysisProfile === undefined ? {} : { analysisProfile: execution.analysisProfile },
				result: { limitations: sessionLimitations },
				confidence: "observed",
				limitations: sessionLimitations
			};
			const envelope = {
				...evidenceEnvelopeForAdmission(target, execution.provider, observation),
				...sessionExecutionEvidenceMetadata(execution)
			};
			const admitted = admit === undefined ? admitInvestigationAuthentication(envelope, "health", {}) : admit(envelope, "health", {
				valueBytes: 0,
				serializedUtf16Bytes: 0
			});
			if (!admitted.ok) return admitted;
			return ok(withSessionExecutionProvenance(execution, createEvidence(target, execution.provider, observation, { immutable: true })));
		};
		sessionLimitationReference = (context, count) => `${String(count)} session limitations also apply; they are stated once in linked Evidence ${context.evidence_id}. Read them with get_evidence_bundle detail records.`;
		deliverSessionLimitations = (execution, target, delivery, admit) => {
			const { sessionLimitations, ...rest } = execution;
			if (sessionLimitations === undefined) return ok(execution);
			if (delivery === "inline" || sessionLimitations.length === 0) return ok(carrySessionExecutionProvenance(execution, rest));
			const materialized = sessionLimitationContextEvidence(execution, sessionLimitations, target, admit);
			if (!materialized.ok) return materialized;
			const context = materialized.value;
			const shared = new Set(sessionLimitations);
			return ok(carrySessionExecutionProvenance(execution, {
				...rest,
				limitations: [...execution.limitations.filter((entry) => !shared.has(entry)), sessionLimitationReference(context, sessionLimitations.length)],
				sourceEvidence: [...execution.sourceEvidence ?? [], context]
			}));
		};
		isSessionLimitationContext = (source) => source.operation === "health" && isRecord(source.parameters) && source.parameters.facet === SESSION_LIMITATIONS_FACET.facet;
		inlineLinkedSessionLimitations = (execution) => {
			const contexts = new Map();
			for (const source of execution.sourceEvidence ?? []) if (isSessionLimitationContext(source)) contexts.set(sessionLimitationReference(source, source.limitations.length), source.limitations);
			if (contexts.size === 0) return execution;
			return carrySessionExecutionProvenance(execution, {
				...execution,
				limitations: execution.limitations.flatMap((entry) => contexts.get(entry) ?? [entry])
			});
		};
	})))();
}

export { init_SessionLimitationContext as n, inlineLinkedSessionLimitations as r, deliverSessionLimitations as t };