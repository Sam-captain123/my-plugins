import { AnalysisCapabilityUnavailableError } from "../../domain/analysisErrorCore.js";
const publishedRemediation = (error) => error.ownPresentation()?.remediation ??
    ("remediationAction" in error && typeof error.remediationAction === "string"
        ? error.remediationAction
        : undefined);
const runtimeFailureReason = (failure) => {
    if (failure._tag === "AnalysisCapabilityUnavailableError")
        return publishedRemediation(failure) === undefined
            ? (failure.userMessage ?? failure.message)
            : failure.message;
    return failure.providerWide
        ? `${failure._tag}: ${failure.message}`
        : undefined;
};
const inferredUnavailabilityReason = (providerId, failure) => `Inferred from the ${failure.operation} failure (${failure.reason}). Retry after repairing the provider; a later successful ${providerId} request clears this.`;
export class SessionRuntimeAvailability {
    #operations = new Map();
    #providers = new Map();
    #projected = new Map();
    #dispatched = 0;
    get entries() {
        return this.#projected;
    }
    dispatch() {
        this.#dispatched += 1;
        return this.#dispatched;
    }
    observe(dispatch, capability, route, result) {
        const operation = outcomes(this.#operations, capability.operation);
        const provider = outcomes(this.#providers, capability.provider.id);
        if (result.ok) {
            operation.succeeded = Math.max(operation.succeeded, dispatch);
            provider.succeeded = Math.max(provider.succeeded, dispatch);
            const siblingUnavailability = typeof result.value === "object" &&
                result.value !== null &&
                "siblingUnavailability" in result.value &&
                result.value.siblingUnavailability instanceof
                    AnalysisCapabilityUnavailableError
                ? result.value.siblingUnavailability
                : undefined;
            if (siblingUnavailability !== undefined) {
                this.#observeSiblingUnavailability(dispatch, capability.operation, siblingUnavailability);
            }
            else if (this.#projected.size === 0) {
                return false;
            }
        }
        else {
            const reason = runtimeFailureReason(result.error);
            if (reason === undefined)
                return false;
            const remediation = publishedRemediation(result.error);
            operation.failure = newer(operation.failure, {
                dispatch,
                reason,
                ...(remediation === undefined ? {} : { remediation }),
            });
            if (result.error instanceof AnalysisCapabilityUnavailableError &&
                result.error.siblingOperations !== undefined) {
                this.#observeSiblingUnavailability(dispatch, capability.operation, result.error);
            }
            if (result.error.providerWide)
                provider.failure = newer(provider.failure, {
                    dispatch,
                    reason,
                    operation: capability.operation,
                    ...(remediation === undefined ? {} : { remediation }),
                });
        }
        return this.#project(route);
    }
    #observeSiblingUnavailability(dispatch, currentOperation, error) {
        if (error.siblingOperations === undefined)
            return;
        for (const sibling of error.siblingOperations) {
            if (sibling !== currentOperation) {
                const siblingOutcomes = outcomes(this.#operations, sibling);
                const activeFailure = siblingOutcomes.failure !== undefined &&
                    siblingOutcomes.failure.dispatch > siblingOutcomes.succeeded
                    ? siblingOutcomes.failure
                    : undefined;
                const failure = activeFailure ?? {
                    reason: error.siblingReasons?.[sibling] ??
                        `Provider ${error.providerId} cannot execute ${sibling}: ${error.reason}`,
                    ...(error.remediationAction === undefined
                        ? {}
                        : { remediation: error.remediationAction }),
                };
                siblingOutcomes.failure = newer(siblingOutcomes.failure, {
                    ...failure,
                    dispatch,
                });
            }
        }
    }
    clear() {
        this.#operations.clear();
        this.#providers.clear();
        if (this.#projected.size === 0)
            return false;
        this.#projected = new Map();
        return true;
    }
    #project(route) {
        const projected = new Map();
        for (const descriptor of route) {
            const observation = this.#unavailableObservation(descriptor);
            if (observation !== undefined)
                projected.set(descriptor.operation, observation);
        }
        const changed = projected.size !== this.#projected.size ||
            [...projected].some(([operation, observation]) => {
                const previous = this.#projected.get(operation);
                return (previous?.reason !== observation.reason ||
                    previous?.remediation !== observation.remediation);
            });
        this.#projected = projected;
        return changed;
    }
    #unavailableObservation(descriptor) {
        const operation = this.#operations.get(descriptor.operation);
        if (operation?.failure !== undefined &&
            operation.failure.dispatch > operation.succeeded)
            return {
                reason: operation.failure.reason,
                ...(operation.failure.remediation === undefined
                    ? {}
                    : { remediation: operation.failure.remediation }),
            };
        if (!descriptor.available)
            return undefined;
        const provider = this.#providers.get(descriptor.provider.id);
        return provider?.failure !== undefined &&
            provider.failure.dispatch > provider.succeeded
            ? {
                reason: inferredUnavailabilityReason(descriptor.provider.id, provider.failure),
                ...(provider.failure.remediation === undefined
                    ? {}
                    : { remediation: provider.failure.remediation }),
            }
            : undefined;
    }
}
const outcomes = (owners, key) => {
    const existing = owners.get(key);
    if (existing !== undefined)
        return existing;
    const created = { failure: undefined, succeeded: 0 };
    owners.set(key, created);
    return created;
};
const newer = (current, next) => current !== undefined && current.dispatch > next.dispatch ? current : next;
