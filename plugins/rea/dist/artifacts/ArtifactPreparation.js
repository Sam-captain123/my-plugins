import { artifactReadCancelledBy } from "../resources/index.js";
export class ArtifactPreparation {
    prepare;
    assertOpen;
    #pending;
    constructor(prepare, assertOpen) {
        this.prepare = prepare;
        this.assertOpen = assertOpen;
    }
    async run(signal) {
        for (;;) {
            const pending = (this.#pending ??= {
                signal,
                promise: this.prepare(signal),
            });
            try {
                await pending.promise;
                return;
            }
            catch (cause) {
                if (this.#pending === pending)
                    this.#pending = undefined;
                if (pending.signal !== signal &&
                    signal?.aborted !== true &&
                    artifactReadCancelledBy(cause, pending.signal)) {
                    this.assertOpen(signal);
                    continue;
                }
                throw cause;
            }
        }
    }
    clear() {
        this.#pending = undefined;
    }
}
