import { addAbortListener } from "node:events";
import { MAX_NODE_TIMER_DELAY_MS } from "../domain/analysisResourceLimits.js";
import { hopperOperationStage } from "./HopperOperationStage.js";
import { hopperCancelledBySignal, HopperProcessError, HopperProtocolError, HopperRemoteError, HopperTimeoutError, } from "./HopperErrors.js";
import { err } from "../domain/result.js";
/** FIFO that keeps the wire serialized until Hopper actually replies. */
export class HopperRequestQueue {
    send;
    #queue = [];
    #draining = false;
    #active;
    constructor(send) {
        this.send = send;
    }
    /** Settle the caller on reply, cancellation, or deadline; retain active wire work. */
    run(id, method, params, options) {
        if (options.signal?.aborted === true)
            return Promise.resolve(err(hopperCancelledBySignal(options.signal)));
        const timeoutMs = options.timeoutMs;
        if (timeoutMs !== undefined &&
            (!Number.isInteger(timeoutMs) ||
                timeoutMs < 0 ||
                timeoutMs > MAX_NODE_TIMER_DELAY_MS))
            return Promise.resolve(err(new HopperProtocolError(`Hopper timeoutMs must be an integer between 0 and ${String(MAX_NODE_TIMER_DELAY_MS)}`)));
        return new Promise((resolve) => {
            const entry = {
                id,
                method,
                params,
                requestLimit: options.requestLimit,
                replyLimit: options.replyLimit,
                signal: options.signal,
                progress: options.progress,
                resolve,
                abortListener: undefined,
                callerState: "waiting",
                stage: "queued",
                startedAt: undefined,
                heartbeat: undefined,
                deadline: undefined,
                deadlineAt: timeoutMs === undefined ? undefined : performance.now() + timeoutMs,
                timeoutMs,
            };
            this.#queue.push(entry);
            if (entry.signal !== undefined)
                entry.abortListener = addAbortListener(entry.signal, () => this.#abandon(entry, { kind: "cancelled" }));
            if (timeoutMs !== undefined)
                entry.deadline = setTimeout(() => this.#abandon(entry, { kind: "timed_out", timeoutMs }), timeoutMs);
            if (this.#active !== undefined || this.#queue.length > 1)
                this.#report(entry, `${method} queued behind ${String(this.#size() - 1)} Hopper request(s)`);
            this.#drain();
        });
    }
    /** Settle the active wire request. False identifies an unexpected response id. */
    accept(id, result) {
        const entry = this.#active;
        if (entry === undefined || entry.id !== id)
            return false;
        this.#expireIfElapsed(entry);
        entry.stage = "replied";
        this.#releaseWire(entry);
        this.#settleCaller(entry, result.ok ? result : err(withRequestContext(result.error, entry)), "settled");
        this.#active = undefined;
        this.#drain();
        return true;
    }
    /** Forward one correlated bridge event without releasing the wire request. */
    acceptEvent(event) {
        const entry = this.#active;
        if (entry === undefined || entry.id !== event.id)
            return false;
        if (event.event.type === "progress" && entry.callerState === "waiting") {
            if (event.event.terminal === true && entry.heartbeat !== undefined) {
                clearInterval(entry.heartbeat);
                entry.heartbeat = undefined;
            }
            this.#reportUpdate(entry, {
                phase: event.event.phase,
                completed: event.event.completed,
                total: event.event.total,
                message: event.event.message,
                ...(event.event.terminal === undefined
                    ? {}
                    : { terminal: event.event.terminal }),
            });
        }
        return true;
    }
    /**
     * Fail the request on the wire with a rejection the bridge could not
     * attribute by id. False when no request is on the wire.
     */
    failActive(error) {
        const active = this.#active;
        if (active === undefined || active.stage !== "sent")
            return false;
        return this.accept(active.id, err(error));
    }
    /** Fail the active wire request and every request still waiting in the FIFO. */
    failAll(error) {
        const active = this.#active;
        this.#active = undefined;
        if (active !== undefined) {
            this.#releaseWire(active);
            this.#settleCaller(active, err(withRequestContext(error, active)), "settled");
        }
        for (const entry of this.#queue.splice(0))
            this.#settleCaller(entry, err(withRequestContext(error, entry)), "settled");
    }
    /** Snapshot the one request still occupying Hopper's serial Python thread. */
    activity() {
        const active = this.#active;
        if (active === undefined ||
            active.startedAt === undefined ||
            // The caller settles and the wire releases in one synchronous step.
            active.callerState === "settled")
            return null;
        return {
            requestId: active.id,
            operation: active.method,
            elapsedMs: Math.max(0, Math.round(performance.now() - active.startedAt)),
            callerState: active.callerState,
            queuedRequests: this.#queue.length,
        };
    }
    /** Return whether an id belongs to a request that has not crossed the wire. */
    hasQueued(id) {
        return this.#queue.some((entry) => entry.id === id);
    }
    #size() {
        return this.#queue.length + (this.#active === undefined ? 0 : 1);
    }
    #drain() {
        if (this.#draining || this.#active !== undefined)
            return;
        this.#draining = true;
        try {
            // A synchronous send failure can release the wire before send returns.
            while (this.#active === undefined && this.#queue.length > 0)
                this.#startNext();
        }
        finally {
            this.#draining = false;
        }
    }
    #startNext() {
        const entry = this.#queue.shift();
        if (entry === undefined)
            return;
        if (this.#expireIfElapsed(entry))
            return;
        if (entry.signal?.aborted === true) {
            this.#abandon(entry, { kind: "cancelled" });
            return;
        }
        this.#active = entry;
        entry.startedAt = performance.now();
        this.#report(entry, `${entry.method} started on Hopper's serial bridge`);
        this.#expireIfElapsed(entry);
        // A progress observer may cancel or tear down synchronously before send.
        // No native work exists yet, so it is safe to release this reserved slot.
        if (this.#active !== entry || entry.callerState !== "waiting") {
            if (this.#active === entry) {
                this.#active = undefined;
                this.#releaseWire(entry);
            }
            return;
        }
        entry.heartbeat = setInterval(() => {
            if (entry.callerState !== "waiting" || entry.startedAt === undefined)
                return;
            const elapsed = Math.round(performance.now() - entry.startedAt);
            this.#report(entry, `${entry.method} is still running in Hopper (${String(elapsed)} ms elapsed)`);
        }, 1_000);
        try {
            entry.stage = "sent";
            this.send({
                id: entry.id,
                method: entry.method,
                params: entry.params,
                requestLimit: entry.requestLimit,
                replyLimit: entry.replyLimit,
            }, () => this.accept(entry.id, err(new HopperProcessError(null, {
                operation: entry.method,
                requestId: entry.id,
                providerState: "unreachable",
                stage: hopperOperationStage(entry.method),
            }))));
        }
        catch (cause) {
            this.accept(entry.id, err(new HopperProtocolError("Hopper socket write failed", { cause })));
        }
    }
    #expireIfElapsed(entry) {
        if (entry.deadlineAt !== undefined &&
            entry.timeoutMs !== undefined &&
            performance.now() >= entry.deadlineAt)
            this.#abandon(entry, { kind: "timed_out", timeoutMs: entry.timeoutMs });
        return entry.callerState !== "waiting";
    }
    /**
     * Settle a caller that stops waiting before Hopper answers. The stage the
     * request reached decides the outcome for cancellation and deadline alike:
     * a queued request never reached Hopper, while a sent one keeps the wire
     * until Hopper replies and its effect is unknown.
     */
    #abandon(entry, reason) {
        if (entry.callerState !== "waiting")
            return;
        const requestSent = entry.stage === "sent";
        if (this.#active !== entry) {
            const index = this.#queue.indexOf(entry);
            if (index >= 0)
                this.#queue.splice(index, 1);
        }
        let error;
        switch (reason.kind) {
            case "cancelled":
                error = hopperCancelledBySignal(entry.signal, requestSent);
                break;
            case "timed_out":
                error = new HopperTimeoutError(reason.timeoutMs, entry.method, entry.id, requestSent ? "busy" : "not_started", hopperOperationStage(entry.method));
                break;
            default:
                error = reason;
        }
        this.#settleCaller(entry, err(error), reason.kind);
    }
    #settleCaller(entry, result, callerState) {
        if (entry.callerState !== "waiting")
            return;
        entry.callerState = callerState;
        if (entry.deadline !== undefined)
            clearTimeout(entry.deadline);
        entry.deadline = undefined;
        if (this.#active === entry && entry.heartbeat !== undefined) {
            clearInterval(entry.heartbeat);
            entry.heartbeat = undefined;
        }
        entry.abortListener?.[Symbol.dispose]();
        entry.abortListener = undefined;
        entry.resolve(result);
    }
    #releaseWire(entry) {
        if (entry.heartbeat !== undefined)
            clearInterval(entry.heartbeat);
        entry.heartbeat = undefined;
    }
    #report(entry, message) {
        this.#reportUpdate(entry, {
            phase: "hopper_request",
            completed: 0,
            total: 1,
            message,
        });
    }
    #reportUpdate(entry, update) {
        try {
            void Promise.resolve(entry.progress?.report(update)).catch((cause) => {
                // best-effort cleanup: progress rejection bookkeeping only.
                void cause;
            });
        }
        catch (cause) {
            // Progress observation cannot change the request outcome.
            void cause;
        }
    }
}
const withRequestContext = (error, entry) => {
    if (error instanceof HopperProcessError)
        return new HopperProcessError(error.exitCode, {
            ...error,
            cause: error.cause,
            operation: error.operation ?? entry.method,
            requestId: error.requestId ?? entry.id,
            stage: error.operation === undefined && error.stage === "connection"
                ? hopperOperationStage(entry.method)
                : error.stage,
        });
    if (error instanceof HopperRemoteError)
        return new HopperRemoteError(error.code, error.safeMessage, {
            ...error,
            selectorRecovery: error.selectorRecovery,
            cause: error.cause,
            operation: error.operation ?? entry.method,
            requestId: error.requestId ?? entry.id,
        });
    return error;
};
