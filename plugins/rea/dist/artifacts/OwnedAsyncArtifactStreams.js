import { addAbortListener } from "node:events";
import { Readable } from "node:stream";
import { ArtifactReaderFailure, artifactReadCancelledBy, } from "../resources/index.js";
const MAX_MEMBER_STREAMS = 4;
export const cancellableArtifactChunks = (chunks, { signal, cancellationFailure, highWaterMark, }) => {
    let pending = false;
    const cancelled = () => cancellationFailure(signal?.reason);
    const tracked = async function* () {
        const iterator = chunks[Symbol.asyncIterator]();
        try {
            while (true) {
                pending = true;
                let next;
                try {
                    next = await iterator.next();
                }
                catch (cause) {
                    if (artifactReadCancelledBy(cause, signal))
                        throw cancelled();
                    throw cause;
                }
                finally {
                    pending = false;
                }
                if (signal?.aborted)
                    throw cancelled();
                if (next.done)
                    return;
                yield next.value;
            }
        }
        finally {
            await iterator.return?.();
        }
    };
    const output = Readable.from(tracked(), {
        objectMode: false,
        ...(highWaterMark === undefined ? {} : { highWaterMark }),
    });
    const onAbort = () => {
        if (!pending && !output.destroyed)
            output.destroy(cancelled());
    };
    if (signal?.aborted === true)
        onAbort();
    else if (signal !== undefined) {
        const listener = addAbortListener(signal, onAbort);
        output.once("close", () => listener[Symbol.dispose]());
    }
    return output;
};
export class OwnedAsyncArtifactStreams {
    scope;
    label;
    highWaterMark;
    #streams = new Map();
    constructor(scope, label, highWaterMark) {
        this.scope = scope;
        this.label = label;
        this.highWaterMark = highWaterMark;
    }
    open(signal, readChunks) {
        if (this.#streams.size >= MAX_MEMBER_STREAMS)
            throw new ArtifactReaderFailure("limit", `${this.label} reader already owns four active member streams`, { boundary: "capacity" });
        const controller = new AbortController();
        const chunks = readChunks(controller.signal);
        const abortChunks = () => controller.abort(signal?.reason);
        let listener;
        if (signal?.aborted === true)
            abortChunks();
        else if (signal !== undefined)
            listener = addAbortListener(signal, abortChunks);
        const output = cancellableArtifactChunks(chunks, {
            signal,
            cancellationFailure: (reason) => new ArtifactReaderFailure("cancelled", `${this.label} member read cancelled`, { cause: reason }),
            highWaterMark: this.highWaterMark,
        });
        output.on("error", () => undefined);
        this.#streams.set(output, controller);
        const completion = new Promise((resolve) => {
            output.once("close", () => {
                listener?.[Symbol.dispose]();
                this.#streams.delete(output);
                resolve();
            });
        });
        void this.scope
            .run(() => completion)
            .catch((cause) => {
            controller.abort(cause);
            output.destroy(cause instanceof Error
                ? cause
                : new Error(`${this.label} stream ownership failed`, { cause }));
        });
        return output;
    }
    close() {
        for (const [stream, controller] of this.#streams) {
            const cause = new ArtifactReaderFailure("unavailable", `${this.label} reader closed`);
            controller.abort(cause);
            stream.destroy(cause);
        }
    }
}
