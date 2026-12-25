import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { compareUnicodeCodePoints, init_unicodeCodePointOrder } from "./cliOutput-BEhRRYpR.js";
import { ArtifactReaderFailure, init_ArtifactPaths, init_ArtifactReader, init_resources, normalizeArtifactPath } from "./resources-CK9M-Lve.js";

// dist/artifacts/ArtifactTraversalObservation.js
var readerCoverageFromLimitations, ArtifactTraversalLimitFailure, declaredArtifactEntries, ArtifactTraversalObservation;
function init_ArtifactTraversalObservation() {
	return (init_ArtifactTraversalObservation = __esmMin((() => {
		init_unicodeCodePointOrder();
		init_resources();
		readerCoverageFromLimitations = (limitations) => limitations.length === 0 ? {
			status: "complete",
			limitations: []
		} : {
			status: "unknown",
			limitations
		};
		ArtifactTraversalLimitFailure = class extends ArtifactReaderFailure {
			constructor(cause) {
				super("limit", cause.message, {
					...cause.primaryFacts(),
					cause
				});
			}
		};
		declaredArtifactEntries = (reader, signal, options) => {
			let declared = false;
			let end;
			const iterator = reader.entries(signal, {
				...options,
				onCoverage: (coverage) => {
					declared = true;
					options.onCoverage(coverage);
				}
			})[Symbol.asyncIterator]();
			const unknown = (limitation) => options.onCoverage({
				status: "unknown",
				limitations: [limitation]
			});
			return {
				[Symbol.asyncIterator]() {
					return this;
				},
				async next() {
					let next;
					try {
						next = await iterator.next();
					} catch (cause) {
						end ??= "failed";
						throw cause;
					}
					if (next.done !== true) return next;
					if (end === undefined) {
						end = "exhausted";
						if (!declared) unknown(`The ${reader.format} reader ended its traversal without declaring coverage; members it did not list are unknown.`);
					}
					return {
						done: true,
						value: undefined
					};
				},
				async return() {
					if (end === undefined) {
						end = "stopped";
						unknown(`The ${reader.format} traversal stopped before the reader finished; members after the last listed entry are unknown.`);
					}
					await iterator.return?.();
					return {
						done: true,
						value: undefined
					};
				}
			};
		};
		ArtifactTraversalObservation = class {
			#limitations = new Set();
			#unknown = false;
			record = (coverage) => {
				this.#unknown ||= coverage.status === "unknown";
				for (const limitation of coverage.limitations) this.#limitations.add(limitation);
			};
			omit = (omission) => {
				const path = normalizeArtifactPath(omission.path);
				this.#unknown = true;
				this.#limitations.add(`Artifact traversal omitted ${omission.kind} at ${JSON.stringify(path)}.`);
			};
			entries(reader, signal) {
				return declaredArtifactEntries(reader, signal, {
					onCoverage: this.record,
					onOmission: this.omit
				});
			}
			snapshot() {
				return {
					status: this.#unknown ? "unknown" : "complete",
					limitations: [...this.#limitations].sort(compareUnicodeCodePoints)
				};
			}
		};
	})))();
}

export { ArtifactTraversalLimitFailure, ArtifactTraversalObservation, declaredArtifactEntries, init_ArtifactTraversalObservation, readerCoverageFromLimitations };