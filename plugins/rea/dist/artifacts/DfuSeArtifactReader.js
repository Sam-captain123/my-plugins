import { createDfuSeDecoder, } from "../domain/firmware/dfuse.js";
import { hex32Digits } from "../domain/hex32Literal.js";
import { DecodedRegionArtifactReader, regionFileName, } from "./DecodedRegionArtifactReader.js";
const dfuSeRegions = {
    label: "DfuSe",
    keyPrefix: "dfuse",
    createDecoder: createDfuSeDecoder,
    describe: (image) => ({
        metadata: image.metadata,
        regions: image.elements.map((element) => {
            const end = element.address + element.bytes.length - 1;
            return {
                path: `target-${String(element.targetIndex)}/element-${String(element.elementIndex)}-${regionFileName(element.address, end)}`,
                byteOffset: element.dataOffset,
                formatMetadata: {
                    kind: "dfuse-element",
                    target_index: element.targetIndex,
                    alternate_setting: element.alternateSetting,
                    target_name: element.targetName,
                    element_index: element.elementIndex,
                    start_address: element.address,
                    end_address: end,
                    length: element.bytes.length,
                },
                bytes: element.bytes,
            };
        }),
        coverage: { status: "complete", limitations: image.limitations },
        containerIntegrity: {
            algorithm: "dfu-crc32",
            declared_crc32: hex32Digits(image.metadata.suffix_crc),
            observed_crc32: hex32Digits(image.metadata.computed_crc),
        },
    }),
};
export class DfuSeArtifactReader extends DecodedRegionArtifactReader {
    constructor(path, admitted) {
        super(path, "dfuse", dfuSeRegions, admitted);
    }
}
