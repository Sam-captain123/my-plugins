import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { AnalysisResourceConstraintError, init_analysisErrorCore } from "./cliOutput-BEhRRYpR.js";
import { init_parseFailureAnalysisError, isParseLimit, parseLimitConstraint } from "./zstandardFrameAllowance-mH_4UiF7.js";
import { ArtifactReaderFailure, ArtifactResourceScope, closeArtifactScope, init_ArtifactReader, init_ArtifactResourceScope, init_StableArtifactFailure, init_resources } from "./resources-CK9M-Lve.js";
import { init_classifyProviderFailure, projectOfflineArtifactFailure } from "./classifyProviderFailure-NQTOGf6q.js";
import { DEVICETREE_PROVIDER, init_investigationProviders } from "./investigationProviders-DAFzRdfl.js";
import { DEVICETREE_READ_BUDGETS, devicetreeReadBudgetLimit, devicetreeSchema, init_devicetree as init_devicetree$1, inspectDevicetreeInputSchema } from "./peResources-uBUMet7x.js";
import { executeArtifactInspection, init_ArtifactInspectionExecution, reportAtPath } from "./ArtifactInspectionExecution-vF9jiE7r.js";
import { DEVICETREE_FORMAT, init_devicetreeParser, parseDevicetree } from "./devicetreeParser-BMPVdb5e.js";
import { init_observedFileEvidence, observedFileEvidenceFor } from "./observedFileEvidence-BEFRzJs_.js";
import { init_inspectBufferedArtifact, inspectScopedBufferedArtifact } from "./inspectBufferedArtifact-D7FYung_.js";
import { BinaryDiagnosticService, init_BinaryDiagnosticService } from "./BinaryDiagnosticService-BQoIWkFC.js";

// dist/application/binaryDiagnostics/DevicetreeService.js
var OPERATION$1, DevicetreeService;
function init_DevicetreeService() {
	return (init_DevicetreeService = __esmMin((() => {
		init_BinaryDiagnosticService();
		init_devicetree$1();
		init_observedFileEvidence();
		init_ArtifactInspectionExecution();
		OPERATION$1 = "inspect_devicetree";
		DevicetreeService = class extends BinaryDiagnosticService {
			inspect(rawInput, options) {
				return executeArtifactInspection({
					operation: OPERATION$1,
					inputSchema: inspectDevicetreeInputSchema,
					outputSchema: devicetreeSchema,
					provider: this.provider,
					invalidOutputMessage: "devicetree provider returned malformed output or changed artifact identity.",
					validateReport: reportAtPath((report, input) => report.artifact.bytes <= input.max_file_bytes && report.nodes.length <= input.max_nodes && report.coverage.examined_properties <= input.max_properties),
					buildEvidence: observedFileEvidenceFor(OPERATION$1)
				}, rawInput, options);
			}
		};
	})))();
}

// dist/firmware/devicetree/DevicetreeProvider.js
var OPERATION, devicetreeReadBudget, DevicetreeProvider, devicetreeFailure;
function init_DevicetreeProvider() {
	return (init_DevicetreeProvider = __esmMin((() => {
		init_inspectBufferedArtifact();
		init_parseFailureAnalysisError();
		init_resources();
		init_analysisErrorCore();
		init_devicetree$1();
		init_investigationProviders();
		init_devicetreeParser();
		init_classifyProviderFailure();
		OPERATION = "inspect_devicetree";
		devicetreeReadBudget = (name) => Object.keys(DEVICETREE_READ_BUDGETS).find((budget) => budget === name);
		DevicetreeProvider = class {
			identity = DEVICETREE_PROVIDER;
			#resources = new ArtifactResourceScope();
			close() {
				return closeArtifactScope(this.#resources, DEVICETREE_PROVIDER, OPERATION);
			}
			inspect(input, options) {
				return inspectScopedBufferedArtifact(this.#resources, input, options, (bytes, artifact) => parseDevicetree(bytes, artifact, input).report, devicetreeFailure);
			}
		};
		devicetreeFailure = (cause, input, snapshot) => {
			return projectOfflineArtifactFailure(cause, {
				operation: OPERATION,
				providerId: DEVICETREE_PROVIDER.id,
				path: input.path,
				description: "devicetree blob",
				fallbackMessage: "devicetree inspection failed.",
				recognise: (failure, origin) => {
					if (isParseLimit(failure, "devicetree")) {
						const { name, maximum } = failure.failure.limit;
						const parameter = devicetreeReadBudget(name);
						if (parameter !== undefined) return parseLimitConstraint(OPERATION, parameter === "max_decoded_bytes" ? "memory" : "capacity", failure, {
							retryable: false,
							limit: devicetreeReadBudgetLimit(parameter, maximum)
						});
					}
					if (origin === "owned-or-classified" && failure instanceof ArtifactReaderFailure && failure.reason === "limit") return new AnalysisResourceConstraintError(OPERATION, failure.boundary ?? "memory", failure.message, { max_file_bytes: input.max_file_bytes }, {
						cause: failure,
						retryable: false,
						limit: devicetreeReadBudgetLimit("max_file_bytes", input.max_file_bytes)
					});
					return undefined;
				}
			}, snapshot);
		};
	})))();
}

// dist/composition/binaryDiagnostics/devicetree.js
var createDevicetreeService;
function init_devicetree() {
	return (init_devicetree = __esmMin((() => {
		init_DevicetreeService();
		init_DevicetreeProvider();
		createDevicetreeService = () => new DevicetreeService(new DevicetreeProvider());
	})))();
}

init_devicetree();
export { createDevicetreeService };