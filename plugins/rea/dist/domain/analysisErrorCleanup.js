import { ProviderAdapterError } from "./providerAdapterError.js";
import { ProviderCleanupError } from "./providerCleanupError.js";
import { childFailureDiagnostics } from "./analysisErrorProjection.js";
import { analysisErrorUserMessage, composedCallerGuidance, } from "./analysisErrorPresentation.js";
export const analysisErrorWithCleanupFailure = (primary, cleanup, operation = "close_binary") => new ProviderAdapterError(cleanup instanceof ProviderAdapterError ? cleanup.providerId : "rea", operation, {
    cleanupPrimary: primary,
    cause: new AggregateError([primary, cleanup], "Analysis failed and cleanup remains incomplete.", { cause: primary }),
    ...composedCallerGuidance({ message: primary, remediation: cleanup }),
    ...(primary.capturedOutput === undefined
        ? {}
        : { capturedOutput: primary.capturedOutput }),
    ...(primary.partialObservation === undefined
        ? {}
        : { partialObservation: primary.partialObservation }),
    cleanup: {
        reason: cleanup.cleanup?.reason ??
            analysisErrorUserMessage(cleanup, "invocation"),
        resources: [
            ...new Set([
                ...(primary.cleanupIncomplete ? primary.cleanupResources : []),
                ...cleanup.cleanupResources,
            ]),
        ],
    },
    ...childFailureDiagnostics({
        primary_error: {
            error: primary,
            omitRecovery: true,
            ...(primary.capturedOutput === undefined
                ? {}
                : { capturedOutput: "omit" }),
        },
        cleanup_error: { error: cleanup },
    }),
});
export function analysisErrorWithCleanupDependencies(primary, cleanup, operation = "close_binary", compose) {
    const failure = compose?.(primary, cleanup) ??
        analysisErrorWithCleanupFailure(primary, cleanup, operation);
    return failure === cleanup || failure === primary
        ? failure
        : failure.bindCleanupDependencies([primary, cleanup]);
}
export const analysisErrorWithCloseRejection = (primary, rejection, operation = "close_binary") => rejection.cleanupIncomplete
    ? analysisErrorWithCleanupDependencies(primary, rejection, operation)
    : analysisErrorWithCleanupFailure(primary, rejection, operation);
export const analysisErrorWithCloseRejections = (first, second, operation = "close_binary") => first.cleanupIncomplete
    ? analysisErrorWithCloseRejection(first, second, operation)
    : analysisErrorWithCleanupFailure(first, second, operation);
export const providerCleanupErrorFromFailures = (providerId, failures, diagnostics, options) => new ProviderCleanupError(providerId, [...new Set(failures.flatMap((failure) => failure.cleanupResources))], typeof diagnostics === "string" ? { reason: diagnostics } : diagnostics, {
    operation: options.operation,
    cause: new AggregateError(options.causes ?? failures, options.message),
    ...(options.remediationAction === undefined
        ? {}
        : { remediationAction: options.remediationAction }),
}).bindCleanupDependencies(failures);
export const providerCleanupErrorFromCloseRejections = (providerId, rejections, diagnostics, options) => {
    const owners = rejections.flatMap(({ cleanupOwner }) => cleanupOwner === undefined ? [] : [cleanupOwner]);
    const resources = () => [
        ...new Set(rejections.flatMap(({ cleanupOwner, unconfirmedResources }) => {
            if (cleanupOwner === undefined)
                return unconfirmedResources ?? [];
            return cleanupOwner.cleanupIncomplete
                ? cleanupOwner.cleanupResources
                : [];
        })),
    ];
    const aggregate = new ProviderCleanupError(providerId, resources(), diagnostics, {
        operation: options.operation,
        ...(options.invocationDiagnostics === undefined
            ? {}
            : { invocationDiagnostics: options.invocationDiagnostics }),
        cause: new AggregateError(rejections.map(({ cause }) => cause), options.message),
        ...(options.remediationAction === undefined
            ? {}
            : { remediationAction: options.remediationAction }),
    });
    if (owners.length === rejections.length)
        return aggregate.bindCleanupDependencies(owners);
    if (owners.length > 0)
        aggregate.bindCleanupResourceOwner({
            get cleanupResources() {
                return resources();
            },
        });
    return aggregate;
};
export const withInheritedCleanupOwnership = (failure, owner) => owner.cleanupIncomplete ? failure.bindCleanupDependencies([owner]) : failure;
export const withProjectedCleanupResources = (failure, owner, projection) => failure.bindCleanupDependencies([owner], projection);
export const withDelegatedCleanupOwner = (failure, owner) => failure.bindCleanupDependencies([owner]).bindCleanupResourceOwner(owner);
export const withSecondaryCleanupFailure = (primary, cleanup) => primary.retainSecondaryFailure(cleanup).bindCleanupDependencies([cleanup]);
