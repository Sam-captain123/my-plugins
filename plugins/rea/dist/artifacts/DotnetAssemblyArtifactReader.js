import { DEFAULT_DOTNET_ASSEMBLY_READER_LIMITS, } from "../domain/artifactReaderLimits.js";
import { BinaryReader } from "../domain/binaryContainer.js";
import { readManagedMetadataLayout } from "../domain/managed/managedMetadataLayout.js";
import { readManifestResourceRow, } from "../domain/managed/managedMetadataInventoryRows.js";
import { ManagedRepresentationFailure } from "../domain/managed/managedDecodeBudget.js";
import { ManagedReaderFailure, managedIssueTargetFailure, readManagedValue, } from "../domain/managed/managedReaderFailure.js";
import { ArtifactReaderFailure, artifactFormatFailure, artifactReaderLimitFailure, malformedArtifact, unsupportedArtifact, } from "../resources/index.js";
import { createBoundedArtifactRead, createExactArtifactRead, } from "./ArtifactFileRange.js";
import { PositionalArtifactReader, } from "./PositionalArtifactReader.js";
import { logicalResourcePath } from "./dotnet/DotnetResourcePath.js";
import { locateManagedImage, } from "./dotnet/ManagedImageLocation.js";
import { splitArtifactReaderAdmission } from "./ArtifactReaderAdmission.js";
const MANIFEST_RESOURCE_TABLE = 40;
const LENGTH_WINDOW_BYTES = 64 * 1024;
const managedFailure = (cause, representationBytes) => {
    if (cause instanceof ManagedRepresentationFailure)
        return artifactReaderLimitFailure("artifact_limits.dotnet_assembly.representation_bytes", representationBytes, "bytes");
    const failure = managedIssueTargetFailure(cause.issue);
    return failure === undefined
        ? new ArtifactReaderFailure("limit", cause.message, {
            cause,
            boundary: "memory",
        })
        : artifactFormatFailure(failure, { cause });
};
const readLengthPrefixes = async (read, directory, rows) => {
    const lengths = new Map();
    let start = 0;
    let window;
    for (const row of [...rows].sort((left, right) => left.declaredOffset - right.declaredOffset)) {
        const at = row.declaredOffset;
        if (at > directory.size - 4)
            continue;
        if (window === undefined ||
            at < start ||
            at + 4 > start + window.bytes.length) {
            start = at;
            window = new BinaryReader(await read(directory.offset + at, Math.min(directory.size - at, LENGTH_WINDOW_BYTES)), true, "dotnet-assembly");
        }
        lengths.set(row, window.u32(at - start));
    }
    return lengths;
};
export class DotnetAssemblyArtifactReader extends PositionalArtifactReader {
    limits;
    format = "dotnet-assembly";
    #admitted;
    constructor(path, admitted, limits = DEFAULT_DOTNET_ASSEMBLY_READER_LIMITS) {
        const { source, format } = splitArtifactReaderAdmission(admitted);
        super(path, ".NET assembly", source);
        this.limits = limits;
        if (format !== undefined)
            this.#admitted = { state: "located", location: format.location };
    }
    formatMetadata() {
        return this.snapshotMetadata((metadata) => ({
            ...metadata,
            linked_resources: metadata.linked_resources.map((row) => ({ ...row })),
        }));
    }
    async prepareEntries(signal) {
        const { handle, initial } = await this.verifyCarrier(signal);
        const fileSize = initial.size;
        const located = this.#admitted ??
            (await locateManagedImage(createBoundedArtifactRead(this.format, handle, fileSize, signal), fileSize));
        this.#admitted = undefined;
        this.assertOpen(signal);
        if (located.state === "absent")
            throw unsupportedArtifact(this.format, "The file is not a managed PE image with a CLI header");
        if (located.state === "malformed")
            throw malformedArtifact(this.format, located.reason, {
                field: "cli-header",
            });
        const { metadata, resources } = located.location;
        if (metadata.size > this.limits.metadata_bytes)
            throw artifactReaderLimitFailure("artifact_limits.dotnet_assembly.metadata_bytes", this.limits.metadata_bytes, "bytes", metadata.size);
        const read = createExactArtifactRead(this.format, handle, fileSize, signal);
        const bytes = await read(metadata.offset, metadata.size);
        this.assertOpen(signal);
        const issues = [];
        const rows = [];
        let rowCount;
        let unreadableRows = 0;
        try {
            const layout = readManagedMetadataLayout(bytes, 0, bytes.length, this.limits.representation_bytes);
            rowCount = layout.table(MANIFEST_RESOURCE_TABLE)?.rowCount ?? 0;
            if (rowCount > this.limits.resource_count)
                throw artifactReaderLimitFailure("artifact_limits.dotnet_assembly.resource_count", this.limits.resource_count, "count", rowCount);
            for (let row = 1; row <= rowCount; row += 1) {
                const value = readManagedValue(() => readManifestResourceRow(bytes, layout, row, issues), issues);
                if (value === undefined)
                    unreadableRows += 1;
                else
                    rows.push(value);
            }
        }
        catch (cause) {
            if (cause instanceof ManagedReaderFailure)
                throw managedFailure(cause, this.limits.representation_bytes);
            throw cause;
        }
        const embedded = rows.filter(({ implementation }) => implementation.kind === "null");
        const linked = rows.filter(({ implementation }) => implementation.kind === "valid");
        const requiredNameBytes = [...embedded, ...linked].reduce((total, { name }) => total + Buffer.byteLength(name, "utf8"), 0);
        if (requiredNameBytes > this.limits.retained_name_bytes)
            throw artifactReaderLimitFailure("artifact_limits.dotnet_assembly.retained_name_bytes", this.limits.retained_name_bytes, "bytes", requiredNameBytes);
        const lengths = resources === null
            ? new Map()
            : await readLengthPrefixes(read, resources, embedded);
        this.assertOpen(signal);
        const entries = [];
        const paths = new Set();
        let outOfRange = 0;
        let unsafeNames = 0;
        let duplicateNames = 0;
        for (const row of embedded) {
            const length = lengths.get(row);
            const payload = row.declaredOffset + 4;
            if (resources === null ||
                length === undefined ||
                length > resources.size - payload) {
                outOfRange += 1;
                continue;
            }
            const path = logicalResourcePath(row.name);
            if (path === null) {
                unsafeNames += 1;
                continue;
            }
            if (paths.has(path)) {
                duplicateNames += 1;
                continue;
            }
            paths.add(path);
            const formatMetadata = {
                kind: "dotnet-assembly-resource",
                resource_name: row.name,
                token: row.token,
                flags: row.flags,
                visibility: row.visibility,
                declared_offset: row.declaredOffset,
            };
            entries.push({
                path,
                kind: "file",
                declaredSize: length,
                compressedSize: null,
                executable: null,
                encrypted: false,
                byteOffset: resources.offset + payload,
                declaredIntegrity: null,
                unpacked: false,
                limitations: [],
                adapterKey: `dotnet-assembly:${row.token}`,
                formatMetadata,
            });
        }
        const invalidRows = rows.length - embedded.length - linked.length;
        const limitations = [];
        if (linked.length > 0)
            limitations.push(`${String(linked.length)} manifest resource(s) are linked from another file or assembly; their bytes are not in this module.`);
        if (unreadableRows > 0)
            limitations.push(`${String(unreadableRows)} manifest resource row(s) cannot be read and were skipped.`);
        if (invalidRows > 0)
            limitations.push(`${String(invalidRows)} manifest resource row(s) have an invalid implementation index.`);
        if (outOfRange > 0)
            limitations.push(`${String(outOfRange)} embedded resource(s) lie outside the CLI Resources directory.`);
        if (unsafeNames > 0)
            limitations.push(`${String(unsafeNames)} resource name(s) cannot be represented as safe paths.`);
        if (duplicateNames > 0)
            limitations.push(`${String(duplicateNames)} resource name(s) repeat an earlier name; only the first is listed.`);
        return {
            entries,
            coverage: {
                status: unreadableRows +
                    invalidRows +
                    outOfRange +
                    unsafeNames +
                    duplicateNames ===
                    0
                    ? "complete"
                    : "unknown",
                limitations,
            },
            formatMetadata: {
                kind: "dotnet-assembly",
                resource_count: rowCount,
                embedded_count: embedded.length,
                linked_resources: linked.map((row) => ({
                    resource_name: row.name,
                    token: row.token,
                    implementation_token: row.implementation.kind === "valid"
                        ? row.implementation.token
                        : null,
                })),
                resources_directory: resources,
            },
        };
    }
}
