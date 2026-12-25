import { systemCodeFromError } from "../../kernel/reportedSystemCode.js";
import { isAbsolute } from "node:path";
import { getHeapStatistics } from "node:v8";
import { AnalysisError } from "../../domain/analysisErrorBase.js";
import { analysisErrorWithCleanupDependencies } from "../../domain/analysisErrorCleanup.js";
import { AnalysisAccessDeniedError, AnalysisInputError, AnalysisOutputError, AnalysisResourceConstraintError, measuredHeapConstraint, cancelledBy, } from "../../domain/analysisErrorCore.js";
import { evidenceFileBytes } from "./environmentEvidenceBytes.js";
import { err, ok } from "../../domain/result.js";
import { RegularFileChangedError } from "../../filesystem/RegularFile.js";
import { bindArtifactFileCleanup, ArtifactFileCleanupFailure, AnalysisCleanupLease, ArtifactResourceScope, ArtifactReaderFailure, } from "../../resources/index.js";
import { RegularFileCleanupFailure } from "../../filesystem/OwnedRegularFile.js";
import { BundleFileHostFailure, bundleTarballDigest, changedArtifact, packageTarballRefusal, withBundleTarball, writeEnvironmentBundle, } from "./environmentBundleWrite.js";
import { sealOwnedJsonInput } from "../OwnedJsonInput.js";
import { nativeJsonParseRequiredBytes } from "../JsonInputFile.js";
import { readRegularFile } from "../../process/RegularFileRead.js";
import { JSON_INPUT_RESOURCE_REMEDIATION, parseUtf8Json, } from "../Utf8JsonInput.js";
import { ENVIRONMENT_EXPORT_OPERATION, planEnvironmentBundle, } from "./environmentBundle.js";
import { prepareServedState } from "./environmentState.js";
const inputError = (operation, issue, userMessage) => new AnalysisInputError(operation, { userMessage }, [issue]);
const hostWriteFailure = (directory) => ({
    userMessage: `Writing the environment bundle to ${directory} failed on the host; the details name the cause and, when it failed on one bundle file, that file.`,
    remediationAction: `Resolve the reported host failure (for example, choose a shorter destination path or free disk space). Inspect ${directory} and remove any partial output this export wrote before retrying, since a retry refuses a non-empty directory.`,
    diagnostics: { output_directory: directory },
});
const hostReadFailure = (source, directory) => ({
    userMessage: `Reading ${source} failed on the host while writing the environment bundle to ${directory}; the details name the cause.`,
    remediationAction: `Resolve the reported host failure reading ${source}. Inspect ${directory} and remove any partial output this export wrote before retrying, since a retry refuses a non-empty directory.`,
    diagnostics: { output_directory: directory },
});
const hostSystemError = (cause) => {
    const seen = new Set([cause]);
    let current = cause.cause;
    while (current instanceof Error && !seen.has(current)) {
        if (systemCodeFromError(current) !== undefined)
            return current;
        seen.add(current);
        current = current.cause;
    }
    return undefined;
};
const accessDeniedError = (cause, path, diagnostics, access = "read", operation = ENVIRONMENT_EXPORT_OPERATION) => {
    const seen = new Set();
    let current = cause;
    while (current instanceof Error && !seen.has(current)) {
        seen.add(current);
        if (current instanceof BundleFileHostFailure)
            access = current.operation === "reading" ? "read" : "write";
        const code = systemCodeFromError(current);
        if (code === "EACCES" || code === "EPERM") {
            const options = {
                cause,
                ...(cause instanceof ArtifactReaderFailure &&
                    cause.partialObservation !== undefined
                    ? { partialObservation: cause.partialObservation }
                    : {}),
                ...(diagnostics === undefined ? {} : { diagnostics }),
                ...(cause instanceof ArtifactReaderFailure &&
                    cause.cleanup !== undefined
                    ? { cleanup: cause.cleanup }
                    : {}),
            };
            const error = access === "read"
                ? new AnalysisAccessDeniedError(operation, path, code, options)
                : new AnalysisOutputError(operation, `Host filesystem permissions denied write access: ${path}`, {
                    ...options,
                    userMessage: `Host filesystem permissions denied writing the environment bundle at ${path}.`,
                    remediationAction: "Check write access or select a writable destination. Inspect the output directory for partial output before retrying; export refuses a non-empty directory.",
                    diagnostics: {
                        ...diagnostics,
                        path,
                        system_code: code,
                        boundary: "filesystem-write",
                    },
                });
            bindArtifactFileCleanup(cause, error);
            return error;
        }
        current = current.cause;
    }
    return undefined;
};
const hostFailurePath = (cause) => {
    const seen = new Set();
    let current = cause;
    while (current instanceof Error && !seen.has(current)) {
        seen.add(current);
        if (current instanceof BundleFileHostFailure)
            return current.path;
        const path = Reflect.get(current, "path");
        if (systemCodeFromError(current) !== undefined && typeof path === "string")
            return isAbsolute(path) ? path : undefined;
        current = current.cause;
    }
    return undefined;
};
const NOT_A_FILE_CODES = new Set([
    "ENOENT",
    "EISDIR",
    "ENOTFILE",
    "ENOTDIR",
    "ENAMETOOLONG",
]);
const headroomRefusal = (operation, path, inputBytes) => {
    const heap = getHeapStatistics();
    const requiredBytes = nativeJsonParseRequiredBytes(inputBytes, true);
    return requiredBytes <= heap.total_available_size
        ? undefined
        : measuredHeapConstraint(operation, "Insufficient heap headroom to read, parse and seal the complete JSON file", {
            input_path: path,
            input_file_bytes: inputBytes,
            required_heap_bytes: requiredBytes,
            available_heap_bytes: heap.total_available_size,
            heap_size_limit_bytes: heap.heap_size_limit,
        }, JSON_INPUT_RESOURCE_REMEDIATION);
};
export const environmentExportEvidenceFile = async (role, path, evidence, operation = ENVIRONMENT_EXPORT_OPERATION) => {
    try {
        const bytes = evidenceFileBytes(evidence, (size) => {
            const refused = headroomRefusal(operation, path, size);
            if (refused !== undefined)
                throw refused;
        });
        return await environmentExportFile(role, path, bytes, { operation });
    }
    catch (cause) {
        if (cause instanceof AnalysisResourceConstraintError)
            return err(cause);
        throw cause;
    }
};
export const environmentExportFile = async (role, path, bytes, context = {}) => {
    const operation = context.operation ?? ENVIRONMENT_EXPORT_OPERATION;
    const refusal = headroomRefusal(operation, path, bytes.length);
    if (refusal !== undefined)
        return err(refusal);
    let parsed;
    try {
        parsed = parseUtf8Json(bytes, operation, path);
    }
    catch (cause) {
        if (cause instanceof AnalysisResourceConstraintError)
            return err(cause);
        throw cause;
    }
    if (!parsed.ok)
        return err(inputError(operation, {
            path: context.fieldPath ?? [role],
            reason: "invalid_format",
            expected: "JSON",
            message: parsed.error,
        }, `${path} is not valid JSON: ${parsed.error}`));
    const snapshot = await sealOwnedJsonInput(parsed.value, operation);
    if (!snapshot.ok)
        return snapshot;
    return ok({ path, bytes, value: snapshot.value });
};
export const readEnvironmentExportFile = async (role, path, operation = ENVIRONMENT_EXPORT_OPERATION, fieldPath) => {
    const resources = new ArtifactResourceScope();
    let bytes;
    try {
        bytes = await readRegularFile(path, {
            resources,
            admit: (state) => {
                const refused = headroomRefusal(operation, path, state.size);
                if (refused !== undefined)
                    throw refused;
            },
        });
    }
    catch (cause) {
        if (cause instanceof RegularFileCleanupFailure) {
            const failure = new ArtifactFileCleanupFailure(cause, AnalysisCleanupLease.forCloseOwner(cause.owner, path));
            const cleanup = new AnalysisOutputError(operation, `Could not confirm closing the ${role} input file.`, {
                cause: failure,
                cleanup: failure.cleanup,
                diagnostics: { input_path: path, input_role: role },
            });
            bindArtifactFileCleanup(failure, cleanup);
            const primary = cause.outcome.kind === "failed" ? cause.outcome.cause : undefined;
            return err(primary instanceof AnalysisError
                ? analysisErrorWithCleanupDependencies(primary, cleanup, operation)
                : cleanup);
        }
        if (cause instanceof AnalysisResourceConstraintError)
            return err(cause);
        if (cause instanceof RegularFileChangedError)
            return err(inputError(operation, {
                path: fieldPath ?? [role],
                reason: "invalid_value",
                expected: "one stable regular file snapshot",
                message: `The ${role} file changed while it was read.`,
            }, `${path} changed while being read; retry with stable input files.`));
        if (NOT_A_FILE_CODES.has(systemCodeFromError(cause) ?? ""))
            return err(inputError(operation, {
                path: fieldPath ?? [role],
                reason: "invalid_value",
                message: fieldPath === undefined
                    ? `The ${role} argument must be a readable file path; inline JSON cannot be exported.`
                    : "The selected source path must be a readable regular file.",
            }, `${path} could not be read as the ${role} file.`));
        const denied = accessDeniedError(cause, path, undefined, "read", operation);
        if (denied !== undefined)
            return err(denied);
        throw cause;
    }
    return environmentExportFile(role, path, bytes, { operation, fieldPath });
};
export const readEnvironmentExportInputs = async (manifestPath, evidencePath) => {
    const manifest = await readEnvironmentExportFile("manifest", manifestPath);
    if (!manifest.ok)
        return manifest;
    const evidence = await readEnvironmentExportFile("evidence", evidencePath);
    if (!evidence.ok)
        return evidence;
    return ok({ manifest: manifest.value, evidence: evidence.value });
};
const readerFailureError = (cause, directory) => {
    const host = hostSystemError(cause);
    const publication = cause.partialObservation;
    const published = publication !== undefined &&
        "kind" in publication &&
        publication.kind === "environment-bundle-publication";
    const error = new AnalysisOutputError(ENVIRONMENT_EXPORT_OPERATION, host === undefined ? cause.message : `${cause.message}: ${host.message}`, {
        cause,
        ...(cause.partialObservation === undefined
            ? {}
            : { partialObservation: cause.partialObservation }),
        ...(cause.cleanup !== undefined
            ? { cleanup: cause.cleanup }
            : directory === undefined
                ? {}
                : published
                    ? {
                        userMessage: `The bundle was published to ${directory}, but a later operation failed: ${cause.message}`,
                        remediationAction: "Inspect the published bundle and resolve the reported failure before using or replacing it.",
                        diagnostics: { output_directory: directory },
                    }
                    : host === undefined
                        ? { diagnostics: { output_directory: directory } }
                        : hostWriteFailure(directory)),
    });
    bindArtifactFileCleanup(cause, error);
    return error;
};
export const packageTarballBytes = async (path, operation, signal) => {
    try {
        return ok(await withBundleTarball(path, async (tarball) => {
            await bundleTarballDigest(tarball, signal);
            return tarball.size;
        }, signal));
    }
    catch (cause) {
        if (signal?.aborted === true && cause === signal.reason)
            return err(cancelledBy(operation, signal));
        if (signal?.aborted === true &&
            cause instanceof ArtifactFileCleanupFailure &&
            cause.cancellation !== undefined &&
            Object.is(cause.cancellation.reason, signal.reason)) {
            const cancellation = cancelledBy(operation, signal, {
                cleanup: cause.cleanup,
            }).retainSecondaryFailure(readerFailureError(cause, undefined));
            bindArtifactFileCleanup(cause, cancellation);
            return err(cancellation);
        }
        if (cause instanceof AnalysisError)
            return err(cause);
        if (cause instanceof RegularFileChangedError)
            return err(changedArtifact(cause));
        if (cause instanceof ArtifactReaderFailure)
            return err(readerFailureError(cause, undefined));
        if (cause instanceof BundleFileHostFailure)
            return err(packageTarballRefusal(path, cause));
        if (systemCodeFromError(cause) !== undefined)
            return err(packageTarballRefusal(path, cause));
        throw cause;
    }
};
export const exportEnvironmentBundle = async (input) => {
    const plan = await planEnvironmentBundle(input.source, {
        name: input.name,
        packageTarball: input.packageTarball,
        served: (name) => input.served ??
            prepareServedState(input.source, input.evidence.value, {
                name,
                operation: ENVIRONMENT_EXPORT_OPERATION,
            }),
    });
    if (!plan.ok)
        return plan;
    let files;
    try {
        files = await writeEnvironmentBundle(input, plan.value);
    }
    catch (cause) {
        if (cause instanceof AnalysisError)
            return err(cause);
        const denied = accessDeniedError(cause, hostFailurePath(cause) ?? input.directory, { output_directory: input.directory }, cause instanceof BundleFileHostFailure && cause.operation === "reading"
            ? "read"
            : "write");
        if (denied !== undefined)
            return err(denied);
        if (cause instanceof RegularFileChangedError)
            return err(changedArtifact(cause));
        if (cause instanceof ArtifactReaderFailure)
            return err(readerFailureError(cause, input.directory));
        if (cause instanceof BundleFileHostFailure ||
            (cause instanceof Error && systemCodeFromError(cause) !== undefined))
            return err(new AnalysisOutputError(ENVIRONMENT_EXPORT_OPERATION, cause.message, {
                cause,
                ...(cause instanceof BundleFileHostFailure &&
                    cause.operation === "reading"
                    ? hostReadFailure(cause.path, input.directory)
                    : hostWriteFailure(input.directory)),
            }));
        throw cause;
    }
    return ok({
        status: "exported",
        directory: input.directory,
        name: plan.value.name,
        tool_count: plan.value.toolCount,
        evidence_id: input.source.evidenceId,
        manifest_evidence_id: input.source.manifestEvidenceId,
        state: plan.value.state,
        package_source: plan.value.packageSource,
        files,
    });
};
