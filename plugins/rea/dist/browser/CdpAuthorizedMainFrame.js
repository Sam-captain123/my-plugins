import { BrowserObservationError } from "../domain/browserObservationError.js";
import { cdpOriginScopeRefusal } from "./CdpOriginScopeError.js";
import { classifyCdpFrameUrl } from "./CdpCaptureDocuments.js";
import { delayWithCancellation } from "./CdpCaptureValues.js";
export const authorizedMainFrame = async ({ connection, sessionId, signal, allowedOrigins, operation, initial, document, }) => {
    for (let attempt = 0; attempt < 80; attempt += 1) {
        const tree = attempt === 0 && initial !== undefined
            ? initial
            : await connection.send("Page.getFrameTree", {}, sessionId, signal);
        if (document !== undefined) {
            document.observeTree(tree);
            if (document.changed)
                throw new BrowserObservationError(operation, "target_changed");
        }
        const observed = tree.root.url;
        const facts = classifyCdpFrameUrl(observed, allowedOrigins);
        if (facts.scope === "outside_policy")
            throw cdpOriginScopeRefusal(operation);
        if (facts.scope === "approved" && observed.kind === "invalid_fragment")
            throw new BrowserObservationError(operation, "protocol_error");
        if (facts.url !== undefined)
            return tree;
        await delayWithCancellation(25, operation, signal);
    }
    throw new BrowserObservationError(operation, "target_not_allowed");
};
