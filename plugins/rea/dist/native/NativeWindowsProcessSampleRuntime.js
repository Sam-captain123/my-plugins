import { addAbortListener } from "node:events";
import { fileURLToPath } from "node:url";
import { AnalysisCapabilityUnavailableError } from "../domain/analysisErrorCore.js";
import { WINDOWS_PROCESS_SAMPLE_OUTPUT_BUDGET_BYTES, } from "../domain/native/windowsProcessSampling.js";
import { malformedInput } from "../domain/parseFailure.js";
import { NativeRuntimeCleanupError } from "./NativeRuntimeCleanupError.js";
import { safeParseJson } from "../domain/safeJson.js";
import { errorMessage } from "../kernel/errorMessage.js";
import { ExecFileOutputCancelledError } from "../process/ExecFileOutput.js";
import { snapshotEnvironment } from "../process/snapshotEnvironment.js";
import { AnalysisCleanupLease, ArtifactResourceScope, } from "../resources/index.js";
import { requireWindowsNativeAuthority, WindowsNativeAuthorityUnavailableError, } from "../windows/WindowsNativeLoader.js";
import { WindowsOwnedProcess, } from "../windows/WindowsOwnedProcess.js";
import { NATIVE_WINDOWS_PROVIDER_IDENTITY } from "./NativeWindowsProviderIdentity.js";
const OPERATION = "sample_windows_process";
const MAX_WORKER_STDERR_BYTES = 64 * 1024;
const MAX_SINGLE_LINE_BYTES = WINDOWS_PROCESS_SAMPLE_OUTPUT_BUDGET_BYTES;
const WORKER_SCRIPT = fileURLToPath(new URL("../../scripts/windows-process-sample-worker.mjs", import.meta.url));
const PACKAGED_ADDON_PATH = fileURLToPath(new URL("../../native/windows/build/rea-windows-x64.node", import.meta.url));
class WindowsProcessSampleWorkerError extends Error {
    constructor(message, options) {
        super(message, options);
        this.name = "WindowsProcessSampleWorkerError";
    }
}
const resolveAuthority = (getAuthority) => {
    let authority;
    try {
        authority = (getAuthority ?? requireWindowsNativeAuthority)();
    }
    catch (cause) {
        if (cause instanceof WindowsNativeAuthorityUnavailableError)
            throw new AnalysisCapabilityUnavailableError(NATIVE_WINDOWS_PROVIDER_IDENTITY.id, OPERATION, cause.message, {
                cause,
                userMessage: cause.message,
                ...(cause.remediationAction === undefined
                    ? {}
                    : { remediationAction: cause.remediationAction }),
            });
        throw cause;
    }
    if (authority.inspection.processSample !== true)
        throw new AnalysisCapabilityUnavailableError(NATIVE_WINDOWS_PROVIDER_IDENTITY.id, OPERATION, "The loaded Windows native addon does not support read-only process sampling (processSample unavailable or older addon).", {
            userMessage: "Windows read-only process sampling is unavailable in the loaded Windows native controls.",
            remediationAction: "Install or build the matching current Windows x64 REA native controls with processSample support.",
        });
    if (authority.inspection.protocolStdin !== true)
        throw new AnalysisCapabilityUnavailableError(NATIVE_WINDOWS_PROVIDER_IDENTITY.id, OPERATION, "The loaded Windows native addon does not support protocolStdin required for stoppable process sampling.", {
            userMessage: "Windows read-only process sampling requires protocolStdin support in the bundled Windows native controls.",
            remediationAction: "Install or build the matching current Windows x64 REA native controls.",
        });
    return authority;
};
const launchOwnedWindowsProcessSampleWorker = (authority, environment) => {
    const workerEnvironment = { ...environment };
    delete workerEnvironment.NODE_OPTIONS;
    const child = new WindowsOwnedProcess(process.execPath, [WORKER_SCRIPT], undefined, workerEnvironment, false, { protocolStdin: true, authority });
    const stderrChunks = [];
    let stderrBytes = 0;
    let pending;
    let buffered = Buffer.alloc(0);
    let closedError;
    const failPending = (cause) => {
        closedError ??= cause;
        const active = pending;
        pending = undefined;
        active?.reject(cause);
    };
    child.stderr.on("data", (chunk) => {
        if (stderrBytes >= MAX_WORKER_STDERR_BYTES)
            return;
        const keep = chunk.subarray(0, MAX_WORKER_STDERR_BYTES - stderrBytes);
        stderrBytes += keep.length;
        stderrChunks.push(keep);
    });
    child.stdout.on("data", (chunk) => {
        if (closedError !== undefined)
            return;
        if (buffered.length + chunk.length > MAX_SINGLE_LINE_BYTES) {
            void child.cleanup();
            failPending(new WindowsProcessSampleWorkerError("Windows process sampling worker output exceeded the fixed 64 MiB output budget"));
            return;
        }
        buffered = Buffer.concat([buffered, chunk]);
        while (true) {
            const newlineIndex = buffered.indexOf(0x0a);
            if (newlineIndex === -1)
                break;
            const line = buffered.subarray(0, newlineIndex).toString("utf8").trim();
            buffered = buffered.subarray(newlineIndex + 1);
            if (line.length === 0)
                continue;
            if (pending === undefined) {
                void child.cleanup();
                failPending(new WindowsProcessSampleWorkerError("Windows process sampling worker emitted unsolicited output"));
                return;
            }
            const active = pending;
            pending = undefined;
            active.resolve(line);
        }
    });
    child.once("error", (cause) => {
        failPending(cause instanceof Error
            ? cause
            : new WindowsProcessSampleWorkerError(errorMessage(cause), { cause }));
    });
    child.once("close", (exitCode) => {
        const stderr = Buffer.concat(stderrChunks).toString("utf8").trim();
        failPending(new WindowsProcessSampleWorkerError(`Windows process sampling worker exited with code ${String(exitCode)}: ${stderr || "no stderr"}`));
    });
    if (child.stdin !== null) {
        child.stdin.on("error", (cause) => {
            void child.cleanup();
            failPending(cause instanceof Error
                ? cause
                : new WindowsProcessSampleWorkerError(errorMessage(cause), {
                    cause,
                }));
        });
    }
    const request = (payload) => {
        if (closedError !== undefined)
            return Promise.reject(closedError);
        if (child.stdin === null ||
            child.stdin.destroyed ||
            child.stdin.writableEnded) {
            void child.cleanup();
            return Promise.reject(new WindowsProcessSampleWorkerError("Windows process sampling worker stdin is unavailable"));
        }
        if (pending !== undefined)
            return Promise.reject(new WindowsProcessSampleWorkerError("Windows process sampling worker already has an in-flight probe"));
        const encoded = Buffer.from(`${JSON.stringify(payload)}\n`, "utf8");
        return new Promise((resolve, reject) => {
            pending = { resolve, reject };
            child.stdin?.write(encoded);
        });
    };
    return {
        resourceId: `windows-process-sample-worker:${String(child.pid)}`,
        request,
        cleanup: () => child.cleanup(),
    };
};
/**
 * Own one reusable Job-Object worker process per sampling call so rapid 50 ms
 * probes incur zero per-sample spawn overhead while cancellation terminates
 * even a stalled file read via TerminateJobObject.
 */
export const createWindowsProcessSampleRuntime = (environment = {}, getAuthority, launchWorker = launchOwnedWindowsProcessSampleWorker) => {
    const selectedEnvironment = snapshotEnvironment(environment, "win32");
    const operations = new ArtifactResourceScope();
    const ownedWorkers = new Set();
    let authority;
    let activeWorker;
    const pendingCleanups = new Map();
    const cleanupWorker = (worker) => {
        const inFlight = pendingCleanups.get(worker);
        if (inFlight !== undefined)
            return inFlight;
        if (activeWorker === worker)
            activeWorker = undefined;
        const promise = worker
            .cleanup()
            .then((cleaned) => {
            if (cleaned.cleaned) {
                ownedWorkers.delete(worker);
                return undefined;
            }
            return cleaned.reason;
        })
            .finally(() => {
            pendingCleanups.delete(worker);
        });
        pendingCleanups.set(worker, promise);
        return promise;
    };
    const cleanupLease = new AnalysisCleanupLease(async () => {
        const initialCleanups = new Map();
        for (const worker of [...ownedWorkers]) {
            initialCleanups.set(worker, cleanupWorker(worker));
        }
        await operations.close();
        const reasons = [];
        for (const [worker, promise] of initialCleanups) {
            const reason = await promise;
            if (reason !== undefined)
                reasons.push(`${worker.resourceId}: ${reason}`);
        }
        for (const worker of [...ownedWorkers]) {
            if (initialCleanups.has(worker))
                continue;
            const reason = await cleanupWorker(worker);
            if (reason !== undefined)
                reasons.push(`${worker.resourceId}: ${reason}`);
        }
        if (reasons.length > 0)
            throw new WindowsProcessSampleWorkerError(`Windows process sampling worker cleanup incomplete: ${reasons.join("; ")}`);
    });
    const probe = (request, signal) => operations.run(async () => {
        const isAborted = () => signal?.aborted === true;
        if (isAborted())
            throw new ExecFileOutputCancelledError(signal?.reason);
        authority ??= resolveAuthority(getAuthority);
        let worker = activeWorker;
        if (worker === undefined) {
            worker = launchWorker(authority, selectedEnvironment);
            ownedWorkers.add(worker);
            activeWorker = worker;
        }
        let abortCleanup;
        let resolveAbort;
        const aborted = new Promise((resolve) => {
            resolveAbort = resolve;
        });
        const onAbort = () => {
            abortCleanup ??= cleanupWorker(worker);
            resolveAbort?.();
        };
        const subscription = signal && addAbortListener(signal, onAbort);
        try {
            const replyPromise = worker.request({
                addonPath: PACKAGED_ADDON_PATH,
                request,
            });
            const raced = signal === undefined
                ? { kind: "completed", line: await replyPromise }
                : await Promise.race([
                    replyPromise.then((line) => ({
                        kind: "completed",
                        line,
                    })),
                    aborted.then(async () => {
                        const reason = await (abortCleanup ?? cleanupWorker(worker));
                        return { kind: "aborted", reason };
                    }),
                ]);
            if (raced.kind === "aborted") {
                void replyPromise.catch(() => undefined);
                throw new ExecFileOutputCancelledError(signal?.reason);
            }
            const parsed = safeParseJson(raced.line);
            if (!parsed.ok) {
                if (isAborted())
                    throw new ExecFileOutputCancelledError(signal?.reason);
                throw malformedInput("windows-process-sample-worker-output", `Windows process sampling worker returned invalid JSON: ${parsed.error}`, { cause: parsed.cause });
            }
            return parsed.value;
        }
        catch (cause) {
            await (abortCleanup ?? cleanupWorker(worker)).catch(() => undefined);
            if (isAborted() && !(cause instanceof ExecFileOutputCancelledError))
                throw new ExecFileOutputCancelledError(signal?.reason);
            if (cause instanceof Error)
                throw cause;
            throw new WindowsProcessSampleWorkerError(errorMessage(cause), {
                cause,
            });
        }
        finally {
            subscription?.[Symbol.dispose]();
        }
    });
    return {
        probe,
        cleanupLease,
        close: () => cleanupLease.release(),
        resources: () => [...ownedWorkers].map((worker) => worker.resourceId),
    };
};
/** Live cleanup error retaining uncleaned Windows process-sampling runtimes for retry. */
export class NativeWindowsCleanupError extends NativeRuntimeCleanupError {
    constructor(failures, operation, partialObservation) {
        super(NATIVE_WINDOWS_PROVIDER_IDENTITY.id, "Windows process sampling", failures, {
            operation,
            partialObservation,
            ...(partialObservation === undefined
                ? {}
                : { completedObservation: partialObservation }),
        });
    }
}
