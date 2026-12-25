import { t as __esmMin } from "./rolldown-runtime-2uK-DVrA.js";
import { r as snapshotEnvironment, t as init_snapshotEnvironment } from "./snapshotEnvironment-DeV8h-IZ.js";
import { Ai as analysisErrorWithCleanupDependencies, Fr as AnalysisCleanupLease, Lr as init_AnalysisCleanupLease, Pi as init_analysisErrorCleanup, ar as ArtifactResourceScope, la as HOST_PLATFORM, or as init_ArtifactResourceScope, t as init_resources, ua as init_HostPlatform } from "./resources-DRqLRL6Q.js";
import { F as AnalysisError, _ as init_analysisErrorCore, a as AnalysisCapabilityUnavailableError, d as AnalysisTimeoutError, h as carriedReason, m as cancelledBy, o as AnalysisInputError, z as init_analysisErrorBase } from "./analysisErrorCore-b9O9_YS5.js";
import { mkdir, mkdtemp, rm, symlink } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { D as init_safeJson, O as safeParseJson } from "./appleBundleTypes-uuQCYmRH.js";
import { c as err, l as init_result, n as init_errorMessage, t as errorMessage, u as ok } from "./errorMessage-B_Z4p8KG.js";
import { lt as init_analysisResourceLimits, nt as MAX_NODE_TIMER_DELAY_MS } from "./analysisResourceLimits-8c5xlWq0.js";
import { I as malformedInput, P as init_parseFailure } from "./jsonValue-CgKR-vlZ.js";
import { Fm as nativeDeadlineRecovery, Nm as init_nativeDeadlines, Rm as readNativeDeadline, jm as NATIVE_UI_WAIT_STEP_MAX_MS, km as DEFAULT_NATIVE_UI_DEADLINE_MS } from "./procedurePseudocodeSummarySchema-DrYs_WVW.js";
import { z } from "zod";
import { addAbortListener } from "node:events";
import { at as isMachOFormat, it as init_binaryTargetTypes, ot as isPeFormat } from "./evidence-bhL2B3g7.js";
import { a as init_providerAdapterError, r as ProviderAdapterError } from "./providerCleanupError-CcWvFE4s.js";
import { Ad as init_nativeUiObservation, Ap as init_AnalysisProvider, Cc as WindowsOwnedProcess, Er as init_SerialTaskQueue, Js as init_DarwinProcessRunTokenReader, Md as nativeUiResultSchema, Nd as nativeUiScenarioInputSchema, Pd as nativeUiSnapshotSchema, Tr as SerialTaskQueue, _c as execFileOutputFailure, ac as init_packagedDarwinHelper, dc as waitForAbortableDelay, fc as Deadline, gc as execFileOutput, ic as findPackagedDarwinHelper, jd as nativeUiObservationInputSchema, kp as createAnalysisExecution, mc as ExecFileOutputCancelledError, or as NATIVE_UI_PROVIDER_IDENTITY, pc as init_deadline, qs as SWIFTC_INTERRUPT, rc as PackagedDarwinHelperError, sr as init_NativeUiProviderIdentity, uc as init_ProviderDeadline, vc as init_ExecFileOutput, wc as init_WindowsOwnedProcess, yc as spawnCapacityExhausted } from "./createServer-CEVdzjRf.js";
import { g as requireWindowsNativeAuthority, h as init_WindowsNativeLoader, m as WindowsNativeAuthorityUnavailableError } from "./UserConfigurationLocation-CtSP2ijT.js";
import { o as init_NativeUiProviderMetadata, s as nativeUiCapabilities } from "./binary-D2XAoCBr.js";
import { i as retryNativeRuntimeCleanup, n as init_NativeRuntimeCleanupError, r as init_retryNativeRuntimeCleanup, t as NativeRuntimeCleanupError } from "./NativeRuntimeCleanupError-CXmmpp0v.js";

// dist/native/NativeUiHelperReply.js
var PackagedNativeUiReply, responseSchema, parseNativeUiHelperReply;
function init_NativeUiHelperReply() {
	return (init_NativeUiHelperReply = __esmMin((() => {
		init_nativeUiObservation();
		init_packagedDarwinHelper();
		PackagedNativeUiReply = class {
			path;
			value;
			constructor(path, value) {
				this.path = path;
				this.value = value;
			}
		};
		responseSchema = z.discriminatedUnion("ok", [z.strictObject({
			ok: z.literal(true),
			result: nativeUiSnapshotSchema
		}), z.strictObject({
			ok: z.literal(false),
			code: z.string(),
			message: z.string(),
			partial: nativeUiSnapshotSchema.optional()
		})]);
		parseNativeUiHelperReply = (reply) => {
			const packaged = reply instanceof PackagedNativeUiReply ? reply : undefined;
			const parsed = responseSchema.safeParse(packaged === undefined ? reply : packaged.value);
			if (parsed.success) return parsed.data;
			if (packaged !== undefined) throw new PackagedDarwinHelperError(packaged.path, parsed.error);
			throw parsed.error;
		};
	})))();
}

// dist/native/NativeUiOutputBudget.js
var HELPER_SUCCESS_WRAPPER, NATIVE_UI_OUTPUT_BUDGET_BYTES, NATIVE_UI_OUTPUT_WEIGHT, NATIVE_UI_HELPER_ENVELOPE_BYTES, NATIVE_UI_HELPER_MAX_BUFFER;
function init_NativeUiOutputBudget() {
	return (init_NativeUiOutputBudget = __esmMin((() => {
		HELPER_SUCCESS_WRAPPER = Buffer.from(JSON.stringify({
			ok: true,
			result: {}
		}));
		NATIVE_UI_OUTPUT_BUDGET_BYTES = 64 * 1024 * 1024;
		NATIVE_UI_OUTPUT_WEIGHT = 2;
		NATIVE_UI_HELPER_ENVELOPE_BYTES = HELPER_SUCCESS_WRAPPER.byteLength - Buffer.byteLength("{}");
		NATIVE_UI_HELPER_MAX_BUFFER = NATIVE_UI_OUTPUT_BUDGET_BYTES + NATIVE_UI_HELPER_ENVELOPE_BYTES;
	})))();
}

// dist/native/NativeUiHelperRuntime.js
var packagedHelperPath, compileNativeUiHelper, createNativeUiHelperRuntime;
function init_NativeUiHelperRuntime() {
	return (init_NativeUiHelperRuntime = __esmMin((() => {
		init_resources();
		init_HostPlatform();
		init_snapshotEnvironment();
		init_DarwinProcessRunTokenReader();
		init_ExecFileOutput();
		init_packagedDarwinHelper();
		init_safeJson();
		init_parseFailure();
		init_nativeDeadlines();
		init_NativeUiHelperReply();
		init_NativeUiOutputBudget();
		packagedHelperPath = fileURLToPath(new URL("../../bridge/native/rea-native-ui", new URL("../native/NativeUiHelperRuntime.js", import.meta.url).href));
		compileNativeUiHelper = async (root, environment, deadlineMs, signal) => {
			const output = join(root, "observer");
			const main = join(root, "main.swift");
			await symlink(fileURLToPath(new URL("../../bridge/native/ReaNativeUI.swift", new URL("../native/NativeUiHelperRuntime.js", import.meta.url).href)), main);
			const compilerTemporary = join(root, "tmp");
			await mkdir(compilerTemporary);
			await execFileOutput("/usr/bin/xcrun", [
				"swiftc",
				"-module-cache-path",
				join(root, "modules"),
				fileURLToPath(new URL("../../bridge/native/NativeUIChildren.swift", new URL("../native/NativeUiHelperRuntime.js", import.meta.url).href)),
				fileURLToPath(new URL("../../bridge/native/NativeUIValues.swift", new URL("../native/NativeUiHelperRuntime.js", import.meta.url).href)),
				main,
				"-o",
				output
			], {
				timeout: deadlineMs,
				maxBuffer: 1024 * 1024,
				stopSignal: SWIFTC_INTERRUPT,
				env: {
					...environment,
					TMPDIR: compilerTemporary
				},
				signal
			});
			return output;
		};
		createNativeUiHelperRuntime = (environment, deadlineMs = DEFAULT_NATIVE_UI_DEADLINE_MS) => {
			const selectedEnvironment = snapshotEnvironment(environment, HOST_PLATFORM.platform);
			const deadlineSignal = AbortSignal.timeout(deadlineMs);
			const operations = new ArtifactResourceScope();
			let root;
			let preparation;
			const cleanupLease = new AnalysisCleanupLease(async () => {
				await operations.close();
				if (root !== undefined) {
					await rm(root, {
						recursive: true,
						force: true
					});
					root = undefined;
					preparation = undefined;
				}
			});
			const prepare = async (signal) => {
				const packaged = findPackagedDarwinHelper(packagedHelperPath);
				if (packaged !== undefined) return packaged;
				root = await mkdtemp(join(tmpdir(), "rea-native-ui-"));
				return compileNativeUiHelper(root, selectedEnvironment, deadlineMs, signal);
			};
			const invoke = (parameters, callerSignal) => operations.run(async () => {
				const signal = callerSignal === undefined ? deadlineSignal : AbortSignal.any([callerSignal, deadlineSignal]);
				if (signal.aborted) throw new ExecFileOutputCancelledError(signal.reason);
				preparation ??= prepare(signal);
				const executable = await preparation;
				const output = await execFileOutput(executable, [JSON.stringify(parameters)], {
					timeout: deadlineMs,
					maxBuffer: NATIVE_UI_HELPER_MAX_BUFFER,
					stopSignal: "SIGTERM",
					env: selectedEnvironment,
					signal
				}).catch((cause) => {
					if (executable !== packagedHelperPath || cause instanceof ExecFileOutputCancelledError) throw cause;
					const failure = execFileOutputFailure(cause);
					if (failure === undefined || failure.code === "ETIMEDOUT") throw cause;
					if (failure.spawnFailed === true && !spawnCapacityExhausted(failure)) throw new PackagedDarwinHelperError(executable, cause);
					throw new PackagedDarwinHelperError(executable, cause, "Check the reported helper error, host resources, and macOS permissions.");
				});
				const parsed = safeParseJson(output.stdout);
				if (!parsed.ok) {
					const failure = malformedInput("native-ui-helper-output", `Native helper returned invalid JSON: ${parsed.error}`, { cause: parsed.cause });
					throw executable === packagedHelperPath ? new PackagedDarwinHelperError(executable, failure) : failure;
				}
				return executable === packagedHelperPath ? new PackagedNativeUiReply(executable, parsed.value) : parsed.value;
			});
			return {
				invoke,
				cleanupLease,
				signal: deadlineSignal,
				deadlineMs,
				close: () => cleanupLease.release(),
				resources: () => root === undefined ? [] : [root]
			};
		};
	})))();
}

// dist/native/NativeWindowsUiHelperRuntime.js
var MAX_WORKER_STDERR_BYTES, WORKER_SCRIPT, PACKAGED_ADDON_PATH, WindowsNativeUiWorkerError, resolveAuthority, launchOwnedWindowsUiWorker, createWindowsNativeUiHelperRuntime;
function init_NativeWindowsUiHelperRuntime() {
	return (init_NativeWindowsUiHelperRuntime = __esmMin((() => {
		init_analysisErrorCore();
		init_analysisResourceLimits();
		init_deadline();
		init_nativeDeadlines();
		init_parseFailure();
		init_safeJson();
		init_errorMessage();
		init_ExecFileOutput();
		init_snapshotEnvironment();
		init_resources();
		init_WindowsNativeLoader();
		init_WindowsOwnedProcess();
		init_NativeUiOutputBudget();
		init_NativeUiProviderIdentity();
		MAX_WORKER_STDERR_BYTES = 64 * 1024;
		WORKER_SCRIPT = fileURLToPath(new URL("../../scripts/windows-native-ui-worker.mjs", new URL("../native/NativeWindowsUiHelperRuntime.js", import.meta.url).href));
		PACKAGED_ADDON_PATH = fileURLToPath(new URL("../../native/windows/build/rea-windows-x64.node", new URL("../native/NativeWindowsUiHelperRuntime.js", import.meta.url).href));
		WindowsNativeUiWorkerError = class extends Error {
			constructor(message, options) {
				super(message, options);
				this.name = "WindowsNativeUiWorkerError";
			}
		};
		resolveAuthority = (operation, provider) => {
			let authority;
			try {
				authority = (provider ?? requireWindowsNativeAuthority)();
			} catch (cause) {
				if (cause instanceof WindowsNativeAuthorityUnavailableError) throw new AnalysisCapabilityUnavailableError(NATIVE_UI_PROVIDER_IDENTITY.id, operation, cause.message, {
					cause,
					userMessage: cause.message,
					...cause.remediationAction === undefined ? {} : { remediationAction: cause.remediationAction }
				});
				throw cause;
			}
			if (authority.inspection.nativeUi !== true) throw new AnalysisCapabilityUnavailableError(NATIVE_UI_PROVIDER_IDENTITY.id, operation, "The loaded Windows native addon does not support native UI observation (UI Automation / WIC unavailable or older addon).", {
				userMessage: "Windows native UI observation is unavailable in the loaded Windows native controls.",
				remediationAction: "Install or build the matching Windows x64 REA native controls with nativeUi support on a host where UI Automation and WIC are available."
			});
			if (authority.inspection.protocolStdin !== true) throw new AnalysisCapabilityUnavailableError(NATIVE_UI_PROVIDER_IDENTITY.id, operation, "The loaded Windows native addon does not support protocolStdin required for isolated UI worker execution.", {
				userMessage: "Windows native UI observation requires protocolStdin support in the bundled Windows native controls.",
				remediationAction: "Install or build the matching current Windows x64 REA native controls."
			});
			return authority;
		};
		launchOwnedWindowsUiWorker = (payload, authority, environment) => {
			const workerEnvironment = { ...environment };
			delete workerEnvironment.NODE_OPTIONS;
			const child = new WindowsOwnedProcess(process.execPath, [WORKER_SCRIPT], undefined, workerEnvironment, false, {
				protocolStdin: true,
				authority
			});
			const stdoutChunks = [];
			const stderrChunks = [];
			let stdoutBytes = 0;
			let stderrBytes = 0;
			let outputOverflow = false;
			const result = new Promise((resolve, reject) => {
				let settled = false;
				const settleReject = (cause) => {
					if (settled) return;
					settled = true;
					reject(cause);
				};
				const settleResolve = (value) => {
					if (settled) return;
					settled = true;
					resolve(value);
				};
				child.stdout.on("data", (chunk) => {
					if (outputOverflow) return;
					stdoutBytes += chunk.length;
					if (stdoutBytes > NATIVE_UI_HELPER_MAX_BUFFER) {
						outputOverflow = true;
						void child.cleanup();
						return;
					}
					stdoutChunks.push(chunk);
				});
				child.stderr.on("data", (chunk) => {
					if (stderrBytes >= MAX_WORKER_STDERR_BYTES) return;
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
								message: "Windows native UI worker output exceeded the fixed 64 MiB output budget"
							}),
							stderr: Buffer.concat(stderrChunks).toString("utf8"),
							exitCode: 0
						});
						return;
					}
					settleResolve({
						stdout: Buffer.concat(stdoutChunks).toString("utf8"),
						stderr: Buffer.concat(stderrChunks).toString("utf8"),
						exitCode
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
				cleanup: () => child.cleanup()
			};
		};
		createWindowsNativeUiHelperRuntime = (operation, environment = {}, deadlineMs = DEFAULT_NATIVE_UI_DEADLINE_MS, getAuthority, launchWorker = launchOwnedWindowsUiWorker) => {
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
				for (const worker of ownedWorkers) void worker.cleanup();
				await operations.close();
				const reasons = [];
				for (const worker of [...ownedWorkers]) {
					const reason = await cleanupWorker(worker);
					if (reason !== undefined) reasons.push(`${worker.resourceId}: ${reason}`);
				}
				if (reasons.length > 0) throw new WindowsNativeUiWorkerError(`Windows native UI worker cleanup incomplete: ${reasons.join("; ")}`);
			});
			const invoke = (parameters, callerSignal) => operations.run(async () => {
				const signal = callerSignal === undefined ? deadlineSignal : AbortSignal.any([callerSignal, deadlineSignal]);
				if (signal.aborted) throw new ExecFileOutputCancelledError(signal.reason);
				authority ??= resolveAuthority(operation, getAuthority);
				const remainingMs = Math.max(1, Math.min(MAX_NODE_TIMER_DELAY_MS, deadline.remainingMs()));
				const worker = launchWorker({
					addonPath: PACKAGED_ADDON_PATH,
					request: {
						...parameters,
						timeout_ms: remainingMs
					}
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
					const raced = await Promise.race([worker.result.then((outcome) => ({
						kind: "completed",
						outcome
					})), aborted.then(async () => {
						const reason = await (abortCleanup ?? cleanupWorker(worker));
						return {
							kind: "aborted",
							reason
						};
					})]);
					if (raced.kind === "aborted") {
						void worker.result.catch(() => undefined);
						if (raced.reason !== undefined) throw new WindowsNativeUiWorkerError(`Windows native UI worker cleanup incomplete: ${raced.reason}`);
						throw new ExecFileOutputCancelledError(signal.reason);
					}
					const outcome = raced.outcome;
					const cleanupReason = await (abortCleanup ?? cleanupWorker(worker));
					if (cleanupReason !== undefined) throw new WindowsNativeUiWorkerError(`Windows native UI worker cleanup incomplete: ${cleanupReason}`);
					if (outcome.exitCode !== 0) {
						if (signal.aborted) throw new ExecFileOutputCancelledError(signal.reason);
						throw new WindowsNativeUiWorkerError(`Windows native UI worker exited with code ${String(outcome.exitCode)}: ${outcome.stderr.trim() || "no stderr"}`);
					}
					const parsed = safeParseJson(outcome.stdout);
					if (!parsed.ok) {
						if (signal.aborted) throw new ExecFileOutputCancelledError(signal.reason);
						throw malformedInput("native-ui-helper-output", `Windows native UI worker returned invalid JSON: ${parsed.error}`, { cause: parsed.cause });
					}
					return parsed.value;
				} catch (cause) {
					await (abortCleanup ?? cleanupWorker(worker)).catch(() => undefined);
					if (signal.aborted && !(cause instanceof ExecFileOutputCancelledError)) throw new ExecFileOutputCancelledError(signal.reason);
					if (cause instanceof Error) throw cause;
					throw new WindowsNativeUiWorkerError(errorMessage(cause), { cause });
				} finally {
					signal.removeEventListener("abort", onAbort);
				}
			});
			return {
				invoke,
				cleanupLease,
				signal: deadlineSignal,
				deadlineMs,
				close: () => cleanupLease.release(),
				resources: () => [...ownedWorkers].map((worker) => worker.resourceId)
			};
		};
	})))();
}

// dist/native/NativeUiCleanupError.js
var NativeUiCleanupError;
function init_NativeUiCleanupError() {
	return (init_NativeUiCleanupError = __esmMin((() => {
		init_NativeUiProviderIdentity();
		init_NativeRuntimeCleanupError();
		NativeUiCleanupError = class extends NativeRuntimeCleanupError {
			constructor(failures, operation, partialObservation) {
				super(NATIVE_UI_PROVIDER_IDENTITY.id, "Native UI", failures, {
					operation,
					partialObservation
				});
			}
		};
	})))();
}

// dist/native/NativeUiInterruptionControl.js
var NativeUiInterruptionControl;
function init_NativeUiInterruptionControl() {
	return (init_NativeUiInterruptionControl = __esmMin((() => {
		init_analysisErrorCore();
		init_nativeDeadlines();
		NativeUiInterruptionControl = class {
			signal;
			#controller = new AbortController();
			#interruption;
			#callerListener;
			#deadlineListener;
			#deadline;
			#deadlineMs;
			/** Selected `native_ui_deadline_ms`, including the omitted default. */
			get deadlineMs() {
				return this.#deadlineMs;
			}
			constructor(caller, deadline, deadlineMs = DEFAULT_NATIVE_UI_DEADLINE_MS) {
				this.#deadline = deadline;
				this.#deadlineMs = deadlineMs;
				this.signal = this.#controller.signal;
				if (caller?.aborted) this.#interrupt("caller", caller.reason);
				else if (deadline.aborted) this.#interrupt("deadline", deadline.reason);
				else {
					if (caller !== undefined) this.#callerListener = addAbortListener(caller, () => {
						this.#interrupt("caller", caller.reason);
					});
					this.#deadlineListener = addAbortListener(deadline, () => {
						this.#interrupt("deadline", deadline.reason);
					});
				}
			}
			/**
			* A helper subprocess reached the selected deadline before the abort signal
			* settled. Caller cancellation already recorded on this control stays primary.
			*/
			deadlineFailure(operation, partialObservation) {
				return this.#errorFor(this.#interrupt("deadline", this.#deadline.reason), operation, partialObservation);
			}
			error(operation, partialObservation) {
				const interruption = this.#interruption;
				return interruption === undefined ? undefined : this.#errorFor(interruption, operation, partialObservation);
			}
			#errorFor(interruption, operation, partialObservation) {
				return interruption.kind === "deadline" ? new AnalysisTimeoutError(operation, this.#deadlineMs, {
					cause: interruption.reason,
					partialObservation,
					...nativeDeadlineRecovery({
						timeoutMs: this.#deadlineMs,
						parameter: "native_ui_deadline_ms",
						defaultMs: DEFAULT_NATIVE_UI_DEADLINE_MS,
						phase: "native UI observation deadline",
						detail: " A partial observation may already be retained.",
						unchanged: "The 67108864-byte scenario output allowance and the 180000 ms cap on one wait step have no runtime override."
					})
				}) : cancelledBy(operation, carriedReason(interruption.reason), { partialObservation });
			}
			dispose() {
				this.#callerListener?.[Symbol.dispose]();
				this.#deadlineListener?.[Symbol.dispose]();
			}
			/** Record the first interruption; a later one leaves it primary. */
			#interrupt(kind, reason) {
				if (this.#interruption !== undefined) return this.#interruption;
				const interruption = {
					kind,
					reason
				};
				this.#interruption = interruption;
				this.#controller.abort(reason);
				return interruption;
			}
		};
	})))();
}

// dist/native/NativeUiObservation.js
var helper, passiveInputSchema, initialSelectionFields, resolveNativeUiBackend, nativeUiLimitations, observeNativeUi, nativeUiHelperDiagnostics, observeWithHelper, finishNativeUiObservation;
function init_NativeUiObservation() {
	return (init_NativeUiObservation = __esmMin((() => {
		init_ProviderDeadline();
		init_binaryTargetTypes();
		init_nativeDeadlines();
		init_nativeUiObservation();
		init_analysisErrorCore();
		init_providerAdapterError();
		init_analysisErrorBase();
		init_analysisErrorCleanup();
		init_ExecFileOutput();
		init_packagedDarwinHelper();
		init_NativeUiHelperReply();
		init_NativeUiCleanupError();
		init_result();
		init_NativeUiHelperRuntime();
		init_NativeWindowsUiHelperRuntime();
		init_NativeUiProviderIdentity();
		init_NativeUiOutputBudget();
		init_NativeUiInterruptionControl();
		init_errorMessage();
		helper = fileURLToPath(new URL("../../bridge/native/ReaNativeUI.swift", new URL("../native/NativeUiObservation.js", import.meta.url).href));
		passiveInputSchema = nativeUiObservationInputSchema.transform((input) => ({
			...input,
			steps: []
		}));
		initialSelectionFields = new Map([
			["pid-not-application", "pid"],
			["target-mismatch", "pid"],
			["window-mismatch", "window_id"],
			["ambiguous-window", "window_id"]
		]);
		resolveNativeUiBackend = (target, operation, platform) => {
			if (platform !== undefined && platform !== "darwin" && platform !== "win32") return err(new AnalysisCapabilityUnavailableError(NATIVE_UI_PROVIDER_IDENTITY.id, operation, "Native UI observation requires macOS or Windows"));
			if (platform === "darwin") {
				if (target.kind !== "executable" || !isMachOFormat(target.format)) return err(new AnalysisCapabilityUnavailableError(NATIVE_UI_PROVIDER_IDENTITY.id, operation, "Native UI observation on macOS requires an active Mach-O executable or app target"));
				return ok("macos");
			}
			if (platform === "win32") {
				if (target.kind !== "executable" || !isPeFormat(target.format)) return err(new AnalysisCapabilityUnavailableError(NATIVE_UI_PROVIDER_IDENTITY.id, operation, "Native UI observation on Windows requires an active PE executable target"));
				return ok("windows");
			}
			if (target.kind === "executable" && isMachOFormat(target.format)) return ok("macos");
			if (target.kind === "executable" && isPeFormat(target.format)) return ok("windows");
			return err(new AnalysisCapabilityUnavailableError(NATIVE_UI_PROVIDER_IDENTITY.id, operation, "Native UI observation requires an active Mach-O (macOS) or PE (Windows) executable target"));
		};
		nativeUiLimitations = (backend, deadlineMs) => {
			const shared = [
				"Only the explicitly selected already-running process/window is admitted. REA starts no target process and does not change permissions, foreground applications, or restore application data.",
				backend === "windows" ? "Click uses UI Automation Invoke/Toggle/SelectionItem/ExpandCollapse patterns; scroll uses Scroll/RangeValue patterns; key-entry uses Value.SetValue. Unsupported elements fail without global event injection." : "Click uses AXPress; scroll uses AXIncrement/AXDecrement; key-entry sets the selected element's AXValue. Unsupported elements fail without global event fallback.",
				"Each completed action is followed immediately by capture; delayed UI changes require explicit wait steps. A failed after-capture can follow a completed action, so failure does not prove absence of application effects.",
				"Scenarios can change app data, cause app network activity and persist changes. The caller explicitly chooses leave-as-is; automatic restoration is unsupported.",
				backend === "windows" ? `Window binding verifies exact PID, process creation time, executable file identity/SHA-256 and top-level HWND ownership for UI Automation and PrintWindow capture. Minimized or unpainted off-screen windows report a capture gap instead of an empty image. Accessibility paths can change as the UI changes; stale paths fail. Screenshots are scaled to at most 2048 pixels; scenario output is budgeted at 64 MiB. Execution uses the selected native_ui_deadline_ms of ${String(deadlineMs)} ms (omitted means ${String(DEFAULT_NATIVE_UI_DEADLINE_MS)}). One wait step stays capped at ${String(NATIVE_UI_WAIT_STEP_MAX_MS)} ms and that cap has no runtime override.` : `Window matching uses exact PID and window ID for screenshots and unique accessibility geometry. Accessibility paths can change as the UI changes; stale or ambiguous paths fail. Screenshots are scaled to at most 2048 pixels; scenario output is budgeted at 64 MiB. Execution uses the selected native_ui_deadline_ms of ${String(deadlineMs)} ms (omitted means ${String(DEFAULT_NATIVE_UI_DEADLINE_MS)}). One wait step stays capped at ${String(NATIVE_UI_WAIT_STEP_MAX_MS)} ms and that cap has no runtime override.`
			];
			return shared;
		};
		observeNativeUi = async (target, operation, parameters, options) => {
			const parsed = (operation === "observe_native_ui" ? passiveInputSchema : nativeUiScenarioInputSchema).safeParse(parameters);
			if (!parsed.success) return err(new AnalysisInputError(operation, { cause: parsed.error }));
			const backend = resolveNativeUiBackend(target, operation, options.platform);
			if (!backend.ok) return backend;
			const runtime = options.runtime ?? (backend.value === "windows" ? createWindowsNativeUiHelperRuntime(operation, options.environment, parsed.data.native_ui_deadline_ms) : createNativeUiHelperRuntime(options.environment, parsed.data.native_ui_deadline_ms));
			const interruption = options.interruption ?? new NativeUiInterruptionControl(options.signal, runtime.signal, runtime.deadlineMs);
			const ownsInterruption = options.interruption === undefined;
			let result;
			try {
				try {
					result = await observeWithHelper(target, operation, backend.value, parsed.data, {
						interruption,
						invoke: options.invoke ?? runtime.invoke
					});
				} catch (cause) {
					result = err(cause instanceof AnalysisError ? cause : new ProviderAdapterError(NATIVE_UI_PROVIDER_IDENTITY.id, operation, { cause }));
				}
				if (options.runtime === undefined) {
					try {
						await runtime.close();
					} catch (cause) {
						result = finishNativeUiObservation(result, operation, interruption);
						const cleanup = new NativeUiCleanupError([{
							runtime,
							cause
						}], operation, result.ok ? result.value : undefined);
						return result.ok ? err(cleanup) : err(analysisErrorWithCleanupDependencies(result.error, cleanup, operation));
					}
				}
				return finishNativeUiObservation(result, operation, interruption);
			} finally {
				if (ownsInterruption) interruption.dispose();
			}
		};
		nativeUiHelperDiagnostics = (backend, cause) => {
			if (cause instanceof PackagedDarwinHelperError) return {
				helper_path: cause.path,
				reason: errorMessage(cause.cause),
				remediation: cause.remediation
			};
			return {
				helper_path: backend === "windows" ? "native/windows/build/rea-windows-x64.node" : helper,
				reason: errorMessage(cause),
				remediation: backend === "windows" ? "Windows native UI observation failed, timed out, or returned malformed capture data; verify bundled Windows native controls, UI Automation availability, and matching target privileges" : "Native helper failed, timed out, or returned malformed capture data; install compatible Xcode command-line tools and inspect local OS permissions"
			};
		};
		observeWithHelper = async (target, operation, backend, input, options) => {
			if (!input.screenshot && !input.accessibility) return err(new AnalysisInputError(operation, {
				userMessage: "Enable screenshot or accessibility capture; both cannot be disabled.",
				remediationAction: "Set screenshot or accessibility to true, then retry."
			}, [{
				path: ["screenshot"],
				reason: "invalid_value",
				message: "Enable screenshot or accessibility capture"
			}, {
				path: ["accessibility"],
				reason: "invalid_value",
				message: "Enable screenshot or accessibility capture"
			}]));
			const steps = input.steps;
			const interruption = options.interruption;
			const signal = interruption.signal;
			const invoke = options.invoke;
			let launchTime;
			let outputBytes = 0;
			const acceptPartialSnapshot = (candidate) => {
				if (candidate === undefined) return undefined;
				if (candidate.window.pid !== input.pid || candidate.window.window_id !== input.window_id || candidate.window.executable !== target.path || launchTime !== undefined && candidate.window.launch_time !== launchTime) return undefined;
				const candidateBytes = 2 * Buffer.byteLength(JSON.stringify(candidate));
				if (outputBytes + candidateBytes > 67108864) return undefined;
				outputBytes += candidateBytes;
				launchTime ??= candidate.window.launch_time;
				return candidate;
			};
			const captureOutputBudgetError = () => new AnalysisCapabilityUnavailableError(NATIVE_UI_PROVIDER_IDENTITY.id, operation, `Scenario captures exceeded the fixed 64 MiB output budget (${String(NATIVE_UI_OUTPUT_BUDGET_BYTES)} bytes). This release has no runtime override. native_ui_deadline_ms does not raise it.`, {
				userMessage: `Scenario captures exceeded the fixed 64 MiB output budget (${String(NATIVE_UI_OUTPUT_BUDGET_BYTES)} bytes). This release has no runtime override.`,
				remediationAction: `The scenario output allowance is ${String(NATIVE_UI_OUTPUT_BUDGET_BYTES)} bytes. This release has no runtime override. Waiting, additional host memory, and native_ui_deadline_ms do not raise it. Repeating the unchanged request fails the same way.`
			});
			const take = async (action) => {
				const interrupted = interruption.error(operation);
				if (interrupted !== undefined) return err({ error: interrupted });
				try {
					const response = parseNativeUiHelperReply(await invoke({
						pid: input.pid,
						window_id: input.window_id,
						executable: target.path,
						sha256: target.sha256,
						...launchTime === undefined ? {} : { launch_time: launchTime },
						screenshot: input.screenshot,
						accessibility: input.accessibility,
						max_nodes: input.max_nodes,
						...action === undefined ? {} : { action }
					}, signal));
					if (!response.ok) {
						const partial = acceptPartialSnapshot(response.partial);
						const withPartial = (error) => partial === undefined ? { error } : {
							error,
							partial
						};
						if (response.code === "timeout") return err(withPartial(interruption.deadlineFailure(operation)));
						if (response.code === "output-budget-exceeded") return err(withPartial(captureOutputBudgetError()));
						const field = initialSelectionFields.get(response.code);
						if (launchTime === undefined && field !== undefined) return err(withPartial(new AnalysisInputError(operation, { userMessage: response.message }, [{
							path: [field],
							reason: "invalid_value",
							message: `${response.code}: ${response.message}`
						}])));
						return err(withPartial(new AnalysisCapabilityUnavailableError(NATIVE_UI_PROVIDER_IDENTITY.id, operation, `${response.code}: ${response.message}`, { userMessage: response.message })));
					}
					if (response.result.window.pid !== input.pid || response.result.window.window_id !== input.window_id || response.result.window.executable !== target.path || launchTime !== undefined && response.result.window.launch_time !== launchTime) return err({ error: new AnalysisCapabilityUnavailableError(NATIVE_UI_PROVIDER_IDENTITY.id, operation, "Native helper returned a different target process or window") });
					launchTime = response.result.window.launch_time;
					outputBytes += 2 * Buffer.byteLength(JSON.stringify(response.result));
					if (outputBytes > 67108864) return err({ error: captureOutputBudgetError() });
					return ok(response.result);
				} catch (cause) {
					if (cause instanceof AnalysisError) return err({ error: cause });
					if (cause instanceof Error && "code" in cause && cause.code === "ETIMEDOUT") return err({ error: interruption.deadlineFailure(operation) });
					if (cause instanceof ExecFileOutputCancelledError) return err({ error: (signal.aborted && cause.cause === signal.reason ? interruption.error(operation) : undefined) ?? cancelledBy(operation, carriedReason(cause.cause)) });
					return err({ error: new ProviderAdapterError(NATIVE_UI_PROVIDER_IDENTITY.id, operation, {
						cause,
						diagnostics: nativeUiHelperDiagnostics(backend, cause)
					}) });
				}
			};
			const initial = await take();
			if (!initial.ok) {
				if (initial.error.partial !== undefined) {
					const partialReport = nativeUiResultSchema.parse({
						target_sha256: target.sha256,
						initial: initial.error.partial,
						steps: [],
						restore: "leave-as-is",
						limitations: nativeUiLimitations(backend, interruption.deadlineMs)
					});
					return err(initial.error.error.retainPartialObservation(partialReport));
				}
				return err(initial.error.error);
			}
			const results = [];
			let before = initial.value;
			let terminalFailure;
			for (const [index, step] of steps.entries()) {
				if (step.kind === "wait") await waitForAbortableDelay(step.milliseconds, signal);
				const after = await take(step.kind === "wait" ? undefined : step);
				if (!after.ok) {
					terminalFailure = after.error.error;
					results.push({
						index,
						kind: step.kind,
						before,
						after: after.error.partial ?? null,
						outcome: terminalFailure._tag === "AnalysisCancelledError" ? "cancelled" : "failed",
						reason: terminalFailure.message
					});
					break;
				}
				results.push({
					index,
					kind: step.kind,
					before,
					after: after.value,
					outcome: "completed",
					reason: null
				});
				before = after.value;
			}
			const report = nativeUiResultSchema.parse({
				target_sha256: target.sha256,
				initial: initial.value,
				steps: results,
				restore: "leave-as-is",
				limitations: nativeUiLimitations(backend, interruption.deadlineMs)
			});
			return terminalFailure === undefined ? finishNativeUiObservation(ok(report), operation, interruption) : err(terminalFailure.retainPartialObservation(report));
		};
		finishNativeUiObservation = (result, operation, interruption) => {
			if (!result.ok) return result;
			const error = interruption.error(operation, result.value);
			return error === undefined ? result : err(error);
		};
	})))();
}

// dist/native/NativeUiProvider.js
var IDENTITY, NativeUiProvider, NativeUiClient;
function init_NativeUiProvider() {
	return (init_NativeUiProvider = __esmMin((() => {
		init_retryNativeRuntimeCleanup();
		init_SerialTaskQueue();
		init_HostPlatform();
		init_snapshotEnvironment();
		init_analysisErrorBase();
		init_analysisErrorCore();
		init_analysisErrorCleanup();
		init_providerAdapterError();
		init_result();
		init_nativeDeadlines();
		init_analysisResourceLimits();
		init_AnalysisProvider();
		init_NativeUiHelperRuntime();
		init_NativeWindowsUiHelperRuntime();
		init_NativeUiCleanupError();
		init_NativeUiInterruptionControl();
		init_NativeUiObservation();
		init_NativeUiProviderIdentity();
		init_NativeUiProviderMetadata();
		IDENTITY = NATIVE_UI_PROVIDER_IDENTITY;
		NativeUiProvider = class {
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
		};
		NativeUiClient = class {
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
				if (this.#closed) return Promise.resolve(err(new AnalysisCapabilityUnavailableError(IDENTITY.id, operation, "Native UI provider client is closed")));
				if (options?.signal?.aborted === true) return Promise.resolve(err(cancelledBy(operation, options.signal)));
				if (operation === "health") {
					return Promise.resolve(ok(createAnalysisExecution({
						status: this.capabilities.some(({ available }) => available) ? "ready" : "unavailable",
						platform: this.platform,
						operations: this.capabilities.map(({ operation: name }) => name)
					}, IDENTITY)));
				}
				if (operation !== "observe_native_ui" && operation !== "capture_native_ui_scenario") return Promise.resolve(err(new AnalysisCapabilityUnavailableError(IDENTITY.id, operation, `Operation ${operation} is not supported by ${IDENTITY.id}`)));
				if (this.platform !== "darwin" && this.platform !== "win32") return Promise.resolve(err(new AnalysisCapabilityUnavailableError(IDENTITY.id, operation, "Native UI observation requires macOS or Windows.")));
				return this.#observe(operation, parameters, options?.signal);
			}
			close() {
				return this.#operations.run(async () => {
					const failures = await retryNativeRuntimeCleanup(this.#pendingRuntimes);
					if (failures.length > 0) return err(this.#cleanupFailure(failures, "close_binary"));
					this.#closed = true;
					return ok(null);
				});
			}
			#observe(operation, parameters, signal) {
				return this.#operations.run(async () => {
					if (this.#closed) return err(new AnalysisCapabilityUnavailableError(IDENTITY.id, operation, "Native UI provider client is closed"));
					const earlierCleanupFailures = await retryNativeRuntimeCleanup(this.#pendingRuntimes);
					if (earlierCleanupFailures.length > 0) return err(this.#cleanupFailure(earlierCleanupFailures, operation));
					const deadline = readNativeDeadline(parameters.native_ui_deadline_ms, DEFAULT_NATIVE_UI_DEADLINE_MS);
					if (!deadline.ok) return err(new AnalysisInputError(operation, { userMessage: deadline.message }, [{
						path: ["native_ui_deadline_ms"],
						reason: deadline.reason,
						message: deadline.message,
						minimum: 1,
						maximum: MAX_NODE_TIMER_DELAY_MS
					}]));
					const runtime = this.platform === "win32" ? createWindowsNativeUiHelperRuntime(operation, this.environment, deadline.timeoutMs, this.getWindowsAuthority, this.launchWindowsWorker) : createNativeUiHelperRuntime(this.environment, deadline.timeoutMs);
					const interruption = new NativeUiInterruptionControl(signal, runtime.signal, deadline.timeoutMs);
					try {
						this.#pendingRuntimes.add(runtime);
						let result;
						try {
							result = await observeNativeUi(this.target, operation, parameters, {
								environment: this.environment,
								platform: this.platform,
								runtime,
								interruption
							});
						} catch (cause) {
							result = err(cause instanceof AnalysisError ? cause : new ProviderAdapterError(IDENTITY.id, operation, { cause }));
						}
						try {
							await runtime.close();
							this.#pendingRuntimes.delete(runtime);
						} catch (cause) {
							result = finishNativeUiObservation(result, operation, interruption);
							const cleanup = this.#cleanupFailure([{
								runtime,
								cause
							}], operation, result.ok ? result.value : undefined);
							return err(result.ok ? cleanup : analysisErrorWithCleanupDependencies(result.error, cleanup, operation));
						}
						result = finishNativeUiObservation(result, operation, interruption);
						return result.ok ? ok(createAnalysisExecution(result.value, IDENTITY, { limitations: result.value.limitations })) : result;
					} finally {
						interruption.dispose();
					}
				});
			}
			#cleanupFailure(failures, operation, partialObservation) {
				return new NativeUiCleanupError(failures, operation, partialObservation);
			}
		};
	})))();
}

init_NativeUiProvider();
export { NativeUiProvider };