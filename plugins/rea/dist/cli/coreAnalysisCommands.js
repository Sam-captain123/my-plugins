import { registerCoreBinaryCommands } from "./coreBinaryCommands.js";
import { registerCoreNativeCommands } from "./coreNativeCommands.js";
export const registerCoreAnalysisCommands = (cli, logger, runDirectAnalysis, environment, javascriptAnalysis) => {
    registerCoreBinaryCommands(cli, logger, runDirectAnalysis, environment, javascriptAnalysis);
    registerCoreNativeCommands(cli, logger, runDirectAnalysis);
};
