import { ManagedFeatureInventoryService } from "../application/managed/ManagedFeatureInventoryService.js";
import { ManagedFeatureInventoryProvider } from "../dotnet/features/ManagedFeatureInventoryProvider.js";
export const createManagedFeatureInventoryService = () => new ManagedFeatureInventoryService(new ManagedFeatureInventoryProvider());
