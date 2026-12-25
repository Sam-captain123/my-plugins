import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { err, init_result, ok } from "./cliBuiltinArguments-0yBMiUKC.js";
import { ArtifactResourceScope, assertArtifactReadActive, closeArtifactScope, init_ArtifactFileOperation, init_ArtifactResourceScope, init_StableArtifactFailure, init_readStableArtifact, init_resources, withStableArtifactHandle } from "./resources-CK9M-Lve.js";
import { PE_LOAD_CONFIG_PROVIDER, init_investigationProviders } from "./investigationProviders-DAFzRdfl.js";
import { MAX_INSPECT_PE_LOAD_CONFIG_FILE_BYTES, init_peLoadConfig as init_peLoadConfig$1, inspectPeLoadConfigInputSchema, peLoadConfigCallbackLimit, peLoadConfigSchema } from "./binaryDiagnosticsToolContracts-DHY5exyd.js";
import { executeArtifactInspection, init_ArtifactInspectionExecution, reportAtPath } from "./ArtifactInspectionExecution-vF9jiE7r.js";
import { artifactRangeLocation, init_artifactRange, insideArtifact } from "./artifactRange-Ro2Btpjf.js";
import { BinaryDiagnosticService, init_BinaryDiagnosticService } from "./BinaryDiagnosticService-BQoIWkFC.js";
import { PE_FILE_CEILING_BYTES, init_artifactReadBudget, maxFileBytesReadBudget } from "./artifactReadBudget-DrfbPg7E.js";
import { PE_LOAD_CONFIG_LIMITS, init_PeLoadConfigParser, parsePeLoadConfigFromHandle } from "./PeLoadConfigParser-Cgko490O.js";
import { init_observedPeEvidence, observedPeEvidence } from "./observedPeEvidence-RDKyw8hO.js";
import { init_PeBinaryFailure, projectPeBinaryFailure } from "./PeBinaryFailure-C4N8jfaE.js";

// dist/application/binaryDiagnostics/PeLoadConfigService.js
var OPERATION$1, PeLoadConfigService, fileRange, structureRange, validReport;
function init_PeLoadConfigService() {
	return (init_PeLoadConfigService = __esmMin((() => {
		init_BinaryDiagnosticService();
		init_artifactRange();
		init_peLoadConfig$1();
		init_observedPeEvidence();
		init_ArtifactInspectionExecution();
		OPERATION$1 = "inspect_pe_load_config";
		PeLoadConfigService = class extends BinaryDiagnosticService {
			inspect(rawInput, options) {
				return executeArtifactInspection({
					operation: OPERATION$1,
					inputSchema: inspectPeLoadConfigInputSchema,
					outputSchema: peLoadConfigSchema,
					provider: this.provider,
					invalidOutputMessage: "PE TLS/load-config provider returned malformed output or changed artifact identity.",
					validateReport: reportAtPath(validReport),
					buildEvidence: (value, identity, parameters) => observedPeEvidence(value, identity, OPERATION$1, parameters, [
						...fileRange(value.tls?.directory ?? null),
						...fileRange(value.load_config?.directory ?? null),
						...structureRange(value.load_config),
						...structureRange(value.tls),
						...(value.tls?.callback_array_locations ?? []).map(artifactRangeLocation)
					])
				}, rawInput, options);
			}
		};
		fileRange = (directory) => directory === null ? [] : [artifactRangeLocation({
			offset: directory.file_offset,
			bytes: directory.size
		})];
		structureRange = (table) => table?.structure_location === undefined || table.structure_location.bytes === table.directory.size ? [] : [artifactRangeLocation(table.structure_location)];
		validReport = (report, input) => {
			if (report.examined_callbacks !== (report.tls?.callbacks.length ?? 0) || report.examined_callbacks > input.max_callbacks || report.bits !== (report.format === "pe32" ? 32 : 64)) return false;
			const ranges = [
				...fileRange(report.tls?.directory ?? null),
				...fileRange(report.load_config?.directory ?? null),
				...structureRange(report.tls)
			];
			const structure = report.load_config?.structure_location;
			const inside = insideArtifact(report.artifact.bytes);
			return (structure === undefined || structure.offset === report.load_config?.directory.file_offset && structure.bytes === report.load_config.size && inside(structure)) && ranges.every(({ start, end }) => start <= end && end <= report.artifact.bytes) && (report.tls?.callback_array_locations ?? []).every(inside) && (report.tls?.callbacks ?? []).every(({ file_offset }) => file_offset === null || file_offset < report.artifact.bytes);
		};
	})))();
}

// dist/native/pe/PeLoadConfigProvider.js
var OPERATION, PE_HEADER_PREFIX_BYTES, PeLoadConfigProvider, peLoadConfigFailure;
function init_PeLoadConfigProvider() {
	return (init_PeLoadConfigProvider = __esmMin((() => {
		init_artifactReadBudget();
		init_PeBinaryFailure();
		init_resources();
		init_peLoadConfig$1();
		init_result();
		init_investigationProviders();
		init_PeLoadConfigParser();
		OPERATION = "inspect_pe_load_config";
		PE_HEADER_PREFIX_BYTES = 4096;
		PeLoadConfigProvider = class {
			identity = PE_LOAD_CONFIG_PROVIDER;
			#resources = new ArtifactResourceScope();
			close() {
				return closeArtifactScope(this.#resources, PE_LOAD_CONFIG_PROVIDER, OPERATION);
			}
			async inspect(input, options) {
				let observed;
				try {
					return await this.#resources.run(async () => withStableArtifactHandle(input.path, PE_FILE_CEILING_BYTES, {
						readBudget: maxFileBytesReadBudget(input.max_file_bytes, MAX_INSPECT_PE_LOAD_CONFIG_FILE_BYTES),
						retainBytes: (size) => Math.min(size, PE_HEADER_PREFIX_BYTES),
						signal: options?.signal,
						resourceScope: this.#resources,
						onIdentity: (identity) => {
							observed = identity;
						}
					}, async (handle) => {
						assertArtifactReadActive(options?.signal);
						const report = await parsePeLoadConfigFromHandle(handle, {
							path: input.path,
							sha256: handle.sha256,
							bytes: handle.size
						}, input, options?.signal);
						assertArtifactReadActive(options?.signal);
						return ok(report);
					}));
				} catch (cause) {
					return err(peLoadConfigFailure(cause, input, observed));
				}
			}
		};
		peLoadConfigFailure = (cause, input, observed) => projectPeBinaryFailure(cause, input, {
			operation: OPERATION,
			providerId: PE_LOAD_CONFIG_PROVIDER.id,
			fileCeiling: {
				name: "The PE whole-file ceiling (32-bit file offsets)",
				bytes: PE_FILE_CEILING_BYTES
			},
			limits: PE_LOAD_CONFIG_LIMITS,
			limitRecovery: (_limit, failure) => ({
				retryable: false,
				limit: peLoadConfigCallbackLimit(failure.maximum_bytes)
			})
		}, observed);
	})))();
}

// dist/composition/binaryDiagnostics/peLoadConfig.js
var createPeLoadConfigService;
function init_peLoadConfig() {
	return (init_peLoadConfig = __esmMin((() => {
		init_PeLoadConfigService();
		init_PeLoadConfigProvider();
		createPeLoadConfigService = () => new PeLoadConfigService(new PeLoadConfigProvider());
	})))();
}

init_peLoadConfig();
export { createPeLoadConfigService };