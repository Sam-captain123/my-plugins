import { toolContract } from "../contracts/toolContracts.js";
import { OFFICIAL_TOOL_CONTRACTS } from "../contracts/officialToolContracts.js";
import { NATIVE_TOOL_CONTRACTS } from "../contracts/native/nativeToolContracts.js";
import { ARTIFACT_TOOL_CONTRACTS, artifactInventoryInputSchema, } from "../contracts/artifactToolContracts.js";
import { MANAGED_TOOL_CONTRACTS, managedArtifactInputSchema, managedMembersInputSchema, } from "../contracts/managed/managedToolContracts.js";
import { enhancedInputSchemas, } from "../contracts/enhancedInputs.js";
import { admitSelectedAnalysisInput } from "./AnalysisInput.js";
const schemasByName = (contracts) => Object.fromEntries(contracts.map(({ name, inputSchema }) => [name, inputSchema]));
const schemas = {
    ...schemasByName(OFFICIAL_TOOL_CONTRACTS),
    ...schemasByName(NATIVE_TOOL_CONTRACTS),
    ...schemasByName(ARTIFACT_TOOL_CONTRACTS),
    ...schemasByName(MANAGED_TOOL_CONTRACTS),
    ...enhancedInputSchemas,
    inspect_native_load_image: toolContract("inspect_native_load_image").inputSchema.omit({ detail: true }),
    inspect_managed_artifact: managedArtifactInputSchema.omit({ detail: true }),
    inspect_managed_members: managedMembersInputSchema.omit({ detail: true }),
    inventory_artifact: artifactInventoryInputSchema,
};
export const admitOneShotOperation = (name, input, signal) => {
    return admitSelectedAnalysisInput(name, input, schemas[name], signal);
};
