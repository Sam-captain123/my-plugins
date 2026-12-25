import { __esmMin, __exportAll } from "./rolldown-runtime-CMYIdR5l.js";
import { z } from "zod";
import { AnalysisCapabilityUnavailableError, AnalysisError, AnalysisInputError, AnalysisOutputError, AnalysisResourceConstraintError, AnalysisTimeoutError, ArtifactOperationError, OwnerCancellation, ProviderAdapterError, ProviderCleanupError, cancelledBy, carriedReason, errorMessage, init_analysisErrorBase, init_analysisErrorCore, init_artifactOperationError, init_errorMessage, init_jsonSerialization, init_providerAdapterError, init_providerCleanupError, init_runtimeVersion, init_sha256Hex, javaScriptRuntime, jsonParts, sha256Hex } from "./cliOutput-BEhRRYpR.js";
import { randomUUID } from "node:crypto";
import { unlink, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { analysisErrorWithCleanupFailure, init_analysisErrorCleanup, withProjectedCleanupResources } from "./peSectionHeader-DEa34S86.js";
import { err, init_result, ok } from "./cliBuiltinArguments-0yBMiUKC.js";
import { RuntimeControlUnavailableError, init_runtimeControlUnavailableError, runtimeControlCapabilityError } from "./WindowsNativeLoader-CycqjUDZ.js";
import { PrivateRuntimeRoot, init_PrivateRuntimeRoot } from "./PrivateRuntimeRoot-Dm5ZoI5F.js";
import { analysisErrorWithCancellation, init_analysisErrorCancellation } from "./analysisErrorCancellation-DcM_k8HB.js";
import { ProviderStartupDeadline, init_ProviderDeadline } from "./ProviderDeadline-Cp2LTS8R.js";
import { AbortedWait, init_AbortablePromise, waitForAbortable } from "./AbortablePromise-avMzgOTT.js";
import { contractNamed, init_contractCliDescription } from "./contractCliDescription-BFMBbdJK.js";
import { createEvidence, init_evidence } from "./evidence-DV6bNxTV.js";
import { SOURCE_MAP_BUDGETS, WEB_SOURCE_MAP_LIMITS, init_sourceMapLimits, localSourceMapLimitsSchema, selectedSourceMapLimits, sourceMapBudgetLimit, sourceMapLimitRecovery, sourceMapLimitSelection } from "./sourceMapLimits-DeVWBe0y.js";
import { classifyProviderFailure, init_classifyProviderFailure } from "./classifyProviderFailure-NQTOGf6q.js";
import { DarwinProcessOwnershipInspectionError, ProviderProcessSupervisor, init_DarwinProcessRunTokenReader, init_ProcessInspectionCancellation, init_ProcessOwnershipObservation, init_ProviderProcess, isProcessOwnershipInspectionCancellation, prepareProcessOwnershipInspection, spawnOwnedProviderProcess } from "./ProviderProcess-CVtti1Bh.js";
import { AnalysisCleanupRelease, init_analysisCleanupRelease } from "./DarwinHelperCache-ClVQl82v.js";
import { cleanupOwnedProcessGroup, init_ProcessOwnership } from "./ProcessOwnership-DzLaZzzC.js";
import { init_contractCommand, registerContractCommand } from "./contractCommand-C1qUVBgI.js";
import { deliverCliAnalysisEvidence, init_analysisEvidenceDelivery } from "./analysisEvidenceDelivery-B501E6yU.js";
import { completeProviderEvidence, init_ProviderOperationExecution } from "./ProviderOperationExecution-Cwi8DbWR.js";
import { capturedProviderOutput, init_capturedProviderOutput } from "./capturedProviderOutput-oyZYtGFH.js";
import { init_AnalysisInput, parseAnalysisInput } from "./AnalysisInput-BxKJ972F.js";
import { init_JavaScriptWorkerMemoryLimit, javaScriptWorkerMemoryLimitBytes } from "./JavaScriptWorkerMemoryLimit-CS-156_X.js";
import { DEFAULT_WEB_SOURCE_MAP_DECODE_TIMEOUT_MS, init_webScriptArtifacts, init_webSourceLocation, selectedWebScriptArtifactsSchema, webArtifactFileSchema, webSourceLocationInputSchema, webSourceLocationResultSchema, webSourceMapDecodeTimeoutRecovery, webSourceMapReportSchema, webSourcePositionSchema } from "./webSourceLocationSummarySchemas-DO9fZL3P.js";
import { QueuedProviderClose, init_QueuedProviderClose } from "./QueuedProviderClose-D2dcCZj7.js";
import { WEB_SCRIPT_TOOL_CONTRACTS, init_webScriptToolContracts } from "./webScriptToolContracts-Ca76fbZu.js";
import { WEB_SOURCE_LOCATION_PROVIDER, WebArtifactAcquisition, WebArtifactCleanup, capturedWebManifestIdentity, closeOwnedWebResources, decodeWebArtifact, init_ValidateSelectedWebScript, init_WebArtifactCleanup, init_WebArtifactReads, init_closeOwnedWebResources, init_webTraceProviders, retainIncompleteWebTraceObservation, validateSelectedWebScript, webArtifactReadError } from "./WebArtifactCleanup-tXY4ubri.js";

// dist/domain/webSourcePosition.js
var resolveWebSourcePosition, column, webSourceOffset;
function init_webSourcePosition() {
	return (init_webSourcePosition = __esmMin((() => {
		resolveWebSourcePosition = (text, position) => {
			if (!Number.isSafeInteger(position.line) || position.line < 1 || !Number.isSafeInteger(position.column) || position.column < 0) return undefined;
			let line = 1;
			let start = 0;
			for (const boundary of text.matchAll(/\r\n?|\n|\u2028|\u2029/gu)) {
				if (line === position.line) return column(start, boundary.index, position);
				line += 1;
				start = boundary.index + boundary[0].length;
			}
			return line === position.line ? column(start, text.length, position) : {
				field: "line",
				maximum: line
			};
		};
		column = (start, end, position) => position.column <= end - start ? { offset: start + position.column } : {
			field: "column",
			maximum: end - start
		};
		webSourceOffset = (text, position) => {
			const resolved = resolveWebSourcePosition(text, position);
			return resolved !== undefined && "offset" in resolved ? resolved.offset : undefined;
		};
	})))();
}

// dist/application/WebSourceLocationService.js
var OPERATION$3, artifactsSchema, LIMITATIONS, codecBudget, codecBudgetLimitation, WebSourceLocationService, invalidOutput, invalid, admitGeneratedOffset, admitContext, verifyPairing, verifyReport, matchesSelectedReport;
function init_WebSourceLocationService() {
	return (init_WebSourceLocationService = __esmMin((() => {
		init_sourceMapLimits();
		init_webTraceProviders();
		init_closeOwnedWebResources();
		init_analysisErrorCore();
		init_evidence();
		init_result();
		init_webScriptArtifacts();
		init_webSourceLocation();
		init_webSourcePosition();
		init_ValidateSelectedWebScript();
		init_ProviderOperationExecution();
		init_AnalysisInput();
		init_sha256Hex();
		OPERATION$3 = "trace_web_source_location";
		artifactsSchema = selectedWebScriptArtifactsSchema.extend({ sourceMap: z.strictObject({
			file: webArtifactFileSchema,
			url: z.string().min(1),
			text: z.string()
		}) });
		LIMITATIONS = [
			"The source/map pairing and source-map URL context are caller-selected. Deployment authenticity and execution remain unknown.",
			"Capture metadata and its Evidence reference are historical context; this trace independently verifies only the selected manifest, script and map bytes.",
			"Source names and sourceRoot are reported declarations. REA derives resolved URLs using WHATWG URL resolution; the pinned upstream codec decodes mappings. No original source is fetched or executed.",
			"Embedded source hashes identify the UTF-8 encoding of decoded sourcesContent text, not an independently retained original file. Missing or out-of-range original content positions remain explicit.",
			"Lookup returns all segments at the greatest generated position not greater than the selected point, including earlier lines and generated-only segments. A mapped point does not establish an executed range or UI causality.",
			"Regular maps and inline indexed sections are supported. External section URLs are unsupported; unknown extensions are retained in raw map text and are not interpreted."
		];
		codecBudget = (timeoutMs, limits) => `Complete evidence has a ${String(limits.mapBytes)}-byte map, ${String(limits.outputBytes)}-byte reply and a ${String(limits.decodedRecords)}-record shared decoder budget for generated rows, mapping segments, leaf maps, source and name declarations, sourcesContent entries, and indexed sections. Generated rows and mapping segments have separate ${String(limits.decodedRows)} and ${String(limits.decodedSegments)} limits, and indexed maps have a ${String(limits.sectionDepth)}-level section budget. The owned codec has a ${String(timeoutMs)} ms decode_timeout_ms deadline`;
		codecBudgetLimitation = (runtime, timeoutMs, limits) => {
			const budget = codecBudget(timeoutMs, limits);
			if (runtime.id === "node-v8") return `${budget}, ${String(limits.codecHeapMiB)} MiB old-generation heap and one V8 worker; cleanup may extend the deadline. V8 heap limits do not establish aggregate RSS limits.`;
			return runtime.process_memory_limit_bytes === null ? `${budget}; cleanup may extend the deadline. The codec ran on Bun, which does not enforce REA's V8 heap flags, so no codec heap limit is established.` : `${budget}; cleanup may extend the deadline. The codec ran on Bun, which does not enforce REA's V8 heap flags; a Windows Job Object limited its committed memory to ${String(runtime.process_memory_limit_bytes)} bytes, which is not a heap or RSS limit.`;
		};
		WebSourceLocationService = class {
			artifacts;
			decoder;
			constructor(artifacts, decoder) {
				this.artifacts = artifacts;
				this.decoder = decoder;
			}
			close() {
				return closeOwnedWebResources([this.artifacts.close?.bind(this.artifacts), this.decoder.close?.bind(this.decoder)], "Web source-location cleanup failed");
			}
			/** Shared CLI/MCP workflow preserves raw declarations and every equal-position match. */
			async trace(rawInput, options) {
				const parsed = parseAnalysisInput(OPERATION$3, rawInput, webSourceLocationInputSchema, options?.signal);
				if (!parsed.ok) return parsed;
				const input = parsed.value;
				const admitted = admitContext(input);
				if (!admitted.ok) return admitted;
				const loaded = await this.artifacts.load(input, options);
				if (!loaded.ok) return loaded;
				const verified = artifactsSchema.safeParse(loaded.value);
				if (!verified.success) return invalidOutput("Artifact port returned malformed source/map evidence.");
				const data = verified.data;
				const bound = validateSelectedWebScript(input, data, OPERATION$3);
				if (!bound.ok) return bound;
				const map = data.sourceMap;
				const pairing = verifyPairing(input, data);
				if (!pairing.ok) return retainIncompleteWebTraceObservation(pairing.error, data, {});
				const incomplete = (error) => {
					const retained = webSourceMapReportSchema.safeParse(error.partialObservation);
					return retainIncompleteWebTraceObservation(error, data, {
						source_map: map.file,
						...retained.success ? { source_map_observation: {
							association: matchesSelectedReport(input, map.file.sha256, retained.data) ? "selected" : "independent",
							report: retained.data
						} } : {}
					});
				};
				const generated = admitGeneratedOffset(input, data.source);
				if (!generated.ok) return incomplete(generated.error);
				const generatedOffset = generated.value;
				if (options?.signal?.aborted) return incomplete(cancelledBy(OPERATION$3, options.signal));
				const traced = await this.decoder.trace({
					text: map.text,
					path: map.file.path,
					url: map.url,
					position: input.generated_position,
					...input.source_map_limits === undefined ? {} : { limits: input.source_map_limits },
					...input.decode_timeout_ms === undefined ? {} : { decodeTimeoutMs: input.decode_timeout_ms }
				}, options);
				if (!traced.ok) return incomplete(traced.error);
				const report = verifyReport(input, map.file.sha256, traced.value);
				if (!report.ok) return incomplete(report.error);
				const decodeTimeoutMs = input.decode_timeout_ms ?? DEFAULT_WEB_SOURCE_MAP_DECODE_TIMEOUT_MS;
				const limitations = [...LIMITATIONS, codecBudgetLimitation(report.value.runtime, decodeTimeoutMs, selectedSourceMapLimits(input.source_map_limits))];
				const normalized = webSourceLocationResultSchema.safeParse({
					...report.value,
					manifest: capturedWebManifestIdentity(data),
					source: {
						...data.sourceFile,
						script_index: input.script_index,
						script: bound.value
					},
					source_map: {
						...map.file,
						url: map.url,
						association: "caller-selected"
					},
					generated_offset: generatedOffset,
					source_authenticity: "unknown",
					execution: "unknown",
					limitations
				});
				if (!normalized.success) return incomplete(new AnalysisOutputError(OPERATION$3, normalized.error.message));
				return completeProviderEvidence(createEvidence({
					path: data.sourceFile.path,
					sha256: data.sourceFile.sha256,
					format: "file"
				}, WEB_SOURCE_LOCATION_PROVIDER, {
					operation: OPERATION$3,
					parameters: input,
					result: normalized.data,
					rawResult: { source_map_text: map.text },
					confidence: "derived",
					authority: "historical-reference",
					limitations,
					locations: [
						data.sourceFile.path,
						data.manifestFile.path,
						map.file.path
					].map((path) => ({
						kind: "artifact-path",
						path
					})),
					evidenceLinks: data.manifest.source_evidence_id === null ? [] : [data.manifest.source_evidence_id]
				}), options?.signal);
			}
		};
		invalidOutput = (message) => err(new AnalysisOutputError(OPERATION$3, message));
		invalid = (path, message) => err(new AnalysisInputError(OPERATION$3, undefined, [{
			path,
			reason: "invalid_format",
			message
		}]));
		admitGeneratedOffset = (input, source) => {
			const resolved = resolveWebSourcePosition(source, input.generated_position);
			if (resolved === undefined) return invalid(["generated_position"], "Selected generated position is outside the retained script text (one-based lines; zero-based UTF-16 columns).");
			if ("offset" in resolved) return ok(resolved.offset);
			const { line, column } = input.generated_position;
			return err(new AnalysisInputError(OPERATION$3, undefined, [{
				path: ["generated_position", resolved.field],
				reason: "out_of_range",
				minimum: resolved.field === "line" ? 1 : 0,
				maximum: resolved.maximum,
				message: resolved.field === "line" ? `No line ${String(line)}; the retained script ends at line ${String(resolved.maximum)} (one-based lines).` : `No column ${String(column)} on line ${String(line)}; it ends at column ${String(resolved.maximum)} (zero-based UTF-16 columns).`
			}]));
		};
		admitContext = (input) => {
			if (!URL.canParse(input.source_map.url)) return invalid(["source_map", "url"], "Expected an absolute source-map URL context. Select its deployment context explicitly; no URL is fetched.");
			return ok(null);
		};
		verifyPairing = (input, data) => {
			const map = data.sourceMap;
			if (map.file.path !== input.source_map.path || map.url !== input.source_map.url || Buffer.byteLength(map.text) !== map.file.bytes || sha256Hex(map.text) !== map.file.sha256 || map.file.bytes > selectedSourceMapLimits(input.source_map_limits).mapBytes) return invalidOutput("Artifact port changed the selected source-map byte identity or URL context.");
			return ok(null);
		};
		verifyReport = (input, sha256, value) => {
			const report = webSourceMapReportSchema.safeParse(value);
			if (!report.success) return invalidOutput("Codec port returned malformed source-map point evidence.");
			if (!matchesSelectedReport(input, sha256, report.data)) return err(new AnalysisOutputError(OPERATION$3, "Codec port changed the selected map, URL context or generated point.", { partialObservation: report.data }));
			return ok(report.data);
		};
		matchesSelectedReport = (input, sha256, report) => report.source_map_sha256 === sha256 && report.url_context === input.source_map.url && report.lookup.requested.line === input.generated_position.line && report.lookup.requested.column === input.generated_position.column;
	})))();
}

// dist/browser/assets/WebSourceLocationArtifacts.js
var LocalWebSourceLocationArtifacts;
function init_WebSourceLocationArtifacts() {
	return (init_WebSourceLocationArtifacts = __esmMin((() => {
		init_sourceMapLimits();
		init_result();
		init_WebArtifactCleanup();
		init_WebArtifactReads();
		LocalWebSourceLocationArtifacts = class {
			scripts;
			#cleanup;
			constructor(scripts, resources) {
				this.#cleanup = new WebArtifactCleanup("web-source-location-artifacts", resources, scripts);
				this.scripts = this.#cleanup.scripts;
			}
			async close() {
				return this.#cleanup.close();
			}
			async load(input, options) {
				const acquisition = new WebArtifactAcquisition();
				try {
					return await this.#cleanup.resources.run(() => this.#load(input, acquisition, options));
				} catch (cause) {
					const { mapBytes } = selectedSourceMapLimits(input.source_map_limits);
					return err(acquisition.retain(webArtifactReadError(cause, {
						operation: "trace_web_source_location",
						field: ["source_map", "path"],
						targetPath: input.source_map.path,
						callerSelected: true,
						limitRecovery: sourceMapLimitRecovery("map_bytes", mapBytes),
						limit: (failure) => failure.boundary === "file-size" ? sourceMapBudgetLimit("map_bytes", mapBytes, failure.observedBytes !== undefined && failure.observedBytes <= BigInt(Number.MAX_SAFE_INTEGER) ? Number(failure.observedBytes) : undefined) : undefined
					}, options?.signal)));
				}
			}
			async #load(input, acquisition, options) {
				const loaded = await this.scripts.load(input, options);
				if (!loaded.ok) return loaded;
				acquisition.record("manifest", loaded.value.manifestFile, "manifest-validated");
				acquisition.record("source", loaded.value.sourceFile, "source-verified");
				const data = await acquisition.read("source-map", input.source_map.path, selectedSourceMapLimits(input.source_map_limits).mapBytes, options?.signal, this.#cleanup.resources);
				return ok({
					...loaded.value,
					sourceMap: {
						file: {
							path: input.source_map.path,
							sha256: data.sha256,
							bytes: data.bytes.length
						},
						url: input.source_map.url,
						text: decodeWebArtifact(data.bytes)
					}
				});
			}
		};
	})))();
}

// dist/javascript/sourceMaps/SourceMapCodecProtocol.js
var CODEC_SOURCE_MAP_LIMIT_FIELDS, codecSourceMapLimitFieldSchema, codecFailureLimitSchema, sourceMapCodecInputSchema, sourceMapCodecReplySchema;
function init_SourceMapCodecProtocol() {
	return (init_SourceMapCodecProtocol = __esmMin((() => {
		init_sourceMapLimits();
		init_webSourceLocation();
		CODEC_SOURCE_MAP_LIMIT_FIELDS = [
			"map_bytes",
			"output_bytes",
			"decoded_rows",
			"decoded_segments",
			"decoded_records",
			"section_depth"
		];
		codecSourceMapLimitFieldSchema = z.enum(CODEC_SOURCE_MAP_LIMIT_FIELDS);
		codecFailureLimitSchema = z.strictObject({
			field: codecSourceMapLimitFieldSchema,
			maximum: z.number().int()
		}).superRefine((limit, context) => {
			const budget = SOURCE_MAP_BUDGETS[limit.field];
			if (limit.maximum < budget.minimum || limit.maximum > budget.maximum) context.addIssue({
				code: "custom",
				path: ["maximum"],
				message: `Codec reported ${limit.field} maximum ${String(limit.maximum)} outside ${String(budget.minimum)}..${String(budget.maximum)}.`
			});
		});
		sourceMapCodecInputSchema = z.strictObject({
			text: z.string(),
			url: z.string().min(1),
			position: webSourcePositionSchema
		});
		sourceMapCodecReplySchema = z.union([
			z.strictObject({
				state: z.literal("success"),
				report: webSourceMapReportSchema
			}),
			z.strictObject({
				state: z.literal("failure"),
				reason: z.literal("limit"),
				message: z.string(),
				limit: codecFailureLimitSchema.exactOptional()
			}),
			z.strictObject({
				state: z.literal("failure"),
				reason: z.enum(["malformed", "unsupported"]),
				message: z.string()
			})
		]);
	})))();
}

// dist/javascript/sourceMaps/SourceMapReply.js
var OPERATION$2, parseSourceMapReply, codecRuntimeFailure, codecFailure;
function init_SourceMapReply() {
	return (init_SourceMapReply = __esmMin((() => {
		init_sourceMapLimits();
		init_analysisErrorCore();
		init_artifactOperationError();
		init_result();
		init_runtimeVersion();
		init_SourceMapCodecProtocol();
		init_errorMessage();
		OPERATION$2 = "trace_web_source_location";
		parseSourceMapReply = (text, path, processMemoryLimitBytes, heapMiB = WEB_SOURCE_MAP_LIMITS.codecHeapMiB) => {
			let value;
			try {
				value = JSON.parse(text);
			} catch (cause) {
				return err(new AnalysisOutputError(OPERATION$2, `Malformed codec JSON reply: ${errorMessage(cause)}`));
			}
			const reply = sourceMapCodecReplySchema.safeParse(value);
			if (!reply.success) return err(new AnalysisOutputError(OPERATION$2, `Malformed codec reply: ${reply.error.message}`));
			if (reply.data.state === "failure") return codecFailure(path, reply.data.reason, reply.data.message, reply.data.reason === "limit" ? reply.data.limit : undefined);
			const runtimeFailure = codecRuntimeFailure(reply.data.report.runtime, processMemoryLimitBytes, heapMiB);
			return runtimeFailure === undefined ? ok(reply.data.report) : err(new AnalysisOutputError(OPERATION$2, runtimeFailure));
		};
		codecRuntimeFailure = (runtime, processMemoryLimitBytes, heapMiB) => {
			if (runtime.id !== (javaScriptRuntime(process.versions).id === "bun" ? "bun" : "node-v8")) return `Codec reported runtime ${runtime.id}, not the runtime that launched it.`;
			if (runtime.id === "node-v8" && runtime.v8_heap_limit_bytes > (heapMiB + 64) * 1024 * 1024) return "Codec reported a V8 heap limit exceeding its independent process budget.";
			if (runtime.id === "bun" && runtime.process_memory_limit_bytes !== processMemoryLimitBytes) return "Codec reported a process memory limit other than the one its launcher enforced.";
			return undefined;
		};
		codecFailure = (path, reason, detail, limit) => err(reason === "limit" ? new ArtifactOperationError(OPERATION$2, "limit", undefined, `${path}: ${detail}`, limit === undefined ? { remediationAction: detail } : { limit: sourceMapBudgetLimit(limit.field, limit.maximum) }) : reason === "unsupported" ? new AnalysisCapabilityUnavailableError("source-map-decoder", OPERATION$2, "unsupported_source_map_profile", { userMessage: `${path}: ${detail}` }) : new AnalysisInputError(OPERATION$2, undefined, [{
			path: ["source_map", "path"],
			reason: "invalid_format",
			message: `${path}: ${detail}`
		}]));
	})))();
}

// dist/javascript/sourceMaps/SourceMapCommand.js
var OPERATION$1, PROVIDER, SourceMapCleanupFailure, runSourceMapCommand, PreparationCleanup, OwnedCodec;
function init_SourceMapCommand() {
	return (init_SourceMapCommand = __esmMin((() => {
		init_AbortablePromise();
		init_sourceMapLimits();
		init_analysisErrorBase();
		init_analysisCleanupRelease();
		init_analysisErrorCleanup();
		init_analysisErrorCancellation();
		init_analysisErrorCore();
		init_providerAdapterError();
		init_providerCleanupError();
		init_result();
		init_webSourceLocation();
		init_SourceMapReply();
		init_PrivateRuntimeRoot();
		init_DarwinProcessRunTokenReader();
		init_ProcessInspectionCancellation();
		init_runtimeControlUnavailableError();
		init_ProviderDeadline();
		init_JavaScriptWorkerMemoryLimit();
		init_ProcessOwnership();
		init_ProviderProcess();
		init_ProcessOwnershipObservation();
		init_capturedProviderOutput();
		init_classifyProviderFailure();
		init_errorMessage();
		OPERATION$1 = "trace_web_source_location";
		PROVIDER = "source-map-decoder";
		SourceMapCleanupFailure = class extends ProviderCleanupError {
			constructor(resources, diagnostics) {
				super(PROVIDER, resources, diagnostics, { operation: OPERATION$1 });
			}
		};
		runSourceMapCommand = async (request, path, options, dependencies, retainedCleanup, decodeTimeoutMs = DEFAULT_WEB_SOURCE_MAP_DECODE_TIMEOUT_MS, limits = WEB_SOURCE_MAP_LIMITS, session) => {
			try {
				await (dependencies.prepareOwnership ?? prepareProcessOwnershipInspection)(options?.signal);
			} catch (cause) {
				const signal = options?.signal;
				const preparation = cause instanceof DarwinProcessOwnershipInspectionError ? cause : undefined;
				const cancellation = isProcessOwnershipInspectionCancellation(cause) ? cause : preparation?.cancellation;
				const failure = cancellation !== undefined ? cancelledBy(OPERATION$1, carriedReason(cancellation.reason)) : cause instanceof AnalysisError ? cause : new ProviderAdapterError(PROVIDER, OPERATION$1, {
					cause,
					...preparation?.capturedOutput === undefined ? {} : { capturedOutput: preparation.capturedOutput },
					diagnostics: {
						map_path: path,
						error_message: errorMessage(cause),
						phase: "process_ownership_preparation"
					}
				});
				const primary = signal?.aborted ? analysisErrorWithCancellation(failure, cancelledBy(OPERATION$1, signal)) : failure;
				if (preparation?.cleanupFailure === undefined) return err(primary);
				const owner = new PreparationCleanup(preparation, path);
				retainedCleanup.owner = owner;
				return err(withProjectedCleanupResources(analysisErrorWithCleanupFailure(primary, preparation.cleanupFailure, OPERATION$1), preparation.cleanupFailure, owner));
			}
			const previous = session?.codec;
			if (session !== undefined) session.codec = undefined;
			if (previous !== undefined && !previous.canReuse(limits)) {
				const cleanup = await previous.close();
				if (cleanup !== undefined) {
					retainedCleanup.owner = previous;
					return err(options?.signal?.aborted ? analysisErrorWithCancellation(cleanup, cancelledBy(OPERATION$1, options.signal)) : cleanup);
				}
			}
			const deadline = new ProviderStartupDeadline(decodeTimeoutMs, options?.signal);
			const command = new OwnedCodec(path, dependencies, deadline, decodeTimeoutMs, limits, session !== undefined);
			if (previous?.canReuse(limits)) command.adopt(previous);
			let result;
			try {
				const started = await command.start(request);
				result = started.ok ? parseSourceMapReply(await command.collect(), path, javaScriptWorkerMemoryLimitBytes(limits.codecHeapMiB), limits.codecHeapMiB) : started;
			} catch (cause) {
				result = err(command.failure(cause));
			} finally {
				command.dispose();
				deadline.dispose();
			}
			if (session !== undefined && result.ok && !options?.signal?.aborted) {
				session.codec = command;
				return result;
			}
			const cleanup = await command.close();
			const observation = result.ok ? result.value : undefined;
			const completed = options?.signal?.aborted ? err(analysisErrorWithCancellation(result.ok ? undefined : result.error, cancelledBy(OPERATION$1, options.signal, { partialObservation: observation }))) : result;
			if (cleanup === undefined) return completed;
			if (observation !== undefined) cleanup.retainPartialObservation(observation);
			retainedCleanup.owner = command;
			return completed.ok ? err(cleanup) : err(withProjectedCleanupResources(analysisErrorWithCleanupFailure(completed.error, cleanup, OPERATION$1), cleanup, command));
		};
		PreparationCleanup = class {
			preparation;
			path;
			constructor(preparation, path) {
				this.preparation = preparation;
				this.path = path;
			}
			get cleanupResources() {
				return this.preparation.cleanupFailure?.cleanupResources ?? [];
			}
			async close() {
				const cleanup = this.preparation.cleanupFailure;
				if (cleanup === undefined || !cleanup.cleanupIncomplete) return undefined;
				try {
					if (this.preparation.cleanupOwner !== undefined) await this.preparation.cleanupOwner.close();
				} catch (cause) {
					return withProjectedCleanupResources(new SourceMapCleanupFailure(cleanup.cleanupResources, {
						map_path: this.path,
						cleanup_failures: [errorMessage(cause)]
					}), cleanup, this);
				}
				return cleanup.cleanupIncomplete ? withProjectedCleanupResources(new SourceMapCleanupFailure(cleanup.cleanupResources, {
					map_path: this.path,
					cleanup_failures: ["Ownership preparation cleanup remains incomplete"]
				}), cleanup, this) : undefined;
			}
		};
		OwnedCodec = class {
			path;
			dependencies;
			deadline;
			decodeTimeoutMs;
			limits;
			persistent;
			#runId = `rea-source-map-${randomUUID()}`;
			#runtime;
			#supervisor;
			#dispatch;
			#resolveReply;
			#reply = new Promise((resolve) => {
				this.#resolveReply = resolve;
			});
			#requestPath;
			/** Reported by every close failure until a later close releases the codec. */
			#cleanupRelease;
			#outcome;
			#drainStop;
			#wakeController = new AbortController();
			#onInterruption;
			constructor(path, dependencies, deadline, decodeTimeoutMs, limits, persistent) {
				this.path = path;
				this.dependencies = dependencies;
				this.deadline = deadline;
				this.decodeTimeoutMs = decodeTimeoutMs;
				this.limits = limits;
				this.persistent = persistent;
				this.#onInterruption = () => this.#observeInterruption();
				if (deadline.signal.aborted) this.#observeInterruption();
				else deadline.signal.addEventListener("abort", this.#onInterruption, { once: true });
			}
			/** Stop recording event order after an outcome has been selected. */
			dispose() {
				this.deadline.signal.removeEventListener("abort", this.#onInterruption);
			}
			canReuse(limits) {
				return this.#supervisor !== undefined && this.#outcome === undefined && this.limits.codecHeapMiB === limits.codecHeapMiB && this.limits.outputBytes === limits.outputBytes;
			}
			adopt(previous) {
				this.#runId = previous.#runId;
				this.#runtime = previous.#runtime;
				this.#supervisor = previous.#supervisor;
				this.#dispatch = previous.#dispatch;
				if (this.#dispatch !== undefined) this.#dispatch.owner = this;
				this.#supervisor?.resetOutput();
				previous.#runtime = undefined;
				previous.#supervisor = undefined;
				previous.#dispatch = undefined;
			}
			async start(request) {
				this.check();
				this.#runtime ??= await (this.dependencies.createRuntime ?? (() => PrivateRuntimeRoot.create({ prefix: "rea-source-map-" })))();
				this.check();
				const requestPath = join(this.#runtime.path, "request.json");
				this.#requestPath = requestPath;
				await writeFile(requestPath, request, {
					flag: "wx",
					mode: 384,
					signal: this.deadline.signal
				});
				this.check();
				if (this.#supervisor === undefined) {
					const launched = await this.#launch(this.#runtime.path, requestPath);
					if (!launched.ok) return launched;
				}
				if (this.persistent) {
					this.check();
					const stdin = this.#supervisor?.launch.process.stdin;
					if (!stdin) throw new Error("Codec request stream is unavailable");
					stdin.write(JSON.stringify({
						path: requestPath,
						limits: sourceMapLimitSelection(this.limits)
					}) + "\n");
				}
				return ok(undefined);
			}
			async #launch(cwd, requestPath) {
				const environment = {
					...this.dependencies.environment ?? process.env,
					UV_THREADPOOL_SIZE: "1"
				};
				delete environment.NODE_OPTIONS;
				const launchOptions = {
					command: process.execPath,
					arguments: [
						`--max-old-space-size=${String(this.limits.codecHeapMiB)}`,
						"--max-semi-space-size=8",
						"--v8-pool-size=1",
						"--single-threaded",
						"--stack_size=2048",
						fileURLToPath(new URL("./SourceMapCodecProcess.js", new URL("../javascript/sourceMaps/SourceMapCommand.js", import.meta.url).href)),
						...this.persistent ? ["--session"] : [requestPath, JSON.stringify(sourceMapLimitSelection(this.limits))]
					],
					runId: this.#runId,
					cwd,
					hostEnvironment: environment,
					...javaScriptWorkerMemoryLimitBytes(this.limits.codecHeapMiB) === null ? {} : { memoryLimitBytes: javaScriptWorkerMemoryLimitBytes(this.limits.codecHeapMiB) },
					signal: this.deadline.signal,
					...this.persistent ? { stdin: "pipe" } : {}
				};
				let spawned;
				try {
					spawned = await (this.dependencies.launcher ?? spawnOwnedProviderProcess)(launchOptions);
				} catch (cause) {
					this.#observeInterruption();
					if (this.#outcome?.kind === "timeout") return err(this.failure(cause));
					return err(isProcessOwnershipInspectionCancellation(cause) ? cancelledBy(OPERATION$1, carriedReason(cause.reason)) : classifyProviderFailure(cause, this.#failureDialect()));
				}
				const dispatch = { owner: this };
				this.#dispatch = dispatch;
				this.#supervisor = new ProviderProcessSupervisor({
					...spawned,
					ownsProcessLifetime: true,
					cleanup: spawned.cleanup ?? (() => cleanupOwnedProcessGroup(spawned.ownership))
				}, {
					maxDiagnosticBytes: this.limits.outputBytes + 1024 * 1024 + Number(this.persistent),
					onDiagnostic: (event) => dispatch.owner.#onDiagnostic(event)
				});
				if (this.persistent) {
					spawned.process.stdout?.on("data", (chunk) => {
						if (typeof chunk === "string" ? chunk.endsWith("\n") : chunk.at(-1) === 10) {
							dispatch.owner.#resolveReply();
						}
					});
					spawned.process.stdin?.on("error", (cause) => {
						dispatch.owner.#recordPhysicalFailure({
							kind: "process-error",
							message: cause.message,
							cause
						});
					});
				}
				return ok(undefined);
			}
			#onDiagnostic(event) {
				if (event.type === "exit" && (this.persistent || event.code !== 0 || event.signal !== null)) this.#recordPhysicalFailure({
					kind: "exit",
					exit: {
						code: event.code,
						signal: event.signal
					}
				});
				if (event.type === "error") this.#recordPhysicalFailure({
					kind: "process-error",
					message: event.message,
					cause: event.cause ?? new Error(event.message)
				});
				if (event.type === "output" && (event.truncated === true || event.totalBytes > (event.stream === "stdout" ? this.limits.outputBytes + Number(this.persistent) : 1024 * 1024))) this.#recordPhysicalFailure({
					kind: "output-limit",
					stream: event.stream
				});
			}
			async collect() {
				const supervisor = this.#supervisor;
				if (supervisor === undefined) throw new Error("Codec process was not acquired");
				const wakeSignal = AbortSignal.any([this.deadline.signal, this.#wakeController.signal]);
				if (this.persistent) {
					const completed = await waitForAbortable(this.#reply, wakeSignal);
					if (completed instanceof AbortedWait) this.check();
					this.check();
					const snapshot = supervisor.snapshot();
					if (snapshot.memoryLimitReached === true) throw this.#memoryLimitFailure(snapshot);
					await unlink(this.#requestPath);
					this.check();
					supervisor.resetOutput();
					return snapshot.stdout.text.slice(0, -1);
				}
				while (!await supervisor.waitForOutputClose(undefined, wakeSignal)) {
					const outcome = this.#outcome;
					if (outcome?.kind !== "physical" || outcome.observation.kind !== "exit" || this.deadline.signal.aborted || this.#drainStop !== undefined) this.check();
				}
				this.check();
				const snapshot = supervisor.snapshot();
				if (snapshot.memoryLimitReached === true) throw this.#memoryLimitFailure(snapshot);
				return snapshot.stdout.text;
			}
			check() {
				this.#observeInterruption();
				const outcome = this.#outcome;
				if (outcome?.kind === "physical") throw this.#physicalFailure(outcome.observation);
				if (outcome?.kind === "cancelled") throw cancelledBy(OPERATION$1, carriedReason(outcome.callerReason));
				if (outcome?.kind === "timeout") throw new AnalysisTimeoutError(OPERATION$1, this.decodeTimeoutMs, webSourceMapDecodeTimeoutRecovery(this.decodeTimeoutMs));
			}
			failure(cause) {
				this.#observeInterruption();
				const outcome = this.#outcome;
				if (outcome?.kind === "physical") return this.#physicalFailure(outcome.observation);
				if (outcome?.kind === "cancelled") return cancelledBy(OPERATION$1, carriedReason(outcome.callerReason));
				if (outcome?.kind === "timeout") return new AnalysisTimeoutError(OPERATION$1, this.decodeTimeoutMs, webSourceMapDecodeTimeoutRecovery(this.decodeTimeoutMs));
				return classifyProviderFailure(cause, this.#failureDialect());
			}
			#failureDialect() {
				return {
					providerId: PROVIDER,
					operation: OPERATION$1,
					recognise: (cause) => cause instanceof RuntimeControlUnavailableError ? runtimeControlCapabilityError(PROVIDER, OPERATION$1, cause) : undefined,
					unclassified: (cause, details) => new ProviderAdapterError(PROVIDER, OPERATION$1, {
						...details,
						cause,
						diagnostics: {
							map_path: this.path,
							error_message: errorMessage(cause)
						}
					})
				};
			}
			#observeInterruption() {
				if (this.#outcome !== undefined) return;
				if (!this.deadline.signal.aborted) return;
				const interruption = this.deadline.interruption;
				if (interruption === undefined) return;
				this.#outcome = interruption === "cancelled" ? {
					kind: "cancelled",
					callerReason: this.deadline.signal.reason
				} : { kind: "timeout" };
			}
			#recordPhysicalFailure(observation) {
				this.#observeInterruption();
				if (this.#outcome === undefined) this.#outcome = {
					kind: "physical",
					observation
				};
				else if (observation.kind !== "exit" && this.#drainStop === undefined) this.#drainStop = observation;
				if ((this.persistent || observation.kind !== "exit") && !this.#wakeController.signal.aborted) this.#wakeController.abort(OwnerCancellation.noLongerNeeded);
			}
			#physicalFailure(observation) {
				const snapshot = this.#supervisor?.snapshot();
				if (observation.kind === "exit") {
					if (snapshot?.memoryLimitReached === true) return this.#memoryLimitFailure(snapshot);
					return this.#exitFailure(observation.exit, snapshot);
				}
				if (observation.kind === "process-error") return this.#processErrorFailure(observation, snapshot);
				return this.#outputLimitFailure(snapshot, observation.stream);
			}
			#exitFailure(exit, snapshot) {
				const outputComplete = this.#supervisor?.observedOutputClose() ?? false;
				const capturedOutput = this.#capturedOutput(snapshot, exit, outputComplete);
				return new ProviderAdapterError(PROVIDER, OPERATION$1, {
					diagnostics: {
						map_path: this.path,
						exit_code: exit.code,
						signal: exit.signal,
						output_complete: outputComplete,
						stderr: snapshot?.stderr.text ?? "",
						...this.#drainStop?.kind === "output-limit" ? { output_limit_reached: true } : {},
						...this.#drainStop?.kind === "process-error" ? { drain_error_message: this.#drainStop.message } : {}
					},
					...capturedOutput === undefined ? {} : { capturedOutput }
				});
			}
			#processErrorFailure(observation, snapshot) {
				const outputComplete = this.#supervisor?.observedOutputClose() ?? false;
				const capturedOutput = this.#capturedOutput(snapshot, undefined, outputComplete);
				return new ProviderAdapterError(PROVIDER, OPERATION$1, {
					cause: observation.cause,
					diagnostics: {
						map_path: this.path,
						error_message: observation.message,
						output_complete: outputComplete
					},
					...capturedOutput === undefined ? {} : { capturedOutput }
				});
			}
			#outputLimitFailure(snapshot, stream) {
				const outputComplete = this.#supervisor?.observedOutputClose() ?? false;
				const capturedOutput = this.#capturedOutput(snapshot, undefined, outputComplete);
				return new AnalysisOutputError(OPERATION$1, stream === "stdout" ? "Codec output exceeds its complete-evidence budget." : "Codec diagnostic output exceeds its 1048576-byte allowance.", {
					...stream === "stdout" ? { limit: sourceMapBudgetLimit("output_bytes", this.limits.outputBytes) } : {},
					remediationAction: stream === "stdout" ? sourceMapLimitRecovery("output_bytes", this.limits.outputBytes) : "The codec stderr diagnostic allowance is fixed at 1048576 bytes; no source_map_limits field raises it. Inspect retained diagnostics before another call.",
					capturedOutput: {
						stdout: capturedOutput?.stdout ?? "",
						stderr: capturedOutput?.stderr ?? "",
						stdout_bytes: capturedOutput?.stdout_bytes ?? 0,
						stderr_bytes: capturedOutput?.stderr_bytes ?? 0,
						truncated: true
					}
				});
			}
			#capturedOutput(snapshot, exit, outputComplete) {
				if (snapshot === undefined) return undefined;
				const captured = capturedProviderOutput(exit === undefined ? snapshot : {
					...snapshot,
					exitCode: exit.code,
					signal: exit.signal
				});
				return {
					...captured,
					truncated: captured.truncated || !outputComplete
				};
			}
			#memoryLimitFailure(snapshot) {
				return new AnalysisResourceConstraintError(OPERATION$1, "memory", `Source-map codec reached its ${javaScriptWorkerMemoryLimitBytes(this.limits.codecHeapMiB) === null ? "" : `${String(javaScriptWorkerMemoryLimitBytes(this.limits.codecHeapMiB))}-byte `}process memory limit for ${this.path}; no partial evidence was returned. ${sourceMapLimitRecovery("codec_heap_mib", this.limits.codecHeapMiB)}`, { codec_process_memory_limit_bytes: javaScriptWorkerMemoryLimitBytes(this.limits.codecHeapMiB) }, {
					limit: sourceMapBudgetLimit("codec_heap_mib", this.limits.codecHeapMiB),
					capturedOutput: {
						stdout: "",
						stderr: snapshot.stderr.text,
						truncated: snapshot.diagnosticTruncated === true || !(this.#supervisor?.observedOutputClose() ?? false)
					}
				});
			}
			/** Current ownership, independent of historical cleanup diagnostics. */
			get cleanupResources() {
				return [...this.#supervisor === undefined ? [] : [this.#runId], ...this.#runtime === undefined ? [] : [this.#runtime.path]];
			}
			async close() {
				const failures = [];
				let processReleased = this.#supervisor === undefined;
				if (this.#supervisor !== undefined) {
					const stopped = await this.#supervisor.stop();
					if (stopped.status === "incomplete") failures.push(stopped.reason);
					else {
						processReleased = true;
						this.#supervisor = undefined;
					}
				}
				if (processReleased && this.#runtime !== undefined) {
					try {
						await this.#runtime.close();
						this.#runtime = undefined;
					} catch (cause) {
						failures.push(errorMessage(cause));
					}
				}
				if (failures.length === 0) {
					this.#cleanupRelease?.confirm();
					this.#cleanupRelease = undefined;
					return undefined;
				}
				const failure = new SourceMapCleanupFailure(this.cleanupResources, {
					map_path: this.path,
					cleanup_failures: failures,
					codec_pid: this.#supervisor?.launch.process.pid ?? null
				}).bindCleanupResourceOwner(this);
				return (this.#cleanupRelease ??= new AnalysisCleanupRelease()).bind(failure);
			}
		};
	})))();
}

// dist/javascript/sourceMaps/SourceMapDecoder.js
var OPERATION, SourceMapDecoder;
function init_SourceMapDecoder() {
	return (init_SourceMapDecoder = __esmMin((() => {
		init_QueuedProviderClose();
		init_sourceMapLimits();
		init_analysisErrorCancellation();
		init_analysisErrorCore();
		init_artifactOperationError();
		init_result();
		init_webSourceLocation();
		init_SourceMapCodecProtocol();
		init_SourceMapCommand();
		init_jsonSerialization();
		init_AbortablePromise();
		OPERATION = "trace_web_source_location";
		SourceMapDecoder = class {
			dependencies;
			#closeState = new QueuedProviderClose();
			#pendingCleanup;
			#session;
			constructor(dependencies = {}, reuseCodec = false) {
				this.dependencies = dependencies;
				this.#session = reuseCodec ? {} : undefined;
			}
			/** Return complete point evidence after process and private-root cleanup. */
			async trace(input, options) {
				if (this.#closeState.requested) return err(this.#closedError());
				const { predecessor, releaseTurn } = this.#closeState.reserveTurn();
				const ready = await waitForAbortable(predecessor, options?.signal);
				if (ready instanceof AbortedWait) {
					releaseTurn();
					return err(cancelledBy(OPERATION, ready));
				}
				try {
					return this.#closeState.requested ? err(this.#closedError()) : await this.#trace(input, options);
				} finally {
					releaseTurn();
				}
			}
			#closedError() {
				return new AnalysisCapabilityUnavailableError("source-map-decoder", OPERATION, "Provider is closing");
			}
			async #trace(input, options) {
				const cleanupFailure = await this.#retryCleanup();
				if (cleanupFailure !== undefined) return err(options?.signal?.aborted ? analysisErrorWithCancellation(cleanupFailure, cancelledBy(OPERATION, options.signal)) : cleanupFailure);
				if (options?.signal?.aborted) return err(cancelledBy(OPERATION, options.signal));
				const request = sourceMapCodecInputSchema.safeParse({
					text: input.text,
					url: input.url,
					position: input.position
				});
				if (!request.success) return err(new AnalysisInputError(OPERATION, { cause: request.error }));
				const selected = localSourceMapLimitsSchema.safeParse(input.limits ?? {});
				if (!selected.success) return err(new AnalysisInputError(OPERATION, { cause: selected.error }));
				const limits = selectedSourceMapLimits(selected.data);
				const capacityFailure = (field, value, requiredValue) => {
					const recovery = sourceMapLimitRecovery(field, value);
					return new ArtifactOperationError(OPERATION, "limit", undefined, `${input.path}: Source-map admission exhausted. ${recovery}`, { limit: sourceMapBudgetLimit(field, value, requiredValue) });
				};
				const inputBytes = Buffer.byteLength(input.text);
				if (inputBytes > limits.mapBytes) return err(capacityFailure("map_bytes", limits.mapBytes, inputBytes));
				const encoded = [];
				let encodedBytes = 0;
				for (const part of jsonParts(request.data)) {
					const bytes = Buffer.byteLength(part);
					if (bytes > limits.outputBytes - encodedBytes) return err(capacityFailure("output_bytes", limits.outputBytes));
					encoded.push(part);
					encodedBytes += bytes;
				}
				if (options?.signal?.aborted) return err(cancelledBy(OPERATION, options.signal));
				const serialized = encoded.join("");
				const retainedCleanup = {};
				const response = await runSourceMapCommand(serialized, input.path, options, this.dependencies, retainedCleanup, input.decodeTimeoutMs ?? DEFAULT_WEB_SOURCE_MAP_DECODE_TIMEOUT_MS, limits, this.#session);
				if (retainedCleanup.owner !== undefined) this.#pendingCleanup = retainedCleanup.owner;
				return response;
			}
			async close() {
				return this.#closeState.close(async () => {
					const pending = await this.#retryCleanup();
					if (pending !== undefined) return pending;
					const codec = this.#session?.codec;
					const failure = await codec?.close();
					if (failure === undefined && this.#session !== undefined) this.#session.codec = undefined;
					return failure;
				});
			}
			async #retryCleanup() {
				const pending = this.#pendingCleanup;
				if (pending === undefined) return undefined;
				const failure = await pending.close();
				if (failure !== undefined) return failure;
				this.#pendingCleanup = undefined;
				return undefined;
			}
		};
	})))();
}

// dist/composition/webSourceLocations.js
var createWebSourceLocationService;
function init_webSourceLocations() {
	return (init_webSourceLocations = __esmMin((() => {
		init_WebSourceLocationService();
		init_WebSourceLocationArtifacts();
		init_SourceMapDecoder();
		createWebSourceLocationService = (environment = process.env, reuseCodec = false) => new WebSourceLocationService(new LocalWebSourceLocationArtifacts(), new SourceMapDecoder({ environment }, reuseCodec));
	})))();
}

// dist/cli/webSourceLocationCommands.js
var webSourceLocationCommands_exports = /* @__PURE__ */ __exportAll({ registerWebSourceLocationCommands: () => registerWebSourceLocationCommands });
var registerWebSourceLocationCommands;
function init_webSourceLocationCommands() {
	return (init_webSourceLocationCommands = __esmMin((() => {
		init_webSourceLocations();
		init_webScriptToolContracts();
		init_analysisEvidenceDelivery();
		init_contractCliDescription();
		init_contractCommand();
		registerWebSourceLocationCommands = (cli, logger, environment) => {
			const service = createWebSourceLocationService(environment);
			registerContractCommand(cli, logger, contractNamed(WEB_SCRIPT_TOOL_CONTRACTS, "trace_web_source_location"), {
				description: "Trace one retained script position through an explicitly selected local source map",
				positionals: [
					"manifest_path",
					"script_index",
					"source_map",
					"generated_position"
				],
				callerPaths: ["manifest_path"],
				evidenceDelivery: true,
				viewDelivery: { invalidJson: "view must be valid JSON" },
				flatten: {
					source_map: {
						path: {
							name: "sourceMapPath",
							callerPath: true,
							description: "Local source-map path, not fetched; a relative path resolves against the current directory"
						},
						url: { name: "sourceMapUrl" }
					},
					generated_position: {
						line: { description: "One-based generated line" },
						column: { description: "Zero-based UTF-16 generated column" }
					},
					source_map_limits: {
						map_bytes: { name: "sourceMapBytes" },
						output_bytes: { name: "sourceMapOutputBytes" },
						decoded_rows: { name: "sourceMapDecodedRows" },
						decoded_segments: { name: "sourceMapDecodedSegments" },
						decoded_records: { name: "sourceMapDecodedRecords" },
						section_depth: { name: "sourceMapSectionDepth" },
						codec_heap_mib: { name: "sourceMapCodecHeapMib" }
					}
				},
				fields: {
					manifest_path: { description: "export_web_scripts manifest path; a relative path resolves against the current directory" },
					script_index: { description: "Zero-based manifest script index" },
					view: { description: "JSON source-location matches/source-text view; requires --detail summary and --evidence_output" }
				}
			}, (input, { signal, operation, delivery }) => {
				if (delivery === undefined) throw new Error(`${operation} delivers Evidence`);
				return deliverCliAnalysisEvidence({
					run: () => service.trace(input, { signal }),
					service,
					providerId: "web-source-location",
					operation,
					signal,
					...delivery
				});
			});
		};
	})))();
}

export { init_webSourceLocationCommands, webSourceLocationCommands_exports };