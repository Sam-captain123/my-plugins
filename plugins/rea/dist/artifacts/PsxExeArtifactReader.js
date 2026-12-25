import { ParseFailureError } from "../domain/parseFailure.js";
import { PSX_EXE_FORMAT, PSX_EXE_HEADER_BYTES, parsePsxExe, } from "../domain/psxExe.js";
import { artifactParseFailure } from "../resources/index.js";
import { createExactArtifactRead } from "./ArtifactFileRange.js";
import { PositionalArtifactReader, budgetedPositionalEntries, } from "./PositionalArtifactReader.js";
export class PsxExeArtifactReader extends PositionalArtifactReader {
    expandedBytes;
    format = PSX_EXE_FORMAT;
    constructor(path, admitted, expandedBytes) {
        super(path, "PS-X EXE", admitted);
        this.expandedBytes = expandedBytes;
    }
    async prepareEntries(signal) {
        const { handle, initial } = await this.verifyCarrier(signal);
        const fileSize = initial.size;
        let image;
        try {
            const read = createExactArtifactRead(this.format, handle, fileSize, signal);
            image = parsePsxExe(await read(0, Math.min(fileSize, PSX_EXE_HEADER_BYTES)), fileSize);
            this.assertOpen(signal);
        }
        catch (cause) {
            if (cause instanceof ParseFailureError)
                throw artifactParseFailure(cause, signal);
            throw cause;
        }
        return budgetedPositionalEntries({
            regions: image.entries,
            complete: image.limitations.length === 0,
            limitations: image.limitations,
            metadata: image.metadata,
        }, this.format, fileSize, this.expandedBytes);
    }
}
