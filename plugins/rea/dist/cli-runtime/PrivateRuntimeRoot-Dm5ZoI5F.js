import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { mkdtemp, realpath, rm, stat } from "node:fs/promises";
import { HOST_PLATFORM, init_HostPlatform } from "./cliOutput-BEhRRYpR.js";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { PrivateRuntimeRootUnavailableError, WindowsPrivateRuntime, init_WindowsAuthority, init_WindowsPrivateRuntime, init_privateRuntimeRootUnavailableError, windowsNativeCapabilities } from "./WindowsAuthority-Dk1BXXSs.js";

// dist/process/PrivateRuntimeRoot.js
var privateRuntimeRootCapability, PrivateRuntimeRoot;
function init_PrivateRuntimeRoot() {
	return (init_PrivateRuntimeRoot = __esmMin((() => {
		init_HostPlatform();
		init_WindowsPrivateRuntime();
		init_privateRuntimeRootUnavailableError();
		init_WindowsAuthority();
		privateRuntimeRootCapability = (platform) => platform === "win32" ? windowsNativeCapabilities(platform).private_runtime_dacl : {
			available: true,
			reason: null,
			proof: "posix-mkdtemp-owner-only"
		};
		PrivateRuntimeRoot = class PrivateRuntimeRoot {
			path;
			windowsRuntime;
			#closePromise;
			constructor(path, windowsRuntime) {
				this.path = path;
				this.windowsRuntime = windowsRuntime;
			}
			/** Allocate a new private runtime root without performing protocol work. */
			static async create(options = {}) {
				const platform = options.platform ?? HOST_PLATFORM.platform;
				const capability = privateRuntimeRootCapability(platform);
				if (!capability.available) throw new PrivateRuntimeRootUnavailableError(capability.reason, { retryable: capability.retryable === true });
				if (platform === "win32") {
					const runtime = WindowsPrivateRuntime.create(options.parent ?? tmpdir(), options.prefix ?? "rea-provider-");
					return new PrivateRuntimeRoot(runtime.observation.path, runtime);
				}
				const selectedParent = options.parent ?? tmpdir();
				await stat(selectedParent === "" ? selectedParent : `${selectedParent}/.`);
				const parent = await realpath(selectedParent);
				const path = await mkdtemp(join(parent, options.prefix ?? "rea-provider-"));
				return new PrivateRuntimeRoot(path);
			}
			/**
			* Remove the runtime root; concurrent callers share one attempt. A failed
			* attempt is not cached, so a later close retries the removal.
			*/
			close() {
				this.#closePromise ??= (this.windowsRuntime === undefined ? rm(this.path, {
					recursive: true,
					force: true
				}) : Promise.resolve().then(() => this.windowsRuntime?.close())).catch((cause) => {
					this.#closePromise = undefined;
					throw cause;
				});
				return this.#closePromise;
			}
		};
	})))();
}

export { PrivateRuntimeRoot, init_PrivateRuntimeRoot, privateRuntimeRootCapability };