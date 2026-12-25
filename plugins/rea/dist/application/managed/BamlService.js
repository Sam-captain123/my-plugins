import { ArtifactProviderService } from "../ArtifactProviderService.js";
import { fileOffsetRangeLocation } from "../binaryDiagnostics/artifactRange.js";
import { BAML_HEADER_BYTES, bamlDocumentSchema, inspectBamlInputSchema, } from "../../domain/managed/baml.js";
import { observedFileEvidence } from "../observedFileEvidence.js";
import { executeArtifactInspection } from "../ArtifactInspectionExecution.js";
const OPERATION = "inspect_baml";
export class BamlService extends ArtifactProviderService {
    inspect(rawInput, options) {
        return executeArtifactInspection({
            operation: OPERATION,
            inputSchema: inspectBamlInputSchema,
            outputSchema: bamlDocumentSchema,
            provider: this.provider,
            invalidOutputMessage: "BAML provider returned malformed output or changed artifact identity.",
            validateReport: (report, parameters) => report.artifact.path === parameters.path &&
                report.artifact.bytes <= parameters.max_file_bytes &&
                report.coverage.records <= parameters.max_records &&
                report.coverage.elements <= parameters.max_elements &&
                report.elements.length === report.coverage.elements,
            buildEvidence: (value, identity, parameters) => observedFileEvidence(value, identity, OPERATION, parameters, [
                fileOffsetRangeLocation(0, BAML_HEADER_BYTES),
                fileOffsetRangeLocation(BAML_HEADER_BYTES, value.artifact.bytes),
            ]),
        }, rawInput, options);
    }
}
