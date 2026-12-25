import { evidenceSchema } from "../domain/evidence.js";
const evidenceRecordId = (value) => typeof value.evidence_id === "string" &&
    Object.hasOwn(value, "normalized_result") &&
    evidenceSchema.safeParse(value).success
    ? value.evidence_id
    : undefined;
const referenceEmbeddedEvidence = (value) => {
    let embedsEvidence = false;
    const visit = (child) => {
        if (Array.isArray(child))
            return child.map(visit);
        if (child === null || typeof child !== "object")
            return child;
        const evidenceId = evidenceRecordId(child);
        if (evidenceId !== undefined) {
            embedsEvidence = true;
            return { kind: "retained-evidence", evidence_id: evidenceId };
        }
        return Object.fromEntries(Object.entries(child).map(([key, entry]) => [key, visit(entry)]));
    };
    const projected = visit(value);
    return { value: projected, embedsEvidence };
};
export const advertisedInputExamples = (contract) => {
    const advertised = new Map();
    for (const { input } of contract.examples) {
        const projection = referenceEmbeddedEvidence(input);
        if (projection.embedsEvidence &&
            !contract.inputSchema.safeParse(projection.value).success)
            continue;
        advertised.set(JSON.stringify(projection.value), projection.value);
    }
    return [...advertised.values()];
};
