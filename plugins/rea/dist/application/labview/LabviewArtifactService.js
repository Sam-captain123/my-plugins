import { ArtifactProviderService } from "../ArtifactProviderService.js";
import { inspectLabviewArtifactInputSchema, labviewArtifactSchema, } from "../../domain/labview/labviewArtifact.js";
import { executeArtifactInspection } from "../ArtifactInspectionExecution.js";
import { observedFileEvidenceFor } from "../observedFileEvidence.js";
const OPERATION = "inspect_labview_artifact";
export class LabviewArtifactService extends ArtifactProviderService {
    inspect(rawInput, options) {
        return executeArtifactInspection({
            operation: OPERATION,
            inputSchema: inspectLabviewArtifactInputSchema,
            outputSchema: labviewArtifactSchema,
            provider: this.provider,
            invalidOutputMessage: "LabVIEW RSRC reader returned malformed output or changed the selected artifact identity.",
            validateReport: (report, parameters) => report.artifact.path === parameters.path,
            buildEvidence: observedFileEvidenceFor(OPERATION),
        }, rawInput, options);
    }
}
