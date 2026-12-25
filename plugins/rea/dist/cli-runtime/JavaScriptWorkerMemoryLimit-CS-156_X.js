import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { init_runtimeVersion, javaScriptRuntime } from "./cliOutput-BEhRRYpR.js";

// dist/process/JavaScriptWorkerMemoryLimit.js
var MIB, BUN_WORKER_RUNTIME_RESERVE_BYTES, javaScriptWorkerNeedsJobMemoryLimit, javaScriptWorkerMemoryLimitBytes;
function init_JavaScriptWorkerMemoryLimit() {
	return (init_JavaScriptWorkerMemoryLimit = __esmMin((() => {
		init_runtimeVersion();
		MIB = 1024 * 1024;
		BUN_WORKER_RUNTIME_RESERVE_BYTES = 512 * MIB;
		javaScriptWorkerNeedsJobMemoryLimit = (host = process) => host.platform === "win32" && javaScriptRuntime(host.versions).id === "bun";
		javaScriptWorkerMemoryLimitBytes = (heapBudgetMiB, host = process) => javaScriptWorkerNeedsJobMemoryLimit(host) ? heapBudgetMiB * MIB + BUN_WORKER_RUNTIME_RESERVE_BYTES : null;
	})))();
}

export { init_JavaScriptWorkerMemoryLimit, javaScriptWorkerMemoryLimitBytes, javaScriptWorkerNeedsJobMemoryLimit };