import { setImmediate } from "node:timers/promises";
import { artifactExpansionBudgetBytes } from "../domain/artifactExpansionBudget.js";
import { DEFAULT_ISO9660_READER_LIMITS, } from "../domain/artifactReaderLimits.js";
import { Budget } from "../domain/budget.js";
import { admitIso9660Extent, extentOf, ISO9660_DESCRIPTOR_OFFSET, ISO9660_LIMITS, ISO9660_SECTOR_BYTES, iso9660DirectoryIsInterleaved, iso9660LimitFailure, parseIso9660DirectoryExtent, } from "../domain/iso9660/iso9660Structures.js";
import { groupIso9660Members, iso9660MemberIsAssociated, iso9660MemberIsHidden, iso9660PathSegment, } from "../domain/iso9660/iso9660Members.js";
import { parseIso9660VolumeDescriptors, } from "../domain/iso9660/iso9660VolumeDescriptors.js";
import { captureParseFailure, malformedInput, unsupportedInput, } from "../domain/parseFailure.js";
import { ArtifactEntryContentUnavailable, artifactReaderLimitFailure, artifactParseFailure, artifactReadCancelledBy, } from "../resources/index.js";
import { createExactArtifactRead, readArtifactFileBytes, } from "./ArtifactFileRange.js";
import { decodedArtifactMemberSource, } from "./OwnedArtifactStream.js";
import { PositionalArtifactReader, } from "./PositionalArtifactReader.js";
const separatedExtents = new WeakMap();
const layoutLimitation = (layout) => layout === "interleaved"
    ? "ISO 9660 interleaved file units are listed but not read; the file's bytes were not established."
    : "ISO 9660 file bytes are assembled from separated extents in directory record order; source_location covers only its first extent.";
/**
 * Read an ISO 9660 image offline: the volume descriptor set and the
 * directory tree, Joliet names when present. Files are served as carrier
 * ranges; nothing is mounted or executed.
 */
export class Iso9660ArtifactReader extends PositionalArtifactReader {
    expandedBytes;
    limits;
    format = "iso9660";
    constructor(path, admitted, expandedBytes, limits = DEFAULT_ISO9660_READER_LIMITS) {
        super(path, "ISO 9660 image", admitted);
        this.expandedBytes = expandedBytes;
        this.limits = limits;
    }
    contentRefusal(entry) {
        const metadata = entry.formatMetadata;
        if (metadata?.kind !== "iso9660-entry" ||
            metadata.extent_layout !== "interleaved")
            return super.contentRefusal(entry);
        return new ArtifactEntryContentUnavailable(`ISO 9660 file ${entry.path} has ${metadata.extent_layout} extents that this reader does not read`, layoutLimitation(metadata.extent_layout));
    }
    entrySource(entry, carrier, member) {
        const extents = separatedExtents.get(entry);
        if (extents === undefined)
            return undefined;
        return decodedArtifactMemberSource(member, (onStateChange) => this.#readExtents(extents, carrier, member, onStateChange));
    }
    async *#readExtents(extents, { handle, initial }, { signal, cancellationFailure }, onStateChange) {
        for (const extent of extents) {
            const end = extent.dataOffset + extent.dataLength;
            for (let offset = extent.dataOffset; offset < end;) {
                const length = Math.min(64 * 1024, end - offset);
                onStateChange("pending");
                let chunk;
                try {
                    if (signal.aborted)
                        throw cancellationFailure(signal.reason);
                    chunk = await readArtifactFileBytes("iso9660", handle, offset, length, initial.size, signal);
                    onStateChange("idle");
                }
                catch (cause) {
                    onStateChange("failed");
                    if (artifactReadCancelledBy(cause, signal))
                        throw cancellationFailure(signal.reason);
                    throw cause;
                }
                if (signal.aborted)
                    throw cancellationFailure(signal.reason);
                offset += chunk.length;
                yield chunk;
            }
        }
    }
    async prepareEntries(signal) {
        const { handle, initial } = await this.verifyCarrier(signal);
        const fileSize = initial.size;
        const available = Math.max(0, fileSize - ISO9660_DESCRIPTOR_OFFSET);
        const read = createExactArtifactRead("iso9660", handle, fileSize, signal);
        const descriptorBytes = await read(ISO9660_DESCRIPTOR_OFFSET, Math.min(this.limits.descriptor_count * ISO9660_SECTOR_BYTES, available - (available % ISO9660_SECTOR_BYTES)));
        this.assertOpen(signal);
        const volume = unwrap(parseIso9660VolumeDescriptors(descriptorBytes, fileSize, this.limits.descriptor_count));
        const tree = await this.#traverse(read, fileSize, volume, signal);
        return {
            entries: tree.entries,
            formatMetadata: toMetadata(volume, tree),
            coverage: {
                status: volume.treeCoverage,
                limitations: [...volume.limitations, ...tree.limitations],
            },
        };
    }
    async #traverse(read, fileSize, volume, signal) {
        const joliet = volume.nameSource === "joliet";
        const root = volume.treeRoot;
        const tree = new IsoTree(root.extentLocation, fileSize, volume.volumeSpaceSize * ISO9660_SECTOR_BYTES, this.expandedBytes, this.limits);
        let suspSkip;
        let records = 0;
        const charge = () => {
            if (++records > this.limits.record_count)
                throw iso9660LimitFailure(ISO9660_LIMITS.records, records, this.limits.record_count);
        };
        let steps = 0;
        const stack = [
            {
                record: root,
                parent: root,
                path: "",
                sourcePath: "",
                depth: 0,
            },
        ];
        while (stack.length > 0) {
            const directory = stack.pop();
            const extent = tree.directoryExtent(directory);
            this.assertOpen(signal);
            const bytes = await read(extent.dataOffset, extent.dataLength);
            this.assertOpen(signal);
            const members = groupIso9660Members(parseIso9660DirectoryExtent(bytes, extent.dataOffset, charge, {
                size: volume.volumeSetSize,
                sequence: volume.volumeSequenceNumber,
            }, {
                self: directory.record,
                parent: directory.parent,
                parentMayBeSelf: joliet,
            }), joliet, (section) => tree.admitExtent(section), (disagreement, role) => tree.limitations.push(dataLengthLimitation(disagreement, `${role} record in directory ${JSON.stringify(directory.path || "/")}`)), !joliet && directory.depth === 0 ? "primary-root" : suspSkip);
            const used = new Set();
            const children = [];
            while (true) {
                const next = unwrap(captureParseFailure(() => members.next()));
                if (next.done) {
                    suspSkip = next.value;
                    break;
                }
                if (++steps % 256 === 0)
                    await setImmediate();
                this.assertOpen(signal);
                const member = next.value;
                if (member === undefined)
                    continue;
                const child = tree.add(member, directory, used);
                if (child !== undefined)
                    children.push(child);
            }
            for (let i = children.length - 1; i >= 0; i--)
                stack.push(children[i]);
        }
        return tree;
    }
}
class IsoTree {
    entries = [];
    limitations = [];
    directoryCount = 0;
    fileCount = 0;
    #visited;
    #fileSize;
    #volumeBytes;
    #limits;
    #directoryBytes;
    #pathBytes;
    #declaredBytes;
    constructor(rootExtent, fileSize, volumeBytes, expandedBytes, limits = DEFAULT_ISO9660_READER_LIMITS) {
        this.#visited = new Set([rootExtent]);
        this.#fileSize = fileSize;
        this.#volumeBytes = volumeBytes;
        this.#limits = limits;
        this.#directoryBytes = new Budget(limits.directory_bytes);
        this.#pathBytes = new Budget(limits.path_bytes);
        this.#declaredBytes = new Budget(expandedBytes ??
            artifactExpansionBudgetBytes(Math.min(fileSize, volumeBytes)));
    }
    directoryExtent(directory) {
        const { record } = directory;
        if (iso9660DirectoryIsInterleaved(record))
            throw parseFailure(unsupportedInput("iso9660", `ISO 9660 directory ${directory.path || "/"} is interleaved, which this reader does not decode`, {
                offset: record.offset + 26,
                field: "file_unit_size",
                undecodedContent: true,
            }));
        const extent = extentOf(record);
        this.admitExtent(extent);
        this.#directoryBytes.charge(record.dataLength, () => parseFailure(iso9660LimitFailure(ISO9660_LIMITS.directoryBytes, this.#directoryBytes.used + record.dataLength, this.#limits.directory_bytes)));
        return extent;
    }
    admitExtent(extent) {
        unwrap(admitIso9660Extent(extent, this.#fileSize, this.#volumeBytes));
    }
    add(member, directory, used) {
        const index = this.entries.length;
        const { segment, renamed } = iso9660PathSegment(member.name, index, used, member.directory && directory.path === "");
        const path = directory.path === "" ? segment : `${directory.path}/${segment}`;
        const sourcePath = directory.sourcePath === ""
            ? member.identifier
            : `${directory.sourcePath}/${member.identifier}`;
        const pathBytes = Buffer.byteLength(path, "utf8") + Buffer.byteLength(sourcePath, "utf8");
        this.#pathBytes.charge(pathBytes, () => parseFailure(iso9660LimitFailure(ISO9660_LIMITS.pathBytes, this.#pathBytes.used + pathBytes, this.#limits.path_bytes)));
        this.entries.push(entryFor(member, { index, path, sourcePath, renamed }));
        if (!member.directory) {
            this.fileCount += 1;
            if (member.layout === "interleaved")
                return undefined;
            const budget = this.#declaredBytes;
            budget.charge(member.dataLength, () => artifactReaderLimitFailure("artifact_limits.expanded_bytes", budget.maximum, "bytes", budget.used + member.dataLength));
            return undefined;
        }
        this.directoryCount += 1;
        const first = member.extents[0];
        if (this.#visited.has(first.location))
            throw parseFailure(malformedInput("iso9660", `ISO 9660 image is malformed: directory ${path} revisits the extent at block ${String(first.location)}`, { offset: member.recordOffset + 2, field: "extent_location" }));
        this.#visited.add(first.location);
        if (directory.depth + 1 > this.#limits.directory_depth)
            throw parseFailure(iso9660LimitFailure(ISO9660_LIMITS.depth, directory.depth + 1, this.#limits.directory_depth));
        return {
            record: {
                offset: member.recordOffset,
                extentLocation: first.location,
                extendedAttributeLength: first.extendedAttributeLength,
                dataLength: first.dataLength,
                fileUnitSize: member.fileUnitSize,
                interleaveGapSize: member.interleaveGapSize,
            },
            parent: directory.record,
            path,
            sourcePath,
            depth: directory.depth + 1,
        };
    }
}
const unwrap = (result) => {
    if (!result.ok)
        throw parseFailure(result.error);
    return result.value;
};
const ISO9660_LIMIT_BY_NAME = new Map(Object.values(ISO9660_LIMITS).map((limit) => [limit.name, limit]));
const parseFailure = (failure) => {
    const facts = failure.failure;
    if (facts.kind === "limit") {
        const spec = ISO9660_LIMIT_BY_NAME.get(facts.limit.name);
        if (spec !== undefined)
            return artifactReaderLimitFailure(spec.parameter, facts.limit.maximum, spec.unit, facts.limit.required);
    }
    const mapped = artifactParseFailure(failure, undefined, () => "capacity");
    return mapped instanceof Error ? mapped : failure;
};
const dataLengthLimitation = ({ recordOffset, littleEndian, bigEndian }, subject = "entry") => `ISO 9660 directory record at byte ${String(recordOffset)} stores data_length ${String(littleEndian)} in its little-endian half and ${String(bigEndian)} in its big-endian copy; the ${subject} uses the little-endian value, and which half is correct is unknown.`;
const entryFor = (member, { index, path, sourcePath, renamed, }) => {
    const first = member.extents[0];
    const layout = member.directory ? "contiguous" : member.layout;
    const entry = {
        path,
        sourcePath,
        kind: member.directory ? "directory" : "file",
        declaredSize: member.dataLength,
        compressedSize: null,
        executable: false,
        encrypted: false,
        byteOffset: first.dataOffset,
        ...(layout === "contiguous" ? {} : { byteLength: first.leadingRunBytes }),
        declaredIntegrity: null,
        unpacked: false,
        limitations: [
            ...(layout === "contiguous" ? [] : [layoutLimitation(layout)]),
            ...(!member.directory &&
                member.dataLength === 0 &&
                first.extendedAttributeLength === 0 &&
                first.dataOffset >= ISO9660_SECTOR_BYTES * 0xfffffff0
                ? [
                    "ISO 9660 empty file records the unallocated extent sentinel; source_location repeats the declared block and names no stored bytes.",
                ]
                : []),
            ...member.dataLengthDisagreements.map((disagreement) => dataLengthLimitation(disagreement)),
            ...(member.identifierCharset === "undeclared"
                ? [
                    "ISO 9660 primary identifier has bytes above 0x7F, which ECMA-119 does not assign; they are shown as Latin-1 and the intended characters are unknown.",
                ]
                : []),
            ...(renamed
                ? [
                    `ISO 9660 identifier is not a safe path segment and is listed as ${path.slice(path.lastIndexOf("/") + 1)}; source_path keeps the stored identifier.`,
                ]
                : []),
        ],
        adapterKey: `iso9660:${String(index)}`,
        formatMetadata: {
            kind: "iso9660-entry",
            index,
            identifier: member.identifier,
            ...(member.rockRidgeName === undefined
                ? {}
                : { rock_ridge_name: member.rockRidgeName }),
            extent_location: first.location,
            extended_attribute_length: first.extendedAttributeLength,
            extent_count: member.extents.length,
            extent_layout: layout,
            file_flags: member.flags,
            hidden: iso9660MemberIsHidden(member),
            associated: iso9660MemberIsAssociated(member),
            recording_date: member.recordingDate,
            file_unit_size: member.fileUnitSize,
            interleave_gap_size: member.interleaveGapSize,
        },
    };
    if (layout === "fragmented")
        separatedExtents.set(entry, member.extents);
    return entry;
};
const toMetadata = (volume, tree) => ({
    kind: "iso9660",
    system_identifier: volume.systemIdentifier,
    volume_identifier: volume.volumeIdentifier,
    volume_set_identifier: volume.volumeSetIdentifier,
    publisher_identifier: volume.publisherIdentifier,
    data_preparer_identifier: volume.dataPreparerIdentifier,
    application_identifier: volume.applicationIdentifier,
    volume_space_size: volume.volumeSpaceSize,
    logical_block_size: volume.logicalBlockSize,
    volume_set_size: volume.volumeSetSize,
    volume_sequence_number: volume.volumeSequenceNumber,
    path_table_size: volume.pathTableSize,
    root_directory_extent: volume.treeRoot.extentLocation,
    creation_date: volume.creationDate,
    modification_date: volume.modificationDate,
    expiration_date: volume.expirationDate,
    effective_date: volume.effectiveDate,
    volume_descriptor_count: volume.descriptorCount,
    el_torito_boot_record: volume.elTorito,
    boot_catalog_sector: volume.bootCatalogSector,
    joliet_level: volume.jolietLevel,
    name_source: volume.nameSource,
    directory_count: tree.directoryCount,
    file_count: tree.fileCount,
});
