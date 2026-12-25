import { createManagedFeatureInventoryService } from "../composition/managedFeatureInventory.js";
import { MANAGED_FEATURE_INVENTORY_TOOL_CONTRACTS } from "../contracts/managed/managedFeatureInventoryToolContracts.js";
import { contractNamed, evidencePath } from "./contractCliDescription.js";
import { registerContractCommand } from "./contractCommand.js";
import { deliverWithService } from "./contractCommandRunners.js";
export const registerManagedFeatureInventoryCommands = (cli, logger) => {
    registerContractCommand(cli, logger, contractNamed(MANAGED_FEATURE_INVENTORY_TOOL_CONTRACTS, "inventory_managed_features"), evidencePath("List a managed assembly's enums, enum arguments and GUID literals without loading it", "Local managed PE assembly"), deliverWithService(createManagedFeatureInventoryService, "rea-managed-feature-inventory"));
};
