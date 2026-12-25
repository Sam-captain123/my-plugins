import { MAX_NODE_TIMER_DELAY_MS } from "../domain/analysisResourceLimits.js";
import { CDP_DISCOVERY_RESPONSE_TIMEOUT_MS, DEFAULT_CDP_COMMAND_TIMEOUT_MS, } from "../domain/browserDeadline.js";
import { AnalysisError } from "../domain/analysisErrorBase.js";
import { analysisErrorWithCleanupFailure } from "../domain/analysisErrorCleanup.js";
import { AnalysisCancelledError, OwnerCancellation, } from "../domain/analysisErrorCore.js";
import { isCdpSessionGoneRejection } from "./CdpCommandRejection.js";
import { CdpConnection } from "./CdpConnection.js";
import { observedFrameUrl, } from "./protocol/CdpFrameTree.js";
import { CdpTargetSessionOwner, bindCdpTransportCleanup, } from "./CdpTargetSessionOwner.js";
import { cdpTargetWebSocket, discoverCdpBrowserSocket, discoverCdpEndpoint, withCdpDiscoveryDeadline, } from "./CdpEndpoint.js";
const createCdpTargetSession = (connection, sessionId) => ({
    connection,
    sessionId,
    domainCleanup: connection.trackTargetDomains(sessionId),
});
const knownLoader = (loaderId) => loaderId === "" ? undefined : loaderId;
export const compareCdpDocuments = (selected, observed) => {
    if (selected.frameId !== observed.frameId)
        return "changed";
    const before = knownLoader(selected.loaderId);
    const after = knownLoader(observed.loaderId);
    if (before === undefined || after === undefined)
        return "unknown";
    if (before !== after)
        return "changed";
    return selected.url === observed.url ? "same" : "same_document_navigation";
};
export const cdpRootDocument = (tree) => {
    const { frameId, identityIssue, parentRelation, loaderId, loaderIssue } = tree.root.facts;
    if (frameId === null ||
        identityIssue !== null ||
        parentRelation !== "root" ||
        loaderIssue !== null)
        return undefined;
    return { frameId, loaderId, url: observedFrameUrl(tree.root.url) };
};
export const unverifiedDocumentLimitation = (selected) => `The ${knownLoader(selected.loaderId) === undefined ? "initial" : "final"} document loader identity was unavailable, so document stability could not be verified. Retry after the page finishes loading.`;
export class CdpDocumentTracker {
    selected;
    #current;
    #changed = false;
    #unknown = false;
    constructor(selected) {
        this.selected = selected;
        this.#current = selected;
    }
    get current() {
        return this.#current;
    }
    get changed() {
        return this.#changed;
    }
    get unknown() {
        return this.#unknown;
    }
    observe(observed) {
        const comparison = compareCdpDocuments(this.#current, observed);
        if (comparison === "changed")
            this.#changed = true;
        if (comparison === "unknown")
            this.#unknown = true;
        this.#current = {
            ...observed,
            loaderId: knownLoader(observed.loaderId) ??
                (comparison === "changed" ? undefined : this.#current.loaderId),
        };
        return comparison;
    }
}
export const openCdpEndpoint = async (endpoint, operation, { signal, discoveryTimeoutMs = CDP_DISCOVERY_RESPONSE_TIMEOUT_MS, commandTimeoutMs, owner, reuseBrowserSocket: requestReuse, } = {}) => {
    if (endpoint.transport === "http_discovery")
        return {
            discovery: await discoverCdpEndpoint(endpoint.url, operation, signal, discoveryTimeoutMs),
            connection: undefined,
        };
    const reuseBrowserSocket = owner !== undefined && requestReuse === true;
    const discoveryGuardTimeoutMs = Math.min(MAX_NODE_TIMER_DELAY_MS, discoveryTimeoutMs + 1_000);
    const discoveryLimits = {
        commandTimeoutMs: discoveryGuardTimeoutMs,
        handshakeTimeoutMs: discoveryGuardTimeoutMs,
    };
    return await withCdpDiscoveryDeadline(operation, signal, async (deadlineSignal) => {
        const acquired = reuseBrowserSocket
            ? await owner.acquireBrowserSocket(endpoint.url, operation, { signal: deadlineSignal }, discoveryLimits)
            : {
                connection: owner === undefined
                    ? await CdpConnection.connect(endpoint.url, operation, deadlineSignal, discoveryLimits)
                    : await owner.connect(endpoint.url, operation, { signal: deadlineSignal }, "browser-endpoint", discoveryLimits),
                reused: false,
            };
        try {
            const discovery = await discoverCdpBrowserSocket(acquired.connection, endpoint.url, operation, deadlineSignal);
            const selectedTimeout = commandTimeoutMs ?? DEFAULT_CDP_COMMAND_TIMEOUT_MS;
            if (reuseBrowserSocket) {
                owner.admitBrowserSocket(endpoint.url, acquired.connection);
                return {
                    discovery,
                    connection: acquired.connection.withOperation(operation, selectedTimeout),
                    reusableBrowserSocket: true,
                };
            }
            acquired.connection.selectCommandTimeout(selectedTimeout);
            return {
                discovery,
                connection: acquired.connection,
            };
        }
        catch (cause) {
            const releaseLeaseOnly = reuseBrowserSocket &&
                deadlineSignal.aborted &&
                cause instanceof AnalysisCancelledError &&
                acquired.connection.isReusable();
            return await failCdpOpenAfterCleanup(acquired.connection, cause, operation, owner, reuseBrowserSocket
                ? releaseLeaseOnly
                    ? "release"
                    : "evict"
                : "finish");
        }
    }, discoveryTimeoutMs);
};
export const openCdpTargetSession = async (discovery, target, operation, signal, limits, owner) => {
    const webSocket = cdpTargetWebSocket(discovery, target, operation);
    const connection = owner === undefined
        ? await CdpConnection.connect(webSocket.url, operation, signal, limits)
        : await owner.connect(webSocket.url, operation, signal === undefined ? {} : { signal }, target.id, limits);
    if (webSocket.scope === "page")
        return createCdpTargetSession(connection, undefined);
    try {
        return await attachCdpTargetSession(connection, target, operation, signal, owner);
    }
    catch (cause) {
        if (owner === undefined)
            throw cause;
        return await failCdpOpenAfterCleanup(connection, cause, operation, owner);
    }
};
export const attachCdpTargetSession = async (connection, target, operation, signal, owner) => {
    try {
        const { sessionId } = await connection.send("Target.attachToTarget", { targetId: target.id, flatten: true }, undefined, signal);
        return createCdpTargetSession(connection, sessionId);
    }
    catch (cause) {
        if (owner === undefined)
            return await failCdpOpenAfterCleanup(connection, cause, operation);
        throw cause;
    }
};
export const failCdpOpenAfterCleanup = async (connection, primary, operation, owner, ownerDisposition = "finish") => {
    try {
        if (owner === undefined)
            await connection.close();
        else if (ownerDisposition === "release")
            await owner.releaseBrowserSocket(connection);
        else if (ownerDisposition === "evict")
            await owner.evictBrowserSocket(connection);
        else
            await owner.finish(connection);
    }
    catch (cleanup) {
        throw combineOpenFailure(primary, cleanup, operation);
    }
    throw primary;
};
const combineOpenFailure = (primary, cleanup, operation) => primary instanceof AnalysisError && cleanup instanceof AnalysisError
    ? bindCdpTransportCleanup(cleanup, analysisErrorWithCleanupFailure(primary, cleanup, operation))
    : new AggregateError([primary, cleanup], `CDP operation ${operation} failed and its transport cleanup is incomplete.`, { cause: primary });
export const closeCdpTargetSession = async (targetSession, signal, owner, reuseBrowserSocket = false) => {
    if (owner !== undefined) {
        if (reuseBrowserSocket) {
            await owner.releaseBrowserSocket(targetSession.connection, () => cleanupCdpTargetCommands(targetSession, signal));
            return;
        }
        await owner.finish(targetSession.connection, async () => {
            await cleanupCdpTargetCommands(targetSession, signal);
        });
        return;
    }
    await cleanupCdpTargetCommands(targetSession, signal);
    await targetSession.connection.close();
};
const cleanupCdpTargetCommands = async (targetSession, signal) => {
    const { connection, sessionId } = targetSession;
    const cleanup = new AbortController();
    const domainSignal = signal === undefined
        ? cleanup.signal
        : AbortSignal.any([cleanup.signal, signal]);
    const timeout = setTimeout(() => cleanup.abort(OwnerCancellation.deadlineElapsed), 1_000);
    timeout.unref();
    try {
        if (signal?.aborted !== true) {
            for (const command of [...targetSession.domainCleanup].reverse()) {
                if (domainSignal.aborted)
                    break;
                try {
                    await connection.send(command, {}, sessionId, domainSignal);
                }
                catch {
                    // Best-effort domain cleanup; session detachment or transport close follows.
                }
            }
        }
        if (sessionId === undefined)
            return true;
        if (cleanup.signal.aborted)
            return false;
        try {
            await connection.send("Target.detachFromTarget", { sessionId }, undefined, cleanup.signal);
            return true;
        }
        catch (cause) {
            if (isCdpSessionGoneRejection(cause))
                return true;
            return false;
        }
    }
    finally {
        clearTimeout(timeout);
        cleanup.abort(OwnerCancellation.noLongerNeeded);
    }
};
