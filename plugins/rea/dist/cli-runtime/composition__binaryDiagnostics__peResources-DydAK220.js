import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { AnalysisResourceConstraintError, init_analysisErrorCore } from "./cliOutput-BEhRRYpR.js";
import { err, init_result, ok } from "./cliBuiltinArguments-0yBMiUKC.js";
import { init_parseFailureAnalysisError, isParseLimit, parseLimitConstraint } from "./zstandardFrameAllowance-mH_4UiF7.js";
import { ArtifactReaderFailure, ArtifactResourceScope, artifactFileCeilingConstraint, artifactParseFailure, artifactReadBudgetConstraint, closeArtifactScope, init_ArtifactFileOperation, init_ArtifactReader, init_ArtifactResourceScope, init_StableArtifactFailure, init_artifactReadBudget, init_readStableArtifact, init_resources, withStableArtifactHandle } from "./resources-CK9M-Lve.js";
import { init_classifyProviderFailure, projectOfflineArtifactFailure } from "./classifyProviderFailure-NQTOGf6q.js";
import { PE_RESOURCES_PROVIDER, init_investigationProviders } from "./investigationProviders-DAFzRdfl.js";
import { MAX_INSPECT_PE_FILE_BYTES, init_peResources as init_peResources$1, inspectPeResourcesInputSchema, peResourceEntryLimit, peResourceMetadataLimit, peResourcesSchema } from "./peResources-uBUMet7x.js";
import { executeArtifactInspection, init_ArtifactInspectionExecution, reportAtPath } from "./ArtifactInspectionExecution-vF9jiE7r.js";
import { init_peResourceInventory, parsePeResourcesFromSource, peResourceLimitBoundary } from "./peResourceInventory-DdGVIeVD.js";
import { init_artifactRange, insideArtifact } from "./artifactRange-Ro2Btpjf.js";
import { BinaryDiagnosticService, init_BinaryDiagnosticService } from "./BinaryDiagnosticService-BQoIWkFC.js";
import { PE_FILE_CEILING_BYTES, init_artifactReadBudget as init_artifactReadBudget$1, maxFileBytesReadBudget } from "./artifactReadBudget-DrfbPg7E.js";
import { init_observedPeEvidence, observedPeEvidence } from "./observedPeEvidence-RDKyw8hO.js";

// dist/application/binaryDiagnostics/PeResourcesService.js
var OPERATION, PeResourcesService, validReport, sameIdentity;
function init_PeResourcesService() {
	return (init_PeResourcesService = __esmMin((() => {
		init_BinaryDiagnosticService();
		init_artifactRange();
		init_peResources$1();
		init_observedPeEvidence();
		init_ArtifactInspectionExecution();
		OPERATION = "inspect_pe_resources";
		PeResourcesService = class extends BinaryDiagnosticService {
			inspect(rawInput, options) {
				return executeArtifactInspection({
					operation: OPERATION,
					inputSchema: inspectPeResourcesInputSchema,
					outputSchema: peResourcesSchema,
					provider: this.provider,
					invalidOutputMessage: "PE resource provider returned malformed output or changed artifact identity.",
					validateReport: reportAtPath(validReport),
					buildEvidence: (value, identity, parameters) => observedPeEvidence(value, identity, OPERATION, parameters)
				}, rawInput, options);
			}
		};
		validReport = (report, { max_entries }) => {
			const inside = insideArtifact(report.artifact.bytes);
			const identityInside = (identity) => identity.kind === "id" || inside(identity.location);
			if (report.coverage.resources !== report.resources.length || report.coverage.examined_entries > max_entries || report.coverage.examined_entries !== report.directories.reduce((sum, item) => sum + item.named_entries + item.id_entries, 0)) return false;
			if (report.directory === null && (report.directories.length > 0 || report.resources.length > 0)) return false;
			if (report.directory !== null && (!inside(report.directory.location) || !inside(report.directory.data_directory_location))) return false;
			if (!report.directories.every((item) => inside(item.location) && item.path.length === item.entry_locations.length && item.entry_locations.every(inside) && item.path.every(identityInside))) return false;
			if (!report.resources.every((item, index) => item.index === index && inside(item.data_entry_location) && inside(item.payload.location) && item.entry_locations.every(inside) && [
				item.type,
				item.name,
				item.language
			].every(identityInside))) return false;
			return report.icon_groups.every((group) => {
				const resource = report.resources[group.resource_index];
				if (resource === undefined || resource.type.kind !== "id" || resource.type.id !== 14) return false;
				return group.images.every((image) => inside(image.location) && image.location.offset >= resource.payload.location.offset && image.location.offset + image.location.bytes <= resource.payload.location.offset + resource.payload.location.bytes && image.candidate_resource_indices.every((index) => {
					const icon = report.resources[index];
					return icon !== undefined && icon.type.kind === "id" && icon.type.id === 3 && icon.name.kind === "id" && icon.name.id === image.resource_id;
				}) && (image.same_language_resource_index === null ? image.size_matches === null : image.candidate_resource_indices.includes(image.same_language_resource_index) && sameIdentity(report.resources[image.same_language_resource_index]?.language, resource.language) && image.size_matches === (report.resources[image.same_language_resource_index]?.payload.location.bytes === image.declared_bytes)));
			});
		};
		sameIdentity = (left, right) => left?.kind === "id" && right.kind === "id" ? left.id === right.id : left?.kind === "name" && right.kind === "name" && left.utf16le_hex === right.utf16le_hex;
	})))();
}

// dist/native/pe/PeResourcesProvider.js
var PE_HEADER_PREFIX_BYTES, PeResourcesProvider, peResourcesFailure;
function init_PeResourcesProvider() {
	return (init_PeResourcesProvider = __esmMin((() => {
		init_artifactReadBudget$1();
		init_resources();
		init_analysisErrorCore();
		init_classifyProviderFailure();
		init_peResources$1();
		init_result();
		init_investigationProviders();
		init_parseFailureAnalysisError();
		init_peResourceInventory();
		PE_HEADER_PREFIX_BYTES = 4096;
		PeResourcesProvider = class {
			identity = PE_RESOURCES_PROVIDER;
			#resources = new ArtifactResourceScope();
			close() {
				return closeArtifactScope(this.#resources, PE_RESOURCES_PROVIDER, "inspect_pe_resources");
			}
			async inspect(input, options) {
				let observed;
				try {
					return await this.#resources.run(async () => withStableArtifactHandle(input.path, PE_FILE_CEILING_BYTES, {
						readBudget: maxFileBytesReadBudget(input.max_file_bytes, MAX_INSPECT_PE_FILE_BYTES),
						retainBytes: (size) => Math.min(size, PE_HEADER_PREFIX_BYTES),
						signal: options?.signal,
						resourceScope: this.#resources,
						onIdentity: (identity) => {
							observed = identity;
						}
					}, async (handle) => {
						try {
							return ok(await parsePeResourcesFromSource(handle, {
								path: input.path,
								sha256: handle.sha256,
								bytes: handle.size
							}, input, options?.signal));
						} catch (cause) {
							if (isParseLimit(cause, "pe") && !Object.is(cause, options?.signal?.reason)) throw cause;
							throw artifactParseFailure(cause, options?.signal);
						}
					}));
				} catch (cause) {
					return err(peResourcesFailure(cause, input, observed));
				}
			}
		};
		peResourcesFailure = (cause, input, observed) => {
			const operation = "inspect_pe_resources";
			const reportedLimitContext = {
				max_file_bytes: input.max_file_bytes,
				max_entries: input.max_entries
			};
			return projectOfflineArtifactFailure(cause, {
				providerId: PE_RESOURCES_PROVIDER.id,
				operation,
				path: input.path,
				description: "PE image",
				fallbackMessage: "PE artifact inspection failed.",
				recognise: (failure, origin) => {
					const readBudget = artifactReadBudgetConstraint(operation, failure, reportedLimitContext);
					if (readBudget !== undefined) return readBudget;
					if (origin === "owned-or-classified" && failure instanceof ArtifactReaderFailure && failure.reason === "limit" && failure.boundary === "file-size") return artifactFileCeilingConstraint(operation, failure, {
						name: "The PE whole-file ceiling (32-bit file offsets)",
						bytes: PE_FILE_CEILING_BYTES
					}, reportedLimitContext);
					if (origin === "owned-or-classified" && isParseLimit(failure, "pe")) {
						const { limit } = failure.failure;
						const boundary = peResourceLimitBoundary(limit);
						if (boundary === "memory") return parseLimitConstraint(operation, boundary, failure, {
							reportedLimitContext: {
								...reportedLimitContext,
								maximum_metadata_bytes: limit.maximum
							},
							retryable: false,
							limit: peResourceMetadataLimit(limit.maximum)
						});
						if (boundary === "capacity") return parseLimitConstraint(operation, boundary, failure, {
							reportedLimitContext: {
								...reportedLimitContext,
								max_entries: limit.maximum
							},
							retryable: false,
							limit: peResourceEntryLimit(limit.maximum)
						});
					}
					if (origin === "owned-or-classified" && failure instanceof ArtifactReaderFailure && failure.reason === "limit") return new AnalysisResourceConstraintError(operation, failure.boundary ?? "memory", failure.message, reportedLimitContext, {
						cause: failure,
						measuredExhaustion: true
					});
					return undefined;
				}
			}, observed);
		};
	})))();
}

// dist/composition/binaryDiagnostics/peResources.js
var createPeResourcesService;
function init_peResources() {
	return (init_peResources = __esmMin((() => {
		init_PeResourcesService();
		init_PeResourcesProvider();
		createPeResourcesService = () => new PeResourcesService(new PeResourcesProvider());
	})))();
}

init_peResources();
export { createPeResourcesService };