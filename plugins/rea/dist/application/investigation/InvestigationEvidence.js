import { resolveEvidenceInput } from "../EvidenceInputResolver.js";
import { uniqueSorted } from "../../domain/canonicalOrdering.js";
import { indexEvidenceById } from "../../domain/evidence.js";
import { err, ok } from "../../domain/result.js";
const visitClosure = (lookup, seedIds, knownComplete, collect) => {
    const visited = new Set();
    let failure;
    const pending = [{ ids: seedIds, next: seedIds.length }];
    while (pending.length > 0) {
        const frame = pending[pending.length - 1];
        if (frame.next === 0) {
            pending.pop();
            continue;
        }
        const evidenceId = frame.ids[--frame.next];
        if (evidenceId === undefined ||
            visited.has(evidenceId) ||
            knownComplete?.has(evidenceId))
            continue;
        const evidence = resolveEvidenceInput({ kind: "retained-evidence", evidence_id: evidenceId }, lookup, "retained-closure");
        if (!evidence.ok) {
            if (collect === undefined)
                return evidence;
            failure ??= evidence.error;
            visited.add(evidenceId);
            continue;
        }
        visited.add(evidenceId);
        collect?.(evidence.value);
        const ids = evidence.value.evidence_links;
        if (ids.length > 0)
            pending.push({ ids, next: ids.length });
    }
    return failure === undefined ? ok(visited) : err(failure);
};
export const collectInvestigationEvidenceClosure = (reader, seedIds) => {
    const records = [];
    const visited = visitClosure((id) => reader.evidenceForAnalysis(id), seedIds, undefined, (record) => records.push(record));
    return { records, result: visited.ok ? ok(null) : visited };
};
export const resolveInvestigationEvidenceClosure = (reader, seedIds, sources = []) => {
    const supplied = indexEvidenceById(sources);
    const visited = visitClosure((id) => supplied.get(id) ?? reader.evidenceForAnalysis(id), seedIds);
    return visited.ok ? ok(uniqueSorted([...visited.value])) : visited;
};
export const createInvestigationEvidenceClosureChecker = (reader) => {
    const complete = new Set();
    const incomplete = new Set();
    return (seedIds) => {
        const single = seedIds.length === 1 ? seedIds[0] : undefined;
        if (single !== undefined && incomplete.has(single))
            return false;
        const visited = visitClosure((id) => reader.evidenceForAnalysis(id), seedIds, complete);
        if (!visited.ok) {
            if (single !== undefined)
                incomplete.add(single);
            return false;
        }
        for (const id of visited.value)
            complete.add(id);
        return true;
    };
};
