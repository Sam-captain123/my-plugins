import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { constants } from "node:fs";
import { access, stat } from "node:fs/promises";
import { isAbsolute, sep } from "node:path";
import { HOST_PLATFORM, init_HostPlatform } from "./cliOutput-BEhRRYpR.js";
import { absoluteCallerPath, init_callerPath, init_reportedSystemCode, reportedSystemCode } from "./peSectionHeader-DEa34S86.js";
import { init_executableSearch, posixPathCandidates } from "./executableSearch-Bv95dwDS.js";
import { addAbortListener } from "node:events";
import { Deadline, init_deadline } from "./ProviderDeadline-Cp2LTS8R.js";

// dist/process/FileDeadline.js
var fileDeadline;
function init_FileDeadline() {
	return (init_FileDeadline = __esmMin((() => {
		init_deadline();
		fileDeadline = (signal, timeoutMs) => {
			const budget = timeoutMs === undefined ? undefined : Deadline.after(timeoutMs);
			let ended;
			let timer;
			let abortListener;
			const disposeAbort = () => {
				abortListener?.[Symbol.dispose]();
				abortListener = undefined;
			};
			const waiters = new Set();
			const interrupt = (by) => {
				if (ended !== undefined) return;
				ended = by;
				if (timer !== undefined) {
					clearTimeout(timer);
					timer = undefined;
				}
				disposeAbort();
				for (const notify of waiters) notify(by);
				waiters.clear();
			};
			const checkDeadline = () => {
				if (ended === undefined && budget?.expired()) interrupt("deadline");
				return ended;
			};
			const arm = () => {
				if (budget !== undefined && checkDeadline() === undefined) timer = setTimeout(arm, budget.remainingMs());
			};
			const cancel = () => {
				if (checkDeadline() === undefined) interrupt("cancellation");
			};
			if (signal?.aborted === true) {
				interrupt("cancellation");
			} else {
				arm();
				if (ended === undefined && signal !== undefined) abortListener = addAbortListener(signal, cancel);
			}
			return {
				get ended() {
					return checkDeadline();
				},
				run: async (start) => {
					const stopped = checkDeadline();
					if (stopped !== undefined) return {
						status: "interrupted",
						by: stopped
					};
					let step;
					try {
						step = start();
					} catch (cause) {
						return {
							status: "rejected",
							cause
						};
					}
					let notify;
					const promise = new Promise((resolve) => {
						if (ended !== undefined) resolve(ended);
						else {
							notify = resolve;
							waiters.add(resolve);
						}
					});
					try {
						return await Promise.race([step.then((value) => {
							const by = checkDeadline();
							return by === undefined ? {
								status: "fulfilled",
								value
							} : {
								status: "interrupted",
								by
							};
						}, (cause) => ({
							status: "rejected",
							cause
						})), promise.then((by) => ({
							status: "interrupted",
							by
						}))]);
					} finally {
						if (notify !== undefined) waiters.delete(notify);
					}
				},
				release: () => {
					if (timer !== undefined) {
						clearTimeout(timer);
						timer = undefined;
					}
					disposeAbort();
				}
			};
		};
	})))();
}

// dist/process/ExecutableLookup.js
/**
* The selected path, or the files a spawned search tries in PATH order, from
* the shared search owner. A relative entry whose working directory cannot be
* read is kept as written and marked `unnamed`; an explicit relative command
* then has no candidate at all.
*/
function* searchCandidates(command, explicit, searchPath, readCwd, located) {
	if (explicit) {
		try {
			yield {
				candidate: located(command),
				entry: command
			};
		} catch (cause) {
			yield {
				candidate: undefined,
				entry: command,
				unnamed: { cause }
			};
		}
		return;
	}
	for (const { path, entry, unresolved } of posixPathCandidates(command, searchPath ?? "/usr/bin:/bin", {
		relativeEntries: "resolve",
		workingDirectory: readCwd,
		unreadableWorkingDirectory: "as-written"
	})) yield {
		candidate: path,
		entry,
		...unresolved === undefined ? {} : { unnamed: unresolved }
	};
}
var lookupExecutable, searchMovesPast, searchesDiffer, PATH_MAX, systemErrorSuffix;
function init_ExecutableLookup() {
	return (init_ExecutableLookup = __esmMin((() => {
		init_callerPath();
		init_HostPlatform();
		init_executableSearch();
		init_FileDeadline();
		init_reportedSystemCode();
		lookupExecutable = async (command, workingDirectory, searchPath, bounds = {}) => {
			const { signal, timeoutMs, stat: stat$1 = stat, access: access$1 = access, platform = HOST_PLATFORM.platform } = bounds;
			const pathMax = PATH_MAX[platform];
			let cwd;
			const readCwd = () => cwd ??= workingDirectory();
			const located = (path) => platform !== "win32" && isAbsolute(path) ? absoluteCallerPath(path) : absoluteCallerPath(path, { cwd: readCwd() });
			const explicit = isAbsolute(command) || command.includes("/") || sep === "\\" && command.includes("\\");
			const deadline = fileDeadline(signal, timeoutMs);
			try {
				const checked = [];
				let selectedPath;
				let deniedAt;
				const deny = (candidate, reason) => {
					if (!explicit) deniedAt ??= {
						candidate,
						reason
					};
				};
				const movedPast = (candidate, code) => {
					checked.push(`${candidate}${systemErrorSuffix(code)}`);
					if (code === "EACCES") deny(candidate, "permission");
				};
				const missing = (stoppedAt) => ({
					status: "missing",
					checked,
					...selectedPath === undefined ? {} : { selectedPath },
					...deniedAt === undefined ? {} : { deniedAt },
					...stoppedAt === undefined ? {} : { stoppedAt: {
						candidate: stoppedAt.candidate,
						...stoppedAt.code === undefined ? {} : { code: stoppedAt.code }
					} }
				});
				for (const { candidate, entry, unnamed } of searchCandidates(command, explicit, searchPath, readCwd, located)) {
					if (candidate === undefined) return {
						status: "no-working-directory",
						cause: unnamed.cause
					};
					const by = deadline.ended;
					if (by !== undefined) return {
						status: "interrupted",
						by,
						candidate
					};
					const entryBytes = Buffer.byteLength(entry);
					if (!explicit && pathMax !== undefined && entryBytes >= pathMax) {
						checked.push(`a PATH entry of ${entryBytes} bytes (skipped)`);
						continue;
					}
					if (explicit) selectedPath = candidate;
					const metadata = await deadline.run(() => stat$1(candidate));
					if (metadata.status === "interrupted") return {
						...metadata,
						candidate
					};
					if (metadata.status === "rejected") {
						const code = reportedSystemCode(metadata.cause);
						if (explicit && (code === "EACCES" || code === "EPERM")) return {
							status: "denied",
							path: candidate,
							code,
							cause: metadata.cause
						};
						movedPast(candidate, code);
						if (searchMovesPast(code)) continue;
						return missing({
							candidate,
							code
						});
					}
					if (!metadata.value.isFile()) {
						checked.push(`${candidate} (not a regular file)`);
						deny(candidate, "not-regular-file");
						continue;
					}
					const executable = await deadline.run(() => access$1(candidate, constants.X_OK));
					if (executable.status === "interrupted") return {
						...executable,
						candidate
					};
					if (executable.status === "fulfilled") return unnamed === undefined ? {
						status: "found",
						path: candidate,
						...selectedPath === undefined ? {} : { selectedPath }
					} : {
						status: "no-working-directory",
						cause: unnamed.cause
					};
					const code = reportedSystemCode(executable.cause);
					movedPast(candidate, code);
					if (!searchMovesPast(code)) return missing({
						candidate,
						code
					});
				}
				return missing();
			} finally {
				deadline.release();
			}
		};
		searchMovesPast = (code) => code === "ENOENT" || code === "ENOTDIR" || code === "EACCES";
		searchesDiffer = (code) => code === "ESTALE" || code === "ENODEV";
		PATH_MAX = {
			linux: 4096,
			darwin: 1024
		};
		systemErrorSuffix = (code) => code === undefined ? "" : ` (${code})`;
	})))();
}

export { fileDeadline, init_ExecutableLookup, init_FileDeadline, lookupExecutable, searchMovesPast, searchesDiffer };