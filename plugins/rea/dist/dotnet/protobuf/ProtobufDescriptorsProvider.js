import { inspectBufferedArtifact } from "../../providers/inspectBufferedArtifact.js";
import { PROTOBUF_DESCRIPTORS_PROVIDER_IDENTITY } from "./ProtobufDescriptorsProviderIdentity.js";
import { closeArtifactScope, ArtifactResourceScope, } from "../../resources/index.js";
import { DEFAULT_MANAGED_REPRESENTATION_BYTES, DEFAULT_MANAGED_SNAPSHOT_BYTES, managedRepresentationLimit, managedSnapshotLimit, } from "../../domain/managed/managedInspectionLimits.js";
import { PROTOBUF_DESCRIPTORS_FORMAT, protobufDescriptorBudgetLimit, protobufDescriptorDepthLimit, } from "../../domain/managed/protobufDescriptors.js";
import { isParseLimit, parseLimitConstraint, } from "../../domain/parseFailureAnalysisError.js";
import { projectOfflineArtifactFailure } from "../../providers/classifyProviderFailure.js";
import { artifactFileSizeConstraintFor } from "../../providers/offlineArtifactFailure.js";
import { recoverProtobufDescriptors } from "./ManagedProtobufDescriptors.js";
const OPERATION = "recover_protobuf_descriptors";
const failureFor = (cause, input, snapshot) => {
    const snapshotBytes = input.max_snapshot_bytes ?? DEFAULT_MANAGED_SNAPSHOT_BYTES;
    return projectOfflineArtifactFailure(cause, {
        operation: OPERATION,
        providerId: PROTOBUF_DESCRIPTORS_PROVIDER_IDENTITY.id,
        path: input.path,
        description: "managed assembly",
        recognise: (failure) => {
            if (!isParseLimit(failure, PROTOBUF_DESCRIPTORS_FORMAT))
                return undefined;
            const { name } = failure.failure.limit;
            const limit = name === "max_descriptor_bytes"
                ? protobufDescriptorBudgetLimit(input.max_descriptor_bytes)
                : name === "max_descriptor_depth"
                    ? protobufDescriptorDepthLimit(input.max_descriptor_depth)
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
        fileSize: artifactFileSizeConstraintFor(OPERATION, PROTOBUF_DESCRIPTORS_FORMAT, () => managedSnapshotLimit(snapshotBytes)),
    }, snapshot);
};
/** Descriptor recovery over one bounded, identity-checked managed assembly. */
export class ProtobufDescriptorsProvider {
    identity = PROTOBUF_DESCRIPTORS_PROVIDER_IDENTITY;
    #resources = new ArtifactResourceScope();
    close() {
        return closeArtifactScope(this.#resources, PROTOBUF_DESCRIPTORS_PROVIDER_IDENTITY, OPERATION);
    }
    inspect(input, options) {
        return inspectBufferedArtifact(this.#resources, input, options, (selected) => selected.max_snapshot_bytes ?? DEFAULT_MANAGED_SNAPSHOT_BYTES, recoverProtobufDescriptors, failureFor);
    }
}
