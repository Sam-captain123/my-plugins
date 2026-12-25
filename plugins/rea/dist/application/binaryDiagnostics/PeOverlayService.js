import { BinaryDiagnosticService } from "./BinaryDiagnosticService.js";
import { createEvidence } from "../../domain/evidence.js";
import { inspectPeOverlayInputSchema, peOverlaySchema, } from "../../domain/native/peOverlay.js";
import { peSubjectArchitecture } from "../../domain/peMachine.js";
import { callerAnalysisParameters } from "../AnalysisInput.js";
import * as inspection from "../ArtifactInspectionExecution.js";
import { artifactRangeLocation } from "./artifactRange.js";
const OPERATION = "inspect_pe_overlay";
export class PeOverlayService extends BinaryDiagnosticService {
    inspect(rawInput, options) {
        const selectedParameters = callerAnalysisParameters(rawInput);
        return inspection.executeArtifactInspection({
            operation: OPERATION,
            inputSchema: inspectPeOverlayInputSchema,
            outputSchema: peOverlaySchema,
            provider: this.provider,
            invalidOutputMessage: "PE overlay provider returned malformed output or changed artifact identity.",
            validateReport: inspection.reportAtPath((report, parameters) => report.artifact.bytes <= parameters.max_file_bytes),
            buildEvidence: (value, identity, parameters) => {
                const architecture = peSubjectArchitecture(value.machine, value.format);
                const locations = [
                    { kind: "artifact-path", path: value.artifact.path },
                    ...value.ranges.map(({ offset, size }) => artifactRangeLocation({ offset, bytes: size })),
                ];
                return createEvidence({
                    path: value.artifact.path,
                    format: "pe",
                    sha256: value.artifact.sha256,
                    ...(architecture === undefined ? {} : { architecture }),
                }, identity, {
                    operation: OPERATION,
                    parameters: selectedParameters(parameters),
                    result: value,
                    confidence: "derived",
                    limitations: value.limitations,
                    locations,
                });
            },
        }, rawInput, options);
    }
}
