import { classifyProviderFailure, } from "../providers/classifyProviderFailure.js";
import { CDP_BROWSER_PROVIDER_IDENTITY } from "../domain/comparisonEvidenceIdentity.js";
import { comparePngScreenshots } from "../domain/pngVisualDiff.js";
import { ProviderAdapterError } from "../domain/providerAdapterError.js";
import { BrowserObservationError } from "../domain/browserObservationError.js";
import { webBundleAcquisitionPartialObservationSchema, webBundleAnalysisSchema, } from "../domain/webBundleAnalysis.js";
import { webObservationSessionSchema, } from "../domain/browserSession.js";
import { webMcpDiscoverySchema, } from "../domain/webMcpDiscovery.js";
import { browserCaptureComparisonSchema, compareBrowserCaptures, } from "../domain/browserCaptureComparison.js";
import { webScreenshotSchema, webScreenshotDiffSchema, } from "../domain/webScreenshot.js";
import { AnalysisCapabilityUnavailableError, AnalysisInputError, cancelledBy, } from "../domain/analysisErrorCore.js";
import { AnalysisError } from "../domain/analysisErrorBase.js";
import { err, ok } from "../domain/result.js";
import { createBrowserEvidence } from "./BrowserEvidence.js";
import { admitBrowserCaptureComparison, resolveBrowserCaptureComparison, } from "./browserCaptureComparisonSources.js";
import { jsonValueSchema } from "../domain/jsonValue.js";
import { completeProviderEvidence, keepIncompleteObservation, parseProviderJsonReport, } from "./ProviderOperationExecution.js";
import { browserTargetListSchema, webPageInspectionSchema, } from "../domain/browserObservationSchemas.js";
const browserResultSchemas = {
    list_browser_targets: browserTargetListSchema,
    inspect_web_page: webPageInspectionSchema,
    analyze_web_bundle: webBundleAnalysisSchema,
    observe_web_session: webObservationSessionSchema,
    discover_webmcp_tools: webMcpDiscoverySchema,
    capture_web_screenshot: webScreenshotSchema,
    compare_web_captures: browserCaptureComparisonSchema,
    compare_web_screenshots: webScreenshotDiffSchema,
};
export const listBrowserTargets = completedBrowserObservation("list_browser_targets", (provider, input, options) => provider.listTargets(input, options));
export const inspectWebPage = async (browser, input, options = {}) => {
    const ready = requireBrowser(browser, "inspect_web_page", options);
    if (!ready.ok)
        return ready;
    const result = await ready.value.inspectPage(input, options);
    if (!result.ok)
        return retainBrowserObservation(result.error, input, ready.value, "inspect_web_page");
    return result.ok
        ? browserEvidence("inspect_web_page", input, result.value, ready.value.identity(), options)
        : result;
};
export const analyzeWebBundle = async (browser, input, options = {}) => {
    const ready = requireBrowser(browser, "analyze_web_bundle", options);
    if (!ready.ok)
        return ready;
    const analyzed = await ready.value.analyzeBundle(input, options);
    if (!analyzed.ok)
        return retainBrowserObservation(analyzed.error, input, ready.value, "analyze_web_bundle");
    return browserEvidence("analyze_web_bundle", input, analyzed.value, ready.value.identity(), options);
};
export const observeWebSession = completedBrowserObservation("observe_web_session", (provider, input, options) => provider.observeSession(input, options));
export const discoverWebMcpTools = completedBrowserObservation("discover_webmcp_tools", (provider, input, options) => provider.discoverWebMcpTools(input, options));
export const compareWebCaptureEvidence = (request, lookup) => compareResolvedWebCaptures(() => admitBrowserCaptureComparison(request, lookup));
export const compareParsedWebCaptureEvidence = (request, lookup) => compareResolvedWebCaptures(() => resolveBrowserCaptureComparison(request, lookup));
const compareResolvedWebCaptures = async (resolve) => {
    const resolved = resolve();
    if (!resolved.ok)
        return resolved;
    const { input, sources } = resolved.value;
    try {
        return browserEvidence("compare_web_captures", input, compareBrowserCaptures(input), CDP_BROWSER_PROVIDER_IDENTITY, {}, sources);
    }
    catch (cause) {
        return err(classifyProviderFailure(cause, comparisonFailureDialect("compare_web_captures")));
    }
};
export const captureWebScreenshot = completedBrowserObservation("capture_web_screenshot", (provider, input, options) => provider.captureScreenshot(input, options));
export const compareWebScreenshotEvidence = async (input) => {
    try {
        return browserEvidence("compare_web_screenshots", input, comparePngScreenshots(input), CDP_BROWSER_PROVIDER_IDENTITY, {});
    }
    catch (cause) {
        if (cause instanceof TypeError)
            return err(new AnalysisInputError("compare_web_screenshots", { cause }, [
                { path: [], reason: "invalid_format", message: cause.message },
            ]));
        return err(classifyProviderFailure(cause, comparisonFailureDialect("compare_web_screenshots")));
    }
};
const comparisonFailureDialect = (operation) => ({
    operation,
    providerId: CDP_BROWSER_PROVIDER_IDENTITY.id,
    attribute: (error) => error instanceof BrowserObservationError
        ? error.forOperation(operation)
        : error,
    unclassified: (cause, details) => new ProviderAdapterError(CDP_BROWSER_PROVIDER_IDENTITY.id, operation, {
        ...details,
        cause,
    }),
});
const requireBrowser = (browser, operation, options) => {
    if (browser === undefined)
        return err(new AnalysisCapabilityUnavailableError("rea-cdp-browser", operation, "browser observation provider is not configured"));
    if (options.signal?.aborted)
        return err(cancelledBy(operation, options.signal));
    return ok(browser);
};
function completedBrowserObservation(operation, observe) {
    return async (browser, input, options = {}) => {
        const ready = requireBrowser(browser, operation, options);
        if (!ready.ok)
            return ready;
        const observed = await observe(ready.value, input, options);
        return observed.ok
            ? browserEvidence(operation, input, observed.value, ready.value.identity(), options)
            : observed;
    };
}
const browserEvidence = (operation, input, result, provider, options, evidenceLinks) => {
    const report = parseProviderJsonReport(operation, result, browserResultSchemas[operation], "Browser provider returned non-JSON observation data.", "Browser provider returned a malformed completed observation.");
    if (!report.ok)
        return report;
    return completeProviderEvidence(createBrowserEvidence(operation, input, {
        ...report.value,
        ...(evidenceLinks === undefined ? {} : { evidenceLinks }),
    }, provider), options.signal);
};
const NON_JSON_BROWSER_OBSERVATION = "Browser provider retained a non-JSON incomplete observation.";
const retainBrowserObservation = (error, input, provider, errorOperation) => {
    keepIncompleteObservation(error, errorOperation, NON_JSON_BROWSER_OBSERVATION);
    const seen = new Set();
    const promoted = new Map();
    let current = error;
    while (current !== undefined && !seen.has(current)) {
        seen.add(current);
        const partial = current.partialObservation;
        if (partial !== undefined) {
            const evidence = promoted.get(partial) ??
                promoteBrowserObservation(partial, input, provider, errorOperation);
            if (evidence !== undefined) {
                promoted.set(partial, evidence);
                current.partialObservation = evidence;
            }
        }
        current = current.cleanupPrimary;
    }
    return err(error);
};
const promoteBrowserObservation = (partial, input, provider, errorOperation) => {
    if (errorOperation === "analyze_web_bundle" &&
        "kind" in partial &&
        partial.kind === "web-bundle-acquisition") {
        const acquisition = webBundleAcquisitionPartialObservationSchema.safeParse(partial);
        if (acquisition.success) {
            return createBrowserEvidence("analyze_web_bundle", input, { source: jsonValueSchema.parse(partial), facts: acquisition.data }, provider.identity());
        }
    }
    if (errorOperation === "analyze_web_bundle" &&
        !("evidence_id" in partial) &&
        "observations" in partial &&
        "capture" in partial) {
        const bundle = webBundleAnalysisSchema.safeParse(partial);
        if (bundle.success) {
            return createBrowserEvidence("analyze_web_bundle", input, { source: jsonValueSchema.parse(partial), facts: bundle.data }, provider.identity());
        }
    }
    else if (!("evidence_id" in partial) &&
        "target" in partial &&
        "network" in partial &&
        "capture_window" in partial) {
        const inspection = webPageInspectionSchema.safeParse(partial);
        if (inspection.success) {
            const pageInput = "fetch_source_maps" in input
                ? (({ fetch_source_maps: _fetchSourceMaps, ...page }) => page)(input)
                : input;
            return createBrowserEvidence("inspect_web_page", pageInput, { source: jsonValueSchema.parse(partial), facts: inspection.data }, provider.identity());
        }
    }
    return undefined;
};
