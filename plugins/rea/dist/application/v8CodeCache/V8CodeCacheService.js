import { ArtifactProviderService } from "../ArtifactProviderService.js";
import { inspectV8CodeCacheInputSchema, v8CodeCacheSchema, } from "../../domain/v8/v8CodeCache.js";
import { observedFileEvidence } from "../observedFileEvidence.js";
import * as inspection from "../ArtifactInspectionExecution.js";
import { artifactRangeLocation } from "../binaryDiagnostics/artifactRange.js";
const OPERATION = "inspect_v8_code_cache";
export class V8CodeCacheService extends ArtifactProviderService {
    inspect(rawInput, options) {
        return inspection.executeArtifactInspection({
            operation: OPERATION,
            inputSchema: inspectV8CodeCacheInputSchema,
            outputSchema: v8CodeCacheSchema,
            provider: this.provider,
            retainCompletedReport: true,
            invalidOutputMessage: "V8 code cache provider returned malformed output or changed artifact identity.",
            validateReport: inspection.reportAtPath(validReport),
            buildEvidence: (value, identity, parameters) => observedFileEvidence(value, identity, OPERATION, parameters, [
                artifactRangeLocation(value.payload),
            ]),
        }, rawInput, options);
    }
}
const validReport = (report, input) => {
    if (report.artifact.bytes > input.max_file_bytes)
        return false;
    if (report.embedded_strings.length > input.max_strings)
        return false;
    return report.embedded_strings.every((observation) => observation.bytes >= input.min_string_bytes);
};
