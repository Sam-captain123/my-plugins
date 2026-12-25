import { fileURLToPath } from "node:url";
import { AnalysisCapabilityUnavailableError } from "../domain/analysisErrorCore.js";
import { MAX_NODE_TIMER_DELAY_MS } from "../domain/analysisResourceLimits.js";
import { Deadline } from "../domain/deadline.js";
import { DEFAULT_NATIVE_UI_DEADLINE_MS } from "../domain/native/nativeDeadlines.js";
import { malformedInput } from "../domain/parseFailure.js";
import { safeParseJson } from "../domain/safeJson.js";
import { errorMessage } from "../kernel/errorMessage.js";
import { ExecFileOutputCancelledError } from "../process/ExecFileOutput.js";
import { snapshotEnvironment } from "../process/snapshotEnvironment.js";
import { AnalysisCleanupLease, ArtifactResourceScope, } from "../resources/index.js";
import { requireWindowsNativeAuthority, WindowsNativeAuthorityUnavailableError, } from "../windows/WindowsNativeLoader.js";
import { WindowsOwnedProcess, } from "../windows/WindowsOwnedProcess.js";
import { NATIVE_UI_HELPER_MAX_BUFFER } from "./NativeUiOutputBudget.js";
import { NATIVE_UI_PROVIDER_IDENTITY } from "./NativeUiProviderIdentity.js";
const MAX_WORKER_STDERR_BYTES = 64 * 1024;
const WORKER_SCRIPT = fileURLToPath(new URL("../../scripts/windows-native-ui-worker.mjs", import.meta.url));
const PACKAGED_ADDON_PATH = fileURLToPath(new URL("../../native/windows/build/rea-windows-x64.node", import.meta.url));
class WindowsNativeUiWorkerError extends Error {
    constructor(message, options) {
        super(message, options);
        this.name = "WindowsNativeUiWorkerError";
    }
}
const resolveAuthority = (operation, provider) => {
    let authority;
    try {
        authority = (provider ?? requireWindowsNativeAuthority)();
    }
    catch (cause) {
        if (cause instanceof WindowsNativeAuthorityUnavailableError)
            throw new AnalysisCapabilityUnavailableError(NATIVE_UI_PROVIDER_IDENTITY.id, operation, cause.message, {
                cause,
                userMessage: cause.message,
                ...(cause.remediationAction === undefined
                    ? {}
                    : { remediationAction: cause.remediationAction }),
            });
        throw cause;
    }
    if (authority.inspection.nativeUi !== true)
        throw new AnalysisCapabilityUnavailableError(NATIVE_UI_PROVIDER_IDENTITY.id, operation, "The loaded Windows native addon does not support native UI observation (UI Automation / WIC unavailable or older addon).", {
            userMessage: "Windows native UI observation is unavailable in the loaded Windows native controls.",
            remediationAction: "Install or build the matching Windows x64 REA native controls with nativeUi support on a host where UI Automation and WIC are available.",
        });
    if (authority.inspection.protocolStdin !== true)
        throw new AnalysisCapabilityUnavailableError(NATIVE_UI_PROVIDER_IDENTITY.id, operation, "The loaded Windows native addon does not support protocolStdin required for isolated UI worker execution.", {
            userMessage: "Windows native UI observation requires protocolStdin support in the bundled Windows native controls.",
            remediationAction: "Install or build the matching current Windows x64 REA native controls.",
        });
    return authority;
};
const launchOwnedWindowsUiWorker = (payload, authority, environment) => {
    const workerEnvironment = { ...environment };
    delete workerEnvironment.NODE_OPTIONS;
    // Worker retained state is bounded by caller-controlled max_nodes,
    // native_ui_deadline_ms, and the documented fixed 64 MiB output budget
    // (matching macOS NativeUiHelperRuntime) with no hidden unconfigurable heap cap.
    const child = new WindowsOwnedProcess(process.execPath, [WORKER_SCRIPT], undefined, workerEnvironment, false, { protocolStdin: true, authority });
    const stdoutChunks = [];
    const stderrChunks = [];
    let stdoutBytes = 0;
    let stderrBytes = 0;
    let outputOverflow = false;
    const result = new Promise((resolve, reject) => {
        let settled = false;
        const settleReject = (cause) => {
            if (settled)
                return;
            settled = true;
            reject(cause);
        };
        const settleResolve = (value) => {
            if (settled)
                return;
            settled = true;
            resolve(value);
        };
        child.stdout.on("data", (chunk) => {
            if (outputOverflow)
                return;
            stdoutBytes += chunk.length;
            if (stdoutBytes > NATIVE_UI_HELPER_MAX_BUFFER) {
                outputOverflow = true;
                void child.cleanup();
                return;
            }
            stdoutChunks.push(chunk);
        });
        child.stderr.on("data", (chunk) => {
            if (stderrBytes >= MAX_WORKER_STDERR_BYTES)
                return;
            const keep = chunk.subarray(0, MAX_WORKER_STDERR_BYTES - stderrBytes);
            stderrBytes += keep.length;
            stderrChunks.push(keep);
        });
        child.once("error", (cause) => settleReject(cause));
        child.once("close", (exitCode) => {
            if (outputOverflow) {
                settleResolve({
                    stdout: JSON.stringify({
                        ok: false,
                        code: "output-budget-exceeded",
                        message: "Windows native UI worker output exceeded the fixed 64 MiB output budget",
                    }),
                    stderr: Buffer.concat(stderrChunks).toString("utf8"),
                    exitCode: 0,
                });
                return;
            }
            settleResolve({
                stdout: Buffer.concat(stdoutChunks).toString("utf8"),
                stderr: Buffer.concat(stderrChunks).toString("utf8"),
                exitCode,
            });
        });
        if (child.stdin === null) {
            void child.cleanup();
            settleReject(new WindowsNativeUiWorkerError("Windows native UI worker did not open protocol stdin"));
            return;
        }
        child.stdin.on("error", (cause) => {
            void child.cleanup();
            settleReject(cause);
        });
        const encoded = Buffer.from(JSON.stringify(payload), "utf8");
        child.stdin.end(encoded);
    });
    return {
        resourceId: `windows-native-ui-worker:${String(child.pid)}`,
        result,
        cleanup: () => child.cleanup(),
    };
};
/**
 * Execute each Windows native UI capture inside a Job-Object-owned worker
 * process so hung PrintWindow or UI Automation calls can be terminated cleanly
 * on cancellation or deadline expiry without abandoning host resources.
 */
export const createWindowsNativeUiHelperRuntime = (operation, environment = {}, deadlineMs = DEFAULT_NATIVE_UI_DEADLINE_MS, getAuthority, launchWorker = launchOwnedWindowsUiWorker) => {
    const selectedEnvironment = snapshotEnvironment(environment, "win32");
    const deadline = Deadline.after(deadlineMs);
    const deadlineSignal = AbortSignal.timeout(deadlineMs);
    const operations = new ArtifactResourceScope();
    const ownedWorkers = new Set();
    let authority;
    const cleanupWorker = async (worker) => {
        const cleaned = await worker.cleanup();
        if (cleaned.cleaned) {
            ownedWorkers.delete(worker);
            return undefined;
        }
        return cleaned.reason;
    };
    const cleanupLease = new AnalysisCleanupLease(async () => {
        for (const worker of ownedWorkers)
            void worker.cleanup();
        await operations.close();
        const reasons = [];
        for (const worker of [...ownedWorkers]) {
            const reason = await cleanupWorker(worker);
            if (reason !== undefined)
                reasons.push(`${worker.resourceId}: ${reason}`);
        }
        if (reasons.length > 0)
            throw new WindowsNativeUiWorkerError(`Windows native UI worker cleanup incomplete: ${reasons.join("; ")}`);
    });
    const invoke = (parameters, callerSignal) => operations.run(async () => {
        const signal = callerSignal === undefined
            ? deadlineSignal
            : AbortSignal.any([callerSignal, deadlineSignal]);
        if (signal.aborted)
            throw new ExecFileOutputCancelledError(signal.reason);
        authority ??= resolveAuthority(operation, getAuthority);
        const remainingMs = Math.max(1, Math.min(MAX_NODE_TIMER_DELAY_MS, deadline.remainingMs()));
        const worker = launchWorker({
            addonPath: PACKAGED_ADDON_PATH,
            request: { ...parameters, timeout_ms: remainingMs },
        }, authority, selectedEnvironment);
        ownedWorkers.add(worker);
        let abortCleanup;
        let resolveAbort;
        const aborted = new Promise((resolve) => {
            resolveAbort = resolve;
        });
        const onAbort = () => {
            abortCleanup ??= cleanupWorker(worker);
            resolveAbort?.();
        };
        signal.addEventListener("abort", onAbort, { once: true });
        try {
            const raced = await Promise.race([
                worker.result.then((outcome) => ({
                    kind: "completed",
                    outcome,
                })),
                aborted.then(async () => {
                    const reason = await (abortCleanup ?? cleanupWorker(worker));
                    return { kind: "aborted", reason };
                }),
            ]);
            if (raced.kind === "aborted") {
                void worker.result.catch(() => undefined);
                if (raced.reason !== undefined)
                    throw new WindowsNativeUiWorkerError(`Windows native UI worker cleanup incomplete: ${raced.reason}`);
                throw new ExecFileOutputCancelledError(signal.reason);
            }
            const outcome = raced.outcome;
            const cleanupReason = await (abortCleanup ?? cleanupWorker(worker));
            if (cleanupReason !== undefined)
                throw new WindowsNativeUiWorkerError(`Windows native UI worker cleanup incomplete: ${cleanupReason}`);
            if (outcome.exitCode !== 0) {
                if (signal.aborted)
                    throw new ExecFileOutputCancelledError(signal.reason);
                throw new WindowsNativeUiWorkerError(`Windows native UI worker exited with code ${String(outcome.exitCode)}: ${outcome.stderr.trim() || "no stderr"}`);
            }
            const parsed = safeParseJson(outcome.stdout);
            if (!parsed.ok) {
                if (signal.aborted)
                    throw new ExecFileOutputCancelledError(signal.reason);
                throw malformedInput("native-ui-helper-output", `Windows native UI worker returned invalid JSON: ${parsed.error}`, { cause: parsed.cause });
            }
            // Return completed JSON even if signal aborted at the completion edge
            // so finishNativeUiObservation can retain the completed observation.
            return parsed.value;
        }
        catch (cause) {
            await (abortCleanup ?? cleanupWorker(worker)).catch(() => undefined);
            if (signal.aborted && !(cause instanceof ExecFileOutputCancelledError))
                throw new ExecFileOutputCancelledError(signal.reason);
            if (cause instanceof Error)
                throw cause;
            throw new WindowsNativeUiWorkerError(errorMessage(cause), { cause });
        }
        finally {
            signal.removeEventListener("abort", onAbort);
        }
    });
    return {
        invoke,
        cleanupLease,
        signal: deadlineSignal,
        deadlineMs,
        close: () => cleanupLease.release(),
        resources: () => [...ownedWorkers].map((worker) => worker.resourceId),
    };
};
