import { HOST_PLATFORM } from "../../platform/HostPlatform.js";
import { targetDigestChangedFailure, readStableArtifact, projectStableArtifactFailure, ArtifactReaderFailure, artifactSelectedPathErrno, artifactFilePrimaryFacts, assertArtifactReadActive, bindArtifactFileCleanup, ArtifactResourceScope, DirectoryArtifactEntryAccessDenied, artifactParseFailure, malformedArtifact, } from "../../resources/index.js";
import { withBundleReader } from "./AppleBundleReaderOperation.js";
import { decodeLimit, isHostLimitFailure, ParseFailureError, } from "../../domain/parseFailure.js";
import { basename, join } from "node:path";
import { realpath } from "node:fs/promises";
import { InternalInvariantError, invariantViolation, } from "../../domain/internalInvariant.js";
import { ARTIFACT_GRAPH_PROVIDER } from "../../domain/investigationProviders.js";
import { decodeBinaryPropertyList } from "../../domain/apple/binaryPlistMaterializer.js";
import { plistDuplicateKeyLimitations } from "../../domain/apple/plistDuplicateKeys.js";
import { AnalysisAccessDeniedError, AnalysisArtifactChangedError, AnalysisInputError, AnalysisTargetFailureError, unrecognizedTarget, } from "../../domain/analysisErrorCore.js";
import { projectedScalarLimitations } from "../../domain/apple/plistValue.js";
import { createPlistNumberProjection } from "../../domain/apple/plistNumbers.js";
import { scanBinaryPlistScalars, UnsupportedBinaryPlistUidError, } from "../../domain/apple/plistScalars.js";
import { parseXmlPropertyList } from "../../domain/propertyListKeys.js";
import { startsOpenStepPropertyList } from "../../domain/propertyListOpenStep.js";
import { KeyedArchiveKindError, keyedArchiveInputSchema, keyedArchiveResultSchema, projectKeyedArchive, } from "../../domain/apple/keyedArchive.js";
import { analysisInputErrorFromIssues } from "../../domain/inputIssueProjection.js";
import { decodeXmlPlistText } from "../../domain/propertyListXmlText.js";
import { hasBinaryPlistSignature, hasNibArchiveSignature, } from "../../domain/apple/appleArchiveFormat.js";
import { estimateBinaryPlistExpansion, preflightPropertyListDecode, } from "../../domain/apple/propertyListDecodeBudget.js";
import { errorMessage } from "../../kernel/errorMessage.js";
import { sha256Hex } from "../../kernel/sha256Hex.js";
const MAX_BYTES = 64 * 1024 * 1024;
const MAX_DECODE_BYTES = 8 * MAX_BYTES;
const parseKeyedArchiveInput = (parameters, target) => {
    const parsed = keyedArchiveInputSchema.safeParse(parameters);
    if (!parsed.success)
        throw analysisInputErrorFromIssues("inspect_keyed_archive", parsed.error.issues, parameters, { cause: parsed.error });
    if (parsed.data.path === undefined && target === "bundle")
        throw archivePathError("missing_argument", "Select a keyed archive path relative to the active app bundle.");
    return { ...parsed.data, path: parsed.data.path ?? "." };
};
export const decodeKeyedArchiveBytes = (bytes, selection) => {
    if (bytes.length > MAX_BYTES)
        throw decodeLimit("keyed-archive", "Keyed archive exceeds 64 MiB", {
            name: "keyed-archive-bytes",
            maximum: MAX_BYTES,
        });
    if (hasNibArchiveSignature(bytes))
        throw new KeyedArchiveKindError("Selected file is a compiled NIBArchive, not a Foundation plist archive; decode it with decode_interface_builder", "nib-archive");
    const binary = hasBinaryPlistSignature(bytes);
    const xmlText = binary ? undefined : decodeXmlPlistText(bytes);
    const binaryExpansion = binary
        ? estimateBinaryPlistExpansion(bytes, MAX_DECODE_BYTES, {
            budget: "the keyed archive decode budget",
            bounds: "decoder",
            numberProjection: true,
            uidProjection: true,
        })
        : undefined;
    const binaryScalarMetadata = binary
        ? scanBinaryPlistScalars(bytes, binaryExpansion)
        : undefined;
    if (!binary && !startsOpenStepPropertyList(xmlText ?? ""))
        preflightPropertyListDecode(bytes, MAX_DECODE_BYTES, xmlText, {
            numberProjection: true,
            uidProjection: true,
            budget: "the keyed archive decode budget",
        });
    const parsed = binaryExpansion !== undefined
        ? decodeBinaryPropertyList(bytes, binaryExpansion, binaryScalarMetadata)
        : parseXmlPropertyList(xmlText ?? "");
    const { nonFiniteRealCount, negativeZeroRealCount, unknownDateCount, unknownScalarCount, ...graph } = projectKeyedArchive(parsed.value, selection);
    const numbers = createPlistNumberProjection(parsed.numberLiterals);
    const roots = Object.fromEntries(Object.entries(graph.roots).map(([name, value]) => [
        name,
        numbers.project(value),
    ]));
    const objects = graph.objects.map((object) => ({
        ...object,
        value: numbers.project(object.value),
    }));
    return {
        archive_format: binary ? "binary-plist" : "xml-plist",
        ...graph,
        roots,
        objects,
        limitations: [
            ...graph.limitations,
            ...numbers.limitations(),
            ...plistDuplicateKeyLimitations(parsed.duplicateKeys),
            ...projectedScalarLimitations({
                nonFiniteRealCount,
                negativeZeroRealCount,
                unknownDateCount,
                unknownScalarCount,
            }, binaryExpansion?.datePrecisionOverlapCount),
        ],
    };
};
const keyedArchiveKindDetail = (cause, platform) => cause.fileKind === "nib-archive"
    ? `${cause.message}; decode compiled NIBArchive files on their app bundle`
    : platform === "darwin"
        ? cause.message
        : `${cause.message}; the ordinary property list reader requires a macOS host`;
export const inspectBundleKeyedArchive = (input) => {
    const resources = input.resources ?? new ArtifactResourceScope();
    return resources.run(async () => {
        const selected = parseKeyedArchiveInput(input.parameters, "bundle");
        return withBundleReader("inspect_keyed_archive", resources, input.bundlePath, (reader) => readSelectedKeyedArchive(input, reader, selected));
    });
};
export const inspectStandaloneKeyedArchive = (input) => input.resources.run(async () => {
    const selected = parseKeyedArchiveInput(input.parameters, "standalone");
    const selectedBasename = basename(input.selectedPath);
    const physicalBasename = basename(input.path);
    const basenames = [...new Set([selectedBasename, physicalBasename])];
    if (selected.path !== "." && !basenames.includes(selected.path))
        throw new AnalysisInputError("inspect_keyed_archive", undefined, [
            {
                path: ["path"],
                reason: "invalid_value",
                message: "For an active plist, path must select that archive (omit path or use its basename).",
                expected: basenames.length === 1 ? selectedBasename : basenames,
            },
        ]);
    await assertStandaloneArchiveSelection(input.path, input.selectedPath, input.signal);
    const snapshot = await readStableArtifact(input.path, MAX_BYTES, input.signal, undefined, input.resources).catch((cause) => {
        const failure = artifactFilePrimaryFacts(cause).cause;
        if (failure instanceof Error &&
            "code" in failure &&
            (failure.code === "EACCES" || failure.code === "EPERM"))
            throw projectStableArtifactFailure(cause, new AnalysisAccessDeniedError("inspect_keyed_archive", input.selectedPath, failure.code, { cause: failure }), input.selectedPath, ARTIFACT_GRAPH_PROVIDER.id, "inspect_keyed_archive");
        throw cause;
    });
    await assertStandaloneArchiveSelection(input.path, input.selectedPath, input.signal);
    if (snapshot.sha256 !== input.targetSha256)
        throw targetDigestChangedFailure("archive", input.targetSha256, snapshot.sha256);
    return decodeSelectedArchive(snapshot.bytes, {
        targetSha256: input.targetSha256,
        archiveSha256: snapshot.sha256,
        parameters: selected,
        platform: input.platform,
        archivePath: selected.path === "." ? selectedBasename : selected.path,
        artifactPath: input.selectedPath,
    });
});
const assertStandaloneArchiveSelection = async (path, selectedPath, signal) => {
    assertArtifactReadActive(signal);
    const changed = (cause) => new AnalysisArtifactChangedError("inspect_keyed_archive", selectedPath, "Selected archive no longer resolves to the admitted file.", { cause });
    let current;
    try {
        current = await realpath(selectedPath);
    }
    catch (cause) {
        if (artifactSelectedPathErrno(cause) !== undefined)
            throw changed(cause);
        if (cause instanceof Error &&
            "code" in cause &&
            (cause.code === "EACCES" || cause.code === "EPERM"))
            throw new AnalysisAccessDeniedError("inspect_keyed_archive", selectedPath, cause.code, { cause });
        throw cause;
    }
    assertArtifactReadActive(signal);
    if (current !== path)
        throw changed();
};
const readSelectedKeyedArchive = async (input, reader, selected) => {
    if (selected.path.startsWith("/") ||
        selected.path
            .split("/")
            .some((part) => part === ".." || part === "." || part.length === 0))
        throw archivePathError("invalid_format", selected.path === "."
            ? "Select a keyed archive path relative to the active app bundle."
            : `Archive path must be a canonical relative bundle path without empty, '.', or '..' segments: ${selected.path}`);
    const wanted = selected.path.normalize("NFC");
    let entry;
    for await (const candidate of reader.entries(input.signal, (directory) => wanted.startsWith(`${directory.normalize("NFC")}/`))) {
        if (candidate.path.normalize("NFC") !== wanted)
            continue;
        if (candidate.kind !== "file")
            throw archivePathError("invalid_value", `Archive path selects a ${candidate.kind}, not a regular file: ${selected.path}`);
        if ((candidate.declaredSize ?? 0) > MAX_BYTES)
            throw new ArtifactReaderFailure("limit", "Keyed archive exceeds 64 MiB");
        if (entry !== undefined)
            throw archivePathError("invalid_value", `Archive path matches multiple Unicode-equivalent bundle entries; selection is ambiguous: ${selected.path}`);
        entry = candidate;
    }
    if (entry === undefined)
        throw archivePathError("invalid_value", `No regular file exists at ${selected.path} in the active app bundle.`);
    const stream = await reader
        .open(entry, input.signal)
        .catch((cause) => {
        throw selectedArchiveReadFailure(input.bundlePath, entry, cause);
    });
    const chunks = [];
    let size = 0;
    for await (const chunk of stream) {
        if (input.signal?.aborted) {
            stream.destroy();
            throw new ArtifactReaderFailure("cancelled", "Archive inspection cancelled", { cause: input.signal.reason });
        }
        if (!Buffer.isBuffer(chunk)) {
            stream.destroy();
            throw invariantViolation("Expected Buffer chunk from keyed archive stream");
        }
        const bytes = chunk;
        size += bytes.length;
        if (size > MAX_BYTES) {
            stream.destroy();
            throw new ArtifactReaderFailure("limit", "Keyed archive exceeds 64 MiB");
        }
        chunks.push(bytes);
    }
    const bytes = Buffer.concat(chunks, size);
    return decodeSelectedArchive(bytes, {
        targetSha256: input.targetSha256,
        archiveSha256: sha256Hex(bytes),
        resourceRoot: input.resourceRoot,
        parameters: selected,
        platform: input.platform,
        archivePath: entry.path,
        artifactPath: join(input.bundlePath, entry.path),
    });
};
const decodeSelectedArchive = (bytes, input) => {
    try {
        return keyedArchiveResultSchema.parse({
            target_sha256: input.targetSha256,
            ...(input.resourceRoot === undefined
                ? {}
                : { resource_root: input.resourceRoot }),
            archive_path: input.archivePath,
            archive_sha256: input.archiveSha256,
            ...decodeKeyedArchiveBytes(bytes, input.parameters),
        });
    }
    catch (cause) {
        if (cause instanceof AnalysisInputError ||
            cause instanceof InternalInvariantError)
            throw cause;
        if (cause instanceof UnsupportedBinaryPlistUidError)
            throw new AnalysisTargetFailureError("inspect_keyed_archive", input.artifactPath, cause.failure, { cause });
        if (cause instanceof KeyedArchiveKindError)
            throw unrecognizedTarget("inspect_keyed_archive", input.artifactPath, "keyed-archive", keyedArchiveKindDetail(cause, input.platform ?? HOST_PLATFORM.platform), {
                cause,
                related: {
                    operations: [
                        cause.fileKind === "nib-archive"
                            ? "decode_interface_builder"
                            : "inspect_plist",
                    ],
                },
            });
        const parserLimit = cause instanceof ParseFailureError && cause.failure.kind === "limit"
            ? cause.failure.limit
            : undefined;
        const message = `Cannot decode selected Foundation keyed archive: ${errorMessage(cause)}`;
        if (parserLimit !== undefined || isHostLimitFailure(cause))
            throw new ArtifactReaderFailure("limit", message, {
                cause,
                ...(parserLimit === undefined ? {} : { parserLimit }),
            });
        if (cause instanceof ParseFailureError)
            throw artifactParseFailure(cause, undefined);
        throw malformedArtifact("keyed-archive", message, { cause });
    }
};
const archivePathError = (reason, message) => new AnalysisInputError("inspect_keyed_archive", undefined, [
    { path: ["path"], reason, message },
]);
const selectedArchiveReadFailure = (bundlePath, entry, cause) => {
    if (!(cause instanceof DirectoryArtifactEntryAccessDenied))
        return cause;
    const error = new AnalysisAccessDeniedError("inspect_keyed_archive", join(bundlePath, entry.path), cause.systemCode, {
        cause,
        ...(cause.cleanup === undefined ? {} : { cleanup: cause.cleanup }),
        ...(cause.partialObservation === undefined
            ? {}
            : { partialObservation: cause.partialObservation }),
    });
    bindArtifactFileCleanup(cause, error);
    return error;
};
