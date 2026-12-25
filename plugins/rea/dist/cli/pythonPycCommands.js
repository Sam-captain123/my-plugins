import { createPythonPycService } from "../composition/pythonPyc.js";
import { PYTHON_PYC_TOOL_CONTRACTS } from "../contracts/python/pythonPycToolContracts.js";
import { contractNamed, pathWithEvidence } from "./contractCliDescription.js";
import { registerContractCommand } from "./contractCommand.js";
import { deliverWithService } from "./contractCommandRunners.js";
export const registerPythonPycCommands = (cli, logger) => {
    registerContractCommand(cli, logger, contractNamed(PYTHON_PYC_TOOL_CONTRACTS, "inspect_python_pyc"), {
        description: "Inspect a supported CPython 3.7–3.15 pyc header and marshal code objects without executing bytecode",
        ...pathWithEvidence,
        viewDelivery: { invalidJson: "view must be valid JSON" },
        fields: {
            path: { description: "Local CPython .pyc file" },
            view: {
                description: "JSON python-pyc view; requires --detail summary and --evidence_output",
            },
        },
    }, deliverWithService(createPythonPycService, "rea-python-pyc"));
};
