import { inspectScopedBufferedArtifact } from "../../providers/inspectBufferedArtifact.js";
import { projectPeBinaryFailure } from "./PeBinaryFailure.js";
import { closeArtifactScope, assertArtifactReadActive, ArtifactResourceScope, } from "../../resources/index.js";
import { peOverlayFileLimit, } from "../../domain/native/peOverlay.js";
import { PE_OVERLAY_PROVIDER } from "../../domain/investigationProviders.js";
import { parsePeOverlay } from "./PeOverlayParser.js";
const OPERATION = "inspect_pe_overlay";
/** Portable overlay reader over one bounded, identity-checked regular file. */
export class PeOverlayProvider {
    identity = PE_OVERLAY_PROVIDER;
    #resources = new ArtifactResourceScope();
    close() {
        return closeArtifactScope(this.#resources, PE_OVERLAY_PROVIDER, OPERATION);
    }
    inspect(input, options) {
        return inspectScopedBufferedArtifact(this.#resources, input, options, (bytes, artifact) => {
            assertArtifactReadActive(options?.signal);
            const report = parsePeOverlay(bytes, artifact);
            assertArtifactReadActive(options?.signal);
            return report;
        }, (cause, input, snapshot) => projectPeBinaryFailure(cause, input, {
            operation: OPERATION,
            providerId: PE_OVERLAY_PROVIDER.id,
            fileCeiling: {
                parameterLimit: peOverlayFileLimit(input.max_file_bytes),
            },
        }, snapshot));
    }
}
