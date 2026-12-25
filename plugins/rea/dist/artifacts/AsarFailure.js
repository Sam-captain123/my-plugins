import { ArtifactReaderFailure, malformedArtifact, } from "../resources/index.js";
import { InternalInvariantError } from "../domain/internalInvariant.js";
export const asarCancellationFailure = (reason) => new ArtifactReaderFailure("cancelled", "ASAR operation cancelled", {
    cause: reason,
});
export const assertAsarReadActive = (signal) => {
    if (signal?.aborted === true)
        throw asarCancellationFailure(signal.reason);
};
export const asarFailure = (path, operation, cause) => {
    if (cause instanceof ArtifactReaderFailure)
        return cause;
    if (cause instanceof InternalInvariantError)
        throw cause;
    if (isFilesystemFailure(cause))
        return new ArtifactReaderFailure("io", `Could not ${operation} ASAR at ${path}: ${cause.message}`, { cause });
    return malformedArtifact("asar", `Malformed ASAR during ${operation}: ${path}`, {
        cause,
    });
};
const isFilesystemFailure = (cause) => cause instanceof Error &&
    "errno" in cause &&
    typeof cause.errno === "number" &&
    "syscall" in cause &&
    typeof cause.syscall === "string";
