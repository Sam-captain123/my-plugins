import { addAbortListener } from "node:events";
import { ProcessAdmissionError } from "./ProcessAdmissionError.js";
import { MAX_NODE_TIMER_DELAY_MS } from "../domain/analysisResourceLimits.js";
/** Validate a bounded wait before its caller transfers operation ownership. */
export const validatePendingOperationTimeout = (timeoutMs) => {
    if (timeoutMs !== undefined &&
        (!Number.isFinite(timeoutMs) ||
            timeoutMs < 0 ||
            timeoutMs > MAX_NODE_TIMER_DELAY_MS))
        throw new RangeError("Invalid pending operation timeout");
};
/**
 * Correlates event-driven provider replies with bounded waits.
 *
 * The registry owns optional request timers and cancellation listeners.
 * Settling, timing out, cancelling, or failing removes these before resolution.
 */
export class PendingOperations {
    #pending = new Map();
    /** Number of currently correlated operations. */
    get size() {
        return this.#pending.size;
    }
    /** Return whether an operation key is awaiting a protocol reply. */
    has(key) {
        return this.#pending.has(key);
    }
    /** Register one unique operation key and await its reply or cancellation. */
    wait(key, options) {
        if (this.#pending.has(key))
            throw new ProcessAdmissionError("duplicate_key");
        if (options.signal?.aborted === true)
            return new Promise((resolve) => resolve(options.cancelledValue()));
        validatePendingOperationTimeout(options.timeoutMs);
        return new Promise((resolve, reject) => {
            const timer = options.timeoutMs === undefined
                ? undefined
                : setTimeout(() => this.#finish(key, options.timeoutValue), options.timeoutMs);
            this.#pending.set(key, {
                resolve,
                reject,
                timer,
                listener: options.signal === undefined
                    ? undefined
                    : addAbortListener(options.signal, () => {
                        this.#finish(key, options.cancelledValue);
                    }),
            });
        });
    }
    /** Settle one correlated reply; returns false for late or unknown keys. */
    settle(key, value) {
        return this.#finish(key, () => value);
    }
    /** Fail every active operation while releasing all timers and listeners. */
    failAll(valueFor) {
        // Projection can register a retry or replace a sibling under the same key.
        const batch = Array.from(this.#pending);
        for (const [key, entry] of batch)
            if (this.#pending.get(key) === entry)
                this.#finish(key, () => valueFor(key));
    }
    #finish(key, project) {
        const pending = this.#pending.get(key);
        if (pending === undefined)
            return false;
        this.#pending.delete(key);
        if (pending.timer !== undefined)
            clearTimeout(pending.timer);
        pending.listener?.[Symbol.dispose]();
        try {
            pending.resolve(project());
        }
        catch (cause) {
            pending.reject(cause);
        }
        return true;
    }
}
