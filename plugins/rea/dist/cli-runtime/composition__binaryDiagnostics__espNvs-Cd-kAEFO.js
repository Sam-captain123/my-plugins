import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { AnalysisInputError, init_analysisErrorCore } from "./cliOutput-BEhRRYpR.js";
import { init_parseFailureAnalysisError, isParseLimit, parseLimitConstraint } from "./zstandardFrameAllowance-mH_4UiF7.js";
import { ArtifactResourceScope, assertArtifactReadActive, closeArtifactScope, init_ArtifactFileOperation, init_ArtifactResourceScope, init_StableArtifactFailure, init_resources } from "./resources-CK9M-Lve.js";
import { createEvidence, init_evidence } from "./evidence-DV6bNxTV.js";
import { artifactFileSizeConstraintFor, init_classifyProviderFailure, init_offlineArtifactFailure, projectOfflineArtifactFailure } from "./classifyProviderFailure-NQTOGf6q.js";
import { ESP_NVS_PROVIDER, init_investigationProviders } from "./investigationProviders-DAFzRdfl.js";
import { completeProviderEvidence, init_ProviderOperationExecution } from "./ProviderOperationExecution-Cwi8DbWR.js";
import { ESP_NVS_PAGE_BYTES, espNvsBudgetLimit, espNvsReportSchema, init_espNvs as init_espNvs$1, inspectEspNvsRequestSchema } from "./espNvs-gr-7Fxn9.js";
import { init_espNvsParser, parseEspNvsPartition } from "./espNvsParser-XIf3NpRT.js";
import { callerAnalysisParameters, init_AnalysisInput } from "./AnalysisInput-BxKJ972F.js";
import { executeMappedArtifactInspection, init_ArtifactInspectionExecution } from "./ArtifactInspectionExecution-vF9jiE7r.js";
import { fileOffsetRangeLocation, init_artifactRange } from "./artifactRange-Ro2Btpjf.js";
import { init_inspectBufferedArtifact, inspectScopedBufferedArtifact } from "./inspectBufferedArtifact-D7FYung_.js";
import { BinaryDiagnosticService, init_BinaryDiagnosticService } from "./BinaryDiagnosticService-BQoIWkFC.js";

// dist/application/binaryDiagnostics/EspNvsService.js
var OPERATION$1, validNvsReport, createNvsEvidence, EspNvsService;
function init_EspNvsService() {
	return (init_EspNvsService = __esmMin((() => {
		init_BinaryDiagnosticService();
		init_artifactRange();
		init_evidence();
		init_espNvs$1();
		init_AnalysisInput();
		init_ArtifactInspectionExecution();
		init_ProviderOperationExecution();
		OPERATION$1 = "inspect_esp_nvs";
		validNvsReport = (report, input) => {
			if (report.artifact.path !== input.path) return false;
			if (report.artifact.bytes > input.max_file_bytes) return false;
			if (report.partition_range.start !== input.partition_offset) return false;
			if (report.partition_range.end > report.artifact.bytes) return false;
			if (input.partition_bytes !== undefined && report.partition_range.end - report.partition_range.start !== input.partition_bytes) {
				return false;
			}
			return report.coverage.retained_entries === report.entries.length && report.coverage.omitted_entries === 0;
		};
		createNvsEvidence = (value, identity, parameters, evidenceLinks) => createEvidence({
			path: value.artifact.path,
			format: "file",
			sha256: value.artifact.sha256
		}, identity, {
			operation: OPERATION$1,
			parameters,
			result: value,
			confidence: "observed",
			limitations: value.limitations,
			...evidenceLinks === undefined ? {} : { evidenceLinks },
			locations: [{
				kind: "artifact-path",
				path: value.artifact.path
			}, fileOffsetRangeLocation(value.partition_range.start, value.partition_range.end)]
		});
		EspNvsService = class extends BinaryDiagnosticService {
			async inspect(rawInput, options, retention) {
				const selectedParameters = callerAnalysisParameters(rawInput);
				let requestedMaxEntries;
				let resolvedProviderInput;
				let completeReport;
				const inspected = await executeMappedArtifactInspection({
					operation: OPERATION$1,
					inputSchema: inspectEspNvsRequestSchema,
					outputSchema: espNvsReportSchema,
					provider: this.provider,
					retainCompletedReport: true,
					invalidOutputMessage: "ESP-IDF NVS provider returned malformed output or mismatched artifact identity.",
					toParameters: ({ detail: _detail, max_entries: maxEntries, ...providerInput }) => {
						requestedMaxEntries = maxEntries;
						resolvedProviderInput = providerInput;
						return providerInput;
					},
					selectRetainedView: ({ detail }) => detail === "summary" ? { kind: "summary" } : undefined,
					validateReport: validNvsReport,
					buildEvidence: (value, identity, parameters) => {
						completeReport = value;
						return createNvsEvidence(value, identity, selectedParameters(parameters));
					}
				}, rawInput, options, retention);
				if (!inspected.ok || requestedMaxEntries === undefined || completeReport === undefined || resolvedProviderInput === undefined || inspected.value.operation !== OPERATION$1) {
					return inspected;
				}
				const callerParameters = selectedParameters({
					...resolvedProviderInput,
					max_entries: requestedMaxEntries
				});
				const finish = (report, parentId) => completeProviderEvidence(createNvsEvidence(report, this.provider.identity, callerParameters, parentId === undefined ? undefined : [parentId]), options?.signal);
				if (completeReport.entries.length <= requestedMaxEntries) return finish(completeReport);
				const completeEvidence = inspected.value;
				let retainedParentId;
				if (retention?.recordEvidence !== undefined) {
					const recorded = retention.recordEvidence(completeEvidence);
					if (!recorded.ok) return recorded;
					retainedParentId = completeEvidence.evidence_id;
				}
				const omitted = completeReport.entries.length - requestedMaxEntries;
				const boundedReport = {
					...completeReport,
					coverage: {
						...completeReport.coverage,
						status: "partial",
						retained_entries: requestedMaxEntries,
						omitted_entries: omitted
					},
					entries: completeReport.entries.slice(0, requestedMaxEntries),
					limitations: [...completeReport.limitations, retainedParentId === undefined ? `Omitted ${String(omitted)} decoded NVS entries past inline max_entries (${String(requestedMaxEntries)}).` : `Omitted ${String(omitted)} decoded NVS entries past inline max_entries (${String(requestedMaxEntries)}); complete decoded entries remain retained in Evidence ${retainedParentId} (query inspect_analysis_view with kind esp-nvs or evidence-json).`]
				};
				return finish(boundedReport, retainedParentId);
			}
		};
	})))();
}

// dist/firmware/espNvs/EspNvsProvider.js
var OPERATION, invalidRange, EspNvsProvider, espNvsFailure;
function init_EspNvsProvider() {
	return (init_EspNvsProvider = __esmMin((() => {
		init_inspectBufferedArtifact();
		init_analysisErrorCore();
		init_parseFailureAnalysisError();
		init_resources();
		init_espNvs$1();
		init_espNvsParser();
		init_investigationProviders();
		init_classifyProviderFailure();
		init_offlineArtifactFailure();
		OPERATION = "inspect_esp_nvs";
		invalidRange = (field, message) => new AnalysisInputError(OPERATION, undefined, [{
			path: [field],
			reason: "invalid_value",
			message
		}]);
		EspNvsProvider = class {
			identity = ESP_NVS_PROVIDER;
			#resources = new ArtifactResourceScope();
			close() {
				return closeArtifactScope(this.#resources, ESP_NVS_PROVIDER, OPERATION);
			}
			inspect(input, options) {
				return inspectScopedBufferedArtifact(this.#resources, input, options, async (bytes, artifact) => {
					assertArtifactReadActive(options?.signal);
					const fileBytes = artifact.bytes;
					if (input.partition_offset > fileBytes) {
						throw invalidRange("partition_offset", `Selected partition_offset (${String(input.partition_offset)}) starts beyond the end of the ${String(fileBytes)}-byte file.`);
					}
					if (input.partition_offset > 0 && fileBytes - input.partition_offset < 4096) {
						throw invalidRange("partition_offset", `Selected partition_offset (${String(input.partition_offset)}) leaves fewer than ${String(ESP_NVS_PAGE_BYTES)} bytes (one NVS page) in the ${String(fileBytes)}-byte file.`);
					}
					if (input.partition_bytes !== undefined && input.partition_offset + input.partition_bytes > fileBytes) {
						const availableBytes = fileBytes - input.partition_offset;
						throw invalidRange("partition_bytes", `Requested NVS slice [${String(input.partition_offset)}, ${String(input.partition_offset + input.partition_bytes)}) (${String(input.partition_bytes)} bytes) extends beyond the ${String(fileBytes)}-byte file (${String(availableBytes)} byte(s) available from partition_offset); omit partition_bytes to decode complete pages through EOF or reduce partition_bytes.`);
					}
					const sliceEnd = input.partition_bytes === undefined ? fileBytes : input.partition_offset + input.partition_bytes;
					const slice = bytes.subarray(input.partition_offset, sliceEnd);
					const parsed = await parseEspNvsPartition({
						artifact,
						partitionOffset: input.partition_offset,
						partitionBytes: input.partition_bytes,
						sliceBytes: slice,
						maxDecodedBytes: input.max_decoded_bytes,
						onCheckpoint: () => assertArtifactReadActive(options?.signal)
					});
					if (!parsed.ok) throw parsed.error;
					assertArtifactReadActive(options?.signal);
					return parsed.value;
				}, espNvsFailure);
			}
		};
		espNvsFailure = (cause, input, snapshot) => {
			return projectOfflineArtifactFailure(cause, {
				providerId: ESP_NVS_PROVIDER.id,
				operation: OPERATION,
				path: input.path,
				description: "ESP-IDF NVS partition",
				fallbackMessage: "ESP-IDF NVS partition inspection failed.",
				recognise: (failure) => isParseLimit(failure, "esp-nvs") && failure.failure.limit.name === "max_decoded_bytes" ? parseLimitConstraint(OPERATION, "memory", failure, {
					retryable: false,
					limit: espNvsBudgetLimit("max_decoded_bytes", failure.failure.limit.maximum),
					related: { parameters: ["partition_offset", "partition_bytes"] }
				}) : undefined,
				fileSize: artifactFileSizeConstraintFor(OPERATION, "esp-nvs", () => espNvsBudgetLimit("max_file_bytes", input.max_file_bytes))
			}, snapshot);
		};
	})))();
}

// dist/composition/binaryDiagnostics/espNvs.js
var createEspNvsService;
function init_espNvs() {
	return (init_espNvs = __esmMin((() => {
		init_EspNvsService();
		init_EspNvsProvider();
		createEspNvsService = () => new EspNvsService(new EspNvsProvider());
	})))();
}

init_espNvs();
export { createEspNvsService };