import { retryNativeRuntimeCleanup, } from "./retryNativeRuntimeCleanup.js";
import { SerialTaskQueue } from "../kernel/SerialTaskQueue.js";
import { AnalysisError } from "../domain/analysisErrorBase.js";
import { analysisErrorWithCleanupDependencies } from "../domain/analysisErrorCleanup.js";
import { AnalysisCapabilityUnavailableError, cancelledBy, } from "../domain/analysisErrorCore.js";
import { ProviderAdapterError } from "../domain/providerAdapterError.js";
import { err, ok } from "../domain/result.js";
import { HOST_PLATFORM } from "../platform/HostPlatform.js";
import { createAnalysisExecution, } from "../ports/AnalysisProvider.js";
import { snapshotEnvironment } from "../process/snapshotEnvironment.js";
import { createWindowsProcessSampleRuntime, NativeWindowsCleanupError, } from "./NativeWindowsProcessSampleRuntime.js";
import { NATIVE_WINDOWS_PROVIDER_IDENTITY } from "./NativeWindowsProviderIdentity.js";
import { nativeWindowsCapabilities } from "./NativeWindowsProviderMetadata.js";
import { finalizeWindowsProcessSampling, sampleWindowsProcess, } from "./WindowsProcessSampling.js";
const IDENTITY = NATIVE_WINDOWS_PROVIDER_IDENTITY;
/** Windows-only read-only native process sampling provider. */
export class NativeWindowsProvider {
    platform;
    getWindowsAuthority;
    launchWorker;
    sampleProbe;
    #environment;
    #capabilities;
    constructor(environment = {}, platform = HOST_PLATFORM.platform, getWindowsAuthority, launchWorker, sampleProbe) {
        this.platform = platform;
        this.getWindowsAuthority = getWindowsAuthority;
        this.launchWorker = launchWorker;
        this.sampleProbe = sampleProbe;
        this.#environment = snapshotEnvironment(environment, platform);
        this.#capabilities = nativeWindowsCapabilities(platform);
    }
    identity() {
        return IDENTITY;
    }
    capabilities() {
        return this.#capabilities;
    }
    createClient(target) {
        return new NativeWindowsClient(target, this.#environment, this.platform, this.#capabilities, this.getWindowsAuthority, this.launchWorker, this.sampleProbe);
    }
}
class NativeWindowsClient {
    target;
    environment;
    platform;
    capabilities;
    getWindowsAuthority;
    launchWorker;
    sampleProbe;
    #pendingRuntimes = new Set();
    #operations = new SerialTaskQueue();
    #closed = false;
    constructor(target, environment, platform, capabilities, getWindowsAuthority, launchWorker, sampleProbe) {
        this.target = target;
        this.environment = environment;
        this.platform = platform;
        this.capabilities = capabilities;
        this.getWindowsAuthority = getWindowsAuthority;
        this.launchWorker = launchWorker;
        this.sampleProbe = sampleProbe;
    }
    execute(operation, parameters, options) {
        if (this.#closed)
            return Promise.resolve(err(new AnalysisCapabilityUnavailableError(IDENTITY.id, operation, "Native Windows provider client is closed")));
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
        if (operation !== "sample_windows_process")
            return Promise.resolve(err(new AnalysisCapabilityUnavailableError(IDENTITY.id, operation, `Operation ${operation} is not supported by ${IDENTITY.id}`)));
        if (this.platform !== "win32")
            return Promise.resolve(err(new AnalysisCapabilityUnavailableError(IDENTITY.id, operation, "Windows read-only process sampling requires Windows.")));
        return this.#operations.run(async () => {
            if (this.#closed)
                return err(new AnalysisCapabilityUnavailableError(IDENTITY.id, operation, "Native Windows provider client is closed"));
            const earlierCleanupFailures = await retryNativeRuntimeCleanup(this.#pendingRuntimes);
            if (earlierCleanupFailures.length > 0)
                return err(this.#cleanupFailure(earlierCleanupFailures, operation));
            const runtime = this.sampleProbe === undefined
                ? createWindowsProcessSampleRuntime(this.environment, this.getWindowsAuthority, this.launchWorker)
                : undefined;
            if (runtime !== undefined)
                this.#pendingRuntimes.add(runtime);
            let sampled;
            try {
                sampled = await sampleWindowsProcess(this.target, parameters, {
                    environment: this.environment,
                    platform: this.platform,
                    signal: options?.signal,
                    ...(runtime === undefined ? {} : { runtime }),
                    ...(this.sampleProbe === undefined
                        ? {}
                        : { probe: this.sampleProbe }),
                });
            }
            catch (cause) {
                sampled = err(cause instanceof AnalysisError
                    ? cause
                    : new ProviderAdapterError(IDENTITY.id, operation, { cause }));
            }
            if (runtime !== undefined) {
                try {
                    await runtime.close();
                    this.#pendingRuntimes.delete(runtime);
                }
                catch (cause) {
                    sampled = finalizeWindowsProcessSampling(sampled, options?.signal);
                    const cleanup = this.#cleanupFailure([{ runtime, cause }], operation, sampled.ok ? sampled.value : undefined);
                    return err(sampled.ok
                        ? cleanup
                        : analysisErrorWithCleanupDependencies(sampled.error, cleanup, operation));
                }
            }
            sampled = finalizeWindowsProcessSampling(sampled, options?.signal);
            return sampled.ok
                ? ok(createAnalysisExecution(sampled.value, IDENTITY, {
                    limitations: sampled.value.limitations,
                }))
                : sampled;
        });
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
    #cleanupFailure(failures, operation, partialObservation) {
        return new NativeWindowsCleanupError(failures, operation, partialObservation);
    }
}
