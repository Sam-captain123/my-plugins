import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { errorMessage, init_errorMessage } from "./cliOutput-BEhRRYpR.js";
import { AnalysisCleanupLease, ArtifactReaderFailure, init_AnalysisCleanupLease, init_ArtifactReader, init_resources } from "./resources-CK9M-Lve.js";
import { RuntimeControlUnavailableError, init_WindowsNativeLoader, init_runtimeControlUnavailableError, requireWindowsNativeAuthority, systemWindowsNativeAuthority, windowsFileIdentitySchema, windowsHandleSchema, windowsNativeFailureRemediation } from "./WindowsNativeLoader-CycqjUDZ.js";
import { RetryableClose, init_RetryableClose } from "./RetryableClose-3p7-ikbE.js";
import { win32 } from "node:path";
import { z } from "zod";
import { setTimeout } from "node:timers/promises";
import { addAbortListener } from "node:events";

// dist/domain/privateRuntimeRootUnavailableError.js
var PrivateRuntimeRootUnavailableError;
function init_privateRuntimeRootUnavailableError() {
	return (init_privateRuntimeRootUnavailableError = __esmMin((() => {
		init_runtimeControlUnavailableError();
		PrivateRuntimeRootUnavailableError = class extends RuntimeControlUnavailableError {
			code = "private-runtime-root-authority-unavailable";
			constructor(message, options) {
				super(message, options);
				this.name = "PrivateRuntimeRootUnavailableError";
			}
		};
	})))();
}

// dist/windows/WindowsPrivateRuntime.js
var runtimeSchema, snapshotSchema, fileSchema, runtimes, transientRuntimeAdmissionSchema, transientRuntimeCleanupSchema, snapshotCancellationSchema, WindowsSnapshotCancelledError, WindowsRuntimeWriteTransientUnavailableError, windowsRuntimeWriteTransientFailure, RUNTIME_CLEANUP_ATTEMPTS, RUNTIME_CLEANUP_RETRY_DELAY_MS, WindowsPrivateRuntime, windowsRuntimeIdentityKey, windowsPrivateRuntime, readWindowsPrivateRuntimeFile;
function init_WindowsPrivateRuntime() {
	return (init_WindowsPrivateRuntime = __esmMin((() => {
		init_resources();
		init_privateRuntimeRootUnavailableError();
		init_runtimeControlUnavailableError();
		init_WindowsNativeLoader();
		init_errorMessage();
		init_RetryableClose();
		runtimeSchema = windowsFileIdentitySchema.extend({
			path: z.string(),
			handle: windowsHandleSchema,
			privateDacl: z.literal(true)
		});
		snapshotSchema = z.strictObject({
			sha256: z.string().regex(/^[a-f0-9]{64}$/u),
			source: windowsFileIdentitySchema,
			snapshot: windowsFileIdentitySchema
		});
		fileSchema = windowsFileIdentitySchema.extend({ handle: windowsHandleSchema });
		runtimes = new Map();
		transientRuntimeAdmissionSchema = z.object({
			code: z.literal("ERR_REA_WINDOWS_NATIVE"),
			win32Code: z.union([z.literal(32), z.literal(33)]),
			runtimeAllocation: z.literal("not-started")
		});
		transientRuntimeCleanupSchema = z.object({
			code: z.literal("ERR_REA_WINDOWS_NATIVE"),
			win32Code: z.union([z.literal(32), z.literal(33)])
		});
		snapshotCancellationSchema = z.object({
			code: z.literal("ERR_REA_WINDOWS_NATIVE"),
			win32Code: z.literal(995)
		});
		WindowsSnapshotCancelledError = class extends Error {
			reason;
			constructor(reason, cause) {
				super("Windows snapshot cancelled", { cause });
				this.reason = reason;
				this.name = "WindowsSnapshotCancelledError";
			}
		};
		WindowsRuntimeWriteTransientUnavailableError = class extends RuntimeControlUnavailableError {
			code = "windows-native-control-unavailable";
			control = "runtime-write-transient";
			constructor() {
				super("The Windows native artifact does not support transient private-runtime writes required by this source checkout.", { remediationAction: "Matching package version alone is insufficient for a source checkout. Build the Windows native artifact from this exact source checkout using native/windows/README.md, or use the matching published release's source and artifact together. Repeating this request with the unchanged artifact will not succeed." });
				this.name = "WindowsRuntimeWriteTransientUnavailableError";
			}
		};
		windowsRuntimeWriteTransientFailure = (authority) => authority.inspection.runtimeWriteTransient === true ? undefined : new WindowsRuntimeWriteTransientUnavailableError();
		RUNTIME_CLEANUP_ATTEMPTS = 10;
		RUNTIME_CLEANUP_RETRY_DELAY_MS = 100;
		WindowsPrivateRuntime = class WindowsPrivateRuntime {
			observation;
			authority;
			#pending;
			#closed = false;
			#closing = false;
			#closeAttempt = new RetryableClose();
			#unreleasedFiles = [];
			constructor(observation, authority) {
				this.observation = observation;
				this.authority = authority;
			}
			/** Create a new directory with its private DACL installed at creation. */
			static create(parent, prefix) {
				const authority = requireWindowsNativeAuthority();
				let observed;
				try {
					observed = authority.call("runtime_create", [parent, prefix]);
				} catch (cause) {
					if (cause instanceof Error && transientRuntimeAdmissionSchema.safeParse(cause).success) throw new PrivateRuntimeRootUnavailableError(cause.message, {
						cause,
						retryable: true
					});
					throw cause;
				}
				const observation = runtimeSchema.parse(observed);
				const runtime = new WindowsPrivateRuntime(observation, authority);
				runtimes.set(windowsRuntimeIdentityKey(observation), runtime);
				return runtime;
			}
			/** Open a private child directory through retained, verified parent handles. */
			mkdir(relativePath) {
				this.#assertOpen();
				this.authority.call("runtime_mkdir", [this.observation.handle, relativePath]);
			}
			/** Write a new private file once and retain its immutable handle. */
			writeFile(relativePath, content) {
				this.#assertOpen();
				this.authority.call("runtime_write", [
					this.observation.handle,
					relativePath,
					Buffer.from(content)
				]);
			}
			/**
			* Write a new private file once, flush, and close the writer without retaining
			* it in `immutableFiles`. Use for staged job inputs that a child must read and
			* the parent must later `rm` while the runtime lease stays open.
			*/
			writeTransientFile(relativePath, content) {
				this.#assertOpen();
				const failure = windowsRuntimeWriteTransientFailure(this.authority);
				if (failure !== undefined) throw failure;
				this.authority.call("runtime_write_transient", [
					this.observation.handle,
					relativePath,
					Buffer.from(content)
				]);
			}
			/** Copy admitted source bytes and digest the bytes actually written. */
			async snapshot(sourcePath, relativePath, signal) {
				this.#assertOpen();
				const pending = Promise.resolve(this.authority.call("runtime_snapshot", [
					this.observation.handle,
					sourcePath,
					relativePath
				]));
				this.#pending = pending;
				const cancel = () => {
					this.authority.call("runtime_snapshot_cancel", [this.observation.handle]);
				};
				let subscription;
				if (signal?.aborted === true) cancel();
				else if (signal !== undefined) subscription = addAbortListener(signal, cancel);
				try {
					return snapshotSchema.parse(await pending);
				} catch (cause) {
					if (signal?.aborted === true && snapshotCancellationSchema.safeParse(cause).success) throw new WindowsSnapshotCancelledError(signal.reason, cause);
					throw cause;
				} finally {
					subscription?.[Symbol.dispose]();
					if (this.#pending === pending) this.#pending = undefined;
				}
			}
			/** Read a private endpoint from an opened file, without re-opening its path. */
			readFile(relativePath, maximumBytes) {
				this.#assertOpen();
				const file = fileSchema.parse(this.authority.call("runtime_open", [this.observation.handle, relativePath]));
				let text;
				let primary;
				let closeFailure;
				try {
					if (file.size > maximumBytes) throw new ArtifactReaderFailure("limit", `Private runtime file exceeds its ${String(maximumBytes)}-byte bound`);
					const chunks = [];
					for (let offset = 0; offset < file.size;) {
						const value = z.instanceof(Buffer).parse(this.authority.call("read", [
							file.handle,
							offset,
							Math.min(65536, file.size - offset)
						]));
						if (value.length === 0) throw new Error("Private runtime file ended before its observed size");
						offset += value.length;
						chunks.push(value);
					}
					text = Buffer.concat(chunks).toString("utf8");
				} catch (cause) {
					primary = { cause };
				} finally {
					try {
						this.authority.call("close", [file.handle]);
					} catch (cause) {
						const lease = new AnalysisCleanupLease(async () => {
							this.authority.call("close", [file.handle]);
						}, [file.requestedPath]);
						this.#unreleasedFiles.push(lease);
						closeFailure = {
							cause,
							lease
						};
					}
				}
				if (closeFailure !== undefined) throw ArtifactReaderFailure.withCleanup(primary === undefined ? closeFailure.cause : primary.cause, {
					reason: errorMessage(closeFailure.cause),
					resources: [file.requestedPath]
				}, undefined, [closeFailure.lease]);
				if (primary !== undefined) throw primary.cause;
				if (text === undefined) throw new Error("Private runtime read completed without text");
				return text;
			}
			/** Remove owned objects by handle, unlinking reparse entries without traversal. */
			close() {
				this.#closing = true;
				return this.#closeAttempt.run(() => this.#remove());
			}
			#assertOpen() {
				if (this.#closing) throw new Error("Windows private runtime cleanup is in progress or complete");
			}
			async #remove() {
				if (this.#closed) return;
				if (this.#pending !== undefined) this.authority.call("runtime_snapshot_cancel", [this.observation.handle]);
				await this.#pending?.catch(() => undefined);
				await this.#closeRuntime();
				this.#closed = true;
				runtimes.delete(windowsRuntimeIdentityKey(this.observation));
			}
			/** Close admitted files that survived readFile before walking the tree. */
			async #releaseAdmittedFiles() {
				const pending = this.#unreleasedFiles.splice(0);
				let failure;
				for (const lease of pending) {
					try {
						await lease.release();
					} catch (cause) {
						this.#unreleasedFiles.push(lease);
						failure ??= cause;
					}
				}
				if (failure !== undefined) throw failure;
			}
			async #closeRuntime() {
				for (let attempt = 1;; attempt++) {
					try {
						await this.#releaseAdmittedFiles();
						this.authority.call("runtime_close", [this.observation.handle]);
						return;
					} catch (cause) {
						if (attempt >= RUNTIME_CLEANUP_ATTEMPTS || !transientRuntimeCleanupSchema.safeParse(cause).success) throw cause;
						await setTimeout(RUNTIME_CLEANUP_RETRY_DELAY_MS);
					}
				}
			}
		};
		windowsRuntimeIdentityKey = (identity) => `${identity.volumeSerial}:${identity.fileId}`;
		windowsPrivateRuntime = (rootPath) => {
			const matches = [...runtimes.values()].filter((runtime) => runtime.observation.finalPath === rootPath || runtime.observation.path === rootPath);
			const runtime = matches[0];
			if (matches.length !== 1 || runtime === undefined) throw new Error(`No native private runtime owns ${rootPath}`);
			return runtime;
		};
		readWindowsPrivateRuntimeFile = (path, maximumBytes) => {
			const parent = win32.dirname(path);
			return windowsPrivateRuntime(parent).readFile(win32.basename(path), maximumBytes);
		};
	})))();
}

// dist/process/WindowsAuthority.js
var inspectWindowsNativeReadiness, windowsNativeCapabilities;
function init_WindowsAuthority() {
	return (init_WindowsAuthority = __esmMin((() => {
		init_WindowsNativeLoader();
		inspectWindowsNativeReadiness = (platform, observation) => {
			if (platform !== "win32") return {
				available: false,
				failureStage: "host",
				reason: "Windows native authority is not applicable on this host",
				proof: "not-applicable",
				code: "unsupported_host",
				remediation: "Use a Windows x64 host for Windows native controls."
			};
			const loaded = observation ?? systemWindowsNativeAuthority();
			if (loaded.available) return { available: true };
			const failureStage = loaded.failureStage;
			return {
				available: false,
				failureStage,
				reason: loaded.reason,
				...loaded.retryable === true ? { retryable: true } : {},
				proof: "not-proven",
				code: failureStage === "host" ? "unsupported_host" : failureStage === "artifact" || failureStage === "load" ? "runtime_missing" : "runtime_unavailable",
				remediation: windowsNativeFailureRemediation(failureStage)
			};
		};
		windowsNativeCapabilities = (platform, readiness = inspectWindowsNativeReadiness(platform)) => {
			const capability = readiness.available ? {
				available: true,
				reason: null,
				proof: "native-authority"
			} : {
				available: false,
				reason: readiness.reason,
				proof: readiness.proof,
				code: readiness.code,
				failureStage: readiness.failureStage,
				remediation: readiness.remediation,
				...readiness.retryable === true ? { retryable: true } : {}
			};
			return {
				job_object_process_ownership: capability,
				private_runtime_dacl: capability,
				reparse_safe_path_admission: capability
			};
		};
	})))();
}

export { PrivateRuntimeRootUnavailableError, WindowsPrivateRuntime, WindowsSnapshotCancelledError, init_WindowsAuthority, init_WindowsPrivateRuntime, init_privateRuntimeRootUnavailableError, inspectWindowsNativeReadiness, readWindowsPrivateRuntimeFile, windowsNativeCapabilities, windowsPrivateRuntime, windowsRuntimeWriteTransientFailure };