import { compareUnicodeCodePoints } from "../domain/unicodeCodePointOrder.js";
import { ArtifactReaderFailure, normalizeArtifactPath, } from "../resources/index.js";
export const readerCoverageFromLimitations = (limitations) => limitations.length === 0
    ? { status: "complete", limitations: [] }
    : { status: "unknown", limitations };
export class ArtifactTraversalLimitFailure extends ArtifactReaderFailure {
    constructor(cause) {
        super("limit", cause.message, { ...cause.primaryFacts(), cause });
    }
}
export const declaredArtifactEntries = (reader, signal, options) => {
    let declared = false;
    let end;
    const iterator = reader
        .entries(signal, {
        ...options,
        onCoverage: (coverage) => {
            declared = true;
            options.onCoverage(coverage);
        },
    })[Symbol.asyncIterator]();
    const unknown = (limitation) => options.onCoverage({ status: "unknown", limitations: [limitation] });
    return {
        [Symbol.asyncIterator]() {
            return this;
        },
        async next() {
            let next;
            try {
                next = await iterator.next();
            }
            catch (cause) {
                end ??= "failed";
                throw cause;
            }
            if (next.done !== true)
                return next;
            if (end === undefined) {
                end = "exhausted";
                if (!declared)
                    unknown(`The ${reader.format} reader ended its traversal without declaring coverage; members it did not list are unknown.`);
            }
            return { done: true, value: undefined };
        },
        async return() {
            if (end === undefined) {
                end = "stopped";
                unknown(`The ${reader.format} traversal stopped before the reader finished; members after the last listed entry are unknown.`);
            }
            await iterator.return?.();
            return { done: true, value: undefined };
        },
    };
};
export class ArtifactTraversalObservation {
    #limitations = new Set();
    #unknown = false;
    record = (coverage) => {
        this.#unknown ||= coverage.status === "unknown";
        for (const limitation of coverage.limitations)
            this.#limitations.add(limitation);
    };
    omit = (omission) => {
        const path = normalizeArtifactPath(omission.path);
        this.#unknown = true;
        this.#limitations.add(`Artifact traversal omitted ${omission.kind} at ${JSON.stringify(path)}.`);
    };
    entries(reader, signal) {
        return declaredArtifactEntries(reader, signal, {
            onCoverage: this.record,
            onOmission: this.omit,
        });
    }
    snapshot() {
        return {
            status: this.#unknown ? "unknown" : "complete",
            limitations: [...this.#limitations].sort(compareUnicodeCodePoints),
        };
    }
}
