import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { init_analysisErrorProjection, projectAnalysisError } from "./cliOutput-BEhRRYpR.js";
import { init_projectCliAnalysisResult, projectCliAnalysisResult } from "./projectCliAnalysisResult-CMABL5MO.js";
import { admittedContractInput, init_contractCommand } from "./contractCommand-C1qUVBgI.js";
import { finishAnalysisCommand, init_finishAnalysisCommand } from "./finishAnalysisCommand-BHYrUJ3h.js";

// dist/cli/browserCliError.js
var browserCliError;
function init_browserCliError() {
	return (init_browserCliError = __esmMin((() => {
		init_analysisErrorProjection();
		browserCliError = (error) => ({
			error: "Browser observation failed",
			...projectAnalysisError(error)
		});
	})))();
}

// dist/cli/browserContractCommands.js
var browserTargetProjection, createCliBrowserProvider, observeThroughBrowser;
function init_browserContractCommands() {
	return (init_browserContractCommands = __esmMin((() => {
		init_browserCliError();
		init_contractCommand();
		init_finishAnalysisCommand();
		init_projectCliAnalysisResult();
		browserTargetProjection = {
			positionals: ["cdp_endpoint", "target_id"],
			fields: {
				cdp_endpoint: { name: "endpoint" },
				target_id: { description: "Target ID from list-browser-targets" },
				allowed_origins: { description: "Optional exact-origin filter" }
			}
		};
		createCliBrowserProvider = async (environment) => {
			const { createBrowserObservationProvider } = await import("./composition__browserObservation-W5OB9G50.js");
			return createBrowserObservationProvider(undefined, environment);
		};
		observeThroughBrowser = (contract, run) => async (_input, context) => {
			const admitted = admittedContractInput(context);
			if (!admitted.ok) return browserCliError(admitted.error);
			const input = admitted.value;
			const { signal } = context;
			const provider = await createCliBrowserProvider();
			return finishAnalysisCommand(() => run(provider, input, { signal }), { close: async () => {
				await provider.close?.();
			} }, provider.identity().id, contract.name, signal).then(projectCliAnalysisResult);
		};
	})))();
}

export { browserCliError, browserTargetProjection, createCliBrowserProvider, init_browserCliError, init_browserContractCommands, observeThroughBrowser };