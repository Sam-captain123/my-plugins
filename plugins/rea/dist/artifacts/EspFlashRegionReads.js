import { ESP8266_REGION_REFUSAL, createEspImageDecoder, recognizeEspImage, } from "../domain/firmware/espImage.js";
import { firstUnerased } from "../domain/firmware/espImageStructures.js";
import { readArtifactFileChunks } from "../resources/index.js";
const LABEL = "ESP flash image";
const HEADER_BYTES = 24;
const PROBE_BYTES = 32;
const chunks = ({ handle, signal }, start, length) => readArtifactFileChunks(handle, { start, end: start + length - 1, signal }, () => `${LABEL} read cancelled`);
export const readEspFlashRange = async (context, position, length) => {
    const available = Math.min(length, context.fileSize - position);
    if (position < 0 || available <= 0)
        return Buffer.alloc(0);
    const parts = [];
    for await (const chunk of chunks(context, position, available))
        parts.push(chunk);
    return Buffer.concat(parts);
};
export const firstUnerasedInRange = async (context, range, assertOpen) => {
    if (range.length <= 0)
        return undefined;
    let position = range.start;
    for await (const chunk of chunks(context, range.start, range.length)) {
        assertOpen();
        const found = firstUnerased(chunk, position);
        if (found !== undefined)
            return found;
        position += chunk.length;
    }
    return undefined;
};
const coveredSegments = (ranges) => {
    const deltas = new Map();
    for (const { start, length } of ranges) {
        if (length <= 0)
            continue;
        deltas.set(start, (deltas.get(start) ?? 0) + 1);
        deltas.set(start + length, (deltas.get(start + length) ?? 0) - 1);
    }
    const cuts = [...deltas.keys()].sort((left, right) => left - right);
    const segments = [];
    let active = 0;
    for (let index = 0; index + 1 < cuts.length; index += 1) {
        const start = cuts[index];
        active += deltas.get(start) ?? 0;
        if (active > 0)
            segments.push({
                start,
                end: cuts[index + 1],
                first: -1,
                last: -1,
                bytes: 0,
            });
    }
    return segments;
};
const tally = (segment, bytes, position) => {
    for (let index = 0; index < bytes.length; index += 1)
        if (bytes[index] !== 0xff) {
            segment.bytes += 1;
            segment.last = position + index;
            if (segment.first < 0)
                segment.first = segment.last;
        }
};
const readSegments = async (context, segments, assertOpen) => {
    const start = segments[0].start;
    let position = start;
    let current = 0;
    for await (const chunk of chunks(context, start, segments.at(-1).end - start)) {
        assertOpen();
        let offset = 0;
        while (offset < chunk.length) {
            const segment = segments[current];
            const taken = Math.min(chunk.length - offset, segment.end - position);
            tally(segment, chunk.subarray(offset, offset + taken), position);
            offset += taken;
            position += taken;
            if (position === segment.end)
                current += 1;
        }
    }
};
const regionExtent = ({ start, length }, segments) => {
    let first = -1;
    let last = -1;
    let bytes = 0;
    for (const segment of segments) {
        if (segment.start < start || segment.end > start + length)
            continue;
        bytes += segment.bytes;
        if (first < 0)
            first = segment.first;
        last = Math.max(last, segment.last);
    }
    return first < 0
        ? { offset: null, end: null, bytes: 0 }
        : { offset: first - start, end: last + 1 - start, bytes };
};
export const writtenExtents = async (context, regions, assertOpen) => {
    const segments = coveredSegments(regions.filter(({ length }) => length > 0));
    let run = 0;
    for (let index = 1; index <= segments.length; index += 1)
        if (index === segments.length ||
            segments[index].start !== segments[index - 1].end) {
            await readSegments(context, segments.slice(run, index), assertOpen);
            run = index;
        }
    return regions.map((region) => regionExtent(region, segments));
};
const noImage = (status, limitations) => ({
    status,
    image: null,
    segments: [],
    signature_blocks: [],
    coverage: null,
    limitations: [...limitations],
});
export const decodeEspFlashImage = async (context, region, assertOpen) => {
    const prefix = await readEspFlashRange({ ...context, fileSize: region.start + region.length }, region.start, PROBE_BYTES);
    if (prefix.length > 0 &&
        prefix.subarray(0, HEADER_BYTES).every((byte) => byte === 0xff))
        return noImage("erased", []);
    const recognized = recognizeEspImage(prefix, region.length);
    if (recognized === "esp8266")
        return noImage("unrecognized", [ESP8266_REGION_REFUSAL]);
    if (recognized !== "esp-image")
        return noImage("unrecognized", [
            "The region does not begin with a recognized ESP image header; it may be encrypted or hold other data.",
        ]);
    const decoder = createEspImageDecoder(region.length);
    for await (const chunk of chunks(context, region.start, region.length)) {
        assertOpen();
        decoder.write(chunk);
        if (decoder.satisfied)
            break;
    }
    const image = decoder.finish();
    if (!image.ok)
        return noImage("unrecognized", [image.error.message]);
    return {
        status: "esp-image",
        image: image.value.metadata,
        segments: image.value.segments.map(({ metadata }) => ({ ...metadata })),
        signature_blocks: image.value.signatureBlocks.map(({ metadata }) => ({
            ...metadata,
        })),
        coverage: image.value.coverage,
        limitations: [...image.value.limitations],
    };
};
