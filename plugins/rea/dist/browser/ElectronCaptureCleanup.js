import { HOST_PLATFORM } from "../platform/HostPlatform.js";
import { AnalysisCleanupLease, AnalysisCleanupLeaseGroup, ArtifactReaderFailure, } from "../resources/index.js";
import { observeOwnedProcessLineage } from "../process/ProcessOwnershipObservation.js";
import { runWithExecutionLimits } from "./PlaywrightElectronExecution.js";
import { cleanupElectronProcesses, systemElectronCleanupHost, } from "./ElectronProcessCleanup.js";
export class ElectronCaptureCleanup {
    platform;
    #transport;
    #processes;
    #ownership;
    #closeOperation;
    #lineage;
    #processResult;
    constructor(application, ownership, lineage, platform = HOST_PLATFORM.platform) {
        this.platform = platform;
        this.#ownership = ownership;
        this.#lineage = lineage;
        this.#transport = new AnalysisCleanupLease(async () => {
            if (this.#closeOperation === undefined) {
                const closing = Promise.resolve().then(() => application.close());
                this.#closeOperation = closing;
                void closing.catch(() => {
                    if (this.#closeOperation === closing)
                        this.#closeOperation = undefined;
                });
            }
            await runWithExecutionLimits(this.#closeOperation, undefined, performance.now() + 5_000);
        }, ["browser_transport"]);
        const resources = this.#ownership === undefined
            ? ["owned_process_group"]
            : [
                "owned_process_group",
                `run:${this.#ownership.runId}`,
                `process-group:${String(this.#ownership.processGroupId)}`,
            ];
        this.#processes = new AnalysisCleanupLease(async () => {
            const cleanup = this.#ownership === undefined
                ? {
                    cleaned: false,
                    reason: "owned Electron process identity was unavailable",
                }
                : await this.#cleanupProcesses(this.#ownership);
            this.#processResult = cleanup;
            if (!cleanup.cleaned)
                throw new ArtifactReaderFailure("unavailable", cleanup.reason, {
                    cleanup: { reason: cleanup.reason, resources },
                });
        }, resources);
    }
    get processResult() {
        return this.#processResult;
    }
    get pendingResources() {
        return this.#pending.flatMap((lease) => lease.cleanupResources ?? []);
    }
    get #pending() {
        return [this.#transport, this.#processes].filter((lease) => !lease.released);
    }
    async release(scope) {
        const transport = await scope.release({
            kind: "lease",
            resource: "browser_transport",
            lease: this.#transport,
        });
        const processes = await scope.release({
            kind: "lease",
            resource: "owned_process_group",
            lease: this.#processes,
        });
        return { transport, processes };
    }
    bind(error) {
        new AnalysisCleanupLeaseGroup(error, this.#pending);
    }
    async #cleanupProcesses(ownership) {
        const current = await observeOwnedProcessLineage(ownership);
        if (current.status === "verified")
            this.#lineage = current;
        return cleanupElectronProcesses(ownership, this.platform === "win32" ? current : (this.#lineage ?? current), systemElectronCleanupHost(this.platform));
    }
}
