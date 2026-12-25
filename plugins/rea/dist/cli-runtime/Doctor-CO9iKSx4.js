import { __esmMin, __exportAll } from "./rolldown-runtime-CMYIdR5l.js";
import { AnalysisCancelledError, AnalysisError, BinaryTargetError, DESKTOP_BUILD_PROVIDER_ID, HOST_PLATFORM, MAX_NODE_TIMER_DELAY_MS, OwnerCancellation, PRODUCT_IDENTITY, ProviderAdapterError, ProviderCleanupError, SDK_IDENTITY, SUPPORTED_NODE_VERSION_PROSE, analysisErrorRemediationAction, cancelledBy, carriedReason, errorMessage, init_HostPlatform, init_analysisErrorBase, init_analysisErrorCore, init_analysisErrorPresentation, init_analysisErrorProjection, init_analysisResourceLimits, init_configurationErrors, init_doctorProviderIds, init_errorMessage, init_identity, init_jsonValue, init_providerAdapterError, init_providerCleanupError, init_runtimeVersion, isDesktopBuildCheck, javaScriptRuntime, jsonValueSchema, projectAnalysisError, reportedRuntimeVersion, supportsJavaScriptRuntime } from "./cliOutput-BEhRRYpR.js";
import { analysisErrorWithCleanupDependencies, appendCallerPath, init_analysisErrorCleanup, init_callerPath } from "./peSectionHeader-DEa34S86.js";
import { constants } from "node:fs";
import { access, readFile, realpath, stat } from "node:fs/promises";
import { join, posix, win32 } from "node:path";
import { z } from "zod";
import { err, init_result, ok } from "./cliBuiltinArguments-0yBMiUKC.js";
import { blocksProcessStart, init_processStart } from "./processStart-CvtrHjGd.js";
import { init_snapshotEnvironment, omitEnvironmentSettings, snapshotEnvironment } from "./snapshotEnvironment-B12-ZiB4.js";
import { homeDirectoryFromEnvironment, init_homeDirectory, selectedHomeDirectorySettings } from "./homeDirectory-BFgwZQCn.js";
import { AnalysisCleanupLease, ArtifactReaderFailure, ArtifactResourceScope, bindArtifactFileCleanup, init_AnalysisCleanupLease, init_ArtifactFileOperation, init_ArtifactReader, init_ArtifactResourceScope, init_resources } from "./resources-CK9M-Lve.js";
import { init_windowsNativeArtifactHost, windowsNativeHostSupported } from "./WindowsNativeLoader-CycqjUDZ.js";
import { hexDigits, init_ClientRegistrationIdentity, init_PackageRunnerCachePath, invokingPackageRunner, npxCache, packageRunnerSegments, segmentAt } from "./commandSuggestion-Bvphe50D.js";
import { init_canonicalOrdering, uniqueSorted } from "./canonicalOrdering-CSAABkw8.js";
import { init_parseConfig, inspectNativeAnalysisConfiguration } from "./parseConfig-OhXKO34p.js";
import { init_SupportedClients, manualRegistrationRemediation, tccDisclaimingClientDisplayName } from "./SupportedClients-BTHVTir8.js";
import { ExecFileOutputCancelledError, execFileFailureCapturedOutput, execFileOutput, execFileOutputFailure, init_ExecFileOutput } from "./ProviderDeadline-Cp2LTS8R.js";
import { init_toolSetupRemediation, toolSetupRemediation } from "./toolSetupRemediation-BGPgbSs3.js";
import { init_SetupSkill, readInstalledSkillIdentity } from "./SetupSkill-Bev-B7ly.js";
import { RECORDED_DEFAULT_CATALOG_IDENTITY, init_recordedCatalogDigests } from "./recordedCatalogDigests-B74o_JM9.js";
import { DESKTOP_EXPORT_FRAMEWORK_VERSION, init_appExport } from "./appExport-Cq_mQgDp.js";
import { hopperHostSupported, hopperLauncherDiscovery, init_HopperLauncherDiscovery, init_MacHopperPaths, readMacHopperRenamedLauncherCandidates, unsupportedHopperHostAdvice } from "./HopperLauncherDiscovery-BmUO7S3E.js";
import { LINUX_HOPPER_SETUP_HOSTS, hopperSetupSupport, init_LinuxHopper, init_macosVersion, inspectLinuxHopperLauncher, linuxSharedLibrariesAvailable, macosMajorVersion, readLinuxDistribution, supportsReaHost } from "./LinuxHopper-DPJ1wy0X.js";
import { init_LinuxHopperCacheDirectory, linuxHopperReleaseCacheLocationSettings } from "./LinuxHopperCacheDirectory-DQ_CzIaX.js";
import { copyableProviderRegistrationSettings, init_ClientRegistrationStatus, init_SetupRegistrationEnvironment, readClientRegistrationStatuses, registrationSpelledSettings } from "./SetupRegistrationEnvironment-3qBOHsEc.js";

// dist/application/homebrew.js
var HOMEBREW_COMMANDS, probeHomebrew, caskDirectoriesSchema, caskConfigSchema, installedCaskAppdir;
function init_homebrew() {
	return (init_homebrew = __esmMin((() => {
		init_callerPath();
		HOMEBREW_COMMANDS = [
			"brew",
			"/opt/homebrew/bin/brew",
			"/usr/local/bin/brew"
		];
		probeHomebrew = async (probe) => {
			for (const command of HOMEBREW_COMMANDS) {
				const result = await probe(command);
				if (result !== undefined) return result;
			}
			return undefined;
		};
		caskDirectoriesSchema = z.object({ appdir: z.string().min(1).optional() }).loose();
		caskConfigSchema = z.object({
			default: caskDirectoriesSchema.optional(),
			env: caskDirectoriesSchema.optional(),
			explicit: caskDirectoriesSchema.optional()
		}).loose();
		installedCaskAppdir = async (caskroom, token, home) => {
			let text;
			try {
				text = await readFile(join(caskroom, token, ".metadata", "config.json"), "utf8");
			} catch (cause) {
				void cause;
				return undefined;
			}
			let parsed;
			try {
				parsed = JSON.parse(text);
			} catch (cause) {
				void cause;
				return undefined;
			}
			const config = caskConfigSchema.safeParse(parsed);
			if (!config.success) return undefined;
			const appdir = config.data.explicit?.appdir ?? config.data.env?.appdir ?? config.data.default?.appdir;
			if (appdir === undefined) return undefined;
			return appdir.startsWith("~/") ? appendCallerPath(home, appdir.slice(2)) : appdir;
		};
	})))();
}

// dist/contracts/catalog/defaultCatalogIdentity.js
var loadDefaultCatalogIdentity;
function init_defaultCatalogIdentity() {
	return (init_defaultCatalogIdentity = __esmMin((() => {
		init_recordedCatalogDigests();
		loadDefaultCatalogIdentity = async () => RECORDED_DEFAULT_CATALOG_IDENTITY ?? (await import("./catalogIdentity-C8ETTtsc.js").then((n) => (n.init_catalogIdentity(), n.catalogIdentity_exports))).DEFAULT_CATALOG_IDENTITY;
	})))();
}

// dist/ports/DoctorProviderInspection.js
var MAC_HOPPER_PYTHON_SETTINGS;
function init_DoctorProviderInspection() {
	return (init_DoctorProviderInspection = __esmMin((() => {
		MAC_HOPPER_PYTHON_SETTINGS = ["HOME", "DEVELOPER_DIR"];
	})))();
}

// dist/application/settleConcurrent.js
var settleConcurrent;
function init_settleConcurrent() {
	return (init_settleConcurrent = __esmMin((() => {
		init_analysisErrorCleanup();
		init_providerAdapterError();
		init_analysisErrorBase();
		init_analysisErrorCore();
		settleConcurrent = async (tasks) => {
			const settled = await Promise.allSettled(tasks);
			const rejected = settled.flatMap((outcome) => outcome.status === "rejected" ? [outcome.reason] : []);
			if (rejected.length > 0) {
				const physical = rejected.findIndex((cause) => !(cause instanceof AnalysisCancelledError));
				const pending = rejected.filter((cause) => cause instanceof AnalysisError && cause.cleanupIncomplete);
				const first = physical >= 0 ? rejected[physical] : pending[0] ?? rejected[0];
				let failure = first;
				for (const sibling of new Set(pending)) {
					if (sibling === first) continue;
					const primary = failure instanceof AnalysisError ? failure : new ProviderAdapterError("rea", "doctor", { cause: failure });
					failure = analysisErrorWithCleanupDependencies(primary, sibling, "doctor");
				}
				throw failure;
			}
			return settled.map((outcome) => outcome.status === "fulfilled" ? outcome.value : undefined);
		};
	})))();
}

// dist/application/DoctorDiagnostics.js
var collectDoctorDiagnostics, collectProviderDiagnostics, staticProviderFailure, firstUnresolvedSetting, unresolvedSettingCheck, staticSetting, nodeCheck, observeHost, findHopper, firstExecutable, unsupportedHopperHostCheck, hopperCheck, hopperRemediation, optionalHopperStartupTimeoutCheck, runtimeConfigurationChecks, optionalHopperVersionCheck, optionalHopperDemoCheck, optionalIlspyCheck, optionalTargetCheck, check, providerDoctorChecks, unsupportedHopperRemediation, hopperVerificationRemediation;
function init_DoctorDiagnostics() {
	return (init_DoctorDiagnostics = __esmMin((() => {
		init_windowsNativeArtifactHost();
		init_analysisResourceLimits();
		init_runtimeVersion();
		init_HopperLauncherDiscovery();
		init_homeDirectory();
		init_result();
		init_macosVersion();
		init_toolSetupRemediation();
		init_LinuxHopper();
		init_LinuxHopperCacheDirectory();
		init_DoctorProviderInspection();
		init_settleConcurrent();
		collectDoctorDiagnostics = async (target, host, clients = []) => {
			const checks = [nodeCheck(host)];
			const observation = observeHost(host);
			const [machine, providers, targetCheck] = await settleConcurrent([
				observation,
				collectProviderDiagnostics(host, clients, observation),
				optionalTargetCheck(target, host)
			]);
			checks.push(machine.check, ...providers.checks);
			if (targetCheck !== undefined) checks.push(targetCheck);
			return {
				...providers,
				checks
			};
		};
		collectProviderDiagnostics = async (host, clients, observation) => {
			const selection = await host.forProviderDiagnostics?.(clients);
			const providerHost = selection?.host ?? host;
			const configuration = selection?.configuration;
			const configuredHopperFailure = staticProviderFailure(configuration, "hopper", "HOPPER_LAUNCHER_PATH");
			const ilspyFailure = staticProviderFailure(configuration, "ilspycmd", "REA_ILSPY_CMD_PATH");
			const [hopperOutcome, providerInspections, ilspyCheck] = await settleConcurrent([
				(async () => {
					if (configuredHopperFailure !== undefined) return { hopperFailure: configuredHopperFailure };
					if (!hopperHostSupported(providerHost.platform)) return { hopperFailure: unsupportedHopperHostCheck(providerHost) };
					const location = await findHopper(providerHost, configuration);
					if (!location.ok) return { hopperFailure: location.error };
					const hopperPath = location.value;
					const hopperLinkerCheck = providerHost.platform === "linux" && hopperPath !== undefined ? await providerHost.linuxHopperLinkerCheck?.(hopperPath) : undefined;
					if (hopperLinkerCheck?.ok === false) return {
						hopperPath,
						hopperLinkerCheck
					};
					const [hopperVersionCheck, hopperDemoCheck] = await settleConcurrent([optionalHopperVersionCheck(providerHost, hopperPath, configuration), optionalHopperDemoCheck(providerHost, hopperPath, configuration)]);
					return {
						hopperPath,
						hopperLinkerCheck,
						hopperVersionCheck,
						hopperDemoCheck
					};
				})(),
				Promise.resolve(providerHost.providerInspections?.(clients)),
				ilspyFailure === undefined ? optionalIlspyCheck(providerHost) : Promise.resolve(ilspyFailure)
			]);
			const { hopperPath, hopperLinkerCheck, hopperVersionCheck, hopperDemoCheck, hopperFailure } = hopperOutcome;
			const checks = [hopperFailure ?? hopperCheck(providerHost, hopperPath, (await observation).hopper)];
			if (hopperLinkerCheck !== undefined) checks.push(hopperLinkerCheck);
			const timeout = optionalHopperStartupTimeoutCheck(providerHost, configuration);
			if (timeout !== undefined) checks.push(timeout);
			checks.push(...runtimeConfigurationChecks(host));
			if (hopperVersionCheck !== undefined) checks.push(hopperVersionCheck);
			if (providerInspections !== undefined) checks.push(...providerInspections.flatMap(providerDoctorChecks));
			if (ilspyCheck !== undefined) checks.push(ilspyCheck);
			if (hopperDemoCheck !== undefined) checks.push(hopperDemoCheck);
			const { configuredHopperPath, configuredIlspyCmdPath } = providerHost;
			const settings = configuration === undefined ? {} : {
				...staticSetting(configuration, "HOPPER_LAUNCHER_PATH", configuredHopperPath, hopperPath),
				...staticSetting(configuration, "REA_ILSPY_CMD_PATH", configuredIlspyCmdPath),
				...staticSetting(configuration, "REA_WABT_BIN_DIRECTORY", configuration.environment.REA_WABT_BIN_DIRECTORY)
			};
			return {
				checks,
				...hopperPath === undefined ? {} : { hopperPath },
				...configuredHopperPath === undefined ? {} : { configuredHopperPath },
				...Object.keys(settings).length === 0 ? {} : { staticProviderSettings: settings },
				...providerInspections === undefined ? {} : { providerInspections }
			};
		};
		staticProviderFailure = (configuration, name, setting) => {
			const failure = configuration?.failure;
			if (failure !== undefined) return {
				name,
				ok: false,
				classification: failure.classification,
				detail: failure.detail,
				remediation: failure.remediation
			};
			return configuration?.unresolved?.has(setting) === true ? unresolvedSettingCheck(name, setting) : undefined;
		};
		firstUnresolvedSetting = (configuration, consulted) => {
			if (configuration?.unresolved === undefined) return undefined;
			const { environment, unresolved } = configuration;
			return unresolved.size === 0 ? undefined : consulted(environment).find((name) => unresolved.has(name));
		};
		unresolvedSettingCheck = (name, setting) => ({
			name,
			ok: false,
			classification: "unknown",
			detail: `The selected client's registration has an unresolved ${setting}.`,
			remediation: "Resolve the setting in the selected client's registration, then rerun doctor."
		});
		staticSetting = (configuration, name, configured, discovered) => {
			if (configuration.failure !== undefined || configuration.unresolved?.has(name) === true) return {};
			const value = configured ?? discovered;
			if (value === undefined) return {};
			const source = configured === undefined ? "auto" : configuration.savedDefaults?.has(name) ? "config" : "env";
			return { [name]: {
				value,
				source
			} };
		};
		nodeCheck = ({ runtime }) => {
			const failure = {
				remediation: `Install ${SUPPORTED_NODE_VERSION_PROSE}.`,
				classification: "missing_dependency"
			};
			const result = check("node", supportsJavaScriptRuntime(runtime), runtime.id === "node" ? runtime.version : `Bun ${runtime.version} (Node.js ${runtime.nodeCompatibilityVersion} compatibility)`, failure);
			const { id, ...details } = reportedRuntimeVersion(runtime);
			return {
				...result,
				details: {
					runtime: id,
					...details
				}
			};
		};
		observeHost = async (host) => {
			const macosVersion = host.platform === "darwin" ? await host.macosVersion() : undefined;
			const linuxDistribution = host.platform === "linux" ? await host.linuxDistribution() : undefined;
			const hopper = hopperSetupSupport(host, macosVersion, linuxDistribution);
			const macosMajor = macosMajorVersion(macosVersion);
			if (host.platform === "darwin" && macosMajor === undefined) return {
				hopper,
				check: {
					name: "host",
					ok: false,
					classification: "unknown",
					detail: macosVersion === undefined ? "The macOS version could not be determined." : `The macOS version probe returned an unrecognized value: ${JSON.stringify(macosVersion)}.`,
					remediation: "Check /usr/bin/sw_vers -productVersion and rerun doctor."
				}
			};
			const supported = host.platform === "darwin" && macosMajor !== undefined && macosMajor >= 12 || host.platform === "linux" && supportsReaHost(linuxDistribution) || windowsNativeHostSupported(host);
			const detail = macosVersion ?? (linuxDistribution === undefined ? `${host.platform} ${host.architecture}` : `${linuxDistribution.id} ${linuxDistribution.versionId ?? "unknown"}`);
			return {
				hopper,
				check: check("host", supported, detail, {
					remediation: `REA supports macOS 12+, Linux distributions with a recognized apt, dnf, or pacman package family, and the experimental Windows x64 Ghidra P0 boundary; automated Hopper setup on Linux additionally requires ${LINUX_HOPPER_SETUP_HOSTS}.`,
					classification: "unsupported_host"
				})
			};
		};
		findHopper = async (host, configuration) => {
			if (host.configuredHopperPath !== undefined) return ok(await firstExecutable(host, [host.configuredHopperPath]));
			const unresolvedHome = firstUnresolvedSetting(configuration, (environment) => selectedHomeDirectorySettings(host.platform, environment));
			const discovery = hopperLauncherDiscovery(host.platform, unresolvedHome === undefined ? host.homeDirectory : undefined);
			const fixed = await firstExecutable(host, discovery.candidates);
			if (fixed !== undefined) return ok(fixed);
			if (unresolvedHome !== undefined && discovery.stopsAtUnresolvedHome) return err(unresolvedSettingCheck("hopper", unresolvedHome));
			if (!discovery.probesMacApplicationBundles) return ok(undefined);
			const renamed = await firstExecutable(host, await host.manualHopperPaths());
			if (renamed !== undefined) return ok(renamed);
			const brewCandidate = await host.brewHopperPath();
			return ok(await firstExecutable(host, brewCandidate === undefined ? [] : [brewCandidate]));
		};
		firstExecutable = async (host, candidates) => {
			for (const candidate of new Set(candidates)) if (await host.executable(candidate)) return candidate;
			return undefined;
		};
		unsupportedHopperHostCheck = (host) => {
			const advice = unsupportedHopperHostAdvice(host);
			return check("hopper", false, host.configuredHopperPath ?? host.platform, {
				remediation: `${advice.reason} ${host.configuredHopperPath === undefined ? "" : "Remove HOPPER_LAUNCHER_PATH. "}${advice.alternative}, then run rea doctor again.`,
				classification: "unsupported_host"
			});
		};
		hopperCheck = (host, hopperPath, support) => check("hopper", hopperPath !== undefined, hopperPath ?? host.configuredHopperPath, {
			remediation: hopperRemediation(host, support),
			classification: host.configuredHopperPath === undefined ? "missing_analysis_engine" : "config_drift"
		});
		hopperRemediation = (host, support) => {
			if (host.configuredHopperPath !== undefined) return "Unset or update HOPPER_LAUNCHER_PATH to an executable Hopper launcher.";
			if (support.supported === false) return support.remediation;
			return toolSetupRemediation("hopper", "Run rea setup to install Hopper, or set HOPPER_LAUNCHER_PATH.");
		};
		optionalHopperStartupTimeoutCheck = (host, configuration) => {
			if (configuration?.unresolved?.has("REA_HOPPER_STARTUP_TIMEOUT_MS") === true) return unresolvedSettingCheck("hopper-startup-timeout", "REA_HOPPER_STARTUP_TIMEOUT_MS");
			const parsed = host.nativeConfiguration?.configuredHopperStartupTimeout;
			if (parsed === undefined) return undefined;
			return check("hopper-startup-timeout", parsed.ok, parsed.ok ? `REA_HOPPER_STARTUP_TIMEOUT_MS=${String(parsed.value)}` : `REA_HOPPER_STARTUP_TIMEOUT_MS: ${parsed.error.settings.map(({ constraint }) => constraint).join("; ")}`, {
				classification: "config_drift",
				remediation: `Unset REA_HOPPER_STARTUP_TIMEOUT_MS to use the default, or set it to a positive decimal integer from 1 to ${String(MAX_NODE_TIMER_DELAY_MS)} milliseconds.`
			});
		};
		runtimeConfigurationChecks = (host) => {
			const issues = host.nativeConfiguration?.issues;
			if (issues === undefined || issues.length === 0) return [];
			const grouped = [];
			for (const issue of issues) {
				if (issue.setting === "REA_HOPPER_STARTUP_TIMEOUT_MS") continue;
				const existing = grouped.find((item) => item.setting === issue.setting);
				if (existing === undefined) grouped.push({
					setting: issue.setting,
					constraints: [issue.constraint]
				});
				else existing.constraints.push(issue.constraint);
			}
			return grouped.map(({ setting, constraints }) => ({
				...check(`runtime-configuration:${setting}`, false, constraints.map((constraint) => constraint.includes(setting) ? constraint.replace(/\.$/u, "") : `${setting}: ${constraint}`).join("; "), {
					classification: "config_drift",
					remediation: `Correct ${setting} in the environment that starts REA (your shell or the MCP client's registration), then rerun.`
				}),
				details: { setting }
			}));
		};
		optionalHopperVersionCheck = async (host, hopperPath, configuration) => {
			if (host.platform !== "linux" || hopperPath === undefined) return undefined;
			const cacheSetting = firstUnresolvedSetting(configuration, linuxHopperReleaseCacheLocationSettings);
			if (cacheSetting !== undefined) return unresolvedSettingCheck("hopper-version", cacheSetting);
			const inspected = await host.inspectLinuxHopper(hopperPath);
			const buildCheck = check("hopper-version", inspected.ok, hopperPath, {
				remediation: inspected.ok ? "" : hopperVerificationRemediation(inspected.error, host.configuredHopperPath === hopperPath),
				classification: !inspected.ok && [
					"release_metadata",
					"download",
					"verification_unavailable",
					"cancelled",
					"cleanup_failed"
				].includes(inspected.error.reason) ? "unknown" : "config_drift"
			});
			return {
				...buildCheck,
				details: inspected.ok ? {
					reported_release_version: inspected.value.version,
					launcher_sha256: inspected.value.sha256,
					primary_fingerprint: inspected.value.primaryFingerprint,
					source: inspected.value.source
				} : {
					reason: inspected.error.reason,
					message: inspected.error.message
				}
			};
		};
		optionalHopperDemoCheck = async (host, hopperPath, configuration) => {
			if (hopperPath === undefined) return undefined;
			if (host.platform === "linux") return host.linuxDemoRuntimeCheck();
			if (host.platform !== "darwin" || host.macHopperPythonCheck === undefined) return undefined;
			const unresolved = firstUnresolvedSetting(configuration, () => MAC_HOPPER_PYTHON_SETTINGS);
			return unresolved === undefined ? host.macHopperPythonCheck(hopperPath) : unresolvedSettingCheck("hopper-python", unresolved);
		};
		optionalIlspyCheck = async (host) => {
			if (host.configuredIlspyCmdPath === undefined) return undefined;
			const version = await host.ilspyCmdVersion?.(host.configuredIlspyCmdPath);
			return check("ilspycmd", version !== undefined, version === undefined ? host.configuredIlspyCmdPath : `${host.configuredIlspyCmdPath} (${version})`, {
				remediation: "Unset REA_ILSPY_CMD_PATH or point it at a runnable ilspycmd executable.",
				classification: "config_drift"
			});
		};
		optionalTargetCheck = async (target, host) => target === undefined ? undefined : host.inspectTarget(target);
		check = (name, ok, detail, failure) => ({
			name,
			ok,
			classification: ok ? "healthy" : failure.classification,
			...detail === undefined ? {} : { detail },
			...ok ? {} : { remediation: failure.remediation }
		});
		providerDoctorChecks = (inspection) => inspection.checks.map((candidate) => ({
			name: candidate.name === "configuration" ? inspection.id : `${inspection.id}-${candidate.name}`,
			ok: candidate.ok,
			classification: candidate.classification,
			detail: candidate.detail,
			...candidate.remediation === null ? {} : { remediation: candidate.remediation },
			...candidate.details === undefined ? {} : { details: candidate.details }
		}));
		unsupportedHopperRemediation = (configured) => configured ? "The configured HOPPER_LAUNCHER_PATH binary does not match the current official Linux demo or any retained authenticated package. Unset or update HOPPER_LAUNCHER_PATH in the environment that starts REA, then run rea setup --yes --install-hopper to install and retain the current authenticated build." : "Run rea setup --yes --install-hopper to install and retain an authenticated official Hopper package for offline use.";
		hopperVerificationRemediation = (error, configured) => error.reason === "unsupported_hopper_build" ? unsupportedHopperRemediation(configured) : `Hopper publisher verification could not complete: ${error.message} Resolve the reported verification failure, then rerun rea doctor.`;
	})))();
}

// dist/application/DesktopBuildDoctor.js
var DESKTOP_BUILD_MIN_FREE_BYTES, AGENTENV_INSTALL_COMMAND, INFORMATIONAL, isDesktopBuildInformationalCheck, named, result, selectedDesktopBuildChecks, setupCommand, desktopBuildChecks, hostCheck, commandDetail, dockerCheck, daemonCheck, diskCheck, agentEnvCheck, archiveCheck, registrationCheck, registrationDetail, skillCheck, solveEndpointCheck, leftoverContainersCheck;
function init_DesktopBuildDoctor() {
	return (init_DesktopBuildDoctor = __esmMin((() => {
		init_appExport();
		init_toolSetupRemediation();
		init_DoctorDiagnostics();
		init_doctorProviderIds();
		DESKTOP_BUILD_MIN_FREE_BYTES = 20 * 1e3 ** 3;
		AGENTENV_INSTALL_COMMAND = `uv tool install agentenv-framework==${DESKTOP_EXPORT_FRAMEWORK_VERSION}`;
		INFORMATIONAL = new Set([`${DESKTOP_BUILD_PROVIDER_ID}-solve-endpoint`, `${DESKTOP_BUILD_PROVIDER_ID}-leftover-containers`]);
		isDesktopBuildInformationalCheck = (name) => INFORMATIONAL.has(name);
		named = (name) => `${DESKTOP_BUILD_PROVIDER_ID}-${name}`;
		result = (name, ok, detail, outcome) => ({
			name: named(name),
			ok,
			classification: ok ? "healthy" : outcome.classification,
			detail,
			...outcome.details === undefined ? {} : { details: outcome.details },
			...ok ? {} : { remediation: outcome.remediation }
		});
		selectedDesktopBuildChecks = async (host, scope, skill) => scope.providers.includes("desktop_build") && host.desktopBuildFacts !== undefined ? desktopBuildChecks(await host.desktopBuildFacts(scope.clients), {
			host,
			clients: scope.clients,
			skill
		}) : [];
		setupCommand = (clients) => clients.length === 1 ? `rea setup --client ${clients[0]} --desktop-build` : "rea setup --client <client> --desktop-build";
		desktopBuildChecks = (facts, context) => [
			hostCheck(context.host),
			{
				...nodeCheck(context.host),
				name: named("node")
			},
			result("ps", facts.ps.found, facts.ps.detail, {
				classification: "missing_dependency",
				remediation: toolSetupRemediation("procps", "Install procps, whose ps REA's process supervisor runs from /bin/ps or /usr/bin/ps: sudo apt install procps.")
			}),
			dockerCheck(facts.docker),
			daemonCheck(facts.daemon),
			diskCheck(facts.disk),
			agentEnvCheck(facts),
			archiveCheck(facts.archive, context.clients),
			registrationCheck(facts, context.clients),
			skillCheck(context.skill),
			solveEndpointCheck(facts.solveEndpoint),
			leftoverContainersCheck(facts.leftoverContainers)
		];
		hostCheck = (host) => result("host", host.platform === "linux" && (host.architecture === "x64" || host.architecture === "arm64"), `${host.platform} ${host.architecture}`, {
			classification: "unsupported_host",
			remediation: "Builds run on a Linux host on amd64 or arm64 and target its own architecture; run REA on such a host."
		});
		commandDetail = (command, name) => command.status === "found" ? `${command.path} (${command.source === "environment" ? name : "PATH"})` : command.status === "invalid" ? `${name}=${command.value} is not an absolute path to a program.` : `${name} is unset and none is on PATH.`;
		dockerCheck = (docker) => result("docker", docker.status === "found", commandDetail(docker, "REA_DOCKER_COMMAND"), {
			classification: docker.status === "invalid" ? "config_drift" : "missing_dependency",
			remediation: docker.status === "invalid" ? "Set REA_DOCKER_COMMAND to the absolute path of the Docker CLI, or unset it to use docker on PATH." : toolSetupRemediation("docker", "Install Docker Engine: https://docs.docker.com/engine/install/")
		});
		daemonCheck = (daemon) => result("docker-daemon", daemon.status === "reachable", daemon.status === "reachable" ? `Docker keeps its data in ${daemon.rootDirectory}.` : daemon.status === "unchecked" ? "Not checked without a Docker CLI." : daemon.detail, daemon.status === "unreachable" ? {
			classification: "runtime_failure",
			remediation: "Start Docker (sudo systemctl start docker), then rerun rea doctor --provider desktop_build."
		} : {
			classification: "config_drift",
			remediation: "Let your user reach Docker without sudo: sudo usermod -aG docker $USER, then log out and in again."
		});
		diskCheck = (disk) => {
			const gb = (bytes) => `${(bytes / 1e3 ** 3).toFixed(1)} GB`;
			return "error" in disk ? result("disk", false, `${disk.path}: ${disk.error}`, {
				classification: "unknown",
				remediation: `Check that ${disk.path} is readable, then rerun rea doctor --provider desktop_build.`
			}) : result("disk", disk.freeBytes >= DESKTOP_BUILD_MIN_FREE_BYTES, `${gb(disk.freeBytes)} free in ${disk.path}.`, {
				classification: "missing_dependency",
				remediation: `Free at least ${gb(DESKTOP_BUILD_MIN_FREE_BYTES)} in ${disk.path}, or move Docker's data root (data-root in /etc/docker/daemon.json) to a larger disk.`,
				details: {
					path: disk.path,
					free_bytes: disk.freeBytes
				}
			});
		};
		agentEnvCheck = (facts) => {
			const { agentEnv } = facts;
			const clients = facts.registrations.filter(({ registered }) => registered);
			if (clients.some(({ runner, unresolved }) => runner !== undefined || unresolved.includes("REA_AGENT_ENV_COMMAND"))) {
				const rows = clients.map(({ client, runner, unresolved }) => ({
					client,
					...runner ?? (unresolved.includes("REA_AGENT_ENV_COMMAND") ? { status: "unknown" } : agentEnv.status !== "found" ? { status: "invalid" } : agentEnv.version === undefined ? { status: "unknown" } : {
						status: agentEnv.version === "0.9.1485" ? "current" : "stale",
						version: agentEnv.version
					})
				}));
				const healthy = rows.every(({ status }) => status === "current");
				return result("agent-env", healthy, rows.map(({ client, status }) => `${client}'s runner is ${status}.`).join(" "), {
					classification: rows.some(({ status }) => status === "unknown") ? "unknown" : "missing_dependency",
					remediation: `${AGENTENV_INSTALL_COMMAND}, or rea setup --desktop-build --install-agentenv.`,
					details: {
						expected_version: DESKTOP_EXPORT_FRAMEWORK_VERSION,
						clients: rows
					}
				});
			}
			const pinned = agentEnv.version === DESKTOP_EXPORT_FRAMEWORK_VERSION;
			const detail = agentEnv.status !== "found" ? commandDetail(agentEnv, "REA_AGENT_ENV_COMMAND") : `${commandDetail(agentEnv, "REA_AGENT_ENV_COMMAND")} reports ${agentEnv.version === undefined ? "no version" : `agentenv-framework ${agentEnv.version}`}; bundles target ${DESKTOP_EXPORT_FRAMEWORK_VERSION}.`;
			return result("agent-env", agentEnv.status === "found" && pinned, detail, {
				classification: agentEnv.status === "invalid" ? "config_drift" : "missing_dependency",
				remediation: agentEnv.status === "invalid" ? `Set REA_AGENT_ENV_COMMAND to the absolute path of agent-env, or unset it to use agent-env on PATH. To install it: ${AGENTENV_INSTALL_COMMAND}` : toolSetupRemediation("agentenv", `${AGENTENV_INSTALL_COMMAND}, or rea setup --desktop-build --install-agentenv.`),
				details: { expected_version: DESKTOP_EXPORT_FRAMEWORK_VERSION }
			});
		};
		archiveCheck = (archive, clients) => result("archive", archive.status === "current", archive.detail ?? (archive.status === "current" ? `${archive.path} holds this REA version.` : `${archive.path} is missing.`), {
			classification: archive.status === "unknown" ? "unknown" : "config_drift",
			remediation: archive.source === "environment" ? `Repack it with npm run pack:build-computer-runtime -- ${archive.path}, or unset REA_BUILD_COMPUTER_REA_ARCHIVE and run ${setupCommand(clients)}.` : `Run ${setupCommand(clients)} to pack it.`,
			details: {
				path: archive.path,
				source: archive.source
			}
		});
		registrationCheck = (facts, clients) => {
			const set = new Set(facts.environmentSettings);
			const gaps = facts.registrations.map(({ client, registered, unrecorded, unresolved, differing = [], unchecked = [], runner }) => ({
				client,
				registered,
				missing: unrecorded.filter((name) => !set.has(name)),
				unresolved: [...unresolved],
				...differing.length === 0 ? {} : { differing: [...differing] },
				...unchecked.length === 0 ? {} : { unchecked: [...unchecked] },
				...runner === undefined ? {} : { runner }
			}));
			const failing = gaps.filter(({ registered, missing, differing, runner }) => !registered || missing.length > 0 || (differing ?? []).some((name) => name !== "REA_AGENT_ENV_COMMAND" || runner?.status !== "current"));
			const unknown = gaps.filter(({ unresolved, unchecked }) => unresolved.length > 0 || (unchecked?.length ?? 0) > 0);
			const repair = failing[0]?.client ?? unknown[0]?.client;
			const remediation = failing.some(({ differing }) => (differing?.length ?? 0) > 0) ? "Correct or remove the failed settings in the client's REA registration, then restart the client and run doctor again." : unknown.length > 0 ? "Check the unverified settings in the client's REA registration, then restart the client and run doctor again." : `Run ${setupCommand(repair === undefined ? clients : [repair])}, then restart the client.`;
			return result("registration", gaps.length > 0 && failing.length === 0 && unknown.length === 0, gaps.length === 0 ? "No REA registration was found." : gaps.map(registrationDetail).join(" "), {
				classification: failing.length === 0 && gaps.length > 0 ? "unknown" : "config_drift",
				remediation,
				details: { registrations: gaps }
			});
		};
		registrationDetail = (gap) => {
			if (!gap.registered) return `${gap.client} does not register REA.`;
			const details = [
				...gap.missing.length === 0 ? [] : [`${gap.client}'s registration does not record ${gap.missing.join(", ")}, and this environment does not set them.`],
				...gap.unresolved.length === 0 ? [] : [`REA could not read ${gap.client}'s ${gap.unresolved.join(", ")}.`],
				...gap.differing === undefined ? [] : [`${gap.client}'s recorded ${gap.differing.join(", ")} failed verification.`],
				...gap.unchecked === undefined ? [] : [`REA could not verify ${gap.client}'s recorded ${gap.unchecked.join(", ")}.`]
			];
			return details.length > 0 ? details.join(" ") : `${gap.client}'s registration records the build settings, or this environment sets them.`;
		};
		skillCheck = (skill) => result("skill", skill.state === "aligned", `The installed REA skill, with its desktop-build reference, is ${skill.state}.`, {
			classification: skill.state === "unknown" ? "unknown" : "config_drift",
			remediation: skill.remediation ?? "Run rea setup --skill to update the REA skill."
		});
		solveEndpointCheck = (where) => result("solve-endpoint", where !== undefined && where !== null, where === null ? "REA could not determine whether agentenv has a model endpoint configured." : where === undefined ? "No model endpoint is configured for solver runs." : `A model endpoint is configured in ${where}; its availability was not checked.`, {
			classification: where === null ? "unknown" : "missing_dependency",
			remediation: "For solver runs, export LITELLM_BASE_URL and LITELLM_API_KEY in the shell that starts the agent, or set base_url and api_key under [model] in .agentenv/config.toml."
		});
		leftoverContainersCheck = (containers) => result("leftover-containers", containers === undefined || containers.length === 0, containers === undefined ? "Not checked without a reachable Docker daemon." : containers.length === 0 ? "No agentenv sandbox containers are left." : `${String(containers.length)} agentenv sandbox containers remain: ${containers.join(", ")}.`, {
			classification: "config_drift",
			remediation: `If no build is running, remove them: docker rm -f ${(containers ?? []).join(" ")}`
		});
	})))();
}

// dist/application/DoctorScope.js
var selectConfiguredDoctorScope, configuredDoctorScope, shellArgument, normalizeDoctorScope, doctorHealthy, scopeDoctorChecks, registrationEnvironmentInScope, isHopperCheck, isProviderCheck, selectedProviderChecksFor, requiredDesktopBuildChecks, undetectedRegistrationCheck, clientRegistrationCheck, selectedSkillCheck, doctorProviderCheckName;
function init_DoctorScope() {
	return (init_DoctorScope = __esmMin((() => {
		init_canonicalOrdering();
		init_processStart();
		init_SupportedClients();
		init_DesktopBuildDoctor();
		init_doctorProviderIds();
		selectConfiguredDoctorScope = (clients, providers) => {
			const selectedProviders = uniqueSorted([...(providers.providerInspections ?? []).filter(({ configured }) => configured).map(({ id }) => id), ...providers.hopperConfigured || providers.hopperDiscovered === true ? ["hopper"] : []]);
			return clients.length === 0 && selectedProviders.length === 0 ? undefined : {
				clients: uniqueSorted(clients),
				providers: selectedProviders
			};
		};
		configuredDoctorScope = (input) => {
			const { clients, providers } = input.selection;
			const skill = input.skillInstalled;
			const judged = scopeDoctorChecks({
				...input,
				scope: {
					mode: "explicit",
					clients,
					providers,
					skill,
					target: input.target
				}
			});
			const argv = [
				...input.launcher,
				"doctor",
				...clients.flatMap((client) => ["--client", client]),
				...providers.flatMap((provider) => ["--provider", provider]),
				...skill ? ["--skill"] : [],
				...input.target === null ? [] : [`--target=${input.target}`]
			];
			return {
				clients,
				providers,
				skill,
				healthy: judged.healthy,
				argv,
				command: argv.map((argument) => shellArgument(argument, input.platform)).join(" "),
				failing_checks: judged.scopeChecks.filter(({ ok }) => !ok)
			};
		};
		shellArgument = (value, platform) => {
			if (platform === "win32") return /^(?!@)[\w./:@%+=-]+$/u.test(value) ? value : `'${value.replaceAll("'", "''")}'`;
			return /^[\w./:@%+=,-]+$/u.test(value) ? value : `'${value.replaceAll("'", "'\\''")}'`;
		};
		normalizeDoctorScope = (requested, target) => ({
			mode: requested === undefined ? "audit-wide" : "explicit",
			clients: uniqueSorted(requested?.clients ?? []),
			...requested?.skillClients === undefined ? {} : { skill_clients: uniqueSorted(requested.skillClients) },
			providers: uniqueSorted(requested?.providers ?? []),
			skill: requested?.skill === true,
			target: target ?? null
		});
		doctorHealthy = (checks, providers) => {
			const { providerInspections } = providers;
			const requiredChecksPass = checks.every(({ name, ok }) => {
				if (isDesktopBuildCheck(name) || ok) return true;
				if (providerInspections === undefined || name === "hopper-startup-timeout" || !isProviderCheck(name, providerInspections)) return false;
				if (isHopperCheck(name)) return !providers.hopperConfigured;
				return !providerInspections.some(({ id, configured }) => configured && doctorProviderCheckName(id, name));
			});
			return requiredChecksPass && (providerInspections === undefined || providers.hopperAvailable || providerInspections.some(({ available }) => available));
		};
		scopeDoctorChecks = (input) => {
			const providerChecks = input.checks.filter((candidate) => isProviderCheck(candidate.name, input.providers.providerInspections));
			const coreChecks = input.checks.filter(({ name }) => name === "node" || input.scope.target !== null && name === "target");
			const clientChecks = input.scope.clients.map((client) => {
				const status = input.registrations.find((candidate) => candidate.client === client);
				return status === undefined ? undetectedRegistrationCheck(client) : clientRegistrationCheck(status);
			});
			const environmentChecks = input.checks.filter((check) => registrationEnvironmentInScope(check, input.scope));
			const skillChecks = input.scope.skill ? [selectedSkillCheck(input.skillState, input.checks)] : [];
			const selectedProviderChecks = input.scope.providers.flatMap((providerId) => providerId === "desktop_build" ? requiredDesktopBuildChecks(input.checks) : selectedProviderChecksFor(providerId, providerChecks, input.providers));
			const hopperHostChecks = input.scope.providers.includes("hopper") ? input.checks.filter(({ name }) => name === "host") : [];
			const blocksMcpStartup = (check) => check.name.startsWith("runtime-configuration:") || check.name === "hopper-startup-timeout";
			const blocksProcess = (check) => {
				const setting = check.details?.setting;
				return check.name.startsWith("runtime-configuration:") && typeof setting === "string" && blocksProcessStart(setting);
			};
			const exercisesMcpStartup = input.scope.clients.length > 0 || input.scope.providers.length > 0;
			const startupChecks = (exercisesMcpStartup ? input.checks.filter(blocksMcpStartup) : input.checks.filter(blocksProcess)).filter((check) => check.name !== "hopper-startup-timeout" || !input.scope.providers.includes("hopper"));
			const scopeChecks = [
				...coreChecks,
				...startupChecks,
				...hopperHostChecks,
				...selectedProviderChecks,
				...clientChecks,
				...environmentChecks,
				...skillChecks
			];
			const selectedNames = new Set(scopeChecks.map(({ name }) => name));
			return {
				healthy: coreChecks.every(({ ok }) => ok) && startupChecks.every(({ ok }) => ok) && hopperHostChecks.every(({ ok }) => ok) && clientChecks.every(({ ok }) => ok) && skillChecks.every(({ ok }) => ok) && selectedProviderChecks.every(({ ok }) => ok),
				scopeChecks,
				informationalChecks: input.checks.filter(({ name }) => !selectedNames.has(name))
			};
		};
		registrationEnvironmentInScope = ({ name, details }, scope) => {
			const [family, client] = name.split(":");
			if (family !== "registration_environment" || client === undefined) return false;
			const providers = details?.providers;
			return scope.clients.includes(client) || Array.isArray(providers) && scope.providers.some((provider) => providers.includes(provider));
		};
		isHopperCheck = (name) => name.startsWith("hopper");
		isProviderCheck = (name, inspections) => isHopperCheck(name) || inspections?.some(({ id }) => doctorProviderCheckName(id, name)) === true;
		selectedProviderChecksFor = (providerId, checks, providers) => {
			const selected = checks.filter(({ name }) => providerId === "hopper" ? isHopperCheck(name) : doctorProviderCheckName(providerId, name));
			const available = providerId === "hopper" ? providers.hopperAvailable : providers.providerInspections?.find(({ id }) => id === providerId)?.available === true;
			if (available || selected.some(({ ok }) => !ok)) return selected;
			return [...selected, {
				name: `provider:${providerId}`,
				ok: false,
				classification: "missing_analysis_engine",
				detail: `Requested provider ${providerId} is unavailable.`,
				remediation: `Configure the ${providerId} provider, then rerun rea doctor.`
			}];
		};
		requiredDesktopBuildChecks = (checks) => {
			const required = checks.filter(({ name }) => isDesktopBuildCheck(name) && !isDesktopBuildInformationalCheck(name));
			return required.length > 0 ? required : [{
				name: `provider:${DESKTOP_BUILD_PROVIDER_ID}`,
				ok: false,
				classification: "unknown",
				detail: "This doctor host does not check desktop build hosts.",
				remediation: "Run rea doctor --provider desktop_build from the CLI."
			}];
		};
		undetectedRegistrationCheck = (client) => {
			const manual = manualRegistrationRemediation(client);
			return {
				name: `registration:${client}`,
				ok: false,
				classification: "config_drift",
				detail: manual === undefined ? `Requested client ${client} was not detected.` : `${client} is not registered through a local configuration file.`,
				remediation: manual ?? `Install or select ${client}, then run rea setup --client ${client}.`
			};
		};
		clientRegistrationCheck = (status) => {
			const aligned = status.state === "aligned";
			return {
				name: `registration:${status.client}`,
				ok: aligned,
				classification: aligned ? "healthy" : status.state === "unknown" ? "unknown" : "config_drift",
				detail: status.config_path,
				...status.scope === undefined ? {} : { details: { scope: status.scope } },
				...aligned ? {} : { remediation: status.remediation }
			};
		};
		selectedSkillCheck = (state, checks) => checks.find(({ name }) => name === "skill:identity") ?? {
			name: "skill:identity",
			ok: state === "aligned",
			classification: state === "aligned" ? "healthy" : state === "unknown" ? "unknown" : "config_drift",
			...state === "aligned" ? { detail: "Installed REA skill identity is aligned." } : { remediation: state === "unmanaged" ? "Use regular skill directories, or run rea setup with --skill=false to configure the client without installing the skill." : state === "unknown" ? "Verify access to the reported skill files before retrying." : "Run rea setup to update the installed REA skill." }
		};
		doctorProviderCheckName = (providerId, name) => name === providerId || name.startsWith(`${providerId}-`);
	})))();
}

// dist/application/Doctor.js
var Doctor_exports = /* @__PURE__ */ __exportAll({
	runDoctor: () => runDoctor,
	runDoctorOwned: () => runDoctorOwned,
	systemDoctorHost: () => systemDoctorHost
});
var runDoctor, runDoctorOwned, inspectDoctor, collectDoctorFacts, doctorProviderState, inspectConfiguredScope, collectClientFacts, configuredDoctorClients, skillCopiesPresent, registrationAdvisoryChecks, registrationAppleEventsChecks, providerSettingSelections, registrationEnvironmentDetail, registrationEnvironmentChecks, closeDoctorHost, doctorReportWithCleanup, collectDoctorIdentity, skillIdentityAligned, skillIdentityState, skillIdentityRemediation, skillIdentityCheck, installationState, launcherInstallation, PNPM_DLX_KEY_HEX_DIGITS, PNPM_DLX_PREPARE, YARN_DLX_TEMP, BUNX_CACHE_DIR, BUNX_TEMP_DIR, packageRunnerBinRoot, pnpmDlxCache, yarnDlxCache, bunxCache, packageRunnerCacheShim, runInChildResourceScope, systemDoctorHost, readMacosVersion, executableFileExists, inspectLinuxHopperLinker, uncomposedLinuxDemoRuntimeCheck, uniqueLines, firstIlspyVersionLine;
function init_Doctor() {
	return (init_Doctor = __esmMin((() => {
		init_HostPlatform();
		init_analysisErrorProjection();
		init_analysisErrorBase();
		init_analysisErrorCore();
		init_providerCleanupError();
		init_analysisErrorCleanup();
		init_resources();
		init_parseConfig();
		init_homeDirectory();
		init_snapshotEnvironment();
		init_callerPath();
		init_analysisErrorPresentation();
		init_configurationErrors();
		init_ExecFileOutput();
		init_jsonValue();
		init_runtimeVersion();
		init_homebrew();
		init_MacHopperPaths();
		init_LinuxHopper();
		init_SetupSkill();
		init_defaultCatalogIdentity();
		init_identity();
		init_ClientRegistrationStatus();
		init_ClientRegistrationIdentity();
		init_SetupRegistrationEnvironment();
		init_DoctorDiagnostics();
		init_DoctorScope();
		init_DesktopBuildDoctor();
		init_SupportedClients();
		init_errorMessage();
		init_settleConcurrent();
		init_PackageRunnerCachePath();
		runDoctor = async (target, selectedHost, requestedScope) => selectedHost === undefined ? runDoctorOwned(target, systemDoctorHost(), requestedScope) : inspectDoctor(target, selectedHost, requestedScope);
		runDoctorOwned = async (target, host, requestedScope) => {
			let report;
			try {
				report = await inspectDoctor(target, host, requestedScope);
			} catch (cause) {
				const cleanup = await closeDoctorHost(host);
				if (cleanup !== undefined && cause instanceof AnalysisError) {
					const cleanupError = typeof cleanup === "string" ? new ProviderCleanupError("rea", [], { reason: cleanup }, { operation: "doctor" }) : cleanup;
					throw analysisErrorWithCleanupDependencies(cause, cleanupError, "doctor");
				}
				if (cleanup !== undefined) throw new AggregateError([cause, typeof cleanup === "string" ? new Error(cleanup) : cleanup], "Doctor failed and its resource cleanup remains incomplete.", { cause });
				throw cause;
			}
			const cleanup = await closeDoctorHost(host);
			if (cleanup === undefined && report.healthy && host.signal?.aborted) throw cancelledBy("doctor", host.signal, { diagnostics: { doctor_report: jsonValueSchema.parse(report) } });
			return cleanup === undefined ? report : doctorReportWithCleanup(report, cleanup);
		};
		inspectDoctor = async (target, host, requestedScope) => {
			if (host.signal?.aborted) throw cancelledBy("doctor", host.signal);
			const scope = normalizeDoctorScope(requestedScope, target);
			const facts = await collectDoctorFacts(target, host, scope);
			const { checks, providers, identity } = facts;
			const environmentHealthy = doctorHealthy(checks, providers);
			const scoped = scopeDoctorChecks({
				checks,
				registrations: identity.registrations,
				skillState: identity.skill.state,
				providers,
				scope
			});
			const configured = scope.mode === "audit-wide" ? await inspectConfiguredScope(target, host, facts) : undefined;
			return {
				healthy: scope.mode === "audit-wide" ? environmentHealthy : scoped.healthy,
				environment_healthy: environmentHealthy,
				scope,
				...scope.mode === "audit-wide" ? {} : { scope_checks: scoped.scopeChecks },
				informational_checks: scope.mode === "audit-wide" ? [] : scoped.informationalChecks,
				...configured === undefined ? {} : { configured_scope: configured },
				...facts.hopperPath === undefined ? {} : { hopperPath: facts.hopperPath },
				...facts.staticProviderSettings === undefined ? {} : { staticProviderSettings: facts.staticProviderSettings },
				...providers.providerInspections === undefined ? {} : { providerInspections: providers.providerInspections },
				checks,
				identity
			};
		};
		collectDoctorFacts = async (target, host, scope) => {
			const { checks: diagnosticChecks, hopperPath, configuredHopperPath, staticProviderSettings, providerInspections } = await collectDoctorDiagnostics(target, host, scope.clients);
			const providers = doctorProviderState(diagnosticChecks, {
				hopperPath,
				configuredHopperPath,
				providerInspections
			});
			const { hopperAvailable } = providers;
			const selections = providerSettingSelections(providerInspections, hopperAvailable && hopperPath === configuredHopperPath && staticProviderSettings?.HOPPER_LAUNCHER_PATH?.source !== "config" ? hopperPath : undefined);
			const identity = await collectDoctorIdentity(host, scope, selections);
			return {
				checks: [
					...diagnosticChecks,
					...identity.checks,
					...registrationAdvisoryChecks(identity.value.registrations),
					...registrationAppleEventsChecks(identity.value.registrations, host.platform, providers.hopperConfigured || providers.hopperDiscovered === true),
					...registrationEnvironmentChecks(identity.value.registrations, selections),
					...await selectedDesktopBuildChecks(host, scope, identity.value.skill)
				],
				identity: identity.value,
				skillIdentity: identity.skillIdentity,
				providers,
				...hopperPath === undefined ? {} : { hopperPath },
				...staticProviderSettings === undefined ? {} : { staticProviderSettings }
			};
		};
		doctorProviderState = (checks, diagnostics) => ({
			hopperAvailable: diagnostics.hopperPath !== undefined && checks.filter(({ name }) => name.startsWith("hopper")).every(({ ok }) => ok),
			hopperConfigured: diagnostics.configuredHopperPath !== undefined,
			hopperDiscovered: diagnostics.hopperPath !== undefined,
			providerInspections: diagnostics.providerInspections
		});
		inspectConfiguredScope = async (target, host, audit) => {
			const clients = configuredDoctorClients(audit.identity.registrations);
			const toolCount = audit.identity.catalog.counts.mcp_tools;
			const selected = clients.length === 0 ? audit : await collectClientFacts(host, clients, audit.checks, toolCount);
			const selection = selectConfiguredDoctorScope(clients, selected.providers);
			if (selection === undefined) return undefined;
			return configuredDoctorScope({
				checks: selected.checks,
				registrations: audit.identity.registrations,
				skillState: skillIdentityState(selected.skillIdentity, toolCount),
				providers: selected.providers,
				selection,
				target: target ?? null,
				skillInstalled: skillCopiesPresent(selected.skillIdentity),
				platform: host.platform,
				launcher: host.packageRunner === undefined ? ["rea"] : host.packageRunner === "npx" ? [
					"npx",
					"-y",
					PRODUCT_IDENTITY.registrationPackageSpecifier
				] : ["bunx", PRODUCT_IDENTITY.registrationPackageSpecifier]
			});
		};
		collectClientFacts = async (host, clients, auditChecks, toolCount) => {
			const [diagnostics, skillIdentity] = await settleConcurrent([collectDoctorDiagnostics(undefined, host, clients), Promise.resolve(host.installedSkillIdentity?.(clients))]);
			return {
				checks: [
					...diagnostics.checks,
					...auditChecks.filter(({ name }) => name === "target"),
					...skillIdentityAligned(skillIdentity, toolCount) ? [] : [skillIdentityCheck(skillIdentity, toolCount)]
				],
				providers: doctorProviderState(diagnostics.checks, diagnostics),
				skillIdentity
			};
		};
		configuredDoctorClients = (registrations) => [...new Set(registrations.filter(({ state }) => state !== "missing" && state !== "manual").map(({ client }) => client))];
		skillCopiesPresent = (identity) => identity !== undefined && (identity.version !== null || identity.issues === undefined || identity.issues.some(({ kind }) => kind !== "missing"));
		registrationAdvisoryChecks = (registrations) => registrations.flatMap(({ client, advisory, migration_advisory }) => [["timeout", advisory], ["migration", migration_advisory]].flatMap(([kind, detail]) => detail === undefined ? [] : [{
			name: `registration_${kind}:${client}`,
			ok: true,
			classification: "healthy",
			detail
		}]));
		registrationAppleEventsChecks = (registrations, platform, hopperPresent) => platform !== "darwin" ? [] : registrations.flatMap((registration) => {
			const { client, command } = registration;
			const displayName = tccDisclaimingClientDisplayName(client);
			const usesHopper = hopperPresent || registration.records_hopper_launcher === true;
			return command.length === 0 || registration.manual_conflict !== undefined || displayName === undefined || !usesHopper ? [] : [{
				name: `registration_apple_events:${client}`,
				ok: true,
				classification: "healthy",
				detail: `${displayName} starts MCP servers through a helper that can prevent macOS from allowing Hopper automation. For Hopper work in Claude Code, run npx rea-agents@latest setup --client claude_code. You can ask an agent with terminal access to run it and show you the setup plan before you approve it.`
			}];
		});
		providerSettingSelections = (inspections, configuredHopperPath) => [...(inspections ?? []).filter(({ available }) => available).map((inspection) => ({
			provider: inspection.id,
			settings: Object.fromEntries(copyableProviderRegistrationSettings(inspection))
		})), ...configuredHopperPath === undefined ? [] : [{
			provider: "hopper",
			settings: { HOPPER_LAUNCHER_PATH: configuredHopperPath }
		}]];
		registrationEnvironmentDetail = (client, { unrecorded, differing, unresolved }) => [
			`Provider checks used this terminal's environment; what the server ${client} starts receives is unknown.`,
			...unrecorded.length === 0 ? [] : [`Its registration does not record ${unrecorded.join(", ")}.`],
			...differing.length === 0 ? [] : [`It records other values for ${differing.join(", ")}.`],
			...unresolved.length === 0 ? [] : [`REA could not resolve its ${unresolved.join(", ")}.`]
		].join(" ");
		registrationEnvironmentChecks = (registrations, selections) => registrations.flatMap(({ client, provider_settings: settings }) => {
			if (settings === undefined) return [];
			const { unrecorded, differing, unresolved } = settings;
			const names = [
				...unrecorded,
				...differing,
				...unresolved
			];
			return [{
				name: `registration_environment:${client}`,
				ok: true,
				classification: "unknown",
				detail: registrationEnvironmentDetail(client, settings),
				details: {
					effective_environment: "unknown",
					providers: selections.filter(({ settings: selected }) => names.some((name) => selected[name] !== undefined)).map(({ provider }) => provider)
				},
				remediation: `Preview rea setup --client ${client} --skill=false --dry-run from this terminal, apply it to record these settings and restart the client, or read binary_session result.tool_availability in the client.`
			}];
		});
		closeDoctorHost = async (host) => {
			try {
				return await host.close?.();
			} catch (cause) {
				if (cause instanceof AnalysisError) return cause;
				return `Doctor host cleanup failed: ${errorMessage(cause)}`;
			}
		};
		doctorReportWithCleanup = (report, cleanup) => {
			const check = {
				name: "doctor-resource-cleanup",
				ok: false,
				classification: "config_drift",
				detail: typeof cleanup === "string" ? cleanup : `${cleanup.message} ${cleanup.cleanupResources.join(", ")}`,
				...typeof cleanup === "string" ? {} : { details: { cleanup_failure: projectAnalysisError(cleanup) } },
				remediation: "Resolve the reported cleanup failure, then rerun rea doctor."
			};
			return {
				...report,
				healthy: false,
				environment_healthy: false,
				...report.configured_scope === undefined ? {} : { configured_scope: {
					...report.configured_scope,
					healthy: false,
					failing_checks: [...report.configured_scope.failing_checks, check]
				} },
				checks: [...report.checks, check],
				...report.scope_checks === undefined ? {} : { scope_checks: [...report.scope_checks, check] }
			};
		};
		collectDoctorIdentity = async (host, scope, selections) => {
			const skillClientIds = scope.skill_clients ?? (scope.clients.length > 0 ? scope.clients : undefined);
			const [resolvedLaunchers, resolvedRegistrations, installedSkillIdentity, defaultCatalogIdentity] = await settleConcurrent([
				Promise.resolve(host.installationLaunchers?.()),
				Promise.resolve(host.clientRegistrations?.(scope.clients, Object.fromEntries(selections.flatMap(({ settings }) => Object.entries(settings))))),
				Promise.resolve(host.installedSkillIdentity?.(skillClientIds)),
				loadDefaultCatalogIdentity()
			]);
			const launchers = resolvedLaunchers ?? [];
			const registrations = resolvedRegistrations ?? [];
			const skillAligned = skillIdentityAligned(installedSkillIdentity, defaultCatalogIdentity.counts.mcp_tools);
			return {
				skillIdentity: installedSkillIdentity,
				checks: [...skillAligned ? [] : [skillIdentityCheck(installedSkillIdentity, defaultCatalogIdentity.counts.mcp_tools)], ...registrations.filter((registration) => registration.state !== "aligned" && registration.state !== "manual").map(clientRegistrationCheck)],
				value: {
					cli_package_version: PRODUCT_IDENTITY.packageVersion,
					expected_skill_version: PRODUCT_IDENTITY.skillVersion,
					sdk: SDK_IDENTITY,
					catalog: {
						counts: defaultCatalogIdentity.counts,
						digests: defaultCatalogIdentity.digests
					},
					live_server: {
						state: "unknown",
						remediation: "Call binary_session in the active client to inspect the running server identity; a registration whose saved scope omits the session family cannot report it, so include session through rea setup --tool-families and restart first."
					},
					installations: {
						paths: launchers.map(({ path }) => path),
						state: installationState(launchers)
					},
					skill: {
						installed_version: installedSkillIdentity?.version ?? null,
						installed_tool_count: installedSkillIdentity?.toolCount ?? null,
						state: skillIdentityState(installedSkillIdentity, defaultCatalogIdentity.counts.mcp_tools),
						...installedSkillIdentity?.issues === undefined ? {} : { issues: installedSkillIdentity.issues },
						remediation: skillAligned ? null : skillIdentityRemediation(installedSkillIdentity)
					},
					registrations
				}
			};
		};
		skillIdentityAligned = (identity, expectedToolCount) => identity?.version === PRODUCT_IDENTITY.skillVersion && identity.toolCount === expectedToolCount && identity.canonical;
		skillIdentityState = (identity, expectedToolCount) => {
			if (identity?.issues?.some(({ kind }) => kind === "unreadable" || kind === "unresolved")) return "unknown";
			if (identity?.issues?.some(({ kind }) => kind === "symbolic_link" || kind === "not_directory")) return "unmanaged";
			if (identity?.issues?.some(({ kind }) => kind === "stale")) return "stale";
			if (identity?.issues?.some(({ kind }) => kind === "missing")) return "missing";
			return identity === undefined ? "missing" : skillIdentityAligned(identity, expectedToolCount) ? "aligned" : "stale";
		};
		skillIdentityRemediation = (identity) => {
			const issues = identity?.issues;
			if (issues !== undefined && issues.length > 0) return issues.map(({ path, detail, kind, client }) => {
				const repair = kind === "stale" || kind === "missing" ? `Run rea setup --skill-client ${client ?? "shared"} --skill to repair this copy.` : "Repair the selected path/profile before rerunning setup, or use --skill=false to configure clients without installing the skill.";
				return `${detail} (${path}). ${repair}`;
			}).join(" ");
			return "Run rea setup to update the installed REA skill.";
		};
		skillIdentityCheck = (identity, expectedToolCount) => {
			const issues = identity?.issues;
			const state = skillIdentityState(identity, expectedToolCount);
			return {
				name: "skill:identity",
				ok: false,
				classification: state === "unknown" ? "unknown" : "config_drift",
				detail: issues !== undefined && issues.length > 0 ? `Selected skill identity is ${state}: ${issues.map(({ path }) => path).join(", ")}.` : identity === undefined ? "Installed REA skill identity is missing." : "Installed REA skill identity is stale.",
				remediation: skillIdentityRemediation(identity)
			};
		};
		installationState = (launchers) => {
			const installations = new Set(launchers.map(({ installation }) => installation));
			return installations.size === 0 ? "unknown" : installations.size === 1 ? "single" : "multiple";
		};
		launcherInstallation = async (path, platform) => {
			const resolved = await realpath(path).catch(() => path);
			return platform === "win32" ? win32.dirname(resolved).toLowerCase() : posix.dirname(resolved);
		};
		PNPM_DLX_KEY_HEX_DIGITS = [64, 32];
		PNPM_DLX_PREPARE = /^[a-z0-9]+-[a-z0-9]+$/u;
		YARN_DLX_TEMP = /^xfs-[0-9a-f]{8,9}$/u;
		BUNX_CACHE_DIR = /^\.bunx-[0-9]+$/u;
		BUNX_TEMP_DIR = /^bunx-[0-9]+-.+$/u;
		packageRunnerBinRoot = (segments) => {
			if (segments.length < 3) return undefined;
			const modules = segments.length - 3;
			const file = segments[modules + 2];
			return segments[modules] === "node_modules" && segments[modules + 1] === ".bin" && file !== undefined && file.length > 0 ? modules : undefined;
		};
		pnpmDlxCache = (segments, modules) => {
			const leaf = segmentAt(segments, modules - 1);
			const key = segmentAt(segments, modules - 2);
			return segmentAt(segments, modules - 3) === "dlx" && PNPM_DLX_KEY_HEX_DIGITS.some((width) => hexDigits(key, width)) && (leaf === "pkg" || leaf !== undefined && PNPM_DLX_PREPARE.test(leaf));
		};
		yarnDlxCache = (segments, modules) => YARN_DLX_TEMP.test(segmentAt(segments, modules - 2) ?? "") && /^dlx-[0-9]+$/u.test(segmentAt(segments, modules - 1) ?? "");
		bunxCache = (segments, modules) => BUNX_TEMP_DIR.test(segmentAt(segments, modules - 1) ?? "") || BUNX_TEMP_DIR.test(segmentAt(segments, modules - 2) ?? "") || BUNX_CACHE_DIR.test(segmentAt(segments, modules - 2) ?? "") || BUNX_CACHE_DIR.test(segmentAt(segments, modules - 3) ?? "");
		packageRunnerCacheShim = (path, platform) => {
			const segments = packageRunnerSegments(path, platform);
			const modules = packageRunnerBinRoot(segments);
			if (modules === undefined) {
				return YARN_DLX_TEMP.test(segmentAt(segments, segments.length - 2) ?? "");
			}
			return npxCache(segments, modules) || pnpmDlxCache(segments, modules) || yarnDlxCache(segments, modules) || bunxCache(segments, modules);
		};
		runInChildResourceScope = (parent, label, operation) => parent.track(async () => {
			const child = new ArtifactResourceScope();
			try {
				return await operation(child);
			} finally {
				if (child.hasPending) {
					parent.retain({
						kind: "lease",
						resource: label,
						lease: AnalysisCleanupLease.forCloseOwner(child, label)
					});
				} else {
					await child.close();
				}
			}
		});
		systemDoctorHost = (options = {}) => {
			const resources = new ArtifactResourceScope();
			const controller = new AbortController();
			const inspectionSignal = options.signal === undefined ? controller.signal : AbortSignal.any([options.signal, controller.signal]);
			const platform = options.platform ?? HOST_PLATFORM.platform;
			const architecture = options.architecture ?? HOST_PLATFORM.architecture;
			const environment = options.environment ?? process.env;
			const execute = options.execFileOutput ?? execFileOutput;
			const hostExecFileOutput = (command, args, input) => resources.track(async () => {
				try {
					const output = await execute(command, args, {
						...input,
						timeout: 1e4,
						maxBuffer: 64 * 1024,
						stopSignal: "SIGTERM",
						signal: inspectionSignal
					});
					if (inspectionSignal.aborted) throw cancelledBy("doctor", inspectionSignal, { capturedOutput: {
						stdout: output.stdout,
						stderr: output.stderr,
						stdout_bytes: output.stdoutBytes,
						stderr_bytes: output.stderrBytes,
						exit_code: 0,
						signal: null,
						truncated: false
					} });
					return output;
				} catch (cause) {
					if (cause instanceof ExecFileOutputCancelledError) {
						const output = execFileOutputFailure(cause);
						throw cancelledBy("doctor", carriedReason(cause.cause), output === undefined ? {} : { capturedOutput: execFileFailureCapturedOutput(output) });
					}
					throw cause;
				}
			});
			const homeDirectory = homeDirectoryFromEnvironment(environment, platform);
			const commandEnvironment = { env: environment };
			const packageRunner = invokingPackageRunner(environment, platform);
			const resourceScope = {
				retain: (owner, resource) => resources.retain({
					kind: "lease",
					resource,
					lease: AnalysisCleanupLease.forCloseOwner(owner, resource)
				}),
				run: (operation) => resources.track(operation)
			};
			const resolveProviderRequestBudget = options.resolveProviderRequestBudget === undefined ? undefined : Object.assign((provider, environment) => options.resolveProviderRequestBudget(provider, environment, resourceScope, inspectionSignal), options.resolveProviderRequestBudget.budgetSettings === undefined ? {} : { budgetSettings: options.resolveProviderRequestBudget.budgetSettings });
			const terminalConfiguration = {
				environment,
				savedDefaults: options.savedDefaults
			};
			const selectConfiguration = (clients) => options.selectProviderConfiguration?.(resourceScope, inspectionSignal, clients) ?? Promise.resolve(terminalConfiguration);
			const inspectProviders = (clients, configuration) => options.providerInspections(resourceScope, inspectionSignal, clients, configuration);
			const providerProbeHost = (probeEnvironment) => {
				const probeHome = probeEnvironment === environment ? homeDirectory : homeDirectoryFromEnvironment(probeEnvironment, platform);
				const probeCommandEnvironment = { env: probeEnvironment };
				return {
					platform,
					architecture,
					homeDirectory: probeHome,
					...probeEnvironment.HOPPER_LAUNCHER_PATH === undefined ? {} : { configuredHopperPath: probeEnvironment.HOPPER_LAUNCHER_PATH },
					nativeConfiguration: inspectNativeAnalysisConfiguration(snapshotEnvironment(probeEnvironment, platform)),
					...probeEnvironment.REA_ILSPY_CMD_PATH === undefined ? {} : { configuredIlspyCmdPath: probeEnvironment.REA_ILSPY_CMD_PATH },
					executable: executableFileExists,
					linuxHopperLinkerCheck: (path) => inspectLinuxHopperLinker(path, hostExecFileOutput, probeCommandEnvironment),
					linuxDemoRuntimeCheck: () => options.linuxDemoRuntimeCheck === undefined ? uncomposedLinuxDemoRuntimeCheck() : options.linuxDemoRuntimeCheck(resourceScope, inspectionSignal, probeEnvironment),
					...options.macHopperPythonCheck === undefined ? {} : { macHopperPythonCheck: (launcherPath) => options.macHopperPythonCheck({
						launcherPath,
						run: hostExecFileOutput,
						resourceScope,
						signal: inspectionSignal,
						environment: probeEnvironment
					}) },
					inspectLinuxHopper: (path) => inspectLinuxHopperLauncher(path, probeEnvironment),
					async brewHopperPath() {
						return probeHomebrew(async (command) => {
							let caskroom;
							try {
								caskroom = (await hostExecFileOutput(command, ["--caskroom"], probeCommandEnvironment)).stdout.trim();
							} catch (cause) {
								if (cause instanceof AnalysisCancelledError) throw cause;
								void cause;
								return undefined;
							}
							const appdir = await installedCaskAppdir(caskroom, "hopper-disassembler", probeHome);
							return appdir === undefined ? undefined : appendCallerPath(appdir, "Hopper Disassembler.app/Contents/MacOS/hopper");
						});
					},
					manualHopperPaths: () => readMacHopperRenamedLauncherCandidates(probeHome),
					async ilspyCmdVersion(path) {
						try {
							await access(path, constants.X_OK);
							return firstIlspyVersionLine((await hostExecFileOutput(path, ["--version"], probeCommandEnvironment)).stdout);
						} catch (cause) {
							if (cause instanceof AnalysisCancelledError) throw cause;
							void cause;
							return undefined;
						}
					}
				};
			};
			const terminalProbeHost = providerProbeHost(environment);
			const host = {
				...options.signal === undefined ? {} : { signal: options.signal },
				...terminalProbeHost,
				macosVersion: () => readMacosVersion(hostExecFileOutput, commandEnvironment),
				linuxDistribution: () => readLinuxDistribution(architecture),
				...packageRunner === undefined ? {} : { packageRunner },
				runtime: javaScriptRuntime(process.versions),
				async inspectTarget(path) {
					const { parseBinaryTarget } = await import("./BinaryTargetResolver-Dr7r06JF.js").then((n) => (n.init_BinaryTargetResolver(), n.BinaryTargetResolver_exports));
					const result = await parseBinaryTarget(path, {
						cwd: process.cwd(),
						hostArchitecture: architecture
					});
					if (result.ok) return {
						name: "target",
						ok: true,
						classification: "healthy",
						detail: path
					};
					const error = result.error;
					const targetError = error instanceof BinaryTargetError ? error : undefined;
					return {
						name: "target",
						ok: false,
						classification: targetError?.constraint === "target_in_use" ? "runtime_failure" : targetError?.constraint !== undefined ? "unsupported_target" : "config_drift",
						detail: path,
						details: {
							reason: targetError?.reason ?? error.message,
							...targetError?.constraint === undefined ? {} : { constraint: targetError.constraint }
						},
						remediation: analysisErrorRemediationAction(error)
					};
				},
				...options.providerInspections === undefined ? {} : { providerInspections: (clients) => resources.track(async () => inspectProviders(clients, await selectConfiguration(clients))) },
				...options.selectProviderConfiguration === undefined ? {} : { forProviderDiagnostics: (clients) => resources.track(async () => {
					const configuration = await selectConfiguration(clients);
					return {
						configuration,
						host: {
							...configuration.environment === environment ? terminalProbeHost : providerProbeHost(configuration.environment),
							...options.providerInspections === undefined ? {} : { providerInspections: () => resources.track(() => inspectProviders(clients, configuration)) }
						}
					};
				}) },
				...resolveProviderRequestBudget === undefined ? {} : { resolveProviderRequestBudget },
				async installationLaunchers() {
					try {
						const command = platform === "win32" ? "where" : "which";
						const arguments_ = platform === "win32" ? ["rea"] : ["-a", "rea"];
						const paths = uniqueLines((await hostExecFileOutput(command, arguments_, commandEnvironment)).stdout).filter((path) => !packageRunnerCacheShim(path, platform));
						return await Promise.all(paths.map(async (path) => ({
							path,
							installation: await launcherInstallation(path, platform)
						})));
					} catch (cause) {
						if (cause instanceof AnalysisCancelledError) throw cause;
						void cause;
						return [];
					}
				},
				installedSkillIdentity: (clientIds) => runInChildResourceScope(resources, "skill-identity", (child) => readInstalledSkillIdentity(homeDirectory, clientIds, environment, platform, child)),
				close: async () => {
					controller.abort(OwnerCancellation.startupOwnerClosed);
					try {
						await resources.close();
						return undefined;
					} catch (cause) {
						const observation = ArtifactReaderFailure.cleanupObservation(cause, "doctor resources");
						const failure = new ProviderCleanupError("rea", observation.resources, { reason: observation.reason }, {
							cause,
							operation: "doctor"
						});
						bindArtifactFileCleanup(cause, failure);
						throw failure;
					}
				},
				clientRegistrations: (selectedClientIds, providerSettings, ownedProviderSetting, observeProbeSetting) => runInChildResourceScope(resources, "client-registrations", (child) => readClientRegistrationStatuses(homeDirectory, undefined, {
					platform,
					environment,
					signal: inspectionSignal,
					resources: child,
					...options.registrationScope === undefined ? {} : { scope: options.registrationScope },
					...selectedClientIds === undefined ? {} : { selectedClientIds },
					...ownedProviderSetting === undefined ? {} : { ownedProviderSetting },
					...observeProbeSetting === undefined ? {} : { observeProbeSetting },
					...providerSettings === undefined ? {} : { providerSettings: registrationSpelledSettings(omitEnvironmentSettings(providerSettings, options.savedDefaults), environment) },
					...resolveProviderRequestBudget === undefined ? {} : { resolveProviderRequestBudget }
				}))
			};
			const readFacts = options.desktopBuildFacts;
			return readFacts === undefined ? host : {
				...host,
				desktopBuildFacts: (clientIds) => runInChildResourceScope(resources, "desktop-build-facts", (child) => readFacts({
					environment,
					platform,
					signal: inspectionSignal,
					resources: child,
					run: hostExecFileOutput,
					clientIds,
					registrations: host.clientRegistrations
				}))
			};
		};
		readMacosVersion = async (run, options) => {
			try {
				return (await run("/usr/bin/sw_vers", ["-productVersion"], options)).stdout.trim();
			} catch (cause) {
				if (cause instanceof AnalysisCancelledError) throw cause;
				void cause;
				return undefined;
			}
		};
		executableFileExists = async (path) => {
			try {
				await access(path, constants.X_OK);
				return (await stat(path)).isFile();
			} catch (cause) {
				if (cause instanceof AnalysisCancelledError) throw cause;
				void cause;
				return false;
			}
		};
		inspectLinuxHopperLinker = async (path, run, options) => {
			const name = "hopper-shared-libraries";
			try {
				const linked = await run("ldd", [path], options);
				const ready = linuxSharedLibrariesAvailable(`${linked.stdout}\n${linked.stderr}`);
				return {
					name,
					ok: ready,
					classification: ready ? "healthy" : "missing_dependency",
					detail: path,
					...ready ? {} : {
						remediation: "Install the missing shared libraries reported by ldd for this Hopper launcher, then rerun rea doctor.",
						details: {
							path,
							stdout: linked.stdout,
							stderr: linked.stderr
						}
					}
				};
			} catch (cause) {
				if (cause instanceof AnalysisCancelledError) throw cause;
				const output = execFileOutputFailure(cause);
				return {
					name,
					ok: false,
					classification: "unknown",
					detail: `${path}: ${errorMessage(cause)}`,
					remediation: "Ensure ldd can inspect the selected Hopper launcher, then rerun rea doctor.",
					details: {
						path,
						...output === undefined ? {} : { captured_output: { ...execFileFailureCapturedOutput(output) } }
					}
				};
			}
		};
		uncomposedLinuxDemoRuntimeCheck = () => Promise.resolve({
			name: "hopper-demo-runtime",
			ok: false,
			classification: "config_drift",
			detail: "Linux Hopper private-display diagnostics were not composed",
			remediation: "Run rea doctor through the production CLI adapter."
		});
		uniqueLines = (value) => [...new Set(value.split(/\r?\n/u).map((line) => line.trim()).filter((line) => line.length > 0))];
		firstIlspyVersionLine = (value) => uniqueLines(value).find((line) => line.startsWith("ilspycmd:"));
	})))();
}

export { AGENTENV_INSTALL_COMMAND, Doctor_exports, MAC_HOPPER_PYTHON_SETTINGS, init_DesktopBuildDoctor, init_Doctor, init_DoctorProviderInspection, init_settleConcurrent, runDoctor, settleConcurrent, systemDoctorHost };