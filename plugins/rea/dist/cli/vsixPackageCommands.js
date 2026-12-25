import { createVsixPackageService } from "../composition/vsixPackage.js";
import { VSIX_PACKAGE_TOOL_CONTRACTS } from "../contracts/vsix/vsixPackageToolContracts.js";
import { contractNamed, evidencePath } from "./contractCliDescription.js";
import { registerContractCommand } from "./contractCommand.js";
import { deliverWithService } from "./contractCommandRunners.js";
export const registerVsixPackageCommands = (cli, logger) => {
    registerContractCommand(cli, logger, contractNamed(VSIX_PACKAGE_TOOL_CONTRACTS, "inspect_vsix_package"), evidencePath("Inspect VS Code .vsix identity, activation, contributes and ZIP contents without install or network", "Local VS Code .vsix package"), deliverWithService(createVsixPackageService, "rea-vsix-package"));
};
