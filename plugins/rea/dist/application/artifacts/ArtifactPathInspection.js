import { stat } from "node:fs/promises";
import { absoluteCallerPath } from "../../filesystem/callerPath.js";
import { AnalysisError } from "../../domain/analysisErrorBase.js";
import { err, ok } from "../../domain/result.js";
import { AnalysisOutputError } from "../../domain/analysisErrorCore.js";
import { withEvidenceCallerInputPath, } from "../../domain/evidence.js";
import { translateArtifactFailure, } from "../../resources/index.js";
import { managedAnalysisCleanupFailure, withSessionCleanup, } from "../DirectAnalysisCleanup.js";
export const selectedArtifactDirectory = async (path) => {
    const absolute = absoluteCallerPath(path);
    return stat(absolute).then((metadata) => (metadata.isDirectory() ? absolute : undefined), () => undefined);
};
export const runInRetainedArtifactScope = async (retained, path, operation) => {
    if (retained === undefined)
        return operation();
    try {
        return await retained.run(operation);
    }
    catch (cause) {
        return err(translateArtifactFailure("inspect_artifact", path, cause));
    }
};
export const executeArtifactPathInspection = async (dependencies, path, parameters, options = {}, retained) => runInRetainedArtifactScope(retained, path, async () => {
    const directory = await selectedArtifactDirectory(path);
    if (directory !== undefined)
        return dependencies.inspectArtifactDirectory(directory, parameters, options, retained);
    const session = await dependencies.createArtifactBinarySession();
    return withSessionCleanup(session, async () => {
        const opened = await session.open(path, options.signal === undefined ? {} : { signal: options.signal });
        if (!opened.ok)
            return opened;
        return session.execute("inspect_artifact", parameters, options);
    }, (value, error) => {
        retained?.retain({
            close: async () => {
                const closed = await session.close();
                if (!closed.ok)
                    throw closed.error;
            },
            cleanupResources: error.cleanupResources,
        }, `artifact inspection session for ${path}`);
        return managedAnalysisCleanupFailure(value, error);
    });
});
export const retainedInArtifactScope = (scope) => ({
    retain: (owner, resource) => scope.retain({
        kind: "lease",
        resource,
        lease: { release: () => owner.close() },
    }),
    run: (operation) => scope.run(operation),
});
export const inventoryArtifactPath = async (dependencies, source, signal, retained) => {
    const execution = await executeArtifactPathInspection(dependencies, source.path, { integrity_policy: source.integrity_policy }, signal === undefined ? {} : { signal }, retained);
    if (!execution.ok)
        return execution;
    const inventory = execution.value.sourceEvidence?.find((evidence) => evidence.operation === "inventory_artifact");
    return inventory === undefined
        ? err(new AnalysisOutputError("compare_artifacts", "Artifact inspection returned no inventory Evidence."))
        : ok(withEvidenceCallerInputPath(inventory, source.path));
};
