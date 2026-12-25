import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { AnalysisArtifactChangedError, AnalysisCapabilityUnavailableError, AnalysisError, AnalysisOutputError, ProviderAdapterError, cancelledBy, errorMessage, init_analysisErrorBase, init_analysisErrorCore, init_errorMessage, init_isRecord, init_providerAdapterError, isRecord } from "./cliOutput-BEhRRYpR.js";
import { init_callerPath, init_jsonDuplicateMember, isQualifiedCallerPath, parseJsonWithDuplicatePolicy } from "./peSectionHeader-DEa34S86.js";
import { err, init_result, ok } from "./cliBuiltinArguments-0yBMiUKC.js";
import { ArtifactReaderFailure, init_ArtifactReader, init_resources } from "./resources-CK9M-Lve.js";
import { init_executableSearch, posixPathCandidates, windowsPathCandidates } from "./executableSearch-Bv95dwDS.js";
import { init_regularFileProbe, isExecutableFileSync, isRegularFileSync } from "./regularFileProbe-Dfse1dUY.js";
import { init_toolSetupRemediation, toolSetupRemediation } from "./toolSetupRemediation-BGPgbSs3.js";
import { init_ArtifactCommandPath, selectArtifactCommandPath } from "./ArtifactCommandPath-CI4U1vGS.js";
import { init_LinuxResourceLimits, prlimitCeilingArguments } from "./LinuxResourceLimits-70xqwaZZ.js";
import { constants } from "node:fs";
import { basename, isAbsolute } from "node:path";
import { access, stat } from "node:fs/promises";
import { setImmediate } from "node:timers/promises";

// dist/domain/pcap/tsharkJsonPackets.js
var YIELD_INTERVAL, chargeExpansion, parseTsharkJsonPackets, readTsharkJsonPackets;
function init_tsharkJsonPackets() {
	return (init_tsharkJsonPackets = __esmMin((() => {
		init_isRecord();
		init_jsonDuplicateMember();
		init_result();
		YIELD_INTERVAL = 65536;
		chargeExpansion = async (text, budget, signal) => {
			let quoted = false;
			let escaped = false;
			let decodedBytes = budget.decodedBytes + text.length * 2;
			const maxDecodedBytes = budget.maxDecodedBytes;
			if (decodedBytes > maxDecodedBytes) {
				budget.decodedBytes = decodedBytes;
				return {
					kind: "json-expansion",
					maxDecodedBytes
				};
			}
			const len = text.length;
			for (let start = 0; start < len; start += YIELD_INTERVAL) {
				await setImmediate();
				if (signal?.aborted) {
					budget.decodedBytes = decodedBytes;
					return {
						kind: "cancelled",
						cause: signal.reason
					};
				}
				const end = Math.min(start + YIELD_INTERVAL, len);
				for (let index = start; index < end; index += 1) {
					const code = text.charCodeAt(index);
					if (quoted) {
						if (escaped) escaped = false;
						else if (code === 92) escaped = true;
						else if (code === 34) quoted = false;
					} else if (code === 34) {
						quoted = true;
						decodedBytes += 64;
					} else if (code === 123 || code === 91 || code === 58 || code === 44) {
						decodedBytes += 128;
					}
					if (decodedBytes > maxDecodedBytes) {
						budget.decodedBytes = decodedBytes;
						return {
							kind: "json-expansion",
							maxDecodedBytes
						};
					}
				}
			}
			budget.decodedBytes = decodedBytes;
			return undefined;
		};
		parseTsharkJsonPackets = (text) => {
			const parsed = parseJsonWithDuplicatePolicy(text, "last-wins");
			if (!parsed.ok) return err({
				kind: "malformed-json",
				cause: parsed.cause
			});
			const decoded = parsed.value;
			if (!Array.isArray(decoded)) return err({
				kind: "malformed-packet",
				reason: "packet root must be an array"
			});
			const packets = [];
			for (let index = 0; index < decoded.length; index += 1) {
				const packet = decoded[index];
				if (!isRecord(packet) || !isRecord(packet._source) || !isRecord(packet._source.layers)) return err({
					kind: "malformed-packet",
					reason: `packet ${String(index + 1)} lacks _source.layers`
				});
				packets.push(packet._source.layers);
			}
			return ok(packets);
		};
		readTsharkJsonPackets = async (text, budget, signal) => {
			if (signal?.aborted) return err({
				kind: "cancelled",
				cause: signal.reason
			});
			if (Buffer.byteLength(text) > budget.maxBytes) return err({
				kind: "json-bytes",
				maxBytes: budget.maxBytes
			});
			const refused = await chargeExpansion(text, budget, signal);
			if (refused !== undefined) return err(refused);
			return parseTsharkJsonPackets(text);
		};
	})))();
}

// dist/pcap/PcapConfiguration.js
var wiresharkExecutableIdentity, assertWiresharkExecutableIdentity, TSHARK_COMMAND_ENV, CAPINFOS_COMMAND_ENV, PCAP_TOOL_STEPS, PCAP_TOOL_REMEDIATION, pcapToolUnavailable, TOOL_COMMAND_ENV, selectWiresharkTool, locateWiresharkToolOnWindowsPath, resolvePcapTools, locateWiresharkTool, PcapConfigurationFailure, parseWiresharkVersion, inspectPcapClient, rejectionCodeOf, pcapConfigurationAvailability;
function init_PcapConfiguration() {
	return (init_PcapConfiguration = __esmMin((() => {
		init_regularFileProbe();
		init_toolSetupRemediation();
		init_executableSearch();
		init_analysisErrorCore();
		init_callerPath();
		wiresharkExecutableIdentity = (snapshot) => ({
			bytes: typeof snapshot.bytes === "number" ? snapshot.bytes : snapshot.bytes.byteLength,
			sha256: snapshot.sha256
		});
		assertWiresharkExecutableIdentity = (operation, path, expected, actual, options) => {
			if (actual.bytes !== expected.bytes || actual.sha256 !== expected.sha256) throw new AnalysisArtifactChangedError(operation, path, "The selected Wireshark executable changed during analysis.", options);
		};
		TSHARK_COMMAND_ENV = "REA_TSHARK_COMMAND";
		CAPINFOS_COMMAND_ENV = "REA_CAPINFOS_COMMAND";
		PCAP_TOOL_STEPS = `Supply Wireshark 4.x or 5.x tshark and capinfos on PATH or through absolute ${TSHARK_COMMAND_ENV} and ${CAPINFOS_COMMAND_ENV}; REA does not install them.`;
		PCAP_TOOL_REMEDIATION = toolSetupRemediation("tshark", PCAP_TOOL_STEPS);
		pcapToolUnavailable = (operation, reason, options) => new AnalysisCapabilityUnavailableError("pcap", operation, reason, {
			remediationAction: PCAP_TOOL_REMEDIATION,
			...options,
			userMessage: /[.!?]$/u.test(reason) ? reason : `${reason}.`
		});
		TOOL_COMMAND_ENV = {
			tshark: TSHARK_COMMAND_ENV,
			capinfos: CAPINFOS_COMMAND_ENV
		};
		selectWiresharkTool = (environment, tool, platform) => {
			const key = TOOL_COMMAND_ENV[tool];
			const configured = environment[key];
			if (configured === undefined || configured.trim() === "") return {
				command: tool,
				source: "path"
			};
			if (!isQualifiedCallerPath(configured, platform)) throw new PcapConfigurationFailure(`${tool}_not_absolute`, `${key} must be an absolute path to the ${tool} binary`, { configured });
			return {
				command: configured,
				source: "environment"
			};
		};
		locateWiresharkToolOnWindowsPath = (tool, environment, isFile) => {
			const candidates = windowsPathCandidates(tool, environment, { relativeEntries: "skip" });
			if (!candidates.ok) throw new PcapConfigurationFailure("invalid_pathext", "PATHEXT contains an invalid filename extension. Correct PATHEXT or specify the Wireshark tool by absolute path.", { extension: candidates.error.extension });
			for (const { path } of candidates.value) if (isFile(path)) return path;
			return undefined;
		};
		resolvePcapTools = (environment, platform, isFile = isRegularFileSync) => {
			const selected = {
				tshark: selectWiresharkTool(environment, "tshark", platform),
				capinfos: selectWiresharkTool(environment, "capinfos", platform)
			};
			const locate = (tool) => {
				const selection = selected[tool];
				if (selection.source === "environment") return selection;
				const command = platform === "win32" ? locateWiresharkToolOnWindowsPath(tool, environment, isFile) : locateWiresharkTool(selection, environment);
				if (command === undefined) throw new PcapConfigurationFailure(`${tool}_missing`, `${tool} was not found in an absolute PATH entry; add it to PATH or set ${TOOL_COMMAND_ENV[tool]} to its absolute path`);
				return {
					command,
					source: "path"
				};
			};
			return {
				tshark: locate("tshark"),
				capinfos: locate("capinfos")
			};
		};
		locateWiresharkTool = (selection, environment) => {
			if (selection.source === "environment" || isAbsolute(selection.command)) return selection.command;
			for (const { path: candidate } of posixPathCandidates(selection.command, environment.PATH ?? "", { relativeEntries: "skip" })) {
				if (isExecutableFileSync(candidate)) return candidate;
			}
			return undefined;
		};
		PcapConfigurationFailure = class extends Error {
			code;
			diagnostics;
			constructor(code, message, diagnostics = {}, options) {
				super(message, options);
				this.code = code;
				this.diagnostics = diagnostics;
			}
		};
		parseWiresharkVersion = (stdout, tool) => {
			const line = stdout.split(/\r?\n/u).map((entry) => entry.trim()).find((entry) => entry !== "");
			const parsed = line === undefined ? null : new RegExp(`^${tool} \\(Wireshark\\) (\\d+)\\.\\d+\\.\\d+`, "iu").exec(line);
			if (parsed === null || line === undefined) return null;
			if (parsed[1] !== "4" && parsed[1] !== "5") throw new PcapConfigurationFailure(`${tool}_version_unsupported`, "Packet capture inspection currently requires Wireshark 4.x or 5.x tools; select an installation with the admitted output profile.", { version: line });
			return line;
		};
		inspectPcapClient = async (selection, probe) => ({
			tsharkVersion: parseWiresharkVersion(await probe(selection.tshark.command), "tshark"),
			capinfosVersion: parseWiresharkVersion(await probe(selection.capinfos.command), "capinfos")
		});
		rejectionCodeOf = (code) => code.includes("missing") ? "executable_missing" : code.includes("unsupported") ? "unsupported_version" : code === "invalid_pathext" || code.includes("not_absolute") ? "not_configured" : "version_unresolved";
		pcapConfigurationAvailability = (cause) => ({
			status: "unavailable",
			code: rejectionCodeOf(cause.code),
			reason: cause.message,
			remediation: PCAP_TOOL_REMEDIATION,
			diagnostics: { ...cause.diagnostics }
		});
	})))();
}

// dist/process/LinuxLimiterAdmission.js
var PRLIMIT_COMMAND_ENV, PCAP_LIMITER_REMEDIATION, prepareLinuxLimiter;
function init_LinuxLimiterAdmission() {
	return (init_LinuxLimiterAdmission = __esmMin((() => {
		init_ArtifactCommandPath();
		init_analysisErrorBase();
		init_analysisErrorCore();
		init_providerAdapterError();
		init_errorMessage();
		init_resources();
		init_LinuxResourceLimits();
		PRLIMIT_COMMAND_ENV = "REA_TSHARK_PRLIMIT_COMMAND";
		PCAP_LIMITER_REMEDIATION = `Check that ${PRLIMIT_COMMAND_ENV} (default /usr/bin/prlimit) names an absolute, executable util-linux prlimit.`;
		prepareLinuxLimiter = async (admission) => {
			const { environment, resources, probe, signal, operation } = admission;
			const configured = environment["REA_TSHARK_PRLIMIT_COMMAND"] ?? "/usr/bin/prlimit";
			let probeFailure;
			let capturedOutput;
			try {
				if (!isAbsolute(configured)) throw new Error(`${PRLIMIT_COMMAND_ENV} must be absolute.`);
				const selection = await selectArtifactCommandPath(configured, signal);
				if (!(await stat(selection.resolvedPath)).isFile()) throw new Error("The selected limiter is not a regular file.");
				await access(selection.resolvedPath, constants.X_OK);
				const readProbe = async (argument) => {
					try {
						const output = await probe(selection, [argument]);
						capturedOutput = output.capturedOutput;
						return output.stdout;
					} catch (cause) {
						if ((cause instanceof AnalysisCapabilityUnavailableError || cause instanceof AnalysisOutputError || cause instanceof ProviderAdapterError) && !cause.cleanupIncomplete) {
							probeFailure = cause;
							throw new Error(cause instanceof AnalysisOutputError ? `The selected limiter produced unreadable ${argument === "--version" ? "version" : "help"} output.` : "The selected limiter could not be run.", { cause });
						}
						throw cause;
					}
				};
				const version = await readProbe("--version");
				const prefix = `${basename(selection.invocationPath)} from util-linux `;
				if (!version.startsWith(prefix) || version.slice(prefix.length).trim() === "") throw new Error("The selected limiter did not report a util-linux prlimit version.");
				const help = await readProbe("--help");
				for (const flag of [
					"--as",
					"--fsize",
					"--cpu",
					"--core"
				]) {
					if (!new RegExp(`(?:^|\\s)${flag}(?:[=\\[\\s,]|$)`, "u").test(help)) throw new Error(`The selected limiter does not advertise ${flag}.`);
				}
				const limits = await resources.readLimits(admission.ceilings);
				return {
					configured,
					command: selection,
					limits,
					arguments: prlimitCeilingArguments(limits)
				};
			} catch (cause) {
				if (cause instanceof ArtifactReaderFailure && cause.cleanup !== undefined) throw cause;
				if (signal?.aborted === true && !(cause instanceof AnalysisError)) throw cancelledBy(operation, signal);
				if (cause instanceof AnalysisError) throw cause;
				const reason = "Cannot establish the selected Linux resource limiter before processing capture bytes.";
				throw new AnalysisCapabilityUnavailableError(admission.provider, operation, reason, {
					cause,
					capturedOutput: probeFailure?.capturedOutput ?? capturedOutput,
					diagnostics: {
						...probeFailure?.diagnostics,
						configuration_key: PRLIMIT_COMMAND_ENV,
						configured
					},
					userMessage: `${reason} (${errorMessage(cause)}) ${PCAP_LIMITER_REMEDIATION}`,
					remediationAction: PCAP_LIMITER_REMEDIATION
				});
			}
		};
	})))();
}

export { PCAP_LIMITER_REMEDIATION, PCAP_TOOL_REMEDIATION, PRLIMIT_COMMAND_ENV, PcapConfigurationFailure, TSHARK_COMMAND_ENV, assertWiresharkExecutableIdentity, init_LinuxLimiterAdmission, init_PcapConfiguration, init_tsharkJsonPackets, inspectPcapClient, locateWiresharkTool, parseWiresharkVersion, pcapConfigurationAvailability, pcapToolUnavailable, prepareLinuxLimiter, readTsharkJsonPackets, resolvePcapTools, selectWiresharkTool, wiresharkExecutableIdentity };