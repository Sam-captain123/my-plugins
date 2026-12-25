import { ArtifactProviderService } from "../ArtifactProviderService.js";
import { inspectPythonWheelInputSchema, pythonWheelSchema, } from "../../domain/python/wheel.js";
import { callerAnalysisParameters } from "../AnalysisInput.js";
import { observedFileEvidenceFor } from "../observedFileEvidence.js";
import * as inspection from "../ArtifactInspectionExecution.js";
const OPERATION = "inspect_python_wheel";
/** Shared caller validation, output parsing and Evidence provenance for CLI/MCP. */
export class PythonWheelService extends ArtifactProviderService {
    inspect(rawInput, options) {
        const selectedParameters = callerAnalysisParameters(rawInput);
        return inspection.executeArtifactInspection({
            operation: OPERATION,
            inputSchema: inspectPythonWheelInputSchema,
            outputSchema: pythonWheelSchema,
            provider: this.provider,
            invalidOutputMessage: "Python wheel provider returned malformed output or changed artifact identity.",
            validateReport: inspection.reportAtPath(validReport),
            buildEvidence: observedFileEvidenceFor(OPERATION, selectedParameters),
        }, rawInput, options);
    }
}
/** A report must stay inside the caller's budgets and count what it lists. */
const validReport = (report, input) => {
    const sources = [report.metadata, report.wheel, report.record].flatMap((member) => (member === null ? [] : [member.source.bytes]));
    if (report.artifact.bytes > input.max_file_bytes ||
        report.coverage.entries > input.max_entries ||
        report.coverage.verified_bytes > input.max_verified_bytes ||
        sources.some((bytes) => bytes > input.max_metadata_bytes))
        return false;
    const states = Object.values(report.record_states).reduce((total, count) => total + count, 0);
    return (report.coverage.entries === report.contents.length &&
        states === report.contents.length);
};
