import { inspectBufferedArtifact } from "../../providers/inspectBufferedArtifact.js";
import { MANAGED_FEATURE_INVENTORY_PROVIDER_IDENTITY } from "./ManagedFeatureInventoryProviderIdentity.js";
import { closeArtifactScope, ArtifactResourceScope, } from "../../resources/index.js";
import { DEFAULT_MANAGED_REPRESENTATION_BYTES, DEFAULT_MANAGED_SNAPSHOT_BYTES, managedRepresentationLimit, managedSnapshotLimit, } from "../../domain/managed/managedInspectionLimits.js";
import { MANAGED_FEATURE_INVENTORY_FORMAT, managedFeatureInventoryBudgetLimit, } from "../../domain/managed/managedFeatureInventory.js";
import { isParseLimit, parseLimitConstraint, } from "../../domain/parseFailureAnalysisError.js";
import { projectOfflineArtifactFailure } from "../../providers/classifyProviderFailure.js";
import { artifactFileSizeConstraintFor } from "../../providers/offlineArtifactFailure.js";
import { inventoryManagedFeatures } from "./ManagedFeatureInventory.js";
const OPERATION = "inventory_managed_features";
const failureFor = (cause, input, snapshot) => {
    const snapshotBytes = input.max_snapshot_bytes ?? DEFAULT_MANAGED_SNAPSHOT_BYTES;
    return projectOfflineArtifactFailure(cause, {
        operation: OPERATION,
        providerId: MANAGED_FEATURE_INVENTORY_PROVIDER_IDENTITY.id,
        path: input.path,
        description: "managed assembly",
        recognise: (failure) => {
            if (!isParseLimit(failure, MANAGED_FEATURE_INVENTORY_FORMAT))
                return undefined;
            const { name } = failure.failure.limit;
            const limit = name === "max_entries" || name === "max_text_bytes"
                ? managedFeatureInventoryBudgetLimit(name, input[name])
                : name === "max_metadata_representation_bytes"
                    ? managedRepresentationLimit(input.max_metadata_representation_bytes ??
                        DEFAULT_MANAGED_REPRESENTATION_BYTES)
                    : undefined;
            if (limit === undefined)
                return undefined;
            return parseLimitConstraint(OPERATION, "memory", failure, {
                retryable: false,
                limit,
            });
        },
        fileSize: artifactFileSizeConstraintFor(OPERATION, MANAGED_FEATURE_INVENTORY_FORMAT, () => managedSnapshotLimit(snapshotBytes)),
    }, snapshot);
};
/** Feature inventory over one bounded, identity-checked managed assembly. */
export class ManagedFeatureInventoryProvider {
    identity = MANAGED_FEATURE_INVENTORY_PROVIDER_IDENTITY;
    #resources = new ArtifactResourceScope();
    close() {
        return closeArtifactScope(this.#resources, MANAGED_FEATURE_INVENTORY_PROVIDER_IDENTITY, OPERATION);
    }
    inspect(input, options) {
        return inspectBufferedArtifact(this.#resources, input, options, (selected) => selected.max_snapshot_bytes ?? DEFAULT_MANAGED_SNAPSHOT_BYTES, inventoryManagedFeatures, failureFor);
    }
}
