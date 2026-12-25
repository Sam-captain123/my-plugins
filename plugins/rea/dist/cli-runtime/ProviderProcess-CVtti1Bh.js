import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { addAbortListener } from "node:events";
import { AnalysisCapabilityUnavailableError, HOST_PLATFORM, MAX_NODE_TIMER_DELAY_MS, OwnerCancellation, ProviderCleanupError, errorMessage, init_HostPlatform, init_analysisErrorCore, init_analysisResourceLimits, init_errorMessage, init_providerCleanupError, init_safeJson, init_strictUtf8, isStrictUtf8, safeParseJson } from "./cliOutput-BEhRRYpR.js";
import { access, mkdir, mkdtemp, open, readlink, rm, stat } from "node:fs/promises";
import { accessSync, constants, rmSync, statSync, writeSync } from "node:fs";
import { tmpdir } from "node:os";
import { basename, isAbsolute, join } from "node:path";
import { fileURLToPath } from "node:url";
import { z } from "zod";
import { analysisErrorWithCleanupDependencies, appendToMapList, excerptText, init_analysisErrorCleanup, init_appendToMapList, init_excerpt, init_reportedSystemCode, systemCodeFromError } from "./peSectionHeader-DEa34S86.js";
import { err, init_result, ok } from "./cliBuiltinArguments-0yBMiUKC.js";
import { init_snapshotEnvironment, mergeEnvironmentOverrides, snapshotEnvironment } from "./snapshotEnvironment-B12-ZiB4.js";
import { AdmissionError, FileReadCancelled, OwnedFileHandle, RegularFileCancelled, RegularFileCleanupFailure, RegularFileOperationCancelled, init_AdmissionError, init_OwnedFileHandle, init_OwnedRegularFile, init_RegularFile, init_readFileHandleChunks, readFileHandleChunks, regularFileCancellation, withOwnedFileHandle } from "./resources-CK9M-Lve.js";
import { DEFAULT_SWIFTC_COMPILE_TIMEOUT_MS, init_providerStartupTimeout, providerStartupTimeoutSchema } from "./providerStartupTimeout-B1NoqzqK.js";
import { ExecFileOutputCancelledError, WindowsOwnedProcess, execFileFailureCapturedOutput, execFileOutput, execFileOutputFailure, init_ExecFileOutput, init_ProviderDeadline, init_WindowsOwnedProcess, init_launchFailure, launchExhaustedResource, nameSpawnedExecutable, spawnCapacityExhausted, waitForAbortableDelay } from "./ProviderDeadline-Cp2LTS8R.js";
import { AnalysisCleanupRelease, createDarwinHelperCache, darwinHelperCacheDirectory, init_DarwinHelperCache, init_analysisCleanupRelease, resolveDarwinToolchain } from "./DarwinHelperCache-ClVQl82v.js";
import { spawn } from "node:child_process";
import { isUtf8 } from "node:buffer";
import { performance } from "node:perf_hooks";
import { setTimeout as setTimeout$1 } from "node:timers/promises";

// dist/process/RuntimeExhaustion.js
var RUNTIME_EXHAUSTION_TOKENS, RUNTIME_EXHAUSTION_AREAS, JVM_EXHAUSTION_DETAILS, capitalized, lowered, externalJvmExhaustionRecovery, jvmExhaustionArea, runtimeExhaustion, runtimeExhaustionReport;
function init_RuntimeExhaustion() {
	return (init_RuntimeExhaustion = __esmMin((() => {
		RUNTIME_EXHAUSTION_TOKENS = {
			jvm: "java.lang.OutOfMemoryError",
			v8: "JavaScript heap out of memory"
		};
		RUNTIME_EXHAUSTION_AREAS = [
			"heap",
			"gc-overhead",
			"metaspace",
			"array-size",
			"native-thread"
		];
		JVM_EXHAUSTION_DETAILS = [
			["Java heap space", "heap"],
			["GC overhead limit exceeded", "gc-overhead"],
			["Metaspace", "metaspace"],
			["Requested array size exceeds VM limit", "array-size"],
			["unable to create native thread", "native-thread"]
		];
		capitalized = (text) => text.charAt(0).toUpperCase() + text.slice(1);
		lowered = (text) => text.charAt(0).toLowerCase() + text.slice(1);
		externalJvmExhaustionRecovery = (area, jvm) => {
			const heap = jvm.raise("maximum heap (-Xmx)");
			switch (area) {
				case "heap": return `REA does not set ${jvm.program} Java heap. ${heap}, or ${jvm.smaller}.`;
				case "gc-overhead": return `REA does not set ${jvm.program} Java heap. The ${jvm.role} JVM spent nearly all its time collecting garbage; ${lowered(heap)}, or ${jvm.smaller}.`;
				case "metaspace": return `REA does not set ${jvm.program} class metadata limit. ${jvm.raise("-XX:MaxMetaspaceSize")}; a larger heap (-Xmx) does not raise it.`;
				case "array-size": return `The ${jvm.role} requested an array larger than the JVM allows; a larger heap (-Xmx) does not lift this limit. ${capitalized(jvm.smaller)}.`;
				case "native-thread": return `The ${jvm.role} JVM could not create a native thread. ${jvm.threads}; a larger heap (-Xmx) does not help.`;
				case undefined: return `REA does not set the memory limits of ${jvm.program} JVM. Review the reported out-of-memory line and ${jvm.settings}, or ${jvm.smaller}.`;
			}
		};
		jvmExhaustionArea = (line) => JVM_EXHAUSTION_DETAILS.find(([detail]) => line.includes(detail))?.[1];
		runtimeExhaustion = (runtime, stream, token) => ({
			runtime,
			area: runtime === "jvm" ? jvmExhaustionArea(token.line) : "heap",
			stream,
			line: token.line,
			lineComplete: token.trailingContextIncomplete !== true,
			truncated: token.truncated,
			invalidUtf8: token.invalidUtf8 === true
		});
		runtimeExhaustionReport = ({ runtime, area, stream, line, lineComplete, truncated, invalidUtf8 }) => ({
			runtime,
			area: area ?? null,
			stream,
			line,
			line_complete: lineComplete,
			...truncated ? { truncated: true } : {},
			...invalidUtf8 ? { invalid_utf8: true } : {}
		});
	})))();
}

// dist/process/ProcessInspectionCancellation.js
var ProcessOwnershipInspectionCancelled, assertProcessOwnershipInspectionActive, isProcessOwnershipInspectionCancellation, ProcessOwnershipIdentityBatchFailure, rethrowProcessOwnershipInspectionFailure, waitForProcessOwnershipInspection;
function init_ProcessInspectionCancellation() {
	return (init_ProcessInspectionCancellation = __esmMin((() => {
		init_OwnedRegularFile();
		init_RegularFile();
		init_readFileHandleChunks();
		init_ExecFileOutput();
		init_ProviderDeadline();
		ProcessOwnershipInspectionCancelled = class ProcessOwnershipInspectionCancelled extends Error {
			reason;
			_tag = "ProcessOwnershipInspectionCancelled";
			constructor(reason, options) {
				super("Process ownership inspection cancelled", { cause: options === undefined ? reason : options.cause });
				this.reason = reason;
				this.name = this._tag;
			}
			/** Normalize only cancellation facts emitted by the actual lower-level owner. */
			static from(cause) {
				if (isProcessOwnershipInspectionCancellation(cause)) return cause;
				if (cause instanceof ExecFileOutputCancelledError) return new ProcessOwnershipInspectionCancelled(cause.cause, { cause });
				if (cause instanceof RegularFileOperationCancelled || cause instanceof RegularFileCancelled || cause instanceof FileReadCancelled) return new ProcessOwnershipInspectionCancelled(cause.reason, { cause });
				return undefined;
			}
		};
		assertProcessOwnershipInspectionActive = (signal) => {
			if (signal?.aborted === true) throw new ProcessOwnershipInspectionCancelled(signal.reason);
		};
		isProcessOwnershipInspectionCancellation = (cause) => cause instanceof ProcessOwnershipInspectionCancelled || cause instanceof ProcessOwnershipIdentityBatchFailure && cause.origin === "cancelled";
		ProcessOwnershipIdentityBatchFailure = class extends AggregateError {
			failures;
			observations;
			_tag = "ProcessOwnershipIdentityBatchFailure";
			cancellations;
			physicalFailures;
			origin;
			/** Single caller cancellation value; every request's explicit fact remains in cancellations. */
			get reason() {
				return this.cancellations[0]?.cancellation.reason;
			}
			constructor(failures, observations, physicalReadFailures = []) {
				super([...physicalReadFailures, ...failures].map(({ cause }) => cause), "Native process identity inspection failed");
				this.failures = failures;
				this.observations = observations;
				this.name = this._tag;
				const cancellations = [];
				const physicalFailures = [...physicalReadFailures];
				for (const { pid, requestIndex, cause } of failures) {
					const cancellation = cause instanceof RegularFileCleanupFailure ? cause.outcome.kind === "failed" ? ProcessOwnershipInspectionCancelled.from(cause.outcome.cause) : cause.completionCancellation === undefined ? undefined : new ProcessOwnershipInspectionCancelled(cause.completionCancellation.reason, { cause }) : ProcessOwnershipInspectionCancelled.from(cause);
					if (cancellation !== undefined) cancellations.push({
						pid,
						requestIndex,
						cancellation
					});
					if (cause instanceof RegularFileCleanupFailure || cancellation === undefined) physicalFailures.push({
						pid,
						requestIndex,
						cause
					});
				}
				this.cancellations = cancellations;
				this.physicalFailures = physicalFailures;
				this.origin = physicalFailures.length === 0 && cancellations.length > 0 ? "cancelled" : "physical";
			}
		};
		rethrowProcessOwnershipInspectionFailure = (cause) => {
			if (cause instanceof RegularFileCleanupFailure || cause instanceof ProcessOwnershipIdentityBatchFailure) throw cause;
			const cancellation = ProcessOwnershipInspectionCancelled.from(cause);
			if (cancellation !== undefined) throw cancellation;
		};
		waitForProcessOwnershipInspection = async (milliseconds, signal) => {
			if (await waitForAbortableDelay(milliseconds, signal) === "aborted") throw new ProcessOwnershipInspectionCancelled(signal?.reason);
		};
	})))();
}

// dist/process/ProcessInspectionFile.js
var readProcessInspectionFile;
function init_ProcessInspectionFile() {
	return (init_ProcessInspectionFile = __esmMin((() => {
		init_OwnedFileHandle();
		init_OwnedRegularFile();
		init_readFileHandleChunks();
		init_ProcessInspectionCancellation();
		readProcessInspectionFile = async (path, signal) => {
			assertProcessOwnershipInspectionActive(signal);
			const owner = new OwnedFileHandle(await open(path, "r"));
			try {
				return await withOwnedFileHandle(path, owner, signal === undefined ? {} : { signal }, async (handle) => {
					const bytes = [];
					for await (const chunk of readFileHandleChunks(handle, {
						signal,
						cancellationFailure: (reason) => new ProcessOwnershipInspectionCancelled(reason)
					})) bytes.push(chunk);
					return Buffer.concat(bytes).toString("utf8");
				});
			} catch (cause) {
				rethrowProcessOwnershipInspectionFailure(cause);
				throw cause;
			}
		};
	})))();
}

// dist/process/systemPs.js
var LINUX_SYSTEM_PS_LOCATIONS, PROCESS_INVENTORY_PS_ARGUMENTS, describeSystemPs, executableFile, resolveSystemPs;
function init_systemPs() {
	return (init_systemPs = __esmMin((() => {
		LINUX_SYSTEM_PS_LOCATIONS = [
			"/bin/ps",
			"/usr/bin/ps",
			"/run/current-system/sw/bin/ps"
		];
		PROCESS_INVENTORY_PS_ARGUMENTS = ["-axo", "pid=,ppid=,pgid=,uid=,stat=,command="];
		describeSystemPs = (ps) => ps.source === "system" ? `ps at ${ps.command}` : `ps from REA's PATH (none of ${LINUX_SYSTEM_PS_LOCATIONS.join(", ")} is executable)`;
		executableFile = async (path) => {
			try {
				await access(path, constants.X_OK);
				return true;
			} catch {
				return false;
			}
		};
		resolveSystemPs = async (platform, { linuxLocations = LINUX_SYSTEM_PS_LOCATIONS, isExecutable = executableFile } = {}) => {
			if (platform === "darwin") return {
				command: "/bin/ps",
				source: "system"
			};
			if (platform === "linux") {
				for (const command of linuxLocations) if (await isExecutable(command)) return {
					command,
					source: "system"
				};
			}
			return {
				command: "ps",
				source: "path"
			};
		};
	})))();
}

// dist/process/ProcessAdmissionError.js
var PROCESS_ADMISSION_CODES, ProcessAdmissionError;
function init_ProcessAdmissionError() {
	return (init_ProcessAdmissionError = __esmMin((() => {
		init_AdmissionError();
		PROCESS_ADMISSION_CODES = [
			"runtime_closing",
			"stdout_missing",
			"request_stream_failed",
			"finalization_unobserved",
			"prefix_identity_lost",
			"prefix_unavailable",
			"identity_snapshot_unavailable",
			"current_process_unreported",
			"baseline_unavailable",
			"memory_limit_unsupported",
			"launcher_pid_missing",
			"duplicate_key",
			"reader_closed",
			"token_json_invalid",
			"token_response_invalid",
			"token_pid_set",
			"token_pid_incomplete",
			"identity_json_invalid",
			"identity_response_invalid",
			"identity_pid_set",
			"identity_pid_incomplete",
			"limit_unreadable",
			"limit_invalid",
			"report_exceeds_budget"
		];
		ProcessAdmissionError = class extends AdmissionError {
			_tag = "ProcessAdmissionError";
			name = this._tag;
		};
	})))();
}

// dist/process/ProcessLifecycle.js
var PROCESS_CLEANUP_VERIFICATION_GRACE_MS, PROCESS_CLEANUP_VERIFICATION_INTERVAL_MS, processIdentityHasExited, processIdentityIsExiting;
function init_ProcessLifecycle() {
	return (init_ProcessLifecycle = __esmMin((() => {
		PROCESS_CLEANUP_VERIFICATION_GRACE_MS = 1e3;
		PROCESS_CLEANUP_VERIFICATION_INTERVAL_MS = 25;
		processIdentityHasExited = (identity) => identity?.state === "absent" || identity?.state === "readable" && identity.lifecycle?.state === "observed" && (identity.lifecycle.lifecycle === "zombie" || identity.lifecycle.lifecycle === "dead");
		processIdentityIsExiting = (identity) => identity?.state === "readable" && identity.lifecycle?.state === "observed" && identity.lifecycle.lifecycle === "exiting";
	})))();
}

// dist/process/LinuxProcessStat.js
var PF_EXITING, PF_KTHREAD, parseLinuxProcessStat;
function init_LinuxProcessStat() {
	return (init_LinuxProcessStat = __esmMin((() => {
		PF_EXITING = 4;
		PF_KTHREAD = 2097152;
		parseLinuxProcessStat = (value) => {
			const commandStart = value.indexOf("(");
			const commandEnd = value.lastIndexOf(")");
			if (commandStart <= 0 || commandEnd <= commandStart) return undefined;
			const pidText = value.slice(0, commandStart).trim();
			if (!/^\d+$/u.test(pidText)) return undefined;
			const pid = Number(pidText);
			if (!Number.isSafeInteger(pid) || pid <= 0) return undefined;
			const fields = value.slice(commandEnd + 1).trim().split(/\s+/u);
			const state = fields[0];
			const parentPidText = fields[1];
			const processGroupIdText = fields[2];
			const sessionIdText = fields[3];
			const startTime = fields[19];
			if (state === undefined || !/^[A-Za-z]$/u.test(state) || parentPidText === undefined || !/^\d+$/u.test(parentPidText) || processGroupIdText === undefined || !/^(?:-1|\d+)$/u.test(processGroupIdText) || sessionIdText === undefined || !/^(?:-1|\d+)$/u.test(sessionIdText) || startTime === undefined || !/^\d+$/u.test(startTime)) return undefined;
			const parentPid = Number(parentPidText);
			const processGroupId = Number(processGroupIdText);
			const sessionId = Number(sessionIdText);
			if (!Number.isSafeInteger(parentPid) || !Number.isSafeInteger(processGroupId) || !Number.isSafeInteger(sessionId)) return undefined;
			const flagsText = fields[6];
			const flags = flagsText !== undefined && /^\d+$/u.test(flagsText) ? Number(flagsText) : Number.NaN;
			const kernelThread = Number.isSafeInteger(flags) ? (flags & PF_KTHREAD) !== 0 : undefined;
			const lifecycle = state === "Z" ? "zombie" : state === "X" || state === "x" ? "dead" : !Number.isSafeInteger(flags) ? undefined : (flags & PF_EXITING) !== 0 ? "exiting" : "non-zombie";
			return {
				pid,
				name: value.slice(commandStart + 1, commandEnd),
				startTime,
				lifecycle,
				parentPid,
				processGroupId,
				sessionId,
				kernelThread
			};
		};
	})))();
}

// dist/process/LinuxProcessStatus.js
var parseLinuxProcessIds, linuxUidMapsDiffer, linuxEnvironmentRestriction;
function init_LinuxProcessStatus() {
	return (init_LinuxProcessStatus = __esmMin((() => {
		parseLinuxProcessIds = (value, row) => {
			let ids;
			for (const line of value.split("\n")) {
				if (!line.startsWith(`${row}:`)) continue;
				if (ids !== undefined) return undefined;
				const match = /^[UG]id:\s+([0-9]+)\s+([0-9]+)\s+([0-9]+)\s+([0-9]+)\s*$/u.exec(line);
				if (match === null) return undefined;
				const [real, effective, saved, filesystem] = match.slice(1).map(Number);
				if (real === undefined || effective === undefined || saved === undefined || filesystem === undefined || [
					real,
					effective,
					saved,
					filesystem
				].some((id) => !Number.isSafeInteger(id) || id < 0)) return undefined;
				ids = [
					real,
					effective,
					saved,
					filesystem
				];
			}
			return ids;
		};
		linuxUidMapsDiffer = (target, caller) => {
			const normalized = (value) => {
				if (value === undefined || value.trim() === "") return undefined;
				const rows = [];
				for (const line of value.trim().split("\n")) {
					const match = /^\s*([0-9]+)\s+([0-9]+)\s+([0-9]+)\s*$/u.exec(line);
					if (match === null) return undefined;
					const numbers = match.slice(1).map(Number);
					if (numbers.some((number) => !Number.isSafeInteger(number))) return undefined;
					rows.push(numbers.join(" "));
				}
				return rows.join("\n");
			};
			const targetMap = normalized(target);
			const callerMap = normalized(caller);
			return targetMap === undefined || callerMap === undefined ? undefined : targetMap !== callerMap;
		};
		linuxEnvironmentRestriction = (facts) => {
			const { uids, gids, procfsOwnerUid, callerUid, callerGid, userNamespaceDiffers } = facts;
			if (callerUid !== undefined && uids.slice(0, 3).some((uid) => uid !== callerUid) || callerGid !== undefined && gids !== undefined && gids.slice(0, 3).some((gid) => gid !== callerGid)) return "credentials";
			if (procfsOwnerUid !== undefined && procfsOwnerUid !== uids[1]) return "non-dumpable";
			return userNamespaceDiffers === true ? "user-namespace" : undefined;
		};
	})))();
}

// dist/process/ProcessCommandIdentity.js
var matchesOwnedProcessCommand;
function init_ProcessCommandIdentity() {
	return (init_ProcessCommandIdentity = __esmMin((() => {
		matchesOwnedProcessCommand = (actual, expected, platform) => {
			const actualCommand = actual.trim();
			const expectedCommand = expected.trim();
			if (actualCommand === expectedCommand || actualCommand.startsWith(`${expectedCommand} `)) return true;
			if (platform !== "darwin") return false;
			const actualExecutable = actualCommand.split(/\s+/u, 1)[0];
			const expectedExecutable = expectedCommand.split(/\s+/u, 1)[0];
			const normalizedActualExecutable = actualExecutable?.startsWith("(") === true && actualExecutable.endsWith(")") ? actualExecutable.slice(1, -1) : actualExecutable;
			return normalizedActualExecutable !== undefined && expectedExecutable !== undefined && basename(normalizedActualExecutable) === basename(expectedExecutable);
		};
	})))();
}

// dist/process/ProcessOwnershipIdentity.js
var launcherIdentityFailure;
function init_ProcessOwnershipIdentity() {
	return (init_ProcessOwnershipIdentity = __esmMin((() => {
		init_ProcessCommandIdentity();
		init_HostPlatform();
		launcherIdentityFailure = (launcher, ownership) => {
			if (launcher.processGroupId !== ownership.processGroupId) return "owned launcher process-group identity did not match";
			if (ownership.expectedParentPid !== undefined && launcher.parentPid !== ownership.expectedParentPid) return "owned launcher parent identity did not match";
			if (ownership.expectedCommand !== undefined) {
				if (launcher.command === undefined) return "owned launcher command identity could not be verified";
				if (!matchesOwnedProcessCommand(launcher.command, ownership.expectedCommand, HOST_PLATFORM.platform)) return `owned launcher command identity did not match (observed=${launcher.command}; expected=${ownership.expectedCommand})`;
			}
			return null;
		};
	})))();
}

// dist/process/ProcessOwnershipProcessTree.js
var liveProcesses, descendantsOf, selectCapturedProcessGroupIds;
function init_ProcessOwnershipProcessTree() {
	return (init_ProcessOwnershipProcessTree = __esmMin((() => {
		init_appendToMapList();
		liveProcesses = (members) => members.filter(({ state }) => !state.startsWith("Z"));
		descendantsOf = (rootPids, processes) => {
			const childrenByParent = new Map();
			for (const process of processes) appendToMapList(childrenByParent, process.parentPid, process);
			const descendants = [];
			const pending = rootPids.flatMap((pid) => childrenByParent.get(pid) ?? []);
			const visited = new Set(rootPids);
			for (const process of pending) {
				if (visited.has(process.pid)) continue;
				visited.add(process.pid);
				descendants.push(process);
				for (const child of childrenByParent.get(process.pid) ?? []) pending.push(child);
			}
			return descendants;
		};
		selectCapturedProcessGroupIds = (rootPid, samples) => {
			const processGroupIds = new Set([rootPid]);
			for (const sample of samples) {
				if (sample.pid === sample.process_group_id) processGroupIds.add(sample.pid);
			}
			return [...processGroupIds];
		};
	})))();
}

// dist/process/packagedDarwinHelper.js
var PackagedDarwinHelperError, findPackagedDarwinHelper;
function init_packagedDarwinHelper() {
	return (init_packagedDarwinHelper = __esmMin((() => {
		PackagedDarwinHelperError = class extends Error {
			path;
			remediation;
			constructor(path, cause, remediation = "Reinstall REA for this host.") {
				super(`Cannot use the packaged macOS helper at ${path}. ${remediation}`, { cause });
				this.path = path;
				this.remediation = remediation;
			}
		};
		findPackagedDarwinHelper = (path) => {
			try {
				const file = statSync(path, { throwIfNoEntry: false });
				if (file === undefined) return undefined;
				if (!file.isFile()) throw new Error("Expected a regular executable file");
				accessSync(path, constants.X_OK);
				return path;
			} catch (cause) {
				throw new PackagedDarwinHelperError(path, cause);
			}
		};
	})))();
}

// dist/domain/utf8HeadExcerpt.js
var utf8HeadExcerpt;
function init_utf8HeadExcerpt() {
	return (init_utf8HeadExcerpt = __esmMin((() => {
		init_excerpt();
		utf8HeadExcerpt = (text, maximumBytes) => {
			if (maximumBytes <= 0) return {
				text: excerptText(""),
				bytes: 0,
				truncated: text.length > 0
			};
			if (text.length * 3 <= maximumBytes) return {
				text: excerptText(text),
				bytes: Buffer.byteLength(text, "utf8"),
				truncated: false
			};
			const { read, written } = new TextEncoder().encodeInto(text, new Uint8Array(maximumBytes));
			return {
				text: excerptText(text.slice(0, read)),
				bytes: written,
				truncated: read < text.length
			};
		};
	})))();
}

// dist/process/DarwinProcessRunTokenReader.js
var removeHelperRootAtExit, responseSchema, identityResponseSchema, packagedHelperPath, sourceFiles, SWIFTC_INTERRUPT, resolveSwiftcCompileTimeoutMs, swiftcCompileTimeoutRecovery, STDERR_EXCERPT_LIMIT, DarwinProcessOwnershipInspectionError, MAX_COMPILER_OUTPUT_BYTES, compilerFailureFacts, compilerOutcomeDescription, compilerInspectionError, waitForCompilation, helperLaunchFailed, createDarwinProcessRunTokenReader;
function init_DarwinProcessRunTokenReader() {
	return (init_DarwinProcessRunTokenReader = __esmMin((() => {
		init_analysisErrorCore();
		init_HostPlatform();
		init_ProcessInspectionCancellation();
		init_ProcessAdmissionError();
		init_packagedDarwinHelper();
		init_providerStartupTimeout();
		init_analysisResourceLimits();
		init_result();
		init_providerCleanupError();
		init_analysisCleanupRelease();
		init_analysisErrorCleanup();
		init_safeJson();
		init_utf8HeadExcerpt();
		init_DarwinHelperCache();
		init_snapshotEnvironment();
		init_ExecFileOutput();
		init_errorMessage();
		removeHelperRootAtExit = (path) => {
			try {
				rmSync(path, {
					recursive: true,
					force: true
				});
			} catch (cause) {
				try {
					writeSync(2, `REA could not remove the Darwin ownership helper root ${path} at exit: ${errorMessage(cause)}\n`);
				} catch {}
			}
		};
		responseSchema = z.strictObject({ results: z.array(z.discriminatedUnion("state", [z.strictObject({
			pid: z.int().positive(),
			state: z.literal("readable"),
			run_id: z.string().optional(),
			reason: z.null().optional()
		}), z.strictObject({
			pid: z.int().positive(),
			state: z.literal("unavailable"),
			run_id: z.union([z.string(), z.null()]).optional(),
			reason: z.string().min(1)
		})])) });
		identityResponseSchema = z.strictObject({ results: z.array(z.discriminatedUnion("state", [
			z.strictObject({
				pid: z.int().positive(),
				state: z.literal("absent"),
				identity: z.null().optional(),
				reason: z.literal("not-in-snapshot")
			}),
			z.strictObject({
				pid: z.int().positive(),
				state: z.literal("readable"),
				identity: z.string().min(1),
				effective_uid: z.int().nonnegative().optional(),
				lifecycle: z.enum(["non-zombie", "zombie"]).optional(),
				relation: z.strictObject({
					state: z.literal("observed"),
					parent_pid: z.int().nonnegative(),
					process_group_id: z.int().nonnegative()
				}).optional(),
				name: z.string().optional(),
				reason: z.null().optional()
			}),
			z.strictObject({
				pid: z.int().positive(),
				state: z.literal("unavailable"),
				identity: z.null().optional(),
				reason: z.string().min(1)
			})
		])) });
		packagedHelperPath = fileURLToPath(new URL("../../bridge/process/rea-process-token-reader", new URL("../process/DarwinProcessRunTokenReader.js", import.meta.url).href));
		sourceFiles = [fileURLToPath(new URL("../../bridge/process/ProcessRunTokenReader.swift", new URL("../process/DarwinProcessRunTokenReader.js", import.meta.url).href)), fileURLToPath(new URL("../../bridge/process/ProcessRunTokenReaderMain.swift", new URL("../process/DarwinProcessRunTokenReader.js", import.meta.url).href))];
		SWIFTC_INTERRUPT = "SIGINT";
		resolveSwiftcCompileTimeoutMs = (options = {}) => {
			if (options.compileTimeoutMs !== undefined) return options.compileTimeoutMs;
			const raw = (options.environment ?? process.env).REA_SWIFTC_COMPILE_TIMEOUT_MS;
			if (raw === undefined) return DEFAULT_SWIFTC_COMPILE_TIMEOUT_MS;
			const parsed = providerStartupTimeoutSchema.safeParse(raw);
			return parsed.success ? parsed.data : DEFAULT_SWIFTC_COMPILE_TIMEOUT_MS;
		};
		swiftcCompileTimeoutRecovery = (timeoutMs) => `The effective REA_SWIFTC_COMPILE_TIMEOUT_MS value is ${String(timeoutMs)} ms (integer range 1..${String(MAX_NODE_TIMER_DELAY_MS)}; omitted default ${String(DEFAULT_SWIFTC_COMPILE_TIMEOUT_MS)} ms). Set it in the environment that starts REA and restart REA; the next ownership-helper compile uses the new value.`;
		STDERR_EXCERPT_LIMIT = 512;
		DarwinProcessOwnershipInspectionError = class DarwinProcessOwnershipInspectionError extends Error {
			#cleanupOwner;
			get cleanupOwner() {
				return this.#cleanupOwner;
			}
			constructor(message, options) {
				const { compilerOutcome, capturedOutput, cleanupFailure, cleanupOwner, origin, cancellation, ...errorOptions } = options ?? {};
				super(message, errorOptions);
				this.name = "DarwinProcessOwnershipInspectionError";
				this.compilerOutcome = compilerOutcome;
				this.capturedOutput = capturedOutput;
				this.#cleanupOwner = cleanupOwner;
				this.cleanupFailure = cleanupFailure;
				this.origin = origin ?? (cancellation === undefined ? "physical" : "cancelled");
				this.cancellation = cancellation;
			}
			compilerOutcome;
			capturedOutput;
			cleanupFailure;
			origin;
			cancellation;
			/** Whether helper preparation failed because its compiler hit its deadline. */
			get compilerTimedOut() {
				return this.compilerOutcome?.outcome === "timed_out";
			}
			/** The compiler deadline and its recovery, when it is known. */
			get compileTimeout() {
				const outcome = this.compilerOutcome;
				if (outcome?.outcome !== "timed_out" || outcome.timeoutMs === undefined) return undefined;
				return {
					timeoutMs: outcome.timeoutMs,
					userMessage: `The macOS process ownership helper compiler reached its REA_SWIFTC_COMPILE_TIMEOUT_MS deadline of ${String(outcome.timeoutMs)} ms.`,
					remediationAction: swiftcCompileTimeoutRecovery(outcome.timeoutMs),
					limit: {
						control_kind: "environment",
						environment: "REA_SWIFTC_COMPILE_TIMEOUT_MS",
						effective_value: outcome.timeoutMs,
						unit: "ms",
						minimum: 1,
						maximum: MAX_NODE_TIMER_DELAY_MS,
						default_value: DEFAULT_SWIFTC_COMPILE_TIMEOUT_MS,
						applies_at: "next_startup"
					}
				};
			}
			/** Preserve the physical preparation failure while following the exact cleanup owner. */
			withCleanupFailure(cleanup, owner) {
				const combined = this.cleanupFailure === undefined || this.cleanupFailure === cleanup ? cleanup : analysisErrorWithCleanupDependencies(this.cleanupFailure, cleanup);
				return new DarwinProcessOwnershipInspectionError(this.message, {
					...Object.hasOwn(this, "cause") ? { cause: this.cause } : {},
					...this.compilerOutcome === undefined ? {} : { compilerOutcome: this.compilerOutcome },
					...this.capturedOutput === undefined ? {} : { capturedOutput: this.capturedOutput },
					cleanupFailure: combined,
					cleanupOwner: owner ?? this.cleanupOwner,
					origin: this.origin,
					...this.cancellation === undefined ? {} : { cancellation: this.cancellation }
				});
			}
		};
		MAX_COMPILER_OUTPUT_BYTES = 8 * 1024;
		compilerFailureFacts = (cause, timeoutMs) => {
			const failure = execFileOutputFailure(cause);
			if (failure === undefined) return undefined;
			const stderr = utf8HeadExcerpt(failure.stderr, MAX_COMPILER_OUTPUT_BYTES);
			const stdout = utf8HeadExcerpt(failure.stdout, MAX_COMPILER_OUTPUT_BYTES);
			const outcome = failure.code === "ETIMEDOUT" ? "timed_out" : typeof failure.code === "number" ? "exited" : failure.signal !== null ? "signaled" : failure.code === "ENOENT" ? "spawn_failed" : "failed";
			return {
				outcome: {
					outcome,
					code: failure.code,
					signal: failure.signal,
					stderr: stderr.text,
					...failure.stderrBytes === undefined ? {} : { stderrBytes: failure.stderrBytes },
					stderrTruncated: stderr.truncated,
					outputTruncated: failure.outputTruncated,
					killed: failure.killed,
					...outcome === "timed_out" ? { timeoutMs } : {}
				},
				capturedOutput: {
					...execFileFailureCapturedOutput(failure),
					stdout: stdout.text,
					stderr: stderr.text,
					truncated: stdout.truncated || stderr.truncated || failure.outputTruncated
				}
			};
		};
		compilerOutcomeDescription = (outcome, fallbackCode) => {
			if (outcome === undefined) return `compiler result: ${String(fallbackCode)}`;
			if (outcome.outcome === "exited") return `compiler result: exit code ${String(outcome.code)}`;
			if (outcome.outcome === "timed_out") {
				if (outcome.timeoutMs === undefined) return "compiler result: timed out. The effective REA_SWIFTC_COMPILE_TIMEOUT_MS value was not reported.";
				return `compiler result: timed out after ${String(outcome.timeoutMs)} ms. ${swiftcCompileTimeoutRecovery(outcome.timeoutMs)}`;
			}
			if (outcome.outcome === "signaled") return `compiler result: stopped by signal ${outcome.signal ?? "an unknown signal"}`;
			return `compiler result: ${String(outcome.code)}`;
		};
		compilerInspectionError = (cause, timeoutMs, compiler) => {
			const facts = compilerFailureFacts(cause, timeoutMs);
			const outcome = facts?.outcome;
			const code = outcome?.code ?? "unknown";
			const description = compilerOutcomeDescription(outcome, code);
			const launcher = compiler.kind === "xcrun" ? "xcrun" : "the selected Swift compiler (REA_DARWIN_SWIFTC_PATH)";
			const prefix = code === "ENOENT" ? `macOS process ownership inspection requires the Apple Swift compiler via ${launcher}` : `macOS process ownership helper compilation failed via ${launcher}`;
			const stderr = utf8HeadExcerpt(outcome?.stderr ?? "", STDERR_EXCERPT_LIMIT);
			const diagnostics = stderr.text.trim();
			const truncated = stderr.truncated || outcome?.stderrTruncated === true || outcome?.outputTruncated === true;
			const truncationNote = !truncated ? "" : stderr.truncated ? `… [diagnostics truncated at ${String(STDERR_EXCERPT_LIMIT)} bytes; this release has no runtime override]` : "… [diagnostics truncated; this release has no runtime override]";
			const suffix = diagnostics ? `: ${diagnostics}${truncationNote}` : outcome === undefined ? `: ${errorMessage(cause)}` : ": no compiler diagnostics were captured";
			return new DarwinProcessOwnershipInspectionError(`${prefix} (${description})${suffix}`, {
				cause,
				...facts === undefined ? {} : {
					compilerOutcome: facts.outcome,
					capturedOutput: facts.capturedOutput
				}
			});
		};
		waitForCompilation = async (operation, signal) => {
			if (signal === undefined) return {
				kind: "completed",
				result: await operation.promise
			};
			return new Promise((resolve) => {
				let completed = false;
				const finish = (outcome) => {
					if (completed) return;
					completed = true;
					subscription[Symbol.dispose]();
					resolve(outcome);
				};
				const onAbort = () => {
					if (operation.primaryFailure !== undefined) return;
					finish({
						kind: "cancelled",
						reason: signal.reason
					});
				};
				const subscription = addAbortListener(signal, onAbort);
				void operation.promise.then((result) => finish({
					kind: "completed",
					result
				}));
				if (signal.aborted) onAbort();
			});
		};
		helperLaunchFailed = (cause) => {
			const failure = execFileOutputFailure(cause);
			const code = failure?.code ?? (cause instanceof Error && "code" in cause ? cause.code : undefined);
			return [
				"EACCES",
				"EPERM",
				"ENOEXEC",
				"ENOENT"
			].includes(String(code)) || failure?.signal === "SIGKILL" && !failure.killed;
		};
		createDarwinProcessRunTokenReader = (options = {}) => {
			const compiler = options.compiler ?? {
				kind: "xcrun",
				executable: "/usr/bin/xcrun"
			};
			const environment = snapshotEnvironment(options.environment ?? process.env, HOST_PLATFORM.platform);
			const compilerTimeoutMs = resolveSwiftcCompileTimeoutMs({
				...options,
				environment
			});
			const moduleCachePath = options.moduleCachePath ?? "";
			const helperCache = options.helperCacheDirectory === undefined || compiler.kind !== "xcrun" ? undefined : createDarwinHelperCache({
				directory: options.helperCacheDirectory,
				sources: sourceFiles,
				xcrun: compiler.executable,
				environment
			});
			let root;
			let executable;
			let sharedExecutable;
			let perRunExecutable;
			let bypassCache = false;
			let compilation;
			let closePromise;
			let closed = false;
			let exitCleanupInstalled = false;
			const activeCommands = new Set();
			const trackCommand = (pending) => {
				activeCommands.add(pending);
				return pending.finally(() => {
					activeCommands.delete(pending);
				});
			};
			const cleanupAtExit = () => {
				if (root !== undefined) removeHelperRootAtExit(root.path);
			};
			const cleanupRoot = (target) => {
				target.cleanupPromise ??= Promise.resolve().then(async () => {
					try {
						await rm(target.path, {
							recursive: true,
							force: true
						});
					} catch (cause) {
						const failure = new ProviderCleanupError("process-ownership", [target.path], { reason: "The Darwin ownership helper root remains owned until removal succeeds." }, {
							cause,
							operation: "prepare_owned_process"
						});
						throw (target.cleanupRelease ??= new AnalysisCleanupRelease()).bind(failure);
					}
					target.cleanupRelease?.confirm();
					target.cleanupRelease = undefined;
					if (root !== target) return;
					root = undefined;
					executable = undefined;
					if (exitCleanupInstalled) process.removeListener("exit", cleanupAtExit);
					exitCleanupInstalled = false;
				}).catch((cause) => {
					target.cleanupPromise = undefined;
					throw cause;
				});
				return target.cleanupPromise;
			};
			const cleanupFailedCompilationRoot = async (target, primaryFailure) => {
				try {
					await target.close();
				} catch (cleanup) {
					if (!(cleanup instanceof ProviderCleanupError)) throw cleanup;
					const cause = primaryFailure === undefined ? cleanup : primaryFailure.cause;
					const primary = cause instanceof DarwinProcessOwnershipInspectionError ? cause : new DarwinProcessOwnershipInspectionError(primaryFailure === undefined ? "Darwin process ownership helper root cleanup retry failed" : "Darwin process ownership helper preparation failed", {
						cause,
						...cause instanceof ProcessOwnershipInspectionCancelled ? { cancellation: { reason: cause.reason } } : {}
					});
					throw primary.withCleanupFailure(cleanup, target);
				}
			};
			const assertCompilationActive = (signal) => {
				if (signal.aborted || closed) throw new ProcessOwnershipInspectionCancelled(signal.reason);
			};
			const selectedPackageHelper = () => options.compiler === undefined && moduleCachePath === "" ? findPackagedDarwinHelper(packagedHelperPath) : undefined;
			const validateCompilerSelection = () => {
				if (compiler.kind === "swiftc" && (!isAbsolute(compiler.executable) || !isAbsolute(compiler.sdkRoot))) {
					throw new DarwinProcessOwnershipInspectionError("Direct Darwin helper compilation requires absolute REA_DARWIN_SWIFTC_PATH and SDKROOT paths selecting a compatible installed Swift compiler and macOS SDK.");
				}
			};
			const checkToolchain = async (signal) => {
				validateCompilerSelection();
				try {
					const { compilerPath, sdkPath } = compiler.kind === "xcrun" ? await resolveDarwinToolchain({
						xcrun: compiler.executable,
						environment
					}, signal) : {
						compilerPath: compiler.executable,
						sdkPath: compiler.sdkRoot
					};
					await access(compilerPath, constants.X_OK);
					if (!(await stat(compilerPath)).isFile() || !(await stat(sdkPath)).isDirectory()) throw new Error("Expected a Swift compiler executable and macOS SDK directory.");
					assertProcessOwnershipInspectionActive(signal);
				} catch (cause) {
					rethrowProcessOwnershipInspectionFailure(cause);
					const failure = execFileOutputFailure(cause);
					throw new DarwinProcessOwnershipInspectionError(`Could not locate the Swift compiler and macOS SDK for process ownership inspection: ${errorMessage(cause)}`, {
						cause,
						origin: "physical",
						...failure === undefined ? {} : { capturedOutput: execFileFailureCapturedOutput(failure) },
						...signal?.aborted === true ? { cancellation: { reason: signal.reason } } : {}
					});
				}
			};
			/** Inspect the selected prerequisite without compiling or installing anything. */
			const checkPrerequisites = async (signal) => {
				if (closed) throw new ProcessAdmissionError("reader_closed");
				assertProcessOwnershipInspectionActive(signal);
				if (executable !== undefined || selectedPackageHelper() !== undefined) return;
				await trackCommand(checkToolchain(signal));
			};
			const runCompilation = async (operation) => {
				const signal = operation.controller.signal;
				let operationRoot;
				try {
					assertCompilationActive(signal);
					const packaged = selectedPackageHelper();
					if (packaged !== undefined) {
						executable = packaged;
						return packaged;
					}
					validateCompilerSelection();
					const cached = bypassCache ? undefined : await helperCache?.lookup(signal);
					assertCompilationActive(signal);
					if (cached?.kind === "hit") {
						sharedExecutable = cached.executable;
						executable = cached.executable;
						return cached.executable;
					}
					const allocatedRoot = {
						path: await mkdtemp(join(tmpdir(), "rea-process-token-")),
						close: () => cleanupRoot(allocatedRoot)
					};
					operationRoot = allocatedRoot;
					root = allocatedRoot;
					process.once("exit", cleanupAtExit);
					exitCleanupInstalled = true;
					assertCompilationActive(signal);
					const output = join(operationRoot.path, "reader");
					const compilerTemporary = join(operationRoot.path, "tmp");
					await mkdir(compilerTemporary);
					const compilerEnvironment = {
						...environment,
						TMPDIR: compilerTemporary
					};
					const compilerArguments = compiler.kind === "xcrun" ? ["swiftc"] : ["-sdk", compiler.sdkRoot];
					if (compiler.kind === "swiftc") compilerEnvironment.SDKROOT = compiler.sdkRoot;
					if (moduleCachePath === "") {
						delete compilerEnvironment.CLANG_MODULE_CACHE_PATH;
					} else {
						await mkdir(moduleCachePath, { recursive: true });
						compilerArguments.push("-module-cache-path", moduleCachePath);
						compilerEnvironment.CLANG_MODULE_CACHE_PATH = moduleCachePath;
					}
					compilerArguments.push(...sourceFiles, "-o", output);
					try {
						await execFileOutput(compiler.executable, compilerArguments, {
							timeout: compilerTimeoutMs,
							maxBuffer: 1024 * 1024,
							signal,
							stopSignal: SWIFTC_INTERRUPT,
							lifetimePipe: true,
							env: compilerEnvironment
						});
					} catch (cause) {
						rethrowProcessOwnershipInspectionFailure(cause);
						throw compilerInspectionError(cause, compilerTimeoutMs, compiler);
					}
					assertCompilationActive(signal);
					const shared = cached?.kind === "miss" ? await helperCache?.publish(cached.key, output, signal) : undefined;
					assertCompilationActive(signal);
					perRunExecutable = output;
					sharedExecutable = shared;
					executable = shared ?? output;
					return executable;
				} catch (cause) {
					operation.primaryFailure = { cause };
					if (operationRoot !== undefined) {
						await cleanupFailedCompilationRoot(operationRoot, operation.primaryFailure);
					}
					throw cause;
				}
			};
			const beginCompilation = () => {
				const controller = new AbortController();
				const operation = {
					controller,
					promise: Promise.resolve().then(() => runCompilation(operation)).then(ok, err).finally(() => {
						operation.settled = true;
						if (compilation === operation) compilation = undefined;
					}),
					waiters: 0,
					aborting: false,
					settled: false
				};
				compilation = operation;
				return operation;
			};
			const compile = async (signal) => {
				if (closed) throw new ProcessAdmissionError("reader_closed");
				assertProcessOwnershipInspectionActive(signal);
				while (true) {
					if (closed) throw new ProcessAdmissionError("reader_closed");
					assertProcessOwnershipInspectionActive(signal);
					if (executable !== undefined) return executable;
					if (compilation === undefined && root !== undefined) {
						await cleanupFailedCompilationRoot(root);
						continue;
					}
					let operation = compilation;
					if (operation?.aborting === true) {
						const waited = await waitForCompilation(operation, signal);
						if (waited.kind === "cancelled") throw new ProcessOwnershipInspectionCancelled(waited.reason);
						if (!waited.result.ok) {
							const failure = waited.result.error;
							if (failure instanceof DarwinProcessOwnershipInspectionError && failure.cleanupFailure !== undefined || !isProcessOwnershipInspectionCancellation(operation.primaryFailure?.cause)) throw failure;
						}
						continue;
					}
					operation ??= beginCompilation();
					operation.waiters += 1;
					const waited = await waitForCompilation(operation, signal);
					operation.waiters -= 1;
					if (operation.waiters === 0 && !operation.settled && !operation.aborting) {
						operation.aborting = true;
						operation.controller.abort(OwnerCancellation.noLongerNeeded);
						const finalized = await operation.promise;
						if (waited.kind === "cancelled" && !finalized.ok && finalized.error instanceof DarwinProcessOwnershipInspectionError && finalized.error.cleanupFailure !== undefined) {
							throw new DarwinProcessOwnershipInspectionError("Darwin process ownership helper preparation was cancelled", {
								cause: waited.reason,
								cancellation: { reason: waited.reason },
								cleanupFailure: finalized.error.cleanupFailure,
								cleanupOwner: finalized.error.cleanupOwner
							});
						}
					}
					if (waited.kind === "cancelled") throw new ProcessOwnershipInspectionCancelled(waited.reason);
					if (!waited.result.ok) throw waited.result.error;
					return waited.result.value;
				}
			};
			const runHelper = (arguments_, signal) => {
				if (closed) return Promise.reject(new ProcessAdmissionError("reader_closed"));
				const execute = async (binary) => {
					if (closed) throw new ProcessOwnershipInspectionCancelled(OwnerCancellation.ownerClosed);
					const { stdout } = await execFileOutput(binary, arguments_, {
						env: environment,
						timeout: 15e3,
						stopSignal: "SIGTERM",
						...signal === undefined ? {} : { signal }
					});
					assertProcessOwnershipInspectionActive(signal);
					return stdout;
				};
				const pending = (async () => {
					const binary = await compile(signal);
					const usedShared = binary === sharedExecutable;
					try {
						return await execute(binary);
					} catch (cause) {
						if (binary === packagedHelperPath && helperLaunchFailed(cause)) throw new PackagedDarwinHelperError(binary, cause);
						if (!usedShared || !helperLaunchFailed(cause)) throw cause;
						bypassCache = true;
						sharedExecutable = undefined;
						if (executable === binary) executable = perRunExecutable;
						return execute(await compile(signal));
					}
				})();
				return trackCommand(pending);
			};
			const read = async (processes, signal) => {
				assertProcessOwnershipInspectionActive(signal);
				if (processes.length === 0) return new Map();
				const pids = processes.map(({ pid }) => String(pid));
				const stdout = await runHelper(pids, signal);
				const decoded = safeParseJson(stdout);
				if (!decoded.ok) throw new ProcessAdmissionError("token_json_invalid", { parser: decoded.error }, { cause: decoded.cause });
				const parsed = responseSchema.safeParse(decoded.value);
				if (!parsed.success) throw new ProcessAdmissionError("token_response_invalid", undefined, { cause: parsed.error });
				const requested = new Set(processes.map(({ pid }) => pid));
				const observations = new Map();
				for (const result of parsed.data.results) {
					if (!requested.has(result.pid) || observations.has(result.pid)) throw new ProcessAdmissionError("token_pid_set");
					observations.set(result.pid, result.state === "readable" ? {
						state: "readable",
						runId: result.run_id
					} : {
						state: "unavailable",
						reason: result.reason ?? "process token observation is unavailable"
					});
				}
				if (observations.size !== requested.size) throw new ProcessAdmissionError("token_pid_incomplete");
				return observations;
			};
			const identities = async (processes, signal) => {
				if (processes.length === 0) return new Map();
				const pids = processes.map(({ pid }) => String(pid));
				const stdout = await runHelper(["--identities", ...pids], signal);
				const decoded = safeParseJson(stdout);
				if (!decoded.ok) throw new ProcessAdmissionError("identity_json_invalid", { parser: decoded.error }, { cause: decoded.cause });
				const parsed = identityResponseSchema.safeParse(decoded.value);
				if (!parsed.success) throw new ProcessAdmissionError("identity_response_invalid", undefined, { cause: parsed.error });
				const requested = new Set(processes.map(({ pid }) => pid));
				const observations = new Map();
				for (const result of parsed.data.results) {
					if (!requested.has(result.pid) || observations.has(result.pid)) throw new ProcessAdmissionError("identity_pid_set");
					observations.set(result.pid, result.state === "readable" ? {
						state: "readable",
						identity: result.identity,
						...result.effective_uid === undefined ? {} : { effectiveUid: result.effective_uid },
						...result.lifecycle === undefined ? {} : { lifecycle: {
							state: "observed",
							lifecycle: result.lifecycle
						} },
						...result.relation === undefined ? {} : { relation: {
							state: "observed",
							parentPid: result.relation.parent_pid,
							processGroupId: result.relation.process_group_id
						} },
						...result.name === undefined || result.name === "" ? {} : { name: result.name }
					} : result.state === "absent" ? {
						state: "absent",
						reason: result.reason
					} : {
						state: "unavailable",
						reason: result.reason
					});
				}
				if (observations.size !== requested.size) throw new ProcessAdmissionError("identity_pid_incomplete");
				return observations;
			};
			const close = () => {
				if (closePromise !== undefined) return closePromise;
				closed = true;
				const pendingClose = (async () => {
					const operation = compilation;
					if (operation !== undefined && !operation.settled) {
						operation.aborting = true;
						operation.controller.abort(OwnerCancellation.ownerClosed);
						await operation.promise;
					}
					await Promise.allSettled(activeCommands);
					const [rootCleanup, cacheCleanup] = await Promise.allSettled([root?.close(), helperCache?.close()]);
					if (rootCleanup.status === "rejected" && cacheCleanup.status === "rejected" && rootCleanup.reason instanceof ProviderCleanupError && cacheCleanup.reason instanceof ProviderCleanupError) throw analysisErrorWithCleanupDependencies(rootCleanup.reason, cacheCleanup.reason);
					if (rootCleanup.status === "rejected") throw rootCleanup.reason;
					if (cacheCleanup.status === "rejected") throw cacheCleanup.reason;
				})().catch((cause) => {
					if (closePromise === pendingClose) closePromise = undefined;
					throw cause;
				});
				closePromise = pendingClose;
				return closePromise;
			};
			return {
				read,
				identities,
				checkPrerequisites,
				prepare: compile,
				close
			};
		};
	})))();
}

// dist/process/ProcessRunTokenObservations.js
/** Read only ownership tokens, using per-process fallback for missing batch rows. */
async function* readProcessRunTokens(host, processes, signal) {
	assertProcessOwnershipInspectionActive(signal);
	if (processes.length === 0) return;
	let batch;
	let batchFailure;
	if (host.runTokens !== undefined) {
		try {
			batch = signal === undefined ? await host.runTokens(processes) : await host.runTokens(processes, signal);
		} catch (cause) {
			rethrowInspectionFailure(cause);
			batchFailure = errorMessage(cause);
		}
	}
	for (const process of processes) {
		assertProcessOwnershipInspectionActive(signal);
		let observation = batch?.get(process.pid);
		if (observation === undefined) {
			observation = await readProcessRunToken(host, process.pid, signal);
			if (observation.state === "unavailable" && batchFailure !== undefined) observation = {
				...observation,
				reason: `${observation.reason}; run-token batch failed: ${batchFailure}`
			};
		}
		assertProcessOwnershipInspectionActive(signal);
		yield {
			process,
			observation
		};
	}
}
var rethrowInspectionFailure, ProcessRunTokenReadError, processRunIdFromEnvironment, readProcessRunToken, readRunTokenCarriers;
function init_ProcessRunTokenObservations() {
	return (init_ProcessRunTokenObservations = __esmMin((() => {
		init_packagedDarwinHelper();
		init_reportedSystemCode();
		init_DarwinProcessRunTokenReader();
		init_ProcessInspectionCancellation();
		init_ProcessOwnershipProcessTree();
		init_errorMessage();
		rethrowInspectionFailure = (cause) => {
			if (cause instanceof PackagedDarwinHelperError) throw cause;
			if (cause instanceof DarwinProcessOwnershipInspectionError && (cause.cleanupOwner !== undefined || cause.cleanupFailure !== undefined)) throw cause;
			rethrowProcessOwnershipInspectionFailure(cause);
		};
		ProcessRunTokenReadError = class extends Error {
			pid;
			availability;
			reason;
			_tag = "ProcessRunTokenReadError";
			constructor(pid, availability, reason) {
				super(`Run token for PID ${String(pid)}: ${reason}`);
				this.pid = pid;
				this.availability = availability;
				this.reason = reason;
				this.name = "ProcessRunTokenReadError";
			}
		};
		processRunIdFromEnvironment = (environment) => Object.hasOwn(environment, "REA_PROCESS_RUN_ID") ? environment.REA_PROCESS_RUN_ID : undefined;
		readProcessRunToken = async (host, pid, signal) => {
			assertProcessOwnershipInspectionActive(signal);
			try {
				const environment = signal === undefined ? await host.environment(pid) : await host.environment(pid, signal);
				assertProcessOwnershipInspectionActive(signal);
				return {
					state: "readable",
					runId: processRunIdFromEnvironment(environment)
				};
			} catch (cause) {
				rethrowInspectionFailure(cause);
				const code = systemCodeFromError(cause);
				return {
					state: "unavailable",
					...code === undefined ? {} : { code },
					reason: errorMessage(cause)
				};
			}
		};
		readRunTokenCarriers = async (host, runId, signal) => {
			const carriers = [];
			const processes = liveProcesses(signal === undefined ? await host.listProcesses() : await host.listProcesses(signal));
			for await (const { process, observation } of readProcessRunTokens(host, processes, signal)) if (observation.state === "readable" && observation.runId === runId) carriers.push(process);
			return carriers;
		};
	})))();
}

// dist/process/ProcessOwnershipObservation.js
var ProcessTableInspectionError, observeOwnedProcessGroups, observeOwnedProcessLineage, observeNativeOwnedProcessLineage, classifyIdentitylessLineageRefresh, processWithNativeRelation, lineageTokenMismatchReason, unavailableLineage, parseProcessEnvironment, identityFact, readIdentityFacts, readNativeProcessIdentityMap, settleExitingProcessIdentities, settleVanishedTokenFacts, readProcessOwnershipFacts, TOKEN_READ_RETRY_ATTEMPTS, TOKEN_READ_RETRY_DELAY_MS, reobserveUnavailableTokenFacts, procfsEntryVanished, createSystemProcessOwnershipHost, systemProcessOwnershipHost, observeProcessStartIdentity, liveProcessIdentity, observeProcessStartIdentityExit, signalProcessWithStartIdentity, LINUX_PROCESS_OWNERSHIP_REMEDIATION, LinuxOwnedProcessPrerequisiteError, DARWIN_PROCESS_OWNERSHIP_REMEDIATION, processOwnershipAdmissionRecovery, prepareProcessOwnershipInspection, processIsGone;
function init_ProcessOwnershipObservation() {
	return (init_ProcessOwnershipObservation = __esmMin((() => {
		init_ProcessInspectionFile();
		init_HostPlatform();
		init_systemPs();
		init_ProcessInspectionCancellation();
		init_ProcessAdmissionError();
		init_ProcessLifecycle();
		init_LinuxProcessStat();
		init_LinuxProcessStatus();
		init_analysisErrorCore();
		init_ProcessOwnershipIdentity();
		init_ProcessOwnershipProcessTree();
		init_ExecFileOutput();
		init_launchFailure();
		init_DarwinProcessRunTokenReader();
		init_DarwinHelperCache();
		init_ProcessRunTokenObservations();
		init_errorMessage();
		ProcessTableInspectionError = class extends Error {
			_tag = "ProcessTableInspectionError";
			inspection;
			constructor(command, arguments_, cause) {
				const reason = errorMessage(cause);
				super(`${command} process-table inspection failed: ${reason}`, { cause });
				this.name = "ProcessTableInspectionError";
				const code = cause instanceof Error && "code" in cause ? cause.code : undefined;
				const syscall = cause instanceof Error && "syscall" in cause ? cause.syscall : undefined;
				this.inspection = {
					capability: "process_table",
					command,
					arguments: [...arguments_],
					system_code: typeof code === "string" || typeof code === "number" && Number.isSafeInteger(code) ? code : null,
					syscall: typeof syscall === "string" ? syscall : null,
					reason,
					remediation_action: `Ensure ${command} is available and the host context permits it to execute and read the process table. Review the reported retained resources; cleanup remains unverified until the owning runtime confirms release.`
				};
			}
		};
		observeOwnedProcessGroups = async (runId, processGroupIds, host = systemProcessOwnershipHost, signal, evidenceOwner) => {
			assertProcessOwnershipInspectionActive(signal);
			const groupIds = [...new Set(processGroupIds)];
			if (groupIds.length === 0) return new Map();
			let processes;
			try {
				processes = liveProcesses(await host.listProcesses(signal));
			} catch (cause) {
				rethrowInspectionFailure(cause);
				const failure = {
					state: "unverifiable",
					reason: `process group could not be inspected: ${errorMessage(cause)}`
				};
				return new Map(groupIds.map((groupId) => [groupId, failure]));
			}
			assertProcessOwnershipInspectionActive(signal);
			if (host.processIdentities !== undefined) {
				const observationRows = evidenceOwner?.rowsForObservation(processes) ?? processes;
				const retainedPids = new Set(evidenceOwner?.candidates.map(({ pid }) => pid) ?? []);
				const firstIdentities = await readNativeProcessIdentityMap(observationRows, host, signal);
				const groupIdSet = new Set(groupIds);
				const candidateProcesses = observationRows.filter((process) => {
					if (retainedPids.has(process.pid)) return true;
					const identity = firstIdentities.get(process.pid);
					if (identity?.state === "readable") {
						if (processIdentityHasExited(identity)) return false;
						if (identity.relation?.state === "observed" && groupIdSet.has(identity.relation.processGroupId)) return true;
						return groupIdSet.has(process.processGroupId);
					}
					return groupIdSet.has(process.processGroupId);
				});
				const facts = await readProcessOwnershipFacts(candidateProcesses, host, signal, { identityBefore: firstIdentities });
				evidenceOwner?.reconcile(facts, {
					runId,
					listedRows: processes.length,
					listedPids: new Set(processes.map(({ pid }) => pid)),
					leaderPid: -1,
					processGroupIds: groupIdSet,
					scopeFacts: facts
				});
				const observations = new Map(groupIds.map((groupId) => [groupId, { state: "empty" }]));
				for (const fact of facts) {
					if (processIdentityHasExited(fact.identityAfter)) continue;
					if (groupIdSet.has(fact.process.processGroupId) && (fact.identityBefore.state !== "readable" || fact.identityBefore.relation?.state !== "observed")) observations.set(fact.process.processGroupId, {
						state: "unverifiable",
						reason: "native process-group membership could not be verified"
					});
					const nativeGroupId = fact.identityAfter.state === "readable" && fact.identityAfter.relation?.state === "observed" ? fact.identityAfter.relation.processGroupId : undefined;
					const matchedGroupId = nativeGroupId !== undefined ? groupIdSet.has(nativeGroupId) ? nativeGroupId : undefined : groupIdSet.has(fact.process.processGroupId) ? fact.process.processGroupId : undefined;
					if (matchedGroupId !== undefined) {
						const groupId = matchedGroupId;
						if (observations.get(groupId)?.state === "unverifiable") continue;
						if (fact.state !== "same-generation" || fact.identityAfter.state !== "readable" || nativeGroupId !== groupId) {
							observations.set(groupId, {
								state: "unverifiable",
								reason: `native process-group membership could not be revalidated for PID ${String(fact.process.pid)}`
							});
							continue;
						}
						if (fact.token.state !== "readable" || fact.token.runId !== runId) {
							observations.set(groupId, {
								state: "unverifiable",
								reason: fact.token.state === "unavailable" ? `process ownership could not be revalidated for PID ${String(fact.process.pid)}: ${fact.token.reason}` : "process ownership did not match"
							});
							continue;
						}
						observations.set(groupId, { state: "alive" });
					}
				}
				assertProcessOwnershipInspectionActive(signal);
				return observations;
			}
			const membersByGroup = new Map(groupIds.map((groupId) => [groupId, []]));
			for (const process of processes) membersByGroup.get(process.processGroupId)?.push(process);
			const observations = new Map(groupIds.map((groupId) => [groupId, (membersByGroup.get(groupId)?.length ?? 0) > 0 ? { state: "alive" } : { state: "empty" }]));
			const liveMembers = groupIds.flatMap((groupId) => membersByGroup.get(groupId) ?? []);
			const pendingGroups = new Set(groupIds.filter((groupId) => (membersByGroup.get(groupId)?.length ?? 0) > 0));
			for await (const { process: member, observation } of readProcessRunTokens(host, liveMembers, signal)) {
				if (!pendingGroups.has(member.processGroupId)) continue;
				if (observation.state === "readable") {
					if (observation.runId !== runId) {
						observations.set(member.processGroupId, {
							state: "unverifiable",
							reason: "process ownership did not match"
						});
						pendingGroups.delete(member.processGroupId);
					}
				} else {
					const gone = await processIsGone(host, member.pid, signal);
					assertProcessOwnershipInspectionActive(signal);
					if (!gone) {
						observations.set(member.processGroupId, {
							state: "unverifiable",
							reason: `process ownership could not be revalidated for PID ${member.pid}: ${observation.reason}`
						});
						pendingGroups.delete(member.processGroupId);
					}
				}
				if (pendingGroups.size === 0) break;
			}
			assertProcessOwnershipInspectionActive(signal);
			return observations;
		};
		observeOwnedProcessLineage = async (ownership, host = systemProcessOwnershipHost) => {
			let processes;
			try {
				processes = liveProcesses(await host.listProcesses());
			} catch (cause) {
				rethrowInspectionFailure(cause);
				return unavailableLineage(ownership, `process table could not be inspected: ${errorMessage(cause)}`);
			}
			if (host.processIdentities !== undefined) return observeNativeOwnedProcessLineage(ownership, processes, host);
			const launcher = processes.find(({ pid }) => pid === ownership.leaderPid);
			if (launcher === undefined) return unavailableLineage(ownership, "owned launcher is not live");
			const identityFailure = launcherIdentityFailure(launcher, ownership);
			if (identityFailure !== null) return unavailableLineage(ownership, identityFailure);
			const descendants = descendantsOf([launcher.pid], processes);
			const verifiedDescendants = [];
			const initialTree = new Set(descendants.map(({ pid }) => pid));
			const initialRelations = new Map();
			const examinedRefresh = new Map();
			for (const process of processes) {
				if (process.pid === launcher.pid) continue;
				const relation = {
					parentPid: process.parentPid,
					processGroupId: process.processGroupId,
					inTree: initialTree.has(process.pid),
					tokenChecked: false,
					descendant: undefined
				};
				initialRelations.set(process.pid, relation);
				examinedRefresh.set(process.pid, relation);
			}
			let refreshDescendants = [];
			let suppressedRefreshPids = new Set();
			let latestRefreshPids;
			for await (const { process: member, observation } of readProcessRunTokens(host, [launcher, ...descendants])) {
				if (observation.state === "readable") {
					if (observation.runId !== ownership.runId) return unavailableLineage(ownership, lineageTokenMismatchReason(member.pid, observation.runId));
					if (member.pid !== launcher.pid) verifiedDescendants.push(member);
					const seeded = examinedRefresh.get(member.pid);
					if (seeded !== undefined) examinedRefresh.set(member.pid, {
						...seeded,
						tokenChecked: true
					});
				} else {
					let refreshed;
					try {
						refreshed = liveProcesses(await host.listProcesses());
					} catch (cause) {
						rethrowInspectionFailure(cause);
						void cause;
						return unavailableLineage(ownership, `process ownership could not be revalidated for PID ${member.pid}: ${observation.reason}`);
					}
					if (refreshed.some((process) => process.pid === member.pid)) return unavailableLineage(ownership, `process ownership could not be revalidated for PID ${member.pid}: ${observation.reason}`);
					if (member.pid === launcher.pid) return unavailableLineage(ownership, "owned launcher exited during lineage validation");
					const classified = await classifyIdentitylessLineageRefresh(ownership, launcher.pid, refreshed, host, examinedRefresh, initialRelations);
					if (classified.status === "unavailable") return unavailableLineage(ownership, classified.reason);
					refreshDescendants = classified.descendants;
					suppressedRefreshPids = new Set(classified.suppressedPids);
					latestRefreshPids = new Set(refreshed.map(({ pid }) => pid));
				}
			}
			const refreshDescendantPids = new Set(refreshDescendants.map(({ pid }) => pid));
			return {
				status: "verified",
				observedAt: new Date().toISOString(),
				lineage: {
					runId: ownership.runId,
					launcherPid: launcher.pid,
					launcherParentPid: launcher.parentPid,
					processGroupId: launcher.processGroupId,
					descendants: [...verifiedDescendants.filter(({ pid }) => (latestRefreshPids === undefined || latestRefreshPids.has(pid)) && !suppressedRefreshPids.has(pid) && !refreshDescendantPids.has(pid)), ...refreshDescendants].sort((left, right) => left.pid - right.pid).map(({ pid, parentPid, processGroupId }) => ({
						pid,
						parentPid,
						processGroupId
					}))
				}
			};
		};
		observeNativeOwnedProcessLineage = async (ownership, processes, host) => {
			const initialIdentities = await readNativeProcessIdentityMap(processes, host);
			const launcher = processes.find(({ pid }) => pid === ownership.leaderPid);
			const launcherIdentity = launcher === undefined ? undefined : initialIdentities.get(launcher.pid);
			const nativeLauncher = launcher !== undefined && launcherIdentity?.state === "readable" && !processIdentityHasExited(launcherIdentity) ? processWithNativeRelation(launcher, launcherIdentity) : undefined;
			const identityFailure = nativeLauncher === undefined ? null : launcherIdentityFailure(nativeLauncher, ownership);
			const candidateProcesses = processes.map((process) => {
				const identity = initialIdentities.get(process.pid);
				const nativeProcess = identity?.state === "readable" ? processWithNativeRelation(process, identity) : undefined;
				return nativeProcess ?? process;
			});
			const descendants = descendantsOf([ownership.leaderPid], candidateProcesses);
			const lineageRows = [...launcher === undefined ? [] : [launcher], ...descendants];
			const nativeExitedPids = new Set(processes.filter(({ pid }) => processIdentityHasExited(initialIdentities.get(pid))).map(({ pid }) => pid));
			const candidates = lineageRows.filter(({ pid }) => !nativeExitedPids.has(pid));
			const facts = await readProcessOwnershipFacts(candidates, host, undefined, { identityBefore: initialIdentities });
			ownership.evidenceOwner?.reconcile(facts, {
				runId: ownership.runId,
				listedRows: processes.length,
				listedPids: new Set(processes.map(({ pid }) => pid)),
				leaderPid: ownership.leaderPid,
				processGroupIds: new Set([ownership.processGroupId, ...ownership.sampledProcessGroupIds ?? []]),
				allowCapturedScope: identityFailure === null,
				nativeExitedPids,
				unverifiedLineageRelations: new Map(lineageRows.map(({ pid, parentPid, processGroupId }) => [pid, {
					parentPid,
					processGroupId
				}]))
			});
			if (launcher === undefined) return unavailableLineage(ownership, "owned launcher is not live");
			if (launcherIdentity?.state === "absent") return unavailableLineage(ownership, "owned launcher is not live");
			if (launcherIdentity?.state !== "readable") return unavailableLineage(ownership, `owned launcher identity could not be read: ${launcherIdentity?.reason ?? "identity observation was omitted"}`);
			if (processIdentityHasExited(launcherIdentity)) return unavailableLineage(ownership, "owned launcher is not live");
			if (nativeLauncher === undefined) return unavailableLineage(ownership, "owned launcher native parent/group relation was unavailable");
			if (identityFailure !== null) return unavailableLineage(ownership, identityFailure);
			const factsByPid = new Map(facts.map((fact) => [fact.process.pid, fact]));
			const verifiedDescendants = [];
			let currentLauncher = nativeLauncher;
			for (const member of candidates) {
				const fact = factsByPid.get(member.pid);
				if (fact === undefined) return unavailableLineage(ownership, `native process facts were unavailable for PID ${String(member.pid)}`);
				if (fact.state === "absent") {
					if (member.pid === ownership.leaderPid) return unavailableLineage(ownership, "owned launcher exited during lineage validation");
					continue;
				}
				if (fact.state !== "same-generation") return unavailableLineage(ownership, `process identity changed or became unavailable during lineage validation for PID ${String(member.pid)}`);
				if (processIdentityHasExited(fact.identityAfter)) {
					if (member.pid === ownership.leaderPid) return unavailableLineage(ownership, "owned launcher exited during lineage validation");
					continue;
				}
				if (fact.token.state !== "readable") return unavailableLineage(ownership, `process ownership could not be revalidated for PID ${String(member.pid)}: ${fact.token.reason}`);
				if (fact.token.runId !== ownership.runId) return unavailableLineage(ownership, lineageTokenMismatchReason(member.pid, fact.token.runId));
				const nativeMember = processWithNativeRelation(fact.process, fact.identityAfter);
				if (nativeMember === undefined) return unavailableLineage(ownership, `native process relation was unavailable for PID ${String(member.pid)}`);
				if (member.pid === ownership.leaderPid) {
					const failure = launcherIdentityFailure(nativeMember, ownership);
					if (failure !== null) return unavailableLineage(ownership, failure);
					currentLauncher = nativeMember;
					continue;
				}
				verifiedDescendants.push(nativeMember);
			}
			const currentDescendantPids = new Set(descendantsOf([ownership.leaderPid], [currentLauncher, ...verifiedDescendants]).map(({ pid }) => pid));
			const moved = verifiedDescendants.find(({ pid }) => !currentDescendantPids.has(pid));
			if (moved !== undefined) return unavailableLineage(ownership, `process lineage relation changed during validation for PID ${String(moved.pid)}`);
			return {
				status: "verified",
				observedAt: new Date().toISOString(),
				lineage: {
					runId: ownership.runId,
					launcherPid: ownership.leaderPid,
					launcherParentPid: currentLauncher.parentPid,
					processGroupId: currentLauncher.processGroupId,
					descendants: verifiedDescendants.sort((left, right) => left.pid - right.pid).map(({ pid, parentPid, processGroupId }) => ({
						pid,
						parentPid,
						processGroupId
					}))
				}
			};
		};
		classifyIdentitylessLineageRefresh = async (ownership, launcherPid, refreshed, host, examined, initialRelations) => {
			const refreshedLauncher = refreshed.find((process) => process.pid === launcherPid);
			if (refreshedLauncher === undefined) return {
				status: "unavailable",
				reason: "owned launcher exited during lineage validation"
			};
			for await (const { observation } of readProcessRunTokens(host, [refreshedLauncher])) {
				if (observation.state !== "readable") return {
					status: "unavailable",
					reason: `process ownership could not be revalidated for PID ${String(launcherPid)}: ${observation.reason}`
				};
				if (observation.runId !== ownership.runId) return {
					status: "unavailable",
					reason: lineageTokenMismatchReason(launcherPid, observation.runId)
				};
			}
			const identityFailure = launcherIdentityFailure(refreshedLauncher, ownership);
			if (identityFailure !== null) return {
				status: "unavailable",
				reason: identityFailure
			};
			const inTree = new Set(descendantsOf([launcherPid], refreshed).map(({ pid }) => pid));
			const due = refreshed.filter((process) => {
				if (process.pid === launcherPid) return false;
				const previous = examined.get(process.pid);
				return previous === undefined || previous.tokenChecked || previous.parentPid !== process.parentPid || previous.processGroupId !== process.processGroupId || previous.inTree !== inTree.has(process.pid);
			});
			if (due.length > 0) {
				const included = new Map();
				const ownedOutside = [];
				for await (const { process, observation } of readProcessRunTokens(host, due)) {
					if (observation.state !== "readable") return {
						status: "unavailable",
						reason: `process ownership could not be revalidated for PID ${String(process.pid)}: ${observation.reason}`
					};
					if (observation.runId !== ownership.runId) {
						if (inTree.has(process.pid)) return {
							status: "unavailable",
							reason: lineageTokenMismatchReason(process.pid, observation.runId)
						};
						continue;
					}
					if (inTree.has(process.pid)) included.set(process.pid, process);
					else ownedOutside.push(process.pid);
				}
				if (ownedOutside.length > 0) return {
					status: "unavailable",
					reason: `process lineage refresh contained owned PID(s) outside the observed descendants: ${ownedOutside.sort((left, right) => left - right).join(", ")}`
				};
				for (const process of due) examined.set(process.pid, {
					parentPid: process.parentPid,
					processGroupId: process.processGroupId,
					inTree: inTree.has(process.pid),
					tokenChecked: true,
					descendant: included.get(process.pid)
				});
			}
			const livePids = new Set(refreshed.map(({ pid }) => pid));
			for (const pid of examined.keys()) if (!livePids.has(pid)) examined.delete(pid);
			const suppressedPids = [...examined.keys()].filter((pid) => {
				const seed = initialRelations.get(pid);
				const entry = examined.get(pid);
				return seed !== undefined && entry !== undefined && (seed.parentPid !== entry.parentPid || seed.processGroupId !== entry.processGroupId || seed.inTree !== entry.inTree);
			});
			return {
				status: "classified",
				descendants: [...examined.values()].flatMap((entry) => entry.descendant === undefined ? [] : [entry.descendant]),
				suppressedPids
			};
		};
		processWithNativeRelation = (process, identity) => identity.state === "readable" && identity.relation?.state === "observed" ? {
			...process,
			parentPid: identity.relation.parentPid,
			processGroupId: identity.relation.processGroupId
		} : undefined;
		lineageTokenMismatchReason = (pid, observedRunId) => observedRunId === undefined ? `REA_PROCESS_RUN_ID was absent from the readable environment for PID ${String(pid)}; process lineage ownership remains unverified` : "process lineage contains an unowned or PID-reused process";
		unavailableLineage = (ownership, reason) => ({
			status: "unavailable",
			observedAt: new Date().toISOString(),
			runId: ownership.runId,
			launcherPid: ownership.leaderPid,
			processGroupId: ownership.processGroupId,
			reason
		});
		parseProcessEnvironment = (value) => {
			const environment = Object.create(null);
			for (const entry of value.split("\0")) {
				const separator = entry.indexOf("=");
				if (separator > 0) environment[entry.slice(0, separator)] = entry.slice(separator + 1);
			}
			return environment;
		};
		identityFact = (observations, pid, phase, failure) => observations?.get(pid) ?? {
			state: "unavailable",
			reason: failure ?? `process identity was not returned during ${phase} observation`
		};
		readIdentityFacts = async (processes, host, phase, signal, credentialPids) => {
			assertProcessOwnershipInspectionActive(signal);
			if (host.processIdentities === undefined) return new Map(processes.map(({ pid }) => [pid, {
				state: "unavailable",
				reason: "process identity inspection is unsupported"
			}]));
			try {
				const observations = await host.processIdentities(processes, signal, credentialPids);
				assertProcessOwnershipInspectionActive(signal);
				return new Map(processes.map(({ pid }) => [pid, identityFact(observations, pid, phase)]));
			} catch (cause) {
				rethrowInspectionFailure(cause);
				const reason = errorMessage(cause);
				return new Map(processes.map(({ pid }) => [pid, identityFact(undefined, pid, phase, reason)]));
			}
		};
		readNativeProcessIdentityMap = async (processes, host, signal) => readIdentityFacts(processes, host, "before", signal);
		settleExitingProcessIdentities = async (processes, host, initial, signal, budget = { deadline: undefined }, credentialPids) => {
			assertProcessOwnershipInspectionActive(signal);
			let pending = processes.filter(({ pid }) => processIdentityIsExiting(initial.get(pid)));
			if (pending.length === 0) return initial;
			const identities = new Map(initial);
			const deadline = budget.deadline ??= performance.now() + PROCESS_CLEANUP_VERIFICATION_GRACE_MS;
			while (pending.length > 0) {
				const remaining = deadline - performance.now();
				if (remaining <= 0) break;
				await waitForProcessOwnershipInspection(Math.min(25, remaining), signal);
				const refreshed = await readIdentityFacts(pending, host, "before", signal, credentialPids);
				for (const { pid } of pending) identities.set(pid, identityFact(refreshed, pid, "after"));
				pending = pending.filter(({ pid }) => {
					const first = initial.get(pid);
					const current = identities.get(pid);
					return first?.state === "readable" && current?.state === "readable" && processIdentityIsExiting(current) && current.identity === first.identity;
				});
			}
			assertProcessOwnershipInspectionActive(signal);
			return identities;
		};
		settleVanishedTokenFacts = async (facts, host, budget, signal) => {
			if ((host.platform ?? HOST_PLATFORM.platform) !== "linux") return facts;
			let pending = facts.filter(({ token, identityAfter }) => token.state === "unavailable" && (token.code === "ENOENT" || token.code === "ESRCH") && !processIdentityHasExited(identityAfter)).map(({ process }) => process);
			if (pending.length === 0) return facts;
			let current = facts;
			const deadline = budget.deadline ??= performance.now() + PROCESS_CLEANUP_VERIFICATION_GRACE_MS;
			for (let attempt = 0; attempt < 4 && pending.length > 0; attempt += 1) {
				assertProcessOwnershipInspectionActive(signal);
				if (attempt > 0) {
					const remaining = deadline - performance.now();
					if (remaining <= 0) break;
					await waitForProcessOwnershipInspection(Math.min(40, remaining), signal);
				}
				const confirmed = await readNativeProcessIdentityMap(pending, host, signal);
				const pendingPids = new Set(pending.map(({ pid }) => pid));
				const nextPending = new Set();
				current = current.map((fact) => {
					if (!pendingPids.has(fact.process.pid)) return fact;
					const after = confirmed.get(fact.process.pid);
					if (after?.state === "absent") return {
						...fact,
						state: "absent",
						identityAfter: after,
						beforeExitSettlement: fact.beforeExitSettlement ?? fact
					};
					const previous = fact.identityAfter;
					if (previous.state !== "readable" || after?.state !== "readable") return fact;
					if (previous.identity !== after.identity) return {
						...fact,
						state: "unavailable",
						identityAfter: {
							state: "unavailable",
							reason: "process_identity_changed_during_final_token_exit_check"
						}
					};
					if (processIdentityHasExited(after)) return {
						...fact,
						identityAfter: after,
						beforeExitSettlement: fact.beforeExitSettlement ?? fact
					};
					nextPending.add(fact.process.pid);
					return fact;
				});
				pending = pending.filter(({ pid }) => nextPending.has(pid));
			}
			assertProcessOwnershipInspectionActive(signal);
			return current;
		};
		readProcessOwnershipFacts = async (processes, host, signal, options = {}) => {
			assertProcessOwnershipInspectionActive(signal);
			if (processes.length === 0) return [];
			const identityBefore = options.identityBefore === undefined ? await readIdentityFacts(processes, host, "before", signal) : new Map(processes.map(({ pid }) => [pid, identityFact(options.identityBefore, pid, "before")]));
			assertProcessOwnershipInspectionActive(signal);
			const tokens = new Map();
			try {
				for await (const { process, observation } of readProcessRunTokens(host, processes, signal)) {
					assertProcessOwnershipInspectionActive(signal);
					tokens.set(process.pid, observation);
				}
			} catch (cause) {
				rethrowInspectionFailure(cause);
				const reason = errorMessage(cause);
				for (const { pid } of processes) if (!tokens.has(pid)) tokens.set(pid, {
					state: "unavailable",
					reason
				});
			}
			assertProcessOwnershipInspectionActive(signal);
			const credentialPids = new Set(processes.filter(({ pid }) => tokens.get(pid)?.state !== "readable").map(({ pid }) => pid));
			const observedAfter = await readIdentityFacts(processes, host, "after", signal, credentialPids);
			let finalObservedAfter = observedAfter;
			if ((host.platform ?? HOST_PLATFORM.platform) === "linux") {
				const disappearing = processes.filter(({ pid }) => {
					const token = tokens.get(pid);
					return token?.state === "unavailable" && (token.code === "ENOENT" || token.code === "ESRCH") && observedAfter.get(pid)?.state === "readable";
				});
				if (disappearing.length > 0) {
					const refreshed = await readIdentityFacts(disappearing, host, "after", signal, credentialPids);
					const confirmed = new Map(observedAfter);
					for (const { pid } of disappearing) {
						const before = observedAfter.get(pid);
						const after = refreshed.get(pid);
						if (after?.state === "absent") {
							confirmed.set(pid, after);
						} else if (before?.state === "readable" && after?.state === "readable") {
							if (before.identity !== after.identity) confirmed.set(pid, {
								state: "unavailable",
								reason: "process_identity_changed_during_environment_exit_check"
							});
							else if (processIdentityHasExited(after)) confirmed.set(pid, after);
						}
					}
					finalObservedAfter = confirmed;
				}
			}
			const identityAfter = await settleExitingProcessIdentities(processes, host, finalObservedAfter, signal, options.exitSettlement, credentialPids);
			assertProcessOwnershipInspectionActive(signal);
			const deriveFact = (process, observation) => {
				const before = identityBefore.get(process.pid) ?? {
					state: "unavailable",
					reason: "process identity was not returned during before observation"
				};
				const after = observation ?? {
					state: "unavailable",
					reason: "process identity was not returned during after observation"
				};
				const token = tokens.get(process.pid) ?? {
					state: "unavailable",
					reason: "process token was not returned"
				};
				const state = after.state === "absent" ? "absent" : before.state === "readable" && after.state === "readable" ? before.identity === after.identity ? "same-generation" : "replaced" : before.state === "absent" && after.state === "readable" ? "replaced" : "unavailable";
				return {
					process,
					state,
					identityBefore: before,
					token,
					identityAfter: after
				};
			};
			const facts = processes.map((process) => {
				const after = identityAfter.get(process.pid);
				const original = observedAfter.get(process.pid);
				const fact = deriveFact(process, after);
				return after === original ? fact : {
					...fact,
					beforeExitSettlement: deriveFact(process, original)
				};
			});
			assertProcessOwnershipInspectionActive(signal);
			return facts;
		};
		TOKEN_READ_RETRY_ATTEMPTS = 3;
		TOKEN_READ_RETRY_DELAY_MS = 40;
		reobserveUnavailableTokenFacts = async (facts, host, exitSettlement, scope) => {
			const settled = ({ identityAfter }) => processIdentityHasExited(identityAfter) || processIdentityIsExiting(identityAfter);
			const transient = (fact) => fact.token.state === "unavailable" && !settled(fact) && (scope.generation === "current" || fact.state === "same-generation");
			const reread = (fact) => transient(fact) || scope.generation === "first-observed" && fact.state === "same-generation" && !settled(fact) && fact.token.state === "readable" && fact.token.runId === scope.runId;
			const bind = (fact, next) => {
				if (next === undefined || scope.generation === "current") return next ?? fact;
				if (fact.identityAfter.state !== "readable") return fact;
				const first = fact.identityAfter.identity;
				if (next.identityAfter.state === "absent") return next;
				if ([next.identityBefore, next.identityAfter].some((identity) => identity.state === "readable" && identity.identity !== first)) return {
					...fact,
					state: "unavailable",
					identityAfter: {
						state: "unavailable",
						reason: "process_identity_changed_during_token_reread"
					}
				};
				return next.state === "same-generation" || fact.token.state === "readable" ? next : fact;
			};
			let current = facts;
			for (let attempt = 0; attempt < 3; attempt += 1) {
				if (!current.some(transient)) break;
				await setTimeout$1(40);
				const next = new Map((await readProcessOwnershipFacts(current.filter(reread).map(({ process }) => process), host, undefined, { exitSettlement })).map((fact) => [fact.process.pid, fact]));
				current = current.map((fact) => bind(fact, next.get(fact.process.pid)));
			}
			return current;
		};
		procfsEntryVanished = (cause) => cause instanceof Error && "code" in cause && (cause.code === "ENOENT" || cause.code === "ESRCH");
		createSystemProcessOwnershipHost = (platform, hostEnvironment = process.env, options = {}) => {
			const selectPs = () => resolveSystemPs(platform, options.linuxPsLocations === undefined ? {} : { linuxLocations: options.linuxPsLocations });
			const darwinModuleCachePath = options.darwinModuleCachePath ?? hostEnvironment.REA_DARWIN_MODULE_CACHE_PATH;
			const swiftcPath = hostEnvironment.REA_DARWIN_SWIFTC_PATH;
			const darwinCompiler = options.darwinCompiler ?? (swiftcPath === undefined || swiftcPath === "" ? undefined : {
				kind: "swiftc",
				executable: swiftcPath,
				sdkRoot: hostEnvironment.SDKROOT ?? ""
			});
			const helperCacheDirectory = darwinHelperCacheDirectory({
				home: hostEnvironment.HOME,
				compilerSelected: darwinCompiler !== undefined,
				moduleCachePath: darwinModuleCachePath
			});
			const darwinTokens = platform === "darwin" ? createDarwinProcessRunTokenReader({
				environment: hostEnvironment,
				...darwinCompiler === undefined ? {} : { compiler: darwinCompiler },
				...darwinModuleCachePath === undefined ? {} : { moduleCachePath: darwinModuleCachePath },
				...helperCacheDirectory === undefined ? {} : { helperCacheDirectory },
				...options.compileTimeoutMs === undefined ? {} : { compileTimeoutMs: options.compileTimeoutMs }
			}) : undefined;
			const listProcessesWith = async (ps, signal) => {
				let stdout;
				try {
					({stdout} = await execFileOutput(ps.command, PROCESS_INVENTORY_PS_ARGUMENTS, {
						env: hostEnvironment,
						stopSignal: "SIGTERM",
						...signal === undefined ? {} : { signal }
					}));
				} catch (cause) {
					rethrowInspectionFailure(cause);
					throw cause;
				}
				return stdout.split("\n").map((line) => /\s*(\d+)\s+(\d+)\s+(\d+)\s+(\d+)\s+(\S+)\s+(.*)/u.exec(line)).filter((match) => match !== null).map((match) => ({
					pid: Number(match[1]),
					parentPid: Number(match[2]),
					processGroupId: Number(match[3]),
					uid: Number(match[4]),
					state: match[5] ?? "",
					command: match[6] ?? ""
				}));
			};
			const processIdentities = async (processes, signal, credentialPids) => {
				if (processes.length === 0) return new Map();
				if (platform === "linux") {
					const callerUserNamespace = credentialPids !== undefined && credentialPids.size > 0 ? readlink("/proc/self/ns/user").catch(() => undefined) : undefined;
					let callerUidMap;
					const readUidMap = async (path) => {
						try {
							return await readProcessInspectionFile(path, signal);
						} catch (cause) {
							rethrowInspectionFailure(cause);
							return undefined;
						}
					};
					const LINUX_PROC_INSPECTION_CONCURRENCY = 48;
					const allSettledBounded = async (items, concurrency, fn) => {
						const results = new Array(items.length);
						if (items.length === 0) return results;
						let next = 0;
						const worker = async () => {
							while (next < items.length) {
								const index = next++;
								try {
									const value = await fn(items[index], index);
									results[index] = {
										status: "fulfilled",
										value
									};
								} catch (reason) {
									results[index] = {
										status: "rejected",
										reason
									};
								}
							}
						};
						await Promise.all(Array.from({ length: Math.min(concurrency, items.length) }, worker));
						return results;
					};
					const physicalReadFailures = [];
					const results = await allSettledBounded(processes, LINUX_PROC_INSPECTION_CONCURRENCY, async ({ pid }, requestIndex) => {
						if (!Number.isSafeInteger(pid) || pid <= 0) return [pid, {
							state: "unavailable",
							reason: "invalid_process_id"
						}];
						try {
							const stat$1 = await readProcessInspectionFile(`/proc/${String(pid)}/stat`, signal);
							const parsed = parseLinuxProcessStat(stat$1);
							if (parsed === undefined || parsed.pid !== pid) return [pid, {
								state: "unavailable",
								reason: "malformed_proc_stat"
							}];
							const readableIdentity = (facts, effectiveUid, environmentRestriction) => ({
								state: "readable",
								identity: `linux-starttime:${facts.startTime}`,
								...facts.name === "" ? {} : { name: facts.name },
								...facts.kernelThread === true ? { kernelThread: true } : {},
								...effectiveUid === undefined ? {} : { effectiveUid },
								...environmentRestriction === undefined ? {} : { environmentRestriction },
								lifecycle: facts.lifecycle === undefined ? {
									state: "unavailable",
									reason: "malformed_proc_flags"
								} : {
									state: "observed",
									lifecycle: facts.lifecycle
								},
								relation: facts.processGroupId < 0 ? {
									state: "unavailable",
									reason: "proc_stat_relation_unavailable"
								} : {
									state: "observed",
									parentPid: facts.parentPid,
									processGroupId: facts.processGroupId
								}
							});
							if (!credentialPids?.has(pid)) return [pid, readableIdentity(parsed)];
							let status;
							try {
								status = await readProcessInspectionFile(`/proc/${String(pid)}/status`, signal);
							} catch (cause) {
								rethrowInspectionFailure(cause);
								if (procfsEntryVanished(cause)) throw cause;
								return [pid, readableIdentity(parsed)];
							}
							assertProcessOwnershipInspectionActive(signal);
							const uids = parseLinuxProcessIds(status, "Uid");
							if (uids === undefined) return [pid, readableIdentity(parsed)];
							let procfsOwnerUid;
							try {
								procfsOwnerUid = (await stat(`/proc/${String(pid)}/environ`)).uid;
							} catch (cause) {
								rethrowInspectionFailure(cause);
								void cause;
							}
							assertProcessOwnershipInspectionActive(signal);
							const restrictionFacts = {
								uids,
								gids: parseLinuxProcessIds(status, "Gid"),
								procfsOwnerUid,
								callerUid: process.geteuid?.(),
								callerGid: process.getegid?.()
							};
							let environmentRestriction = linuxEnvironmentRestriction(restrictionFacts);
							if (environmentRestriction === undefined) {
								let userNamespaceDiffers;
								try {
									const targetUserNamespace = await readlink(`/proc/${String(pid)}/ns/user`);
									const callerNamespace = await callerUserNamespace;
									if (callerNamespace !== undefined) userNamespaceDiffers = callerNamespace !== targetUserNamespace;
								} catch (cause) {
									rethrowInspectionFailure(cause);
									void cause;
								}
								assertProcessOwnershipInspectionActive(signal);
								if (userNamespaceDiffers === undefined) {
									const targetUidMap = await readUidMap(`/proc/${String(pid)}/uid_map`);
									if (targetUidMap !== undefined) {
										callerUidMap ??= readUidMap("/proc/self/uid_map");
										userNamespaceDiffers = linuxUidMapsDiffer(targetUidMap, await callerUidMap);
									}
								}
								environmentRestriction = linuxEnvironmentRestriction({
									...restrictionFacts,
									userNamespaceDiffers
								});
							}
							assertProcessOwnershipInspectionActive(signal);
							let afterStatus;
							try {
								afterStatus = await readProcessInspectionFile(`/proc/${String(pid)}/stat`, signal);
							} catch (cause) {
								rethrowInspectionFailure(cause);
								if (procfsEntryVanished(cause)) throw cause;
								return [pid, readableIdentity(parsed)];
							}
							assertProcessOwnershipInspectionActive(signal);
							const verified = parseLinuxProcessStat(afterStatus);
							if (verified !== undefined && verified.pid === pid && verified.startTime !== parsed.startTime) return [pid, {
								state: "unavailable",
								reason: "process_identity_changed_during_uid_observation"
							}];
							if (verified === undefined || verified.pid !== pid) return [pid, readableIdentity(parsed)];
							return [pid, readableIdentity(verified, uids[1], environmentRestriction)];
						} catch (cause) {
							rethrowInspectionFailure(cause);
							if (procfsEntryVanished(cause)) {
								assertProcessOwnershipInspectionActive(signal);
								let presenceProbeFailure;
								let presenceProbeSucceeded = false;
								try {
									presenceProbeSucceeded = process.kill(pid, 0);
								} catch (probeCause) {
									presenceProbeFailure = probeCause;
								}
								assertProcessOwnershipInspectionActive(signal);
								if (presenceProbeFailure instanceof Error && "code" in presenceProbeFailure && presenceProbeFailure.code === "ESRCH") return [pid, {
									state: "absent",
									reason: "not-found-in-caller-pid-namespace"
								}];
								physicalReadFailures.push({
									pid,
									requestIndex,
									cause
								});
								return [pid, {
									state: "unavailable",
									reason: presenceProbeFailure === undefined && presenceProbeSucceeded ? "proc_stat_missing_but_process_signal_probe_succeeded" : presenceProbeFailure === undefined ? "proc_stat_missing_and_process_signal_probe_returned_false" : `proc_stat_missing_and_process_signal_probe_failed: ${errorMessage(presenceProbeFailure)}`
								}];
							}
							physicalReadFailures.push({
								pid,
								requestIndex,
								cause
							});
							return [pid, {
								state: "unavailable",
								reason: errorMessage(cause)
							}];
						}
					});
					const observations = new Map();
					const failures = [];
					results.forEach((result, requestIndex) => {
						if (result.status === "fulfilled") observations.set(result.value[0], result.value[1]);
						else failures.push({
							pid: processes[requestIndex].pid,
							requestIndex,
							cause: result.reason
						});
					});
					if (failures.length > 0) throw new ProcessOwnershipIdentityBatchFailure(failures, observations, physicalReadFailures);
					return observations;
				}
				if (darwinTokens === undefined) return new Map();
				try {
					return await darwinTokens.identities(processes, signal);
				} catch (cause) {
					rethrowInspectionFailure(cause);
					const reason = errorMessage(cause);
					return new Map(processes.map(({ pid }) => [pid, {
						state: "unavailable",
						reason
					}]));
				}
			};
			/**
			* Execution failures keep their identity; the message names the `ps` that
			* ran (`spawn /usr/bin/ps ENOENT`, or bare `ps` for the PATH fallback).
			*/
			const listProcesses = async (signal) => {
				if (platform === "win32") return [];
				const ps = await selectPs();
				try {
					return await listProcessesWith(ps, signal);
				} catch (cause) {
					rethrowInspectionFailure(cause);
					throw new ProcessTableInspectionError(ps.command, PROCESS_INVENTORY_PS_ARGUMENTS, cause);
				}
			};
			const safeListProcesses = async (signal) => {
				const ps = await selectPs();
				try {
					return await listProcessesWith(ps, signal);
				} catch (cause) {
					rethrowInspectionFailure(cause);
					const failure = execFileOutputFailure(cause);
					if (spawnCapacityExhausted(failure) || typeof cause === "object" && cause !== null && launchExhaustedResource(Reflect.get(cause, "code")) !== undefined) throw cause;
					const rawCode = failure?.code ?? (typeof cause === "object" && cause !== null ? Reflect.get(cause, "code") : undefined);
					const systemCode = typeof rawCode === "string" ? rawCode : undefined;
					if (platform === "linux") throw new LinuxOwnedProcessPrerequisiteError(cause, {
						missing: systemCode === "ENOENT",
						systemCode,
						ps
					});
					throw new ProcessAdmissionError("baseline_unavailable", {
						...systemCode === undefined ? {} : { system_code: systemCode },
						ps_command: ps.command,
						ps_source: ps.source
					}, { cause });
				}
			};
			const captureBaseline = async (signal) => {
				if (platform !== "linux" && darwinTokens === undefined) return [];
				const processes = liveProcesses(await safeListProcesses(signal));
				let identities = await processIdentities(processes, signal);
				const unreadable = processes.filter(({ pid }) => identities.get(pid)?.state !== "readable");
				if (unreadable.length > 0) {
					const unreadablePids = new Set(unreadable.map(({ pid }) => pid));
					const stillLive = liveProcesses(await safeListProcesses(signal)).filter(({ pid }) => unreadablePids.has(pid));
					const retried = await processIdentities(stillLive, signal);
					identities = new Map([...identities, ...retried]);
					const unresolved = stillLive.filter(({ pid }) => identities.get(pid)?.state !== "readable");
					if (unresolved.length > 0) {
						const liveAfterRetryPids = new Set(liveProcesses(await safeListProcesses(signal)).map(({ pid }) => pid));
						const stillUnresolved = unresolved.filter(({ pid }) => liveAfterRetryPids.has(pid));
						if (stillUnresolved.length > 0) throw new ProcessAdmissionError("identity_snapshot_unavailable", { live_processes: stillUnresolved.length });
					}
				}
				return processes.map(({ pid }) => {
					const observation = identities.get(pid);
					return {
						pid,
						identity: observation?.state === "readable" ? observation.identity : null
					};
				});
			};
			return {
				platform,
				prepare: async (signal, purpose) => {
					if (purpose === "discovery") await darwinTokens?.checkPrerequisites(signal);
					else await darwinTokens?.prepare(signal);
					if (platform === "linux") {
						const processes = await safeListProcesses(signal);
						if (!processes.some(({ pid }) => pid === process.pid)) throw new LinuxOwnedProcessPrerequisiteError(new ProcessAdmissionError("current_process_unreported"));
					}
				},
				listProcesses,
				async environment(pid, signal) {
					assertProcessOwnershipInspectionActive(signal);
					if (platform === "linux") return parseProcessEnvironment(await readProcessInspectionFile(`/proc/${pid}/environ`, signal));
					if (platform === "darwin") {
						const process = (await listProcesses(signal)).find((entry) => entry.pid === pid);
						if (process === undefined) throw new ProcessRunTokenReadError(pid, "absent", "process_not_in_snapshot");
						const observation = (await darwinTokens?.read([process], signal))?.get(pid);
						if (observation === undefined || observation.state === "unavailable") throw new ProcessRunTokenReadError(pid, observation?.reason === "process_not_in_snapshot" ? "absent" : "unavailable", observation?.reason ?? "process run token could not be read");
						const environment = Object.create(null);
						if (observation.runId !== undefined) environment.REA_PROCESS_RUN_ID = observation.runId;
						return environment;
					}
					const { stdout } = await execFileOutput((await selectPs()).command, [
						"eww",
						"-p",
						String(pid)
					], {
						env: hostEnvironment,
						stopSignal: "SIGTERM",
						...signal === undefined ? {} : { signal }
					});
					const observedEnvironment = Object.create(null);
					for (const match of stdout.matchAll(/(?:^|\s)([A-Za-z_][A-Za-z0-9_]*)=([^\s]*)/gu)) {
						const name = match[1];
						if (name !== undefined) observedEnvironment[name] = match[2] ?? "";
					}
					return observedEnvironment;
				},
				async runTokens(processes, signal) {
					assertProcessOwnershipInspectionActive(signal);
					if (platform !== "darwin" || processes.length === 0) return new Map();
					try {
						return await darwinTokens?.read(processes, signal) ?? new Map();
					} catch (cause) {
						rethrowInspectionFailure(cause);
						void cause;
						return new Map(processes.map(({ pid }) => [pid, {
							state: "unavailable",
							reason: "reader_failure"
						}]));
					}
				},
				...platform !== "linux" && darwinTokens === undefined ? {} : {
					processIdentities,
					captureBaseline,
					...darwinTokens === undefined ? {} : { close: darwinTokens.close }
				},
				signalGroup(processGroupId, signal) {
					process.kill(-processGroupId, signal);
				}
			};
		};
		systemProcessOwnershipHost = createSystemProcessOwnershipHost(HOST_PLATFORM.platform);
		observeProcessStartIdentity = async (pid, host = systemProcessOwnershipHost, expectedRunId) => {
			if (host.processIdentities === undefined) return {
				state: "unavailable",
				reason: "process identity is unsupported"
			};
			const identity = liveProcessIdentity((await host.processIdentities([{ pid }])).get(pid) ?? {
				state: "unavailable",
				reason: "process identity was not returned"
			});
			if (identity === undefined) return undefined;
			if (expectedRunId === undefined || identity.state !== "readable") return identity;
			const process = (await host.listProcesses()).find((entry) => entry.pid === pid);
			let token;
			if (process === undefined && host.runTokens !== undefined) token = (await host.runTokens([{ pid }])).get(pid);
			if (token === undefined) {
				if (process === undefined) token = await readProcessRunToken(host, pid);
				else for await (const { observation } of readProcessRunTokens(host, [process])) token = observation;
			}
			if (token === undefined || token.state === "unavailable") return {
				state: "unavailable",
				reason: `process ownership token could not be read for PID ${String(pid)}: ${token?.reason ?? "token was not returned"}`
			};
			if (token.runId !== expectedRunId) return {
				state: "unavailable",
				reason: `process ownership token did not match the captured run for PID ${String(pid)}`
			};
			const confirmed = await observeProcessStartIdentity(pid, host);
			if (confirmed === undefined || confirmed.state !== "readable") return confirmed;
			return confirmed.identity === identity.identity ? identity : {
				state: "unavailable",
				reason: `process identity changed while validating the captured run token for PID ${String(pid)}`
			};
		};
		liveProcessIdentity = (identity) => identity.state === "absent" || processIdentityHasExited(identity) ? undefined : identity;
		observeProcessStartIdentityExit = async (pid, expectedIdentity, host = systemProcessOwnershipHost) => {
			try {
				let observed = await observeProcessStartIdentity(pid, host);
				if (observed?.state === "readable" && observed.identity === expectedIdentity) {
					const settled = (await settleExitingProcessIdentities([{ pid }], host, new Map([[pid, observed]]))).get(pid);
					observed = settled === undefined ? observed : liveProcessIdentity(settled);
				}
				if (observed === undefined) return "exited";
				if (observed.state !== "readable") return "unverified";
				if (observed.identity !== expectedIdentity) return "exited";
				return processIdentityIsExiting(observed) ? "exiting" : "present";
			} catch (cause) {
				rethrowInspectionFailure(cause);
				return "unverified";
			}
		};
		signalProcessWithStartIdentity = async (pid, expectedIdentity, signal, options = {}) => {
			const host = options.host ?? systemProcessOwnershipHost;
			try {
				const observed = await observeProcessStartIdentity(pid, host);
				if (observed === undefined) return "gone";
				if (observed.state !== "readable") return "unverified";
				if (observed.identity !== expectedIdentity) return "identity-changed";
				(options.sendSignal ?? process.kill)(pid, signal);
				return "signaled";
			} catch (cause) {
				rethrowInspectionFailure(cause);
				return "unverified";
			}
		};
		LINUX_PROCESS_OWNERSHIP_REMEDIATION = `Install your distribution's procps or procps-ng package so a procps-compatible ps exists at ${LINUX_SYSTEM_PS_LOCATIONS.join(", ")}; REA uses its own PATH only when none of those exists. Then retry.`;
		LinuxOwnedProcessPrerequisiteError = class extends AnalysisCapabilityUnavailableError {
			systemCode;
			admissionCode;
			constructor(cause, optionsOrSystemCode = {}) {
				const options = typeof optionsOrSystemCode === "string" ? {
					missing: optionsOrSystemCode === "ENOENT",
					systemCode: optionsOrSystemCode
				} : optionsOrSystemCode;
				const admissionCode = cause instanceof ProcessAdmissionError ? cause.code : undefined;
				const rawCode = options.systemCode ?? execFileOutputFailure(cause)?.code ?? (typeof cause === "object" && cause !== null ? Reflect.get(cause, "code") : undefined);
				const resolvedCode = admissionCode === undefined && typeof rawCode === "string" ? rawCode : undefined;
				const isMissing = admissionCode === undefined && (options.missing ?? (resolvedCode === "ENOENT" || resolvedCode === undefined));
				const ran = options.ps === undefined ? "" : ` (ran ${describeSystemPs(options.ps)})`;
				const reason = admissionCode !== undefined || isMissing ? `Linux process ownership inspection requires a procps-compatible ps before launching a child: ${errorMessage(cause)}${ran}` : resolvedCode !== undefined ? `Linux process ownership inspection failed to execute ps (${resolvedCode}): ${errorMessage(cause)}${ran}` : `Linux process ownership inspection could not obtain the process table using ps: ${errorMessage(cause)}${ran}`;
				const remediation = admissionCode !== undefined ? processOwnershipAdmissionRecovery(admissionCode, "linux") : isMissing ? LINUX_PROCESS_OWNERSHIP_REMEDIATION : processOwnershipAdmissionRecovery("baseline_unavailable", "linux", resolvedCode);
				super("process-ownership", "prepare_owned_process", reason, {
					cause,
					userMessage: reason,
					remediationAction: remediation,
					diagnostics: {
						boundary: "process-ownership",
						...admissionCode === undefined ? {} : { admission_code: admissionCode },
						...resolvedCode === undefined ? {} : { system_code: resolvedCode },
						...options.ps === undefined ? {} : {
							ps_command: options.ps.command,
							ps_source: options.ps.source
						}
					}
				});
				this.systemCode = resolvedCode;
				this.admissionCode = admissionCode;
			}
		};
		DARWIN_PROCESS_OWNERSHIP_REMEDIATION = "Check the selected Xcode or Command Line Tools and Swift compiler configuration, then restart REA and retry.";
		processOwnershipAdmissionRecovery = (code, platform = systemProcessOwnershipHost.platform ?? HOST_PLATFORM.platform, systemCode) => {
			if (code === "identity_snapshot_unavailable") return platform === "darwin" ? "Check host process churn and ensure REA has permission to inspect process identities, then retry once process state settles." : "Check host process churn and ensure REA has permission to inspect /proc entries for running processes, then retry once process state settles.";
			if (code === "current_process_unreported") return platform === "darwin" ? "Ensure the host process table reports the running REA process under ps, then retry." : "Ensure the host process table reports the running REA process under /proc or ps, then retry.";
			if (code === "baseline_unavailable") {
				if (systemCode === "ENOENT") return platform === "darwin" ? "Ensure /bin/ps runs and process ownership inspection is supported on macOS before launching captured children." : LINUX_PROCESS_OWNERSHIP_REMEDIATION;
				if (systemCode !== undefined) return `Verify host process table inspection can execute ps (${systemCode}) before launching captured children, then retry.`;
				return platform === "darwin" ? "Ensure /bin/ps runs and process ownership inspection is supported on macOS before launching captured children." : "Ensure process ownership inspection is supported on the host platform before launching captured children.";
			}
			return "Verify host process ownership inspection prerequisites before retrying.";
		};
		prepareProcessOwnershipInspection = async (signal, purpose = "launch") => {
			assertProcessOwnershipInspectionActive(signal);
			await systemProcessOwnershipHost.prepare?.(signal, purpose);
			assertProcessOwnershipInspectionActive(signal);
		};
		processIsGone = async (host, pid, signal) => {
			try {
				const processes = signal === undefined ? await host.listProcesses() : await host.listProcesses(signal);
				return !liveProcesses(processes).some((process) => process.pid === pid);
			} catch (cause) {
				rethrowInspectionFailure(cause);
				void cause;
				return false;
			}
		};
	})))();
}

// dist/process/ProcessEventWaiters.js
var ProcessEventWaiters;
function init_ProcessEventWaiters() {
	return (init_ProcessEventWaiters = __esmMin((() => {
		init_analysisResourceLimits();
		ProcessEventWaiters = class {
			#pending = new Set();
			get size() {
				return this.#pending.size;
			}
			notify() {
				for (const wake of this.#pending) wake();
				this.#pending.clear();
			}
			async wait(observed, timeoutMs, signal) {
				if (observed) return true;
				if (signal?.aborted === true) return false;
				if (timeoutMs !== undefined && (!Number.isFinite(timeoutMs) || timeoutMs > 0x7fffffff)) throw new RangeError("Process event wait exceeds the timer range");
				let timer;
				let listener;
				let wake;
				try {
					return await new Promise((resolve) => {
						wake = () => resolve(true);
						this.#pending.add(wake);
						const interrupt = () => resolve(false);
						if (timeoutMs !== undefined) timer = setTimeout(interrupt, Math.max(0, timeoutMs));
						if (signal !== undefined) listener = addAbortListener(signal, interrupt);
					});
				} finally {
					if (wake !== undefined) this.#pending.delete(wake);
					if (timer !== undefined) clearTimeout(timer);
					listener?.[Symbol.dispose]();
				}
			}
		};
	})))();
}

// dist/process/ProcessInspectionCleanup.js
var isProcessInspectionFailure, processInspectionCleanupFailures, processInspectionCancellations, rethrowProcessInspectionFailure;
function init_ProcessInspectionCleanup() {
	return (init_ProcessInspectionCleanup = __esmMin((() => {
		init_OwnedRegularFile();
		init_DarwinProcessRunTokenReader();
		init_ProcessInspectionCancellation();
		isProcessInspectionFailure = (cause) => cause instanceof DarwinProcessOwnershipInspectionError || cause instanceof RegularFileCleanupFailure || cause instanceof ProcessOwnershipInspectionCancelled || cause instanceof ProcessOwnershipIdentityBatchFailure;
		processInspectionCleanupFailures = (cause) => {
			const failures = [];
			const visited = new Set();
			const owners = new Set();
			const visit = (failure) => {
				if (visited.has(failure)) return;
				visited.add(failure);
				if (failure instanceof ProcessOwnershipIdentityBatchFailure) {
					for (const entry of failure.failures) visit(entry.cause);
					for (const entry of failure.physicalFailures) visit(entry.cause);
					return;
				}
				if (failure instanceof RegularFileCleanupFailure) {
					if (!owners.has(failure.owner)) {
						owners.add(failure.owner);
						failures.push(failure);
					}
					return;
				}
				if (!(failure instanceof DarwinProcessOwnershipInspectionError)) return;
				const owner = failure.cleanupOwner;
				if (owner === undefined) {
					if (failure.cleanupFailure !== undefined) failures.push(failure);
				} else if (!owners.has(owner)) {
					owners.add(owner);
					failures.push(failure);
				}
			};
			visit(cause);
			return failures;
		};
		processInspectionCancellations = (cause) => {
			const facts = [];
			const visited = new Set();
			const add = (fact) => {
				if (fact !== undefined && !facts.some((existing) => Object.is(existing.reason, fact.reason))) facts.push(fact);
			};
			const visit = (failure) => {
				if (visited.has(failure)) return;
				visited.add(failure);
				if (failure instanceof ProcessOwnershipIdentityBatchFailure) {
					for (const entry of failure.cancellations) visit(entry.cancellation);
					for (const entry of failure.physicalFailures) visit(entry.cause);
				} else if (failure instanceof DarwinProcessOwnershipInspectionError) add(failure.cancellation);
				else if (failure instanceof RegularFileCleanupFailure) {
					add(regularFileCancellation(failure));
					if (failure.operationFailure === undefined && failure.outcome.kind === "failed") add(ProcessOwnershipInspectionCancelled.from(failure.outcome.cause));
				} else if (failure instanceof ProcessOwnershipInspectionCancelled) add(failure);
			};
			visit(cause);
			return facts;
		};
		rethrowProcessInspectionFailure = (cause) => {
			if (processInspectionCleanupFailures(cause).length > 0 || processInspectionCancellations(cause).length > 0) throw cause;
			rethrowProcessOwnershipInspectionFailure(cause);
		};
	})))();
}

// dist/process/ProcessOutputTokenScanner.js
var materializeProcessOutputToken, PROCESS_OUTPUT_TOKEN_CONTEXT_BYTES, NEWLINE, isWordByte, EMPTY_BUFFER, ProcessOutputTokenScanner;
function init_ProcessOutputTokenScanner() {
	return (init_ProcessOutputTokenScanner = __esmMin((() => {
		materializeProcessOutputToken = (raw) => {
			const bytes = raw.prefix === undefined ? raw.suffix : Buffer.concat([raw.prefix, raw.suffix]);
			return {
				offset: raw.offset,
				line: bytes.toString("utf8"),
				...!isUtf8(bytes) ? { invalidUtf8: true } : {},
				truncated: raw.truncated,
				...raw.trailingContextIncomplete ? { trailingContextIncomplete: true } : {}
			};
		};
		PROCESS_OUTPUT_TOKEN_CONTEXT_BYTES = 1024;
		NEWLINE = 10;
		isWordByte = (byte) => byte >= 48 && byte <= 57 || byte >= 65 && byte <= 90 || byte >= 97 && byte <= 122 || byte === 95;
		EMPTY_BUFFER = Buffer.alloc(0);
		ProcessOutputTokenScanner = class {
			#marker;
			#lineTail = EMPTY_BUFFER;
			#lineTailCut = false;
			#overlap = EMPTY_BUFFER;
			#latest;
			#pending;
			constructor(marker) {
				if (marker.length === 0 || marker.includes("\n")) throw new RangeError("Output token must be non-empty single-line text");
				this.#marker = Buffer.from(marker, "utf8");
				if (!isWordByte(this.#marker[this.#marker.length - 1])) throw new RangeError("Output token must end in an ASCII word byte");
			}
			scan(chunk, start) {
				if (chunk.length === 0) return;
				if (this.#pending !== undefined) {
					if (!isWordByte(chunk[0])) this.#latest = this.#pending;
					this.#pending = undefined;
				}
				this.#extendOpenLine(chunk);
				const carried = this.#lineTail.byteLength;
				const markerLen = this.#marker.byteLength;
				let foundConfirmed = false;
				let index = chunk.lastIndexOf(this.#marker);
				while (index >= 0) {
					const end = index + markerLen;
					const isPending = end === chunk.byteLength;
					const isConfirmed = !isPending && !isWordByte(chunk[end]);
					if (isPending || isConfirmed) {
						const needsCarriedPrefix = carried > 0 && index <= PROCESS_OUTPUT_TOKEN_CONTEXT_BYTES && (index === 0 || chunk.lastIndexOf(NEWLINE, index - 1) < 0);
						const match = needsCarriedPrefix ? this.#record(Buffer.concat([this.#lineTail, chunk.subarray(0, Math.min(chunk.byteLength, end + PROCESS_OUTPUT_TOKEN_CONTEXT_BYTES + 1))]), carried + index, start - carried) : this.#record(chunk, index, start);
						if (isPending) this.#pending = match;
						else {
							this.#latest = match;
							foundConfirmed = true;
							break;
						}
					}
					index = index === 0 ? -1 : chunk.lastIndexOf(this.#marker, index - 1);
				}
				if (!foundConfirmed && carried > 0 && this.#canSpanBoundary(chunk)) {
					const seamEnd = Math.min(chunk.byteLength, markerLen + PROCESS_OUTPUT_TOKEN_CONTEXT_BYTES);
					const seam = Buffer.concat([this.#lineTail, chunk.subarray(0, seamEnd)]);
					let seamIndex = seam.lastIndexOf(this.#marker, carried - 1);
					while (seamIndex >= 0 && seamIndex + markerLen > carried) {
						const end = seamIndex + markerLen;
						if (end === carried + chunk.byteLength) this.#pending = this.#record(seam, seamIndex, start - carried);
						else if (end < seam.byteLength && !isWordByte(seam[end])) {
							this.#latest = this.#record(seam, seamIndex, start - carried);
							break;
						}
						seamIndex = seamIndex === 0 ? -1 : seam.lastIndexOf(this.#marker, seamIndex - 1);
					}
				}
				this.#retainLineTail(chunk);
			}
			/** Only a true stream end proves the boundary of a trailing bare token. */
			finish() {
				if (this.#pending !== undefined) this.#latest = this.#pending;
				this.#pending = undefined;
				if (this.#latest !== undefined) this.#latest.open = false;
			}
			/** Capture event-time bytes and truncation flags without UTF-8 decoding. */
			snapshotLatestWithin(start, end) {
				const latest = this.#latest;
				if (latest === undefined || latest.offset < start || latest.offset >= end) return undefined;
				const prefixInRange = latest.offset - latest.prefix.length >= start;
				return {
					offset: latest.offset,
					prefix: prefixInRange ? latest.prefix : undefined,
					suffix: latest.suffix,
					truncated: latest.prefixCut || latest.suffixCut || !prefixInRange,
					trailingContextIncomplete: latest.suffixCut || latest.open
				};
			}
			latestWithin(start, end) {
				const raw = this.snapshotLatestWithin(start, end);
				return raw === undefined ? undefined : materializeProcessOutputToken(raw);
			}
			#record(searched, index, searchedStart) {
				const lineStart = index === 0 ? 0 : searched.lastIndexOf(NEWLINE, index - 1) + 1;
				const prefixFits = index - lineStart <= PROCESS_OUTPUT_TOKEN_CONTEXT_BYTES && (lineStart > 0 || !this.#lineTailCut);
				const lineEnd = searched.indexOf(NEWLINE, index);
				const available = lineEnd < 0 ? searched.byteLength : lineEnd;
				const suffixEnd = Math.min(available, index + this.#marker.byteLength + PROCESS_OUTPUT_TOKEN_CONTEXT_BYTES);
				return {
					offset: searchedStart + index,
					prefix: prefixFits ? Buffer.from(searched.subarray(lineStart, index)) : Buffer.alloc(0),
					prefixCut: !prefixFits,
					suffix: Buffer.from(searched.subarray(index, suffixEnd)),
					open: lineEnd < 0 && suffixEnd === available,
					suffixCut: suffixEnd < available
				};
			}
			#extendOpenLine(chunk) {
				const latest = this.#latest;
				if (latest?.open !== true) return;
				const lineEnd = chunk.indexOf(NEWLINE);
				const available = lineEnd < 0 ? chunk.byteLength : lineEnd;
				const room = this.#marker.byteLength + PROCESS_OUTPUT_TOKEN_CONTEXT_BYTES - latest.suffix.byteLength;
				const taken = Math.min(available, Math.max(0, room));
				if (taken > 0) latest.suffix = Buffer.concat([latest.suffix, chunk.subarray(0, taken)]);
				latest.suffixCut = taken < available;
				latest.open = lineEnd < 0 && taken === available;
			}
			#canSpanBoundary(chunk) {
				const width = this.#marker.length - 1;
				const left = Math.min(width, this.#lineTail.length);
				const right = Math.min(width, chunk.length);
				const size = left + right;
				if (size < this.#marker.length) return false;
				if (this.#overlap.length < size) this.#overlap = Buffer.allocUnsafe(2 * width);
				this.#lineTail.copy(this.#overlap, 0, this.#lineTail.length - left);
				chunk.copy(this.#overlap, left, 0, right);
				return this.#overlap.subarray(0, size).includes(this.#marker);
			}
			#retainLineTail(chunk) {
				const lineStart = chunk.lastIndexOf(NEWLINE) + 1;
				const limit = PROCESS_OUTPUT_TOKEN_CONTEXT_BYTES + this.#marker.byteLength - 1;
				if (lineStart === chunk.byteLength) {
					this.#lineTail = EMPTY_BUFFER;
					this.#lineTailCut = false;
					return;
				}
				if (lineStart > 0) {
					const len = chunk.byteLength - lineStart;
					this.#lineTailCut = len > limit;
					this.#lineTail = Buffer.from(chunk.subarray(Math.max(lineStart, chunk.byteLength - limit)));
					return;
				}
				const total = this.#lineTail.byteLength + chunk.byteLength;
				this.#lineTailCut = total > limit || this.#lineTailCut;
				if (chunk.byteLength >= limit) {
					this.#lineTail = Buffer.from(chunk.subarray(chunk.byteLength - limit));
					return;
				}
				const keepFromTail = Math.min(this.#lineTail.byteLength, limit - chunk.byteLength);
				const next = Buffer.allocUnsafe(keepFromTail + chunk.byteLength);
				if (keepFromTail > 0) this.#lineTail.copy(next, 0, this.#lineTail.byteLength - keepFromTail, this.#lineTail.byteLength);
				chunk.copy(next, keepFromTail);
				this.#lineTail = next;
			}
		};
	})))();
}

// dist/process/ProcessOwnershipEvidence.js
var projectObservedRelation, ProcessOwnershipEvidenceOwner;
function init_ProcessOwnershipEvidence() {
	return (init_ProcessOwnershipEvidence = __esmMin((() => {
		init_ProcessLifecycle();
		projectObservedRelation = (relation) => relation?.state === "observed" ? {
			state: "observed",
			parentPid: relation.parentPid,
			processGroupId: relation.processGroupId
		} : undefined;
		ProcessOwnershipEvidenceOwner = class {
			#candidates = new Map();
			#snapshotCount = 0;
			#coverage = {
				snapshotCount: 0,
				listedRows: 0,
				examinedPids: 0,
				retainedOnlyPids: 0,
				retainedOwned: 0,
				retainedUnresolved: 0,
				uncertainPids: [],
				processTableCoverage: "unreported-by-host"
			};
			get candidates() {
				return [...this.#candidates.values()];
			}
			get coverage() {
				return this.#coverage;
			}
			/**
			* Reconcile facts from one explicit snapshot. Unrelated transient rows are
			* never retained; unknown related candidates remain evidence, not authority.
			*/
			reconcile(facts, options) {
				this.#snapshotCount += 1;
				const factsByPid = new Map(facts.map((fact) => [fact.process.pid, fact]));
				const sameGeneration = new Map();
				const sameGenerationBefore = new Map();
				const tokenMatchedPids = new Set();
				const uncertainPids = new Set();
				const retiredPids = new Set();
				for (const fact of facts) {
					if (fact.state !== "same-generation") continue;
					if (fact.identityAfter.state !== "readable") continue;
					sameGeneration.set(fact.process.pid, fact.identityAfter);
					if (fact.identityBefore.state === "readable" && fact.identityBefore.identity === fact.identityAfter.identity) sameGenerationBefore.set(fact.process.pid, fact.identityBefore);
					if (fact.token.state === "readable" && fact.token.runId === options.runId) tokenMatchedPids.add(fact.process.pid);
				}
				const findScopeEvidence = (pid, generations, tokenOwners) => {
					let unverifiedRelation = false;
					const relationFor = (candidatePid) => {
						const identity = generations.get(candidatePid);
						if (identity?.relation?.state === "observed") return identity.relation;
						const fallback = options.unverifiedLineageRelations?.get(candidatePid);
						if (fallback === undefined) return undefined;
						const current = sameGeneration.get(candidatePid);
						if (current?.relation?.state === "observed") {
							if (identity === undefined) unverifiedRelation = true;
							return current.relation;
						}
						unverifiedRelation = true;
						return fallback;
					};
					const scoped = (evidence) => unverifiedRelation ? "unverified-table-relation" : evidence;
					const relation = relationFor(pid);
					if (relation === undefined) return undefined;
					if (options.allowCapturedScope !== false && options.processGroupIds.has(relation.processGroupId)) return scoped("captured-process-group-id");
					const visited = new Set([pid]);
					let parentPid = relation.parentPid;
					while (!visited.has(parentPid)) {
						const parent = generations.get(parentPid);
						const previousParent = this.#candidates.get(parentPid);
						if (parent !== undefined && (tokenOwners.has(parentPid) || previousParent?.applicability === "token-verified" && parent.identity === previousParent.identity)) return scoped("current-token-owned-parent");
						if (options.allowCapturedScope !== false && parentPid === options.leaderPid) return scoped("capture-leader-pid");
						visited.add(parentPid);
						const parentRelation = relationFor(parentPid);
						if (parentRelation === undefined) return undefined;
						parentPid = parentRelation.parentPid;
					}
					return undefined;
				};
				const scopeGenerations = new Map();
				const scopeBeforeGenerations = new Map();
				const scopeOwnedPids = new Set();
				for (const observed of options.scopeFacts ?? facts) {
					const fact = observed.beforeExitSettlement ?? observed;
					if (fact.state !== "same-generation" || fact.identityAfter.state !== "readable") continue;
					scopeGenerations.set(fact.process.pid, fact.identityAfter);
					if (fact.identityBefore.state === "readable" && fact.identityAfter.identity === fact.identityBefore.identity) scopeBeforeGenerations.set(fact.process.pid, fact.identityBefore);
					const previous = this.#candidates.get(fact.process.pid);
					if (fact.token.state === "readable" && fact.token.runId === options.runId || previous?.applicability === "token-verified" && previous.identity === fact.identityAfter.identity) scopeOwnedPids.add(fact.process.pid);
				}
				const related = (pid) => {
					const current = findScopeEvidence(pid, sameGeneration, tokenMatchedPids) ?? findScopeEvidence(pid, sameGenerationBefore, tokenMatchedPids);
					if (current !== undefined) return current;
					const original = scopeGenerations.get(pid);
					if (original === undefined || sameGeneration.get(pid)?.identity !== original.identity) return undefined;
					const initial = findScopeEvidence(pid, scopeGenerations, scopeOwnedPids) ?? findScopeEvidence(pid, scopeBeforeGenerations, scopeOwnedPids);
					return initial === undefined ? undefined : "previously-related-generation";
				};
				for (const [pid, previous] of this.#candidates) {
					if (options.nativeExitedPids?.has(pid)) {
						this.#candidates.delete(pid);
						retiredPids.add(pid);
						continue;
					}
					const fact = factsByPid.get(pid);
					if (fact === undefined) continue;
					if (fact.state === "absent" || fact.state === "replaced" || previous.identity !== undefined && fact.identityAfter.state === "readable" && fact.identityAfter.identity !== previous.identity || processIdentityHasExited(fact.identityAfter)) {
						this.#candidates.delete(pid);
						retiredPids.add(pid);
						continue;
					}
					if (fact.state !== "same-generation") {
						uncertainPids.add(pid);
						continue;
					}
					const identity = fact.identityAfter;
					if (identity.state !== "readable") {
						uncertainPids.add(pid);
						continue;
					}
					const matched = fact.token.state === "readable" && fact.token.runId === options.runId;
					if (previous.identity === undefined && !matched) {
						uncertainPids.add(pid);
						this.#candidates.set(pid, {
							...previous,
							process: fact.process,
							token: fact.token,
							...fact.token.state === "unavailable" ? { diagnostic: fact.token.reason } : {}
						});
						continue;
					}
					this.#candidates.set(pid, {
						pid,
						identity: identity.identity,
						process: fact.process,
						applicability: matched || previous.applicability === "token-verified" ? "token-verified" : "related-ownership-unresolved",
						scopeEvidence: matched || previous.applicability === "token-verified" ? "run-token" : related(pid) ?? "previously-related-generation",
						token: fact.token,
						relation: projectObservedRelation(identity.relation),
						...fact.token.state === "unavailable" ? { diagnostic: fact.token.reason } : {}
					});
				}
				for (const fact of facts) {
					const pid = fact.process.pid;
					const matched = fact.token.state === "readable" && fact.token.runId === options.runId;
					const unresolvedReplacement = fact.state === "replaced" && matched;
					if (this.#candidates.has(pid) || retiredPids.has(pid) && fact.state !== "same-generation" && !unresolvedReplacement || fact.state === "absent" || fact.state === "replaced" && !matched || processIdentityHasExited(fact.identityAfter)) continue;
					const identity = fact.identityAfter;
					if (fact.state !== "same-generation" || identity.state !== "readable") {
						if (options.allowCapturedScope === false && !matched && related(pid) === undefined) continue;
						this.#candidates.set(pid, {
							pid,
							identity: undefined,
							process: fact.process,
							applicability: "identity-unresolved",
							scopeEvidence: "native-identity-unresolved",
							token: fact.token,
							relation: undefined,
							...fact.token.state === "unavailable" ? { diagnostic: fact.token.reason } : {}
						});
						uncertainPids.add(pid);
						continue;
					}
					const unresolvedScope = matched ? undefined : related(pid);
					if (!matched && unresolvedScope === undefined) continue;
					this.#candidates.set(pid, {
						pid,
						identity: identity.identity,
						process: fact.process,
						applicability: matched ? "token-verified" : "related-ownership-unresolved",
						scopeEvidence: matched ? "run-token" : unresolvedScope ?? "previously-related-generation",
						token: fact.token,
						relation: projectObservedRelation(identity.relation),
						...fact.token.state === "unavailable" ? { diagnostic: fact.token.reason } : {}
					});
				}
				const retainedOnlyPids = [...this.#candidates.keys()].filter((pid) => !options.listedPids.has(pid));
				this.#coverage = {
					snapshotCount: this.#snapshotCount,
					listedRows: options.listedRows,
					examinedPids: facts.length,
					retainedOnlyPids: retainedOnlyPids.length,
					retainedOwned: [...this.#candidates.values()].filter(({ applicability }) => applicability === "token-verified").length,
					retainedUnresolved: [...this.#candidates.values()].filter(({ applicability }) => applicability !== "token-verified").length,
					uncertainPids: [...uncertainPids].sort((left, right) => left - right),
					processTableCoverage: "unreported-by-host"
				};
				return this.candidates;
			}
			/** Merge current discovery rows with retained candidates without PID-only proof. */
			rowsForObservation(processes) {
				const byPid = new Map(processes.map((process) => [process.pid, process]));
				for (const candidate of this.#candidates.values()) if (!byPid.has(candidate.pid)) byPid.set(candidate.pid, candidate.process);
				return [...byPid.values()];
			}
		};
	})))();
}

// dist/process/ProviderProcess.js
var DEFAULT_TERMINATION_GRACE_MS, DEFAULT_KILL_GRACE_MS, OUTPUT_CLOSE_GRACE_MS, MAX_LATE_OUTPUT_BYTES, outputCheckpoints, incompleteCleanup, spawnOwnedProviderProcess, signalUnreapedGroup, ProviderProcessSupervisor, materializeRuntimeExhaustion, materializeProviderProcessSnapshot, diagnosticEventWithLazySnapshot, EMPTY_CHUNKS, DISCARDED_CHUNK, EMPTY_OUTPUT_BUFFER, materializeCapturedOutput, snapshotOutputBuffer, ProcessOutputCapture, waitForSpawn;
function init_ProviderProcess() {
	return (init_ProviderProcess = __esmMin((() => {
		init_ProcessEventWaiters();
		init_result();
		init_analysisCleanupRelease();
		init_HostPlatform();
		init_DarwinProcessRunTokenReader();
		init_ProcessInspectionCleanup();
		init_ProcessInspectionCancellation();
		init_ProcessAdmissionError();
		init_launchFailure();
		init_WindowsOwnedProcess();
		init_ProcessOutputTokenScanner();
		init_ProcessOwnershipObservation();
		init_ProcessOwnershipEvidence();
		init_snapshotEnvironment();
		init_RuntimeExhaustion();
		init_strictUtf8();
		init_errorMessage();
		DEFAULT_TERMINATION_GRACE_MS = 250;
		DEFAULT_KILL_GRACE_MS = 1e3;
		OUTPUT_CLOSE_GRACE_MS = 1e3;
		MAX_LATE_OUTPUT_BYTES = 64 * 1024;
		outputCheckpoints = new WeakMap();
		incompleteCleanup = (failure) => ({
			status: "incomplete",
			reason: failure.reason,
			cleanupResult: failure
		});
		spawnOwnedProviderProcess = async (options) => {
			assertProcessOwnershipInspectionActive(options.signal);
			await prepareProcessOwnershipInspection(options.signal);
			assertProcessOwnershipInspectionActive(options.signal);
			const platform = options.platform ?? HOST_PLATFORM.platform;
			const sweepTokenOwnedProcesses = options.sweepTokenOwnedProcesses === true && platform !== "win32";
			let captureBaseline;
			if (sweepTokenOwnedProcesses) {
				const capture = systemProcessOwnershipHost.captureBaseline;
				if (capture === undefined) throw new ProcessAdmissionError("baseline_unavailable");
				captureBaseline = await capture(options.signal);
				assertProcessOwnershipInspectionActive(options.signal);
			}
			const hostEnvironment = options.hostEnvironment ?? process.env;
			const selectedEnvironment = mergeEnvironmentOverrides(hostEnvironment, options.env ?? {}, platform);
			const environment = mergeEnvironmentOverrides(selectedEnvironment, { REA_PROCESS_RUN_ID: options.runId }, platform);
			if (platform === "win32" && HOST_PLATFORM.platform === "win32") {
				const child = new WindowsOwnedProcess(options.command, options.arguments, options.cwd, environment, options.windowsVerbatimArguments ?? false, {
					protocolStdin: options.stdin === "pipe",
					...options.memoryLimitBytes === undefined ? {} : { memoryLimitBytes: options.memoryLimitBytes }
				});
				return {
					process: child,
					ownership: {
						runId: options.runId,
						leaderPid: child.pid,
						processGroupId: child.pid,
						expectedParentPid: process.pid
					},
					cleanup: () => child.cleanup()
				};
			}
			if (options.memoryLimitBytes !== undefined) throw new ProcessAdmissionError("memory_limit_unsupported");
			let child;
			try {
				child = spawn(options.command, [...options.arguments], {
					shell: false,
					windowsHide: true,
					stdio: [
						options.stdin ?? "ignore",
						"pipe",
						"pipe"
					],
					detached: platform !== "win32",
					windowsVerbatimArguments: options.windowsVerbatimArguments ?? false,
					env: environment,
					...options.cwd === undefined ? {} : { cwd: options.cwd }
				});
			} catch (cause) {
				throw nameSpawnedExecutable(cause, options.command);
			}
			await waitForSpawn(child);
			const pid = child.pid;
			if (pid === undefined) throw new ProcessAdmissionError("launcher_pid_missing");
			const ownership = {
				runId: options.runId,
				leaderPid: pid,
				processGroupId: pid,
				expectedParentPid: process.pid,
				evidenceOwner: new ProcessOwnershipEvidenceOwner(),
				...sweepTokenOwnedProcesses ? {
					sweepTokenOwnedProcesses: true,
					captureBaseline
				} : {},
				...options.expectedCommand === null ? {} : { expectedCommand: options.expectedCommand ?? options.command }
			};
			return {
				process: child,
				ownership,
				requestStop: (signal) => signalUnreapedGroup(child, pid, signal)
			};
		};
		signalUnreapedGroup = (child, processGroupId, signal) => {
			if (child.exitCode !== null || child.signalCode !== null) return false;
			try {
				process.kill(-processGroupId, signal);
				return true;
			} catch {
				return false;
			}
		};
		ProviderProcessSupervisor = class {
			launch;
			#options;
			#stdout = new ProcessOutputCapture();
			#stderr = new ProcessOutputCapture();
			#exit = new ProcessEventWaiters();
			#outputClose = new ProcessEventWaiters();
			#outputClosed = false;
			#outputIncomplete = false;
			#stdoutObservedBytes = 0;
			#stderrObservedBytes = 0;
			#diagnosticTruncated = false;
			#stdoutMarker;
			#stderrMarker;
			#onStdout = (chunk) => {
				this.#capture("stdout", this.#stdout, chunk);
			};
			#onStderr = (chunk) => {
				this.#capture("stderr", this.#stderr, chunk);
			};
			#onStdoutEnd = () => {
				this.#stdoutMarker?.finish();
			};
			#onStderrEnd = () => {
				this.#stderrMarker?.finish();
			};
			#onStdoutError = (cause) => {
				this.#recordStreamError("stdout", cause);
			};
			#onStderrError = (cause) => {
				this.#recordStreamError("stderr", cause);
			};
			#onExit = (code, signal) => {
				this.#recordExit(code, signal);
			};
			#onClose = (code, signal) => {
				this.#recordExit(code, signal);
				this.#outputClosed = true;
				const onDiagnostic = this.#options.onDiagnostic;
				if (!this.#disposed && onDiagnostic !== undefined) {
					const raw = this.#captureSnapshotRaw();
					onDiagnostic(diagnosticEventWithLazySnapshot({ type: "output-close" }, raw));
				}
				this.#outputClose.notify();
			};
			#onMemoryLimit = () => {
				this.#options.onMemoryLimit?.();
			};
			#onError = (cause) => {
				this.#options.onDiagnostic?.({
					type: "error",
					message: cause.message,
					cause
				});
			};
			#exitObservation;
			#stopPromise;
			#stopRequested = false;
			#release = new AnalysisCleanupRelease();
			#disposed = false;
			#maxAggregateDiagnosticBytes;
			#maxStreamDiagnosticBytes;
			#outputEpoch = 0;
			#inspectionCleanup = new Map();
			constructor(launch, options = {}) {
				this.launch = launch;
				this.#options = options;
				const budget = options.maxDiagnosticBytes;
				if (typeof budget === "number") this.#maxAggregateDiagnosticBytes = budget;
				else if (budget !== undefined) this.#maxStreamDiagnosticBytes = {
					stdout: budget.stdout,
					stderr: budget.stderr
				};
				this.#resetMarkers();
				if (options.captureStdout !== false) this.#attach(launch.process.stdout, "stdout");
				this.#attach(launch.process.stderr, "stderr");
				launch.process.once("exit", this.#onExit);
				launch.process.once("close", this.#onClose);
				launch.process.on("error", this.#onError);
				if (this.#options.onMemoryLimit !== undefined) launch.process.once("memory-limit", this.#onMemoryLimit);
				if (launch.process.exitCode !== null || launch.process.signalCode !== null) this.#recordExit(launch.process.exitCode, launch.process.signalCode);
			}
			/**
			* Recorded process exit without concatenating retained stream diagnostics.
			* Undefined until exit or close is observed.
			*/
			observedExit() {
				const exit = this.#exitObservation;
				if (exit === undefined) return undefined;
				return {
					code: exit.code,
					signal: exit.signal
				};
			}
			/** Whether the process owner acknowledged output closure, separately from exit. */
			observedOutputClose() {
				return this.#outputClosed;
			}
			/** Latest retained output and exit observation, with explicit configured truncation. */
			snapshot() {
				const outputIncomplete = this.#outputIncomplete || this.launch.process.outputIncomplete === true;
				return {
					...this.#diagnosticTruncated || outputIncomplete ? { diagnosticTruncated: true } : {},
					stdout: this.#stdout.snapshot(this.#stdoutObservedBytes),
					stderr: this.#stderr.snapshot(this.#stderrObservedBytes),
					exitCode: this.#exitObservation?.code,
					signal: this.#exitObservation?.signal,
					...this.launch.process.memoryLimitReached === true ? { memoryLimitReached: true } : {},
					...this.#stopRequested ? { stopRequested: true } : {},
					...outputIncomplete ? { outputIncomplete: true } : {},
					...this.#runtimeExhaustionWithin({
						stdout: 0,
						stderr: 0
					})
				};
			}
			/** Capture event-time bytes and flags without materializing UTF-8 strings yet. */
			#captureSnapshotRaw() {
				const outputIncomplete = this.#outputIncomplete || this.launch.process.outputIncomplete === true;
				return {
					diagnosticTruncated: this.#diagnosticTruncated || outputIncomplete,
					stdout: this.#stdout.snapshotRaw(this.#stdoutObservedBytes),
					stderr: this.#stderr.snapshotRaw(this.#stderrObservedBytes),
					exitCode: this.#exitObservation?.code,
					signal: this.#exitObservation?.signal,
					memoryLimitReached: this.launch.process.memoryLimitReached === true,
					stopRequested: this.#stopRequested,
					outputIncomplete,
					runtimeExhaustion: this.#captureRuntimeExhaustionWithin({
						stdout: 0,
						stderr: 0
					})
				};
			}
			/** Mark the current raw-byte position without copying or retaining output. */
			checkpointOutput() {
				const checkpoint = Object.freeze({});
				outputCheckpoints.set(checkpoint, {
					owner: this,
					epoch: this.#outputEpoch,
					stdout: this.#stdoutObservedBytes,
					stderr: this.#stderrObservedBytes
				});
				return checkpoint;
			}
			/** Snapshot only bytes produced after a valid checkpoint on this supervisor. */
			snapshotOutputSince(checkpoint) {
				const position = typeof checkpoint === "object" && checkpoint !== null ? outputCheckpoints.get(checkpoint) : undefined;
				if (position === undefined || position.owner !== this || position.epoch !== this.#outputEpoch) return {
					snapshot: {
						stdout: {
							text: "",
							bytes: 0,
							observedBytes: 0
						},
						stderr: {
							text: "",
							bytes: 0,
							observedBytes: 0
						},
						exitCode: this.#exitObservation?.code,
						signal: this.#exitObservation?.signal,
						outputIncomplete: true,
						diagnosticTruncated: true
					},
					complete: false
				};
				const stdout = this.#stdout.snapshotRange(position.stdout, this.#stdoutObservedBytes);
				const stderr = this.#stderr.snapshotRange(position.stderr, this.#stderrObservedBytes);
				const incomplete = stdout.complete === false || stderr.complete === false || this.#outputIncomplete || this.launch.process.outputIncomplete === true;
				return {
					snapshot: {
						...incomplete ? { diagnosticTruncated: true } : {},
						stdout: stdout.stream,
						stderr: stderr.stream,
						exitCode: this.#exitObservation?.code,
						signal: this.#exitObservation?.signal,
						...this.launch.process.memoryLimitReached === true ? { memoryLimitReached: true } : {},
						...incomplete ? { outputIncomplete: true } : {},
						...this.#runtimeExhaustionWithin(position)
					},
					complete: !incomplete,
					...this.#markersWithin(position)
				};
			}
			#markersWithin(position) {
				const stdout = this.#stdoutMarker?.latestWithin(position.stdout, this.#stdoutObservedBytes);
				const stderr = this.#stderrMarker?.latestWithin(position.stderr, this.#stderrObservedBytes);
				const markers = [...stdout === undefined ? [] : [{
					stream: "stdout",
					...stdout
				}], ...stderr === undefined ? [] : [{
					stream: "stderr",
					...stderr
				}]];
				return markers.length === 0 ? {} : { markers };
			}
			/** The runtime's exhaustion report after a position; stderr is preferred. */
			#captureRuntimeExhaustionWithin(position) {
				const runtime = this.#options.runtime;
				if (runtime === undefined) return undefined;
				const stderr = this.#stderrMarker?.snapshotLatestWithin(position.stderr, this.#stderrObservedBytes);
				if (stderr !== undefined) return {
					runtime,
					stream: "stderr",
					token: stderr
				};
				const stdout = this.#stdoutMarker?.snapshotLatestWithin(position.stdout, this.#stdoutObservedBytes);
				return stdout === undefined ? undefined : {
					runtime,
					stream: "stdout",
					token: stdout
				};
			}
			#runtimeExhaustionWithin(position) {
				const raw = this.#captureRuntimeExhaustionWithin(position);
				return raw === undefined ? {} : { runtimeExhaustion: materializeRuntimeExhaustion(raw) };
			}
			#resetMarkers() {
				const runtime = this.#options.runtime;
				const marker = runtime === undefined ? this.#options.outputToken : RUNTIME_EXHAUSTION_TOKENS[runtime];
				this.#stdoutMarker = marker === undefined ? undefined : new ProcessOutputTokenScanner(marker);
				this.#stderrMarker = marker === undefined ? undefined : new ProcessOutputTokenScanner(marker);
			}
			/** Begin a new observation on a retained process without retaining earlier output. */
			resetOutput() {
				this.#outputEpoch += 1;
				this.#stdout.reset();
				this.#stderr.reset();
				this.#stdoutObservedBytes = 0;
				this.#stderrObservedBytes = 0;
				this.#diagnosticTruncated = false;
				this.#resetMarkers();
			}
			/** Wait for process exit up to a caller-owned bounded interval. */
			async waitForExit(timeoutMs) {
				return this.#exit.wait(this.#exitObservation !== undefined, timeoutMs);
			}
			/** Wait until output streams close; omit the timeout to await physical completion.
			* WindowsOwnedProcess closes only after its whole Job Object settles.
			*/
			async waitForOutputClose(timeoutMs, signal) {
				return this.#outputClose.wait(this.#outputClosed, timeoutMs, signal);
			}
			/** Bound additional retained bytes while still draining all later output. */
			limitAdditionalOutputBytes(maxBytes) {
				if (!Number.isSafeInteger(maxBytes) || maxBytes < 0) throw new RangeError("Additional output limit must be a non-negative safe integer.");
				const retained = this.#stdout.bytes + this.#stderr.bytes;
				const requestedLimit = Math.min(Number.MAX_SAFE_INTEGER, retained + maxBytes);
				this.#maxAggregateDiagnosticBytes = this.#maxAggregateDiagnosticBytes === undefined ? requestedLimit : Math.min(this.#maxAggregateDiagnosticBytes, requestedLimit);
			}
			/** Unreference inherited output pipes without closing streams shared with descendants. */
			unrefOutputStreams() {
				for (const stream of [this.launch.process.stdout, this.launch.process.stderr]) {
					const unref = stream?.unref;
					unref?.call(stream);
				}
			}
			/** Adopt only explicit inspection capabilities into this process owner's existing lifetime. */
			retainInspectionFailure(cause) {
				for (const failure of processInspectionCleanupFailures(cause)) {
					const owner = failure instanceof DarwinProcessOwnershipInspectionError ? failure.cleanupOwner : failure.owner;
					const key = owner ?? failure;
					if (this.#inspectionCleanup.has(key)) continue;
					this.#inspectionCleanup.set(key, {
						failure,
						origin: cause,
						cause: failure instanceof DarwinProcessOwnershipInspectionError ? failure.cleanupFailure ?? failure : failure.cleanupCause
					});
				}
			}
			async #retryInspectionCleanup() {
				for (const [key, retained] of this.#inspectionCleanup) {
					const owner = retained.failure instanceof DarwinProcessOwnershipInspectionError ? retained.failure.cleanupOwner : retained.failure.owner;
					if (owner === undefined) continue;
					try {
						await owner.close();
						this.#inspectionCleanup.delete(key);
					} catch (cause) {
						retained.cause = cause;
					}
				}
			}
			#inspectionCleanupSnapshot() {
				const retained = [...this.#inspectionCleanup.values()];
				return {
					causes: [...new Set(retained.map(({ origin }) => origin))],
					failures: retained.map(({ failure, cause }) => ({
						failure,
						cause
					}))
				};
			}
			/** Retry only held inspection resources; success makes no process-cleanup claim. */
			async retryInspectionCleanup() {
				await this.#retryInspectionCleanup();
				return this.#inspectionCleanup.size === 0 ? ok(undefined) : err(this.#inspectionCleanupSnapshot());
			}
			#inspectionStopFailure(reason) {
				return {
					status: "incomplete",
					reason,
					...this.#inspectionCleanup.size === 0 ? {} : { inspectionCleanup: this.#inspectionCleanupSnapshot() }
				};
			}
			/**
			* Confirmed once a stop proves this process ended; errors reporting the
			* process read it instead of being told.
			*/
			get cleanupRelease() {
				return this.#release;
			}
			/** Share each stop attempt; incomplete cleanup retains ownership and permits retry. */
			stop(options = {}) {
				if (this.launch.ownsProcessLifetime && this.#exitObservation === undefined) this.#stopRequested = true;
				this.#stopPromise ??= this.#stop(options).then((result) => {
					if (result.status === "incomplete") this.#stopPromise = undefined;
					else if (result.status !== "not-owned") this.#release.confirm();
					return result;
				}).catch((cause) => {
					this.#stopPromise = undefined;
					throw cause;
				});
				return this.#stopPromise;
			}
			/** Detach capture and process listeners after an adapter releases ownership. */
			dispose() {
				if (this.#disposed) return;
				if (!this.#outputClosed) this.#outputIncomplete = true;
				this.#disposed = true;
				this.launch.process.stdout?.off("data", this.#onStdout);
				this.launch.process.stdout?.off("error", this.#onStdoutError);
				this.launch.process.stdout?.off("end", this.#onStdoutEnd);
				this.launch.process.stderr?.off("data", this.#onStderr);
				this.launch.process.stderr?.off("error", this.#onStderrError);
				this.launch.process.stderr?.off("end", this.#onStderrEnd);
				this.launch.process.off("exit", this.#onExit);
				this.launch.process.off("close", this.#onClose);
				this.launch.process.off("error", this.#onError);
				this.launch.process.off("memory-limit", this.#onMemoryLimit);
			}
			/** Release event-loop references so incomplete cleanup does not prevent host exit. */
			unref() {
				const process = this.launch.process;
				process.unref?.();
				process.stdin?.unref?.();
				process.stdout?.unref?.();
				process.stderr?.unref?.();
			}
			/** Restore event-loop references when retrying supervised process cleanup. */
			ref() {
				const process = this.launch.process;
				process.ref?.();
				process.stdin?.ref?.();
				process.stdout?.ref?.();
				process.stderr?.ref?.();
			}
			async #stop(options) {
				if (this.launch.ownsProcessLifetime) {
					this.ref();
					this.limitAdditionalOutputBytes(MAX_LATE_OUTPUT_BYTES);
				}
				let completed = false;
				try {
					const result = await this.#stopWithin(options);
					completed = result.status !== "incomplete";
					if (completed && result.status !== "not-owned" && !this.#outputClosed) {
						if (!await this.waitForOutputClose(OUTPUT_CLOSE_GRACE_MS)) {
							this.#outputIncomplete = true;
							this.unref();
						}
					}
					if (!completed) this.unref();
					return result;
				} finally {
					if (completed) this.dispose();
				}
			}
			async #stopWithin(options) {
				try {
					if (!this.launch.ownsProcessLifetime) return { status: "not-owned" };
					await this.#retryInspectionCleanup();
					if (this.#inspectionCleanup.size > 0) return this.#inspectionStopFailure([...this.#inspectionCleanup.values()].map(({ cause }) => errorMessage(cause)).join("; "));
					if (this.launch.cleanup !== undefined) {
						if (options.termination !== undefined && options.cleanupResult === undefined && this.#exitObservation === undefined && this.launch.requestStop?.(options.termination.signal) === true) await this.waitForExit(options.termination.graceMs);
						const graceMs = options.killGraceMs ?? DEFAULT_KILL_GRACE_MS;
						const exitObservedBeforeCleanup = this.#exitObservation !== undefined;
						const cleanup = await this.#ownedCleanup(options.cleanupResult);
						if (!cleanup.cleaned) {
							if (exitObservedBeforeCleanup || !await this.waitForExit(graceMs)) return incompleteCleanup(cleanup);
							const settled = await this.launch.cleanup();
							return settled.cleaned ? { status: "verified-cleanup" } : incompleteCleanup(settled);
						}
						if (await this.waitForExit(graceMs)) return { status: "verified-cleanup" };
						const retried = await this.launch.cleanup();
						if (!retried.cleaned) return incompleteCleanup(retried);
						if (await this.waitForExit(graceMs)) return { status: "verified-cleanup" };
						return {
							status: "incomplete",
							reason: "verified process-group cleanup did not stop the launcher"
						};
					}
					if (this.#exitObservation !== undefined) return { status: "already-exited" };
					this.#signal("SIGTERM");
					if (await this.waitForExit(options.terminationGraceMs ?? DEFAULT_TERMINATION_GRACE_MS)) return { status: "terminated" };
					this.#signal("SIGKILL");
					if (await this.waitForExit(options.killGraceMs ?? DEFAULT_KILL_GRACE_MS)) return { status: "killed" };
					return {
						status: "incomplete",
						reason: "owned provider process did not exit after SIGKILL"
					};
				} catch (cause) {
					this.retainInspectionFailure(cause);
					return this.#inspectionStopFailure(cause instanceof Error ? cause.message : "owned provider process cleanup failed");
				}
			}
			#ownedCleanup(supplied) {
				if (supplied !== undefined) return Promise.resolve(supplied);
				const cleanup = this.launch.cleanup;
				return cleanup === undefined ? Promise.resolve({
					cleaned: false,
					reason: "owned provider process has no cleanup capability"
				}) : cleanup();
			}
			#signal(signal) {
				if (this.#exitObservation !== undefined) return;
				this.launch.process.kill(signal);
			}
			#attach(stream, name) {
				if (name === "stdout") {
					stream?.on("data", this.#onStdout);
					stream?.on("error", this.#onStdoutError);
					stream?.on("end", this.#onStdoutEnd);
				} else {
					stream?.on("data", this.#onStderr);
					stream?.on("error", this.#onStderrError);
					stream?.on("end", this.#onStderrEnd);
				}
			}
			#recordStreamError(stream, cause) {
				this.#outputIncomplete = true;
				this.#options.onDiagnostic?.({
					type: "error",
					message: `${stream} stream failed: ${cause.message}`,
					cause
				});
			}
			#capture(stream, capture, chunk) {
				const bytes = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
				if (stream === "stdout") {
					this.#stdoutMarker?.scan(bytes, this.#stdoutObservedBytes);
					this.#stdoutObservedBytes += bytes.byteLength;
				} else {
					this.#stderrMarker?.scan(bytes, this.#stderrObservedBytes);
					this.#stderrObservedBytes += bytes.byteLength;
				}
				const aggregateRemaining = this.#maxAggregateDiagnosticBytes === undefined ? bytes.byteLength : Math.max(0, this.#maxAggregateDiagnosticBytes - this.#stdout.bytes - this.#stderr.bytes);
				const streamLimit = this.#maxStreamDiagnosticBytes?.[stream];
				const streamRemaining = streamLimit === undefined ? bytes.byteLength : Math.max(0, streamLimit - capture.bytes);
				let truncated;
				if (this.#options.diagnosticRetention === "tail") {
					const limit = Math.min(capture.bytes + aggregateRemaining, streamLimit ?? Number.MAX_SAFE_INTEGER);
					truncated = capture.appendTail(bytes, limit) > 0;
				} else {
					const retained = Math.min(bytes.byteLength, aggregateRemaining, streamRemaining);
					if (retained > 0) capture.append(bytes.subarray(0, retained));
					truncated = retained < bytes.byteLength;
				}
				if (truncated) this.#diagnosticTruncated = true;
				this.#options.onDiagnostic?.({
					type: "output",
					stream,
					bytes: bytes.byteLength,
					totalBytes: stream === "stdout" ? this.#stdoutObservedBytes : this.#stderrObservedBytes,
					...truncated ? { truncated: true } : {}
				});
			}
			#recordExit(code, signal) {
				if (this.#exitObservation !== undefined) return;
				this.#exitObservation = {
					code,
					signal
				};
				this.#exit.notify();
				const onDiagnostic = this.#options.onDiagnostic;
				if (onDiagnostic === undefined) return;
				const raw = this.#captureSnapshotRaw();
				onDiagnostic(diagnosticEventWithLazySnapshot({
					type: "exit",
					code,
					signal
				}, raw));
			}
		};
		materializeRuntimeExhaustion = (raw) => runtimeExhaustion(raw.runtime, raw.stream, materializeProcessOutputToken(raw.token));
		materializeProviderProcessSnapshot = (raw) => ({
			...raw.diagnosticTruncated ? { diagnosticTruncated: true } : {},
			stdout: materializeCapturedOutput(raw.stdout.chunks, raw.stdout.bytes, raw.stdout.observedBytes),
			stderr: materializeCapturedOutput(raw.stderr.chunks, raw.stderr.bytes, raw.stderr.observedBytes),
			exitCode: raw.exitCode,
			signal: raw.signal,
			...raw.memoryLimitReached ? { memoryLimitReached: true } : {},
			...raw.stopRequested ? { stopRequested: true } : {},
			...raw.outputIncomplete ? { outputIncomplete: true } : {},
			...raw.runtimeExhaustion === undefined ? {} : { runtimeExhaustion: materializeRuntimeExhaustion(raw.runtimeExhaustion) }
		});
		diagnosticEventWithLazySnapshot = (fields, raw) => {
			let pending = raw;
			let snapshot;
			return Object.defineProperty({ ...fields }, "snapshot", {
				enumerable: true,
				get() {
					if (snapshot === undefined) {
						snapshot = materializeProviderProcessSnapshot(pending);
						pending = undefined;
					}
					return snapshot;
				}
			});
		};
		EMPTY_CHUNKS = [];
		DISCARDED_CHUNK = Buffer.alloc(0);
		EMPTY_OUTPUT_BUFFER = Buffer.alloc(0);
		materializeCapturedOutput = (chunks, bytes, observedBytes) => {
			const buffer = chunks.length === 0 ? EMPTY_OUTPUT_BUFFER : chunks.length === 1 ? chunks[0] : Buffer.concat(chunks, bytes);
			return snapshotOutputBuffer(buffer, observedBytes);
		};
		snapshotOutputBuffer = (buffer, observedBytes) => {
			if (buffer.byteLength === 0) return {
				text: "",
				bytes: 0,
				observedBytes
			};
			const text = buffer.toString("utf8");
			const invalidUtf8 = !isStrictUtf8(buffer);
			return {
				text,
				bytes: buffer.byteLength,
				observedBytes,
				...invalidUtf8 ? { invalidUtf8: true } : {}
			};
		};
		ProcessOutputCapture = class {
			#chunks = [];
			#head = 0;
			#headOffset = 0;
			#sharedChunks = false;
			#bytes = 0;
			/** Observed bytes before the first retained one, which tail retention dropped. */
			#start = 0;
			get bytes() {
				return this.#bytes;
			}
			#activeChunks() {
				if (this.#head === 0 && this.#headOffset === 0) return this.#chunks;
				const active = this.#chunks.slice(this.#head);
				if (active.length > 0 && this.#headOffset > 0) active[0] = active[0].subarray(this.#headOffset);
				return active;
			}
			#mutableChunks() {
				if (this.#sharedChunks) {
					this.#chunks = this.#chunks.slice();
					this.#sharedChunks = false;
				}
				return this.#chunks;
			}
			reset() {
				if (this.#sharedChunks) {
					this.#chunks = [];
					this.#sharedChunks = false;
				} else {
					this.#chunks.length = 0;
				}
				this.#head = 0;
				this.#headOffset = 0;
				this.#bytes = 0;
				this.#start = 0;
			}
			append(chunk) {
				this.#bytes += chunk.byteLength;
				this.#mutableChunks().push(Buffer.from(chunk));
			}
			/**
			* Keep the latest `limit` bytes; returns how many observed bytes this
			* dropped. A UTF-8 character the cut splits is dropped whole.
			*/
			appendTail(chunk, limit) {
				const before = this.#start;
				const kept = chunk.subarray(Math.max(0, chunk.byteLength - limit));
				this.append(kept);
				this.#start += chunk.byteLength - kept.byteLength;
				const cut = kept.byteLength < chunk.byteLength || this.#bytes > limit;
				this.#dropFront(this.#bytes - limit, cut);
				return this.#start - before;
			}
			/** Drop the first `count` retained bytes and, after a cut, the rest of a character it split. */
			#dropFront(count, cut) {
				let remaining = Math.max(0, count);
				while (this.#head < this.#chunks.length) {
					const first = this.#chunks[this.#head];
					const available = first.byteLength - this.#headOffset;
					let drop = Math.min(remaining, available);
					while (cut && drop < available && ((first[this.#headOffset + drop] ?? 0) & 192) === 128) drop += 1;
					this.#bytes -= drop;
					this.#start += drop;
					remaining -= Math.min(remaining, drop);
					if (drop === available) {
						this.#chunks[this.#head] = DISCARDED_CHUNK;
						this.#head += 1;
						this.#headOffset = 0;
					} else {
						if (drop > 0) this.#headOffset += drop;
						break;
					}
				}
				if (this.#head === this.#chunks.length) {
					if (this.#sharedChunks) {
						this.#chunks = [];
						this.#sharedChunks = false;
					} else {
						this.#chunks.length = 0;
					}
					this.#head = 0;
					this.#headOffset = 0;
				} else if (this.#head >= 64 && this.#head * 2 >= this.#chunks.length) {
					this.#chunks = this.#chunks.slice(this.#head);
					this.#head = 0;
					this.#sharedChunks = false;
				}
			}
			snapshotRaw(observedBytes) {
				if (this.#head >= this.#chunks.length) return {
					chunks: EMPTY_CHUNKS,
					bytes: 0,
					observedBytes
				};
				if (this.#head > 0 || this.#headOffset > 0) {
					this.#chunks = this.#activeChunks();
					this.#head = 0;
					this.#headOffset = 0;
				}
				this.#sharedChunks = true;
				return {
					chunks: this.#chunks,
					bytes: this.#bytes,
					observedBytes
				};
			}
			snapshot(observedBytes) {
				return materializeCapturedOutput(this.#activeChunks(), this.#bytes, observedBytes);
			}
			snapshotRange(start, end) {
				const retainedEnd = this.#start + this.#bytes;
				const availableEnd = Math.max(this.#start, Math.min(end, retainedEnd));
				const availableStart = Math.min(Math.max(start, this.#start), availableEnd);
				const chunks = [];
				let offset = this.#start;
				for (let index = this.#head; index < this.#chunks.length; index += 1) {
					const raw = this.#chunks[index];
					const chunk = index === this.#head && this.#headOffset > 0 ? raw.subarray(this.#headOffset) : raw;
					const chunkEnd = offset + chunk.byteLength;
					const from = Math.max(availableStart, offset);
					const to = Math.min(availableEnd, chunkEnd);
					if (to > from) chunks.push(chunk.subarray(from - offset, to - offset));
					offset = chunkEnd;
					if (offset >= availableEnd) break;
				}
				const buffer = Buffer.concat(chunks, availableEnd - availableStart);
				return {
					stream: snapshotOutputBuffer(buffer, Math.max(0, end - start)),
					complete: start === end || start >= this.#start && start <= retainedEnd && end <= retainedEnd
				};
			}
		};
		waitForSpawn = (child) => new Promise((resolve, reject) => {
			const onSpawn = () => {
				child.off("error", onError);
				resolve();
			};
			const onError = (cause) => {
				child.off("spawn", onSpawn);
				reject(cause);
			};
			child.once("spawn", onSpawn);
			child.once("error", onError);
		});
	})))();
}

export { DARWIN_PROCESS_OWNERSHIP_REMEDIATION, DarwinProcessOwnershipInspectionError, JVM_EXHAUSTION_DETAILS, LINUX_PROCESS_OWNERSHIP_REMEDIATION, LinuxOwnedProcessPrerequisiteError, PROCESS_CLEANUP_VERIFICATION_GRACE_MS, PackagedDarwinHelperError, ProcessAdmissionError, ProcessOwnershipEvidenceOwner, ProcessOwnershipIdentityBatchFailure, ProcessOwnershipInspectionCancelled, ProcessRunTokenReadError, ProcessTableInspectionError, ProviderProcessSupervisor, RUNTIME_EXHAUSTION_AREAS, RUNTIME_EXHAUSTION_TOKENS, SWIFTC_INTERRUPT, assertProcessOwnershipInspectionActive, descendantsOf, describeSystemPs, externalJvmExhaustionRecovery, findPackagedDarwinHelper, init_DarwinProcessRunTokenReader, init_LinuxProcessStat, init_ProcessAdmissionError, init_ProcessInspectionCancellation, init_ProcessInspectionCleanup, init_ProcessInspectionFile, init_ProcessLifecycle, init_ProcessOwnershipEvidence, init_ProcessOwnershipIdentity, init_ProcessOwnershipObservation, init_ProcessOwnershipProcessTree, init_ProcessRunTokenObservations, init_ProviderProcess, init_RuntimeExhaustion, init_packagedDarwinHelper, init_systemPs, init_utf8HeadExcerpt, isProcessInspectionFailure, isProcessOwnershipInspectionCancellation, jvmExhaustionArea, launcherIdentityFailure, liveProcesses, observeOwnedProcessGroups, observeOwnedProcessLineage, observeProcessStartIdentity, observeProcessStartIdentityExit, parseLinuxProcessStat, prepareProcessOwnershipInspection, processIdentityHasExited, processIdentityIsExiting, processInspectionCancellations, processInspectionCleanupFailures, processOwnershipAdmissionRecovery, processRunIdFromEnvironment, readNativeProcessIdentityMap, readProcessInspectionFile, readProcessOwnershipFacts, readProcessRunTokens, readRunTokenCarriers, reobserveUnavailableTokenFacts, resolveSystemPs, rethrowProcessInspectionFailure, runtimeExhaustion, runtimeExhaustionReport, selectCapturedProcessGroupIds, settleExitingProcessIdentities, settleVanishedTokenFacts, signalProcessWithStartIdentity, spawnOwnedProviderProcess, systemProcessOwnershipHost, utf8HeadExcerpt, waitForProcessOwnershipInspection };