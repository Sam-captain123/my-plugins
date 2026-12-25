import { readerCoverageFromLimitations } from "./ArtifactTraversalObservation.js";
import { systemdJournalMetadataSchema } from "../domain/formatMetadata/androidAndSystemMetadata.js";
import { createJournalDecoder, hasSystemdJournalHeader, } from "../domain/linux/systemdJournal.js";
import { ArtifactReaderFailure, readArtifactFileChunks, artifactParseFailure, } from "../resources/index.js";
import { malformedInput, truncatedInput, unsupportedInput, } from "../domain/parseFailure.js";
import { RootObservationArtifactReader } from "./RootObservationArtifactReader.js";
export class SystemdJournalArtifactReader extends RootObservationArtifactReader {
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
            if (prefixBytes < prefix.length)
                prefixBytes += chunk.copy(prefix, prefixBytes, 0, prefix.length - prefixBytes);
            if (decoder.ok && failure === undefined) {
                const written = decoder.value.write(chunk);
                if (!written.ok)
                    failure = written.error;
            }
        };
        const parserFailure = async (cause) => {
            await this.source.read(signal);
            return this.#failure(cause, hasSystemdJournalHeader(prefix.subarray(0, prefixBytes)));
        };
        if (this.#pageSha256 !== undefined) {
            await this.source.bindSha256(this.#pageSha256, signal, write);
        }
        else if (initial.size > 0) {
            for await (const chunk of readArtifactFileChunks(handle, { end: initial.size - 1, signal }, () => "systemd journal read cancelled")) {
                this.assertOpen(signal);
                write(chunk);
                if (failure !== undefined)
                    throw await parserFailure(failure);
            }
        }
        if (!decoder.ok)
            throw await parserFailure(decoder.error);
        if (failure !== undefined)
            throw await parserFailure(failure);
        const image = decoder.value.finish();
        if (!image.ok)
            throw await parserFailure(image.error);
        return image.value;
    }
    #failure(failure, signatureSeen) {
        const cause = failure.kind === "unsupported"
            ? unsupportedInput("systemd-journal", failure.message, {
                undecodedContent: true,
            })
            : signatureSeen
                ? truncatedInput("systemd-journal", failure.message)
                : malformedInput("systemd-journal", failure.message);
        const mapped = artifactParseFailure(cause, undefined);
        if (mapped instanceof ArtifactReaderFailure)
            return mapped;
        throw mapped;
    }
}
