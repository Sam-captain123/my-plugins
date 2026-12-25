import { t as __esmMin } from "./rolldown-runtime-2uK-DVrA.js";
import { r as snapshotEnvironment, t as init_snapshotEnvironment } from "./snapshotEnvironment-DeV8h-IZ.js";
import { Ai as analysisErrorWithCleanupDependencies, Fr as AnalysisCleanupLease, Lr as init_AnalysisCleanupLease, Pi as init_analysisErrorCleanup, ar as ArtifactResourceScope, la as HOST_PLATFORM, or as init_ArtifactResourceScope, t as init_resources, ua as init_HostPlatform } from "./resources-DRqLRL6Q.js";
import { F as AnalysisError, _ as init_analysisErrorCore, a as AnalysisCapabilityUnavailableError, h as carriedReason, m as cancelledBy, o as AnalysisInputError, z as init_analysisErrorBase } from "./analysisErrorCore-b9O9_YS5.js";
import { addAbortListener } from "node:events";
import { fileURLToPath } from "node:url";
import { D as init_safeJson, O as safeParseJson } from "./appleBundleTypes-uuQCYmRH.js";
import { c as err, l as init_result, n as init_errorMessage, t as errorMessage, u as ok } from "./errorMessage-B_Z4p8KG.js";
import { z } from "zod";
import { en as init_parseFailureAnalysisError, rn as parseLimitConstraint } from "./zstandardFrameWire-BY5jijya.js";
import { I as malformedInput, M as decodeLimit, P as init_parseFailure } from "./jsonValue-CgKR-vlZ.js";
import { Mm as fixedNativeAllowance, Nm as init_nativeDeadlines } from "./procedurePseudocodeSummarySchema-DrYs_WVW.js";
import { it as init_binaryTargetTypes, ot as isPeFormat } from "./evidence-bhL2B3g7.js";
import { a as init_providerAdapterError, r as ProviderAdapterError } from "./providerCleanupError-CcWvFE4s.js";
import { Ap as init_AnalysisProvider, Cc as WindowsOwnedProcess, Dd as windowsProcessCpuTimesSchema, Ed as init_windowsProcessSampling, Er as init_SerialTaskQueue, Od as windowsProcessMemoryCountersSchema, Td as aggregateWindowsProcessSamples, Tr as SerialTaskQueue, ar as init_NativeWindowsProviderIdentity, dc as waitForAbortableDelay, ir as NATIVE_WINDOWS_PROVIDER_IDENTITY, kd as windowsProcessSamplingInputSchema, kp as createAnalysisExecution, mc as ExecFileOutputCancelledError, uc as init_ProviderDeadline, vc as init_ExecFileOutput, wc as init_WindowsOwnedProcess, wd as WINDOWS_PROCESS_SAMPLE_OUTPUT_BUDGET_BYTES } from "./createServer-CEVdzjRf.js";
import { g as requireWindowsNativeAuthority, h as init_WindowsNativeLoader, m as WindowsNativeAuthorityUnavailableError } from "./UserConfigurationLocation-CtSP2ijT.js";
import { a as nativeWindowsCapabilities, i as init_NativeWindowsProviderMetadata } from "./binary-D2XAoCBr.js";
import { i as retryNativeRuntimeCleanup, n as init_NativeRuntimeCleanupError, r as init_retryNativeRuntimeCleanup, t as NativeRuntimeCleanupError } from "./NativeRuntimeCleanupError-CXmmpp0v.js";

// dist/native/NativeWindowsProcessSampleRuntime.js
var OPERATION$1, MAX_WORKER_STDERR_BYTES, MAX_SINGLE_LINE_BYTES, WORKER_SCRIPT, PACKAGED_ADDON_PATH, WindowsProcessSampleWorkerError, resolveAuthority, launchOwnedWindowsProcessSampleWorker, createWindowsProcessSampleRuntime, NativeWindowsCleanupError;
function init_NativeWindowsProcessSampleRuntime() {
	return (init_NativeWindowsProcessSampleRuntime = __esmMin((() => {
		init_analysisErrorCore();
		init_windowsProcessSampling();
		init_parseFailure();
		init_NativeRuntimeCleanupError();
		init_safeJson();
		init_errorMessage();
		init_ExecFileOutput();
		init_snapshotEnvironment();
		init_resources();
		init_WindowsNativeLoader();
		init_WindowsOwnedProcess();
		init_NativeWindowsProviderIdentity();
		OPERATION$1 = "sample_windows_process";
		MAX_WORKER_STDERR_BYTES = 64 * 1024;
		MAX_SINGLE_LINE_BYTES = WINDOWS_PROCESS_SAMPLE_OUTPUT_BUDGET_BYTES;
		WORKER_SCRIPT = fileURLToPath(new URL("../../scripts/windows-process-sample-worker.mjs", new URL("../native/NativeWindowsProcessSampleRuntime.js", import.meta.url).href));
		PACKAGED_ADDON_PATH = fileURLToPath(new URL("../../native/windows/build/rea-windows-x64.node", new URL("../native/NativeWindowsProcessSampleRuntime.js", import.meta.url).href));
		WindowsProcessSampleWorkerError = class extends Error {
			constructor(message, options) {
				super(message, options);
				this.name = "WindowsProcessSampleWorkerError";
			}
		};
		resolveAuthority = (getAuthority) => {
			let authority;
			try {
				authority = (getAuthority ?? requireWindowsNativeAuthority)();
			} catch (cause) {
				if (cause instanceof WindowsNativeAuthorityUnavailableError) throw new AnalysisCapabilityUnavailableError(NATIVE_WINDOWS_PROVIDER_IDENTITY.id, OPERATION$1, cause.message, {
					cause,
					userMessage: cause.message,
					...cause.remediationAction === undefined ? {} : { remediationAction: cause.remediationAction }
				});
				throw cause;
			}
			if (authority.inspection.processSample !== true) throw new AnalysisCapabilityUnavailableError(NATIVE_WINDOWS_PROVIDER_IDENTITY.id, OPERATION$1, "The loaded Windows native addon does not support read-only process sampling (processSample unavailable or older addon).", {
				userMessage: "Windows read-only process sampling is unavailable in the loaded Windows native controls.",
				remediationAction: "Install or build the matching current Windows x64 REA native controls with processSample support."
			});
			if (authority.inspection.protocolStdin !== true) throw new AnalysisCapabilityUnavailableError(NATIVE_WINDOWS_PROVIDER_IDENTITY.id, OPERATION$1, "The loaded Windows native addon does not support protocolStdin required for stoppable process sampling.", {
				userMessage: "Windows read-only process sampling requires protocolStdin support in the bundled Windows native controls.",
				remediationAction: "Install or build the matching current Windows x64 REA native controls."
			});
			return authority;
		};
		launchOwnedWindowsProcessSampleWorker = (authority, environment) => {
			const workerEnvironment = { ...environment };
			delete workerEnvironment.NODE_OPTIONS;
			const child = new WindowsOwnedProcess(process.execPath, [WORKER_SCRIPT], undefined, workerEnvironment, false, {
				protocolStdin: true,
				authority
			});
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
				if (stderrBytes >= MAX_WORKER_STDERR_BYTES) return;
				const keep = chunk.subarray(0, MAX_WORKER_STDERR_BYTES - stderrBytes);
				stderrBytes += keep.length;
				stderrChunks.push(keep);
			});
			child.stdout.on("data", (chunk) => {
				if (closedError !== undefined) return;
				if (buffered.length + chunk.length > MAX_SINGLE_LINE_BYTES) {
					void child.cleanup();
					failPending(new WindowsProcessSampleWorkerError("Windows process sampling worker output exceeded the fixed 64 MiB output budget"));
					return;
				}
				buffered = Buffer.concat([buffered, chunk]);
				while (true) {
					const newlineIndex = buffered.indexOf(10);
					if (newlineIndex === -1) break;
					const line = buffered.subarray(0, newlineIndex).toString("utf8").trim();
					buffered = buffered.subarray(newlineIndex + 1);
					if (line.length === 0) continue;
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
				failPending(cause instanceof Error ? cause : new WindowsProcessSampleWorkerError(errorMessage(cause), { cause }));
			});
			child.once("close", (exitCode) => {
				const stderr = Buffer.concat(stderrChunks).toString("utf8").trim();
				failPending(new WindowsProcessSampleWorkerError(`Windows process sampling worker exited with code ${String(exitCode)}: ${stderr || "no stderr"}`));
			});
			if (child.stdin !== null) {
				child.stdin.on("error", (cause) => {
					void child.cleanup();
					failPending(cause instanceof Error ? cause : new WindowsProcessSampleWorkerError(errorMessage(cause), { cause }));
				});
			}
			const request = (payload) => {
				if (closedError !== undefined) return Promise.reject(closedError);
				if (child.stdin === null || child.stdin.destroyed || child.stdin.writableEnded) {
					void child.cleanup();
					return Promise.reject(new WindowsProcessSampleWorkerError("Windows process sampling worker stdin is unavailable"));
				}
				if (pending !== undefined) return Promise.reject(new WindowsProcessSampleWorkerError("Windows process sampling worker already has an in-flight probe"));
				const encoded = Buffer.from(`${JSON.stringify(payload)}\n`, "utf8");
				return new Promise((resolve, reject) => {
					pending = {
						resolve,
						reject
					};
					child.stdin?.write(encoded);
				});
			};
			return {
				resourceId: `windows-process-sample-worker:${String(child.pid)}`,
				request,
				cleanup: () => child.cleanup()
			};
		};
		createWindowsProcessSampleRuntime = (environment = {}, getAuthority, launchWorker = launchOwnedWindowsProcessSampleWorker) => {
			const selectedEnvironment = snapshotEnvironment(environment, "win32");
			const operations = new ArtifactResourceScope();
			const ownedWorkers = new Set();
			let authority;
			let activeWorker;
			const pendingCleanups = new Map();
			const cleanupWorker = (worker) => {
				const inFlight = pendingCleanups.get(worker);
				if (inFlight !== undefined) return inFlight;
				if (activeWorker === worker) activeWorker = undefined;
				const promise = worker.cleanup().then((cleaned) => {
					if (cleaned.cleaned) {
						ownedWorkers.delete(worker);
						return undefined;
					}
					return cleaned.reason;
				}).finally(() => {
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
					if (reason !== undefined) reasons.push(`${worker.resourceId}: ${reason}`);
				}
				for (const worker of [...ownedWorkers]) {
					if (initialCleanups.has(worker)) continue;
					const reason = await cleanupWorker(worker);
					if (reason !== undefined) reasons.push(`${worker.resourceId}: ${reason}`);
				}
				if (reasons.length > 0) throw new WindowsProcessSampleWorkerError(`Windows process sampling worker cleanup incomplete: ${reasons.join("; ")}`);
			});
			const probe = (request, signal) => operations.run(async () => {
				const isAborted = () => signal?.aborted === true;
				if (isAborted()) throw new ExecFileOutputCancelledError(signal?.reason);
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
						request
					});
					const raced = signal === undefined ? {
						kind: "completed",
						line: await replyPromise
					} : await Promise.race([replyPromise.then((line) => ({
						kind: "completed",
						line
					})), aborted.then(async () => {
						const reason = await (abortCleanup ?? cleanupWorker(worker));
						return {
							kind: "aborted",
							reason
						};
					})]);
					if (raced.kind === "aborted") {
						void replyPromise.catch(() => undefined);
						throw new ExecFileOutputCancelledError(signal?.reason);
					}
					const parsed = safeParseJson(raced.line);
					if (!parsed.ok) {
						if (isAborted()) throw new ExecFileOutputCancelledError(signal?.reason);
						throw malformedInput("windows-process-sample-worker-output", `Windows process sampling worker returned invalid JSON: ${parsed.error}`, { cause: parsed.cause });
					}
					return parsed.value;
				} catch (cause) {
					await (abortCleanup ?? cleanupWorker(worker)).catch(() => undefined);
					if (isAborted() && !(cause instanceof ExecFileOutputCancelledError)) throw new ExecFileOutputCancelledError(signal?.reason);
					if (cause instanceof Error) throw cause;
					throw new WindowsProcessSampleWorkerError(errorMessage(cause), { cause });
				} finally {
					subscription?.[Symbol.dispose]();
				}
			});
			return {
				probe,
				cleanupLease,
				close: () => cleanupLease.release(),
				resources: () => [...ownedWorkers].map((worker) => worker.resourceId)
			};
		};
		NativeWindowsCleanupError = class extends NativeRuntimeCleanupError {
			constructor(failures, operation, partialObservation) {
				super(NATIVE_WINDOWS_PROVIDER_IDENTITY.id, "Windows process sampling", failures, {
					operation,
					partialObservation,
					...partialObservation === undefined ? {} : { completedObservation: partialObservation }
				});
			}
		};
	})))();
}

// dist/native/WindowsProcessSampling.js
var OPERATION, PER_PROBE_TIMEOUT_MS, OUTPUT_BUDGET_WEIGHT, INITIAL_SELECTION_FIELDS, nativeThreadSchema, nativeModuleSchema, nativeWindowsProcessSampleSnapshotSchema, nativeResponseSchema, toDomainObservation, validateSnapshotIdentity, createOutputBudgetError, finalizeWindowsProcessSampling, sampleWindowsProcess;
function init_WindowsProcessSampling() {
	return (init_WindowsProcessSampling = __esmMin((() => {
		init_analysisErrorBase();
		init_analysisErrorCleanup();
		init_analysisErrorCore();
		init_binaryTargetTypes();
		init_nativeDeadlines();
		init_windowsProcessSampling();
		init_parseFailure();
		init_parseFailureAnalysisError();
		init_providerAdapterError();
		init_result();
		init_errorMessage();
		init_ExecFileOutput();
		init_ProviderDeadline();
		init_NativeWindowsProcessSampleRuntime();
		init_NativeWindowsProviderIdentity();
		OPERATION = "sample_windows_process";
		PER_PROBE_TIMEOUT_MS = 3e4;
		OUTPUT_BUDGET_WEIGHT = 2;
		INITIAL_SELECTION_FIELDS = new Map([["pid-not-application", "pid"], ["target-mismatch", "pid"]]);
		nativeThreadSchema = z.strictObject({
			tid: z.int().nonnegative(),
			creation_time: z.number().nullable(),
			kernel_time_ms: z.number().nonnegative().nullable(),
			user_time_ms: z.number().nonnegative().nullable(),
			name: z.string().nullable()
		});
		nativeModuleSchema = z.strictObject({
			path: z.string().nullable(),
			base_address: z.string().regex(/^0x[0-9a-f]+$/u),
			size_bytes: z.int().nonnegative().nullable()
		});
		nativeWindowsProcessSampleSnapshotSchema = z.strictObject({
			pid: z.int().positive(),
			executable: z.string(),
			launch_time: z.number(),
			mapped_nt_path: z.string(),
			windows_directory: z.string().nullable(),
			memory: windowsProcessMemoryCountersSchema.nullable(),
			cpu: windowsProcessCpuTimesSchema.nullable(),
			handle_count: z.int().nonnegative().nullable(),
			gdi_object_count: z.int().nonnegative().nullable(),
			user_object_count: z.int().nonnegative().nullable(),
			total_threads: z.int().nonnegative().nullable(),
			threads_truncated: z.boolean(),
			threads: z.array(nativeThreadSchema),
			modules_available: z.boolean(),
			total_modules: z.int().nonnegative().nullable(),
			modules_truncated: z.boolean(),
			modules: z.array(nativeModuleSchema),
			process_exited: z.boolean().default(false),
			truncated: z.boolean(),
			gaps: z.array(z.string())
		});
		nativeResponseSchema = z.discriminatedUnion("ok", [z.strictObject({
			ok: z.literal(true),
			result: nativeWindowsProcessSampleSnapshotSchema
		}), z.strictObject({
			ok: z.literal(false),
			code: z.string(),
			message: z.string()
		})]);
		toDomainObservation = (raw) => ({
			pid: raw.pid,
			executable: raw.executable,
			launch_time: raw.launch_time,
			windows_directory: raw.windows_directory,
			memory: raw.memory,
			cpu: raw.cpu,
			handle_count: raw.handle_count,
			gdi_object_count: raw.gdi_object_count,
			user_object_count: raw.user_object_count,
			total_threads: raw.total_threads,
			threads_truncated: raw.threads_truncated,
			threads: raw.threads,
			modules_available: raw.modules_available,
			total_modules: raw.total_modules,
			modules_truncated: raw.modules_truncated,
			modules: raw.modules,
			process_exited: raw.process_exited,
			truncated: raw.truncated,
			gaps: raw.gaps
		});
		validateSnapshotIdentity = (snapshot, target, input, establishedLaunchTime) => {
			if (snapshot.pid !== input.pid || snapshot.executable !== target.path || establishedLaunchTime !== undefined && snapshot.launch_time !== establishedLaunchTime) return new AnalysisCapabilityUnavailableError(NATIVE_WINDOWS_PROVIDER_IDENTITY.id, OPERATION, "Windows process sampler returned a different target process or executable identity");
			return undefined;
		};
		createOutputBudgetError = (requiredBytes) => parseLimitConstraint(OPERATION, "memory", decodeLimit("windows-process-sample", `Windows process samples exceeded the fixed 64 MiB output budget (${String(WINDOWS_PROCESS_SAMPLE_OUTPUT_BUDGET_BYTES)} bytes). Reduce max_samples, max_threads, or max_modules, or disable include_threads / include_modules. This release has no runtime override.`, {
			name: "sample_windows_process_output_bytes",
			maximum: WINDOWS_PROCESS_SAMPLE_OUTPUT_BUDGET_BYTES,
			required: requiredBytes
		}), fixedNativeAllowance("The Windows process sampling output allowance", "capture", WINDOWS_PROCESS_SAMPLE_OUTPUT_BUDGET_BYTES, "bytes"));
		finalizeWindowsProcessSampling = (result, signal) => {
			if (signal?.aborted === true && result.ok) return err(cancelledBy(OPERATION, signal).retainPartialObservation(result.value));
			return result;
		};
		sampleWindowsProcess = async (target, parameters, options = {}) => {
			const parsed = windowsProcessSamplingInputSchema.safeParse(parameters);
			if (!parsed.success) return err(new AnalysisInputError(OPERATION, { cause: parsed.error }));
			const input = parsed.data;
			if (options.platform !== undefined && options.platform !== "win32") return err(new AnalysisCapabilityUnavailableError(NATIVE_WINDOWS_PROVIDER_IDENTITY.id, OPERATION, "Windows read-only process sampling requires Windows."));
			if (target.kind !== "executable" || !isPeFormat(target.format)) return err(new AnalysisCapabilityUnavailableError(NATIVE_WINDOWS_PROVIDER_IDENTITY.id, OPERATION, "Windows read-only process sampling requires an active PE executable target."));
			if (options.signal?.aborted === true) return err(cancelledBy(OPERATION, options.signal));
			const ownedRuntime = options.probe === undefined && options.runtime === undefined ? createWindowsProcessSampleRuntime(options.environment ?? {}, options.getAuthority, options.launchWorker) : undefined;
			const activeRuntime = options.runtime ?? ownedRuntime;
			const probe = options.probe ?? activeRuntime.probe;
			const clock = options.now ?? (() => performance.now());
			const delay = options.sleep ?? waitForAbortableDelay;
			const signal = options.signal;
			const isAborted = () => signal?.aborted === true;
			const cancelError = (cause) => cancelledBy(OPERATION, signal ?? carriedReason(cause));
			let windowStartedAt = clock();
			const remainingWindowMs = () => Math.max(0, input.duration_ms - Math.max(0, clock() - windowStartedAt));
			const timedSamples = [];
			let finalModuleObservation;
			let launchTime;
			let mappedNtPath;
			let accumulatedBytes = 0;
			let exitedDuringSampling = false;
			const extraGaps = [];
			let extraTruncated = false;
			const buildReport = () => aggregateWindowsProcessSamples({
				targetSha256: target.sha256,
				input,
				timedSamples,
				exitedDuringSampling,
				...finalModuleObservation === undefined ? {} : { finalModuleObservation },
				extraGaps,
				extraTruncated
			});
			const invokeProbe = async (includeThreads, includeModules) => {
				try {
					const raw = await probe({
						pid: input.pid,
						executable: target.path,
						sha256: target.sha256,
						...launchTime === undefined ? {} : { launch_time: launchTime },
						...mappedNtPath === undefined ? {} : { mapped_nt_path: mappedNtPath },
						include_threads: includeThreads,
						include_modules: includeModules,
						max_threads: input.max_threads,
						max_modules: input.max_modules,
						timeout_ms: PER_PROBE_TIMEOUT_MS
					}, signal);
					const response = nativeResponseSchema.parse(raw);
					if (!response.ok) {
						if (launchTime !== undefined && response.code === "pid-not-application") return err({
							exited: true,
							error: new AnalysisCapabilityUnavailableError(NATIVE_WINDOWS_PROVIDER_IDENTITY.id, OPERATION, `${response.code}: ${response.message}`, { userMessage: response.message })
						});
						const field = INITIAL_SELECTION_FIELDS.get(response.code);
						if (launchTime === undefined && field !== undefined) return err({ error: new AnalysisInputError(OPERATION, { userMessage: response.message }, [{
							path: [field],
							reason: "invalid_value",
							message: `${response.code}: ${response.message}`
						}]) });
						return err({ error: new AnalysisCapabilityUnavailableError(NATIVE_WINDOWS_PROVIDER_IDENTITY.id, OPERATION, `${response.code}: ${response.message}`, { userMessage: response.message }) });
					}
					const identityError = validateSnapshotIdentity(response.result, target, input, launchTime);
					if (identityError !== undefined) return err({ error: identityError });
					const sampleBytes = OUTPUT_BUDGET_WEIGHT * Buffer.byteLength(JSON.stringify(response.result));
					if (accumulatedBytes + sampleBytes > 67108864) return err({ error: createOutputBudgetError(accumulatedBytes + sampleBytes) });
					accumulatedBytes += sampleBytes;
					launchTime ??= response.result.launch_time;
					mappedNtPath ??= response.result.mapped_nt_path;
					return ok(response.result);
				} catch (cause) {
					if (cause instanceof AnalysisError) return err({ error: cause });
					if (cause instanceof ExecFileOutputCancelledError) return err({ error: cancelledBy(OPERATION, signal?.aborted === true && cause.cause === signal.reason ? signal : carriedReason(cause.cause)) });
					return err({ error: new ProviderAdapterError(NATIVE_WINDOWS_PROVIDER_IDENTITY.id, OPERATION, {
						cause,
						diagnostics: {
							reason: errorMessage(cause),
							remediation: "Verify the bundled Windows native controls with processSample and protocolStdin support and matching user privileges for the selected PID."
						}
					}) });
				}
			};
			const cancelSample = (message, cause) => {
				extraTruncated = true;
				extraGaps.push(message);
				return err(cancelError(cause).retainPartialObservation(buildReport()));
			};
			const runSampling = async () => {
				const initialProbe = await invokeProbe(input.include_threads, input.include_modules);
				if (!initialProbe.ok) return err(initialProbe.error.error);
				windowStartedAt = clock();
				timedSamples.push({
					elapsedMs: 0,
					observation: toDomainObservation(initialProbe.value)
				});
				if (initialProbe.value.process_exited) exitedDuringSampling = true;
				if (isAborted()) {
					return cancelSample("Sampling was cancelled after the initial snapshot");
				}
				while (input.duration_ms > 0 && !exitedDuringSampling) {
					if (timedSamples.length >= input.max_samples) {
						const remaining = remainingWindowMs();
						if (remaining > 0) {
							extraTruncated = true;
							extraGaps.push(`Sampling stopped at max_samples (${String(input.max_samples)}) before duration_ms (${String(input.duration_ms)} ms) elapsed; raise max_samples or interval_ms to span the full duration`);
						}
						break;
					}
					const remainingMs = remainingWindowMs();
					if (remainingMs <= 0) break;
					const sleepMs = Math.min(input.interval_ms, remainingMs);
					try {
						await delay(sleepMs, signal);
					} catch (cause) {
						return cancelSample(`Sampling was cancelled after ${String(timedSamples.length)} sample(s)`, cause);
					}
					if (isAborted()) {
						return cancelSample(`Sampling was cancelled after ${String(timedSamples.length)} sample(s)`);
					}
					const willBeFinal = timedSamples.length + 1 >= input.max_samples || remainingWindowMs() <= 0;
					const nextProbe = await invokeProbe(input.include_threads, input.include_modules && willBeFinal);
					if (!nextProbe.ok) {
						if (nextProbe.error.exited === true) {
							exitedDuringSampling = true;
							extraTruncated = true;
							extraGaps.push(`Selected process exited during sampling after ${String(timedSamples.length)} sample(s)`);
							break;
						}
						extraTruncated = true;
						extraGaps.push(nextProbe.error.error.message);
						return err(nextProbe.error.error.retainPartialObservation(buildReport()));
					}
					timedSamples.push({
						elapsedMs: Math.max(0, clock() - windowStartedAt),
						observation: toDomainObservation(nextProbe.value)
					});
					if (nextProbe.value.process_exited) {
						exitedDuringSampling = true;
						break;
					}
					if (isAborted()) {
						return cancelSample(`Sampling was cancelled after ${String(timedSamples.length)} sample(s)`);
					}
				}
				const finalSample = timedSamples[timedSamples.length - 1];
				if (input.include_modules && timedSamples.length > 1 && !exitedDuringSampling && !finalSample.observation.modules_available && initialProbe.value.modules_available) {
					if (isAborted()) {
						return cancelSample("Sampling was cancelled before final module delta enumeration");
					}
					const finalModProbe = await invokeProbe(false, true);
					if (!finalModProbe.ok) {
						if (finalModProbe.error.exited === true) {
							exitedDuringSampling = true;
							extraTruncated = true;
							extraGaps.push("Selected process exited before final module delta enumeration");
						} else {
							extraTruncated = true;
							extraGaps.push(finalModProbe.error.error.message);
							return err(finalModProbe.error.error.retainPartialObservation(buildReport()));
						}
					} else {
						if (finalModProbe.value.process_exited) exitedDuringSampling = true;
						finalModuleObservation = {
							available: finalModProbe.value.modules_available,
							total: finalModProbe.value.total_modules,
							truncated: finalModProbe.value.modules_truncated,
							modules: finalModProbe.value.modules,
							windows_directory: finalModProbe.value.windows_directory,
							gaps: finalModProbe.value.gaps
						};
						if (isAborted()) {
							return cancelSample("Sampling was cancelled after final module delta enumeration");
						}
					}
				}
				if (input.duration_ms > 0 && timedSamples.length < 2 && !exitedDuringSampling) {
					extraTruncated = true;
					extraGaps.push("Only 1 sample was collected before the requested sampling window ended; interval deltas could not be measured");
				}
				const report = buildReport();
				return isAborted() ? err(cancelError().retainPartialObservation(report)) : ok(report);
			};
			let result = await runSampling();
			if (ownedRuntime !== undefined) {
				try {
					await ownedRuntime.close();
				} catch (cause) {
					result = finalizeWindowsProcessSampling(result, signal);
					const cleanup = new NativeWindowsCleanupError([{
						runtime: ownedRuntime,
						cause
					}], OPERATION, result.ok ? result.value : undefined);
					return result.ok ? err(cleanup) : err(analysisErrorWithCleanupDependencies(result.error, cleanup, OPERATION));
				}
			}
			return finalizeWindowsProcessSampling(result, signal);
		};
	})))();
}

// dist/native/NativeWindowsProvider.js
var IDENTITY, NativeWindowsProvider, NativeWindowsClient;
function init_NativeWindowsProvider() {
	return (init_NativeWindowsProvider = __esmMin((() => {
		init_retryNativeRuntimeCleanup();
		init_SerialTaskQueue();
		init_analysisErrorBase();
		init_analysisErrorCleanup();
		init_analysisErrorCore();
		init_providerAdapterError();
		init_result();
		init_HostPlatform();
		init_AnalysisProvider();
		init_snapshotEnvironment();
		init_NativeWindowsProcessSampleRuntime();
		init_NativeWindowsProviderIdentity();
		init_NativeWindowsProviderMetadata();
		init_WindowsProcessSampling();
		IDENTITY = NATIVE_WINDOWS_PROVIDER_IDENTITY;
		NativeWindowsProvider = class {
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
		};
		NativeWindowsClient = class {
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
				if (this.#closed) return Promise.resolve(err(new AnalysisCapabilityUnavailableError(IDENTITY.id, operation, "Native Windows provider client is closed")));
				if (options?.signal?.aborted === true) return Promise.resolve(err(cancelledBy(operation, options.signal)));
				if (operation === "health") {
					return Promise.resolve(ok(createAnalysisExecution({
						status: this.capabilities.some(({ available }) => available) ? "ready" : "unavailable",
						platform: this.platform,
						operations: this.capabilities.map(({ operation: name }) => name)
					}, IDENTITY)));
				}
				if (operation !== "sample_windows_process") return Promise.resolve(err(new AnalysisCapabilityUnavailableError(IDENTITY.id, operation, `Operation ${operation} is not supported by ${IDENTITY.id}`)));
				if (this.platform !== "win32") return Promise.resolve(err(new AnalysisCapabilityUnavailableError(IDENTITY.id, operation, "Windows read-only process sampling requires Windows.")));
				return this.#operations.run(async () => {
					if (this.#closed) return err(new AnalysisCapabilityUnavailableError(IDENTITY.id, operation, "Native Windows provider client is closed"));
					const earlierCleanupFailures = await retryNativeRuntimeCleanup(this.#pendingRuntimes);
					if (earlierCleanupFailures.length > 0) return err(this.#cleanupFailure(earlierCleanupFailures, operation));
					const runtime = this.sampleProbe === undefined ? createWindowsProcessSampleRuntime(this.environment, this.getWindowsAuthority, this.launchWorker) : undefined;
					if (runtime !== undefined) this.#pendingRuntimes.add(runtime);
					let sampled;
					try {
						sampled = await sampleWindowsProcess(this.target, parameters, {
							environment: this.environment,
							platform: this.platform,
							signal: options?.signal,
							...runtime === undefined ? {} : { runtime },
							...this.sampleProbe === undefined ? {} : { probe: this.sampleProbe }
						});
					} catch (cause) {
						sampled = err(cause instanceof AnalysisError ? cause : new ProviderAdapterError(IDENTITY.id, operation, { cause }));
					}
					if (runtime !== undefined) {
						try {
							await runtime.close();
							this.#pendingRuntimes.delete(runtime);
						} catch (cause) {
							sampled = finalizeWindowsProcessSampling(sampled, options?.signal);
							const cleanup = this.#cleanupFailure([{
								runtime,
								cause
							}], operation, sampled.ok ? sampled.value : undefined);
							return err(sampled.ok ? cleanup : analysisErrorWithCleanupDependencies(sampled.error, cleanup, operation));
						}
					}
					sampled = finalizeWindowsProcessSampling(sampled, options?.signal);
					return sampled.ok ? ok(createAnalysisExecution(sampled.value, IDENTITY, { limitations: sampled.value.limitations })) : sampled;
				});
			}
			close() {
				return this.#operations.run(async () => {
					const failures = await retryNativeRuntimeCleanup(this.#pendingRuntimes);
					if (failures.length > 0) return err(this.#cleanupFailure(failures, "close_binary"));
					this.#closed = true;
					return ok(null);
				});
			}
			#cleanupFailure(failures, operation, partialObservation) {
				return new NativeWindowsCleanupError(failures, operation, partialObservation);
			}
		};
	})))();
}

init_NativeWindowsProvider();
export { NativeWindowsProvider };