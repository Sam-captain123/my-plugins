import { AnalysisCapabilityUnavailableError } from "./analysisErrorCore.js";
/** Project a provider-owned configuration failure and its repair instruction. */
export const providerConfigurationRefusal = (providerId, operation, failure) => {
    const message = /[.!?]$/u.test(failure.message)
        ? failure.message
        : `${failure.message}.`;
    return new AnalysisCapabilityUnavailableError(providerId, operation, failure.message, {
        cause: failure,
        userMessage: message,
        remediationAction: failure.remediation,
        diagnostics: failure.diagnostics,
    });
};
