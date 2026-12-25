import { ArtifactProviderService } from "../ArtifactProviderService.js";
import { inspectVsixPackageInputSchema, vsixPackageSchema, } from "../../domain/vsix/vsixPackage.js";
import { callerAnalysisParameters } from "../AnalysisInput.js";
import { observedFileEvidenceFor } from "../observedFileEvidence.js";
import * as inspection from "../ArtifactInspectionExecution.js";
const OPERATION = "inspect_vsix_package";
export class VsixPackageService extends ArtifactProviderService {
    inspect(rawInput, options) {
        const selectedParameters = callerAnalysisParameters(rawInput);
        return inspection.executeArtifactInspection({
            operation: OPERATION,
            inputSchema: inspectVsixPackageInputSchema,
            outputSchema: vsixPackageSchema,
            provider: this.provider,
            invalidOutputMessage: "VS Code vsix provider returned malformed output or changed artifact identity.",
            validateReport: inspection.reportAtPath(validReport),
            buildEvidence: observedFileEvidenceFor(OPERATION, selectedParameters),
        }, rawInput, options);
    }
}
const validReport = (report, input) => {
    if (report.artifact.bytes > input.max_file_bytes ||
        report.coverage.entries > input.max_entries ||
        report.coverage.examined_manifest_bytes > input.max_manifest_bytes * 4 ||
        (report.vsixmanifest?.bytes ?? 0) > input.max_manifest_bytes ||
        (report.package_json?.bytes ?? 0) > input.max_manifest_bytes ||
        report.interesting_members.some((member) => member.sha256 !== null &&
            member.bytes !== null &&
            member.bytes > input.max_member_bytes))
        return false;
    return report.coverage.entries === report.contents.length;
};
