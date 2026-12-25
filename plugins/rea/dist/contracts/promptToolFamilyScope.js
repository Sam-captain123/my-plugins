import { PROMPT_CONTRACTS } from "./promptContracts.js";
import { toolFamilyId } from "./toolFamilies.js";
import { isToolFamilyAdvertised } from "./toolFamilyIds.js";
export const requiredPromptTools = (contract) => contract.steps
    .filter((step) => step.availability !== "optional")
    .flatMap((step) => step.tools);
export const promptsForToolFamilies = (selection, contracts = PROMPT_CONTRACTS) => {
    if (selection === undefined)
        return contracts;
    const advertises = (tool) => isToolFamilyAdvertised(selection, toolFamilyId(tool));
    return contracts.flatMap((contract) => {
        if (!requiredPromptTools(contract).every(advertises))
            return [];
        const steps = contract.steps.filter((step) => step.availability !== "optional" || step.tools.every(advertises));
        return [{ ...contract, steps }];
    });
};
