import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { init_analysisErrorCore } from "./cliOutput-BEhRRYpR.js";
import { BinaryResourceFailure, DEFAULT_NATIVE_STRUCTURE_BYTES, binaryResourceAllowance, init_binaryContainer } from "./peSectionHeader-DEa34S86.js";
import { err, init_result, ok } from "./cliBuiltinArguments-0yBMiUKC.js";
import { init_parseFailureAnalysisError, parseLimitConstraint } from "./zstandardFrameAllowance-mH_4UiF7.js";
import { ArtifactResourceScope, artifactFileCeilingConstraint, artifactReadBudgetConstraint, assertArtifactReadActive, closeArtifactScope, init_ArtifactFileOperation, init_ArtifactResourceScope, init_StableArtifactFailure, init_artifactReadBudget, init_readStableArtifact, init_resources, withStableArtifactHandle, yieldArtifactRead } from "./resources-CK9M-Lve.js";
import { init_classifyProviderFailure, projectOfflineArtifactFailure } from "./classifyProviderFailure-NQTOGf6q.js";
import { NATIVE_EXPORTS_PROVIDER, init_investigationProviders } from "./investigationProviders-DAFzRdfl.js";
import { init_nativeStructureBudget, nativeStructureConstraint } from "./nativeStructureBudget-KP1zkyME.js";
import { DEFAULT_NATIVE_EXPORTS_READ_BYTES, MAX_INSPECT_NATIVE_EXPORTS_FILE_BYTES, init_nativeExports as init_nativeExports$1, inspectNativeExportsInputSchema, nativeExportBudgetLimit, nativeExportsSchema } from "./nativeExports-DAftdSFX.js";
import { executeArtifactInspection, init_ArtifactInspectionExecution } from "./ArtifactInspectionExecution-vF9jiE7r.js";
import { NATIVE_EXPORT_LIMITS, init_nativeExportParser, parseNativeExportsFromHandle } from "./nativeExportParser-IJZQN43a.js";
import { init_observedFileEvidence, observedFileEvidence } from "./observedFileEvidence-BEFRzJs_.js";
import { BinaryDiagnosticService, init_BinaryDiagnosticService } from "./BinaryDiagnosticService-BQoIWkFC.js";
import { init_artifactReadBudget as init_artifactReadBudget$1, maxFileBytesReadBudget } from "./artifactReadBudget-DrfbPg7E.js";

// dist/application/binaryDiagnostics/NativeExportsService.js
var OPERATION$1, NativeExportsService;
function init_NativeExportsService() {
	return (init_NativeExportsService = __esmMin((() => {
		init_BinaryDiagnosticService();
		init_nativeExports$1();
		init_ArtifactInspectionExecution();
		init_observedFileEvidence();
		OPERATION$1 = "inspect_native_exports";
		NativeExportsService = class extends BinaryDiagnosticService {
			inspect(rawInput, options) {
				return executeArtifactInspection({
					operation: OPERATION$1,
					inputSchema: inspectNativeExportsInputSchema,
					outputSchema: nativeExportsSchema,
					provider: this.provider,
					invalidOutputMessage: "Native export reader returned malformed output or changed artifact identity.",
					validateReport: (report, parameters) => report.artifact.path === parameters.path,
					buildEvidence: (value, identity, parameters) => observedFileEvidence(value, identity, OPERATION$1, parameters, [], { format: value.format })
				}, rawInput, options);
			}
		};
	})))();
}

// dist/native/exports/NativeExportsProvider.js
var OPERATION, HEADER_PREFIX_BYTES, NativeExportsProvider, inventoryLimit, exportInventoryConstraint, nativeExportsFailure;
function init_NativeExportsProvider() {
	return (init_NativeExportsProvider = __esmMin((() => {
		init_artifactReadBudget$1();
		init_parseFailureAnalysisError();
		init_resources();
		init_analysisErrorCore();
		init_classifyProviderFailure();
		init_nativeExports$1();
		init_result();
		init_investigationProviders();
		init_binaryContainer();
		init_nativeStructureBudget();
		init_nativeExportParser();
		OPERATION = "inspect_native_exports";
		HEADER_PREFIX_BYTES = 4096;
		NativeExportsProvider = class {
			identity = NATIVE_EXPORTS_PROVIDER;
			#resources = new ArtifactResourceScope();
			close() {
				return closeArtifactScope(this.#resources, NATIVE_EXPORTS_PROVIDER, OPERATION);
			}
			async inspect(input, options) {
				const signal = options?.signal;
				let snapshot;
				try {
					return await this.#resources.run(async () => {
						const report = await withStableArtifactHandle(input.path, MAX_INSPECT_NATIVE_EXPORTS_FILE_BYTES, {
							readBudget: maxFileBytesReadBudget(input.max_file_bytes, MAX_INSPECT_NATIVE_EXPORTS_FILE_BYTES, DEFAULT_NATIVE_EXPORTS_READ_BYTES),
							signal,
							resourceScope: this.#resources,
							retainBytes: (size) => Math.min(size, HEADER_PREFIX_BYTES),
							onIdentity: (identity) => {
								snapshot = identity;
							}
						}, (handle) => parseNativeExportsFromHandle(handle, {
							path: input.path,
							sha256: handle.sha256,
							bytes: handle.size
						}, () => yieldArtifactRead(signal), {
							rows: input.max_entries,
							textBytes: input.max_text_bytes,
							structureBytes: input.max_structure_bytes ?? 16777216
						}));
						assertArtifactReadActive(signal);
						return ok(report);
					});
				} catch (cause) {
					return err(nativeExportsFailure(cause, input, snapshot));
				}
			}
		};
		inventoryLimit = (limit, cause) => {
			const { required } = cause.failure.limit;
			return {
				...nativeExportBudgetLimit(limit === "rows" ? "max_entries" : "max_text_bytes", cause.maximum_bytes),
				...typeof required === "number" ? { required_value: required } : {}
			};
		};
		exportInventoryConstraint = (failure, path) => {
			const limit = binaryResourceAllowance(failure, NATIVE_EXPORT_LIMITS);
			return limit === null ? undefined : parseLimitConstraint(OPERATION, "capacity", failure, {
				path,
				retryable: false,
				limit: inventoryLimit(limit, failure)
			});
		};
		nativeExportsFailure = (cause, input, snapshot) => {
			return projectOfflineArtifactFailure(cause, {
				providerId: NATIVE_EXPORTS_PROVIDER.id,
				operation: OPERATION,
				path: input.path,
				description: "image",
				recognise: (failure) => artifactReadBudgetConstraint(OPERATION, failure, { max_file_bytes: input.max_file_bytes }) ?? nativeStructureConstraint(OPERATION, failure, input.path) ?? (failure instanceof BinaryResourceFailure ? exportInventoryConstraint(failure, input.path) : undefined),
				fileSize: (failure) => artifactFileCeilingConstraint(OPERATION, failure, {
					name: "The native exports whole-file ceiling",
					bytes: MAX_INSPECT_NATIVE_EXPORTS_FILE_BYTES
				}, { max_file_bytes: input.max_file_bytes })
			}, snapshot);
		};
	})))();
}

// dist/composition/binaryDiagnostics/nativeExports.js
var createNativeExportsService;
function init_nativeExports() {
	return (init_nativeExports = __esmMin((() => {
		init_NativeExportsService();
		init_NativeExportsProvider();
		createNativeExportsService = () => new NativeExportsService(new NativeExportsProvider());
	})))();
}

init_nativeExports();
export { createNativeExportsService };