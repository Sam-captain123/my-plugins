import { BinaryDiagnosticService } from "./BinaryDiagnosticService.js";
import { artifactRangeLocation, insideArtifact } from "./artifactRange.js";
import { AnalysisOutputError } from "../../domain/analysisErrorCore.js";
import { observedFileEvidence } from "../observedFileEvidence.js";
import { elfDependenciesSchema, inspectElfDependenciesInputSchema, } from "../../domain/native/elfDependencies.js";
import { BINARY_ARCHITECTURES } from "../../domain/binaryTargetTypes.js";
import { elfArchitecture } from "../../domain/elfFixedHeader.js";
import { err } from "../../domain/result.js";
import { completeProviderEvidence, retainCompletedArtifactEvidence, } from "../ProviderOperationExecution.js";
import { callerAnalysisParameters, parseAnalysisInput, } from "../AnalysisInput.js";
const OPERATION = "inspect_elf_dependencies";
export class ElfDependenciesService extends BinaryDiagnosticService {
    async inspect(rawInput, options) {
        const input = parseAnalysisInput(OPERATION, rawInput, inspectElfDependenciesInputSchema, options?.signal);
        if (!input.ok)
            return input;
        const parameters = callerAnalysisParameters(rawInput)(input.value);
        const result = await this.provider.inspect(input.value, options);
        const source = result.ok ? result.value : result.error.partialObservation;
        if (!result.ok && source === undefined)
            return result;
        const report = elfDependenciesSchema.safeParse(source);
        if (!report.success ||
            report.data.artifact.path !== input.value.path ||
            !validReport(report.data, input.value))
            return result.ok
                ? err(new AnalysisOutputError(OPERATION, "ELF dependency provider returned malformed output or changed artifact identity."))
                : result;
        const value = report.data;
        const mapped = elfArchitecture(value.machine);
        const architecture = BINARY_ARCHITECTURES.find((supported) => supported === mapped);
        const evidence = observedFileEvidence(value, this.provider.identity, OPERATION, parameters, rangesOf(value).map(artifactRangeLocation), {
            format: "elf",
            ...(architecture === undefined ? {} : { architecture }),
        });
        if (!result.ok) {
            retainCompletedArtifactEvidence(result.error, evidence);
            return result;
        }
        return completeProviderEvidence(evidence, options?.signal);
    }
}
const rangesOf = (report) => [
    report.interpreter.location,
    report.dynamic.location,
    report.version_requirements.location,
    report.version_definitions.location,
].filter((range) => range !== null && range !== undefined);
const validReport = (report, input) => {
    if (report.artifact.bytes > input.max_file_bytes ||
        report.needed.length > input.max_needed ||
        report.imports.length > input.max_imports ||
        report.coverage.examined_versions > input.max_versions)
        return false;
    return rangesOf(report).every(insideArtifact(report.artifact.bytes));
};
