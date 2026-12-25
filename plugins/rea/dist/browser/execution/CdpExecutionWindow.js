import { addAbortListener } from "node:events";
import { cancelledBy, carriedReason } from "../../domain/analysisErrorCore.js";
import { BrowserObservationError } from "../../domain/browserObservationError.js";
import { cdpFrameEvent } from "../protocol/CdpEvents.js";
export class CdpExecutionWindow {
    session;
    armedAt;
    endedAt;
    reason;
    #timer;
    #resolve;
    #reject;
    #failure;
    #abortListener;
    #removeNavigation;
    constructor(session) {
        this.session = session;
        this.#removeNavigation = session.document.onNavigation((navigation) => this.#rootNavigation(navigation));
    }
    #rootNavigation(navigation) {
        if (!this.active)
            return;
        if (navigation.kind === "unidentified" ||
            navigation.kind === "unreadable_child") {
            this.fail(new BrowserObservationError(this.session.operation, "protocol_error"));
            return;
        }
        if (navigation.kind === "navigated" && navigation.comparison !== "same")
            this.end("document_changed");
    }
    ingest(event) {
        const method = event.registered?.method;
        if (method === "Target.detachedFromTarget") {
            this.end("session_detached");
            return;
        }
        if (method === "Inspector.targetCrashed") {
            this.end("target_terminated");
            return;
        }
        if (!this.active)
            return;
        if (method === "Runtime.executionContextsCleared")
            this.end("document_changed");
        const frame = cdpFrameEvent(event)?.facts;
        if (frame?.kind === "detached" &&
            frame.frameId === this.session.target.frame_id)
            this.end("document_changed");
    }
    get active() {
        return (this.armedAt !== undefined &&
            this.reason === undefined &&
            this.endedAt === undefined);
    }
    start(duration) {
        if (this.#failure !== undefined)
            return Promise.reject(this.#failure);
        if (this.reason !== undefined)
            return Promise.resolve(this.reason);
        this.armedAt = new Date().toISOString();
        return new Promise((resolve, reject) => {
            this.#resolve = resolve;
            this.#reject = reject;
            this.#timer = setTimeout(() => this.end("window_elapsed"), duration);
            const signal = this.session.options.signal;
            const abort = () => {
                this.fail(cancelledBy(this.session.operation, carriedReason(signal?.reason)));
            };
            if (signal?.aborted)
                abort();
            else if (signal !== undefined)
                this.#abortListener = addAbortListener(signal, abort);
        });
    }
    end(reason) {
        if (this.reason !== undefined || this.#failure !== undefined)
            return;
        this.reason = reason;
        this.endedAt = new Date().toISOString();
        this.dispose();
        this.#resolve?.(reason);
    }
    fail(error) {
        if (this.reason !== undefined || this.#failure !== undefined)
            return;
        this.#failure = error;
        this.endedAt = new Date().toISOString();
        this.dispose();
        this.#reject?.(error);
    }
    check() {
        if (this.#failure !== undefined)
            throw this.#failure;
    }
    dispose() {
        if (this.#timer !== undefined)
            clearTimeout(this.#timer);
        this.#abortListener?.[Symbol.dispose]();
        this.#removeNavigation();
    }
}
