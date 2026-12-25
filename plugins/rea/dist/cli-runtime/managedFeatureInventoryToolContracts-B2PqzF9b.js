import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { evidenceEffects, init_toolEffects, toolContractMetadata } from "./toolEffects-DgJN0Jho.js";
import { analysisDetailOutputSchemaOf, analysisDetailSchema, init_analysisDetail } from "./analysisDetail-BSHvU2Jw.js";
import { init_managedFeatureInventory, init_managedFeatureInventorySummarySchema, inventoryManagedFeaturesInputSchema, managedFeatureInventorySchema, managedFeatureInventorySummaryViewResultSchema } from "./managedFeatureInventorySummarySchema-NY8mKZfX.js";

// dist/contracts/managed/managedFeatureInventoryToolContracts.js
var MANAGED_FEATURE_INVENTORY_TOOL_CONTRACTS;
function init_managedFeatureInventoryToolContracts() {
	return (init_managedFeatureInventoryToolContracts = __esmMin((() => {
		init_managedFeatureInventory();
		init_managedFeatureInventorySummarySchema();
		init_analysisDetail();
		init_toolEffects();
		MANAGED_FEATURE_INVENTORY_TOOL_CONTRACTS = [{
			name: "inventory_managed_features",
			availability: "standalone",
			cli: true,
			...toolContractMetadata("inventory_managed_features", evidenceEffects),
			kind: "artifact-provider",
			description: "List a managed assembly's feature surface from its metadata and CIL, without loading or running it: the enums it defines with their member values, marking names that end in Type, Kind, Mode or Category (enums of kinds often name every feature of a subsystem); each constant passed directly to an enum-typed parameter, such as a localization key or command kind, with its callee, the member it names when the enum is defined in the same assembly, and its method token and IL offset; and string literals in GUID form, such as default-item or COM identifiers, with their sites. This is an inventory for orientation; it identifies and lists, and offers no way to modify, patch or enable anything. Values computed at run time, merged across branches or loaded from fields are not attributed. Exhausted budgets fail without partial success. Omitted detail returns complete Evidence within the agent result budget and otherwise the retained summary; inspect_analysis_view kind evidence-json pages the complete record.",
			inputSchema: inventoryManagedFeaturesInputSchema.extend({ detail: analysisDetailSchema }),
			outputSchema: analysisDetailOutputSchemaOf(managedFeatureInventorySchema, managedFeatureInventorySummaryViewResultSchema),
			examples: [{
				title: "Inventory an application assembly's enums and feature keys",
				input: { path: "/artifacts/App.exe" }
			}]
		}];
	})))();
}

export { MANAGED_FEATURE_INVENTORY_TOOL_CONTRACTS, init_managedFeatureInventoryToolContracts };