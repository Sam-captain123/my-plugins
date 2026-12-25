import { ArtifactProviderService } from "../ArtifactProviderService.js";
import { fileOffsetRangeLocation } from "../binaryDiagnostics/artifactRange.js";
import { inspectPythonPycInputSchema, PYTHON_PYC_HEADER_BYTES, pythonPycSchema, } from "../../domain/python/pythonPyc.js";
import { observedFileEvidence } from "../observedFileEvidence.js";
import { executeArtifactInspection } from "../ArtifactInspectionExecution.js";
const OPERATION = "inspect_python_pyc";
export class PythonPycService extends ArtifactProviderService {
    inspect(rawInput, options) {
        return executeArtifactInspection({
            operation: OPERATION,
            inputSchema: inspectPythonPycInputSchema,
            outputSchema: pythonPycSchema,
            provider: this.provider,
            invalidOutputMessage: "Python pyc provider returned malformed output or changed artifact identity.",
            validateReport: (report, parameters) => report.artifact.path === parameters.path &&
                report.artifact.bytes <= parameters.max_file_bytes &&
                report.coverage.objects <= parameters.max_objects &&
                report.coverage.marshal_depth <= parameters.max_depth,
            buildEvidence: (value, identity, parameters) => observedFileEvidence(value, identity, OPERATION, parameters, [
                fileOffsetRangeLocation(0, PYTHON_PYC_HEADER_BYTES),
                fileOffsetRangeLocation(PYTHON_PYC_HEADER_BYTES, value.artifact.bytes),
            ]),
        }, rawInput, options);
    }
}
