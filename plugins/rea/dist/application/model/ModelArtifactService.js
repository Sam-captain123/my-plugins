import { ArtifactProviderService } from "../ArtifactProviderService.js";
import { inspectModelArtifactInputSchema } from "../../domain/model/modelArtifactQuery.js";
import { modelArtifactSchema } from "../../domain/model/modelArtifact.js";
import { createModelArtifactEvidence } from "../../domain/model/modelArtifactEvidence.js";
import { executeMappedArtifactInspection } from "../ArtifactInspectionExecution.js";
export class ModelArtifactService extends ArtifactProviderService {
    inspect(raw, options, retention) {
        return executeMappedArtifactInspection({
            operation: "inspect_model_artifact",
            inputSchema: inspectModelArtifactInputSchema,
            outputSchema: modelArtifactSchema,
            provider: this.provider,
            invalidOutputMessage: "Model reader changed the selected input or returned invalid facts",
            toParameters: ({ detail: _detail, view: _view, ...parameters }) => parameters,
            selectRetainedView: ({ detail, view }) => detail === "summary"
                ? view === undefined
                    ? { kind: "summary" }
                    : { kind: "model-artifact", ...view }
                : undefined,
            validateReport: (report, parameters) => report.artifact.path === parameters.path &&
                report.artifact.read_scope ===
                    (parameters.hash === "full" ? "full-file" : "header") &&
                (parameters.hash === "header"
                    ? report.artifact.sha256 === null
                    : report.artifact.sha256 !== null),
            buildEvidence: createModelArtifactEvidence,
        }, raw, options, retention);
    }
}
