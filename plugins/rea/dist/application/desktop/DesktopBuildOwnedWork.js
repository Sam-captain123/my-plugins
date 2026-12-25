import { ArtifactResourceScope } from "../../resources/index.js";
import { AnalysisError } from "../../domain/analysisErrorBase.js";
import { cancelledBy, OwnerCancellation, } from "../../domain/analysisErrorCore.js";
import { err } from "../../domain/result.js";
export class DesktopBuildOwnedWork {
    resources = new ArtifactResourceScope();
    #pending = new Set();
    #retained = new Set();
    #closed = false;
    async run(operation, signal, work) {
        if (this.#closed)
            return err(cancelledBy(operation, OwnerCancellation.ownerClosed));
        const stop = new AbortController();
        const stopping = AbortSignal.any([signal, stop.signal]);
        const settled = Promise.resolve().then(() => work(stopping));
        const pending = { settled, stop };
        this.#pending.add(pending);
        try {
            return await settled;
        }
        finally {
            this.#pending.delete(pending);
        }
    }
    retain(owner) {
        this.#retained.add(owner);
    }
    async close() {
        this.#closed = true;
        const pending = [...this.#pending];
        for (const work of pending)
            work.stop.abort(OwnerCancellation.ownerClosed);
        await Promise.allSettled(pending.map((work) => work.settled));
        const failures = [];
        try {
            await this.resources.retryCleanup();
        }
        catch (cause) {
            failures.push(cause instanceof Error ? cause : new Error(String(cause)));
        }
        for (const owner of this.#retained) {
            try {
                const stopped = await owner.stop();
                if (stopped.status === "incomplete") {
                    failures.push(new Error(stopped.reason));
                    continue;
                }
                owner.dispose();
                this.#retained.delete(owner);
            }
            catch (cause) {
                failures.push(cause instanceof Error ? cause : new Error(String(cause)));
            }
        }
        return failures;
    }
}
