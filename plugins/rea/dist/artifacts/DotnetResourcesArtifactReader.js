import { DEFAULT_DOTNET_RESOURCES_READER_LIMITS, } from "../domain/artifactReaderLimits.js";
import { DOTNET_RESOURCE_VALUE_HEAD_BYTES, decodeDotnetResourceName, dotnetResourceNameHash, readDotnetResourceName, readDotnetResourceSetHeader, readDotnetResourceValue, dotnetResourcesLimitName, } from "../domain/managed/dotnetResources.js";
import { BinaryReader } from "../domain/binaryContainer.js";
import { ParseFailureError } from "../domain/parseFailure.js";
import { ArtifactReaderFailure, artifactReaderLimitFailure, artifactParseFailure, } from "../resources/index.js";
import { createExactArtifactRead } from "./ArtifactFileRange.js";
import { PositionalArtifactReader, } from "./PositionalArtifactReader.js";
import { logicalResourcePath } from "./dotnet/DotnetResourcePath.js";
const LIMIT_FIELDS = [
    "resource_count",
    "type_count",
    "header_bytes",
];
const INITIAL_HEADER_READ = 64 * 1024;
const DATA_WINDOW_BYTES = 64 * 1024;
class DataWindow {
    read;
    end;
    format;
    #start = 0;
    #reader;
    constructor(read, end, format) {
        this.read = read;
        this.end = end;
        this.format = format;
    }
    async head(offset, length) {
        const held = this.#reader?.bytes.length ?? 0;
        if (this.#reader === undefined ||
            offset < this.#start ||
            offset + length > this.#start + held) {
            this.#start = offset;
            this.#reader = new BinaryReader(await this.read(offset, Math.min(this.end - offset, Math.max(length, DATA_WINDOW_BYTES))), true, this.format);
        }
        return { reader: this.#reader, at: offset - this.#start };
    }
}
export class DotnetResourcesArtifactReader extends PositionalArtifactReader {
    limits;
    format = "dotnet-resources";
    constructor(path, admitted, limits = DEFAULT_DOTNET_RESOURCES_READER_LIMITS) {
        super(path, ".NET resource set", admitted);
        this.limits = limits;
    }
    formatMetadata() {
        return this.snapshotMetadata((metadata) => ({
            ...metadata,
            type_names: [...metadata.type_names],
        }));
    }
    #limit(field, required) {
        return artifactReaderLimitFailure(dotnetResourcesLimitName(field), this.limits[field], field === "header_bytes" || field === "retained_name_bytes"
            ? "bytes"
            : "count", required);
    }
    async #header(read, fileSize, signal) {
        let length = Math.min(fileSize, INITIAL_HEADER_READ, this.limits.header_bytes);
        for (;;) {
            try {
                return readDotnetResourceSetHeader(await read(0, length), fileSize, this.limits);
            }
            catch (cause) {
                if (!(cause instanceof ParseFailureError))
                    throw cause;
                const { failure } = cause;
                if (failure.kind === "truncated" &&
                    failure.extent !== undefined &&
                    length < fileSize &&
                    failure.extent.requiredBytes <= fileSize) {
                    if (failure.extent.requiredBytes > this.limits.header_bytes)
                        throw this.#limit("header_bytes", failure.extent.requiredBytes);
                    length = Math.min(fileSize, this.limits.header_bytes, Math.max(failure.extent.requiredBytes, length * 2));
                    continue;
                }
                if (failure.kind === "limit") {
                    const field = LIMIT_FIELDS.find((name) => dotnetResourcesLimitName(name) === failure.limit.name);
                    if (field !== undefined)
                        throw this.#limit(field, Number(failure.limit.required));
                }
                throw artifactParseFailure(cause, signal);
            }
        }
    }
    async prepareEntries(signal) {
        const { handle, initial } = await this.verifyCarrier(signal);
        const fileSize = initial.size;
        const read = createExactArtifactRead(this.format, handle, fileSize, signal);
        const header = await this.#header(read, fileSize, signal);
        this.assertOpen(signal);
        const nameSection = new BinaryReader(await read(header.nameSectionOffset, header.dataSectionOffset - header.nameSectionOffset), true, this.format);
        const dataBytes = fileSize - header.dataSectionOffset;
        const located = [];
        let malformedNames = 0;
        for (let index = 0; index < header.resourceCount; index += 1) {
            const record = readDotnetResourceName(nameSection, header.namePositions[index]);
            if (!record.ok ||
                record.value.dataOffset < 0 ||
                record.value.dataOffset >= dataBytes) {
                malformedNames += 1;
                continue;
            }
            located.push({ index, ...record.value });
        }
        const records = [];
        let undecodableNames = 0;
        let hashMismatches = 0;
        const requiredNameBytes = located.reduce((total, { nameBytes }) => total + nameBytes.length, 0);
        const terminalFailure = requiredNameBytes > this.limits.retained_name_bytes
            ? this.#limit("retained_name_bytes", requiredNameBytes)
            : undefined;
        let retainedNameBytes = 0;
        for (const { index, nameBytes, dataOffset } of located) {
            retainedNameBytes += nameBytes.length;
            if (retainedNameBytes > this.limits.retained_name_bytes)
                break;
            const name = decodeDotnetResourceName(nameBytes);
            if (name === null) {
                undecodableNames += 1;
                continue;
            }
            if (dotnetResourceNameHash(name) !== header.nameHashes[index])
                hashMismatches += 1;
            records.push({ index, name, dataOffset });
        }
        const hashesSorted = header.nameHashes.every((hash, index) => index === 0 || header.nameHashes[index - 1] <= hash);
        const starts = [
            ...new Set(located.map(({ dataOffset }) => dataOffset)),
        ].sort((left, right) => left - right);
        const extentOf = new Map();
        starts.forEach((start, position) => extentOf.set(start, (starts[position + 1] ?? dataBytes) - start));
        records.sort((left, right) => left.dataOffset - right.dataOffset);
        const window = new DataWindow(read, fileSize, this.format);
        const entries = [];
        let malformedValues = 0;
        let unsafeNames = 0;
        let serialized = 0;
        for (const record of records) {
            this.assertOpen(signal);
            const offset = header.dataSectionOffset + record.dataOffset;
            const extent = extentOf.get(record.dataOffset);
            const { reader, at } = await window.head(offset, Math.min(extent, DOTNET_RESOURCE_VALUE_HEAD_BYTES));
            const value = readDotnetResourceValue(reader, at, extent, header.version, header.typeNames);
            if (!value.ok) {
                malformedValues += 1;
                continue;
            }
            const path = logicalResourcePath(record.name);
            if (path === null) {
                unsafeNames += 1;
                continue;
            }
            const facts = value.value;
            if (facts.valueKind === "serialized")
                serialized += 1;
            const formatMetadata = {
                kind: "dotnet-resources-entry",
                resource_name: record.name,
                data_offset: offset,
                value_kind: facts.valueKind,
                type_code: facts.typeCode,
                type_code_name: facts.typeCodeName,
                user_type_name: facts.userTypeName,
                value: facts.value,
                ...(facts.dateTimeKind === undefined
                    ? {}
                    : { date_time_kind: facts.dateTimeKind }),
                name_hash_matches: dotnetResourceNameHash(record.name) ===
                    header.nameHashes[record.index],
            };
            entries.push({
                path,
                kind: "file",
                declaredSize: facts.payloadLength,
                compressedSize: null,
                executable: null,
                encrypted: false,
                byteOffset: offset + facts.payloadStart,
                declaredIntegrity: null,
                unpacked: false,
                limitations: [],
                adapterKey: `dotnet-resources:${String(record.index)}`,
                formatMetadata,
            });
        }
        const limitations = [];
        if (header.version === 1)
            limitations.push("Version 1 resource sets store every value serialized by its type; values are listed by type name and not decoded.");
        if (serialized > 0)
            limitations.push(`${String(serialized)} value(s) are serialized objects; their bytes are listed by type name and never deserialized.`);
        if (hashMismatches > 0)
            limitations.push(`${String(hashMismatches)} resource name hash(es) differ from the stored hash table; ResourceReader lookups by those names fail.`);
        if (!hashesSorted)
            limitations.push("The name hash table is not sorted; ResourceReader binary searches can miss names.");
        const invalidRows = [
            [
                malformedNames,
                "name table record(s) are malformed or point outside the data section.",
            ],
            [undecodableNames, "resource name(s) are not well-formed UTF-16."],
            [
                malformedValues,
                "resource value(s) are malformed or overrun their data.",
            ],
            [unsafeNames, "resource name(s) cannot be represented as safe paths."],
        ].filter(([count]) => count > 0);
        for (const [count, detail] of invalidRows)
            limitations.push(`${String(count)} ${detail}`);
        if (terminalFailure !== undefined)
            limitations.push(terminalFailure.message);
        return {
            entries,
            ...(terminalFailure === undefined ? {} : { terminalFailure }),
            coverage: {
                status: terminalFailure === undefined && invalidRows.length === 0
                    ? "complete"
                    : "unknown",
                limitations,
            },
            formatMetadata: {
                kind: "dotnet-resources",
                manager_header_version: header.managerHeaderVersion,
                reader_type: header.readerType,
                resource_set_type: header.resourceSetType,
                set_version: header.version,
                resource_count: header.resourceCount,
                type_names: [...header.typeNames],
                name_hash_mismatches: hashMismatches,
                name_hashes_sorted: hashesSorted,
            },
        };
    }
}
