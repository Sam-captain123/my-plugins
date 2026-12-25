import { createBamlService } from "../composition/baml.js";
import { BAML_TOOL_CONTRACTS } from "../contracts/managed/bamlToolContracts.js";
import { contractNamed, evidencePath } from "./contractCliDescription.js";
import { registerContractCommand } from "./contractCommand.js";
import { deliverWithService } from "./contractCommandRunners.js";
export const registerBamlCommands = (cli, logger) => {
    registerContractCommand(cli, logger, contractNamed(BAML_TOOL_CONTRACTS, "inspect_baml"), evidencePath("Inspect a WPF BAML document's element tree, bindings and resource references without loading WPF", "Local .baml file"), deliverWithService(createBamlService, "rea-baml"));
};
