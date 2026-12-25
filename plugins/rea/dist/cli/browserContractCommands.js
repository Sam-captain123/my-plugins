import { browserCliError } from "./browserCliError.js";
import { admittedContractInput, } from "./contractCommand.js";
import { finishAnalysisCommand } from "./finishAnalysisCommand.js";
import { projectCliAnalysisResult } from "./projectCliAnalysisResult.js";
export const browserTargetProjection = {
    positionals: ["cdp_endpoint", "target_id"],
    fields: {
        cdp_endpoint: { name: "endpoint" },
        target_id: { description: "Target ID from list-browser-targets" },
        allowed_origins: { description: "Optional exact-origin filter" },
    },
};
export const createCliBrowserProvider = async (environment) => {
    const { createBrowserObservationProvider } = await import("../composition/browserObservation.js");
    return createBrowserObservationProvider(undefined, environment);
};
export const observeThroughBrowser = (contract, run) => async (_input, context) => {
    const admitted = admittedContractInput(context);
    if (!admitted.ok)
        return browserCliError(admitted.error);
    const input = admitted.value;
    const { signal } = context;
    const provider = await createCliBrowserProvider();
    return finishAnalysisCommand(() => run(provider, input, { signal }), {
        close: async () => {
            await provider.close?.();
        },
    }, provider.identity().id, contract.name, signal).then(projectCliAnalysisResult);
};
