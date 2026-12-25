import { inspectScopedBufferedArtifact } from "../../providers/inspectBufferedArtifact.js";
import { isParseLimit, parseLimitConstraint, } from "../../domain/parseFailureAnalysisError.js";
import { closeArtifactScope, ArtifactReaderFailure, ArtifactResourceScope, } from "../../resources/index.js";
import { AnalysisResourceConstraintError } from "../../domain/analysisErrorCore.js";
import { DEVICETREE_READ_BUDGETS, devicetreeReadBudgetLimit, } from "../../domain/firmware/devicetree.js";
import { DEVICETREE_PROVIDER } from "../../domain/investigationProviders.js";
import { DEVICETREE_FORMAT, parseDevicetree, } from "../../domain/firmware/devicetreeParser.js";
import { projectOfflineArtifactFailure } from "../../providers/classifyProviderFailure.js";
const OPERATION = "inspect_devicetree";
/** The per-call budget a parser limit names, or undefined for a fixed allowance. */
const devicetreeReadBudget = (name) => Object.keys(DEVICETREE_READ_BUDGETS).find((budget) => budget === name);
/** Portable parser over one bounded, identity-checked regular file. */
export class DevicetreeProvider {
    identity = DEVICETREE_PROVIDER;
    #resources = new ArtifactResourceScope();
    close() {
        return closeArtifactScope(this.#resources, DEVICETREE_PROVIDER, OPERATION);
    }
    inspect(input, options) {
        return inspectScopedBufferedArtifact(this.#resources, input, options, (bytes, artifact) => parseDevicetree(bytes, artifact, input).report, devicetreeFailure);
    }
}
const devicetreeFailure = (cause, input, snapshot) => {
    return projectOfflineArtifactFailure(cause, {
        operation: OPERATION,
        providerId: DEVICETREE_PROVIDER.id,
        path: input.path,
        description: "devicetree blob",
        fallbackMessage: "devicetree inspection failed.",
        recognise: (failure, origin) => {
            if (isParseLimit(failure, DEVICETREE_FORMAT)) {
                const { name, maximum } = failure.failure.limit;
                const parameter = devicetreeReadBudget(name);
                if (parameter !== undefined)
                    return parseLimitConstraint(OPERATION, parameter === "max_decoded_bytes" ? "memory" : "capacity", failure, {
                        retryable: false,
                        limit: devicetreeReadBudgetLimit(parameter, maximum),
                    });
            }
            if (origin === "owned-or-classified" &&
                failure instanceof ArtifactReaderFailure &&
                failure.reason === "limit")
                return new AnalysisResourceConstraintError(OPERATION, failure.boundary ?? "memory", failure.message, { max_file_bytes: input.max_file_bytes }, {
                    cause: failure,
                    retryable: false,
                    limit: devicetreeReadBudgetLimit("max_file_bytes", input.max_file_bytes),
                });
            return undefined;
        },
    }, snapshot);
};
