import { DEFAULT_SWF_READER_LIMITS, } from "../domain/artifactReaderLimits.js";
import { createSwfDecoder } from "../domain/swfMovie.js";
import { DecodedRegionArtifactReader, } from "./DecodedRegionArtifactReader.js";
const swfRegions = (limits, expandedBytes) => ({
    label: "SWF",
    keyPrefix: "swf",
    createDecoder: (size) => createSwfDecoder(size, limits, expandedBytes),
    describe: (movie) => ({
        metadata: movie.metadata,
        regions: movie.binaryData.map(({ metadata, bytes }) => ({
            path: `binary-data/${String(metadata.character_id)}.${metadata.nested_swf_signature === null ? "bin" : "swf"}`,
            byteOffset: movie.metadata.signature === "FWS"
                ? metadata.normalized_payload_offset
                : null,
            formatMetadata: metadata,
            bytes,
        })),
        coverage: { status: "complete", limitations: [] },
    }),
});
export class SwfArtifactReader extends DecodedRegionArtifactReader {
    constructor(path, admitted, limits = DEFAULT_SWF_READER_LIMITS, expandedBytes) {
        super(path, "swf", swfRegions(limits, expandedBytes), admitted);
    }
}
