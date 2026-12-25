import { MAX_NODE_TIMER_DELAY_MS } from "../domain/analysisResourceLimits.js";
import { createRequire } from "node:module";
import { BrowserObservationError } from "../domain/browserObservationError.js";
import { browserDeadlineRetry, cdpCommandDeadlineRecovery, CDP_CLEANUP_GRACE_MS, CDP_DISCOVERY_RESPONSE_TIMEOUT_MS, DEFAULT_CDP_COMMAND_TIMEOUT_MS, selectedCdpCommandTimeoutMs, } from "../domain/browserDeadline.js";
const OPERATION = "capture_browser_scenario";
const pendingScenarioCommands = new WeakMap();
export const scenarioCommandTimeoutMs = (scenario) => selectedCdpCommandTimeoutMs(scenario.command_timeout_ms);
const playwrightTimedOut = (cause) => {
    if (!(cause instanceof Error) || cause.name !== "TimeoutError")
        return false;
    const { errors } = createRequire(import.meta.url)("playwright-core");
    return cause instanceof errors.TimeoutError;
};
const scenarioCommandDeadlineRecovery = (timeoutMs, phase, method) => {
    const userMessage = phase === "launch"
        ? `Browser launch and persistent-context startup exceeded its ${String(timeoutMs)} ms command_timeout_ms deadline (deadlineExpired). This is not the caller observation window, the ${String(CDP_DISCOVERY_RESPONSE_TIMEOUT_MS)} ms CDP discovery deadline, or the ${String(CDP_CLEANUP_GRACE_MS)} ms cleanup grace.`
        : cdpCommandDeadlineRecovery(timeoutMs, phase, method).userMessage;
    const increase = timeoutMs < MAX_NODE_TIMER_DELAY_MS
        ? `Set command_timeout_ms in the capture-browser-scenario JSON above ${String(timeoutMs)} (integer milliseconds from 1 to ${String(MAX_NODE_TIMER_DELAY_MS)}; omitted means ${String(DEFAULT_CDP_COMMAND_TIMEOUT_MS)}).`
        : `command_timeout_ms is already at the maximum ${String(MAX_NODE_TIMER_DELAY_MS)} ms; do not increase it further.`;
    return {
        userMessage,
        remediationAction: `${increase} ${browserDeadlineRetry} command_timeout_ms does not raise the fixed protocol, retained-event, or source byte budgets, the ${String(CDP_DISCOVERY_RESPONSE_TIMEOUT_MS)} ms CDP discovery response deadline, or the ${String(CDP_CLEANUP_GRACE_MS)} ms cleanup grace. Those have no runtime override.`,
    };
};
export const scenarioCommandPending = (cause) => cause instanceof BrowserObservationError
    ? pendingScenarioCommands.get(cause)
    : undefined;
export const settleScenarioCommand = async (cause) => {
    await scenarioCommandPending(cause)?.catch(() => undefined);
};
const releasableCommandResult = (value) => typeof value === "object" && value !== null;
export const releaseLateScenarioCommand = async (cause) => {
    const pending = scenarioCommandPending(cause);
    if (pending === undefined)
        return;
    let value;
    try {
        value = await pending;
    }
    catch {
        return;
    }
    if (!releasableCommandResult(value))
        return;
    if (typeof value.detach === "function") {
        await value.detach();
        return;
    }
    if (typeof value.close === "function")
        await value.close();
};
export const withScenarioCommandDeadline = async (work, timeoutMs, phase, method, launchExecutablePath, additionalDiagnostics = {}) => {
    const startedAt = performance.now();
    const elapsedMs = () => Math.max(0, Math.round(performance.now() - startedAt));
    let timedOutError;
    let operation;
    try {
        operation = work();
    }
    catch (cause) {
        operation = Promise.reject(cause);
    }
    let timer;
    let settled = false;
    const deadlineFailure = (cause) => {
        const deadline = scenarioCommandDeadlineRecovery(timeoutMs, phase, method);
        return new BrowserObservationError(OPERATION, "timeout", {
            detail: deadline.userMessage,
            remediationAction: deadline.remediationAction,
            cause,
            diagnostics: {
                ...additionalDiagnostics,
                phase,
                command_timeout_ms: timeoutMs,
                elapsed_ms: elapsedMs(),
                ...(launchExecutablePath === undefined
                    ? {}
                    : { executable_path: launchExecutablePath }),
                ...(method === undefined ? {} : { method }),
                ...(cause === undefined || phase !== "launch"
                    ? {}
                    : { producer_message: cause.message }),
            },
        });
    };
    try {
        return await new Promise((resolve, reject) => {
            const fail = (cause) => {
                if (settled)
                    return;
                settled = true;
                reject(cause);
            };
            timer = setTimeout(() => {
                const timeout = deadlineFailure();
                timedOutError = timeout;
                pendingScenarioCommands.set(timeout, operation);
                fail(timeout);
            }, timeoutMs);
            operation.then((value) => {
                if (settled) {
                    timedOutError?.retainDiagnostics({
                        operation_settled_elapsed_ms: elapsedMs(),
                        operation_settled: "resolved",
                    });
                    return;
                }
                settled = true;
                resolve(value);
            }, (cause) => {
                if (settled) {
                    timedOutError?.retainDiagnostics({
                        operation_settled_elapsed_ms: elapsedMs(),
                        operation_settled: "rejected",
                    });
                    return;
                }
                if (playwrightTimedOut(cause)) {
                    fail(deadlineFailure(cause));
                    return;
                }
                fail(cause);
            });
        });
    }
    finally {
        if (timer !== undefined)
            clearTimeout(timer);
    }
};
