import { createEvidence } from "../../domain/evidence.js";
import { inspectPlaywrightTraceInputSchema } from "../../domain/playwrightTrace/playwrightTraceQuery.js";
import { PLAYWRIGHT_TRACE_OPERATION as operation, PLAYWRIGHT_TRACE_PROVIDER, playwrightTraceLimits, playwrightTraceSchema, } from "../../domain/playwrightTrace/playwrightTrace.js";
import { parseAnalysisInput } from "../AnalysisInput.js";
import { artifactFailureObservation, completeProviderEvidence, retainProjectedArtifactObservation, } from "../ProviderOperationExecution.js";
const evidence = (report, traceLimits) => createEvidence({
    path: report.artifact.path,
    format: "file",
    sha256: report.artifact.sha256,
}, PLAYWRIGHT_TRACE_PROVIDER, {
    operation,
    predicateType: "rea.playwright-trace-inventory",
    parameters: {
        path: report.artifact.path,
        decoder_profile: "playwright-trace-v10",
        ...(traceLimits === undefined ? {} : { trace_limits: traceLimits }),
    },
    result: report,
    confidence: "observed",
    limitations: report.limitations,
    locations: [{ kind: "artifact-path", path: report.artifact.path }],
});
export class PlaywrightTraceService {
    port;
    constructor(port) {
        this.port = port;
    }
    async inspect(raw, signal) {
        const parsed = parseAnalysisInput(operation, raw, inspectPlaywrightTraceInputSchema, signal);
        if (!parsed.ok)
            return parsed;
        const loaded = await this.port.inspect(parsed.value.path, playwrightTraceLimits(parsed.value.trace_limits), signal);
        if (!loaded.ok) {
            const source = artifactFailureObservation(loaded.error);
            const partial = playwrightTraceSchema.safeParse(source);
            if (partial.success) {
                const projected = evidence(partial.data, parsed.value.trace_limits);
                retainProjectedArtifactObservation(loaded.error, source, projected);
            }
            return loaded;
        }
        return completeProviderEvidence(evidence(loaded.value, parsed.value.trace_limits), signal);
    }
}
