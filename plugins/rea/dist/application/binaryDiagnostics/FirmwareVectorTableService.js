import { BinaryDiagnosticService } from "./BinaryDiagnosticService.js";
import { fileOffsetRangeLocation } from "./artifactRange.js";
import { firmwareSvdEvidenceFields } from "./firmwareSvdEvidence.js";
import { createEvidence } from "../../domain/evidence.js";
import { firmwareVectorTableSchema, vectorTableCountsMatch, inspectFirmwareVectorTableInputSchema, } from "../../domain/firmware/firmwareVectorTable.js";
import { callerAnalysisParameters } from "../AnalysisInput.js";
import { executeArtifactInspection } from "../ArtifactInspectionExecution.js";
const OPERATION = "inspect_firmware_vector_table";
const validVectorReport = (report, input) => {
    if (report.artifact.path !== input.path)
        return false;
    if (report.artifact.bytes > input.max_file_bytes)
        return false;
    if (report.architecture !== input.architecture)
        return false;
    if (report.vector_table_offset !== input.vector_table_offset)
        return false;
    if (report.examined_entries > input.max_entries)
        return false;
    if (report.table_file_range.end > report.artifact.bytes)
        return false;
    if ((input.architecture === "riscv") !== (report.riscv_table_shape !== null))
        return false;
    if (input.architecture !== "avr" && report.avr_slot_bytes !== null)
        return false;
    if (input.architecture === "avr" &&
        input.avr_slot_bytes !== undefined &&
        report.avr_slot_bytes !== input.avr_slot_bytes)
        return false;
    if (input.architecture === "riscv" && report.reset_code_address !== null)
        return false;
    if (input.architecture !== "riscv" && report.trap_entry_address !== null)
        return false;
    return vectorTableCountsMatch(report);
};
export class FirmwareVectorTableService extends BinaryDiagnosticService {
    inspect(rawInput, options) {
        return executeArtifactInspection({
            operation: OPERATION,
            inputSchema: inspectFirmwareVectorTableInputSchema,
            outputSchema: firmwareVectorTableSchema,
            provider: this.provider,
            retainCompletedReport: true,
            invalidOutputMessage: "Firmware vector table provider returned malformed output or mismatched artifact identity.",
            validateReport: validVectorReport,
            buildEvidence: (value, identity, parameters) => {
                const { parameters: evidenceParams, limitations } = firmwareSvdEvidenceFields(callerAnalysisParameters(rawInput)(parameters), value.limitations);
                return createEvidence({
                    path: value.artifact.path,
                    format: "file",
                    sha256: value.artifact.sha256,
                }, identity, {
                    operation: OPERATION,
                    parameters: evidenceParams,
                    result: value,
                    confidence: "derived",
                    limitations,
                    locations: [
                        { kind: "artifact-path", path: value.artifact.path },
                        fileOffsetRangeLocation(value.table_file_range.start, value.table_file_range.end),
                    ],
                });
            },
        }, rawInput, options);
    }
}
