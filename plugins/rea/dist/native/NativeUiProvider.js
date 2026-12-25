import { retryNativeRuntimeCleanup, } from "./retryNativeRuntimeCleanup.js";
import { SerialTaskQueue } from "../kernel/SerialTaskQueue.js";
import { HOST_PLATFORM } from "../platform/HostPlatform.js";
import { snapshotEnvironment } from "../process/snapshotEnvironment.js";
import { AnalysisError } from "../domain/analysisErrorBase.js";
import { AnalysisCapabilityUnavailableError, AnalysisInputError, cancelledBy, } from "../domain/analysisErrorCore.js";
import { analysisErrorWithCleanupDependencies } from "../domain/analysisErrorCleanup.js";
import { ProviderAdapterError } from "../domain/providerAdapterError.js";
import { err, ok } from "../domain/result.js";
import { DEFAULT_NATIVE_UI_DEADLINE_MS, readNativeDeadline, } from "../domain/native/nativeDeadlines.js";
import { MAX_NODE_TIMER_DELAY_MS } from "../domain/analysisResourceLimits.js";
import { createAnalysisExecution, } from "../ports/AnalysisProvider.js";
import { createNativeUiHelperRuntime, } from "./NativeUiHelperRuntime.js";
import { createWindowsNativeUiHelperRuntime, } from "./NativeWindowsUiHelperRuntime.js";
import { NativeUiCleanupError } from "./NativeUiCleanupError.js";
import { NativeUiInterruptionControl } from "./NativeUiInterruptionControl.js";
import { finishNativeUiObservation, observeNativeUi, } from "./NativeUiObservation.js";
import { NATIVE_UI_PROVIDER_IDENTITY } from "./NativeUiProviderIdentity.js";
import { nativeUiCapabilities } from "./NativeUiProviderMetadata.js";
const IDENTITY = NATIVE_UI_PROVIDER_IDENTITY;
/** Cross-platform provider owning native desktop window observation and UI scenarios. */
export class NativeUiProvider {
    platform;
    getWindowsAuthority;
    launchWindowsWorker;
    #environment;
    #capabilities;
    constructor(environment = {}, platform = HOST_PLATFORM.platform, getWindowsAuthority, launchWindowsWorker) {
        this.platform = platform;
        this.getWindowsAuthority = getWindowsAuthority;
        this.launchWindowsWorker = launchWindowsWorker;
        this.#environment = snapshotEnvironment(environment, platform);
        this.#capabilities = nativeUiCapabilities(platform);
    }
    identity() {
        return IDENTITY;
    }
    capabilities() {
        return this.#capabilities;
    }
    createClient(target) {
        return new NativeUiClient(target, this.#environment, this.platform, this.#capabilities, this.getWindowsAuthority, this.launchWindowsWorker);
    }
}
class NativeUiClient {
    target;
    environment;
    platform;
    capabilities;
    getWindowsAuthority;
    launchWindowsWorker;
    #pendingRuntimes = new Set();
    #operations = new SerialTaskQueue();
    #closed = false;
    constructor(target, environment, platform, capabilities, getWindowsAuthority, launchWindowsWorker) {
        this.target = target;
        this.environment = environment;
        this.platform = platform;
        this.capabilities = capabilities;
        this.getWindowsAuthority = getWindowsAuthority;
        this.launchWindowsWorker = launchWindowsWorker;
    }
    execute(operation, parameters, options) {
        if (this.#closed)
            return Promise.resolve(err(new AnalysisCapabilityUnavailableError(IDENTITY.id, operation, "Native UI provider client is closed")));
        if (options?.signal?.aborted === true)
            return Promise.resolve(err(cancelledBy(operation, options.signal)));
        if (operation === "health") {
            return Promise.resolve(ok(createAnalysisExecution({
                status: this.capabilities.some(({ available }) => available)
                    ? "ready"
                    : "unavailable",
                platform: this.platform,
                operations: this.capabilities.map(({ operation: name }) => name),
            }, IDENTITY)));
        }
        if (operation !== "observe_native_ui" &&
            operation !== "capture_native_ui_scenario")
            return Promise.resolve(err(new AnalysisCapabilityUnavailableError(IDENTITY.id, operation, `Operation ${operation} is not supported by ${IDENTITY.id}`)));
        if (this.platform !== "darwin" && this.platform !== "win32")
            return Promise.resolve(err(new AnalysisCapabilityUnavailableError(IDENTITY.id, operation, "Native UI observation requires macOS or Windows.")));
        return this.#observe(operation, parameters, options?.signal);
    }
    close() {
        return this.#operations.run(async () => {
            const failures = await retryNativeRuntimeCleanup(this.#pendingRuntimes);
            if (failures.length > 0)
                return err(this.#cleanupFailure(failures, "close_binary"));
            this.#closed = true;
            return ok(null);
        });
    }
    #observe(operation, parameters, signal) {
        return this.#operations.run(async () => {
            if (this.#closed)
                return err(new AnalysisCapabilityUnavailableError(IDENTITY.id, operation, "Native UI provider client is closed"));
            const earlierCleanupFailures = await retryNativeRuntimeCleanup(this.#pendingRuntimes);
            if (earlierCleanupFailures.length > 0)
                return err(this.#cleanupFailure(earlierCleanupFailures, operation));
            const deadline = readNativeDeadline(parameters.native_ui_deadline_ms, DEFAULT_NATIVE_UI_DEADLINE_MS);
            if (!deadline.ok)
                return err(new AnalysisInputError(operation, { userMessage: deadline.message }, [
                    {
                        path: ["native_ui_deadline_ms"],
                        reason: deadline.reason,
                        message: deadline.message,
                        minimum: 1,
                        maximum: MAX_NODE_TIMER_DELAY_MS,
                    },
                ]));
            const runtime = this.platform === "win32"
                ? createWindowsNativeUiHelperRuntime(operation, this.environment, deadline.timeoutMs, this.getWindowsAuthority, this.launchWindowsWorker)
                : createNativeUiHelperRuntime(this.environment, deadline.timeoutMs);
            const interruption = new NativeUiInterruptionControl(signal, runtime.signal, deadline.timeoutMs);
            try {
                this.#pendingRuntimes.add(runtime);
                let result;
                try {
                    result = await observeNativeUi(this.target, operation, parameters, {
                        environment: this.environment,
                        platform: this.platform,
                        runtime,
                        interruption,
                    });
                }
                catch (cause) {
                    result = err(cause instanceof AnalysisError
                        ? cause
                        : new ProviderAdapterError(IDENTITY.id, operation, { cause }));
                }
                try {
                    await runtime.close();
                    this.#pendingRuntimes.delete(runtime);
                }
                catch (cause) {
                    result = finishNativeUiObservation(result, operation, interruption);
                    const cleanup = this.#cleanupFailure([{ runtime, cause }], operation, result.ok ? result.value : undefined);
                    return err(result.ok
                        ? cleanup
                        : analysisErrorWithCleanupDependencies(result.error, cleanup, operation));
                }
                result = finishNativeUiObservation(result, operation, interruption);
                return result.ok
                    ? ok(createAnalysisExecution(result.value, IDENTITY, {
                        limitations: result.value.limitations,
                    }))
                    : result;
            }
            finally {
                interruption.dispose();
            }
        });
    }
    #cleanupFailure(failures, operation, partialObservation) {
        return new NativeUiCleanupError(failures, operation, partialObservation);
    }
}
