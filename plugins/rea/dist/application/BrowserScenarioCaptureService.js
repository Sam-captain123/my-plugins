import { createBrowserScenarioEvidence } from "./BrowserScenarioEvidence.js";
import { AnalysisCapabilityUnavailableError, cancelledBy, } from "../domain/analysisErrorCore.js";
import { err } from "../domain/result.js";
import { browserScenarioCaptureSchema } from "../domain/browserScenarioCapture.js";
import { completeProviderEvidence, keepIncompleteObservation, parseProviderJsonReport, } from "./ProviderOperationExecution.js";
import { jsonValueSchema } from "../domain/jsonValue.js";
const OPERATION = "capture_browser_scenario";
const PROVIDER_ID = "rea-playwright-browser-scenario";
export const captureBrowserScenario = async (provider, scenario, options = {}) => {
    if (provider === undefined)
        return err(new AnalysisCapabilityUnavailableError(PROVIDER_ID, OPERATION, "browser scenario provider is not configured"));
    if (options.signal?.aborted)
        return err(cancelledBy(OPERATION, options.signal));
    const captured = await provider.captureScenario(scenario, options);
    if (!captured.ok) {
        keepIncompleteObservation(captured.error, OPERATION, "Browser scenario provider retained a non-JSON incomplete observation.");
        const seen = new Set();
        const promoted = new Map();
        let owner = captured.error;
        while (owner !== undefined && !seen.has(owner)) {
            seen.add(owner);
            const partial = owner.partialObservation;
            if (partial !== undefined &&
                "kind" in partial &&
                partial.kind === "browser-scenario-observation") {
                const report = browserScenarioCaptureSchema.safeParse(partial.capture);
                if (report.success &&
                    report.data.steps.every(({ status }) => status === "completed")) {
                    const evidence = promoted.get(partial) ??
                        createBrowserScenarioEvidence(scenario, {
                            source: jsonValueSchema.parse(partial.capture),
                            facts: report.data,
                        }, provider.identity());
                    promoted.set(partial, evidence);
                    owner.partialObservation = evidence;
                }
            }
            owner = owner.cleanupPrimary;
        }
        return captured;
    }
    const report = parseProviderJsonReport(OPERATION, captured.value, browserScenarioCaptureSchema, "Browser scenario provider returned non-JSON capture data.", "Browser scenario provider returned a malformed completed capture.");
    if (!report.ok)
        return report;
    return completeProviderEvidence(createBrowserScenarioEvidence(scenario, report.value, provider.identity()), options.signal);
};
