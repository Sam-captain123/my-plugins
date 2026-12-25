import { addAbortListener } from "node:events";
import { OwnerCancellation } from "../domain/analysisErrorCore.js";
/** Own frame waiters and release the losing output-close wait after each race. */
export class WorkerFrameSignal {
    #waiters = new Set();
    wake(outcome) {
        for (const wake of this.#waiters)
            wake(outcome);
    }
    clear() {
        this.wake("failure");
    }
    wait(signal) {
        if (signal.aborted)
            return Promise.resolve("interrupted");
        return new Promise((resolve) => {
            const settle = (outcome) => {
                this.#waiters.delete(settle);
                listener[Symbol.dispose]();
                resolve(outcome);
            };
            const onAbort = () => settle("interrupted");
            this.#waiters.add(settle);
            const listener = addAbortListener(signal, onAbort);
        });
    }
    async waitForOutputClose(supervisor, signal) {
        const outputCloseController = new AbortController();
        const interruptOutputClose = () => outputCloseController.abort(signal.reason);
        const listener = signal.aborted
            ? undefined
            : addAbortListener(signal, interruptOutputClose);
        if (signal.aborted)
            interruptOutputClose();
        try {
            const frameAvailable = this.wait(outputCloseController.signal);
            const outputClose = supervisor
                .waitForOutputClose(undefined, outputCloseController.signal)
                .then((closed) => closed ? "closed" : "interrupted");
            return await Promise.race([frameAvailable, outputClose]);
        }
        finally {
            outputCloseController.abort(OwnerCancellation.noLongerNeeded);
            listener?.[Symbol.dispose]();
        }
    }
}
