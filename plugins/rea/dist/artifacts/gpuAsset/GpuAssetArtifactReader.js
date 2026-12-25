import { assetLayoutEntries } from "../AssetLayout.js";
import { readAssetLayout } from "../readAssetLayout.js";
import { PositionalArtifactReader, positionalRegionEntry, } from "../PositionalArtifactReader.js";
import { ddsLayout, glbLayout, ktx2Layout, ktxLayout, } from "./GpuAssetLayouts.js";
const LAYOUTS = {
    dds: (header, fileSize) => ddsLayout(header, fileSize),
    glb: glbLayout,
    ktx: ktxLayout,
    ktx2: ktx2Layout,
};
const LABELS = {
    dds: "DDS texture",
    glb: "GLB model",
    ktx: "KTX texture",
    ktx2: "KTX2 texture",
};
export class GpuAssetArtifactReader extends PositionalArtifactReader {
    format;
    constructor(path, format, admitted) {
        super(path, LABELS[format], admitted);
        this.format = format;
    }
    async prepareEntries(signal) {
        const layout = await readAssetLayout(await this.verifyCarrier(signal), this.format, (header, fileSize, read) => LAYOUTS[this.format](header, fileSize, read), signal);
        return assetLayoutEntries(layout, (region) => positionalRegionEntry(region, this.format, {
            kind: "gpu-asset-region",
            role: region.role,
            index: region.index,
        }));
    }
}
