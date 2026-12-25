import { t as __esmMin } from "./rolldown-runtime-2uK-DVrA.js";
import { r as init_AnalysisInput, t as admitSelectedAnalysisInput } from "./AnalysisInput-CPa-MXNG.js";
import { au as init_managedToolContracts, cl as init_toolContracts, dl as OFFICIAL_TOOL_CONTRACTS, fl as init_officialToolContracts, fu as artifactInventoryInputSchema, gp as init_enhancedInputs, hp as enhancedInputSchemas, hu as NATIVE_TOOL_CONTRACTS, iu as MANAGED_TOOL_CONTRACTS, ll as toolContract, ou as managedArtifactInputSchema, pu as init_artifactToolContracts, su as managedMembersInputSchema, uu as ARTIFACT_TOOL_CONTRACTS, vu as init_nativeToolContracts } from "./createServer-CEVdzjRf.js";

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