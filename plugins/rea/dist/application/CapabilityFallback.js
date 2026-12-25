import { AnalysisCapabilityUnavailableError } from "../domain/analysisErrorCore.js";
export const permitsCapabilityFallback = (error) => error instanceof AnalysisCapabilityUnavailableError &&
    !error.cleanupIncomplete;
