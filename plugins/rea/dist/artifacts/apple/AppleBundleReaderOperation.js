import { AnalysisError } from "../../domain/analysisErrorBase.js";
import { analysisErrorWithCleanupDependencies } from "../../domain/analysisErrorCleanup.js";
import { DirectoryArtifactReader, translateArtifactOperationFailure, } from "../../resources/index.js";
export const withBundleReader = async (name, resources, bundlePath, read) => {
    const reader = new DirectoryArtifactReader(bundlePath);
    let outcome;
    try {
        outcome = { kind: "completed", value: await read(reader) };
    }
    catch (cause) {
        outcome = { kind: "failed", cause };
    }
    const released = await resources.release({
        kind: "reader",
        reader,
        resource: bundlePath,
    });
    if (released.kind === "failed") {
        if (outcome.kind === "failed" && outcome.cause instanceof AnalysisError) {
            const cleanup = translateArtifactOperationFailure(name, resources.cleanupFailure({ kind: "completed" }, [released]));
            throw analysisErrorWithCleanupDependencies(outcome.cause, cleanup, name);
        }
        throw resources.cleanupFailure(outcome, [released]);
    }
    if (outcome.kind === "failed")
        throw outcome.cause;
    return outcome.value;
};
