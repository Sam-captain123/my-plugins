import { ArtifactProviderService } from "../ArtifactProviderService.js";
import { metadataReportAnswersSelection, metadataReportSubjectFacts, } from "../../domain/apple/machoTargetSelection.js";
import { fileOffsetRangeLocation } from "../binaryDiagnostics/artifactRange.js";
import { observedFileEvidence } from "../observedFileEvidence.js";
import { rustBinarySchema } from "../../domain/rust/rustBinary.js";
import { inspectRustBinaryRequestSchema } from "../../domain/rust/rustBinaryQuery.js";
import { executeMappedArtifactInspection } from "../ArtifactInspectionExecution.js";
const OPERATION = "inspect_rust_binary";
export class RustBinaryService extends ArtifactProviderService {
    inspect(rawInput, options, retention) {
        return executeMappedArtifactInspection({
            operation: OPERATION,
            inputSchema: inspectRustBinaryRequestSchema,
            outputSchema: rustBinarySchema,
            provider: this.provider,
            retainCompletedReport: true,
            invalidOutputMessage: "Rust dependency reader returned malformed metadata or changed the selected artifact or slice identity.",
            toParameters: ({ detail: _detail, view: _view, ...parameters }) => parameters,
            selectRetainedView: ({ detail, view }) => detail === "summary" || view !== undefined
                ? view === undefined
                    ? { kind: "summary" }
                    : { kind: "rust", ...view }
                : undefined,
            validateReport: metadataReportAnswersSelection,
            buildEvidence: (value, identity, parameters) => {
                const section = value.auditable_metadata;
                return observedFileEvidence(value, identity, OPERATION, parameters, section === null
                    ? []
                    : [
                        fileOffsetRangeLocation(section.file_offset, section.file_offset + section.section_bytes),
                    ], metadataReportSubjectFacts(value));
            },
        }, rawInput, options, retention);
    }
}
