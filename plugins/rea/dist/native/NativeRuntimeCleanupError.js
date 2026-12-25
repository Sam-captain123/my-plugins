import { ProviderCleanupError } from "../domain/providerCleanupError.js";
import { errorMessage } from "../kernel/errorMessage.js";
import { AnalysisCleanupLeaseGroup, } from "../resources/index.js";
/** Keep runtime owners and their cleanup leases available after a failed release. */
export class NativeRuntimeCleanupError extends ProviderCleanupError {
    runtimes;
    constructor(providerId, label, failures, options) {
        const runtimes = failures.map(({ runtime }) => runtime);
        const resources = () => runtimes
            .filter((runtime) => !runtime.cleanupLease.released)
            .flatMap((runtime) => runtime.resources());
        super(providerId, resources(), {
            reason: `${label} runtime cleanup remains incomplete`,
            failures: failures.map(({ runtime, cause }) => ({
                resources: [...runtime.resources()],
                reason: errorMessage(cause),
            })),
        }, {
            ...options,
            cause: new AggregateError(failures.map(({ cause }) => cause), `${label} runtime cleanup failed`),
        });
        this.runtimes = runtimes;
        new AnalysisCleanupLeaseGroup(this, runtimes.map((runtime) => runtime.cleanupLease));
        this.bindCleanupResourceOwner({
            get cleanupResources() {
                return resources();
            },
        });
    }
}
