import { parseLogLevel } from "./config/processStart.js";
import { projectAnalysisError } from "./domain/analysisErrorProjection.js";
export const cliConfigurationError = (selectedEnvironment) => {
    const value = selectedEnvironment.REA_LOG_LEVEL;
    if (value === undefined)
        return undefined;
    const level = parseLogLevel(value);
    return level.ok ? undefined : projectAnalysisError(level.error).message;
};
