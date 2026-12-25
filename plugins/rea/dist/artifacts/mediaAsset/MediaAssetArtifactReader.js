import { assetLayoutEntries } from "../AssetLayout.js";
import { readAssetLayout } from "../readAssetLayout.js";
import { PositionalArtifactReader, positionalRegionEntry, } from "../PositionalArtifactReader.js";
import { DEFAULT_MEDIA_ASSET_READER_LIMITS, } from "../../domain/artifactReaderLimits.js";
import { admitMediaAssetRegions, bink2Layout, oggOpusLayout, riffXma2Layout, vulkanPipelineCacheLayout, } from "./MediaAssetLayouts.js";
const LAYOUTS = {
    "ogg-opus": oggOpusLayout,
    "riff-xma2": riffXma2Layout,
    bink2: (header, fileSize) => bink2Layout(header, fileSize),
    "vulkan-pipeline-cache": (header, fileSize) => vulkanPipelineCacheLayout(header, fileSize),
};
const LABELS = {
    "ogg-opus": "Ogg Opus audio",
    "riff-xma2": "RIFF WAVE XMA2 audio",
    bink2: "Bink 2 video",
    "vulkan-pipeline-cache": "Vulkan pipeline cache",
};
export class MediaAssetArtifactReader extends PositionalArtifactReader {
    format;
    #limits;
    constructor(path, format, admitted, limits = DEFAULT_MEDIA_ASSET_READER_LIMITS) {
        super(path, LABELS[format], admitted);
        this.format = format;
        this.#limits = limits;
    }
    async prepareEntries(signal) {
        const layout = await readAssetLayout(await this.verifyCarrier(signal), this.format, (header, fileSize, read) => LAYOUTS[this.format](header, fileSize, read, this.#limits), signal);
        admitMediaAssetRegions(layout.regions.length, this.#limits, layout.regions.length);
        return assetLayoutEntries(layout, (region) => positionalRegionEntry(region, this.format, {
            kind: "media-asset-region",
            role: region.role,
            index: region.index,
        }));
    }
}
