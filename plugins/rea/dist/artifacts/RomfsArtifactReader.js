import { setImmediate } from "node:timers/promises";
import { artifactExpansionBudgetBytes } from "../domain/artifactExpansionBudget.js";
import { Budget } from "../domain/budget.js";
import { inventoryRomfsImage, ROMFS_DIRECTORY_DEPTH_LIMIT, ROMFS_FORMAT, ROMFS_NAME_BYTES_LIMIT, ROMFS_PATH_BYTES_LIMIT, ROMFS_SYMLINK_TARGET_BYTES_LIMIT, ROMFS_VISITED_ENTRIES_LIMIT, } from "../domain/firmware/romfs.js";
import { ArtifactEntryContentUnavailable, ArtifactReaderFailure, artifactReaderLimitFailure, malformedArtifact, } from "../resources/index.js";
import { readArtifactFileBytes } from "./ArtifactFileRange.js";
import { PositionalArtifactReader, positionalParseFailure, } from "./PositionalArtifactReader.js";
export class RomfsArtifactReader extends PositionalArtifactReader {
    format = ROMFS_FORMAT;
    #expandedBytes;
    #limitOverrides;
    #truncatedEntries = new Map();
    constructor(path, admitted, expandedBytes, limitOverrides) {
        super(path, "romfs image", admitted);
        this.#expandedBytes = expandedBytes;
        this.#limitOverrides = limitOverrides;
    }
    contentRefusal(entry) {
        if (entry.kind !== "file")
            return new ArtifactReaderFailure("path", `romfs entry is not a regular file: ${entry.path}`);
        const truncatedReason = this.#truncatedEntries.get(entry.adapterKey);
        if (truncatedReason !== undefined)
            return new ArtifactEntryContentUnavailable(`romfs file ${entry.path} cannot be read: ${truncatedReason}`, truncatedReason);
        return super.contentRefusal(entry);
    }
    entryEndedEarly(entry) {
        return malformedArtifact(ROMFS_FORMAT, `romfs entry ended early: ${entry.path}`);
    }
    async prepareEntries(signal) {
        const { handle, initial } = await this.verifyCarrier(signal);
        const fileSize = initial.size;
        const parsed = await inventoryRomfsImage(fileSize, {
            read: (offset, length) => readArtifactFileBytes(ROMFS_FORMAT, handle, offset, length, fileSize, signal),
            checkpoint: async (yieldControl) => {
                if (yieldControl)
                    await setImmediate();
                this.assertOpen(signal);
            },
            ...this.#limitOverrides,
        });
        if (!parsed.ok)
            throw mapRomfsFailure(parsed.error, signal);
        const image = parsed.value;
        const declaredBytes = new Budget(this.#expandedBytes ??
            artifactExpansionBudgetBytes(Math.min(fileSize, image.metadata.full_size)));
        this.#truncatedEntries.clear();
        const entries = [];
        const limitations = [...image.limitations];
        let terminalFailure = image.stoppedBy?.failure.kind === "limit"
            ? asReaderFailure(mapRomfsFailure(image.stoppedBy, signal))
            : image.targetResolutionLimit !== undefined
                ? asReaderFailure(mapRomfsFailure(image.targetResolutionLimit, signal))
                : undefined;
        for (const item of image.entries) {
            const adapterKey = `romfs:${String(item.headerOffset)}`;
            if (item.kind === "file") {
                if (item.truncated) {
                    this.#truncatedEntries.set(adapterKey, item.truncation?.message ??
                        "romfs file data extends past available image bytes.");
                }
                else if (item.size !== null && !declaredBytes.tryCharge(item.size)) {
                    terminalFailure = artifactReaderLimitFailure("artifact_limits.expanded_bytes", declaredBytes.maximum, "bytes", image.complete && image.stoppedBy === undefined
                        ? romfsDeclaredFileBytes(image.entries)
                        : undefined);
                    limitations.push(terminalFailure.message);
                    break;
                }
            }
            entries.push(toReaderEntry(item, adapterKey));
        }
        return {
            entries,
            omissions: image.omissions,
            coverage: {
                status: image.complete && terminalFailure === undefined
                    ? "complete"
                    : "unknown",
                limitations,
            },
            formatMetadata: image.metadata,
            ...(terminalFailure === undefined ? {} : { terminalFailure }),
        };
    }
}
const toReaderEntry = (item, adapterKey) => ({
    path: item.path,
    sourcePath: item.sourcePath,
    kind: item.kind,
    declaredSize: item.size,
    compressedSize: null,
    executable: item.executable,
    encrypted: false,
    byteOffset: item.dataOffset,
    declaredIntegrity: null,
    unpacked: false,
    limitations: [...item.limitations],
    adapterKey,
    ...(item.linkTarget === undefined ? {} : { linkTarget: item.linkTarget }),
    formatMetadata: item.metadata,
});
const romfsDeclaredFileBytes = (entries) => {
    let total = 0;
    for (const item of entries)
        if (item.kind === "file" && !item.truncated && item.size !== null)
            total += item.size;
    return total;
};
const asReaderFailure = (failure) => failure instanceof ArtifactReaderFailure
    ? failure
    : new ArtifactReaderFailure("limit", failure.message, { cause: failure });
const ROMFS_ALLOWANCES = new Map([
    [
        ROMFS_DIRECTORY_DEPTH_LIMIT,
        {
            fixedAllowance: {
                name: "The romfs directory depth allowance",
                unit: "levels",
            },
            boundary: "capacity",
        },
    ],
    [
        ROMFS_VISITED_ENTRIES_LIMIT,
        {
            fixedAllowance: {
                name: "The romfs entry count allowance",
                unit: "entries",
            },
            boundary: "capacity",
        },
    ],
    [
        ROMFS_NAME_BYTES_LIMIT,
        {
            fixedAllowance: {
                name: "The romfs filename byte allowance",
                unit: "bytes",
            },
            boundary: "memory",
        },
    ],
    [
        ROMFS_PATH_BYTES_LIMIT,
        {
            fixedAllowance: {
                name: "The romfs expanded path allowance",
                unit: "bytes",
            },
            boundary: "memory",
        },
    ],
    [
        ROMFS_SYMLINK_TARGET_BYTES_LIMIT,
        {
            fixedAllowance: {
                name: "The romfs symlink target byte allowance",
                unit: "bytes",
            },
            boundary: "memory",
        },
    ],
]);
const mapRomfsFailure = (failure, signal) => {
    const mapped = positionalParseFailure(failure, ROMFS_ALLOWANCES, signal);
    return mapped instanceof Error ? mapped : failure;
};
