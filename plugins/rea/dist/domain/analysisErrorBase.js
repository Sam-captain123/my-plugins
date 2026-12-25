import { freezeSelectorRecovery, } from "./selectorRecovery.js";
const ANALYSIS_ERROR_TAGS = [
    "AnalysisProtocolError",
    "AnalysisInputError",
    "AnalysisAccessDeniedError",
    "AnalysisArtifactChangedError",
    "AnalysisOutputError",
    "AnalysisCapabilityUnavailableError",
    "AnalysisTargetFailureError",
    "AnalysisCancelledError",
    "AnalysisTimeoutError",
    "AnalysisResourceConstraintError",
    "ProviderSelectionError",
    "ProviderAdapterError",
    "BrowserObservationError",
    "ArtifactOperationError",
    "ProcessCaptureError",
    "EvidenceIntegrityError",
    "EvidenceFileError",
    "UnknownRegistryError",
    "ConfigurationError",
    "NoBinaryOpenError",
    "BinaryTargetError",
];
const DOMAIN_ERROR_TAGS = new Set(ANALYSIS_ERROR_TAGS);
export const isAnalysisErrorTag = (tag) => DOMAIN_ERROR_TAGS.has(tag);
export const domainErrorTag = (error) => isAnalysisErrorTag(error._tag) ? error._tag : undefined;
export const providerErrorTag = (tag) => tag;
export const appendCleanupObservation = (previous, next) => previous === undefined
    ? next
    : {
        reason: `${previous.reason}; ${next.reason}`,
        resources: [...new Set([...previous.resources, ...next.resources])],
    };
export class AnalysisError extends Error {
    selectorRecovery;
    limit;
    bindLimit(limit) {
        this.limit = Object.freeze({ ...limit });
        return this;
    }
    #cleanupPrimary;
    #cleanupDependencies;
    #cleanupResourceProjection;
    diagnostics;
    related;
    continuingCallerGuidance;
    invocationDiagnostics;
    #capturedOutput;
    get capturedOutput() {
        return this.#capturedOutput;
    }
    cleanup;
    #cleanupIncomplete;
    #carriesCleanup;
    #ownedCleanupResources;
    #cleanupResourceOwner;
    #cleanupCompletionOwner;
    #cleanupReleaseClaims = new Set();
    #cleanupRetry;
    #secondaryFailures = [];
    constructor(message, options) {
        super(message, options);
        this.selectorRecovery =
            options?.selectorRecovery === undefined
                ? undefined
                : freezeSelectorRecovery(options.selectorRecovery);
        this.#cleanupPrimary = options?.cleanupPrimary;
        if (options?.limit !== undefined)
            this.bindLimit(options.limit);
        this.related =
            options?.related === undefined
                ? undefined
                : Object.freeze({
                    ...(options.related.parameters === undefined
                        ? {}
                        : { parameters: Object.freeze([...options.related.parameters]) }),
                    ...(options.related.operations === undefined
                        ? {}
                        : { operations: Object.freeze([...options.related.operations]) }),
                    ...(options.related.providers === undefined
                        ? {}
                        : { providers: Object.freeze([...options.related.providers]) }),
                });
        this.diagnostics =
            options?.diagnostics === undefined
                ? undefined
                : structuredClone(options.diagnostics);
        this.continuingCallerGuidance =
            options?.continuingCallerGuidance === undefined
                ? undefined
                : Object.freeze({
                    ...options.continuingCallerGuidance,
                    ...(options.continuingCallerGuidance.selectorRecovery === undefined
                        ? {}
                        : {
                            selectorRecovery: freezeSelectorRecovery(options.continuingCallerGuidance.selectorRecovery),
                        }),
                });
        this.invocationDiagnostics =
            options?.invocationDiagnostics === undefined
                ? undefined
                : structuredClone(options.invocationDiagnostics);
        this.#capturedOutput =
            options?.capturedOutput === undefined
                ? undefined
                : { ...options.capturedOutput };
        this.cleanup = options?.cleanup;
        this.#cleanupIncomplete = options?.cleanup !== undefined;
        this.#carriesCleanup = this.#cleanupIncomplete;
        this.#ownedCleanupResources = [...(options?.cleanup?.resources ?? [])];
        this.partialObservation = options?.partialObservation;
    }
    ownPresentation() {
        return undefined;
    }
    redactOwnPresentation(_text, _options) {
        return undefined;
    }
    get providerWide() {
        return false;
    }
    providerRequest() {
        return undefined;
    }
    userMessage = undefined;
    userCategory = undefined;
    executionFailure = undefined;
    partialObservation;
    #argumentObservations = [];
    get argumentObservations() {
        return this.#argumentObservations;
    }
    sourcePublicationRecovery;
    workflowUnknownPublication;
    retainSourcePublication(completed) {
        this.sourcePublicationRecovery = {
            source: this.partialObservation,
            completed,
        };
        this.partialObservation = undefined;
        return this;
    }
    get cleanupPrimary() {
        return this.#cleanupPrimary;
    }
    get cleanupIncomplete() {
        if (!this.#cleanupIncomplete)
            return false;
        if (this.#ownCleanupPending())
            return true;
        for (const dependency of this.#cleanupDependencies ?? [])
            if (dependency.cleanupIncomplete)
                return true;
        this.#cleanupIncomplete = false;
        this.#cleanupDependencies?.clear();
        this.#cleanupReleaseClaims.clear();
        return false;
    }
    #ownCleanupPending() {
        if (this.#cleanupReleaseClaims.size === 0)
            return this.#cleanupDependencies === undefined;
        for (const claim of this.#cleanupReleaseClaims)
            if (claim.cleanupReleased)
                return false;
        return true;
    }
    bindCleanupReleaseClaim(claim) {
        this.#carriesCleanup = true;
        this.#cleanupReleaseClaims.add(claim);
        return this;
    }
    markCleanupIncomplete(incomplete) {
        this.#cleanupIncomplete = incomplete;
        if (incomplete)
            this.#carriesCleanup = true;
    }
    get secondaryFailures() {
        return [...this.#secondaryFailures];
    }
    cleanupReport = undefined;
    get cleanupResources() {
        const own = this.#cleanupResourceOwner?.cleanupResources ??
            this.#ownedCleanupResources;
        if (this.#cleanupDependencies === undefined)
            return own;
        const pending = [...this.#cleanupDependencies].filter((dependency) => dependency.cleanupIncomplete);
        if (pending.length > 0)
            return (this.#cleanupResourceProjection?.cleanupResources ?? [
                ...new Set(pending.flatMap((dependency) => dependency.cleanupResources)),
            ]);
        return this.#cleanupIncomplete && this.#ownCleanupPending() ? own : [];
    }
    get hasCleanupOwner() {
        return (this.#cleanupResourceOwner !== undefined ||
            this.#cleanupCompletionOwner !== undefined ||
            this.#cleanupDependencies !== undefined);
    }
    get carriesCleanup() {
        return this.#carriesCleanup || this.hasCleanupOwner;
    }
    bindCleanupResourceOwner(owner) {
        this.#cleanupResourceOwner = owner;
        return this;
    }
    bindCleanupCompletionOwner(owner) {
        this.#cleanupCompletionOwner = owner;
        return this;
    }
    get cleanupRetry() {
        return this.cleanupIncomplete ? this.#cleanupRetry : undefined;
    }
    bindCleanupRetry(retry) {
        this.#cleanupRetry = Object.freeze({ ...retry });
        return this;
    }
    setCleanupResources(resources) {
        this.#ownedCleanupResources = [...resources];
    }
    retainDiagnostics(diagnostics) {
        Object.assign(this, {
            diagnostics: structuredClone({ ...this.diagnostics, ...diagnostics }),
            ...(this.invocationDiagnostics === undefined
                ? {}
                : {
                    invocationDiagnostics: structuredClone({
                        ...this.invocationDiagnostics,
                        ...diagnostics,
                    }),
                }),
        });
        return this;
    }
    retainPrimaryDiagnostics(diagnostics) {
        for (let error = this; error !== undefined; error = error.cleanupPrimary)
            error.retainDiagnostics(diagnostics);
        return this;
    }
    diagnosticsFor(callerLifetime) {
        return callerLifetime === "invocation"
            ? (this.invocationDiagnostics ?? this.diagnostics)
            : this.diagnostics;
    }
    retainSecondaryFailure(failure, diagnostics) {
        if (diagnostics !== undefined)
            this.retainDiagnostics(diagnostics);
        this.#secondaryFailures.push(failure);
        return this;
    }
    bindCleanupDependencies(dependencies, resourceProjection) {
        if (this.#carriesCleanup && !this.cleanupIncomplete) {
            this.#cleanupDependencies?.clear();
            return this;
        }
        const incomplete = dependencies.filter((dependency) => dependency.cleanupIncomplete);
        if (!this.#carriesCleanup && incomplete.length > 0)
            this.#cleanupIncomplete = true;
        this.#carriesCleanup = true;
        const pending = (this.#cleanupDependencies ??= new Set());
        if (resourceProjection !== undefined)
            this.#cleanupResourceProjection = resourceProjection;
        for (const dependency of incomplete)
            pending.add(dependency);
        return this;
    }
    retainPartialObservation(observation) {
        this.partialObservation ??= observation;
        return this;
    }
    retainArgumentObservation(argument, observation) {
        if (!this.#argumentObservations.some((kept) => kept.argument === argument))
            this.#argumentObservations.push(Object.freeze({ argument, observation }));
        return this;
    }
    retainCapturedOutput(output) {
        this.#capturedOutput ??= { ...output };
        return this;
    }
    retainWorkflowUnknownPublication(publication) {
        this.workflowUnknownPublication ??= Object.freeze({ ...publication });
        return this;
    }
}
export class ProviderOwnedAnalysisError extends AnalysisError {
}
export const resolvedAnalysisError = (error) => {
    while (!error.cleanupIncomplete && error.cleanupPrimary !== undefined)
        error = error.cleanupPrimary;
    return error;
};
export const primaryAnalysisError = (error) => {
    while (error.cleanupPrimary !== undefined)
        error = error.cleanupPrimary;
    return error;
};
export const sourcePublicationRecoveryOf = (error) => {
    for (let owner = error; owner !== undefined; owner = owner.cleanupPrimary)
        if (owner.sourcePublicationRecovery !== undefined)
            return owner.sourcePublicationRecovery;
    return undefined;
};
