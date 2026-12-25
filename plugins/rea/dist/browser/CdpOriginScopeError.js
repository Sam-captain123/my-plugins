import { BrowserObservationError } from "../domain/browserObservationError.js";
export const cdpOriginScopeRefusal = (operation, options) => new BrowserObservationError(operation, "target_not_allowed", {
    ...options,
    detail: options?.detail ??
        "The current document is outside the permitted HTTP(S) origin scope.",
    remediationAction: "Select a document within allowed_origins, or explicitly adjust allowed_origins if that document is intended, then retry.",
});
