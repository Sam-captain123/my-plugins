import { projectAnalysisError } from "../domain/analysisErrorProjection.js";
export const browserCliError = (error) => ({
    error: "Browser observation failed",
    ...projectAnalysisError(error),
});
