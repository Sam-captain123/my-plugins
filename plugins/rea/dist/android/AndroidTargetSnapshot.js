import { createHash } from "node:crypto";
import { chmod, open, rm, stat } from "node:fs/promises";
import { join } from "node:path";
import { Transform } from "node:stream";
import { pipeline } from "node:stream/promises";
import { AnalysisInputError, AnalysisCapabilityUnavailableError, } from "../domain/analysisErrorCore.js";
import { OwnedFileHandle } from "../filesystem/OwnedFileHandle.js";
import { RegularFileCleanupFailure, withOwnedFileHandle, } from "../filesystem/OwnedRegularFile.js";
import { openRegularFile, RegularFileAdmissionFailure, assertRegularFileActive, sameRegularFileState, } from "../filesystem/RegularFile.js";
export const androidSnapshotCopy = (value) => typeof value === "object" &&
    value !== null &&
    "kind" in value &&
    value.kind === "android-snapshot-copy" &&
    "sha256" in value &&
    typeof value.sha256 === "string" &&
    "sourcePath" in value &&
    typeof value.sourcePath === "string" &&
    "snapshotPath" in value &&
    typeof value.snapshotPath === "string" &&
    "bytes" in value &&
    typeof value.bytes === "number"
    ? {
        kind: "android-snapshot-copy",
        sha256: value.sha256,
        sourcePath: value.sourcePath,
        snapshotPath: value.snapshotPath,
        bytes: value.bytes,
    }
    : undefined;
export const snapshotAndroidTarget = async (path, sha256, root, operation, signal, retainFailedClose) => {
    const snapshot = join(root, "target.apk");
    try {
        await copyAndroidSnapshot(path, snapshot, sha256, signal, retainFailedClose);
        assertRegularFileActive(signal);
        await chmod(snapshot, 0o400);
        return snapshot;
    }
    catch (cause) {
        throw projectSnapshotFailure(cause, (changed) => new AnalysisInputError(operation, { cause: changed }, [
            {
                path: ["path"],
                reason: "invalid_value",
                message: `APK bytes changed after admission at ${path}; retry against a stable file.`,
            },
        ]));
    }
};
export const snapshotAndroidEngine = async (source, sha256, root, operation, signal, retainFailedClose) => {
    const path = join(root, "engine.jar");
    try {
        const observed = await copyAndroidSnapshot(source, path, sha256, signal, retainFailedClose);
        assertRegularFileActive(signal);
        await chmod(path, 0o400);
        return { path, sha256: observed.sha256 };
    }
    catch (cause) {
        throw projectSnapshotFailure(cause, (changed) => new AnalysisCapabilityUnavailableError("jadx", operation, `REA_JADX_MCP_JAR bytes changed during admission at ${source}; retry with a stable engine file.`, { cause: changed }));
    }
};
const adoptSnapshotHandle = (handle) => {
    const close = handle.close.bind(handle);
    const owner = new OwnedFileHandle({
        get fd() {
            return handle.fd;
        },
        close,
    });
    handle.close = () => owner.close();
    return { handle, owner: owner };
};
const copyAndroidSnapshot = async (sourcePath, snapshotPath, expectedSha256, signal, retainFailedClose) => {
    assertRegularFileActive(signal);
    let removeSnapshot = false;
    const retain = (path) => ({
        retainFailedClose: (owner) => retainFailedClose(path, owner),
    });
    try {
        const { handle, initial } = await openSnapshotSource(sourcePath, signal, retain(sourcePath));
        const source = adoptSnapshotHandle(handle);
        return await withOwnedFileHandle(sourcePath, source.owner, {
            ...(signal === undefined ? {} : { signal }),
            ...retain(sourcePath),
        }, async () => {
            assertRegularFileActive(signal);
            let copiedBytes = 0;
            const hash = createHash("sha256");
            const digest = new Transform({
                transform(chunk, _encoding, callback) {
                    copiedBytes += chunk.length;
                    if (copiedBytes > initial.size) {
                        callback(new AndroidSnapshotChangedError(`Android input grew while being copied: ${sourcePath}`));
                        return;
                    }
                    hash.update(chunk);
                    callback(null, chunk);
                },
            });
            assertRegularFileActive(signal);
            const destination = adoptSnapshotHandle(await open(snapshotPath, "wx", 0o600));
            let copyCompleted = false;
            try {
                return await withOwnedFileHandle(snapshotPath, destination.owner, {
                    ...(signal === undefined ? {} : { signal }),
                    ...retain(snapshotPath),
                }, async () => {
                    let inputStream;
                    let outputStream;
                    try {
                        assertRegularFileActive(signal);
                        inputStream = source.handle.createReadStream({
                            start: 0,
                            end: initial.size,
                            autoClose: false,
                        });
                        outputStream = destination.handle.createWriteStream({
                            autoClose: false,
                        });
                        await pipeline(inputStream, digest, outputStream, { signal });
                        assertRegularFileActive(signal);
                        await verifySourceState(source.handle, sourcePath, initial, copiedBytes);
                        const observedSha256 = hash.digest("hex");
                        if (observedSha256 !== expectedSha256)
                            throw new AndroidSnapshotChangedError(`Android snapshot digest mismatch for ${sourcePath}`);
                        copyCompleted = true;
                        return {
                            kind: "android-snapshot-copy",
                            sha256: observedSha256,
                            sourcePath,
                            snapshotPath,
                            bytes: copiedBytes,
                        };
                    }
                    finally {
                        for (const stream of [inputStream, outputStream]) {
                            stream?.on("error", () => undefined);
                            stream?.destroy();
                        }
                    }
                });
            }
            finally {
                if (!copyCompleted)
                    removeSnapshot = true;
            }
        });
    }
    finally {
        if (removeSnapshot)
            await rm(snapshotPath, { force: true }).catch(() => undefined);
    }
};
const openSnapshotSource = async (path, signal, retention) => {
    try {
        return await openRegularFile(path, { symlinks: "follow", signal });
    }
    catch (cause) {
        if (!(cause instanceof RegularFileAdmissionFailure))
            throw cause;
        throw new RegularFileCleanupFailure({
            path,
            owner: cause.owner,
            outcome: { kind: "failed", cause: cause.cause },
            cleanupCause: cause.cleanupCause,
            retention: retainAdmissionOwner(retention.retainFailedClose, cause.owner),
        });
    }
};
const retainAdmissionOwner = (retain, owner) => {
    try {
        retain(owner);
        return { kind: "callback_returned" };
    }
    catch (cause) {
        return { kind: "callback_threw", cause };
    }
};
const projectSnapshotFailure = (cause, projectChanged) => {
    if (cause instanceof AndroidSnapshotChangedError)
        return projectChanged(cause);
    if (!(cause instanceof RegularFileCleanupFailure) ||
        cause.outcome.kind !== "failed")
        return cause;
    const projected = projectSnapshotFailure(cause.outcome.cause, projectChanged);
    if (projected === cause.outcome.cause)
        return cause;
    return new RegularFileCleanupFailure({
        ...cause,
        outcome: { kind: "failed", cause: projected },
    });
};
const verifySourceState = async (handle, path, initial, observedBytes) => {
    const [opened, currentPath] = await Promise.all([handle.stat(), stat(path)]);
    if (observedBytes !== initial.size ||
        !sameRegularFileState(initial, opened) ||
        !sameRegularFileState(initial, currentPath))
        throw new AndroidSnapshotChangedError(`Android input changed while being read: ${path}`);
};
class AndroidSnapshotChangedError extends Error {
    constructor(message, options) {
        super(message, options);
    }
}
