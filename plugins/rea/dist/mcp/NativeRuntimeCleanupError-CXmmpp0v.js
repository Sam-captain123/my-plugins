import { t as __esmMin } from "./rolldown-runtime-2uK-DVrA.js";
import { Ir as AnalysisCleanupLeaseGroup, Lr as init_AnalysisCleanupLease, t as init_resources } from "./resources-DRqLRL6Q.js";
import { n as init_errorMessage, t as errorMessage } from "./errorMessage-B_Z4p8KG.js";
import { n as init_providerCleanupError, t as ProviderCleanupError } from "./providerCleanupError-CcWvFE4s.js";

// dist/native/retryNativeRuntimeCleanup.js
var retryNativeRuntimeCleanup;
function init_retryNativeRuntimeCleanup() {
	return (init_retryNativeRuntimeCleanup = __esmMin((() => {
		retryNativeRuntimeCleanup = async (pending) => {
			const failures = [];
			for (const runtime of pending) {
				try {
					await runtime.close();
					pending.delete(runtime);
				} catch (cause) {
					failures.push({
						runtime,
						cause
					});
				}
			}
			return failures;
		};
	})))();
}

// dist/native/NativeRuntimeCleanupError.js
var NativeRuntimeCleanupError;
function init_NativeRuntimeCleanupError() {
	return (init_NativeRuntimeCleanupError = __esmMin((() => {
		init_providerCleanupError();
		init_errorMessage();
		init_resources();
		NativeRuntimeCleanupError = class extends ProviderCleanupError {
			runtimes;
			constructor(providerId, label, failures, options) {
				const runtimes = failures.map(({ runtime }) => runtime);
				const resources = () => runtimes.filter((runtime) => !runtime.cleanupLease.released).flatMap((runtime) => runtime.resources());
				super(providerId, resources(), {
					reason: `${label} runtime cleanup remains incomplete`,
					failures: failures.map(({ runtime, cause }) => ({
						resources: [...runtime.resources()],
						reason: errorMessage(cause)
					}))
				}, {
					...options,
					cause: new AggregateError(failures.map(({ cause }) => cause), `${label} runtime cleanup failed`)
				});
				this.runtimes = runtimes;
				new AnalysisCleanupLeaseGroup(this, runtimes.map((runtime) => runtime.cleanupLease));
				this.bindCleanupResourceOwner({ get cleanupResources() {
					return resources();
				} });
			}
		};
	})))();
}

export { retryNativeRuntimeCleanup as i, init_NativeRuntimeCleanupError as n, init_retryNativeRuntimeCleanup as r, NativeRuntimeCleanupError as t };