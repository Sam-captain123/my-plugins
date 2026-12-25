import { err } from "../domain/result.js";
import { AbortedWait, waitForAbortable, waitForRetainedResult, } from "../process/AbortablePromise.js";
import { SharedStartupAttempt } from "../process/SharedStartupAttempt.js";
/**
 * Single-flight bridge startup and the wait for an active close.
 * `SharedStartupAttempt` still owns waiters and cancellation; close execution
 * and failure construction stay in the provider client.
 */
export class BridgeStartupCoordinator {
    #callbacks;
    #startupAttempt;
    constructor(callbacks) {
        this.#callbacks = callbacks;
    }
    /** Read from the attempt itself; there is no separate readiness flag. */
    get startupSucceeded() {
        const startup = this.#startupAttempt?.settlement;
        return startup?.status === "completed" && startup.value.ok;
    }
    /** The slot is populated: in flight, succeeded, or a retained failure. */
    get hasStartupAttempt() {
        return this.#startupAttempt !== undefined;
    }
    get startupPending() {
        return this.#startupAttempt !== undefined && !this.#startupAttempt.settled;
    }
    start(signal) {
        if (signal?.aborted === true)
            return Promise.resolve(err(this.#callbacks.cancelWait(signal)));
        const closing = this.#callbacks.activeClose();
        if (closing !== undefined)
            return this.#waitForClose(closing, signal);
        const current = this.#startupAttempt;
        if (current !== undefined)
            return current.signal.aborted
                ? this.#retryAfterAbortedStartup(current, signal)
                : this.#waitForStartup(current, signal);
        const preFailure = this.#callbacks.beforeNewStartup?.();
        if (preFailure !== undefined)
            return Promise.resolve(err(preFailure));
        const attempt = new SharedStartupAttempt((startupSignal) => this.#callbacks.runStartup(startupSignal));
        this.#startupAttempt = attempt;
        this.#observeAttempt(attempt);
        return this.#waitForStartup(attempt, signal);
    }
    /** Abort the active startup for a close, and hand back how to await and release it. */
    abortForClose() {
        const starting = this.#startupAttempt;
        starting?.close();
        return {
            settle: () => starting === undefined
                ? Promise.resolve()
                : starting.promise.then(() => undefined, () => undefined),
            release: () => {
                if (starting !== undefined && this.#startupAttempt === starting)
                    this.#startupAttempt = undefined;
            },
        };
    }
    #waitForClose(closing, signal) {
        const onFulfilled = (closed) => {
            if (closed instanceof AbortedWait)
                return err(this.#callbacks.cancelWait(signal, closed));
            const action = this.#callbacks.afterClose(closed);
            return action.kind === "retry" ? this.start(signal) : action.result;
        };
        const onCloseRejected = this.#callbacks.onCloseRejected;
        return onCloseRejected === undefined
            ? waitForAbortable(closing, signal).then(onFulfilled)
            : waitForAbortable(closing, signal).then(onFulfilled, (cause) => err(onCloseRejected(cause)));
    }
    #observeAttempt(attempt) {
        // Attached before any waiter joins, so it runs first: a retry waiter that
        // wakes on this settlement must already find the slot cleared.
        void attempt.promise.then((result) => {
            if (result.ok)
                return;
            const isCurrent = this.#startupAttempt === attempt;
            const blocked = this.#callbacks.blocksRestart(result.error);
            const cleared = isCurrent && (!blocked || !this.#callbacks.retainBlockedAttempt);
            if (cleared)
                this.#startupAttempt = undefined;
            this.#callbacks.onStartupFailure?.(result.error, {
                isCurrent,
                cleared,
            });
        }, (cause) => {
            this.#callbacks.onStartupRejection?.(cause);
            if (this.#startupAttempt === attempt)
                this.#startupAttempt = undefined;
        });
    }
    async #waitForStartup(attempt, signal) {
        const waited = await attempt.wait(signal);
        if (waited.status === "completed")
            return waited.value;
        if (waited.status === "stopped" && !waited.value.ok)
            return waited.value;
        return err(this.#callbacks.cancelWait(signal));
    }
    /** Cleanup belongs to the abandoned attempt, never to a prospective retry. */
    async #retryAfterAbortedStartup(attempt, signal) {
        const waited = await waitForRetainedResult(attempt.promise, signal);
        if (waited instanceof AbortedWait)
            return err(this.#callbacks.cancelWait(signal, waited));
        if (waited.ok || this.#callbacks.blocksRestart(waited.error))
            return waited;
        return this.start(signal);
    }
}
