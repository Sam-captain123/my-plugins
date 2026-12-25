import { addAbortListener } from "node:events";
import { Readable } from "node:stream";
import { finished, pipeline } from "node:stream/promises";
import { createInflateRaw } from "node:zlib";
import { DEFAULT_DOTNET_BUNDLE_READER_LIMITS, } from "../domain/artifactReaderLimits.js";
import { ArtifactResourceScope, ArtifactReaderFailure, malformedArtifact, assertProducedEntry, copyArtifactEntry, readArtifactFileChunks, abortIfNeeded, ArtifactFileSource, unsupportedArtifact, } from "../resources/index.js";
import { ArtifactPreparation } from "./ArtifactPreparation.js";
import { readerCoverageFromLimitations } from "./ArtifactTraversalObservation.js";
import { findDotnetBundleHeader, readDotnetBundle, } from "./dotnet/DotnetBundle.js";
import { splitArtifactReaderAdmission } from "./ArtifactReaderAdmission.js";
export class DotnetBundleArtifactReader {
    limits;
    format = "dotnet-bundle";
    #source;
    #scope = new ArtifactResourceScope();
    #admission;
    #preparation = new ArtifactPreparation((signal) => this.#prepare(signal), (signal) => this.#assertOpen(signal));
    #closed = false;
    #coverageLimitations = [];
    #entries = new Map();
    #streams = new Set();
    constructor(path, admitted, limits = DEFAULT_DOTNET_BUNDLE_READER_LIMITS) {
        this.limits = limits;
        const { source, format } = splitArtifactReaderAdmission(admitted);
        this.#admission = format;
        this.#source = new ArtifactFileSource(path, ".NET bundle", source);
    }
    async prepareContainer(expectedSha256, signal) {
        await this.#scope.run(async () => {
            this.#assertOpen(signal);
            await this.#source.bindSelectedPathSha256(expectedSha256, signal);
        });
    }
    async *entries(signal, options) {
        await this.#scope.run(async () => {
            this.#assertOpen(signal);
            await this.#source.readSelectedPath(signal);
            await this.#preparation.run(signal);
        });
        this.#assertOpen(signal);
        for (const { entry } of this.#entries.values()) {
            this.#assertOpen(signal);
            yield copyArtifactEntry(entry);
        }
        await this.#source.readSelectedPath(signal);
        this.#assertOpen(signal);
        options?.onCoverage?.(readerCoverageFromLimitations([...this.#coverageLimitations]));
    }
    async #prepare(signal) {
        const source = await this.#source.readSelectedPath(signal);
        const header = this.#admission?.headerOffset ??
            (await findDotnetBundleHeader(source.handle, source.initial.size, signal));
        if (header === undefined)
            throw unsupportedArtifact("dotnet-bundle", "Selected file has no .NET bundle header");
        const bundle = await readDotnetBundle(source.handle, source.initial.size, header, signal, this.limits);
        await this.#source.readSelectedPath(signal);
        this.#assertOpen(signal);
        const trailingBytes = source.initial.size - bundle.manifestEnd;
        this.#coverageLimitations =
            trailingBytes === 0
                ? []
                : [
                    `${String(trailingBytes)} byte(s) follow the .NET bundle manifest at offset ${String(bundle.manifestEnd)} and were not examined.`,
                ];
        this.#indexEntries(bundle);
        this.#admission = undefined;
    }
    #indexEntries(bundle) {
        for (const [index, file] of bundle.files.entries()) {
            const entry = {
                path: file.path,
                kind: "file",
                declaredSize: file.size,
                compressedSize: file.compressedSize || null,
                byteOffset: file.offset,
                byteLength: file.storedSize,
                executable: false,
                encrypted: false,
                declaredIntegrity: null,
                unpacked: false,
                adapterKey: String(index),
                formatMetadata: {
                    kind: "dotnet-bundle-entry",
                    major_version: bundle.majorVersion,
                    minor_version: bundle.minorVersion,
                    file_type: file.fileType,
                },
                limitations: [
                    ".NET bundle file types are declarations, not proof of assembly validity or executable authority.",
                    ...(file.fileType > 5
                        ? [
                            `Unknown .NET bundle file type ${file.fileType}; bytes are retained without interpreting the type.`,
                        ]
                        : []),
                ],
            };
            this.#entries.set(entry.adapterKey, { entry, file });
        }
    }
    async open(entry, signal) {
        return this.#scope.run(async () => {
            this.#assertOpen(signal);
            const source = await this.#source.readSelectedPath(signal);
            this.#assertOpen(signal);
            const selected = this.#entries.get(entry.adapterKey);
            assertProducedEntry(entry, selected?.entry, "Selected .NET bundle entry differs from its observed manifest");
            let inputStream;
            let decodedStream;
            let finalizing = false;
            let subscription;
            const onFailure = (cause) => {
                stream.destroy(this.#memberFailure(selected.file, decodedStream?.errored ?? cause));
            };
            const observeSource = (input, decoded) => {
                inputStream = input;
                decodedStream = decoded;
                input.on("error", onFailure);
                if (decoded !== input)
                    decoded.on("error", onFailure);
                subscription?.[Symbol.dispose]();
                subscription = signal && addAbortListener(signal, onAbort);
                if (signal?.aborted)
                    onAbort();
            };
            const stream = Readable.from(this.#readMember(source, selected.file, {
                source: observeSource,
                failure: onFailure,
                finalizing: () => {
                    finalizing = true;
                },
            }, signal), { objectMode: false });
            const onAbort = () => {
                if (stream.destroyed || finalizing)
                    return;
                if (inputStream !== undefined && !inputStream.destroyed)
                    return;
                onFailure(inputStream?.errored ??
                    new ArtifactReaderFailure("cancelled", ".NET bundle read cancelled", {
                        cause: signal?.reason,
                    }));
            };
            stream.on("error", () => undefined);
            this.#streams.add(stream);
            stream.once("close", () => {
                this.#streams.delete(stream);
                subscription?.[Symbol.dispose]();
                inputStream?.removeListener("error", onFailure);
                if (decodedStream !== inputStream)
                    decodedStream?.removeListener("error", onFailure);
            });
            subscription = signal && addAbortListener(signal, onAbort);
            if (signal?.aborted)
                onAbort();
            return stream;
        });
    }
    provenance() {
        return [];
    }
    async close() {
        this.#closed = true;
        for (const stream of this.#streams)
            stream.destroy();
        await this.#scope.close();
        await Promise.all([...this.#streams].map((stream) => finished(stream).catch(() => undefined)));
        await this.#source.close();
        this.#entries.clear();
        this.#coverageLimitations = [];
        this.#admission = undefined;
        this.#preparation.clear();
    }
    #assertOpen(signal) {
        abortIfNeeded(signal);
        if (this.#closed)
            throw new ArtifactReaderFailure("unavailable", ".NET bundle reader is closed");
    }
    async *#readMember(source, file, lifecycle, signal) {
        const storedBytes = file.storedSize;
        const input = storedBytes === 0
            ? Readable.from([])
            : readArtifactFileChunks(source.handle, {
                start: file.offset,
                end: file.offset + storedBytes - 1,
                signal,
            });
        const inflater = file.compressedSize === 0 ? undefined : createInflateRaw();
        const decoded = inflater ?? input;
        lifecycle.source(input, decoded);
        const pumping = inflater === undefined ? undefined : pipeline(input, inflater);
        void pumping?.catch(() => undefined);
        let bytes = 0;
        try {
            for await (const raw of decoded) {
                try {
                    abortIfNeeded(signal);
                    const chunk = raw;
                    bytes += chunk.length;
                    if (bytes > file.size)
                        throw new ArtifactReaderFailure("limit", `.NET bundle entry expands beyond its declared size: ${file.path}`);
                    yield chunk;
                }
                catch (cause) {
                    lifecycle.failure(cause);
                    throw cause;
                }
            }
            lifecycle.finalizing();
            await pumping;
            await this.#source.readSelectedPath(signal);
            abortIfNeeded(signal);
            if (bytes !== file.size ||
                (inflater !== undefined && inflater.bytesWritten !== storedBytes))
                throw malformedArtifact("dotnet-bundle", `.NET bundle member length or compressed extent does not match its declaration: ${file.path}`);
        }
        catch (cause) {
            const failure = this.#memberFailure(file, cause);
            lifecycle.failure(failure);
            throw failure;
        }
        finally {
            input.destroy();
            decoded.destroy();
            await pumping?.catch(() => undefined);
        }
    }
    #memberFailure(file, cause) {
        if (cause instanceof ArtifactReaderFailure)
            return cause;
        const malformedCompression = file.compressedSize !== 0 &&
            cause instanceof Error &&
            "code" in cause &&
            ["Z_DATA_ERROR", "Z_BUF_ERROR"].includes(String(cause.code));
        const message = `Could not read .NET bundle member: ${file.path}`;
        return malformedCompression
            ? malformedArtifact("dotnet-bundle", message, { cause })
            : new ArtifactReaderFailure("io", message, { cause });
    }
}
