import { t as __esmMin } from "./rolldown-runtime-2uK-DVrA.js";
import { Ar as init_ArtifactFileOperation, Er as artifactReadCancelledBy, Gr as init_ArtifactReader, Lt as init_ArtifactPaths, Or as assertArtifactReadActive, Qn as init_ArtifactFileSource, Rn as init_readArtifactFileChunks, Rt as normalizeArtifactPath, Tr as artifactParseFailure, Xn as ArtifactFileSource, ar as ArtifactResourceScope, or as init_ArtifactResourceScope, t as init_resources, zn as readArtifactFileChunks, zr as ArtifactReaderFailure } from "./resources-DRqLRL6Q.js";
import { I as malformedInput, P as init_parseFailure, V as unsupportedInput, z as truncatedInput } from "./jsonValue-CgKR-vlZ.js";
import { E as compareUnicodeCodePoints, O as init_unicodeCodePointOrder } from "./jsonSerialization-6957i1gK.js";
import { Kc as init_androidAndSystemMetadata, Yc as systemdJournalMetadataSchema, dl as hasSystemdJournalHeader, fl as init_systemdJournal, ul as createJournalDecoder } from "./procedurePseudocodeSummarySchema-DrYs_WVW.js";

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

// dist/artifacts/ArtifactPreparation.js
var ArtifactPreparation;
function init_ArtifactPreparation() {
	return (init_ArtifactPreparation = __esmMin((() => {
		init_resources();
		ArtifactPreparation = class {
			prepare;
			assertOpen;
			#pending;
			constructor(prepare, assertOpen) {
				this.prepare = prepare;
				this.assertOpen = assertOpen;
			}
			async run(signal) {
				for (;;) {
					const pending = this.#pending ??= {
						signal,
						promise: this.prepare(signal)
					};
					try {
						await pending.promise;
						return;
					} catch (cause) {
						if (this.#pending === pending) this.#pending = undefined;
						if (pending.signal !== signal && signal?.aborted !== true && artifactReadCancelledBy(cause, pending.signal)) {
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
		};
	})))();
}

// dist/artifacts/RootObservationArtifactReader.js
var RootObservationArtifactReader;
function init_RootObservationArtifactReader() {
	return (init_RootObservationArtifactReader = __esmMin((() => {
		init_resources();
		init_ArtifactPreparation();
		RootObservationArtifactReader = class {
			#scope = new ArtifactResourceScope();
			#source;
			#label;
			#closedLabel;
			#preparation = new ArtifactPreparation((signal) => this.prepareObservation(signal), (signal) => this.assertOpen(signal));
			#metadata;
			#limitations = [];
			#closing = false;
			constructor(path, label, admitted, closedLabel = label) {
				this.#source = new ArtifactFileSource(path, label, admitted);
				this.#label = label;
				this.#closedLabel = closedLabel;
			}
			get source() {
				return this.#source;
			}
			get limitations() {
				return this.#limitations;
			}
			publishObservation(metadata, limitations) {
				this.#metadata = metadata;
				this.#limitations = limitations;
			}
			formatMetadata() {
				return structuredClone(this.#metadata);
			}
			async prepareContainer(expectedSha256, signal) {
				await this.#scope.run(async () => {
					this.assertOpen(signal);
					await this.#source.bindSha256(expectedSha256, signal);
				});
			}
			prepareEntries(signal) {
				return this.#scope.run(async () => {
					this.assertOpen(signal);
					await this.#preparation.run(signal);
					this.assertOpen(signal);
					await this.#source.read(signal);
				});
			}
			async open(entry, _signal) {
				return this.#scope.run(async () => {
					throw new ArtifactReaderFailure("unavailable", `${this.#label} declares no member to open for ${entry.path}`);
				});
			}
			async close() {
				this.#closing = true;
				await this.#scope.close();
				await this.#source.close();
				this.#metadata = undefined;
			}
			provenance() {
				return [];
			}
			assertOpen(signal) {
				assertArtifactReadActive(signal);
				if (this.#closing) throw new ArtifactReaderFailure("unavailable", `${this.#closedLabel} reader is closed`);
			}
		};
	})))();
}

// dist/artifacts/SystemdJournalArtifactReader.js
var SystemdJournalArtifactReader;
function init_SystemdJournalArtifactReader() {
	return (init_SystemdJournalArtifactReader = __esmMin((() => {
		init_ArtifactTraversalObservation();
		init_androidAndSystemMetadata();
		init_systemdJournal();
		init_resources();
		init_parseFailure();
		init_RootObservationArtifactReader();
		SystemdJournalArtifactReader = class extends RootObservationArtifactReader {
			format = "systemd-journal";
			#objectHeaderStart;
			#pageSha256;
			constructor(path, admitted, options = {}) {
				super(path, "systemd journal file", admitted, "systemd journal");
				this.#objectHeaderStart = options.objectHeaderStart ?? 0;
				this.#pageSha256 = options.pageSha256;
			}
			async *entries(signal, options) {
				await this.prepareEntries(signal);
				options?.onCoverage?.(readerCoverageFromLimitations(this.limitations));
			}
			async prepareObservation(signal) {
				const image = await this.#decode(signal);
				await this.source.read(signal);
				this.publishObservation(systemdJournalMetadataSchema.parse(image.metadata), image.limitations);
			}
			async #decode(signal) {
				const { handle, initial } = await this.source.read(signal);
				const decoder = createJournalDecoder(initial.size, this.#objectHeaderStart);
				const prefix = Buffer.alloc(8);
				let prefixBytes = 0;
				let failure = decoder.ok ? undefined : decoder.error;
				const write = (chunk) => {
					if (prefixBytes < prefix.length) prefixBytes += chunk.copy(prefix, prefixBytes, 0, prefix.length - prefixBytes);
					if (decoder.ok && failure === undefined) {
						const written = decoder.value.write(chunk);
						if (!written.ok) failure = written.error;
					}
				};
				const parserFailure = async (cause) => {
					await this.source.read(signal);
					return this.#failure(cause, hasSystemdJournalHeader(prefix.subarray(0, prefixBytes)));
				};
				if (this.#pageSha256 !== undefined) {
					await this.source.bindSha256(this.#pageSha256, signal, write);
				} else if (initial.size > 0) {
					for await (const chunk of readArtifactFileChunks(handle, {
						end: initial.size - 1,
						signal
					}, () => "systemd journal read cancelled")) {
						this.assertOpen(signal);
						write(chunk);
						if (failure !== undefined) throw await parserFailure(failure);
					}
				}
				if (!decoder.ok) throw await parserFailure(decoder.error);
				if (failure !== undefined) throw await parserFailure(failure);
				const image = decoder.value.finish();
				if (!image.ok) throw await parserFailure(image.error);
				return image.value;
			}
			#failure(failure, signatureSeen) {
				const cause = failure.kind === "unsupported" ? unsupportedInput("systemd-journal", failure.message, { undecodedContent: true }) : signatureSeen ? truncatedInput("systemd-journal", failure.message) : malformedInput("systemd-journal", failure.message);
				const mapped = artifactParseFailure(cause, undefined);
				if (mapped instanceof ArtifactReaderFailure) return mapped;
				throw mapped;
			}
		};
	})))();
}

export { ArtifactPreparation as a, ArtifactTraversalObservation as c, readerCoverageFromLimitations as d, init_RootObservationArtifactReader as i, declaredArtifactEntries as l, init_SystemdJournalArtifactReader as n, init_ArtifactPreparation as o, RootObservationArtifactReader as r, ArtifactTraversalLimitFailure as s, SystemdJournalArtifactReader as t, init_ArtifactTraversalObservation as u };