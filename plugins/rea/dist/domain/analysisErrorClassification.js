import { AnalysisCapabilityUnavailableError, AnalysisResourceConstraintError, AnalysisTargetFailureError, } from "./analysisErrorCore.js";
import { TARGET_FAILURE_KINDS, TARGET_FAILURE_PROJECTIONS, targetFailureRetryClass, } from "./targetFailure.js";
import { domainErrorTag, } from "./analysisErrorBase.js";
import { ArtifactOperationError, integrityCheckMeansChanged, } from "./artifactOperationError.js";
import { BrowserObservationError } from "./browserObservationError.js";
import { BinaryTargetError, } from "./configurationErrors.js";
import { EvidenceFileError, EvidenceReferenceError, ResourceSnapshotMismatchError, } from "./evidenceErrors.js";
import { ProviderSelectionError, } from "./providerSelectionError.js";
import { UnknownRegistryError } from "./unknownRegistryError.js";
const classified = (code, category, retry) => ({ code, category, retry });
const STATIC_ERROR_CLASSIFICATIONS = {
    AnalysisProtocolError: classified("unreadable_output", "execution_failure", "never"),
    AnalysisOutputError: classified("unreadable_output", "execution_failure", "never"),
    AnalysisInputError: classified("invalid_request", "invalid_input", "change_first"),
    AnalysisAccessDeniedError: classified("access_denied", "unavailable", "change_first"),
    AnalysisArtifactChangedError: classified("artifact_changed", "integrity_mismatch", "same_call"),
    AnalysisCapabilityUnavailableError: classified("capability_unavailable", "unsupported_provider", "never"),
    AnalysisCancelledError: classified("cancelled", "cancelled", "same_call"),
    AnalysisTimeoutError: classified("provider_timeout", "timeout", "same_call"),
    AnalysisResourceConstraintError: classified("resource_constraint", "resource_constraint", "change_first"),
    ConfigurationError: classified("configuration_invalid", "invalid_input", "change_first"),
    NoBinaryOpenError: classified("target_unavailable", "unavailable", "change_first"),
    EvidenceIntegrityError: classified("evidence_integrity_mismatch", "integrity_mismatch", "never"),
    ProviderAdapterError: classified("execution_failure", "execution_failure", "never"),
};
const availableLaterCapability = (retry) => classified("capability_unavailable", "unavailable", retry);
const kindClassification = (kind) => {
    const { code, category, retryClass } = TARGET_FAILURE_PROJECTIONS[kind];
    return { code, category, retry: retryClass };
};
const ARTIFACT_ADMISSION_LIMIT = classified("resource_constraint", "resource_constraint", "change_first");
const ARTIFACT_OPERATION_CLASSIFICATIONS = {
    cancelled: classified("cancelled", "cancelled", "same_call"),
    integrity: classified("artifact_operation_failed", "integrity_mismatch", "never"),
    limit: classified("partial", "partial", "change_first"),
    path: classified("artifact_operation_failed", "execution_failure", "never"),
    unavailable: classified("artifact_operation_failed", "unavailable", "change_first"),
    io: classified("artifact_operation_failed", "execution_failure", "never"),
};
const ARTIFACT_IDENTITY_MISMATCH = classified("artifact_integrity_mismatch", "integrity_mismatch", "never");
const ARTIFACT_ADMITTED_IDENTITY_STALE = classified("artifact_operation_failed", "integrity_mismatch", "change_first");
const EVIDENCE_FILE_CLASSIFICATIONS = {
    "not-file": classified("invalid_request", "invalid_input", "change_first"),
    exists: classified("invalid_request", "invalid_input", "change_first"),
    "destination-changed": classified("invalid_request", "invalid_input", "change_first"),
    "wrong-kind": classified("invalid_request", "invalid_input", "change_first"),
    missing: classified("invalid_request", "invalid_input", "change_first"),
    "symlink-traversal": classified("invalid_request", "invalid_input", "change_first"),
    "invalid-json": classified("evidence_integrity_mismatch", "execution_failure", "never"),
    "path-limit": classified("resource_constraint", "resource_constraint", "change_first"),
    "storage-limit": classified("resource_constraint", "resource_constraint", "change_first"),
    "hardlink-publication-refused": classified("resource_constraint", "resource_constraint", "change_first"),
    io: classified("execution_failure", "execution_failure", "never"),
};
const UNKNOWN_REGISTRY_CLASSIFICATIONS = {
    "not-found": classified("invalid_request", "invalid_input", "change_first"),
    "already-exists": classified("invalid_request", "invalid_input", "change_first"),
    "revision-conflict": classified("revision_conflict", "execution_failure", "change_first"),
    "invalid-transition": classified("execution_failure", "execution_failure", "change_first"),
    integrity: classified("evidence_integrity_mismatch", "execution_failure", "never"),
    constraint: classified("invalid_request", "invalid_input", "change_first"),
};
const PROVIDER_SELECTION_CLASSIFICATIONS = {
    unknown_provider: classified("capability_unavailable", "unsupported_provider", "change_first"),
    provider_unavailable: classified("provider_unavailable", "unavailable", "same_call"),
    target_unsupported: classified("capability_unavailable", "unsupported_provider", "never"),
    ambiguous: classified("capability_unavailable", "unsupported_provider", "change_first"),
    invalid_options: classified("capability_unavailable", "unsupported_provider", "change_first"),
};
const unavailableBinaryTarget = (category) => classified("target_unavailable", category, "change_first");
const BINARY_TARGET_CLASSIFICATIONS = {
    unconstrained: unavailableBinaryTarget("unavailable"),
    directory_requires_file: unavailableBinaryTarget("unavailable"),
    wasm_requires_static_inspection: unavailableBinaryTarget("unsupported_target"),
    file_format_rejected: unavailableBinaryTarget("unsupported_target"),
    target_in_use: classified("target_unavailable", "unavailable", "same_call"),
    load_selection_rejected: classified("invalid_request", "invalid_input", "change_first"),
    bundle_type_unsupported: unavailableBinaryTarget("unsupported_target"),
    bundle_info_plist_decode_budget_exceeded: unavailableBinaryTarget("unavailable"),
    bundle_info_plist_missing: unavailableBinaryTarget("unavailable"),
    bundle_layout_ambiguous: unavailableBinaryTarget("unavailable"),
    bundle_executable_undeclared: unavailableBinaryTarget("unavailable"),
    bundle_program_missing: unavailableBinaryTarget("unavailable"),
    bundle_current_version_missing: unavailableBinaryTarget("unavailable"),
    bundle_path_escapes: unavailableBinaryTarget("unavailable"),
};
const binaryTargetClassification = (constraint, readPermissionDenied) => {
    const base = BINARY_TARGET_CLASSIFICATIONS[constraint];
    return readPermissionDenied && constraint !== "load_selection_rejected"
        ? { ...base, code: "access_denied" }
        : base;
};
const BROWSER_OBSERVATION_CLASSIFICATIONS = {
    endpoint_unreachable: classified("provider_unavailable", "unavailable", "same_call"),
    invalid_endpoint_response: classified("unreadable_output", "execution_failure", "never"),
    target_not_found: classified("target_unavailable", "unavailable", "change_first"),
    target_not_allowed: classified("target_unavailable", "unavailable", "change_first"),
    application_already_running: classified("target_unavailable", "unavailable", "change_first"),
    service_worker_blocked: classified("target_unavailable", "unavailable", "change_first"),
    target_changed: classified("target_unavailable", "unavailable", "change_first"),
    target_session_detached: classified("target_unavailable", "unavailable", "change_first"),
    protocol_error: classified("unreadable_output", "execution_failure", "never"),
    disconnected: classified("provider_unavailable", "unavailable", "same_call"),
    payload_limit: classified("partial", "partial", "change_first"),
    window_not_found: classified("unreadable_output", "execution_failure", "never"),
    window_metadata_missing: classified("unreadable_output", "execution_failure", "never"),
    process_ownership_unavailable: classified("unreadable_output", "execution_failure", "never"),
    cleanup_failed: classified("execution_failure", "execution_failure", "never"),
    cancelled: classified("cancelled", "cancelled", "same_call"),
    timeout: classified("provider_timeout", "timeout", "same_call"),
};
const RESOURCE_SNAPSHOT_NOT_APPLICABLE = classified("invalid_request", "invalid_input", "change_first");
const EVIDENCE_REFERENCE_MISSING = classified("invalid_request", "invalid_input", "change_first");
const CANCELLED = classified("cancelled", "cancelled", "same_call");
const PROCESS_CAPTURE_FAILED = classified("process_capture_failed", "execution_failure", "never");
const staticClassification = (error) => {
    const tag = domainErrorTag(error);
    if (tag === undefined)
        throw new TypeError(`Unpresented provider error: ${error._tag}`);
    switch (tag) {
        case "AnalysisTargetFailureError":
        case "ArtifactOperationError":
        case "BinaryTargetError":
        case "BrowserObservationError":
        case "EvidenceFileError":
        case "ProcessCaptureError":
        case "ProviderSelectionError":
        case "UnknownRegistryError":
            throw new TypeError(`Unhandled specialized analysis error: ${tag}`);
        default:
            return STATIC_ERROR_CLASSIFICATIONS[tag];
    }
};
export const classifyAnalysisError = (error) => {
    const owned = error.ownPresentation();
    if (owned !== undefined)
        return { code: owned.code, category: owned.category, retry: owned.retry };
    if (error instanceof AnalysisCapabilityUnavailableError &&
        error.retry !== "never")
        return availableLaterCapability(error.retry);
    if (error instanceof AnalysisTargetFailureError)
        return {
            ...kindClassification(error.failure.kind),
            retry: targetFailureRetryClass(error.failure),
        };
    if (error instanceof ProviderSelectionError)
        return PROVIDER_SELECTION_CLASSIFICATIONS[error.reason];
    if (error instanceof BrowserObservationError)
        return error.userCategory === "cancelled"
            ? CANCELLED
            : BROWSER_OBSERVATION_CLASSIFICATIONS[error.reason];
    if (error instanceof ArtifactOperationError) {
        const admission = (classification) => error.reason === "limit" ? ARTIFACT_ADMISSION_LIMIT : classification;
        if (error.reason !== "integrity" && error.fixedAllowance !== undefined)
            return {
                ...admission(ARTIFACT_OPERATION_CLASSIFICATIONS[error.reason]),
                retry: "never",
            };
        if (error.readerLimit !== undefined && error.reason !== "integrity")
            return {
                ...admission(ARTIFACT_OPERATION_CLASSIFICATIONS[error.reason]),
                retry: error.readerLimit.can_increase ? "change_first" : "never",
            };
        if (error.reason !== "integrity")
            return ARTIFACT_OPERATION_CLASSIFICATIONS[error.reason];
        if (error.artifactDetails !== undefined)
            return ARTIFACT_IDENTITY_MISMATCH;
        if (error.integrityCheck === "admitted-identity")
            return ARTIFACT_ADMITTED_IDENTITY_STALE;
        return integrityCheckMeansChanged(error.integrityCheck)
            ? kindClassification("changed")
            : ARTIFACT_OPERATION_CLASSIFICATIONS.integrity;
    }
    if (error instanceof BinaryTargetError)
        return binaryTargetClassification(error.constraint ?? "unconstrained", error.systemCode !== undefined);
    if (error instanceof EvidenceFileError) {
        const classification = EVIDENCE_FILE_CLASSIFICATIONS[error.fileFailure.reason];
        return error.fileFailure.reason === "hardlink-publication-refused"
            ? { ...classification, retry: error.fileFailure.recovery.retry }
            : classification;
    }
    if (error instanceof ResourceSnapshotMismatchError)
        return RESOURCE_SNAPSHOT_NOT_APPLICABLE;
    if (error instanceof EvidenceReferenceError && error.reason === "missing")
        return EVIDENCE_REFERENCE_MISSING;
    if (error instanceof UnknownRegistryError)
        return UNKNOWN_REGISTRY_CLASSIFICATIONS[error.reason];
    if (error._tag === "ProcessCaptureError")
        return error.userCategory === "cancelled"
            ? CANCELLED
            : "retryable" in error && error.retryable === true
                ? { ...PROCESS_CAPTURE_FAILED, retry: "same_call" }
                : PROCESS_CAPTURE_FAILED;
    if (error instanceof AnalysisResourceConstraintError)
        return {
            ...STATIC_ERROR_CLASSIFICATIONS.AnalysisResourceConstraintError,
            retry: resourceConstraintRetry(error),
        };
    return staticClassification(error);
};
const resourceConstraintRetry = (error) => (error.retryable ?? error.resource === "capacity")
    ? "same_call"
    : error.fixedAllowance === undefined
        ? "change_first"
        : "never";
export const catalogueRow = (tag, discriminant, classification) => ({
    tag,
    discriminant,
    ...classification,
    retryableByDefault: classification.retry === "same_call",
});
const reasonRows = (tag, table) => Object.entries(table).map(([reason, classification]) => catalogueRow(tag, `reason=${reason}`, classification));
export const analysisErrorCatalogue = () => [
    ...Object.entries(STATIC_ERROR_CLASSIFICATIONS).map(([tag, classification]) => catalogueRow(tag, "", classification)),
    catalogueRow("AnalysisCapabilityUnavailableError", "retry=same_call", availableLaterCapability("same_call")),
    catalogueRow("AnalysisCapabilityUnavailableError", "retry=change_first", availableLaterCapability("change_first")),
    ...TARGET_FAILURE_KINDS.map((kind) => catalogueRow("AnalysisTargetFailureError", `kind=${kind}`, kindClassification(kind))),
    ...reasonRows("ArtifactOperationError", ARTIFACT_OPERATION_CLASSIFICATIONS),
    catalogueRow("ArtifactOperationError", "reason=limit; reader limit that can be raised", ARTIFACT_ADMISSION_LIMIT),
    catalogueRow("ArtifactOperationError", "reason=limit; reader limit already at its maximum", { ...ARTIFACT_ADMISSION_LIMIT, retry: "never" }),
    catalogueRow("ArtifactOperationError", "reason=integrity; artifact identity reported", ARTIFACT_IDENTITY_MISMATCH),
    catalogueRow("ArtifactOperationError", "reason=limit; release-fixed allowance", { ...ARTIFACT_ADMISSION_LIMIT, retry: "never" }),
    catalogueRow("ArtifactOperationError", "reason=integrity; the session's admitted identity no longer matches", ARTIFACT_ADMITTED_IDENTITY_STALE),
    catalogueRow("ArtifactOperationError", "reason=integrity; target changed during the read", kindClassification("changed")),
    ...Object.keys(BINARY_TARGET_CLASSIFICATIONS).flatMap((key) => {
        const constraint = key;
        const allowed = binaryTargetClassification(constraint, false);
        const denied = binaryTargetClassification(constraint, true);
        return [
            catalogueRow("BinaryTargetError", `constraint=${constraint}`, allowed),
            ...(denied.code === allowed.code
                ? []
                : [
                    catalogueRow("BinaryTargetError", `constraint=${constraint}; read permission denied`, denied),
                ]),
        ];
    }),
    ...reasonRows("BrowserObservationError", BROWSER_OBSERVATION_CLASSIFICATIONS),
    catalogueRow("BrowserObservationError", "caused by cancellation", CANCELLED),
    ...reasonRows("EvidenceFileError", EVIDENCE_FILE_CLASSIFICATIONS),
    catalogueRow("EvidenceIntegrityError", "analysis snapshot selected for a resource-only session", RESOURCE_SNAPSHOT_NOT_APPLICABLE),
    catalogueRow("EvidenceIntegrityError", "referenced Evidence missing from this session", EVIDENCE_REFERENCE_MISSING),
    catalogueRow("ProcessCaptureError", "", PROCESS_CAPTURE_FAILED),
    catalogueRow("ProcessCaptureError", "caused by cancellation", CANCELLED),
    ...reasonRows("ProviderSelectionError", PROVIDER_SELECTION_CLASSIFICATIONS),
    ...reasonRows("UnknownRegistryError", UNKNOWN_REGISTRY_CLASSIFICATIONS),
];
