import { ArtifactProviderService } from "../ArtifactProviderService.js";
import { inventoryManagedFeaturesInputSchema, managedFeatureInventorySchema, } from "../../domain/managed/managedFeatureInventory.js";
import { observedFileEvidenceFor } from "../observedFileEvidence.js";
import { executeArtifactInspection } from "../ArtifactInspectionExecution.js";
const OPERATION = "inventory_managed_features";
export class ManagedFeatureInventoryService extends ArtifactProviderService {
    inspect(rawInput, options) {
        return executeArtifactInspection({
            operation: OPERATION,
            inputSchema: inventoryManagedFeaturesInputSchema,
            outputSchema: managedFeatureInventorySchema,
            provider: this.provider,
            invalidOutputMessage: "Managed feature inventory provider returned malformed output or changed artifact identity.",
            validateReport: (report, parameters) => report.artifact.path === parameters.path &&
                report.enums.reduce((total, { members }) => total + members.length, 0) +
                    report.enum_arguments.length +
                    report.guid_literals.length <=
                    parameters.max_entries,
            buildEvidence: observedFileEvidenceFor(OPERATION),
        }, rawInput, options);
    }
}
