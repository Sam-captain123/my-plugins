import { ArtifactFileSource, ArtifactReaderFailure, ArtifactResourceScope, assertArtifactReadActive, } from "../resources/index.js";
import { ArtifactPreparation } from "./ArtifactPreparation.js";
export class RootObservationArtifactReader {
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
        if (this.#closing)
            throw new ArtifactReaderFailure("unavailable", `${this.#closedLabel} reader is closed`);
    }
}
