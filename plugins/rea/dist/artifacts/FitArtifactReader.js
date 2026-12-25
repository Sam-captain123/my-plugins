import { setImmediate } from "node:timers/promises";
import { BinaryFormatFailure } from "../domain/binaryContainer.js";
import { FDT_MAX_HEADER_BYTES, readDevicetreeHeader, } from "../domain/firmware/devicetreeHeader.js";
import { MAX_DEVICETREE_FILE_BYTES } from "../domain/firmware/devicetree.js";
import { ArtifactReaderFailure, malformedArtifact, truncatedArtifactFor, } from "../resources/index.js";
import { PositionalArtifactReader, } from "./PositionalArtifactReader.js";
import { createFitDigest, readFitStructure, } from "./fit/FitStructure.js";
import { admitRepeatedStoredRanges } from "./artifactExpansionAdmission.js";
import { readFileHandleChunks } from "../filesystem/readFileHandleChunks.js";
import { readFileHandleRange } from "../filesystem/readFileHandleRange.js";
const unexposedTrailingBytes = async ({ handle, assertActive }, { extent, trailingPaddingLengths, }, fileSize) => {
    const trailing = fileSize - extent;
    if (trailing <= 0)
        return undefined;
    if (trailingPaddingLengths.includes(trailing)) {
        const padding = await readFileHandleRange(handle, extent, trailing, assertActive);
        if (padding.length === trailing && padding.every((byte) => byte === 0))
            return undefined;
    }
    return `${String(trailing)} byte(s) after the FIT devicetree and its external image data, starting at offset ${String(extent)}, were not exposed as entries.`;
};
/** Whether every byte in `[start, start + bytes)` is zero. */
const zeroFilled = async ({ handle, assertActive }, start, bytes) => {
    const chunks = readFileHandleChunks(handle, {
        start,
        end: start + bytes - 1,
    });
    for await (const chunk of chunks) {
        assertActive();
        if (!chunk.every((byte) => byte === 0))
            return false;
    }
    return chunks.readCoverage().bytes === BigInt(bytes);
};
/**
 * Name every unexamined gap the covered extent jumped over, in file order.
 * Only zero bytes where mkimage writes padding or fill are accounted for.
 */
const unexposedInteriorGaps = async (carrier, { interiorGaps }) => {
    const unexposed = [];
    for (const { start, bytes, mkimageFill } of interiorGaps)
        if (!mkimageFill || !(await zeroFilled(carrier, start, bytes)))
            unexposed.push(`${String(bytes)} byte(s) between the FIT devicetree and its external image data, starting at offset ${String(start)}, were not exposed as entries.`);
    return unexposed;
};
/**
 * Unreadable image fields and unexplained bytes inside or after the FIT both
 * leave coverage unknown. Keep each reason beside the status.
 */
const fitCoverage = async (carrier, structure, limitations, fileSize) => {
    const undecodable = structure.images.filter((image) => image.metadata.unreadable_fields.length > 0);
    for (const image of undecodable)
        for (const limitation of image.limitations)
            if (!limitations.includes(limitation))
                limitations.push(limitation);
    const interiorGaps = await unexposedInteriorGaps(carrier, structure);
    limitations.push(...interiorGaps);
    const trailing = await unexposedTrailingBytes(carrier, structure, fileSize);
    if (trailing !== undefined)
        limitations.push(trailing);
    return {
        status: undecodable.length === 0 &&
            interiorGaps.length === 0 &&
            trailing === undefined
            ? "complete"
            : "unknown",
        limitations,
    };
};
export class FitArtifactReader extends PositionalArtifactReader {
    format = "fit";
    malformedEntryLabel = "FIT image";
    #path;
    #integrity;
    #expandedBytes;
    constructor(path, admitted, integrity = "fail", expandedBytes) {
        super(path, "FIT", admitted);
        this.#path = path;
        this.#integrity = integrity;
        this.#expandedBytes = expandedBytes;
    }
    async prepareEntries(signal) {
        const { handle, initial } = await this.verifyCarrier(signal);
        const assertActive = () => this.assertOpen(signal);
        const prefix = await readFileHandleRange(handle, 0, FDT_MAX_HEADER_BYTES, assertActive);
        let totalsize;
        try {
            ({ totalsize } = readDevicetreeHeader(prefix).header);
        }
        catch (cause) {
            if (cause instanceof BinaryFormatFailure)
                throw malformedArtifact("fit", `FIT devicetree header: ${cause.message}`, {
                    cause,
                    offset: 0,
                    field: "devicetree-header",
                });
            throw cause;
        }
        if (totalsize > initial.size)
            throw truncatedArtifactFor("fit", "FIT devicetree")(`totalsize ${String(totalsize)} exceeds the ${String(initial.size)}-byte file`, {
                offset: 0,
                field: "totalsize",
                availableBytes: initial.size,
                requiredBytes: totalsize,
            });
        if (totalsize > MAX_DEVICETREE_FILE_BYTES)
            throw new ArtifactReaderFailure("limit", `FIT devicetree is ${String(totalsize)} bytes, above the fixed 16 MiB devicetree allowance; embedded image data this large is not supported (mkimage -E stores data externally). No runtime override.`, { boundary: "memory" });
        const structure = readFitStructure(await readFileHandleRange(handle, 0, totalsize, assertActive), this.#path, initial.size);
        const sizes = structure.images.map(({ size }) => size);
        admitRepeatedStoredRanges(sizes, initial.size, this.#expandedBytes);
        const entries = [];
        const limitations = [...structure.limitations];
        let index = 0;
        for (const image of structure.images) {
            if (index % 256 === 0)
                await setImmediate();
            index += 1;
            this.assertOpen(signal);
            const hashResult = await this.#verifyHashes(image, signal);
            limitations.push(...hashResult.limitations);
            entries.push({
                path: `images/${image.name}.bin`,
                sourcePath: `/images/${image.name}`,
                kind: "file",
                declaredSize: image.size,
                compressedSize: null,
                executable: false,
                encrypted: false,
                byteOffset: image.start,
                declaredIntegrity: hashResult.declaredIntegrity,
                unpacked: false,
                limitations: [...image.limitations, ...hashResult.limitations],
                adapterKey: `fit:${String(image.index)}`,
                formatMetadata: hashResult.mismatches === 0
                    ? image.metadata
                    : {
                        ...image.metadata,
                        hashes_verified: Math.max(0, image.metadata.hashes_verified - hashResult.mismatches),
                    },
            });
        }
        return {
            entries,
            coverage: await fitCoverage({ handle, assertActive }, structure, limitations, initial.size),
            formatMetadata: structure.metadata,
        };
    }
    async #verifyHashes(image, signal) {
        const digests = image.hashes.flatMap((hash) => {
            const digest = createFitDigest(hash.algo);
            return digest === undefined ? [] : [{ hash, digest }];
        });
        if (digests.length === 0)
            return { mismatches: 0, limitations: [], declaredIntegrity: null };
        const { handle } = await this.verifyCarrier(signal);
        if (image.size > 0)
            for await (const chunk of readFileHandleChunks(handle, {
                start: image.start,
                end: image.start + image.size - 1,
                signal,
                cancellationFailure: hashReadCancelled,
            })) {
                this.assertOpen(signal);
                for (const { digest } of digests)
                    digest.update(chunk);
            }
        const limitations = [];
        let mismatches = 0;
        let declaredIntegrity = null;
        for (const { hash, digest } of digests) {
            const computed = digest.digest();
            if (!computed.equals(hash.value)) {
                const message = `FIT image ${image.name} ${hash.node} ${hash.algo} does not match: declared ${hash.value.toString("hex")}, computed ${computed.toString("hex")}`;
                if (this.#integrity === "fail")
                    throw new ArtifactReaderFailure("integrity", message, {
                        integrityCheck: "declared-digest",
                    });
                mismatches += 1;
                limitations.push(message);
                if (declaredIntegrity === null &&
                    (hash.algo === "sha256" || hash.algo === "md5")) {
                    declaredIntegrity = {
                        algorithm: hash.algo,
                        digest: hash.value.toString("hex"),
                    };
                }
            }
        }
        return { mismatches, limitations, declaredIntegrity };
    }
}
const hashReadCancelled = (reason) => new ArtifactReaderFailure("cancelled", "FIT read cancelled", {
    cause: reason,
});
