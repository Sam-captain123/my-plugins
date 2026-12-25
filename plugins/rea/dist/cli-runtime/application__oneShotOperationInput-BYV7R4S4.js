import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { enhancedInputSchemas, init_enhancedInputs } from "./toolOutputSchemaGroups-CgsVBB8R.js";
import { OFFICIAL_TOOL_CONTRACTS, init_officialToolContracts } from "./officialToolContracts-CejBwlws.js";
import { admitSelectedAnalysisInput, init_AnalysisInput } from "./AnalysisInput-BxKJ972F.js";
import { NATIVE_TOOL_CONTRACTS, init_nativeToolContracts } from "./nativeToolContracts-cLSgHt1y.js";
import { ARTIFACT_TOOL_CONTRACTS, artifactInventoryInputSchema, init_artifactToolContracts } from "./artifactToolContracts-D3TGenDQ.js";
import { MANAGED_TOOL_CONTRACTS, init_managedToolContracts, managedArtifactInputSchema, managedMembersInputSchema } from "./managedToolContracts-P4fm27gp.js";
import { init_toolContracts, toolContract } from "./toolContracts-YDzjvZ31.js";

// dist/application/oneShotOperationInput.js
var schemasByName, schemas, admitOneShotOperation;
function init_oneShotOperationInput() {
	return (init_oneShotOperationInput = __esmMin((() => {
		init_toolContracts();
		init_officialToolContracts();
		init_nativeToolContracts();
		init_artifactToolContracts();
		init_managedToolContracts();
		init_enhancedInputs();
		init_AnalysisInput();
		schemasByName = (contracts) => Object.fromEntries(contracts.map(({ name, inputSchema }) => [name, inputSchema]));
		schemas = {
			...schemasByName(OFFICIAL_TOOL_CONTRACTS),
			...schemasByName(NATIVE_TOOL_CONTRACTS),
			...schemasByName(ARTIFACT_TOOL_CONTRACTS),
			...schemasByName(MANAGED_TOOL_CONTRACTS),
			...enhancedInputSchemas,
			inspect_native_load_image: toolContract("inspect_native_load_image").inputSchema.omit({ detail: true }),
			inspect_managed_artifact: managedArtifactInputSchema.omit({ detail: true }),
			inspect_managed_members: managedMembersInputSchema.omit({ detail: true }),
			inventory_artifact: artifactInventoryInputSchema
		};
		admitOneShotOperation = (name, input, signal) => {
			return admitSelectedAnalysisInput(name, input, schemas[name], signal);
		};
	})))();
}

init_oneShotOperationInput();
export { admitOneShotOperation };