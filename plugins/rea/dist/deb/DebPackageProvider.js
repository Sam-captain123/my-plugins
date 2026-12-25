import { inspectScopedBufferedArtifact } from "../providers/inspectBufferedArtifact.js";
import { DEB_PACKAGE_PROVIDER_IDENTITY } from "./DebPackageProviderIdentity.js";
import { errorMessage } from "../kernel/errorMessage.js";
import { ArtifactResourceScope, completedStableArtifactObservation, closeArtifactScope, } from "../resources/index.js";
import { debPackageBudgetLimit, } from "../domain/deb/debPackage.js";
import { parseFailureAnalysisError, parseLimitConstraint, } from "../domain/parseFailureAnalysisError.js";
import { ProviderAdapterError } from "../domain/providerAdapterError.js";
import { classifyProviderFailure, } from "../providers/classifyProviderFailure.js";
import { fixedAllowanceOptions } from "../domain/fixedAllowanceRemediation.js";
import { DEB_PACKAGE_FIXED_ALLOWANCES, DebPackageAllowanceFailure, DebPackageCapacityFailure, DebPackageFormatFailure, } from "./DebPackage.errors.js";
import { parseDebPackage } from "./DebPackageParser.js";
const OPERATION = "inspect_deb_package";
const partialDiagnostics = (cause) => {
    if (!(cause instanceof DebPackageFormatFailure) &&
        !(cause instanceof DebPackageCapacityFailure) &&
        !(cause instanceof DebPackageAllowanceFailure))
        return {};
    const partial = cause.partial;
    if (partial === undefined)
        return {};
    return { diagnostics: { partial: partial } };
};
const capacityConstraint = (cause, details) => parseLimitConstraint(OPERATION, cause.resource === "max_file_bytes" ? "file-size" : "capacity", cause, {
    ...details,
    retryable: false,
    limit: debPackageBudgetLimit(cause.resource, cause.maximum),
    ...partialDiagnostics(cause),
});
const allowanceConstraint = (cause, details) => parseLimitConstraint(OPERATION, "capacity", cause, {
    ...details,
    ...fixedAllowanceOptions(DEB_PACKAGE_FIXED_ALLOWANCES[cause.allowance], "parser", { limit: cause.maximum }),
    ...partialDiagnostics(cause),
});
const failureDialect = (input) => ({
    providerId: DEB_PACKAGE_PROVIDER_IDENTITY.id,
    operation: OPERATION,
    recognise: (cause, details) => {
        if (cause instanceof DebPackageCapacityFailure)
            return capacityConstraint(cause, details);
        if (cause instanceof DebPackageAllowanceFailure)
            return allowanceConstraint(cause, details);
        return parseFailureAnalysisError(OPERATION, input.path, cause, partialDiagnostics(cause));
    },
    file: {
        path: input.path,
        description: "deb",
        retainCompletedIdentity: true,
        fileSize: (limit, { cause, ...details }) => capacityConstraint(new DebPackageCapacityFailure("max_file_bytes", input.max_file_bytes, limit.message, undefined, { cause }), details),
    },
    unclassified: (cause, details) => new ProviderAdapterError(DEB_PACKAGE_PROVIDER_IDENTITY.id, OPERATION, {
        ...details,
        cause,
        diagnostics: {
            path: input.path,
            reason: errorMessage(cause),
        },
    }),
});
export class DebPackageProvider {
    identity = DEB_PACKAGE_PROVIDER_IDENTITY;
    #resources = new ArtifactResourceScope();
    close() {
        return closeArtifactScope(this.#resources, DEB_PACKAGE_PROVIDER_IDENTITY, OPERATION);
    }
    inspect(input, options) {
        return inspectScopedBufferedArtifact(this.#resources, input, options, (bytes, artifact) => parseDebPackage(bytes, artifact, input, options?.signal), (cause, input, snapshot) => {
            const failure = classifyProviderFailure(cause, failureDialect(input));
            if (snapshot !== undefined) {
                const observation = completedStableArtifactObservation(cause, input.path, snapshot);
                if (observation !== undefined)
                    failure.retainPartialObservation(observation);
            }
            return failure;
        });
    }
}
