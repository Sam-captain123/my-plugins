import { ArtifactProviderService } from "../ArtifactProviderService.js";
import { inspectDebPackageInputSchema, debPackageSchema, } from "../../domain/deb/debPackage.js";
import { callerAnalysisParameters } from "../AnalysisInput.js";
import { executeArtifactInspection } from "../ArtifactInspectionExecution.js";
import { observedWholeFileEvidenceFor } from "../observedFileEvidence.js";
const OPERATION = "inspect_deb_package";
export class DebPackageService extends ArtifactProviderService {
    inspect(rawInput, options) {
        return executeArtifactInspection({
            operation: OPERATION,
            inputSchema: inspectDebPackageInputSchema,
            outputSchema: debPackageSchema,
            provider: this.provider,
            invalidOutputMessage: "Debian package provider returned malformed output or changed artifact identity.",
            validateReport: (report, input) => report.artifact.path === input.path &&
                report.artifact.bytes <= input.max_file_bytes &&
                report.coverage.ar_members <= input.max_ar_members &&
                report.coverage.control_entries <= input.max_control_entries &&
                report.coverage.data_entries <= input.max_data_entries,
            buildEvidence: observedWholeFileEvidenceFor(OPERATION, (parameters) => callerAnalysisParameters(rawInput)(parameters)),
        }, rawInput, options);
    }
}
