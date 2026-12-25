import { artifactFileByteSource } from "./ArtifactFileRange.js";
import { DEFAULT_BUN_READER_LIMITS, } from "../domain/artifactReaderLimits.js";
import { artifactExpansionBudgetBytes } from "../domain/artifactExpansionBudget.js";
import { jsonValueByteLength } from "../domain/jsonValueByteLength.js";
import { assertArtifactReadActive, ArtifactReaderFailure, normalizeArtifactPath, ArtifactPathRegistry, artifactReaderLimitFailure, } from "../resources/index.js";
import { PositionalArtifactReader, } from "./PositionalArtifactReader.js";
import { bunFormatFailure, bunMetadataBytesLimit, probeBunStandaloneGraph, loadBunStandaloneGraph, } from "./bun/BunModuleGraphLayout.js";
import { decodeBunModuleGraph, } from "./bun/BunModuleGraphMembers.js";
import { splitArtifactReaderAdmission } from "./ArtifactReaderAdmission.js";
const BUN_LINKED_BYTECODE_PAYLOAD = 1 << 13;
const REGIONS = [
    { field: "contents", region: "contents", suffix: "" },
    { field: "sourcemap", region: "sourcemap", suffix: ".bunmap" },
    { field: "bytecode", region: "bytecode", suffix: ".bytecode" },
    { field: "moduleInfo", region: "module-info", suffix: ".module-info" },
];
export class BunStandaloneArtifactReader extends PositionalArtifactReader {
    limits;
    expandedBytes;
    format = "bun-standalone";
    #admission;
    constructor(path, admitted, limits = DEFAULT_BUN_READER_LIMITS, expandedBytes) {
        const { source, format } = splitArtifactReaderAdmission(admitted);
        super(path, "Bun standalone", source, { verifySelectedPath: true });
        this.limits = limits;
        this.expandedBytes = expandedBytes;
        this.#admission = format;
    }
    async close() {
        this.#admission = undefined;
        await super.close();
    }
    noPhysicalRange() {
        return bunFormatFailure("member has no physical byte range");
    }
    entryEndedEarly(entry) {
        return bunFormatFailure(`member ended early: ${entry.path}`);
    }
    async prepareEntries(signal) {
        const source = await this.verifyCarrier(signal);
        const input = artifactFileByteSource(source.handle, source.initial.size, signal);
        const probe = this.#admission?.probe ??
            (await probeBunStandaloneGraph(input, signal, this.limits));
        if (probe.status === "absent")
            throw bunFormatFailure("no Bun section or trailer");
        if (probe.failure !== undefined)
            throw probe.failure;
        if (probe.claim === undefined)
            throw bunFormatFailure("graph claim was not admitted");
        const located = await loadBunStandaloneGraph(input, probe.claim, signal, this.limits);
        if (located.status === "absent")
            throw bunFormatFailure("no Bun section or trailer");
        if (located.failure !== undefined)
            throw located.failure;
        if (located.graph === undefined)
            throw bunFormatFailure("graph data was not admitted");
        const decoded = await decodeBunModuleGraph(located.graph, this.limits);
        const entryModule = decoded.modules[decoded.entryPointId];
        const entryDestination = entryModule === undefined
            ? null
            : logicalModulePath(entryModule, this.limits.path_parts);
        const header = {
            kind: "bun-standalone",
            layout_revision: decoded.revision,
            carrier: located.graph.carrier,
            payload_offset: located.graph.payloadOffset,
            payload_length: located.graph.payloadLength,
            module_count: decoded.modules.length,
            entry_point_id: decoded.entryPointId,
            entry_point_source_name: entryModule?.nameText.text ?? null,
            entry_point_logical_path: entryDestination?.path ?? null,
            compile_exec_argv: decoded.compileExecArgv.text,
            compile_exec_argv_hex: decoded.compileExecArgv.hex,
            flags: decoded.flags,
        };
        let retainedBytes = jsonValueByteLength(header, this.limits.representation_bytes);
        if (retainedBytes > this.limits.representation_bytes)
            throw bunMetadataBytesLimit(retainedBytes, this.limits);
        const entries = new Map();
        let declaredPlaintext = 0n;
        const expansionBudget = BigInt(this.expandedBytes ??
            artifactExpansionBudgetBytes(located.graph.payloadLength));
        const linkedBytecode = linkedBytecodeRanges(decoded.modules, decoded.flags);
        const paths = new ArtifactPathRegistry({
            group: "bun",
            maxParts: this.limits.path_parts,
            maxNodes: this.limits.path_nodes,
        });
        for (const module of decoded.modules) {
            assertArtifactReadActive(signal);
            const destination = module.index === decoded.entryPointId && entryDestination !== null
                ? entryDestination
                : logicalModulePath(module, this.limits.path_parts);
            for (const region of REGIONS) {
                const linked = region.field === "bytecode"
                    ? linkedBytecode?.get(module.index)
                    : undefined;
                const range = linked?.range ?? module[region.field];
                if (range === null)
                    continue;
                declaredPlaintext += BigInt(range.length);
                if (declaredPlaintext > expansionBudget)
                    throw artifactReaderLimitFailure("artifact_limits.expanded_bytes", Number(expansionBudget), "bytes", declaredPlaintext);
                const entry = moduleEntry(located.graph, module, region, range, linked === undefined
                    ? destination
                    : {
                        ...destination,
                        limitations: [
                            ...(destination.limitations ?? []),
                            linked.limitation,
                        ],
                    });
                paths.reservePath(entry.path);
                retainedBytes += jsonValueByteLength(entryMetadataJson(entry), Math.max(0, this.limits.representation_bytes - retainedBytes));
                if (retainedBytes > this.limits.representation_bytes)
                    throw bunMetadataBytesLimit(retainedBytes, this.limits);
                entries.set(entry.adapterKey, entry);
            }
        }
        this.#admission = undefined;
        return {
            entries: [...entries.values()],
            coverage: { status: "complete", limitations: [] },
            formatMetadata: header,
        };
    }
}
const moduleEntry = (graph, module, { region, suffix }, range, located) => {
    const metadata = {
        kind: "bun-standalone-entry",
        index: module.index,
        region,
        source_name: module.nameText.text,
        source_name_hex: module.nameText.hex,
        encoding: module.encoding,
        encoding_name: module.encodingName,
        loader: module.loader,
        loader_name: module.loaderName,
        module_format: module.moduleFormat,
        module_format_name: module.moduleFormatName,
        side: module.side,
        side_name: module.sideName,
        entry_point: module.index === graph.entryPointId,
        sourcemap_bytes: module.sourcemap?.length ?? 0,
        bytecode_bytes: module.bytecode?.length ?? 0,
        module_info_bytes: module.moduleInfo?.length ?? 0,
        bytecode_origin: module.bytecodeOrigin?.text ?? null,
        bytecode_origin_hex: module.bytecodeOrigin?.hex ?? null,
    };
    return {
        path: `${located.path}${suffix}`,
        ...(located.sourcePath === undefined
            ? {}
            : { sourcePath: located.sourcePath }),
        kind: "file",
        declaredSize: range.length,
        compressedSize: null,
        executable: false,
        encrypted: false,
        byteOffset: graph.payloadOffset + range.offset,
        declaredIntegrity: null,
        unpacked: false,
        limitations: [...(located.limitations ?? [])],
        adapterKey: `bun:${String(module.index)}:${region}`,
        formatMetadata: metadata,
    };
};
const linkedBytecodeRanges = (modules, flags) => {
    if ((flags & BUN_LINKED_BYTECODE_PAYLOAD) === 0)
        return null;
    const linked = modules.flatMap(({ index, bytecode }) => bytecode === null ? [] : [{ index, bytecode }]);
    const first = linked[0]?.bytecode;
    if (first === undefined)
        return null;
    const payloadEnd = first.offset + first.length;
    if (linked.some(({ bytecode }) => bytecode.offset + bytecode.length !== payloadEnd))
        return null;
    const starts = [...new Set(linked.map(({ bytecode }) => bytecode.offset))];
    starts.sort((left, right) => left - right);
    const ends = new Map(starts.map((start, index) => [start, starts[index + 1] ?? payloadEnd]));
    return new Map(linked.map(({ index, bytecode }) => [
        index,
        {
            range: {
                offset: bytecode.offset,
                length: (ends.get(bytecode.offset) ?? payloadEnd) - bytecode.offset,
            },
            limitation: `Bun declares this bytecode to run to the end of its linked bytecode payload (${String(bytecode.length)} bytes). This region ends at the next module's cache entry; the entry refers to other bytes of that payload, so it is not decodable alone.`,
        },
    ]));
};
const logicalModulePath = (module, maximumParts) => {
    const fallback = maximumParts === 1
        ? `bun-module-${String(module.index)}`
        : `bun-modules/${String(module.index)}`;
    const text = module.nameText.text;
    if (text === null || text.length === 0)
        return { path: fallback };
    const candidate = text.startsWith("/") ? text.slice(1) : text;
    let parts = 1;
    for (let index = 0; index < candidate.length; index++)
        if (candidate.charCodeAt(index) === 47 && ++parts > maximumParts)
            return {
                path: fallback,
                sourcePath: text,
                limitations: [
                    `The virtual name exceeds artifact_limits.bun.path_parts (${String(maximumParts)} parts); an indexed path is used and the original name is retained.`,
                ],
            };
    try {
        return {
            path: normalizeArtifactPath(candidate),
            sourcePath: text,
        };
    }
    catch (cause) {
        if (!(cause instanceof ArtifactReaderFailure) || cause.reason !== "path")
            throw cause;
        return { path: fallback, sourcePath: text };
    }
};
const entryMetadataJson = (entry) => entry.formatMetadata === undefined ? null : { ...entry.formatMetadata };
