import { espChipForId } from "../domain/firmware/espChips.js";
import { espFlashDumpOrigin, } from "../domain/firmware/espFlashLocation.js";
import { createEsp8266ImageDecoder, createEspImageDecoder, } from "../domain/firmware/espImage.js";
import { ESP_IMAGE_LIMITATIONS, } from "../domain/firmware/espImageFacts.js";
import { ESP_SIGNATURE_BLOCK_BYTES, offsetText, } from "../domain/firmware/espImageStructures.js";
import { ArtifactReaderFailure, readArtifactFileChunks, malformedArtifactFor, } from "../resources/index.js";
import { readEspFlashRange } from "./EspFlashRegionReads.js";
import { PositionalArtifactReader, } from "./PositionalArtifactReader.js";
const espImageLabel = (format) => format === "esp8266-image" ? "ESP8266 image" : "ESP image";
export class EspImageArtifactReader extends PositionalArtifactReader {
    format;
    #metadata;
    constructor(path, admitted, format = "esp-image") {
        super(path, espImageLabel(format), admitted);
        this.format = format;
    }
    formatMetadata() {
        return structuredClone(this.#metadata);
    }
    async prepareEntries(signal) {
        const image = await this.#decode(signal);
        const entries = [];
        for (const segment of image.segments) {
            const { index, data_len } = segment.metadata;
            const entry = {
                path: `segment-${String(index).padStart(2, "0")}.bin`,
                kind: "file",
                declaredSize: segment.availableLength,
                compressedSize: null,
                executable: false,
                encrypted: false,
                byteOffset: segment.dataOffset,
                declaredIntegrity: null,
                unpacked: false,
                limitations: segment.availableLength < data_len
                    ? [
                        ESP_IMAGE_LIMITATIONS.segmentEntryTruncated(index, data_len, segment.availableLength),
                    ]
                    : [],
                adapterKey: `esp-image:segment:${String(index)}`,
                formatMetadata: { ...segment.metadata },
            };
            entries.push(entry);
        }
        for (const block of image.signatureBlocks) {
            const entry = {
                path: `signature-block-${String(block.metadata.index)}.bin`,
                kind: "file",
                declaredSize: ESP_SIGNATURE_BLOCK_BYTES,
                compressedSize: null,
                executable: false,
                encrypted: false,
                byteOffset: block.offset,
                declaredIntegrity: null,
                unpacked: false,
                limitations: [],
                adapterKey: `esp-image:signature-block:${String(block.metadata.index)}`,
                formatMetadata: { ...block.metadata },
            };
            entries.push(entry);
        }
        const limitations = [...image.limitations];
        const { metadata } = image;
        if (metadata.kind === "esp8266-image")
            this.#metadata = metadata;
        else {
            const dump = await this.#flashDump(metadata, signal);
            this.#metadata = {
                ...metadata,
                flash_dump: dump === undefined
                    ? null
                    : {
                        flash_offset: dump.flashOffset,
                        table_file_offset: dump.tableFileOffset,
                    },
            };
            if (dump !== undefined)
                limitations.push(flashDumpLimitation(metadata, dump));
        }
        return {
            entries,
            coverage: { status: image.coverage, limitations },
        };
    }
    async #flashDump(metadata, signal) {
        const chip = espChipForId(metadata.header.chip_id);
        if (chip === undefined ||
            chip.romBootloaderOffset === 0 ||
            metadata.descriptor?.kind === "app")
            return undefined;
        this.assertOpen(signal);
        const { handle, initial } = await this.verifyCarrier(signal);
        const context = { handle, fileSize: initial.size, signal };
        return espFlashDumpOrigin((position, length) => readEspFlashRange(context, position, length), initial.size, { chip, fileOffset: 0, end: metadata.image_end ?? initial.size });
    }
    async #decode(signal) {
        const { handle, initial } = await this.verifyCarrier(signal);
        const decoder = this.format === "esp8266-image"
            ? createEsp8266ImageDecoder(initial.size)
            : createEspImageDecoder(initial.size);
        if (initial.size > 0)
            for await (const chunk of readArtifactFileChunks(handle, { end: initial.size - 1, signal }, () => `${espImageLabel(this.format)} read cancelled`)) {
                this.assertOpen(signal);
                decoder.write(chunk);
                if (decoder.satisfied)
                    break;
            }
        await this.verifyCarrier(signal);
        const image = decoder.finish();
        if (!image.ok)
            throw espImageReaderFailure(image.error, this.format);
        return image.value;
    }
}
const flashDumpLimitation = (metadata, dump) => `This file looks like a flash dump read from flash ${offsetText(dump.flashOffset)}, not one ESP image: its ${metadata.chip?.target ?? "ESP"} image at file offset 0 is where the ROM loads the bootloader from ${offsetText(dump.flashOffset)}, and a partition table sits at file offset ${offsetText(dump.tableFileOffset)}, which is flash 0x8000 from that origin. Reopen it with format esp-flash-image and flash_offset ${offsetText(dump.flashOffset)}.`;
export const espImageReaderFailure = (failure, format) => failure.kind === "unsupported"
    ? new ArtifactReaderFailure("unavailable", failure.message)
    : malformedArtifactFor(format, espImageLabel(format))(failure.message);
