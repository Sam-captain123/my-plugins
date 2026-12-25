import { getEvidenceInputContract, } from "../domain/evidenceInputContract.js";
import { retainedEvidenceReferenceSchema } from "../domain/evidenceReference.js";
import { cancelledBy } from "../domain/analysisErrorCore.js";
import { EvidenceReferenceError } from "../domain/evidenceErrors.js";
import { err, ok } from "../domain/result.js";
import { isRecord } from "../kernel/isRecord.js";
import { analysisInputErrorFromIssues } from "../domain/inputIssueProjection.js";
import { parseAnalysisInput } from "./AnalysisInput.js";
import { readEvidenceFileSource, } from "./analysisView/evidenceFileSource.js";
export function resolveEvidenceRequest(operation, rawInput, schema, lookup, options = {}) {
    const contract = getEvidenceInputContract(schema);
    const parsed = parseAnalysisInput(operation, rawInput, contract.frameSchema, options.signal);
    if (!parsed.ok)
        return parsed;
    const records = new Map();
    const read = (id) => {
        if (!records.has(id))
            records.set(id, lookup?.(id));
        return records.get(id);
    };
    const sources = new Set();
    const result = contract.resolve(parsed.value, (input, path) => {
        if (options.signal?.aborted)
            return err(cancelledBy(operation, options.signal));
        let selected = input;
        if (typeof input === "object" && input !== null && "kind" in input) {
            const reference = retainedEvidenceReferenceSchema.safeParse(input);
            if (!reference.success)
                return err(analysisInputErrorFromIssues(operation, reference.error.issues.map((issue) => ({
                    ...issue,
                    path: [...path, ...issue.path],
                })), rawInput, { cause: reference.error }));
            const found = resolveEvidenceInput(reference.data, read, options.referenceScope);
            if (!found.ok)
                return err(new EvidenceReferenceError(found.error.evidenceId, found.error.reason, {
                    cause: found.error,
                    expected: found.error.expected,
                    actual: found.error.actual,
                    referenceScope: found.error.referenceScope,
                    diagnostics: { input_path: [...path] },
                }));
            selected = found.value;
        }
        const completeProducers = typeof options.completeProducers === "function"
            ? options.completeProducers(path)
            : options.completeProducers;
        if (completeProducers !== undefined) {
            const parent = resolveSummaryParent(selected, (operation) => completeProducers.includes(operation), read, options.referenceScope);
            if (!parent.ok) {
                parent.error.retainDiagnostics({ input_path: [...path] });
                return parent;
            }
            selected = parent.value;
        }
        if (options.readEvidence !== undefined) {
            const admitted = options.readEvidence(selected, path);
            if (!admitted.ok) {
                if (admitted.error.diagnostics?.input_path === undefined)
                    admitted.error.retainDiagnostics({ input_path: [...path] });
                return admitted;
            }
            selected = admitted.value;
        }
        if (options.signal?.aborted)
            return err(cancelledBy(operation, options.signal));
        sources.add(selected);
        return ok(selected);
    });
    return result.ok
        ? ok({
            input: result.value,
            sources: [...sources],
        })
        : result;
}
export const resolveSummaryParent = (selected, acceptsProducer, lookup, referenceScope) => {
    if (!isRecord(selected) || selected.operation !== "inspect_analysis_view")
        return ok(selected);
    const summary = selected.normalized_result;
    if (!isRecord(summary) ||
        summary.kind !== "summary" ||
        typeof summary.parent_operation !== "string" ||
        !acceptsProducer(summary.parent_operation) ||
        typeof summary.parent_evidence_id !== "string")
        return ok(selected);
    const parent = resolveEvidenceInput({ kind: "retained-evidence", evidence_id: summary.parent_evidence_id }, lookup, referenceScope);
    if (!parent.ok)
        return parent;
    return parent.value.operation === summary.parent_operation
        ? parent
        : err(new EvidenceReferenceError(summary.parent_evidence_id, "wrong_operation", {
            expected: summary.parent_operation,
            actual: parent.value.operation,
        }));
};
export const resolveEvidenceInput = (input, lookup, referenceScope) => {
    if (!("kind" in input))
        return ok(input);
    const record = lookup?.(input.evidence_id);
    if (record === undefined)
        return err(new EvidenceReferenceError(input.evidence_id, "missing", {
            expected: "Evidence available to the selected source",
            actual: null,
            referenceScope,
        }));
    if (record.evidence_id !== input.evidence_id)
        return err(new EvidenceReferenceError(input.evidence_id, "identity_mismatch", {
            expected: input.evidence_id,
            actual: record.evidence_id,
        }));
    return ok(record);
};
export const resolveEvidenceSource = async (input, side, lookup, options) => {
    if ("kind" in input && input.kind === "evidence-file")
        return readEvidenceFileSource(input.path, options, input.evidence_id, {
            operation: options.operation,
            path: [side],
            resolveSelected: (selected, fileLookup) => options.resolveEvidence?.(selected, (id) => fileLookup(id) ?? lookup?.(id), side) ?? ok(selected),
        });
    const selected = resolveEvidenceInput(input, lookup);
    if (!selected.ok)
        return selected;
    const resolved = await (options.resolveEvidence?.(selected.value, lookup, side) ?? selected);
    if (!resolved.ok)
        return resolved;
    if (options.signal?.aborted)
        return err(cancelledBy(options.operation, options.signal));
    return resolved;
};
