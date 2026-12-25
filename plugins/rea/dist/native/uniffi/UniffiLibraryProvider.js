import { inspectBufferedArtifact } from "../../providers/inspectBufferedArtifact.js";
import { closeArtifactScope, ArtifactResourceScope, } from "../../resources/index.js";
import { UNIFFI_LIBRARY_PROVIDER } from "../../domain/investigationProviders.js";
import { nativeStructureConstraint } from "../../domain/native/nativeStructureBudget.js";
import { UNIFFI_LIBRARY_FORMAT, uniffiLibraryBudgetLimit, } from "../../domain/native/uniffiLibrary.js";
import { readUniffiLibrary } from "../../domain/native/uniffiLibraryDecoder.js";
import { parseLimitConstraint } from "../../domain/parseFailureAnalysisError.js";
import { ParseFailureError } from "../../domain/parseFailure.js";
import { projectOfflineArtifactFailure } from "../../providers/classifyProviderFailure.js";
import { artifactFileSizeConstraintFor } from "../../providers/offlineArtifactFailure.js";
const OPERATION = "inspect_uniffi_library";
/** The export reader's and decoder's limit names, by the budget that sets each. */
const BUDGET_OF_LIMIT = {
    rows: "max_entries",
    retained_text: "max_text_bytes",
    max_text_bytes: "max_text_bytes",
};
const recovery = (input, parameter, required) => ({
    retryable: false,
    limit: {
        ...uniffiLibraryBudgetLimit(parameter, input[parameter]),
        ...(typeof required === "number" ? { required_value: required } : {}),
    },
});
const failureFor = (cause, input, snapshot) => {
    return projectOfflineArtifactFailure(cause, {
        operation: OPERATION,
        providerId: UNIFFI_LIBRARY_PROVIDER.id,
        path: input.path,
        description: "UniFFI library",
        recognise: (failure) => {
            const structure = nativeStructureConstraint(OPERATION, failure, input.path);
            if (structure !== undefined)
                return structure;
            // The export reader and the decoder both name limits this call sets.
            if (!(failure instanceof ParseFailureError) ||
                failure.failure.kind !== "limit")
                return undefined;
            const { name, required } = failure.failure.limit;
            const parameter = BUDGET_OF_LIMIT[name];
            if (parameter === undefined)
                return undefined;
            return parseLimitConstraint(OPERATION, "capacity", failure, recovery(input, parameter, required));
        },
        fileSize: artifactFileSizeConstraintFor(OPERATION, UNIFFI_LIBRARY_FORMAT, () => uniffiLibraryBudgetLimit("max_file_bytes", input.max_file_bytes)),
    }, snapshot);
};
/** Portable UniFFI reader over one bounded, identity-checked regular file. */
export class UniffiLibraryProvider {
    identity = UNIFFI_LIBRARY_PROVIDER;
    #resources = new ArtifactResourceScope();
    close() {
        return closeArtifactScope(this.#resources, UNIFFI_LIBRARY_PROVIDER, OPERATION);
    }
    inspect(input, options) {
        return inspectBufferedArtifact(this.#resources, input, options, (selected) => selected.max_file_bytes, readUniffiLibrary, failureFor);
    }
}
