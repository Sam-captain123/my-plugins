import { selectViewRows } from "../../domain/analysisView/selectViewRows.js";
import { InvalidResidualUnknownGraphError } from "../../domain/residualUnknownGraphError.js";
import { z } from "zod";
import { Budget } from "../../domain/budget.js";
import { invariantViolation } from "../../domain/internalInvariant.js";
import { createEvidenceBundle, createImmutableEvidenceBundle, isImmutableEvidenceBundle, safeParseImmutableEvidenceBundle, singleEvidenceRecordIssue, validateResidualUnknownAddition, } from "../../domain/evidenceBundle.js";
import { AnalysisInputError, AnalysisResourceConstraintError, } from "../../domain/analysisErrorCore.js";
import { EvidenceIntegrityError } from "../../domain/evidenceErrors.js";
import { UnknownRegistryError } from "../../domain/unknownRegistryError.js";
import { isImmutableEvidence, adoptEvidenceDisplayMetadata, evidenceDisplayMetadataAgree, evidenceFileTarget, indexEvidenceById, } from "../../domain/evidence.js";
import { freezeJsonSnapshot } from "../../domain/immutableJson.js";
import { safeParseImmutableEvidence } from "../../domain/evidenceValidation.js";
import { createResidualUnknown, updateResidualUnknown, } from "../../domain/residualUnknown.js";
import { err, ok } from "../../domain/result.js";
import { compareUnicodeCodePoints } from "../../domain/unicodeCodePointOrder.js";
import { analysisInputErrorFromIssues } from "../../domain/inputIssueProjection.js";
import { admitInvestigationAuthentication, admitInvestigationRetention, investigationMaximumRepresentationBytes, investigationValueBytes, } from "./InvestigationRetention.js";
export class EvidenceLedger {
    retentionPolicy;
    #records = new Map();
    #unknownRevisions = new Map();
    #unknownHeads = new Map();
    #sortedUnknownHeads;
    #recordBytes = new Map();
    #cachedImmutableBundle;
    #cachedInspectionRecords;
    #retained;
    constructor(retentionPolicy = {}) {
        this.retentionPolicy = retentionPolicy;
        this.#retained = new Budget(investigationMaximumRepresentationBytes(retentionPolicy));
    }
    statistics() {
        return {
            evidenceRecords: this.#records.size,
            unknownRevisions: this.#unknownRevisions.size,
            unknownHeads: this.#unknownHeads.size,
            retainedRepresentationBytes: this.#retained.used,
            maximumRepresentationBytes: this.#retained.maximum,
        };
    }
    record(input) {
        const authenticated = this.#readEvidence(input, "Evidence record validation failed");
        if (!authenticated.ok)
            return authenticated;
        const evidence = authenticated.value;
        const existing = this.#records.get(evidence.evidence_id);
        if (existing !== undefined) {
            return ok("duplicate");
        }
        const admitted = this.#admitChanges("record_evidence", new Map([[evidence.evidence_id, evidence]]));
        if (!admitted.ok)
            return err(this.#exposeRefusedEvidence(admitted.error, evidence));
        this.#records.set(evidence.evidence_id, evidence);
        this.#commitAccounting(admitted.value);
        return ok("added");
    }
    recordWithMetadata(input) {
        const authenticated = this.#readEvidence(input, "Evidence record validation failed");
        if (!authenticated.ok)
            return authenticated;
        const incoming = authenticated.value;
        const previous = this.#records.get(incoming.evidence_id);
        if (previous === undefined) {
            const recorded = this.record(incoming);
            return recorded.ok
                ? ok({ disposition: recorded.value, replacements: [] })
                : recorded;
        }
        if (incoming.provider_selection === undefined)
            return ok({ disposition: "duplicate", replacements: [] });
        const current = adoptEvidenceDisplayMetadata(previous, incoming);
        if (current === previous)
            return ok({ disposition: "duplicate", replacements: [] });
        const admitted = this.#admitChanges("record_evidence", new Map([[current.evidence_id, current]]));
        if (!admitted.ok)
            return err(this.#exposeRefusedEvidence(admitted.error, previous));
        this.#records.set(current.evidence_id, current);
        this.#commitAccounting(admitted.value);
        return ok({
            disposition: "duplicate",
            replacements: [{ kind: "metadata", previous, current }],
        });
    }
    import(input) {
        if (!isImmutableEvidenceBundle(input)) {
            const headroom = admitInvestigationAuthentication(input, "import_evidence_bundle", this.retentionPolicy);
            if (!headroom.ok)
                return headroom;
        }
        const parsed = safeParseImmutableEvidenceBundle(input);
        if (!parsed.ok) {
            const { kind, message, cause } = parsed.error;
            if (kind === "single-record")
                return err(new AnalysisInputError("import_evidence_bundle", { cause, userMessage: message }, [singleEvidenceRecordIssue([], message)]));
            return err(new EvidenceIntegrityError("Evidence bundle validation failed", {
                cause,
                userMessage: message,
            }));
        }
        const bundle = parsed.value;
        const recordChanges = new Map();
        let recordsAdded = 0;
        const replacements = [];
        for (const evidence of bundle.records) {
            const existing = this.#records.get(evidence.evidence_id);
            if (existing === undefined) {
                recordChanges.set(evidence.evidence_id, evidence);
                recordsAdded += 1;
                continue;
            }
            if (existing === evidence)
                continue;
            if (!evidenceDisplayMetadataAgree(existing, evidence)) {
                recordChanges.set(evidence.evidence_id, evidence);
                replacements.push({
                    kind: "metadata",
                    previous: existing,
                    current: evidence,
                });
            }
        }
        if (bundle.unknowns.length === 0) {
            if (recordChanges.size > 0) {
                const admitted = this.#admitChanges("import_evidence_bundle", recordChanges);
                if (!admitted.ok)
                    return admitted;
                for (const evidence of recordChanges.values())
                    this.#records.set(evidence.evidence_id, evidence);
                this.#commitAccounting(admitted.value);
            }
            return ok({
                recordsAdded,
                unknownsAdded: 0,
                changed: recordChanges.size > 0,
                replacements,
            });
        }
        const unknownChanges = new Map();
        let unknownsAdded = 0;
        for (const unknown of bundle.unknowns) {
            const key = unknownRevisionKey(unknown);
            const existing = this.#unknownRevisions.get(key);
            if (existing !== undefined &&
                existing.revision_digest !== unknown.revision_digest)
                return err(new EvidenceIntegrityError("Conflicting unknown revision", {
                    userMessage: "The incoming residual-unknown history conflicts with a revision retained in this session. Inspect each history in a separate session; importing the unchanged bundle into this session cannot reconcile them.",
                    diagnostics: {
                        unknown_id: unknown.unknown_id,
                        revision: unknown.revision,
                    },
                }));
            if (existing === undefined) {
                unknownChanges.set(key, unknown);
                unknownsAdded += 1;
            }
        }
        if (recordChanges.size === 0 && unknownChanges.size === 0)
            return ok({
                recordsAdded: 0,
                unknownsAdded: 0,
                changed: false,
                replacements: [],
            });
        const admitted = this.#admitChanges("import_evidence_bundle", recordChanges, [...unknownChanges.values()]);
        if (!admitted.ok)
            return admitted;
        const pending = new Map(this.#records);
        for (const evidence of recordChanges.values())
            pending.set(evidence.evidence_id, evidence);
        const pendingUnknowns = new Map(this.#unknownRevisions);
        for (const [key, unknown] of unknownChanges)
            pendingUnknowns.set(key, unknown);
        const checked = this.#validateCandidate(pending, pendingUnknowns);
        if (!checked.ok) {
            if (!(checked.error instanceof UnknownRegistryError))
                return checked;
            return err(new EvidenceIntegrityError("Evidence bundle unknown registry failed", {
                cause: checked.error,
            }));
        }
        this.#commit(checked.value);
        this.#commitAccounting(admitted.value);
        return ok({
            recordsAdded,
            unknownsAdded,
            changed: recordChanges.size > 0 || unknownsAdded > 0,
            replacements,
        });
    }
    export() {
        return structuredClone(createEvidenceBundle([...this.#records.values()], [...this.#unknownRevisions.values()]));
    }
    immutableBundle() {
        this.#cachedImmutableBundle ??= createImmutableEvidenceBundle([...this.#records.values()], [...this.#unknownRevisions.values()]);
        return this.#cachedImmutableBundle;
    }
    recordsForAnalysis() {
        return [...this.#records.values()];
    }
    evidenceInspectionRecords() {
        this.#cachedInspectionRecords ??= Object.freeze({
            records: Object.freeze([...this.#records.values()].sort((left, right) => compareUnicodeCodePoints(left.evidence_id, right.evidence_id))),
            unknownRevisions: this.#unknownRevisions.size,
        });
        return this.#cachedInspectionRecords;
    }
    has(evidenceId) {
        return this.#records.has(evidenceId);
    }
    get(evidenceId) {
        const evidence = this.#records.get(evidenceId);
        return evidence === undefined ? undefined : structuredClone(evidence);
    }
    forAnalysis(evidenceId) {
        return this.#records.get(evidenceId);
    }
    recordUnknown(input, mutationEvidence) {
        const headroom = admitInvestigationAuthentication(input, "record_unknown", this.retentionPolicy);
        if (!headroom.ok)
            return headroom;
        const authenticated = this.#readEvidence(mutationEvidence, "Unknown mutation evidence is invalid", "record_unknown");
        if (!authenticated.ok)
            return authenticated;
        const parsedMutation = authenticated.value;
        let unknown;
        try {
            unknown = createResidualUnknown(input, parsedMutation.evidence_id, evidenceFileTarget(parsedMutation)?.sha256 ?? null);
        }
        catch (cause) {
            if (!(cause instanceof z.ZodError))
                throw cause;
            return err(analysisInputErrorFromIssues("record_unknown", cause.issues, input, {
                cause,
            }));
        }
        const existing = this.#unknownHeads.get(unknown.unknown_id);
        if (existing !== undefined)
            return err(new UnknownRegistryError("already-exists", {
                existingUnknownId: unknown.unknown_id,
                currentRevision: existing.revision,
            }));
        return this.#appendUnknown(unknown, parsedMutation);
    }
    recordWithUnknown(evidenceInput, input, mutationInput) {
        const headroom = admitInvestigationAuthentication(input, "record_unknown", this.retentionPolicy);
        if (!headroom.ok)
            return headroom;
        const authenticatedEvidence = this.#readEvidence(evidenceInput, "Atomic Evidence validation failed");
        if (!authenticatedEvidence.ok)
            return authenticatedEvidence;
        const authenticatedMutation = this.#readEvidence(mutationInput, "Atomic Evidence validation failed", "record_unknown");
        if (!authenticatedMutation.ok)
            return authenticatedMutation;
        const evidence = authenticatedEvidence.value;
        const mutation = authenticatedMutation.value;
        let unknown;
        try {
            unknown = createResidualUnknown(input, mutation.evidence_id, evidenceFileTarget(mutation)?.sha256 ?? null);
        }
        catch (cause) {
            if (!(cause instanceof z.ZodError))
                throw cause;
            return err(new UnknownRegistryError("invalid-transition", { cause }));
        }
        const creationUnknown = this.#unknownRevisions.get(unknownRevisionKey(unknown));
        if (creationUnknown !== undefined) {
            if (creationUnknown.revision_digest !== unknown.revision_digest)
                return err(new UnknownRegistryError("already-exists", {
                    existingUnknownId: unknown.unknown_id,
                    currentRevision: this.#unknownHeads.get(unknown.unknown_id)
                        .revision,
                }));
            const checked = this.#appendIncremental([evidence]);
            if (!checked.ok)
                return err(this.#exposeRefusedEvidence(checked.error, evidence));
            return ok(null);
        }
        const checked = this.#appendIncremental([evidence, mutation], unknown);
        if (!checked.ok)
            return err(this.#exposeRefusedEvidence(checked.error, evidence));
        return ok(structuredClone(unknown));
    }
    #exposeRefusedEvidence(error, evidence) {
        if (!(error instanceof AnalysisResourceConstraintError) ||
            error.resource !== "capacity")
            return error;
        return error.retainPartialObservation(freezeJsonSnapshot(this.#records.has(evidence.evidence_id)
            ? {
                kind: "retained-evidence",
                evidence_id: evidence.evidence_id,
            }
            : { kind: "unretained-evidence", evidence }));
    }
    updateUnknown(input, mutationEvidence) {
        const current = this.#unknownHeads.get(input.unknown_id);
        if (current === undefined)
            return err(new UnknownRegistryError("not-found"));
        if (current.revision !== input.expected_revision)
            return err(new UnknownRegistryError("revision-conflict", {
                currentRevision: current.revision,
            }));
        const headroom = admitInvestigationAuthentication(input, "update_unknown", this.retentionPolicy);
        if (!headroom.ok)
            return headroom;
        let unknown;
        try {
            unknown = updateResidualUnknown(current, input, mutationEvidence.evidence_id);
        }
        catch (cause) {
            if (!(cause instanceof z.ZodError))
                throw cause;
            return err(analysisInputErrorFromIssues("update_unknown", cause.issues, input, {
                cause,
            }));
        }
        const authenticated = this.#readEvidence(mutationEvidence, "Unknown mutation evidence is invalid", "update_unknown");
        if (!authenticated.ok)
            return authenticated;
        return this.#appendUnknown(unknown, authenticated.value);
    }
    listUnknowns(filters = {}) {
        return this.listUnknownsPage(filters).items;
    }
    #getSortedUnknownHeads() {
        if (this.#sortedUnknownHeads === undefined) {
            this.#sortedUnknownHeads = [...this.#unknownHeads.values()].sort((left, right) => compareUnicodeCodePoints(left.unknown_id, right.unknown_id));
        }
        return this.#sortedUnknownHeads;
    }
    listUnknownsPage(query = {}) {
        const offset = query.offset ?? 0;
        const sorted = this.#getSortedUnknownHeads();
        const unfiltered = query.status === undefined &&
            query.severity === undefined &&
            query.domain === undefined;
        const { rows, total } = selectViewRows(sorted, { offset, limit: query.limit ?? sorted.length }, unfiltered
            ? undefined
            : (unknown) => (query.status === undefined || unknown.status === query.status) &&
                (query.severity === undefined ||
                    unknown.severity === query.severity) &&
                (query.domain === undefined || unknown.domain === query.domain), (unknown) => structuredClone(unknown));
        const end = offset + rows.length;
        return {
            items: rows,
            total,
            offset,
            next_offset: end < total ? end : null,
        };
    }
    verifyUnknownResolution(unknownId) {
        const unknown = this.#unknownHeads.get(unknownId);
        if (unknown === undefined)
            return err(new UnknownRegistryError("not-found"));
        return ok({
            valid: unknown.status === "resolved",
            truthVerified: unknown.resolution?.disposition === "verified",
            unknown: structuredClone(unknown),
        });
    }
    clear() {
        this.#records.clear();
        this.#unknownRevisions.clear();
        this.#cachedImmutableBundle = undefined;
        this.#cachedInspectionRecords = undefined;
        this.#unknownHeads.clear();
        this.#sortedUnknownHeads = undefined;
        this.#retained.restore(0);
        this.#recordBytes.clear();
    }
    #appendUnknown(unknown, mutationEvidence) {
        const checked = this.#appendIncremental([mutationEvidence], unknown);
        if (!checked.ok)
            return checked;
        return ok(structuredClone(unknown));
    }
    #appendIncremental(records, unknown) {
        const additions = new Map();
        for (const evidence of records) {
            const existing = additions.get(evidence.evidence_id) ??
                this.#records.get(evidence.evidence_id);
            if (existing !== undefined) {
                continue;
            }
            additions.set(evidence.evidence_id, evidence);
        }
        const unknownKey = unknown === undefined ? undefined : unknownRevisionKey(unknown);
        if (unknownKey !== undefined && this.#unknownRevisions.has(unknownKey))
            return err(new UnknownRegistryError("integrity"));
        if (unknown !== undefined)
            try {
                validateResidualUnknownAddition(unknown, {
                    get: (id) => additions.get(id) ?? this.#records.get(id),
                    has: (id) => additions.has(id) || this.#records.has(id),
                }, this.#unknownHeads);
            }
            catch (cause) {
                if (!(cause instanceof InvalidResidualUnknownGraphError))
                    throw cause;
                return err(new UnknownRegistryError(cause.constraint, { cause }));
            }
        const admitted = this.#admitChanges(unknown === undefined ? "record_evidence" : mutationOperation(unknown), additions, unknown === undefined ? [] : [unknown]);
        if (!admitted.ok)
            return admitted;
        for (const [id, evidence] of additions)
            this.#records.set(id, evidence);
        if (unknown !== undefined && unknownKey !== undefined) {
            this.#unknownRevisions.set(unknownKey, unknown);
            this.#unknownHeads.set(unknown.unknown_id, unknown);
            this.#sortedUnknownHeads = undefined;
        }
        this.#commitAccounting(admitted.value);
        return ok(undefined);
    }
    #validateCandidate(records, unknowns) {
        const revisions = [...unknowns.values()];
        const headroom = admitInvestigationAuthentication(revisions, "import_evidence_bundle", this.retentionPolicy);
        if (!headroom.ok)
            return headroom;
        try {
            return ok(createImmutableEvidenceBundle([...records.values()], revisions));
        }
        catch (cause) {
            if (!(cause instanceof z.ZodError) &&
                !(cause instanceof InvalidResidualUnknownGraphError))
                throw cause;
            return err(new UnknownRegistryError(cause instanceof InvalidResidualUnknownGraphError
                ? cause.constraint
                : "integrity", { cause }));
        }
    }
    #commit(bundle) {
        const records = indexEvidenceById(bundle.records);
        const unknownRevisions = new Map(bundle.unknowns.map((unknown) => [unknownRevisionKey(unknown), unknown]));
        const unknownHeads = new Map();
        for (const unknown of bundle.unknowns) {
            const head = unknownHeads.get(unknown.unknown_id);
            if (head === undefined || head.revision < unknown.revision)
                unknownHeads.set(unknown.unknown_id, unknown);
        }
        this.#records = records;
        this.#unknownRevisions = unknownRevisions;
        this.#unknownHeads = unknownHeads;
        this.#sortedUnknownHeads = undefined;
    }
    #readEvidence(input, message, operation = "record_evidence") {
        if (!isImmutableEvidence(input)) {
            const headroom = admitInvestigationAuthentication(input, operation, this.retentionPolicy);
            if (!headroom.ok)
                return headroom;
        }
        return readLedgerEvidence(input, message);
    }
    #admitChanges(operation, records, unknowns = []) {
        let delta = 0;
        const recordBytes = new Map();
        for (const id of records.keys()) {
            const previousBytes = this.#recordBytes.get(id);
            if (previousBytes !== undefined)
                delta -= LEDGER_ENTRY_BYTES + previousBytes;
        }
        for (const record of records.values()) {
            const remaining = this.#retained.remaining - delta;
            const bytes = investigationValueBytes(record, remaining - LEDGER_ENTRY_BYTES);
            delta += LEDGER_ENTRY_BYTES + bytes;
            const admitted = admitInvestigationRetention(operation, this.#retained.used, delta, this.#retained.maximum);
            if (!admitted.ok)
                return admitted;
            recordBytes.set(record.evidence_id, bytes);
        }
        const newHeads = new Set();
        for (const unknown of unknowns) {
            const key = unknownRevisionKey(unknown);
            const indexBytes = LEDGER_ENTRY_BYTES + 64 + key.length * 2;
            const headBytes = this.#unknownHeads.has(unknown.unknown_id) ||
                newHeads.has(unknown.unknown_id)
                ? 0
                : LEDGER_ENTRY_BYTES;
            newHeads.add(unknown.unknown_id);
            const remaining = this.#retained.remaining - delta;
            delta +=
                indexBytes +
                    headBytes +
                    investigationValueBytes(unknown, remaining - indexBytes - headBytes);
            const admitted = admitInvestigationRetention(operation, this.#retained.used, delta, this.#retained.maximum);
            if (!admitted.ok)
                return admitted;
        }
        return ok({ deltaBytes: delta, recordBytes });
    }
    #commitAccounting(changes) {
        this.#cachedImmutableBundle = undefined;
        this.#cachedInspectionRecords = undefined;
        for (const [id, bytes] of changes.recordBytes)
            this.#recordBytes.set(id, bytes);
        // #admitChanges admitted the delta against the same, unchanged allowance.
        if (changes.deltaBytes < 0)
            this.#retained.refund(-changes.deltaBytes);
        else
            this.#retained.charge(changes.deltaBytes, () => invariantViolation("Admitted investigation retention no longer fits"));
    }
}
const LEDGER_ENTRY_BYTES = 256;
const mutationOperation = (unknown) => unknown.revision === 1 ? "record_unknown" : "update_unknown";
const readLedgerEvidence = (input, message) => {
    const checked = safeParseImmutableEvidence(input);
    return checked.ok
        ? checked
        : err(new EvidenceIntegrityError(message, {
            cause: checked.error,
        }));
};
const unknownRevisionKey = (unknown) => `${unknown.unknown_id}:${String(unknown.revision)}`;
