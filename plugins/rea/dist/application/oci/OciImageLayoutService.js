import { ArtifactProviderService } from "../ArtifactProviderService.js";
import { recognizeEvidence } from "../../domain/evidenceValidation.js";
import { inspectOciImageLayoutInputSchema, ociImageLayoutSchema, } from "../../domain/oci/imageLayout.js";
import { createOciImageLayoutEvidence, INSPECT_OCI_IMAGE_LAYOUT_OPERATION, } from "../../domain/oci/imageLayoutEvidence.js";
import { callerAnalysisParameters } from "../AnalysisInput.js";
import * as inspection from "../ArtifactInspectionExecution.js";
export class OciImageLayoutService extends ArtifactProviderService {
    inspect(rawInput, options) {
        const provider = {
            identity: this.provider.identity,
            inspect: async (input, executionOptions) => {
                const result = await this.provider.inspect(input, executionOptions);
                if (!result.ok)
                    unwrapProviderReport(result.error, input);
                return result;
            },
        };
        return inspection.executeArtifactInspection({
            operation: INSPECT_OCI_IMAGE_LAYOUT_OPERATION,
            inputSchema: inspectOciImageLayoutInputSchema,
            outputSchema: ociImageLayoutSchema,
            provider,
            retainCompletedReport: true,
            invalidOutputMessage: "OCI image layout provider returned malformed output or changed artifact identity.",
            validateReport: inspection.reportAtPath(validReport),
            buildEvidence: (report, identity, parameters) => createOciImageLayoutEvidence(identity, callerAnalysisParameters(rawInput)(parameters), report),
        }, rawInput, options);
    }
}
const unwrapProviderReport = (error, input) => {
    const source = error.partialObservation;
    const recognized = recognizeEvidence(source);
    if (!recognized.ok ||
        recognized.value?.operation !== INSPECT_OCI_IMAGE_LAYOUT_OPERATION)
        return;
    const report = ociImageLayoutSchema.safeParse(recognized.value.normalized_result);
    if (!report.success ||
        report.data.artifact.path !== input.path ||
        !validReport(report.data, input))
        return;
    const raw = recognized.value
        .normalized_result;
    const seen = new Set();
    for (let owner = error; owner !== undefined && !seen.has(owner); owner = owner.cleanupPrimary) {
        seen.add(owner);
        if (owner.partialObservation === source)
            owner.partialObservation = raw;
    }
};
const validReport = (report, input) => {
    if (report.coverage.entries_examined > input.max_entries ||
        report.coverage.json_bytes_read >
            input.max_json_bytes * (2 + 2 * input.max_descriptors))
        return false;
    if (report.indexes.some((index) => index.depth > input.max_index_depth))
        return false;
    return report.artifact.format === "directory";
};
