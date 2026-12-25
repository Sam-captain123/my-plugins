import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { err, init_result, ok } from "./cliBuiltinArguments-0yBMiUKC.js";
import { init_canonicalOrdering, uniqueSorted } from "./canonicalOrdering-CSAABkw8.js";
import { indexEvidenceById, init_evidence } from "./evidence-DV6bNxTV.js";
import { init_EvidenceInputResolver, resolveEvidenceInput } from "./EvidenceInputResolver-C9c3Yt3b.js";

// dist/application/investigation/InvestigationEvidence.js
var visitClosure, collectInvestigationEvidenceClosure, resolveInvestigationEvidenceClosure, createInvestigationEvidenceClosureChecker;
function init_InvestigationEvidence() {
	return (init_InvestigationEvidence = __esmMin((() => {
		init_EvidenceInputResolver();
		init_canonicalOrdering();
		init_evidence();
		init_result();
		visitClosure = (lookup, seedIds, knownComplete, collect) => {
			const visited = new Set();
			let failure;
			const pending = [{
				ids: seedIds,
				next: seedIds.length
			}];
			while (pending.length > 0) {
				const frame = pending[pending.length - 1];
				if (frame.next === 0) {
					pending.pop();
					continue;
				}
				const evidenceId = frame.ids[--frame.next];
				if (evidenceId === undefined || visited.has(evidenceId) || knownComplete?.has(evidenceId)) continue;
				const evidence = resolveEvidenceInput({
					kind: "retained-evidence",
					evidence_id: evidenceId
				}, lookup, "retained-closure");
				if (!evidence.ok) {
					if (collect === undefined) return evidence;
					failure ??= evidence.error;
					visited.add(evidenceId);
					continue;
				}
				visited.add(evidenceId);
				collect?.(evidence.value);
				const ids = evidence.value.evidence_links;
				if (ids.length > 0) pending.push({
					ids,
					next: ids.length
				});
			}
			return failure === undefined ? ok(visited) : err(failure);
		};
		collectInvestigationEvidenceClosure = (reader, seedIds) => {
			const records = [];
			const visited = visitClosure((id) => reader.evidenceForAnalysis(id), seedIds, undefined, (record) => records.push(record));
			return {
				records,
				result: visited.ok ? ok(null) : visited
			};
		};
		resolveInvestigationEvidenceClosure = (reader, seedIds, sources = []) => {
			const supplied = indexEvidenceById(sources);
			const visited = visitClosure((id) => supplied.get(id) ?? reader.evidenceForAnalysis(id), seedIds);
			return visited.ok ? ok(uniqueSorted([...visited.value])) : visited;
		};
		createInvestigationEvidenceClosureChecker = (reader) => {
			const complete = new Set();
			const incomplete = new Set();
			return (seedIds) => {
				const single = seedIds.length === 1 ? seedIds[0] : undefined;
				if (single !== undefined && incomplete.has(single)) return false;
				const visited = visitClosure((id) => reader.evidenceForAnalysis(id), seedIds, complete);
				if (!visited.ok) {
					if (single !== undefined) incomplete.add(single);
					return false;
				}
				for (const id of visited.value) complete.add(id);
				return true;
			};
		};
	})))();
}

export { collectInvestigationEvidenceClosure, createInvestigationEvidenceClosureChecker, init_InvestigationEvidence, resolveInvestigationEvidenceClosure };