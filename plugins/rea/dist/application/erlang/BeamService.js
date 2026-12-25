import { ArtifactProviderService } from "../ArtifactProviderService.js";
import { inspectErlangBeamInputSchema, erlangBeamSchema, } from "../../domain/erlang/beam.js";
import { observedFileEvidence } from "../observedFileEvidence.js";
import * as inspection from "../ArtifactInspectionExecution.js";
import { artifactRangeLocation, insideArtifact, } from "../binaryDiagnostics/artifactRange.js";
const OPERATION = "inspect_erlang_beam";
export class BeamService extends ArtifactProviderService {
    inspect(rawInput, options) {
        return inspection.executeArtifactInspection({
            operation: OPERATION,
            inputSchema: inspectErlangBeamInputSchema,
            outputSchema: erlangBeamSchema,
            provider: this.provider,
            retainCompletedReport: true,
            invalidOutputMessage: "BEAM provider returned malformed output or changed artifact identity.",
            validateReport: inspection.reportAtPath(validReport),
            buildEvidence: (value, identity, parameters) => observedFileEvidence(value, identity, OPERATION, parameters, [
                artifactRangeLocation(value.form.location),
            ]),
        }, rawInput, options);
    }
}
const validReport = (report, { max_chunks, max_atoms, max_file_bytes }) => {
    const inside = insideArtifact(report.artifact.bytes);
    if (report.artifact.bytes > max_file_bytes ||
        report.coverage.examined_chunks > max_chunks ||
        report.chunks.length > max_chunks ||
        report.coverage.atoms > max_atoms ||
        (report.atoms !== null && report.atoms.length > max_atoms))
        return false;
    if (!inside(report.form.location))
        return false;
    if (report.code !== null && !inside(report.code.instructions))
        return false;
    return report.chunks.every((chunk) => inside(chunk.location) && inside(chunk.payload.location));
};
