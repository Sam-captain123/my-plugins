import { finalizedResult, runOwned } from "../providers/runOwned.js";
import { DEFAULT_JAVASCRIPT_MEMBER_MUTATION_ALLOWANCE, } from "../domain/javascript/javascriptSemanticWorkAllowance.js";
import { sanitizeBrowserUrl, FILE_PAGE_ORIGIN, } from "../domain/browserObservation.js";
import { browserTargetListSchema, webPageInspectionSchema, } from "../domain/browserObservationSchemas.js";
import { IsolatedWebBundleAnalyzer, } from "./IsolatedWebBundleAnalyzer.js";
import { sourceMapsWithCaptureExclusions } from "../domain/webSourceMapCoverage.js";
import { webSourceMapFetchPartialObservationSchema, } from "../domain/webBundleAnalysis.js";
import { webObservationSessionSchema, } from "../domain/browserSession.js";
import { webMcpDiscoverySchema, } from "../domain/webMcpDiscovery.js";
import { webScreenshotSchema, } from "../domain/webScreenshot.js";
import { AnalysisError, } from "../domain/analysisErrorBase.js";
import { analysisErrorWithCancellation } from "../domain/analysisErrorCancellation.js";
import { providerCleanupErrorFromFailures } from "../domain/analysisErrorCleanup.js";
import { cancelledBy, carriedReason, isAborted, } from "../domain/analysisErrorCore.js";
import { BrowserObservationError } from "../domain/browserObservationError.js";
import { ProviderAdapterError } from "../domain/providerAdapterError.js";
import { ProviderCleanupError } from "../domain/providerCleanupError.js";
import { err, ok } from "../domain/result.js";
import { hasCdpTargetWebSocket, } from "./CdpEndpoint.js";
import { attachCdpTargetSession, closeCdpTargetSession, openCdpEndpoint, openCdpTargetSession, } from "./CdpTargetSession.js";
import { capturePage } from "./CdpPageCapture.js";
import { selectedCdpCommandTimeoutMs, selectedCdpDiscoveryTimeoutMs, } from "../domain/browserDeadline.js";
import { fetchWebSourceMaps } from "./WebSourceMapFetcher.js";
import { authorizeCdpTarget } from "./CdpAuthorizedTarget.js";
import { CdpCommandRejection } from "./CdpCommandRejection.js";
import { observeCdpSession } from "./CdpObservationSession.js";
import { discoverWebMcp } from "./CdpWebMcpDiscovery.js";
import { captureCdpScreenshot } from "./CdpScreenshot.js";
import { ArtifactResourceScope } from "../resources/index.js";
import { artifactCloseFailureDialect } from "../providers/artifactCloseFailure.js";
import { classifyProviderFailure } from "../providers/classifyProviderFailure.js";
import { CDP_BROWSER_PROVIDER_IDENTITY } from "../domain/comparisonEvidenceIdentity.js";
import { compareUnicodeCodePoints } from "../domain/unicodeCodePointOrder.js";
import { CdpTargetSessionOwner, bindCdpTransportCleanup, } from "./CdpTargetSessionOwner.js";
import { errorMessage } from "../kernel/errorMessage.js";
import { RetryableClose } from "../kernel/RetryableClose.js";
import { fileScopeKey, fileUrlScopeKey } from "./CdpFileScope.js";
export class CdpBrowserProvider {
    #owner = new CdpTargetSessionOwner();
    #unclosedFiles = new ArtifactResourceScope();
    #bundleAnalyzer;
    #activeOperations = 0;
    #closing = false;
    #closeAttempt = new RetryableClose();
    #idleWaiters = new Set();
    #memberMutationAllowance;
    constructor(admission, memberMutationAllowance = () => ok(DEFAULT_JAVASCRIPT_MEMBER_MUTATION_ALLOWANCE)) {
        this.#bundleAnalyzer = new IsolatedWebBundleAnalyzer(undefined, admission);
        this.#memberMutationAllowance = memberMutationAllowance;
    }
    async close() {
        this.#closing = true;
        return await this.#closeAttempt.run(() => this.#closeResources());
    }
    async #closeResources() {
        const drained = this.#waitForActiveOperations();
        const outcomes = await Promise.allSettled([
            drained.then(() => this.#owner.close()),
            this.#bundleAnalyzer.close(),
            drained.then(async () => {
                try {
                    await this.#unclosedFiles.retryCleanup();
                }
                catch (cause) {
                    throw classifyProviderFailure(cause, artifactCloseFailureDialect(CDP_BROWSER_PROVIDER_IDENTITY.id, "analyze_web_bundle", "retained browser page files"));
                }
            }),
        ]);
        const failures = outcomes.flatMap((outcome) => outcome.status === "rejected" ? [outcome.reason] : []);
        if (failures.length === 1)
            throw failures[0];
        if (failures.length > 1) {
            const typed = failures.filter((failure) => failure instanceof AnalysisError);
            throw providerCleanupErrorFromFailures(CDP_BROWSER_PROVIDER_IDENTITY.id, typed, "Browser transport and analyzer cleanup remain incomplete", { operation: "analyze_web_bundle", causes: failures });
        }
    }
    async #waitForActiveOperations() {
        while (this.#activeOperations > 0)
            await new Promise((resolve) => this.#idleWaiters.add(resolve));
    }
    async #withAdmission(operation, work) {
        if (this.#closing)
            return err(new ProviderAdapterError(CDP_BROWSER_PROVIDER_IDENTITY.id, operation, {
                diagnostics: { reason: "provider_closed" },
                userMessage: "Browser provider is closed to new observations.",
            }));
        this.#activeOperations += 1;
        try {
            return await work();
        }
        finally {
            this.#activeOperations -= 1;
            if (this.#activeOperations === 0) {
                for (const resolve of this.#idleWaiters)
                    resolve();
                this.#idleWaiters.clear();
            }
        }
    }
    identity() {
        return CDP_BROWSER_PROVIDER_IDENTITY;
    }
    async listTargets(input, options = {}) {
        return await this.#withAdmission("list_browser_targets", () => this.#listTargets(input, options));
    }
    async #listTargets(input, options) {
        try {
            const endpoint = await openCdpEndpoint(input.cdp_endpoint, "list_browser_targets", {
                signal: options.signal,
                discoveryTimeoutMs: selectedCdpDiscoveryTimeoutMs(input.discovery_timeout_ms),
                owner: this.#owner,
                reuseBrowserSocket: true,
            });
            if (endpoint.connection !== undefined) {
                if (endpoint.reusableBrowserSocket === true)
                    await this.#owner.releaseBrowserSocket(endpoint.connection);
                else
                    await this.#owner.finish(endpoint.connection);
            }
            const { discovery } = endpoint;
            const selected = selectTargets(discovery, input.allowed_origins.length === 0
                ? undefined
                : new Set(input.allowed_origins), new Set(input.allowed_file_paths.map(fileScopeKey)));
            return ok(browserTargetListSchema.parse({
                browser: discovery.version,
                targets: selected.allowed,
                excluded: selected.excluded,
                limitations: [
                    ...(discovery.limitations ?? []),
                    input.allowed_origins.length === 0
                        ? "All page targets with supported HTTP(S) URLs and a validated CDP transport are listed."
                        : "Only page targets with a validated CDP transport whose current URL matches an explicitly requested exact origin are listed.",
                    ...(input.allowed_file_paths.length === 0
                        ? []
                        : [
                            "file: page targets are listed only when their URL names an allowed file path exactly.",
                        ]),
                    ...(selected.unconnectable === 0
                        ? []
                        : [
                            `${String(selected.unconnectable)} otherwise allowed page target(s) lacked a validated direct CDP WebSocket and were excluded.`,
                        ]),
                    ...(selected.allowed.some((target) => target.attached === null)
                        ? [
                            "CDP discovery could not establish debugger attachment state for one or more targets.",
                        ]
                        : []),
                ],
            }));
        }
        catch (cause) {
            return err(providerError(cause, "list_browser_targets", options.signal));
        }
    }
    async inspectPage(input, options = {}) {
        return await this.#withAdmission("inspect_web_page", () => this.#inspectPage(input, options));
    }
    async #inspectPage(input, options) {
        try {
            const captured = await this.#capture(input, options, "inspect_web_page");
            return ok(webPageInspectionSchema.parse(captured.inspection));
        }
        catch (cause) {
            return err(providerError(cause, "inspect_web_page", options.signal));
        }
    }
    async analyzeBundle(input, options = {}) {
        return await this.#withAdmission("analyze_web_bundle", () => this.#analyzeBundle(input, options));
    }
    async #analyzeBundle(input, options) {
        const memberMutationAllowance = this.#memberMutationAllowance();
        if (!memberMutationAllowance.ok)
            return memberMutationAllowance;
        const admission = await this.#bundleAnalyzer.reserve();
        if (!admission.ok)
            return admission;
        let captured;
        try {
            captured = await this.#capture(input, options, "analyze_web_bundle");
            let sourceMaps;
            if (input.fetch_source_maps) {
                const fetched = await fetchWebSourceMaps(captured.sourceMapRequests, {
                    ...input,
                    allowed_origins: input.allowed_origins.length > 0
                        ? input.allowed_origins
                        : [captured.inspection.target.origin],
                }, options.signal);
                if (!fetched.ok) {
                    const partial = webSourceMapFetchPartialObservationSchema.safeParse(fetched.error.partialObservation);
                    if (partial.success)
                        fetched.error.partialObservation = {
                            kind: "web-bundle-acquisition",
                            inspection: captured.inspection,
                            source_maps: sourceMapsWithCaptureExclusions(partial.data.source_maps, captured.inspection.completeness.excluded),
                            analysis_status: "not_performed",
                        };
                    else
                        fetched.error.retainPartialObservation(captured.inspection);
                    return err(fetched.error);
                }
                sourceMaps = sourceMapsWithCaptureExclusions(fetched.value, captured.inspection.completeness.excluded);
            }
            return await this.#bundleAnalyzer.analyze(captured.inspection, sourceMaps ?? {
                status: "not_requested",
                requested: 0,
                processed: 0,
                items: [],
            }, input, options.signal, memberMutationAllowance.value);
        }
        catch (cause) {
            if (options.signal?.aborted === true && cause === options.signal.reason) {
                return err(cancelledBy("analyze_web_bundle", carriedReason(cause), captured === undefined
                    ? {}
                    : { partialObservation: captured.inspection }));
            }
            return err(providerError(cause, "analyze_web_bundle", options.signal));
        }
        finally {
            this.#bundleAnalyzer.releaseReservation();
        }
    }
    async observeSession(input, options = {}) {
        return await this.#withAdmission("observe_web_session", () => this.#observeSession(input, options));
    }
    async #observeSession(input, options) {
        try {
            return ok(webObservationSessionSchema.parse(await withTargetSession(input, "observe_web_session", options, observeCdpSession, this.#owner)));
        }
        catch (cause) {
            return err(providerError(cause, "observe_web_session", options.signal));
        }
    }
    async discoverWebMcpTools(input, options = {}) {
        return await this.#withAdmission("discover_webmcp_tools", () => this.#discoverWebMcpTools(input, options));
    }
    async #discoverWebMcpTools(input, options) {
        try {
            return ok(webMcpDiscoverySchema.parse(await withTargetSession(input, "discover_webmcp_tools", options, discoverWebMcp, this.#owner)));
        }
        catch (cause) {
            return err(providerError(cause, "discover_webmcp_tools", options.signal));
        }
    }
    async captureScreenshot(input, options = {}) {
        return await this.#withAdmission("capture_web_screenshot", async () => {
            try {
                return await this.#unclosedFiles.run(() => this.#captureScreenshot(input, options));
            }
            catch (cause) {
                const failure = classifyProviderFailure(cause, artifactCloseFailureDialect(CDP_BROWSER_PROVIDER_IDENTITY.id, "capture_web_screenshot", "retained browser page files"));
                return err(isAborted(options.signal)
                    ? analysisErrorWithCancellation(failure, cancelledBy("capture_web_screenshot", options.signal))
                    : failure);
            }
        });
    }
    async #captureScreenshot(input, options) {
        try {
            return ok(webScreenshotSchema.parse(await withTargetSession(input, "capture_web_screenshot", options, (context) => captureCdpScreenshot(context, (handle, resource) => {
                this.#unclosedFiles.retain({
                    kind: "file-handle",
                    resource,
                    handle,
                });
            }), this.#owner, (screenshot) => screenshot)));
        }
        catch (cause) {
            return err(providerError(cause, "capture_web_screenshot", options.signal));
        }
    }
    async #capture(input, options, operation) {
        return await withTargetSession(input, operation, options, async (session) => await capturePage({ ...session, operation }), this.#owner, (captured) => captured.inspection);
    }
}
const withTargetSession = async (input, operation, options, work, owner, partialObservation) => {
    const discoveryTimeoutMs = selectedCdpDiscoveryTimeoutMs(input.discovery_timeout_ms);
    const commandTimeoutMs = selectedCdpCommandTimeoutMs(input.command_timeout_ms);
    const endpoint = await openCdpEndpoint(input.cdp_endpoint, operation, {
        signal: options.signal,
        discoveryTimeoutMs,
        owner,
        commandTimeoutMs,
        reuseBrowserSocket: true,
    });
    let targetSession;
    let attachAttempted = false;
    let attachRejected = false;
    const finalized = await runOwned(async () => {
        try {
            const { target, allowedOrigins } = authorizeCdpTarget(endpoint.discovery, input, operation);
            const scopedInput = input.allowed_origins.length > 0 &&
                !("allowed_file_paths" in input &&
                    input.allowed_file_paths.length > 0)
                ? input
                : { ...input, allowed_origins: [...allowedOrigins] };
            if (endpoint.connection === undefined) {
                targetSession = await openCdpTargetSession(endpoint.discovery, target, operation, options.signal, { commandTimeoutMs }, owner);
            }
            else {
                attachAttempted = true;
                targetSession = await attachCdpTargetSession(endpoint.connection, target, operation, options.signal, owner);
            }
            return ok(await work({
                connection: targetSession.connection,
                sessionId: targetSession.sessionId,
                discovery: endpoint.discovery,
                target,
                input: scopedInput,
                ...(options.signal === undefined ? {} : { signal: options.signal }),
                ...(options.progress === undefined
                    ? {}
                    : { progress: options.progress }),
            }));
        }
        catch (cause) {
            attachRejected = cause instanceof CdpCommandRejection;
            return err(providerError(cause, operation));
        }
    }, {
        providerId: CDP_BROWSER_PROVIDER_IDENTITY.id,
        operation,
        signal: options.signal,
        ...(partialObservation === undefined
            ? { diagnostics: () => undefined }
            : { partial: partialObservation }),
        close: async () => {
            try {
                if (targetSession !== undefined)
                    await closeCdpTargetSession(targetSession, options.signal, owner, endpoint.reusableBrowserSocket === true);
                if (endpoint.connection !== undefined &&
                    endpoint.connection !== targetSession?.connection) {
                    if (endpoint.reusableBrowserSocket === true) {
                        if (attachAttempted && !attachRejected)
                            await owner.evictBrowserSocket(endpoint.connection);
                        else
                            await owner.releaseBrowserSocket(endpoint.connection);
                    }
                    else {
                        await owner.finish(endpoint.connection);
                    }
                }
            }
            catch (cause) {
                const failure = cause instanceof AnalysisError ? cause : undefined;
                throw bindCdpTransportCleanup(cause, new ProviderCleanupError(CDP_BROWSER_PROVIDER_IDENTITY.id, failure?.cleanupResources ?? [input.target_id], { cleanup_error: failure?.message ?? errorMessage(cause) }, { operation, cause }));
            }
        },
    });
    const result = finalizedResult(finalized);
    if (!result.ok)
        throw result.error;
    return result.value;
};
const selectTargets = (discovery, allowedOrigins, allowedFiles) => {
    const allowed = [];
    let disallowedOrigin = 0;
    let unsupportedUrl = 0;
    let nonPage = 0;
    let unconnectable = 0;
    for (const target of discovery.targets) {
        if (target.type !== "page") {
            nonPage += 1;
            continue;
        }
        const url = sanitizeBrowserUrl(target.url);
        let origin = url.origin;
        if (origin === null) {
            const fileKey = fileUrlScopeKey(target.url);
            if (fileKey === undefined || !allowedFiles.has(fileKey)) {
                unsupportedUrl += 1;
                continue;
            }
            origin = FILE_PAGE_ORIGIN;
        }
        else if (allowedOrigins !== undefined && !allowedOrigins.has(origin)) {
            disallowedOrigin += 1;
            continue;
        }
        if (!hasCdpTargetWebSocket(discovery, target)) {
            unconnectable += 1;
            continue;
        }
        allowed.push({
            target_id: target.id,
            type: target.type,
            title: target.title,
            url: url.url,
            origin,
            attached: target.attached,
        });
    }
    allowed.sort((left, right) => compareUnicodeCodePoints(left.target_id, right.target_id));
    return {
        allowed,
        excluded: {
            disallowed_origin: disallowedOrigin,
            unsupported_url: unsupportedUrl,
            non_page: nonPage,
        },
        unconnectable,
    };
};
const providerError = (cause, operation, signal) => cause instanceof BrowserObservationError
    ? cause.forOperation(operation)
    : cause instanceof AnalysisError
        ? cause
        : signal?.aborted === true
            ? cancelledBy(operation, carriedReason(cause))
            : new ProviderAdapterError(CDP_BROWSER_PROVIDER_IDENTITY.id, operation, {
                cause,
            });
