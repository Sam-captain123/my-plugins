import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { init_jsonValueByteLength, jsonValueByteLength } from "./cliOutput-BEhRRYpR.js";
import { err, init_result, ok } from "./cliBuiltinArguments-0yBMiUKC.js";
import { indexEvidenceById, init_evidence } from "./evidence-DV6bNxTV.js";
import { init_evidenceValidation, recognizeEvidence } from "./evidenceValidation-CLDEAv3k.js";
import { init_artifactInspection, readArtifactInspectionSources } from "./artifactInspection-DrzoVoaH.js";

// dist/application/AnalysisEvidenceSources.js
var analysisEvidenceSources, SOURCE_CLOSURE_INLINE_BYTES, SOURCE_CLOSURE_LISTED_OMISSIONS, SOURCE_CLOSURE_RECOVERY, collectSourceClosure, undeliveredSourceClosure;
function init_AnalysisEvidenceSources() {
	return (init_AnalysisEvidenceSources = __esmMin((() => {
		init_artifactInspection();
		init_evidence();
		init_evidenceValidation();
		init_jsonValueByteLength();
		init_result();
		analysisEvidenceSources = (complete) => {
			const embedded = complete.operation === "inspect_artifact" ? readArtifactInspectionSources(complete.normalized_result) : ok([]);
			if (!embedded.ok) return err(embedded.error.retainPartialObservation(complete));
			return ok([...embedded.value, complete]);
		};
		SOURCE_CLOSURE_INLINE_BYTES = 64 * 1024;
		SOURCE_CLOSURE_LISTED_OMISSIONS = 64;
		SOURCE_CLOSURE_RECOVERY = "No bundle was written and this invocation retains nothing after exit. Keep any records shown here, or run the operation again after following remediation; that is a new observation and may differ.";
		collectSourceClosure = (observation, captured, options) => {
			const inspection = analysisEvidenceSources(observation);
			const embedded = indexEvidenceById(inspection.ok ? inspection.value : []);
			const held = indexEvidenceById(captured);
			const closure = new Set([observation.evidence_id]);
			for (const evidenceId of observation.evidence_links) closure.add(evidenceId);
			for (const evidenceId of held.keys()) closure.add(evidenceId);
			const records = [];
			const omitted = [];
			let omittedCount = 0;
			let inlineBytes = options.inlineRecords ? SOURCE_CLOSURE_INLINE_BYTES : 0;
			for (const evidenceId of closure) {
				if (evidenceId === observation.evidence_id) continue;
				const inObservation = embedded.get(evidenceId);
				const record = inObservation ?? held.get(evidenceId);
				if (record !== undefined) {
					for (const link of record.evidence_links) closure.add(link);
					if (inObservation !== undefined) continue;
					const bytes = jsonValueByteLength(record, inlineBytes);
					if (bytes <= inlineBytes) {
						records.push(record);
						inlineBytes -= bytes;
						continue;
					}
				}
				omittedCount += 1;
				if (omitted.length < SOURCE_CLOSURE_LISTED_OMISSIONS) omitted.push({
					evidence_id: evidenceId,
					reason: record === undefined ? "not_captured" : "not_inlined"
				});
			}
			if (closure.size === 1 && inspection.ok) return undefined;
			return {
				publication: "not_published",
				complete: inspection.ok && omittedCount === 0,
				...inspection.ok ? {} : { collection_failure: inspection.error.name },
				records,
				omitted_count: omittedCount,
				omitted,
				recovery: SOURCE_CLOSURE_RECOVERY
			};
		};
		undeliveredSourceClosure = (partialObservation, captured, options) => {
			try {
				const observation = recognizeEvidence(partialObservation);
				return !observation.ok || observation.value === undefined ? undefined : collectSourceClosure(observation.value, captured, options);
			} catch (cause) {
				return {
					publication: "not_published",
					complete: false,
					collection_failure: cause instanceof Error ? cause.name : "unknown",
					recovery: SOURCE_CLOSURE_RECOVERY
				};
			}
		};
	})))();
}

init_AnalysisEvidenceSources();
export { analysisEvidenceSources, undeliveredSourceClosure };