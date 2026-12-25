import { evidenceSupportsOriginalAuthority } from "./ReconstructionObligationAuthority.js";
import { uniqueSortedBy } from "../domain/canonicalOrdering.js";
export const originalCasesFor = (candidate, binding) => uniqueSortedBy([...candidate.observed_cases, ...(binding?.original_cases ?? [])], ({ kind, evidence_id, location }) => `${kind}:${evidence_id}:${location}`);
export const originalCaseDiagnostics = (candidate, originalCases, evidenceById) => {
    const diagnostics = [];
    for (const { kind, evidence_id: evidenceId } of originalCases)
        if (!evidenceById.has(evidenceId))
            diagnostics.push({
                code: "missing-original-case",
                detail: `Original ${kind} case references Evidence ${evidenceId}, which is absent from the bundle.`,
            });
    for (const caseKind of candidate.required_case_kinds) {
        const cases = originalCases.filter(({ kind }) => kind === caseKind);
        if (cases.length === 0) {
            diagnostics.push({
                code: "missing-original-case",
                detail: `Original ${caseKind} behavior has not been observed.`,
            });
            continue;
        }
        if (!cases.some(({ evidence_id: evidenceId }) => {
            const evidence = evidenceById.get(evidenceId);
            return (evidence !== undefined &&
                evidenceSupportsOriginalAuthority(evidence, candidate.required_original_authority));
        }))
            diagnostics.push({
                code: "weak-original-case-authority",
                detail: `Original ${caseKind} behavior lacks ${candidate.required_original_authority} Evidence.`,
            });
    }
    return diagnostics;
};
