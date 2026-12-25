import { BinaryDiagnosticService } from "./BinaryDiagnosticService.js";
import { artifactRangeLocation, insideArtifact } from "./artifactRange.js";
import { inspectNativeInitializersInputSchema, nativeInitializersSchema, } from "../../domain/native/nativeInitializers.js";
import * as inspection from "../ArtifactInspectionExecution.js";
import { observedFileEvidence } from "../observedFileEvidence.js";
import { machoSelectionAnswersArchitecture, machoSliceFamily, } from "../../domain/apple/machoTargetSelection.js";
const OPERATION = "inspect_native_initializers";
export class NativeInitializersService extends BinaryDiagnosticService {
    inspect(rawInput, options) {
        return inspection.executeArtifactInspection({
            operation: OPERATION,
            inputSchema: inspectNativeInitializersInputSchema,
            outputSchema: nativeInitializersSchema,
            provider: this.provider,
            invalidOutputMessage: "Native initializer provider returned malformed output or changed artifact identity.",
            validateReport: inspection.reportAtPath(validReport),
            buildEvidence: (value, identity, parameters) => observedFileEvidence(value, identity, OPERATION, parameters, value.entries.flatMap(({ slot_file_offset: offset, slot_bytes: bytes }) => offset === null
                ? []
                : [artifactRangeLocation({ offset, bytes })]), {
                format: value.slice === null ? value.format : "mach-o-universal",
                ...(value.architecture === null
                    ? {}
                    : { architecture: value.architecture }),
            }),
        }, rawInput, options);
    }
}
const validReport = (report, input) => {
    const { coverage } = report;
    const slice = report.slice;
    if (!machoSelectionAnswersArchitecture(slice, input.architecture))
        return false;
    if (slice !== null &&
        input.architecture !== undefined &&
        (report.format !== "mach-o" ||
            slice.architecture !== machoSliceFamily(input.architecture) ||
            report.machine !== slice.cpu_type ||
            report.architecture !== machoSliceFamily(input.architecture)))
        return false;
    const inside = insideArtifact(report.artifact.bytes);
    const imageStart = slice?.file_offset ?? 0;
    const imageEnd = slice === null ? report.artifact.bytes : slice.file_offset + slice.size;
    const insideImage = (offset, bytes) => offset === null || (offset >= imageStart && bytes <= imageEnd - offset);
    if ((slice !== null &&
        !inside({ offset: slice.file_offset, bytes: slice.size })) ||
        report.artifact.bytes > input.max_file_bytes ||
        coverage.offset !== input.offset ||
        coverage.limit !== input.limit ||
        report.entries.length !== coverage.returned_entries ||
        report.entries.length > input.limit ||
        coverage.returned_entries + coverage.offset >
            Math.max(coverage.examined_entries, coverage.offset) ||
        (coverage.status === "complete") !== (report.status === "parsed"))
        return false;
    return report.entries.every((entry, position) => entry.index === coverage.offset + position &&
        insideImage(entry.slot_file_offset, entry.slot_bytes) &&
        insideImage(entry.value_file_offset, 1));
};
