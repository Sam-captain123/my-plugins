import { ArtifactProviderService } from "../ArtifactProviderService.js";
import { inspectMavenGradleMetadataInputSchema, mavenGradleMetadataSchema, } from "../../domain/java/mavenGradleMetadata.js";
import { callerAnalysisParameters } from "../AnalysisInput.js";
import { observedWholeFileEvidenceFor } from "../observedFileEvidence.js";
import * as inspection from "../ArtifactInspectionExecution.js";
const OPERATION = "inspect_maven_gradle_metadata";
export class MavenGradleMetadataService extends ArtifactProviderService {
    inspect(rawInput, options) {
        const selectedParameters = callerAnalysisParameters(rawInput);
        return inspection.executeArtifactInspection({
            operation: OPERATION,
            inputSchema: inspectMavenGradleMetadataInputSchema,
            outputSchema: mavenGradleMetadataSchema,
            provider: this.provider,
            invalidOutputMessage: "Maven/Gradle metadata provider returned malformed output or changed artifact identity.",
            validateReport: inspection.reportAtPath(validReport),
            buildEvidence: observedWholeFileEvidenceFor(OPERATION, selectedParameters),
        }, rawInput, options);
    }
}
const validReport = (report, input) => {
    if (report.artifact.bytes > input.max_file_bytes)
        return false;
    if (report.coverage.examined_bytes !== report.artifact.bytes)
        return false;
    return true;
};
