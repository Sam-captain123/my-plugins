import { cancelledBy } from "../../domain/analysisErrorCore.js";
import { err } from "../../domain/result.js";
import { AbortedWait, waitForAbortable, } from "../../process/AbortablePromise.js";
export class DesktopBuildTurns {
    #tail = Promise.resolve();
    #closing = new AbortController();
    async run(operation, signal, work) {
        const turn = AbortSignal.any([signal, this.#closing.signal]);
        const { previous, release } = this.#enqueue();
        if ((await waitForAbortable(previous, turn)) instanceof AbortedWait ||
            turn.aborted) {
            void previous.then(release);
            return err(cancelledBy(operation, turn));
        }
        try {
            return await work(turn);
        }
        finally {
            release();
        }
    }
    async close(work) {
        this.#closing.abort(new Error("The build computer was closed."));
        const { previous, release } = this.#enqueue();
        await previous;
        try {
            return await work();
        }
        finally {
            release();
        }
    }
    #enqueue() {
        const previous = this.#tail;
        let release = () => undefined;
        this.#tail = new Promise((resolve) => {
            release = resolve;
        });
        return { previous, release };
    }
}
