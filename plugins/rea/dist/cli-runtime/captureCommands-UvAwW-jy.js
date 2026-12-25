import { __esmMin, __exportAll } from "./rolldown-runtime-CMYIdR5l.js";
import { AnalysisArtifactChangedError, AnalysisOutputError, BOUNDED_PRODUCER_LIMITS, HOST_PLATFORM, ParseFailureError, ProviderAdapterError, cancelledBy, decodeLimit, fixedAllowanceOptions, init_HostPlatform, init_analysisErrorBase, init_analysisErrorCore, init_fixedAllowanceRemediation, init_parseFailure, init_producerResourceLimits, init_providerAdapterError, init_sha256Hex, producerLimitControl, resolveProducerLimits, sha256Hex } from "./cliOutput-BEhRRYpR.js";
import { z } from "zod";
import { err, init_result, ok } from "./cliBuiltinArguments-0yBMiUKC.js";
import { init_readStableArtifact, init_resources, readStableArtifact } from "./resources-CK9M-Lve.js";
import { randomUUID } from "node:crypto";
import { constants } from "node:fs";
import { access, mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { PrivateRuntimeRoot, init_PrivateRuntimeRoot } from "./PrivateRuntimeRoot-Dm5ZoI5F.js";
import { capturePacketJsonExpansionError, init_capturePacketJsonExpansion, resolveCapturePacketJsonExpansion } from "./analysisSettings-B1wNPwo8.js";
import { contractNamed, init_contractCliDescription } from "./contractCliDescription-BFMBbdJK.js";
import { detachText, init_detachText } from "./detachText-ogNUXPxC.js";
import { classifyProviderFailure, classifyProviderOutcome, init_classifyProviderFailure, init_classifyProviderOutcome } from "./classifyProviderFailure-NQTOGf6q.js";
import { init_OwnedCommand, init_ProviderOutcome, providerOutcomeOf, runOwnedCommand } from "./ProviderOutcome-CSIPAJCL.js";
import { init_contractCommand, registerContractCommand } from "./contractCommand-C1qUVBgI.js";
import { init_analysisObservation, observedExecutionEvidence } from "./analysisObservation-DGV0Blji.js";
import { analyzeWithService, init_contractCommandRunners, inspectWithService } from "./contractCommandRunners-BDMjRzE2.js";
import { init_toolSetupRemediation, toolSetupRemediation } from "./toolSetupRemediation-BGPgbSs3.js";
import { capturedProviderOutput, init_capturedProviderOutput } from "./capturedProviderOutput-oyZYtGFH.js";
import { PRODUCER_LIMITS_HELP, init_producerLimitsOption } from "./producerLimitsOption-t2pOsMeo.js";
import { ArtifactProviderService, init_ArtifactProviderService } from "./ArtifactProviderService-I_2jdcvV.js";
import { createAnalysisExecution, init_AnalysisProvider } from "./AnalysisProvider-Bm5arLin.js";
import { assertArtifactCommandPath, init_ArtifactCommandPath, selectArtifactCommandPath } from "./ArtifactCommandPath-CI4U1vGS.js";
import { CAPTURE_TOOL_CONTRACTS, PACKET_FIELD_PRODUCER_LIMITS, init_captureToolContracts, init_packetCapture, init_packetFields, inspectPacketCaptureInputSchema, inspectPacketFieldsInputSchema, packetCaptureSchema, packetFieldsCatalogSchema, packetFieldsSchema } from "./captureToolContracts-B2Kwd51Z.js";
import { executeRecordingInspection, init_RecordingInspection, init_recordingProducerFailure, recordingProducerFailureDialect, selectedRecording } from "./recordingProducerFailure-vUexGQV8.js";
import { init_LinuxResourceLimits, readLinuxResourceLimits } from "./LinuxResourceLimits-70xqwaZZ.js";
import { ARTIFACT_PRODUCER_LIMITATION, createArtifactAnalysisResources, finishArtifactRun, init_ArtifactAnalysisResources, init_artifactResourceFailure } from "./artifactResourceFailure-DDlyMl5D.js";
import { init_producerOutputBytes, producerOutputBytesLimit, resolveProducerOutputBytes } from "./producerOutputBytes-C8xWIuUv.js";
import { init_analysisSearch, literalSubstringPredicate } from "./analysisSearch-BnefdNID.js";
import { PRLIMIT_COMMAND_ENV, TSHARK_COMMAND_ENV, assertWiresharkExecutableIdentity, init_LinuxLimiterAdmission, init_PcapConfiguration, init_tsharkJsonPackets, locateWiresharkTool, parseWiresharkVersion, prepareLinuxLimiter, readTsharkJsonPackets, selectWiresharkTool, wiresharkExecutableIdentity } from "./LinuxLimiterAdmission-KJseXKvW.js";

// dist/application/captures/PacketCaptureService.js
var PacketCaptureService;
function init_PacketCaptureService() {
	return (init_PacketCaptureService = __esmMin((() => {
		init_ArtifactProviderService();
		init_packetFields();
		init_packetCapture();
		init_RecordingInspection();
		PacketCaptureService = class extends ArtifactProviderService {
			inspect(raw, options) {
				return executeRecordingInspection(raw, options, {
					operation: "inspect_packet_capture",
					input: inspectPacketCaptureInputSchema,
					report: packetCaptureSchema,
					run: (input) => this.provider.inspect(input, options),
					subject: selectedRecording,
					invalidOutput: "Capture analyzer returned malformed data or changed the selected artifact identity/options."
				});
			}
			inspectFields(raw, options) {
				return executeRecordingInspection(raw, options, {
					operation: "inspect_packet_fields",
					input: inspectPacketFieldsInputSchema,
					report: packetFieldsCatalogSchema,
					run: (input) => this.provider.inspectFields(input, options),
					subject: (report) => report.tool,
					invalidOutput: "Field discovery returned malformed data or changed the selected installation/options."
				});
			}
		};
	})))();
}

// dist/captures/TsharkProviderIdentity.js
var TSHARK_PROVIDER_IDENTITY;
function init_TsharkProviderIdentity() {
	return (init_TsharkProviderIdentity = __esmMin((() => {
		TSHARK_PROVIDER_IDENTITY = {
			id: "tshark-capture",
			name: "REA TShark capture adapter",
			version: "tshark@4"
		};
	})))();
}

// dist/captures/parseFieldDiscovery.js
/**
* Lazily parse TShark -G fields lines into detached records, one at a time.
* Callers that only need one page must use this iterator through
* {@link selectFieldRecords} so an oversized glossary never materializes
* every record; callers that retain the glossary must cap the iteration with
* {@link parseFieldGlossary}. Malformed lines and an empty glossary throw
* while the iterator is consumed, exactly as the eager parse does.
*/
function* iterateFieldGlossaryRecords(text) {
	let sourceLine = 0;
	for (let start = 0; start < text.length;) {
		const end = text.indexOf("\n", start);
		let line = text.slice(start, end < 0 ? text.length : end);
		start = end < 0 ? text.length : end + 1;
		sourceLine++;
		if (line.endsWith("\r")) line = line.slice(0, -1);
		const columns = line.split("	", 9);
		const [tag, name, abbreviation] = columns;
		if (!(tag === "P" && columns.length === 3 || tag === "F" && columns.length === 8) || name === undefined || abbreviation === undefined || abbreviation === "") throw new Error(`Malformed TShark field glossary record at line ${sourceLine}`);
		yield {
			source_line: sourceLine,
			kind: tag === "P" ? "protocol" : "field",
			name: detachText(name),
			abbreviation: detachText(abbreviation),
			field_type: tag === "F" ? detachText(columns[3] ?? "") : null,
			parent_protocol: tag === "F" ? detachText(columns[4] ?? "") : null,
			display_base: tag === "F" ? detachText(columns[5] ?? "") : null,
			bitmask: tag === "F" ? detachText(columns[6] ?? "") : null,
			description: tag === "F" ? detachText(columns[7] ?? "") : null,
			sourceByteLength: Buffer.byteLength(line, "utf8")
		};
	}
	if (sourceLine === 0) throw new Error("TShark returned an empty field glossary");
}
var FIELD_RECORD_BUDGET, FIELD_GLOSSARY_CACHE_SOURCE_BYTES_LIMIT, FIELD_GLOSSARY_CACHE_RECORDS_LIMIT, parseFieldGlossary, selectFieldRecords, parseFieldDiscovery;
function init_parseFieldDiscovery() {
	return (init_parseFieldDiscovery = __esmMin((() => {
		init_detachText();
		init_analysisSearch();
		init_parseFailure();
		FIELD_RECORD_BUDGET = 8 * 1024 * 1024;
		FIELD_GLOSSARY_CACHE_SOURCE_BYTES_LIMIT = "field-glossary-cache-source-bytes";
		FIELD_GLOSSARY_CACHE_RECORDS_LIMIT = "field-glossary-cache-records";
		parseFieldGlossary = (text, limits) => {
			const records = [];
			let sourceBytes = 0;
			for (const record of iterateFieldGlossaryRecords(text)) {
				sourceBytes += record.sourceByteLength;
				if (limits !== undefined) {
					if (sourceBytes > limits.maxSourceBytes) throw decodeLimit("tshark -G fields", "Field glossary exceeds the cache retention source-bytes cap", {
						name: FIELD_GLOSSARY_CACHE_SOURCE_BYTES_LIMIT,
						maximum: limits.maxSourceBytes,
						required: sourceBytes
					});
					if (records.length + 1 > limits.maxRecords) throw decodeLimit("tshark -G fields", "Field glossary exceeds the cache retention record cap", {
						name: FIELD_GLOSSARY_CACHE_RECORDS_LIMIT,
						maximum: limits.maxRecords,
						required: records.length + 1
					});
				}
				records.push(record);
			}
			return records;
		};
		selectFieldRecords = (records, input) => {
			const matches = literalSubstringPredicate(input.query, false);
			const page = [];
			let examined = 0, matching = 0, budget = 0, recordBudgetReached = false;
			for (const record of records) {
				if (input.kind === "protocols" !== (record.kind === "protocol")) continue;
				examined++;
				if (input.protocol !== null && (record.kind === "protocol" ? record.abbreviation : record.parent_protocol ?? "") !== input.protocol) continue;
				if (!matches(record.name) && !matches(record.abbreviation) && (record.kind !== "field" || !matches(record.description ?? ""))) continue;
				matching++;
				if (recordBudgetReached || matching <= input.offset || page.length >= (input.limit ?? Number.MAX_SAFE_INTEGER)) continue;
				const cost = record.sourceByteLength * 6 + 512;
				if (page.length > 0 && budget + cost > 8388608) {
					recordBudgetReached = true;
					continue;
				}
				budget += cost;
				const { sourceByteLength: _sourceByteLength, ...retained } = record;
				page.push(retained);
			}
			return {
				records: page,
				output_window: {
					examined,
					matching,
					returned: page.length,
					has_more: Math.max(0, matching - input.offset) > page.length,
					record_budget_reached: recordBudgetReached
				}
			};
		};
		parseFieldDiscovery = (text, input) => selectFieldRecords(iterateFieldGlossaryRecords(text), input);
	})))();
}

// dist/captures/fieldGlossaryCache.js
var pluginListDigest, FIELD_GLOSSARY_CACHE_BUDGET, FIELD_GLOSSARY_CACHE_MAX_RECORDS, createFieldGlossaryCache;
function init_fieldGlossaryCache() {
	return (init_fieldGlossaryCache = __esmMin((() => {
		init_sha256Hex();
		pluginListDigest = (pluginsReport) => sha256Hex(pluginsReport.split("\n").map((line) => line.endsWith("\r") ? line.slice(0, -1) : line).filter((line) => line.length > 0).sort().join("\n"), "utf8");
		FIELD_GLOSSARY_CACHE_BUDGET = 64 * 1024 * 1024;
		FIELD_GLOSSARY_CACHE_MAX_RECORDS = 1e6;
		createFieldGlossaryCache = () => {
			let entry;
			return {
				lookup(identity) {
					if (entry === undefined) return undefined;
					const current = entry.identity;
					return current.path === identity.path && current.sha256 === identity.sha256 && current.versionBanner === identity.versionBanner && current.pluginsDigest === identity.pluginsDigest ? entry.records : undefined;
				},
				store(identity, records) {
					let sourceBytes = 0;
					for (const record of records) sourceBytes += record.sourceByteLength;
					if (sourceBytes > 67108864 || records.length > 1e6) return false;
					entry = {
						identity,
						records: [...records]
					};
					return true;
				},
				clear() {
					entry = undefined;
				}
			};
		};
	})))();
}

// dist/captures/parsePacketOutput.js
var packetsSchema, parsePacketOutput;
function init_parsePacketOutput() {
	return (init_parsePacketOutput = __esmMin((() => {
		init_packetCapture();
		init_result();
		init_tsharkJsonPackets();
		packetsSchema = z.array(packetFieldsSchema);
		parsePacketOutput = async (text, packetLimit, budget) => {
			const read = await readTsharkJsonPackets(text, {
				maxBytes: budget.outputBytes,
				maxDecodedBytes: budget.expansionBytes,
				decodedBytes: 0
			});
			if (!read.ok) switch (read.error.kind) {
				case "json-expansion": return err({ kind: "expansion" });
				case "json-bytes": return err({
					kind: "output",
					reason: "TShark output exceeds the selected producer output budget."
				});
				case "malformed-json": return err({
					kind: "output",
					reason: "TShark emitted malformed JSON.",
					cause: read.error.cause
				});
				case "malformed-packet": return err({
					kind: "output",
					reason: `TShark ${read.error.reason}.`
				});
				case "cancelled": throw new Error("Packet output read observed no signal.");
			}
			const parsed = packetsSchema.safeParse(read.value);
			if (!parsed.success) return err({
				kind: "output",
				reason: "TShark packet fields do not match the selected-field shape.",
				cause: parsed.error
			});
			let previous = 0n;
			for (const packet of parsed.data) {
				const frame = BigInt(packet["frame.number"][0]);
				if (frame <= previous) return err({
					kind: "output",
					reason: "TShark returned unordered frames."
				});
				if (packetLimit !== null && frame > BigInt(packetLimit)) return err({
					kind: "output",
					reason: "TShark returned a frame beyond the selected input packet limit."
				});
				previous = frame;
			}
			return ok(parsed.data);
		};
	})))();
}

// dist/captures/TsharkCaptureProvider.js
var OPERATION, LIMITER_PROBE_LIMITS, tsharkHostSupported, TsharkCaptureProvider;
function init_TsharkCaptureProvider() {
	return (init_TsharkCaptureProvider = __esmMin((() => {
		init_HostPlatform();
		init_toolSetupRemediation();
		init_capturedProviderOutput();
		init_resources();
		init_classifyProviderFailure();
		init_recordingProducerFailure();
		init_producerResourceLimits();
		init_fixedAllowanceRemediation();
		init_TsharkProviderIdentity();
		init_producerOutputBytes();
		init_packetFields();
		init_parseFieldDiscovery();
		init_fieldGlossaryCache();
		init_LinuxResourceLimits();
		init_parsePacketOutput();
		init_capturePacketJsonExpansion();
		init_AnalysisProvider();
		init_ArtifactAnalysisResources();
		init_artifactResourceFailure();
		init_ArtifactCommandPath();
		init_analysisErrorBase();
		init_analysisErrorCore();
		init_analysisObservation();
		init_providerAdapterError();
		init_packetCapture();
		init_result();
		init_parseFailure();
		init_OwnedCommand();
		init_classifyProviderOutcome();
		init_ProviderOutcome();
		init_PrivateRuntimeRoot();
		init_PcapConfiguration();
		init_LinuxLimiterAdmission();
		OPERATION = "inspect_packet_capture";
		LIMITER_PROBE_LIMITS = {
			command_timeout_ms: 2e4,
			output_bytes: 64 * 1024
		};
		tsharkHostSupported = (platform) => platform === "linux";
		TsharkCaptureProvider = class {
			environment;
			launcher;
			createRuntime;
			platform;
			readArtifact;
			readLimits;
			fieldGlossaryCache;
			fieldGlossaryLimits;
			#resources;
			#fieldGlossaryCache;
			constructor(environment = process.env, launcher, createRuntime = () => PrivateRuntimeRoot.create({ prefix: "rea-tshark-" }), platform = HOST_PLATFORM.platform, readArtifact = readStableArtifact, readLimits = readLinuxResourceLimits, fieldGlossaryCache = createFieldGlossaryCache(), fieldGlossaryLimits = {
				maxSourceBytes: FIELD_GLOSSARY_CACHE_BUDGET,
				maxRecords: FIELD_GLOSSARY_CACHE_MAX_RECORDS
			}) {
				this.environment = environment;
				this.launcher = launcher;
				this.createRuntime = createRuntime;
				this.platform = platform;
				this.readArtifact = readArtifact;
				this.readLimits = readLimits;
				this.fieldGlossaryCache = fieldGlossaryCache;
				this.fieldGlossaryLimits = fieldGlossaryLimits;
				this.#fieldGlossaryCache = fieldGlossaryCache;
				this.#resources = createArtifactAnalysisResources(TSHARK_PROVIDER_IDENTITY.id, OPERATION, readArtifact, readLimits, {
					message: "A packet inspection is already active; retry after it completes.",
					details: { max_concurrent_inspections: 1 }
				});
			}
			inspect(input, options) {
				return this.#resources.run(() => this.#executeRequest(input, options), options?.signal);
			}
			inspectFields(input, options) {
				return this.#resources.run(() => this.#executeRequest(input, options), options?.signal, "inspect_packet_fields");
			}
			async close() {
				this.#fieldGlossaryCache.clear();
				try {
					await this.#resources.close();
				} finally {
					this.#fieldGlossaryCache.clear();
				}
			}
			async #executeRequest(input, options) {
				const operation = "path" in input ? OPERATION : "inspect_packet_fields";
				const defaults = "path" in input ? BOUNDED_PRODUCER_LIMITS : PACKET_FIELD_PRODUCER_LIMITS;
				const output = "path" in input ? resolveProducerOutputBytes(input.producer_limits?.output_bytes, this.environment) : undefined;
				const limits = resolveProducerLimits(defaults, {
					...input.producer_limits,
					...output?.ok === true ? { output_bytes: output.value.value } : {}
				});
				const outputControl = output?.ok !== true ? producerLimitControl("output_bytes", limits.output_bytes, defaults.output_bytes) : producerOutputBytesLimit(output.value);
				let phase = "configuration";
				let capturedOutput;
				let resourcePath = "path" in input ? input.path : "TShark field glossary";
				let effectiveLimits;
				let root;
				let result;
				try {
					if (options?.signal?.aborted) throw cancelledBy(operation, options.signal);
					await this.#resources.release();
					if (output?.ok === false) throw output.error;
					if (!tsharkHostSupported(this.platform)) throw new Error("Packet inspection requires Linux with util-linux prlimit and TShark 4.x or 5.x (on PATH or through absolute REA_TSHARK_COMMAND) so expanded captures are processed under an enforced address-space limit.");
					const selection = selectWiresharkTool(this.environment, "tshark");
					const configured = locateWiresharkTool(selection, this.environment);
					if (configured === undefined) throw new Error(`TShark 4.x or 5.x was not found on PATH; add it to PATH or set absolute ${TSHARK_COMMAND_ENV}.`);
					const selectedCommand = await selectArtifactCommandPath(configured, options?.signal);
					const command = selectedCommand.resolvedPath;
					await access(command, constants.X_OK);
					const toolSnapshot = await this.#resources.hash(command, 64 * 1024 * 1024, options?.signal);
					const tool = wiresharkExecutableIdentity(toolSnapshot);
					phase = "workspace";
					const runtime = await this.createRuntime();
					root = runtime;
					this.#resources.retain(runtime, undefined);
					const snapshotPath = join(runtime.path, "capture");
					const configurationPath = join(runtime.path, "configuration");
					await mkdir(configurationPath, { mode: 448 });
					phase = "configuration";
					const limiter = await prepareLinuxLimiter({
						environment: this.environment,
						resources: this.#resources,
						probe: async (selected, arguments_) => {
							await assertArtifactCommandPath(selected, operation, { signal: options?.signal });
							const output = await runOwnedCommand({
								command: selected.invocationPath,
								arguments: arguments_,
								cwd: runtime.path,
								expectedCommand: null,
								runId: `rea-tshark-${randomUUID()}`,
								hostEnvironment: {
									...this.environment,
									LC_ALL: "C",
									LANG: "C"
								}
							}, {
								timeoutMs: LIMITER_PROBE_LIMITS.command_timeout_ms,
								diagnosticBytes: LIMITER_PROBE_LIMITS.output_bytes
							}, {
								...options?.signal === undefined ? {} : { signal: options.signal },
								...this.launcher === undefined ? {} : { launcher: this.launcher }
							}).catch((cause) => {
								this.#resources.retainCommandCleanup(runtime, cause);
								throw this.#limiterProbeFailure(cause, operation);
							});
							const probeOutput = capturedProviderOutput(output);
							await assertArtifactCommandPath(selected, operation, { capturedOutput: probeOutput });
							const invalidUtf8Streams = [...output.stdout.invalidUtf8 ? ["stdout"] : [], ...output.stderr.invalidUtf8 ? ["stderr"] : []];
							if (invalidUtf8Streams.length > 0) throw new AnalysisOutputError(operation, "Limiter output is not valid UTF-8; retained text contains replacement characters.", {
								capturedOutput: probeOutput,
								diagnostics: {
									stage: "limiter",
									invalid_utf8_streams: invalidUtf8Streams
								}
							});
							const { text: stdout } = output.stdout;
							return {
								stdout,
								capturedOutput: probeOutput
							};
						},
						signal: options?.signal,
						operation,
						ceilings: {
							address_space_bytes: limits.address_space_bytes,
							file_bytes: limits.file_bytes,
							cpu_seconds: limits.cpu_seconds
						},
						provider: TSHARK_PROVIDER_IDENTITY.id
					});
					const selectedLimiter = limiter.command;
					const limiterPath = selectedLimiter.resolvedPath;
					const limiterIdentity = await this.#resources.hash(limiterPath, 64 * 1024 * 1024, options?.signal);
					effectiveLimits = limiter.limits;
					const limitArguments = [...limiter.arguments, selectedCommand.invocationPath];
					const execute = async (args) => {
						capturedOutput = undefined;
						await assertArtifactCommandPath(selectedCommand, operation, { signal: options?.signal });
						await assertArtifactCommandPath(selectedLimiter, operation, { signal: options?.signal });
						const output = await runOwnedCommand({
							command: selectedLimiter.invocationPath,
							arguments: [...limitArguments, ...args],
							cwd: runtime.path,
							expectedCommand: null,
							runId: `rea-tshark-${randomUUID()}`,
							hostEnvironment: {
								...this.environment,
								WIRESHARK_CONFIG_DIR: configurationPath
							}
						}, {
							timeoutMs: limits.command_timeout_ms,
							diagnosticBytes: limits.output_bytes,
							acceptNonZeroExit: true
						}, {
							...options?.signal === undefined ? {} : { signal: options.signal },
							...this.launcher === undefined ? {} : { launcher: this.launcher }
						});
						capturedOutput = capturedProviderOutput(output);
						await assertArtifactCommandPath(selectedCommand, operation, { capturedOutput });
						await assertArtifactCommandPath(selectedLimiter, operation, { capturedOutput });
						const current = await this.#resources.readCommandAfterRun(command, {
							path: limiterPath,
							sha256: limiterIdentity.sha256
						}, capturedOutput, operation);
						assertWiresharkExecutableIdentity(operation, command, tool, wiresharkExecutableIdentity(current), { capturedOutput });
						resourcePath = "path" in input ? input.path : command;
						if (output.exitCode !== 0) throw new ProviderAdapterError(TSHARK_PROVIDER_IDENTITY.id, operation, { diagnostics: {
							exit_code: capturedOutput.exit_code ?? null,
							stdout: capturedOutput.stdout,
							stderr: capturedOutput.stderr
						} });
						const invalidUtf8Streams = [...output.stdout.invalidUtf8 ? ["stdout"] : [], ...output.stderr.invalidUtf8 ? ["stderr"] : []];
						if (invalidUtf8Streams.length > 0) throw new AnalysisOutputError(operation, "TShark output is not valid UTF-8; retained text contains replacement characters.", {
							capturedOutput,
							diagnostics: {
								stage: phase,
								invalid_utf8_streams: invalidUtf8Streams
							}
						});
						return output;
					};
					const version = await execute(["--version"]);
					if (parseWiresharkVersion(version.stdout.text, "tshark") === null) throw new Error("Expected TShark 4.x or 5.x; inspect the selected installation.");
					const metadata = (args, diagnostics, pluginsDiagnostics) => ({
						diagnostics,
						tool: {
							configured_path: configured,
							selection_source: selection.source,
							path: command,
							sha256: tool.sha256,
							version_banner: version.stdout.text,
							version_diagnostics: version.stderr.text,
							...pluginsDiagnostics === undefined ? {} : { plugins_diagnostics: pluginsDiagnostics },
							arguments: [...args]
						},
						resource_limiter: {
							configured_path: limiter.configured,
							path: limiterPath,
							sha256: limiterIdentity.sha256,
							arguments: limitArguments
						},
						limits: {
							...limits,
							...effectiveLimits
						},
						hardware_acquisition: "not-performed"
					});
					if (!("path" in input)) {
						phase = "producer";
						const args = ["-G", "fields"];
						const plugins = await execute(["-G", "plugins"]);
						const glossaryIdentity = {
							path: command,
							sha256: tool.sha256,
							versionBanner: version.stdout.text,
							pluginsDigest: pluginListDigest(plugins.stdout.text)
						};
						const cachedGlossary = this.#fieldGlossaryCache.lookup(glossaryIdentity);
						let selection;
						let fieldsDiagnostics;
						if (cachedGlossary !== undefined) {
							selection = selectFieldRecords(cachedGlossary, input);
							fieldsDiagnostics = "";
						} else {
							const output = await execute(args);
							try {
								const records = parseFieldGlossary(output.stdout.text, this.fieldGlossaryLimits);
								if (output.stderr.text === "") this.#fieldGlossaryCache.store(glossaryIdentity, records);
								selection = selectFieldRecords(records, input);
							} catch (cause) {
								if (!(cause instanceof ParseFailureError) || cause.kind !== "limit") throw cause;
								selection = parseFieldDiscovery(output.stdout.text, input);
							}
							fieldsDiagnostics = output.stderr.text;
						}
						const report = packetFieldsCatalogSchema.parse({
							selection: input,
							...selection,
							...metadata(args, fieldsDiagnostics, plugins.stderr.text),
							limits: {
								...limits,
								...effectiveLimits,
								record_budget_bytes: FIELD_RECORD_BUDGET
							},
							configuration: "private-empty-personal-profile"
						});
						result = ok(createAnalysisExecution(report, TSHARK_PROVIDER_IDENTITY, {
							subject: {
								path: command,
								sha256: tool.sha256,
								format: "file"
							},
							limitations: [
								"Protocol and field registrations describe the selected installation, not traffic observed in a capture. Duplicate abbreviations remain distinct producer records with source line numbers.",
								"Glossary dumps with empty stderr can be cached in memory for the selected TShark identity (path, digest, version banner, installed plugin list) and reused across pages until the tool or its plugins change; closing the provider drops the snapshot. The private empty personal profile does not isolate installed libraries, global configuration or plugins; their contents remain trusted and are not fully fingerprinted.",
								"No capture file, interface or device is opened. Resource ceilings do not constitute an OS sandbox. Selected producer output budget is reported in limits.output_bytes and can be changed with producer_limits.output_bytes. Selected record representation remains independently capped at 8 MiB before expansion."
							]
						}));
					} else {
						const expansion = resolveCapturePacketJsonExpansion(this.environment);
						if (!expansion.ok) throw expansion.error;
						const selected = await this.#resources.readSelectedArtifact({
							path: input.path,
							budget: producerLimitControl("input_bytes", limits.input_bytes, BOUNDED_PRODUCER_LIMITS.input_bytes),
							observedOutput: capturedOutput,
							signal: options?.signal
						});
						phase = "workspace";
						await writeFile(snapshotPath, selected.bytes, {
							flag: "wx",
							mode: 256
						});
						phase = "producer";
						const args = [
							"-n",
							"-r",
							"capture",
							"-T",
							"json",
							"--no-duplicate-keys",
							"--temp-dir=.",
							...input.two_pass ? ["-2"] : [],
							...input.packet_limit === null ? [] : ["-c", String(input.packet_limit)],
							...input.display_filter === null ? [] : ["-Y", input.display_filter],
							...input.decode_as.flatMap((value) => ["-d", value]),
							...[...new Set(["frame.number", ...input.fields])].flatMap((field) => ["-e", field])
						];
						const output = await execute(args);
						phase = "integrity";
						resourcePath = snapshotPath;
						if ((await this.#resources.hash(snapshotPath, limits.input_bytes)).sha256 !== selected.sha256) throw new AnalysisArtifactChangedError(operation, snapshotPath, "TShark changed the private capture copy.", capturedOutput === undefined ? {} : { capturedOutput });
						phase = "producer";
						resourcePath = "path" in input ? input.path : command;
						const parsedPackets = await parsePacketOutput(output.stdout.text, input.packet_limit, {
							outputBytes: limits.output_bytes,
							expansionBytes: expansion.value.maximumBytes
						});
						if (!parsedPackets.ok) {
							const failure = parsedPackets.error;
							if (failure.kind === "expansion") throw capturePacketJsonExpansionError(operation, expansion.value, capturedOutput);
							throw new AnalysisOutputError(operation, failure.reason, {
								...failure.cause === undefined ? {} : { cause: failure.cause },
								...capturedOutput === undefined ? {} : { capturedOutput }
							});
						}
						const matchingPackets = parsedPackets.value;
						const start = Math.min(input.match_offset, matchingPackets.length);
						const end = input.match_limit === null ? matchingPackets.length : start + Math.min(input.match_limit, matchingPackets.length - start);
						const packets = matchingPackets.slice(start, end);
						const report = packetCaptureSchema.parse({
							artifact: {
								path: input.path,
								sha256: selected.sha256,
								bytes: selected.bytes.length
							},
							selection: input,
							packets,
							output_window: {
								matching_packets: matchingPackets.length,
								returned_packets: packets.length,
								has_more: end < matchingPackets.length
							},
							read_scope: input.packet_limit === null ? "to-eof" : "up-to-input-packet-limit",
							configuration: "private-empty-personal-profile",
							...metadata(args, output.stderr.text)
						});
						result = ok(createAnalysisExecution(report, TSHARK_PROVIDER_IDENTITY, {
							subject: {
								path: input.path,
								sha256: selected.sha256,
								format: "file"
							},
							locations: [{
								kind: "artifact-path",
								path: input.path
							}],
							limitations: [
								"Fields are TShark dissector observations under the selected filter/decode-as/pass settings, not independently verified protocol semantics. Missing fields are absent from the producer output, not known zero or empty values.",
								"Packet limits count input packets before display filtering. Filtered results do not establish whole-capture or device traffic absence. Two-pass reassembly cannot recover bytes missing from the recording or beyond the read limit.",
								"Repeated field values remain ordered string arrays; raw packet bytes are included only when explicitly selected as a supported field. Export index/score metadata are omitted. All stderr, including warnings on exit zero, is retained.",
								"A private empty personal configuration is used. Installed libraries, global configuration and dissector plugins are trusted and not fully fingerprinted. File-only analysis and disabled name resolution do not constitute an OS sandbox.",
								ARTIFACT_PRODUCER_LIMITATION
							]
						}));
					}
				} catch (cause) {
					this.#resources.retainCommandCleanup(root, cause);
					const dialect = recordingProducerFailureDialect(this.#resources, {
						operation,
						phase,
						path: resourcePath,
						workspacePath: root?.path ?? null,
						limits: {
							selected: limits,
							defaults,
							output: outputControl
						},
						effectiveLimits,
						observedOutput: capturedOutput,
						configurationHelp: toolSetupRemediation("tshark", "On Linux, supply TShark 4.x or 5.x on PATH or through absolute REA_TSHARK_COMMAND, and util-linux prlimit through REA_TSHARK_PRLIMIT_COMMAND (default /usr/bin/prlimit).")
					});
					result = err(classifyProviderFailure(cause, dialect));
				}
				return finishArtifactRun(this.#resources, result, observedExecutionEvidence(operation, input), operation, options?.signal);
			}
			/** Keep a failed probe's own output and reason; its budgets are fixed. */
			#limiterProbeFailure(cause, operation) {
				const outcome = providerOutcomeOf(cause);
				if (outcome === undefined) return cause;
				const context = this.#resources.commandContext({
					selected: LIMITER_PROBE_LIMITS,
					defaults: LIMITER_PROBE_LIMITS,
					output: producerLimitControl("output_bytes", LIMITER_PROBE_LIMITS.output_bytes, LIMITER_PROBE_LIMITS.output_bytes)
				}, undefined, operation);
				return classifyProviderOutcome(outcome, {
					...context,
					timeout: { ms: LIMITER_PROBE_LIMITS.command_timeout_ms },
					outputLimit: {
						limits: { output_bytes: LIMITER_PROBE_LIMITS.output_bytes },
						recovery: fixedAllowanceOptions("The Linux resource-limiter probe output allowance", "capture", {
							limit: LIMITER_PROBE_LIMITS.output_bytes,
							unit: "bytes",
							narrowing: `Set ${PRLIMIT_COMMAND_ENV} to a util-linux prlimit whose version and help output fit the allowance.`
						})
					}
				});
			}
		};
	})))();
}

// dist/composition/captures.js
var createPacketCaptureService;
function init_captures() {
	return (init_captures = __esmMin((() => {
		init_PacketCaptureService();
		init_TsharkCaptureProvider();
		init_HostPlatform();
		createPacketCaptureService = (environment = process.env, platform = HOST_PLATFORM.platform) => new PacketCaptureService(new TsharkCaptureProvider(environment, undefined, undefined, platform));
	})))();
}

// dist/cli/captureCommands.js
var captureCommands_exports = /* @__PURE__ */ __exportAll({ registerCaptureCommands: () => registerCaptureCommands });
var registerCaptureCommands;
function init_captureCommands() {
	return (init_captureCommands = __esmMin((() => {
		init_captures();
		init_captureToolContracts();
		init_contractCliDescription();
		init_contractCommand();
		init_contractCommandRunners();
		init_producerLimitsOption();
		registerCaptureCommands = (cli, logger, environment, service = createPacketCaptureService(environment)) => {
			const close = () => service.close();
			registerContractCommand(cli, logger, contractNamed(CAPTURE_TOOL_CONTRACTS, "inspect_packet_fields"), {
				description: "Search installed TShark protocol and field definitions",
				jsonText: ["producer_limits"],
				nullFlags: { limit: {
					key: "all",
					description: "Return all remaining matches within resource limits"
				} },
				fields: {
					producer_limits: { description: PRODUCER_LIMITS_HELP },
					limit: { description: "Maximum matching records to return; defaults to 50" }
				}
			}, analyzeWithService(() => ({
				inspect: (input, options) => service.inspectFields(input, options),
				close
			}), "tshark-capture"));
			registerContractCommand(cli, logger, contractNamed(CAPTURE_TOOL_CONTRACTS, "inspect_packet_capture"), {
				description: "Inspect an existing packet capture with caller-supplied TShark",
				positionals: ["path"],
				callerPaths: ["path"],
				jsonText: ["producer_limits"],
				nullFlags: { match_limit: {
					key: "all_matches",
					description: "Return all remaining matching frames instead of a bounded page"
				} },
				crossFieldRules: "argv",
				fields: {
					path: { description: "Local packet capture" },
					producer_limits: { description: PRODUCER_LIMITS_HELP },
					display_filter: { name: "display_filter" },
					decode_as: { name: "decode_as" },
					packet_limit: { name: "packet_limit" },
					two_pass: { name: "two_pass" },
					match_offset: { name: "match_offset" },
					match_limit: {
						name: "match_limit",
						description: "Returned matching frames per page; default 50"
					}
				}
			}, inspectWithService(() => ({
				inspect: (input, options) => service.inspect(input, options),
				close
			}), "tshark-capture"));
		};
	})))();
}

export { captureCommands_exports, init_captureCommands };