import { NATIVE_UI_PROVIDER_IDENTITY } from "./NativeUiProviderIdentity.js";
import { NativeRuntimeCleanupError } from "./NativeRuntimeCleanupError.js";
/** Exact runtime owners remain reachable for standalone callers' cleanup retry. */
export class NativeUiCleanupError extends NativeRuntimeCleanupError {
    constructor(failures, operation, partialObservation) {
        super(NATIVE_UI_PROVIDER_IDENTITY.id, "Native UI", failures, {
            operation,
            partialObservation,
        });
    }
}
