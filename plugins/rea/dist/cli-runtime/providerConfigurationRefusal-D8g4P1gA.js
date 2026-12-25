import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { AnalysisCapabilityUnavailableError, init_analysisErrorCore } from "./cliOutput-BEhRRYpR.js";

// dist/domain/providerConfigurationRefusal.js
var providerConfigurationRefusal;
function init_providerConfigurationRefusal() {
	return (init_providerConfigurationRefusal = __esmMin((() => {
		init_analysisErrorCore();
		providerConfigurationRefusal = (providerId, operation, failure) => {
			const message = /[.!?]$/u.test(failure.message) ? failure.message : `${failure.message}.`;
			return new AnalysisCapabilityUnavailableError(providerId, operation, failure.message, {
				cause: failure,
				userMessage: message,
				remediationAction: failure.remediation,
				diagnostics: failure.diagnostics
			});
		};
	})))();
}

export { init_providerConfigurationRefusal, providerConfigurationRefusal };