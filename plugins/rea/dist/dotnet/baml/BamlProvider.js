import { inspectBufferedArtifact } from "../../providers/inspectBufferedArtifact.js";
import { BAML_PROVIDER_IDENTITY } from "./BamlProviderIdentity.js";
import { closeArtifactScope, ArtifactResourceScope, } from "../../resources/index.js";
import { BAML_FORMAT, bamlBudgetLimit, } from "../../domain/managed/baml.js";
import { decodeBaml } from "../../domain/managed/bamlDecoder.js";
import { isParseLimit, parseLimitConstraint, } from "../../domain/parseFailureAnalysisError.js";
import { projectOfflineArtifactFailure } from "../../providers/classifyProviderFailure.js";
import { artifactFileSizeConstraintFor } from "../../providers/offlineArtifactFailure.js";
const OPERATION = "inspect_baml";
/** The decoder's limits are named after the caller's budgets. */
const isBudget = (name) => name === "max_records" ||
    name === "max_elements" ||
    name === "max_text_bytes";
const recovery = (input, parameter, required) => ({
    retryable: false,
    limit: {
        ...bamlBudgetLimit(parameter, input[parameter]),
        ...(typeof required === "number" ? { required_value: required } : {}),
    },
});
const failureFor = (cause, input, snapshot) => {
    return projectOfflineArtifactFailure(cause, {
        operation: OPERATION,
        providerId: BAML_PROVIDER_IDENTITY.id,
        path: input.path,
        description: "BAML",
        recognise: (failure) => {
            if (!isParseLimit(failure, BAML_FORMAT))
                return undefined;
            const { name, required } = failure.failure.limit;
            if (!isBudget(name))
                return undefined;
            return parseLimitConstraint(OPERATION, "capacity", failure, recovery(input, name, required));
        },
        fileSize: artifactFileSizeConstraintFor(OPERATION, BAML_FORMAT, () => bamlBudgetLimit("max_file_bytes", input.max_file_bytes)),
    }, snapshot);
};
/** Portable BAML reader over one bounded, identity-checked regular file. */
export class BamlProvider {
    identity = BAML_PROVIDER_IDENTITY;
    #resources = new ArtifactResourceScope();
    close() {
        return closeArtifactScope(this.#resources, BAML_PROVIDER_IDENTITY, OPERATION);
    }
    inspect(input, options) {
        return inspectBufferedArtifact(this.#resources, input, options, (selected) => selected.max_file_bytes, decodeBaml, failureFor);
    }
}
