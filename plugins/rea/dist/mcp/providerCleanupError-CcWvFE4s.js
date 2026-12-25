import { t as __esmMin } from "./rolldown-runtime-2uK-DVrA.js";
import { F as AnalysisError, z as init_analysisErrorBase } from "./analysisErrorCore-b9O9_YS5.js";

// dist/domain/providerAdapterError.js
var ProviderAdapterError, closedAnalysisClientError;
function init_providerAdapterError() {
	return (init_providerAdapterError = __esmMin((() => {
		init_analysisErrorBase();
		ProviderAdapterError = class extends AnalysisError {
			providerId;
			operation;
			_tag = "ProviderAdapterError";
			userMessage;
			remediationAction;
			constructor(providerId, operation, options = {}) {
				super(`Provider ${providerId} adapter failed during ${operation}`, options);
				this.providerId = providerId;
				this.operation = operation;
				this.userMessage = options.userMessage;
				this.remediationAction = options.remediationAction;
			}
			get providerWide() {
				return true;
			}
		};
		closedAnalysisClientError = (providerId, operation) => new ProviderAdapterError(providerId, operation, {
			userMessage: `The ${providerId} analysis client for this session was closed before ${operation} ran.`,
			remediationAction: "Open the target again with open_binary, or rerun the CLI command, then send the request to the new session.",
			diagnostics: { reason: "client_closed" }
		});
	})))();
}

// dist/domain/providerCleanupError.js
var ProviderCleanupError;
function init_providerCleanupError() {
	return (init_providerCleanupError = __esmMin((() => {
		init_providerAdapterError();
		ProviderCleanupError = class extends ProviderAdapterError {
			userMessage = "Provider cleanup could not be fully confirmed. Review the reported local resources before opening another target.";
			/** Producer-attested completed output; ordinary partial observations cannot recover success. */
			completedObservation;
			constructor(providerId, resources, diagnostics, options) {
				const { operation = "close_binary", completedObservation, ...errorOptions } = options ?? {};
				super(providerId, operation, {
					...errorOptions,
					diagnostics
				});
				this.completedObservation = completedObservation;
				this.markCleanupIncomplete(true);
				this.setCleanupResources(resources);
			}
		};
	})))();
}

export { init_providerAdapterError as a, closedAnalysisClientError as i, init_providerCleanupError as n, ProviderAdapterError as r, ProviderCleanupError as t };