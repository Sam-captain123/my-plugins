import { AbortedWait, waitForAbortable } from "../process/AbortablePromise.js";
import { SharedStartupAttempt } from "../process/SharedStartupAttempt.js";
/**
 * One session's encryption limitations for its analyzed Mach-O slice. The
 * first request starts one read; concurrent requests wait on it
 * independently, so a caller that cancels its own wait leaves the read
 * running for the others, and the last departing caller stops it with its
 * own reason. A completed read, including an explicit unknown, is kept for
 * the session. A read that throws (a cancellation, or a descriptor whose
 * cleanup failed) is not kept, so a later request reads again through its
 * owner's cleanup admission.
 */
export class MachoEncryptionObservation {
    read;
    #limitations;
    #read;
    constructor(read) {
        this.read = read;
    }
    /** The observed limitations, or undefined before a read has completed. */
    get limitations() {
        return this.#limitations;
    }
    /**
     * Wait for the observation. The read's own failure is thrown. A wait that
     * the caller's signal ended resolves to that signal's AbortedWait, also when
     * the read it stopped completed anyway; that result stays kept for later
     * callers.
     */
    async observe(signal) {
        while (this.#limitations === undefined) {
            const current = this.#read ?? this.#start();
            if (current.signal.aborted) {
                // The last caller stopped this read; join its cleanup, then read again.
                const drained = await waitForAbortable(current.promise.then(() => undefined, () => undefined), signal);
                if (drained instanceof AbortedWait)
                    return drained;
                if (this.#read === current)
                    this.#read = undefined;
                continue;
            }
            const waited = await current.wait(signal);
            if (waited.status === "completed")
                return waited.value;
            return new AbortedWait(waited.status === "cancelled" ? waited.reason : signal?.reason);
        }
        return this.#limitations;
    }
    #start() {
        const attempt = new SharedStartupAttempt((signal) => this.read(signal));
        this.#read = attempt;
        void attempt.promise.then((limitations) => {
            this.#limitations ??= limitations;
            if (this.#read === attempt)
                this.#read = undefined;
        }, () => {
            if (this.#read === attempt)
                this.#read = undefined;
        });
        return attempt;
    }
}
