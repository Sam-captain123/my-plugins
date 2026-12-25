import { stat } from "node:fs/promises";
import { AnalysisCleanupLease, ArtifactFileCancelled, ArtifactFileCleanupFailure, artifactOperationCause, } from "../resources/index.js";
import { RegularFileCleanupFailure, RegularFileCancelled, regularFileCancellation, withOwnedRegularFile, } from "../filesystem/OwnedRegularFile.js";
import { NonRegularFileReadError, RegularFileChangedError, isSelectedRegularFileError, } from "../filesystem/RegularFile.js";
import { RegularFileCapacityError, readStableFileBytes, } from "../filesystem/readStableFileBytes.js";
const DENIED_CODES = new Set(["EACCES", "EPERM"]);
export const isRefusedRead = (cause) => cause instanceof RegularFileCapacityError ||
    cause instanceof RegularFileChangedError ||
    cause instanceof NonRegularFileReadError ||
    isSelectedRegularFileError(cause) ||
    DENIED_CODES.has(cause.code ?? "");
export const hostReadFailure = (cause, cancellationFailure) => {
    if (cause instanceof RegularFileCleanupFailure)
        return new ArtifactFileCleanupFailure(cause, new AnalysisCleanupLease(() => cause.owner.close(), [cause.path]));
    const cancellation = regularFileCancellation(cause);
    if (cancellation !== undefined && cancellationFailure !== undefined)
        return cancellationFailure(cancellation.reason);
    if (cause instanceof RegularFileCancelled)
        return new ArtifactFileCancelled(cause);
    return artifactOperationCause(cause);
};
export const readHostFile = async (path, maximumBytes, signal, preserveCapacity = false, cancellationFailure) => {
    const options = {
        symlinks: "follow",
        ...(signal === undefined ? {} : { signal }),
    };
    try {
        return await withOwnedRegularFile(path, options, ({ handle }) => readStableFileBytes(handle, path, maximumBytes, options));
    }
    catch (cause) {
        const failure = hostReadFailure(cause, cancellationFailure);
        if (failure !== cause)
            throw failure;
        if (preserveCapacity && cause instanceof RegularFileCapacityError)
            throw cause;
        if (cancellationFailure !== undefined && signal?.aborted === true)
            throw cause;
        if (!isRefusedRead(cause))
            throw cause;
        return cause.code === "ENOENT"
            ? "missing"
            : "unreadable";
    }
};
const UNREACHABLE_CODES = new Set(["EACCES"]);
export const probeHostFile = async (path) => {
    try {
        return { kind: "file", isFile: (await stat(path)).isFile() };
    }
    catch (cause) {
        const code = cause.code ?? "";
        return code === "ENOENT" || code === "ENOTDIR"
            ? { kind: "file", isFile: false }
            : { kind: "unknown", unreachable: UNREACHABLE_CODES.has(code) };
    }
};
export const hostFileKind = async (path) => {
    const probe = await probeHostFile(path);
    return probe.kind === "file" ? probe.isFile : null;
};
