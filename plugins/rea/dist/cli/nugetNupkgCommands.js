import { createNugetNupkgService } from "../composition/nugetNupkg.js";
import { NUGET_NUPKG_TOOL_CONTRACTS } from "../contracts/nuget/nupkgToolContracts.js";
import { contractNamed, evidencePath } from "./contractCliDescription.js";
import { registerContractCommand } from "./contractCommand.js";
import { deliverWithService } from "./contractCommandRunners.js";
export const registerNugetNupkgCommands = (cli, logger) => {
    registerContractCommand(cli, logger, contractNamed(NUGET_NUPKG_TOOL_CONTRACTS, "inspect_nuget_nupkg"), evidencePath("Inspect NuGet .nupkg identity, dependency groups and ZIP contents without restore or network", "Local NuGet .nupkg package"), deliverWithService(createNugetNupkgService, "rea-nuget-nupkg"));
};
