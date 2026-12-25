import { BinaryDiagnosticService } from "./BinaryDiagnosticService.js";
import { inspectNativeExportsInputSchema, nativeExportsSchema, } from "../../domain/native/nativeExports.js";
import { executeArtifactInspection } from "../ArtifactInspectionExecution.js";
import { observedFileEvidence } from "../observedFileEvidence.js";
const OPERATION = "inspect_native_exports";
export class NativeExportsService extends BinaryDiagnosticService {
    inspect(rawInput, options) {
        return executeArtifactInspection({
            operation: OPERATION,
            inputSchema: inspectNativeExportsInputSchema,
            outputSchema: nativeExportsSchema,
            provider: this.provider,
            invalidOutputMessage: "Native export reader returned malformed output or changed artifact identity.",
            validateReport: (report, parameters) => report.artifact.path === parameters.path,
            buildEvidence: (value, identity, parameters) => observedFileEvidence(value, identity, OPERATION, parameters, [], {
                format: value.format,
            }),
        }, rawInput, options);
    }
}
