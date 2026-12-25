import { jsonValueValidationIssue } from "../domain/jsonValue.js";
import { analysisErrorWithCleanupDependencies } from "../domain/analysisErrorCleanup.js";
import { requireAuthenticationHeadroom } from "./JsonAuthenticationHeadroom.js";
import { absoluteCallerPath } from "../filesystem/callerPath.js";
import { describeValidationFailure } from "../domain/validationFailure.js";
import { safeParseImmutableEvidenceBundle, safeParseEvidenceBundle, isImmutableEvidenceBundle, } from "../domain/evidenceBundle.js";
import { EvidenceFileError, EvidenceIntegrityError, } from "../domain/evidenceErrors.js";
import { err, ok } from "../domain/result.js";
import { AnalysisCancelledError, cancelledBy, } from "../domain/analysisErrorCore.js";
import { safeParseProcessCapture } from "../domain/process/processCaptureParsing.js";
import { bufferedJsonParts, canonicalJsonParts, } from "../domain/jsonSerialization.js";
import { evidenceFileEnvelopeKind, snapshotWrongEvidenceKind, } from "./EvidenceFileEnvelope.js";
import { readJsonFile } from "./JsonFiles.js";
import { writeTextParts, } from "../resources/index.js";
export const evidenceBundleExportReceipt = (bundle, published) => ({
    path: published.path,
    bytes: published.bytes,
    records: bundle.records.length,
    unknowns: bundle.unknowns.length,
});
export const evidenceBundleExportResult = (bundle, written) => written.ok ? ok(evidenceBundleExportReceipt(bundle, written.value)) : written;
export const readEvidenceBundle = (path, signal, resources, operation = "import_evidence_bundle") => readBundle(path, false, signal, resources, operation);
export const readImmutableEvidenceBundle = (path, signal, resources, operation = "import_evidence_bundle") => readBundle(path, true, signal, resources, operation);
export const readComparisonEvidenceBundles = async (leftPath, rightPath, signal, resources, operation = "compare_bundles") => {
    const [left, right] = await Promise.all([
        readImmutableEvidenceBundle(leftPath, signal, resources, operation),
        readImmutableEvidenceBundle(rightPath, signal, resources, operation),
    ]);
    if (!left.ok) {
        if (!right.ok && right.error.cleanupIncomplete)
            return err(analysisErrorWithCleanupDependencies(left.error, right.error, operation));
        return left;
    }
    if (!right.ok)
        return right;
    return ok({ left: left.value, right: right.value });
};
const readBundle = async (path, immutable, signal, resources, operation = "import_evidence_bundle") => {
    if (signal?.aborted)
        return err(cancelledBy(operation, signal));
    const loaded = await readJsonFile(path, signal, resources, operation);
    if (!loaded.ok)
        return loaded;
    if (signal?.aborted)
        return err(cancelledBy(operation, signal));
    if (evidenceFileEnvelopeKind(loaded.value) === "analysis-snapshot")
        return err(snapshotWrongEvidenceKind(path, operation, "bundle"));
    return authenticateEvidenceBundleValue(loaded.value, path, {
        operation,
        immutable,
    });
};
export const authenticateEvidenceBundleValue = (value, path, options) => {
    const { operation } = options;
    const headroom = requireAuthenticationHeadroom(value, {
        operation,
        path: absoluteCallerPath(path),
        description: "Insufficient heap headroom to authenticate the Evidence bundle",
    });
    if (!headroom.ok)
        return headroom;
    const parsed = options.immutable === true
        ? safeParseImmutableEvidenceBundle(value)
        : safeParseEvidenceBundle(value);
    if (!parsed.ok) {
        const failure = parsed.error;
        if (failure.kind === "single-record")
            return err(new EvidenceFileError("read", "wrong-kind", {
                path: absoluteCallerPath(path),
                cause: failure.cause,
                detectedKind: "evidence-record",
                userMessage: failure.message,
            }));
        return err(new EvidenceIntegrityError("Evidence bundle validation failed", {
            cause: failure.cause,
            userMessage: failure.message,
        }));
    }
    return validateBundlePayloads(parsed.value, path, operation);
};
const validateBundlePayloads = (bundle, path, operation) => {
    for (const record of bundle.records) {
        if (record.predicate_type !== "rea.process-capture")
            continue;
        const headroom = requireAuthenticationHeadroom(record.normalized_result, {
            operation,
            path: absoluteCallerPath(path),
            description: `Insufficient heap headroom to validate process capture ${record.evidence_id} in the Evidence bundle`,
        });
        if (!headroom.ok)
            return headroom;
        const parsedCapture = safeParseProcessCapture(record.normalized_result);
        if (!parsedCapture.success) {
            return err(new EvidenceIntegrityError("Evidence bundle validation failed", {
                cause: parsedCapture.error,
                userMessage: `Process capture record ${record.evidence_id} has an invalid normalized_result (${describeValidationFailure(parsedCapture.error)}). Recreate or re-export the bundle, then try again.`,
            }));
        }
    }
    return ok(bundle);
};
export const writeEvidenceBundle = async (bundle, path, overwrite, resources, signal, operation = "export_evidence_bundle", recovery) => {
    if (signal?.aborted === true)
        return err(cancelledBy(operation, signal));
    if (!isImmutableEvidenceBundle(bundle)) {
        const issue = jsonValueValidationIssue(bundle);
        if (issue !== undefined)
            return err(new EvidenceIntegrityError("Evidence checkpoint is not ordinary JSON", {
                userMessage: issue,
            }));
        const headroom = requireAuthenticationHeadroom(bundle, {
            operation,
            path: absoluteCallerPath(path),
            description: "Insufficient heap headroom to authenticate the Evidence checkpoint",
        });
        if (!headroom.ok)
            return headroom;
    }
    const checked = safeParseEvidenceBundle(bundle);
    if (!checked.ok) {
        return err(new EvidenceIntegrityError("Evidence bundle validation failed", {
            cause: checked.error.cause,
        }));
    }
    const validated = validateBundlePayloads(checked.value, path, operation);
    if (!validated.ok)
        return validated;
    return writeTextParts(bufferedJsonParts(canonicalJsonParts(validated.value)), path, overwrite, resources, signal === undefined ? undefined : { signal, operation }, recovery);
};
