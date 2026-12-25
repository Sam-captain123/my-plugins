import { BinaryDiagnosticService } from "./BinaryDiagnosticService.js";
import { machoSelectionAnswersArchitecture, metadataReportSubjectFacts, } from "../../domain/apple/machoTargetSelection.js";
import { dwarfUnitsSchema, inspectDwarfUnitsInputSchema, } from "../../domain/native/dwarfUnits.js";
import { callerAnalysisParameters } from "../AnalysisInput.js";
import * as inspection from "../ArtifactInspectionExecution.js";
import { observedFileEvidence } from "../observedFileEvidence.js";
import { artifactRangeLocation } from "./artifactRange.js";
const OPERATION = "inspect_dwarf_units";
export class DwarfUnitsService extends BinaryDiagnosticService {
    inspect(rawInput, options) {
        return inspection.executeArtifactInspection({
            operation: OPERATION,
            inputSchema: inspectDwarfUnitsInputSchema,
            outputSchema: dwarfUnitsSchema,
            provider: this.provider,
            invalidOutputMessage: "DWARF compile-unit provider returned malformed output or changed artifact identity.",
            validateReport: inspection.reportAtPath(validReport),
            buildEvidence: (value, identity, parameters) => {
                const locations = [
                    ...value.sections.flatMap((section) => section.size === 0
                        ? []
                        : [
                            artifactRangeLocation({
                                offset: section.offset,
                                bytes: section.size,
                            }),
                        ]),
                    ...value.units.flatMap((unit) => unit.file_offset === null
                        ? []
                        : [
                            artifactRangeLocation({
                                offset: unit.file_offset,
                                bytes: unit.length,
                            }),
                        ]),
                ];
                return observedFileEvidence(value, identity, OPERATION, callerAnalysisParameters(rawInput)(parameters), locations, metadataReportSubjectFacts(value));
            },
        }, rawInput, options);
    }
}
const validReport = (report, input) => {
    if (report.artifact.bytes > input.max_file_bytes)
        return false;
    if (report.page.offset !== input.offset || report.page.limit !== input.limit)
        return false;
    return machoSelectionAnswersArchitecture(report.selected_slice, input.architecture);
};
