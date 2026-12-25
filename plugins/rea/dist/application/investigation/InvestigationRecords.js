import { EvidenceLedger, } from "./EvidenceLedger.js";
import { unknownMutationEvidence } from "./UnknownEvidence.js";
import { admitInvestigationAuthentication, } from "./InvestigationRetention.js";
export class InvestigationRecords {
    retentionPolicy;
    #evidence;
    constructor(retentionPolicy = {}) {
        this.retentionPolicy = retentionPolicy;
        this.#evidence = new EvidenceLedger(retentionPolicy);
    }
    statistics() {
        return this.#evidence.statistics();
    }
    admitRecoveryObservation(input, operation, additional) {
        return admitInvestigationAuthentication(input, operation, this.retentionPolicy, additional);
    }
    recordEvidence(evidence) {
        return this.#evidence.record(evidence);
    }
    recordEvidenceWithMetadata(evidence) {
        return this.#evidence.recordWithMetadata(evidence);
    }
    hasEvidence(evidenceId) {
        return this.#evidence.has(evidenceId);
    }
    evidenceById(evidenceId) {
        return this.#evidence.get(evidenceId);
    }
    evidenceForAnalysis(evidenceId) {
        return this.#evidence.forAnalysis(evidenceId);
    }
    recordsForAnalysis() {
        return this.#evidence.recordsForAnalysis();
    }
    exportEvidenceBundle() {
        return this.#evidence.export();
    }
    evidenceInspectionRecords() {
        return this.#evidence.evidenceInspectionRecords();
    }
    immutableEvidenceBundle() {
        return this.#evidence.immutableBundle();
    }
    mergeEvidenceBundle(bundle) {
        return this.#evidence.import(bundle);
    }
    clear() {
        this.#evidence.clear();
    }
    recordUnknown(input, target) {
        const admitted = admitInvestigationAuthentication(input, "record_unknown", this.retentionPolicy);
        if (!admitted.ok)
            return admitted;
        return this.#evidence.recordUnknown(input, unknownMutationEvidence(target, { operation: "record_unknown", input }));
    }
    recordEvidenceWithUnknown(evidence, input) {
        const admitted = admitInvestigationAuthentication(input, "record_unknown", this.retentionPolicy);
        if (!admitted.ok)
            return admitted;
        return this.#evidence.recordWithUnknown(evidence, input, unknownMutationEvidence(undefined, {
            operation: "record_unknown",
            input,
        }));
    }
    updateUnknown(input, target) {
        const admitted = admitInvestigationAuthentication(input, "update_unknown", this.retentionPolicy);
        if (!admitted.ok)
            return admitted;
        const evidence = unknownMutationEvidence(target, {
            operation: "update_unknown",
            input,
        });
        return this.#evidence.updateUnknown(input, evidence);
    }
    listUnknowns(filters = {}) {
        return this.#evidence.listUnknowns(filters);
    }
    listUnknownsPage(query = {}) {
        return this.#evidence.listUnknownsPage(query);
    }
    verifyUnknownResolution(unknownId) {
        return this.#evidence.verifyUnknownResolution(unknownId);
    }
}
