import { BinaryDiagnosticService } from "./BinaryDiagnosticService.js";
import { fileOffsetRangeLocation } from "./artifactRange.js";
import { firmwareSvdEvidenceFields } from "./firmwareSvdEvidence.js";
import { AnalysisInputError } from "../../domain/analysisErrorCore.js";
import { createImmutableEvidenceSteps, } from "../../domain/evidence.js";
import { freezeOwnedJsonSnapshotSteps } from "../../domain/immutableJson.js";
import { firmwareMmioReportSchema, inspectFirmwareMmioInputSchema, isLiteralPoolArchitecture, mmioAccessCountsMatch, } from "../../domain/firmware/firmwareMmio.js";
import { validateLiteralPoolAddressAlignment } from "../../domain/firmware/firmwareLiteralPoolScanner.js";
import { err, ok } from "../../domain/result.js";
import { callerAnalysisParameters } from "../AnalysisInput.js";
import * as inspection from "../ArtifactInspectionExecution.js";
const OPERATION = "inspect_firmware_mmio";
const validMmioReport = (report, input) => report.artifact.bytes <= input.max_file_bytes &&
    report.architecture === input.architecture &&
    report.mmio_only === input.mmio_only &&
    report.scan_range.start === input.scan_offset &&
    report.scan_range.end - report.scan_range.start <= input.max_scan_bytes &&
    report.scan_range.end <= report.artifact.bytes &&
    report.decoder.kind ===
        (isLiteralPoolArchitecture(input.architecture)
            ? "literal_pool"
            : "split_immediate") &&
    mmioAccessCountsMatch(report);
const buildEvidenceObservation = (value, selected) => {
    const { parameters, limitations } = firmwareSvdEvidenceFields(selected, value.limitations);
    return {
        operation: OPERATION,
        parameters,
        result: value,
        confidence: "derived",
        limitations,
        locations: [
            { kind: "artifact-path", path: value.artifact.path },
            fileOffsetRangeLocation(value.scan_range.start, value.scan_range.end),
        ],
    };
};
export class FirmwareMmioService extends BinaryDiagnosticService {
    inspect(rawInput, options) {
        const selectCallerParameters = callerAnalysisParameters(rawInput);
        return inspection.executeArtifactInspection({
            operation: OPERATION,
            inputSchema: inspectFirmwareMmioInputSchema,
            outputSchema: firmwareMmioReportSchema,
            provider: this.provider,
            retainCompletedReport: true,
            invalidOutputMessage: "Firmware MMIO provider returned malformed output or mismatched artifact identity.",
            checkInput: (input) => {
                if (!isLiteralPoolArchitecture(input.architecture)) {
                    return ok(undefined);
                }
                const staticCheck = validateLiteralPoolAddressAlignment({
                    architecture: input.architecture,
                    baseAddressHex: input.base_address,
                    scanOffset: input.scan_offset,
                });
                return staticCheck.issues.length > 0
                    ? err(new AnalysisInputError(OPERATION, undefined, staticCheck.issues))
                    : ok(undefined);
            },
            validateReport: inspection.reportAtPath(validMmioReport),
            buildEvidence: {
                partialObservation: (report) => report,
                steps: function* (value, identity, parameters) {
                    const snapshot = yield* freezeOwnedJsonSnapshotSteps(value);
                    return yield* createImmutableEvidenceSteps({
                        path: snapshot.artifact.path,
                        format: "file",
                        sha256: snapshot.artifact.sha256,
                    }, identity, buildEvidenceObservation(snapshot, selectCallerParameters(parameters)));
                },
            },
        }, rawInput, options);
    }
}
