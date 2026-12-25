import { BinaryDiagnosticService } from "./BinaryDiagnosticService.js";
import { createEvidence } from "../../domain/evidence.js";
import { firmwareArchitectureCandidatesSchema, inspectFirmwareArchitectureCandidatesInputSchema, } from "../../domain/firmware/firmwareArchitectureCandidates.js";
import { callerAnalysisParameters } from "../AnalysisInput.js";
import * as inspection from "../ArtifactInspectionExecution.js";
import { fileOffsetRangeLocation } from "./artifactRange.js";
const OPERATION = "inspect_firmware_architecture_candidates";
const reportLocations = (report) => {
    const seen = new Set();
    const ranges = [];
    for (const candidate of report.candidates) {
        for (const loc of candidate.locations) {
            const key = `${loc.start}:${loc.end}`;
            if (seen.has(key))
                continue;
            seen.add(key);
            ranges.push(fileOffsetRangeLocation(loc.start, loc.end));
        }
    }
    return [
        { kind: "artifact-path", path: report.artifact.path },
        ...ranges,
    ];
};
const validReport = (report, input) => {
    if (report.artifact.bytes > input.max_file_bytes)
        return false;
    if (report.coverage.total_bytes !== report.artifact.bytes)
        return false;
    if (report.coverage.examined_bytes > report.artifact.bytes)
        return false;
    if (report.coverage.examined_bytes > input.max_scan_bytes)
        return false;
    if ((report.status === "candidates_found") !== report.candidates.length > 0) {
        return false;
    }
    if (report.candidates.some((candidate, index) => candidate.rank !== index + 1)) {
        return false;
    }
    if (report.elf_census.tallies.length + report.elf_census.omitted_tallies !==
        report.elf_census.distinct_buckets) {
        return false;
    }
    return true;
};
export class FirmwareArchitectureCandidatesService extends BinaryDiagnosticService {
    inspect(rawInput, options) {
        const selectedParameters = callerAnalysisParameters(rawInput);
        return inspection.executeArtifactInspection({
            operation: OPERATION,
            inputSchema: inspectFirmwareArchitectureCandidatesInputSchema,
            outputSchema: firmwareArchitectureCandidatesSchema,
            provider: this.provider,
            retainCompletedReport: true,
            invalidOutputMessage: "Firmware architecture candidate provider returned malformed output or changed artifact identity.",
            validateReport: inspection.reportAtPath(validReport),
            buildEvidence: (value, identity, parameters) => createEvidence({
                path: value.artifact.path,
                format: "file",
                sha256: value.artifact.sha256,
            }, identity, {
                operation: OPERATION,
                parameters: selectedParameters(parameters),
                result: value,
                confidence: value.candidates[0]?.confidence ?? "observed",
                limitations: value.limitations,
                locations: reportLocations(value),
            }),
        }, rawInput, options);
    }
}
