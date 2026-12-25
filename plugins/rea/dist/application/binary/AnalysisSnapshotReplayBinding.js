import { createInvestigationEvidenceClosureChecker } from "../investigation/InvestigationEvidence.js";
export const snapshotReplayBinding = (evidence, lookup, checkClosure = createInvestigationEvidenceClosureChecker({
    evidenceForAnalysis: lookup,
})) => {
    if (!checkClosure(evidence.evidence_links))
        return null;
    const sources = [];
    for (const id of evidence.evidence_links) {
        const source = lookup(id);
        if (source === undefined)
            return null;
        sources.push(source);
    }
    sources.push(evidence);
    return {
        evidenceId: evidence.evidence_id,
        sourceEvidence: Object.freeze(sources),
    };
};
