import { BinaryDiagnosticService } from "./BinaryDiagnosticService.js";
import { artifactRangeLocation, insideArtifact } from "./artifactRange.js";
import { observedFileEvidence } from "../observedFileEvidence.js";
import { inspectElfNotesInputSchema, elfNotesSchema, } from "../../domain/native/elfNotes.js";
import { elfArchitecture } from "../../domain/elfFixedHeader.js";
import * as inspection from "../ArtifactInspectionExecution.js";
const OPERATION = "inspect_elf_notes";
export class ElfNotesService extends BinaryDiagnosticService {
    inspect(rawInput, options) {
        return inspection.executeArtifactInspection({
            operation: OPERATION,
            inputSchema: inspectElfNotesInputSchema,
            outputSchema: elfNotesSchema,
            provider: this.provider,
            retainCompletedReport: true,
            invalidOutputMessage: "ELF note provider returned malformed output or changed artifact identity.",
            validateReport: inspection.reportAtPath(validReport),
            buildEvidence: (value, identity, parameters) => {
                const architecture = elfArchitecture(value.machine);
                return observedFileEvidence(value, identity, OPERATION, parameters, value.tables.map((table) => artifactRangeLocation(table.location)), {
                    format: "elf",
                    ...(architecture === undefined ? {} : { architecture }),
                });
            },
        }, rawInput, options);
    }
}
const validReport = (report, { max_entries, max_file_bytes }) => {
    const inside = insideArtifact(report.artifact.bytes);
    if (report.artifact.bytes > max_file_bytes ||
        report.coverage.examined_entries > max_entries ||
        report.entries.length !== report.coverage.examined_entries ||
        report.tables.length !== report.coverage.examined_tables)
        return false;
    return (report.tables.every((table) => inside(table.location)) &&
        report.entries.every((entry) => inside(entry.location) && inside(entry.descriptor.location)));
};
