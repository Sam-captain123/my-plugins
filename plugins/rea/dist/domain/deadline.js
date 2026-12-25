import { MAX_NODE_TIMER_DELAY_MS } from "./analysisResourceLimits.js";
const validBudget = (name, milliseconds) => {
    if (!Number.isFinite(milliseconds) ||
        milliseconds < 0 ||
        milliseconds > MAX_NODE_TIMER_DELAY_MS)
        throw new RangeError(`${name} must be a finite millisecond count from 0 to ${String(MAX_NODE_TIMER_DELAY_MS)}`);
    return milliseconds;
};
/**
 * One monotonic deadline with a work budget and a separate finalize budget.
 *
 * The work budget starts when the deadline is created. The finalize budget
 * starts when finalization begins, so work that used its whole budget, or
 * overran it, still gets a bounded window to drain output, record evidence and
 * release what it owns. Wall-clock changes never move either budget.
 */
export class Deadline {
    workMs;
    finalizeMs;
    #startedAt = performance.now();
    #endsAt;
    #finalize;
    constructor(
    /** Work budget in milliseconds. */
    workMs, 
    /** Budget a finalizer gets once work stops, in milliseconds. */
    finalizeMs) {
        this.workMs = workMs;
        this.finalizeMs = finalizeMs;
        this.#endsAt = this.#startedAt + workMs;
    }
    /** A deadline whose work budget starts now. Omitting `finalizeMs` grants none. */
    static after(workMs, options = {}) {
        return new Deadline(validBudget("Deadline work budget", workMs), validBudget("Deadline finalize budget", options.finalizeMs ?? 0));
    }
    /** Whole milliseconds of work budget left; zero once it has elapsed. */
    remainingMs() {
        return Math.max(0, Math.ceil(this.#endsAt - performance.now()));
    }
    /** Whole milliseconds elapsed since the work budget started. */
    elapsedMs() {
        return Math.floor(performance.now() - this.#startedAt);
    }
    /** Whether the work budget has elapsed. */
    expired() {
        return performance.now() >= this.#endsAt;
    }
    /**
     * The epoch this deadline lands on for a reader that only has its own wall
     * clock, such as a browser page. This is the one projection from the
     * monotonic budget onto `now`; the budget itself never follows the clock.
     */
    wallClockEpochMs(now) {
        return now + this.remainingMs();
    }
    /**
     * Start the finalize budget, whether or not work expired. The first call
     * starts it; later calls return the same deadline, so cleanup stages share
     * one window instead of each restarting it. The result grants no further
     * budget.
     */
    beginFinalize() {
        this.#finalize ??= new Deadline(this.finalizeMs, 0);
        return this.#finalize;
    }
}
