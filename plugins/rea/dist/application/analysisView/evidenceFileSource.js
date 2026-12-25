import { requireAuthenticationHeadroom } from "../JsonAuthenticationHeadroom.js";
import { authenticateEvidenceBundleValue } from "../EvidenceBundleFiles.js";
import { cancelledBy, } from "../../domain/analysisErrorCore.js";
import { INSPECT_ANALYSIS_VIEW_OPERATION } from "../../domain/analysisView/analysisViewErrors.js";
import { err, ok } from "../../domain/result.js";
import { jsonStringByteLength } from "../../domain/jsonStringByteLength.js";
import { safeParseImmutableEvidence, unsupportedEvidenceFormatError, } from "../../domain/evidenceValidation.js";
import { isUnsupportedEvidenceFormat } from "../../domain/evidenceFormat.js";
import { EvidenceFileError } from "../../domain/evidenceErrors.js";
import { invalidAnalysisInputValue, projectInputIssuesBounded, } from "../../domain/inputIssueProjection.js";
import { readJsonFile } from "../JsonFiles.js";
import { evidenceFileEnvelopeKind, snapshotWrongEvidenceKind, } from "../EvidenceFileEnvelope.js";
const ANALYSIS_VIEW_SOURCE = {
    operation: INSPECT_ANALYSIS_VIEW_OPERATION,
    path: ["source"],
};
const evidenceIdField = (site) => [...site.path, "evidence_id"].join(".");
const selectionError = (site, message, remediationAction) => invalidAnalysisInputValue(site.operation, [...site.path, "evidence_id"], message, { conformsToInputContract: true, remediationAction });
const RECORD_REFERENCE_PREVIEW_BYTES = 2048;
const selectBundleRecord = (records, path, evidenceId, site) => {
    const only = records[0];
    if (only === undefined)
        return err(selectionError(site, `Evidence bundle ${path} holds no records.`, "Select an Evidence file or bundle that holds a record."));
    if (evidenceId !== undefined) {
        const selected = records.find((record) => record.evidence_id === evidenceId);
        return selected === undefined
            ? err(selectionError(site, `Evidence bundle ${path} holds no record ${evidenceId}. It holds ${listRecordIds(records)}.`, `Retry with ${evidenceIdField(site)} set to one of the listed records.`))
            : ok(selected);
    }
    if (records.length > 1)
        return err(selectionError(site, `Evidence bundle ${path} holds ${String(records.length)} records; select one with ${evidenceIdField(site)}. It holds ${listRecordIds(records)}.`, `Retry with ${evidenceIdField(site)} set to one of the listed records.`));
    return ok(only);
};
const listRecordIds = (records) => {
    const labels = [];
    let remaining = RECORD_REFERENCE_PREVIEW_BYTES;
    const append = (label) => {
        const separator = labels.length === 0 ? "" : ", ";
        const size = jsonStringByteLength(separator + label, remaining);
        if (size > remaining)
            return false;
        labels.push(label);
        remaining -= size;
        return true;
    };
    for (const record of records) {
        if (record.operation.length <= remaining &&
            append(`${record.evidence_id} (${record.operation})`))
            continue;
        if (!append(`${record.evidence_id} (operation omitted)`))
            break;
    }
    const omitted = records.length - labels.length;
    const listed = labels.join(", ");
    return omitted > 0 ? `${listed} and ${String(omitted)} more` : listed;
};
const EVIDENCE_CONTENT_ISSUE_BUDGET_BYTES = 65_536;
const boundedContentIssues = (issues, input) => {
    const bounded = projectInputIssuesBounded(issues, input, EVIDENCE_CONTENT_ISSUE_BUDGET_BYTES);
    if (bounded.omittedIssueCount === 0)
        return bounded.issues;
    return [
        ...bounded.issues,
        {
            path: [],
            reason: "invalid_value",
            message: `${String(bounded.omittedIssueCount)} of ${String(issues.length)} validator issues were omitted because they do not fit the response budget; repair the reported fields and retry.`,
        },
    ];
};
export const readEvidenceFileSource = async (path, options = {}, evidenceId, site = ANALYSIS_VIEW_SOURCE) => {
    const { signal, resources } = options;
    const { operation } = site;
    const resolveSelected = site.resolveSelected ?? ((selected) => ok(selected));
    if (signal?.aborted)
        return err(cancelledBy(operation, signal));
    const loaded = await readJsonFile(path, signal, resources, operation);
    if (!loaded.ok)
        return loaded;
    if (signal?.aborted)
        return err(cancelledBy(operation, signal));
    const value = loaded.value;
    const kind = evidenceFileEnvelopeKind(value);
    if (kind === "analysis-snapshot")
        return err(snapshotWrongEvidenceKind(path, operation, "record-or-bundle"));
    if (kind === "evidence-bundle") {
        const bundle = authenticateEvidenceBundleValue(value, path, {
            operation,
            immutable: true,
        });
        if (!bundle.ok)
            return bundle;
        const selected = selectBundleRecord(bundle.value.records, path, evidenceId, site);
        if (!selected.ok)
            return selected;
        const resolved = await resolveSelected(selected.value, (id) => bundle.value.records.find((record) => record.evidence_id === id));
        if (!resolved.ok)
            return resolved;
        if (signal?.aborted)
            return err(cancelledBy(operation, signal));
        return resolved;
    }
    const headroom = requireAuthenticationHeadroom(value, {
        operation,
        path,
        description: "Insufficient heap headroom to authenticate the Evidence file",
    });
    if (!headroom.ok)
        return headroom;
    const parsed = safeParseImmutableEvidence(value);
    if (!parsed.ok)
        return err(isUnsupportedEvidenceFormat(parsed.error)
            ? unsupportedEvidenceFormatError(parsed.error)
            : new EvidenceFileError("read", "wrong-kind", {
                path,
                cause: parsed.error,
                contentIssues: boundedContentIssues(parsed.error.issues, value),
                userMessage: "The selected file does not contain valid Evidence. Repair or recreate the file and try again.",
            }));
    if (evidenceId !== undefined && parsed.value.evidence_id !== evidenceId)
        return err(selectionError(site, `Evidence file ${path} holds ${parsed.value.evidence_id}, not selected record ${evidenceId}.`, `Retry with ${evidenceIdField(site)} set to ${parsed.value.evidence_id}, or omit it.`));
    const resolved = await resolveSelected(parsed.value, (id) => parsed.value.evidence_id === id ? parsed.value : undefined);
    if (!resolved.ok)
        return resolved;
    if (signal?.aborted)
        return err(cancelledBy(operation, signal));
    return resolved;
};
