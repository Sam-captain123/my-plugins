import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { HOST_PLATFORM, PRODUCT_IDENTITY, errorMessage, init_HostPlatform, init_errorMessage, init_identity, init_safeJson, safeParseJson } from "./cliOutput-BEhRRYpR.js";
import { realpath, stat } from "node:fs/promises";
import { absoluteCallerPath, init_callerPath } from "./peSectionHeader-DEa34S86.js";
import { basename, dirname, join, resolve, win32 } from "node:path";
import { fileURLToPath } from "node:url";
import { lt, valid } from "semver";
import { err, init_result, ok } from "./cliBuiltinArguments-0yBMiUKC.js";
import { z } from "zod";
import { spawn } from "cross-spawn";
import { spawn as spawn$1 } from "node:child_process";
import { init_snapshotEnvironment, snapshotEnvironment } from "./snapshotEnvironment-B12-ZiB4.js";
import { homeDirectoryFromEnvironment, init_homeDirectory } from "./homeDirectory-BFgwZQCn.js";
import { ArtifactResourceScope, init_ArtifactResourceScope, init_resources } from "./resources-CK9M-Lve.js";
import { init_ClientRegistrationIdentity, withoutPackageRunnerIdentity } from "./commandSuggestion-Bvphe50D.js";
import { ProviderStartupDeadline, execFileOutput, execFileOutputFailure, init_ExecFileOutput, init_ProviderDeadline } from "./ProviderDeadline-Cp2LTS8R.js";
import { findWindowsExecutable, init_WindowsExecutable } from "./WindowsExecutable-CbTcMG39.js";
import { ProviderProcessSupervisor, init_ProviderProcess } from "./ProviderProcess-CVtti1Bh.js";
import { init_WindowsBatchCommand, isWindowsBatchFile, windowsBatchCommand } from "./WindowsBatchCommand-fiDt1rop.js";
import { init_Update, init_UpdateMaintenance, planIntegrationMaintenance, updateInstallCommand } from "./Update-DcoS3P7x.js";
import { Writable } from "node:stream";
import { finished as finished$1 } from "node:stream/promises";

// dist/frida/FridaBindingReadiness.js
var PROBE_TIMEOUT_MS, PROBE_OUTPUT_BYTES, probe, responseSchema, fridaBindingReadiness;
function init_FridaBindingReadiness() {
	return (init_FridaBindingReadiness = __esmMin((() => {
		init_safeJson();
		init_errorMessage();
		init_ExecFileOutput();
		PROBE_TIMEOUT_MS = 1e4;
		PROBE_OUTPUT_BYTES = 64 * 1024;
		probe = String.raw`
import { createRequire, findPackageJSON } from "node:module";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
const report = (result) => process.stdout.write(JSON.stringify(result), () => process.exit(0));
const root = pathToFileURL(join(process.argv[1], "package.json"));
const check = async () => {
  let manifest;
  let installScript = false;
  try {
    manifest = findPackageJSON("frida", root);
    if (manifest !== undefined) {
      const metadata = JSON.parse(await readFile(manifest, "utf8"));
      installScript = typeof metadata?.scripts?.install === "string" && metadata.scripts.install.length > 0;
    }
  } catch (cause) {
    return { status: cause?.code === "ERR_MODULE_NOT_FOUND" ? "absent" : "unknown", detail: String(cause) };
  }
  try {
    const entry = createRequire(root).resolve("frida");
    const module = await import(pathToFileURL(entry).href);
    if (typeof module.getDeviceManager !== "function") throw new TypeError("Frida does not export getDeviceManager.");
    return { status: "ready" };
  } catch (cause) {
    return { status: "unavailable", detail: String(cause), ...(manifest === undefined || !installScript ? {} : { manifest }) };
  }
};
report(await check());
`;
		responseSchema = z.discriminatedUnion("status", [
			z.object({ status: z.literal("ready") }),
			z.object({
				status: z.literal("absent"),
				detail: z.string()
			}),
			z.object({
				status: z.literal("unknown"),
				detail: z.string()
			}),
			z.object({
				status: z.literal("unavailable"),
				detail: z.string(),
				manifest: z.string().optional()
			})
		]);
		fridaBindingReadiness = async (packageRoot, manager, environment) => {
			const identity = {
				provider: "frida",
				scope: "native-module"
			};
			const unknown = (detail) => ({
				...identity,
				status: "unknown",
				reason: "probe-failed",
				detail,
				remediation: "Frida native module readiness could not be checked. Inspect the diagnostic, then rerun rea update."
			});
			try {
				const output = await execFileOutput(process.execPath, [
					"--input-type=module",
					"-e",
					probe,
					packageRoot
				], {
					cwd: packageRoot,
					env: environment,
					windowsHide: true,
					timeout: PROBE_TIMEOUT_MS,
					stopSignal: "SIGTERM",
					maxBuffer: PROBE_OUTPUT_BYTES
				});
				const decoded = safeParseJson(output.stdout);
				if (!decoded.ok) return unknown(`${decoded.error}\nstdout:\n${output.stdout}\nstderr:\n${output.stderr}`);
				const parsed = responseSchema.safeParse(decoded.value);
				if (!parsed.success) return unknown(`Frida readiness probe returned an invalid response.\nstdout:\n${output.stdout}\nstderr:\n${output.stderr}`);
				const result = parsed.data;
				if (result.status === "ready") return {
					...identity,
					status: "ready"
				};
				const detail = output.stderr.length === 0 ? result.detail : `${result.detail}\nstderr:\n${output.stderr}`;
				if (result.status === "unknown") return unknown(detail);
				if (result.status === "absent") return {
					...identity,
					status: "unavailable",
					reason: "dependency-absent",
					detail,
					remediation: "Frida is not installed. Reinstall REA with its owning package manager, including optional dependencies, to use Frida instrumentation; then rerun rea update."
				};
				const fridaRoot = result.manifest === undefined ? undefined : dirname(result.manifest);
				return {
					...identity,
					status: "unavailable",
					reason: "module-load-failed",
					detail,
					remediation: fridaRoot === undefined ? "Frida could not load. Inspect the diagnostic and repair this installation, then rerun rea update." : "Frida could not load. Run the recovery command in its working directory to execute Frida's install script (it may download or build its native binding), then rerun rea update. Other dependency install scripts remain disabled during updates.",
					...fridaRoot === undefined ? {} : { recovery: {
						command: manager === "npm" ? [
							"npm",
							"--prefix",
							fridaRoot,
							"run",
							"install",
							"--ignore-scripts=false"
						] : [
							"bun",
							"run",
							"--cwd",
							fridaRoot,
							"install"
						],
						workingDirectory: packageRoot
					} }
				};
			} catch (cause) {
				const message = errorMessage(cause);
				const capture = execFileOutputFailure(cause);
				if (capture === undefined) return unknown(message);
				const { stdout, stderr, ...metadata } = capture;
				return unknown(`${message}\nProcess: ${JSON.stringify(metadata)}\nstdout:\n${stdout}\nstderr:\n${stderr}`);
			}
		};
	})))();
}

// dist/application/UpdateCommandProgress.js
var UpdateCommandProgress;
function init_UpdateCommandProgress() {
	return (init_UpdateCommandProgress = __esmMin((() => {
		UpdateCommandProgress = class {
			destination;
			#streams = [];
			#sink;
			#finished;
			#closing;
			#failed = false;
			#pendingWrites = 0;
			#closed = false;
			#onDestinationError = (cause) => {
				this.#failDestination(cause);
			};
			#onDestinationClose = () => {
				this.#failDestination(new Error("progress destination closed before collection completed"));
			};
			constructor(destination) {
				this.destination = destination;
				this.#sink = new Writable({ write: (chunk, encoding, callback) => {
					this.#pendingWrites++;
					let settled = false;
					const acknowledge = (cause) => {
						if (settled) return;
						settled = true;
						this.#pendingWrites--;
						callback(cause);
						setImmediate(() => this.#releaseDestination());
					};
					try {
						destination.write(chunk, encoding, acknowledge);
					} catch (cause) {
						acknowledge(cause instanceof Error ? cause : new Error(String(cause)));
					}
				} });
				this.#finished = finished$1(this.#sink, { cleanup: true }).then(() => undefined, (cause) => {
					this.#failed = true;
					for (const stream of this.#streams) {
						stream.unpipe(this.#sink);
						stream.resume();
					}
					return cause instanceof Error ? cause : new Error(String(cause));
				});
				destination.on("error", this.#onDestinationError);
				destination.on("close", this.#onDestinationClose);
				if (destination.destroyed) this.#onDestinationClose();
			}
			pipe(stream) {
				this.#streams.push(stream);
				if (this.#failed) stream.resume();
				else stream.pipe(this.#sink, { end: false });
			}
			close() {
				this.#closing ??= this.#close();
				return this.#closing;
			}
			async #close() {
				for (const stream of this.#streams) stream.unpipe(this.#sink);
				this.#sink.end();
				try {
					return await this.#finished;
				} finally {
					this.#closed = true;
					setImmediate(() => this.#releaseDestination());
				}
			}
			#releaseDestination() {
				if (this.#closed && this.#pendingWrites === 0) {
					this.destination.off("error", this.#onDestinationError);
					this.destination.off("close", this.#onDestinationClose);
				}
			}
			#failDestination(cause) {
				if (!this.#sink.destroyed && !this.#sink.writableFinished) this.#sink.destroy(cause);
			}
		};
	})))();
}

// dist/application/UpdateCommandRunner.js
var UPDATE_COMMAND_OUTPUT_BYTES, UPDATE_PROBE_TIMEOUT_MS, commandFailure, UpdateCommandRunner, runUpdateProcess, probeFailureDetail;
function init_UpdateCommandRunner() {
	return (init_UpdateCommandRunner = __esmMin((() => {
		init_HostPlatform();
		init_snapshotEnvironment();
		init_WindowsExecutable();
		init_WindowsBatchCommand();
		init_resources();
		init_ProviderProcess();
		init_ProviderDeadline();
		init_result();
		init_UpdateCommandProgress();
		init_ClientRegistrationIdentity();
		init_errorMessage();
		UPDATE_COMMAND_OUTPUT_BYTES = 4 * 1024 * 1024;
		UPDATE_PROBE_TIMEOUT_MS = 1e4;
		commandFailure = (detail, kind = "execution") => err({
			kind,
			detail
		});
		UpdateCommandRunner = class {
			probeTimeoutMs;
			#resources = new ArtifactResourceScope();
			#controller = new AbortController();
			constructor(probeTimeoutMs = UPDATE_PROBE_TIMEOUT_MS) {
				this.probeTimeoutMs = probeTimeoutMs;
			}
			async runProbe(command, environment, output = "structured", workingDirectory) {
				if (this.#controller.signal.aborted) return commandFailure("Update command runner is closed.");
				const deadline = new ProviderStartupDeadline(this.probeTimeoutMs, this.#controller.signal);
				try {
					return await this.#resources.run(() => runUpdateProcess(command, environment, output, workingDirectory, "complete", this.#resources, deadline.signal, deadline));
				} catch (cause) {
					return commandFailure(errorMessage(cause));
				} finally {
					deadline.dispose();
				}
			}
			async runInstall(command, environment, output, workingDirectory) {
				if (this.#controller.signal.aborted) return err("Update command runner is closed.");
				return this.#resources.run(() => runUpdateProcess(command, environment, output, workingDirectory, "diagnostics", this.#resources, this.#controller.signal)).then((result) => result.ok ? result : err(result.error.detail)).catch((cause) => err(errorMessage(cause)));
			}
			close() {
				this.#controller.abort(new Error("Update command runner closed."));
				return this.#resources.close();
			}
		};
		runUpdateProcess = async (command, selectedEnvironment, output, workingDirectory, retention, resources, lookupSignal, probe) => {
			if (probe?.signal.aborted) return commandFailure("Update metadata probe cancelled before launch.");
			const [executable, ...args] = command;
			if (executable === undefined) return commandFailure("No executable supplied.", "launch");
			const { platform } = HOST_PLATFORM;
			const environment = snapshotEnvironment(withoutPackageRunnerIdentity(selectedEnvironment, platform), platform);
			let selectedExecutable = executable;
			let selectedArguments = args;
			let windowsVerbatimArguments = false;
			if (platform === "win32") {
				if (!win32.isAbsolute(executable) && !/[\\/]/u.test(executable) && win32.parse(executable).root === "") {
					const found = await findWindowsExecutable(executable, environment, {
						signal: lookupSignal,
						allowBatch: true,
						...workingDirectory === undefined ? {} : { cwd: workingDirectory }
					});
					if (!found.ok) {
						const failure = found.error;
						return commandFailure(failure.kind === "interrupted" ? "Update command PATH lookup interrupted before launch." : failure.kind === "inspection" ? `Update command PATH candidate could not be inspected: ${failure.path} (${failure.code ?? "unknown"}).` : failure.kind === "invalid_extension" ? `Invalid Windows PATHEXT extension: ${failure.extension}` : `Update executable was not found on the selected Windows PATH/PATHEXT: ${executable}`, failure.kind === "interrupted" ? "execution" : "launch");
					}
					selectedExecutable = found.value;
				} else {
					selectedExecutable = win32.resolve(workingDirectory ?? process.cwd(), executable);
				}
				if (isWindowsBatchFile(selectedExecutable)) {
					const invocation = windowsBatchCommand({
						environment,
						batchPath: selectedExecutable,
						arguments: args
					});
					selectedExecutable = invocation.command;
					selectedArguments = [...invocation.arguments];
					windowsVerbatimArguments = true;
				}
			}
			if (lookupSignal.aborted) return commandFailure("Update command cancelled before launch.");
			let child;
			try {
				child = (platform === "win32" ? spawn$1 : spawn)(selectedExecutable, selectedArguments, {
					stdio: [
						"ignore",
						"pipe",
						"pipe"
					],
					env: environment,
					windowsHide: true,
					windowsVerbatimArguments,
					...workingDirectory === undefined ? {} : { cwd: workingDirectory }
				});
			} catch (cause) {
				return commandFailure(errorMessage(cause), "launch");
			}
			let spawned = false;
			child.once("spawn", () => {
				spawned = true;
			});
			let processFailure;
			const supervisor = new ProviderProcessSupervisor({
				process: child,
				ownsProcessLifetime: true
			}, {
				maxDiagnosticBytes: UPDATE_COMMAND_OUTPUT_BYTES,
				onDiagnostic: (event) => {
					if (event.type === "error") processFailure ??= event.message;
				}
			});
			const progress = output === "human" ? new UpdateCommandProgress(process.stderr) : undefined;
			if (progress !== undefined) {
				for (const stream of [child.stdout, child.stderr]) if (stream !== null) progress.pipe(stream);
			}
			let retained = false;
			try {
				const completed = await supervisor.waitForOutputClose(undefined, probe?.signal);
				let interrupted;
				if (!completed) {
					interrupted = probe?.interruption === "timeout" ? `Update metadata probe timed out after ${String(probe.timeoutMs)} ms.` : "Update metadata probe cancelled.";
					const stopped = await supervisor.stop();
					if (stopped.status === "incomplete") {
						retained = true;
						resources.retain({
							kind: "lease",
							resource: executable,
							lease: { release: async () => {
								const retried = await supervisor.stop();
								if (retried.status === "incomplete") throw new Error(retried.reason);
							} }
						});
						interrupted += ` Cleanup incomplete: ${stopped.reason}`;
					}
				}
				const progressFailure = await progress?.close();
				const snapshot = supervisor.snapshot();
				if (processFailure !== undefined) return commandFailure(probeFailureDetail(interrupted === undefined ? processFailure : `${processFailure} ${interrupted}`, snapshot), spawned ? "execution" : "launch");
				if (interrupted !== undefined) return commandFailure(probeFailureDetail(interrupted, snapshot));
				if (snapshot.outputIncomplete === true) return commandFailure("Update command output did not close completely.");
				if (retention === "complete" && snapshot.diagnosticTruncated === true) return commandFailure(`Update command output exceeded the ${UPDATE_COMMAND_OUTPUT_BYTES}-byte complete-output retention budget; reply was not accepted.`);
				if (snapshot.exitCode !== 0 || snapshot.signal !== null) {
					const detail = snapshot.stderr.text.trim() || snapshot.stdout.text.trim() || (typeof snapshot.signal === "string" ? `Process terminated by ${snapshot.signal}.` : typeof snapshot.exitCode === "number" ? `Process exited with code ${snapshot.exitCode}.` : "Update command failed without a recorded exit status.");
					return commandFailure(snapshot.diagnosticTruncated ? `${detail}\n[Update diagnostics truncated at ${UPDATE_COMMAND_OUTPUT_BYTES} bytes; later output omitted.]` : detail);
				}
				if (retention === "complete" && (snapshot.stdout.invalidUtf8 || snapshot.stderr.invalidUtf8)) return commandFailure("Update command returned invalid UTF-8; complete output is unavailable.");
				if (progressFailure !== undefined) return commandFailure(`Update progress output failed: ${progressFailure.message}`);
				if (probe?.interruption !== undefined) return commandFailure(probeFailureDetail(probe.interruption === "timeout" ? `Update metadata probe timed out after ${String(probe.timeoutMs)} ms.` : "Update metadata probe cancelled.", snapshot));
				return ok(retention === "diagnostics" ? "" : snapshot.stdout.text.trim());
			} finally {
				if (!retained) supervisor.dispose();
				await progress?.close();
			}
		};
		probeFailureDetail = (reason, snapshot) => [
			reason,
			snapshot.stdout.text === "" ? "" : `stdout: ${snapshot.stdout.text}`,
			snapshot.stderr.text === "" ? "" : `stderr: ${snapshot.stderr.text}`,
			snapshot.diagnosticTruncated ? "[Update diagnostics truncated.]" : "",
			snapshot.outputIncomplete ? "[Update output did not close completely.]" : ""
		].filter((part) => part !== "").join("\n");
	})))();
}

// dist/application/UpdateRuntime.js
var detectNpmInstallation, nonemptyEnvironment, bunGlobalDirectory, detectBunInstallation, INVALID_NPM_RELEASE_METADATA, BUN_LATEST_VERSION_COMMAND, npmLatestVersionCommand, parseNpmLatestVersion, npmReleaseLookup, isFile, packageManagerContext, systemUpdateHost;
function init_UpdateRuntime() {
	return (init_UpdateRuntime = __esmMin((() => {
		init_HostPlatform();
		init_homeDirectory();
		init_callerPath();
		init_identity();
		init_resources();
		init_result();
		init_safeJson();
		init_Update();
		init_UpdateMaintenance();
		init_ClientRegistrationIdentity();
		init_FridaBindingReadiness();
		init_UpdateCommandRunner();
		init_errorMessage();
		detectNpmInstallation = async (packageRoot, host) => {
			let canonicalPackageRoot;
			try {
				canonicalPackageRoot = await host.canonicalPath(packageRoot);
			} catch (cause) {
				void cause;
				return undefined;
			}
			try {
				const npmRoot = await host.globalRoot();
				const globalPackageRoot = await host.canonicalPath(resolve(npmRoot, PRODUCT_IDENTITY.packageName));
				if (canonicalPackageRoot === globalPackageRoot) {
					const prefix = await host.globalPrefix();
					return prefix.length === 0 ? undefined : {
						manager: "npm",
						prefix,
						packageRoot: canonicalPackageRoot
					};
				}
			} catch (cause) {
				void cause;
			}
			const nodeModules = dirname(canonicalPackageRoot);
			const library = dirname(nodeModules);
			if (basename(canonicalPackageRoot) !== PRODUCT_IDENTITY.packageName || basename(nodeModules) !== "node_modules" || basename(library) !== "lib") return undefined;
			return {
				manager: "npm",
				prefix: dirname(library),
				packageRoot: canonicalPackageRoot
			};
		};
		nonemptyEnvironment = (value) => value === undefined || value.length === 0 ? undefined : value;
		bunGlobalDirectory = (environment, platform) => {
			const explicit = nonemptyEnvironment(environment.BUN_INSTALL_GLOBAL_DIR);
			if (explicit !== undefined) return absoluteCallerPath(explicit);
			const installRoot = nonemptyEnvironment(environment.BUN_INSTALL);
			if (installRoot !== undefined) return resolve(installRoot, "install", "global");
			const cacheRoot = nonemptyEnvironment(environment.XDG_CACHE_HOME) ?? homeDirectoryFromEnvironment(environment, platform);
			return resolve(cacheRoot, ".bun", "install", "global");
		};
		detectBunInstallation = async (packageRoot, globalDirectory, host) => {
			try {
				const canonicalPackageRoot = await host.canonicalPath(packageRoot);
				const canonicalGlobalDirectory = await host.canonicalPath(globalDirectory);
				const globalPackageRoot = await host.canonicalPath(join(canonicalGlobalDirectory, "node_modules", PRODUCT_IDENTITY.packageName));
				if (canonicalPackageRoot !== globalPackageRoot || !await host.isFile(join(canonicalGlobalDirectory, "package.json"))) return undefined;
				return {
					manager: "bun",
					globalDirectory: canonicalGlobalDirectory,
					packageRoot: canonicalPackageRoot
				};
			} catch (cause) {
				void cause;
				return undefined;
			}
		};
		INVALID_NPM_RELEASE_METADATA = "Invalid npm release metadata: expected a version string or a single-element version array.";
		BUN_LATEST_VERSION_COMMAND = [
			"bun",
			"info",
			PRODUCT_IDENTITY.packageName,
			"dist-tags.latest",
			"--json"
		];
		npmLatestVersionCommand = (installation) => [
			"npm",
			"view",
			"--global",
			...installation === undefined ? [] : ["--prefix", installation.prefix],
			PRODUCT_IDENTITY.packageName,
			"dist-tags.latest",
			"--json",
			"--fetch-retries=0",
			"--fetch-timeout=10000"
		];
		parseNpmLatestVersion = (metadata) => {
			const decoded = safeParseJson(metadata);
			if (!decoded.ok) return decoded;
			const { value } = decoded;
			const version = Array.isArray(value) && value.length === 1 ? value[0] : value;
			return typeof version === "string" && version.length > 0 ? ok(version) : err(INVALID_NPM_RELEASE_METADATA);
		};
		npmReleaseLookup = (response) => {
			if (!response.ok) return err({
				kind: "unavailable",
				detail: response.error
			});
			const parsed = parseNpmLatestVersion(response.value);
			return parsed.ok ? ok(parsed.value) : err({
				kind: "invalid-metadata",
				detail: parsed.error
			});
		};
		isFile = async (path) => {
			try {
				return (await stat(path)).isFile();
			} catch (cause) {
				void cause;
				return false;
			}
		};
		packageManagerContext = (installation, environment) => installation?.manager === "bun" ? {
			environment: {
				...environment,
				BUN_INSTALL_GLOBAL_DIR: installation.globalDirectory
			},
			workingDirectory: installation.globalDirectory
		} : {
			environment,
			workingDirectory: undefined
		};
		systemUpdateHost = (packageRoot = fileURLToPath(new URL("../..", new URL("../application/UpdateRuntime.js", import.meta.url).href)), home = undefined, environment = process.env, platform = HOST_PLATFORM.platform) => {
			const resources = new ArtifactResourceScope();
			const commands = new UpdateCommandRunner();
			const requireOutput = async (command) => {
				const result = await commands.runProbe(command, environment);
				if (!result.ok) throw new Error(result.error.detail);
				return result.value;
			};
			return {
				installation: async () => await detectBunInstallation(packageRoot, bunGlobalDirectory(environment, platform), {
					canonicalPath: realpath,
					isFile
				}) ?? detectNpmInstallation(packageRoot, {
					canonicalPath: realpath,
					globalRoot: () => requireOutput([
						"npm",
						"root",
						"--global"
					]),
					globalPrefix: () => requireOutput([
						"npm",
						"prefix",
						"--global"
					])
				}),
				latestVersion: async (installation) => {
					const context = packageManagerContext(installation, environment);
					if (installation?.manager === "bun") {
						const version = await commands.runProbe(["bun", "--version"], context.environment, "structured", context.workingDirectory);
						if (!version.ok) return err({
							kind: "package-manager-unavailable",
							manager: "bun",
							detail: version.error.detail
						});
						const bunVersion = valid(version.value);
						if (bunVersion === null || lt(bunVersion, "1.2.17")) return err({
							kind: "unsupported-package-manager",
							detail: `REA updates for Bun global installations require Bun 1.2.17 or later; bun --version returned ${JSON.stringify(version.value)}. Upgrade Bun manually, then rerun rea update.`
						});
					}
					const result = await commands.runProbe(installation?.manager === "bun" ? BUN_LATEST_VERSION_COMMAND : npmLatestVersionCommand(installation), context.environment, "structured", context.workingDirectory);
					if (!result.ok && result.error.kind === "launch") return err({
						kind: "package-manager-unavailable",
						manager: installation?.manager ?? "npm",
						detail: result.error.detail
					});
					return npmReleaseLookup(result.ok ? result : err(result.error.detail));
				},
				installVersion: async (installation, version, output) => {
					const context = packageManagerContext(installation, environment);
					const result = await commands.runInstall(updateInstallCommand(installation, version), context.environment, output, context.workingDirectory);
					return result.ok ? ok(undefined) : result;
				},
				installedVersion: async (installation) => {
					const result = await commands.runProbe([
						process.execPath,
						join(installation.packageRoot, "scripts", "rea.mjs"),
						"--version"
					], environment);
					return result.ok ? result : err(result.error.detail);
				},
				optionalProviderReadiness: async (installation) => [await fridaBindingReadiness(installation.packageRoot, installation.manager, withoutPackageRunnerIdentity(environment, platform))],
				planMaintenance: (installation) => planIntegrationMaintenance(home ?? homeDirectoryFromEnvironment(environment, platform), join(installation.packageRoot, "scripts", "rea.mjs"), environment, async (command) => {
					const result = await commands.runProbe(command, environment);
					return result.ok ? result : err(result.error.detail);
				}, {
					platform,
					resources
				}),
				close: async () => {
					const results = await Promise.allSettled([commands.close(), resources.close()]);
					const failures = results.flatMap((result) => result.status === "rejected" ? [errorMessage(result.reason)] : []);
					return failures.length === 0 ? undefined : `Update resource cleanup failed: ${failures.join("; ")}`;
				}
			};
		};
	})))();
}

init_UpdateRuntime();
export { bunGlobalDirectory, detectBunInstallation, detectNpmInstallation, systemUpdateHost };