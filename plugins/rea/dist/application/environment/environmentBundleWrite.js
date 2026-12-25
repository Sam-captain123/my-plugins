import { HOST_PLATFORM } from "../../platform/HostPlatform.js";
import { createHash } from "node:crypto";
import { join } from "node:path";
import { Readable } from "node:stream";
import { AnalysisInputError, AnalysisAccessDeniedError, AnalysisArtifactChangedError, } from "../../domain/analysisErrorCore.js";
import { AnalysisError } from "../../domain/analysisErrorBase.js";
import { AnalysisCleanupLease, ArtifactFileCleanupFailure, ArtifactReaderFailure, ArtifactResourceScope, streamChunkToBuffer, SafeOutputTree, outputDirectoryAdmissionRefusal, SafeOutputTreeCreationFailure, } from "../../resources/index.js";
import { RegularFileCleanupFailure } from "../../filesystem/OwnedRegularFile.js";
import { readFileHandleChunks } from "../../filesystem/readFileHandleChunks.js";
import { RegularFileChangedError, RegularFileOperationCancelled, } from "../../filesystem/RegularFile.js";
import { withRegularFile } from "../../process/RegularFileRead.js";
import { ENVIRONMENT_EXPORT_OPERATION, } from "./environmentBundle.js";
import { errorMessage } from "../../kernel/errorMessage.js";
import { sha256Hex } from "../../kernel/sha256Hex.js";
export class BundleFileHostFailure extends Error {
    path;
    operation;
    constructor(path, operation, cause) {
        super(`${cause.message}, ${operation} ${path}`, { cause });
        this.path = path;
        this.operation = operation;
    }
}
const isHostSystemFailure = (cause) => cause instanceof Error &&
    !(cause instanceof ArtifactReaderFailure) &&
    typeof Reflect.get(cause, "code") === "string";
const writingBundleFile = async (directory, relative, write) => {
    try {
        return await write();
    }
    catch (cause) {
        if (isHostSystemFailure(cause) && Reflect.get(cause, "path") === undefined)
            throw new BundleFileHostFailure(join(directory, relative), "writing", cause);
        throw cause;
    }
};
async function* tarballChunks(source, signal) {
    try {
        yield* readFileHandleChunks(source.handle, {
            signal,
            cancellationFailure: (reason) => new RegularFileOperationCancelled(reason),
        });
    }
    catch (cause) {
        if (isHostSystemFailure(cause))
            throw new BundleFileHostFailure(source.path, "reading", cause);
        throw cause;
    }
}
const writeBytes = async (tree, directory, relative, bytes) => {
    const written = await writingBundleFile(directory, relative, () => tree.write(relative, Readable.from([bytes]), {
        bytes: bytes.length,
        sha256: sha256Hex(bytes),
    }));
    return { path: written.relativePath, bytes: written.bytesWritten };
};
export const changedArtifact = (cause, publication) => new AnalysisArtifactChangedError(ENVIRONMENT_EXPORT_OPERATION, cause.path, cause.message, {
    cause,
    ...(publication === undefined ? {} : { partialObservation: publication }),
});
export const bundleTarballDigest = async (source, signal) => {
    const hash = createHash("sha256");
    let observed = 0;
    for await (const chunk of tarballChunks(source, signal)) {
        const bytes = streamChunkToBuffer(chunk);
        observed += bytes.length;
        if (observed > source.size)
            throw new RegularFileChangedError(source.path);
        hash.update(bytes);
    }
    if (observed !== source.size)
        throw new RegularFileChangedError(source.path);
    return hash.digest("hex");
};
const writeTarball = async (tree, directory, relative, source) => {
    const sha256 = await bundleTarballDigest(source);
    const written = await writingBundleFile(directory, relative, () => tree.write(relative, Readable.from(tarballChunks(source)), {
        bytes: source.size,
        sha256,
    }));
    return { path: written.relativePath, bytes: written.bytesWritten };
};
const writeBundleFiles = async (input, plan, tarball) => {
    const resources = new ArtifactResourceScope();
    let tree;
    let written;
    let outcome;
    try {
        try {
            tree = await SafeOutputTree.create(input.directory, HOST_PLATFORM.platform, {
                acceptExistingEmpty: input.exclusiveDestination !== true,
                createParents: input.exclusiveDestination !== true,
            });
        }
        catch (cause) {
            if (cause instanceof SafeOutputTreeCreationFailure)
                tree = cause.tree;
            throw cause;
        }
        written = [];
        for (const file of plan.files)
            written.push(await writeBytes(tree, input.directory, file.path, Buffer.from(file.content)));
        written.push(await writeBytes(tree, input.directory, plan.copies.manifest, input.manifest.bytes));
        written.push(await writeBytes(tree, input.directory, plan.copies.evidence, input.evidence.bytes));
        if (plan.copies.tarball !== null && tarball !== undefined)
            written.push(await writeTarball(tree, input.directory, plan.copies.tarball, tarball));
        await tree.commit();
        outcome = { kind: "completed", files: written };
    }
    catch (cause) {
        outcome = { kind: "failed", cause };
    }
    const owner = tree;
    if (owner !== undefined) {
        const closed = await resources.release({
            kind: "lease",
            resource: input.directory,
            lease: { release: () => owner.closeHandles() },
        });
        if (closed.kind === "failed")
            throw resources.cleanupFailure(outcome, [closed], owner.published && written !== undefined
                ? {
                    kind: "environment-bundle-publication",
                    directory: input.directory,
                    files: written,
                }
                : undefined);
    }
    if (outcome.kind === "failed") {
        if (owner?.published === true && written !== undefined)
            return written;
        throw outputDirectoryAdmissionRefusal(ENVIRONMENT_EXPORT_OPERATION, "directory", outcome.cause);
    }
    return outcome.files;
};
export const packageTarballRefusal = (path, cause) => new AnalysisInputError(ENVIRONMENT_EXPORT_OPERATION, {
    cause,
    userMessage: `${path} must name a readable regular package tarball.`,
}, [
    {
        path: ["package_tarball"],
        reason: "invalid_value",
        message: "The package tarball must be an existing regular file.",
    },
]);
export const withBundleTarball = async (path, use, signal) => {
    const resources = new ArtifactResourceScope();
    let admitted = false;
    try {
        return await withRegularFile(path, async (handle, state) => {
            admitted = true;
            return use({ path, handle, size: state.size });
        }, { resources, signal });
    }
    catch (cause) {
        if (signal?.aborted === true && cause === signal.reason)
            throw cause;
        if (cause instanceof RegularFileCleanupFailure)
            throw new ArtifactFileCleanupFailure(cause, AnalysisCleanupLease.forCloseOwner(cause.owner, path));
        if (!admitted && cause instanceof Error && "code" in cause) {
            if (cause.code === "EACCES" || cause.code === "EPERM")
                throw new AnalysisAccessDeniedError(ENVIRONMENT_EXPORT_OPERATION, path, cause.code, { cause });
            if (["ENOENT", "ENOTDIR", "ENAMETOOLONG", "EISDIR", "ENOTFILE"].includes(String(cause.code)))
                throw packageTarballRefusal(path, cause);
        }
        throw cause;
    }
};
export const writeEnvironmentBundle = async (input, plan) => {
    if (plan.packageSource.kind !== "tarball")
        return writeBundleFiles(input, plan);
    let published;
    try {
        return await withBundleTarball(plan.packageSource.path, async (tarball) => {
            published = await writeBundleFiles(input, plan, tarball);
            return published;
        });
    }
    catch (cause) {
        if (published !== undefined) {
            const publication = {
                kind: "environment-bundle-publication",
                directory: input.directory,
                files: published,
            };
            if (cause instanceof ArtifactReaderFailure)
                cause.retainPartialObservation(publication);
            if (cause instanceof RegularFileChangedError)
                throw changedArtifact(cause, publication);
            if (cause instanceof AnalysisError) {
                cause.retainPartialObservation(publication);
                throw cause;
            }
            if (!(cause instanceof ArtifactReaderFailure)) {
                const primary = isHostSystemFailure(cause)
                    ? new BundleFileHostFailure(plan.packageSource.path, "reading", cause)
                    : cause;
                throw new ArtifactReaderFailure("io", errorMessage(primary), {
                    cause: primary,
                    partialObservation: publication,
                });
            }
        }
        throw cause;
    }
};
