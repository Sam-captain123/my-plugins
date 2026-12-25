import { createWebScreenshotArtifact, decodeCanonicalBase64, } from "../domain/webScreenshot.js";
import { BrowserObservationError } from "../domain/browserObservationError.js";
import { AnalysisError } from "../domain/analysisErrorBase.js";
import { AnalysisCancelledError } from "../domain/analysisErrorCore.js";
import { cdpOriginScopeRefusal } from "./CdpOriginScopeError.js";
import { cdpRootDocument, unverifiedDocumentLimitation, } from "./CdpTargetSession.js";
import { CdpTargetDocument, } from "./CdpTargetDocument.js";
import { classifyCdpFrameUrl } from "./CdpCaptureDocuments.js";
import { CdpCaptureCompleteness } from "./CdpCaptureCompleteness.js";
import { readPngHeaderDimensions } from "../domain/pngHeader.js";
import { RegularFileCancelled, RegularFileCleanupFailure, regularFileCancellation, withOwnedRegularFile, } from "../filesystem/OwnedRegularFile.js";
import { NonRegularFileReadError, RegularFileChangedError, } from "../filesystem/RegularFile.js";
import { hashStableRegularFileDescriptor } from "../filesystem/StableFileHash.js";
import { fileUrlPath } from "./CdpFileScope.js";
import { FILE_PAGE_ORIGIN } from "../domain/browserObservation.js";
const screenshotOperation = "capture_web_screenshot";
export const captureCdpScreenshot = async (context, retainFailedClose) => {
    const origins = new Set(context.input.allowed_origins);
    await context.progress?.report({
        phase: "browser_observation",
        completed: 1,
        total: 2,
        message: "Authorizing current screenshot frame",
    });
    await context.connection.send("Page.enable", {}, context.sessionId, context.signal);
    const before = await context.connection.send("Page.getFrameTree", {}, context.sessionId, context.signal);
    const beforeObservation = before.root.url;
    const beforeFacts = classifyCdpFrameUrl(beforeObservation, origins);
    if (beforeFacts.scope === "outside_policy" ||
        beforeFacts.scope === "unsupported")
        throw cdpOriginScopeRefusal(screenshotOperation);
    if (beforeObservation.kind !== "observed")
        throw new BrowserObservationError(screenshotOperation, "protocol_error");
    const beforeUrl = beforeFacts.url;
    const selected = cdpRootDocument(before);
    if (beforeUrl === undefined ||
        beforeFacts.origin === null ||
        selected === undefined)
        throw new BrowserObservationError(screenshotOperation, "protocol_error");
    const navigation = {
        document: CdpTargetDocument.watch(context, selected),
        urlChanged: false,
        leftScope: false,
        invalidIdentity: false,
        completeness: new CdpCaptureCompleteness(),
    };
    navigation.document.onNavigation((root) => observeScreenshotNavigation(root, origins, navigation));
    const assertCurrentDocument = () => {
        if (navigation.document.changed)
            throw new BrowserObservationError(screenshotOperation, "target_changed");
        if (navigation.leftScope)
            throw cdpOriginScopeRefusal(screenshotOperation);
        if (navigation.invalidIdentity)
            throw new BrowserObservationError(screenshotOperation, "protocol_error");
        if (navigation.urlChanged)
            throw new BrowserObservationError(screenshotOperation, "target_changed");
    };
    let screenshot;
    let after;
    try {
        const viewport = await readScreenshotViewport(context);
        assertCurrentDocument();
        screenshot = await captureScreenshotImage(context);
        assertCurrentDocument();
        const currentViewport = await readScreenshotViewport(context);
        assertCurrentDocument();
        assertSameViewport(viewport, currentViewport);
        if (!coversViewport(screenshot, currentViewport)) {
            screenshot = await captureScreenshotImage(context, currentViewport.clip);
            assertCurrentDocument();
            const recoveredViewport = await readScreenshotViewport(context);
            assertCurrentDocument();
            assertSameViewport(currentViewport, recoveredViewport);
            if (!coversViewport(screenshot, recoveredViewport))
                throw new BrowserObservationError(screenshotOperation, "protocol_error", {
                    detail: "The screenshot does not cover the reported visual viewport.",
                });
        }
        after = await context.connection.send("Page.getFrameTree", {}, context.sessionId, context.signal);
    }
    catch (cause) {
        if (navigation.document.changed &&
            context.signal?.aborted !== true &&
            !(cause instanceof AnalysisCancelledError) &&
            !(cause instanceof AnalysisError && cause.userCategory === "cancelled"))
            throw new BrowserObservationError(screenshotOperation, "target_changed", {
                cause,
            });
        throw cause;
    }
    finally {
        navigation.document.close();
    }
    assertCurrentDocument();
    const final = cdpRootDocument(after);
    if (final === undefined)
        throw new BrowserObservationError(screenshotOperation, "protocol_error");
    const comparison = navigation.document.observeTree(after);
    if (comparison === "changed")
        throw new BrowserObservationError(screenshotOperation, "target_changed");
    const afterObservation = after.root.url;
    const afterFacts = classifyCdpFrameUrl(afterObservation, origins);
    if (afterFacts.scope === "outside_policy" ||
        afterFacts.scope === "unsupported")
        throw cdpOriginScopeRefusal(screenshotOperation);
    if (afterObservation.kind !== "observed")
        throw new BrowserObservationError(screenshotOperation, "protocol_error");
    if (afterFacts.url === undefined || final.url !== selected.url)
        throw new BrowserObservationError(screenshotOperation, "target_changed");
    const unverified = navigation.document.unknown || comparison === "unknown";
    if (unverified)
        navigation.completeness.attachLimited("screenshot");
    await context.progress?.report({
        phase: "browser_observation",
        completed: 2,
        total: 2,
        message: "Screenshot capture complete",
        terminal: true,
    });
    const documentFile = beforeFacts.origin === FILE_PAGE_ORIGIN
        ? await hashDocumentFile(beforeUrl, context.signal, retainFailedClose)
        : undefined;
    return {
        browser: context.discovery.version,
        target: {
            target_id: context.target.id,
            url: beforeUrl,
            origin: beforeFacts.origin,
        },
        captured_at: new Date().toISOString(),
        viewport: screenshot.dimensions,
        artifact: createWebScreenshotArtifact(screenshot.bytes),
        ...(documentFile === undefined
            ? {}
            : {
                document_file: {
                    path: documentFile.path,
                    sha256: documentFile.sha256,
                    bytes: documentFile.bytes,
                },
            }),
        completeness: navigation.completeness.snapshot(),
        limitations: [
            ...(unverified ? [unverifiedDocumentLimitation(selected)] : []),
            "The screenshot contains the visible viewport, including on-screen content.",
            "REA does not scroll, evaluate JavaScript, or capture beyond the current viewport.",
            ...(documentFile === undefined
                ? []
                : [
                    "The file digest describes REA's local filesystem at this path. The browser may use a different filesystem; it does not prove which bytes the browser loaded.",
                    documentFileLimitation(documentFile),
                ]),
            ...(documentFile?.closeFailed === true
                ? [
                    `Closing ${documentFile.path} failed after hashing; the browser provider keeps it and closes it again at shutdown.`,
                ]
                : []),
        ],
    };
};
const documentFileLimitation = (file) => {
    switch (file.missing) {
        case undefined:
            return "The page's file is hashed after capture; a change to the file between page load and hashing is not detected.";
        case "not_regular_file":
            return `${file.path} is not a regular file, so REA did not read it and the page's file has no digest.`;
        case "changed":
            return `${file.path} changed or was replaced while REA hashed it, so the page's file has no digest.`;
        case "cancelled":
            return "Hashing the page's file stopped at cancellation after the capture finished, so the page's file has no digest.";
        case "unreadable":
        default:
            return `REA could not read ${file.path} after capture, so the page's file has no digest.`;
    }
};
const hashDocumentFile = async (url, signal, retainFailedClose) => {
    const path = fileUrlPath(url);
    if (path === undefined)
        throw new BrowserObservationError(screenshotOperation, "protocol_error");
    const missing = (reason, closeFailed = false) => ({
        path,
        sha256: null,
        bytes: null,
        missing: reason,
        ...(closeFailed ? { closeFailed } : {}),
    });
    const cancelled = () => signal?.aborted === true;
    if (cancelled())
        return missing("cancelled");
    const hash = (source) => hashStableRegularFileDescriptor(source, path, {
        symlinks: "follow",
        ...(signal === undefined ? {} : { signal }),
    });
    try {
        const { sha256, bytes } = await withOwnedRegularFile(path, {
            ...(signal === undefined ? {} : { signal }),
            ...(retainFailedClose === undefined
                ? {}
                : { retainFailedClose: (owner) => retainFailedClose(owner, path) }),
        }, hash);
        return { path, sha256, bytes };
    }
    catch (cause) {
        const closeFailed = cause instanceof RegularFileCleanupFailure;
        if ((cause instanceof RegularFileCleanupFailure ||
            cause instanceof RegularFileCancelled) &&
            cause.outcome.kind === "completed") {
            const { sha256, bytes } = cause.outcome.value;
            return { path, sha256, bytes, ...(closeFailed ? { closeFailed } : {}) };
        }
        if (regularFileCancellation(cause) !== undefined || cancelled())
            return missing("cancelled", closeFailed);
        if (hasCause(cause, NonRegularFileReadError))
            return missing("not_regular_file", closeFailed);
        if (hasCause(cause, RegularFileChangedError))
            return missing("changed", closeFailed);
        return missing("unreadable", closeFailed);
    }
};
const hasCause = (error, type) => {
    for (let current = error, depth = 0; depth < 8; depth += 1) {
        if (current instanceof type)
            return true;
        if (!(current instanceof Error))
            return false;
        current = current.cause;
    }
    return false;
};
const readScreenshotViewport = async (context) => {
    const { visualViewport, cssVisualViewport } = await context.connection.send("Page.getLayoutMetrics", {}, context.sessionId, context.signal);
    const { pageX, pageY, clientWidth: width, clientHeight: height, scale, } = cssVisualViewport;
    const { clientWidth: pixelWidth, clientHeight: pixelHeight } = visualViewport;
    if (visualViewport.scale !== scale)
        throw new BrowserObservationError(screenshotOperation, "protocol_error");
    const minimumWidth = Math.max(1, Math.floor(pixelWidth * scale));
    const minimumHeight = Math.max(1, Math.floor(pixelHeight * scale));
    if (!Number.isSafeInteger(minimumWidth) ||
        !Number.isSafeInteger(minimumHeight))
        throw new BrowserObservationError(screenshotOperation, "protocol_error");
    return {
        clip: { x: pageX, y: pageY, width, height, scale },
        pixelWidth,
        pixelHeight,
        minimumWidth,
        minimumHeight,
    };
};
const coversViewport = (image, viewport) => image.dimensions.width >= viewport.minimumWidth &&
    image.dimensions.height >= viewport.minimumHeight;
const assertSameViewport = (before, after) => {
    if (before.clip.x !== after.clip.x ||
        before.clip.y !== after.clip.y ||
        before.clip.width !== after.clip.width ||
        before.clip.height !== after.clip.height ||
        before.clip.scale !== after.clip.scale ||
        before.pixelWidth !== after.pixelWidth ||
        before.pixelHeight !== after.pixelHeight)
        throw new BrowserObservationError(screenshotOperation, "target_changed", {
            detail: "The visual viewport changed during screenshot capture.",
        });
};
const captureScreenshotImage = async (context, clip) => {
    const { data } = await context.connection.send("Page.captureScreenshot", {
        format: "png",
        fromSurface: true,
        captureBeyondViewport: clip !== undefined,
        ...(clip === undefined ? {} : { clip }),
    }, context.sessionId, context.signal);
    const screenshot = decodeScreenshot(data);
    if (screenshot === undefined)
        throw new BrowserObservationError(screenshotOperation, "protocol_error");
    return screenshot;
};
const decodeScreenshot = (encoded) => {
    const bytes = decodeCanonicalBase64(encoded);
    if (bytes === undefined)
        return undefined;
    const dimensions = readPngHeaderDimensions(bytes);
    return dimensions === undefined ? undefined : { bytes, dimensions };
};
const observeScreenshotNavigation = (navigation, origins, state) => {
    if (navigation.kind === "unreadable_child") {
        state.completeness.exclude("screenshot", "invalid_protocol_value");
        return;
    }
    if (navigation.kind === "unidentified") {
        state.completeness.exclude("screenshot", "invalid_protocol_value");
        state.invalidIdentity = true;
        return;
    }
    if (navigation.comparison === "same")
        return;
    state.urlChanged = true;
    const observed = navigation.frame.url;
    const facts = classifyCdpFrameUrl(observed, origins);
    if (facts.scope === "outside_policy" || facts.scope === "unsupported")
        state.leftScope = true;
    if (observed.kind !== "observed")
        state.invalidIdentity = true;
};
