import { ArtifactProviderService } from "../ArtifactProviderService.js";
import { inspectUniffiLibraryInputSchema, uniffiLibrarySchema, } from "../../domain/native/uniffiLibrary.js";
import { observedFileEvidenceFor } from "../observedFileEvidence.js";
import * as inspection from "../ArtifactInspectionExecution.js";
const OPERATION = "inspect_uniffi_library";
export class UniffiLibraryService extends ArtifactProviderService {
    inspect(rawInput, options) {
        return inspection.executeArtifactInspection({
            operation: OPERATION,
            inputSchema: inspectUniffiLibraryInputSchema,
            outputSchema: uniffiLibrarySchema,
            provider: this.provider,
            invalidOutputMessage: "UniFFI library provider returned malformed output or changed artifact identity.",
            validateReport: inspection.reportAtPath((report, parameters) => report.artifact.bytes <= parameters.max_file_bytes &&
                report.coverage.exports <= parameters.max_entries &&
                report.coverage.uniffi_exports <= report.coverage.exports),
            buildEvidence: observedFileEvidenceFor(OPERATION),
        }, rawInput, options);
    }
}
