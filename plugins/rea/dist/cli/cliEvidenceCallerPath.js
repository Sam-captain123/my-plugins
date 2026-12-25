import { parseEvidence, withEvidenceCallerInputPath, } from "../domain/evidence.js";
import { ZodError } from "zod";
import { finishAnalysisCommand } from "./finishAnalysisCommand.js";
export const bindCliEvidenceCallerPath = (callerPath, run, additionalPaths) => async () => {
    const result = await run();
    if (result.ok)
        return {
            ok: true,
            value: withEvidenceCallerInputPath(result.value, callerPath, additionalPaths),
        };
    if (result.error.partialObservation !== undefined) {
        try {
            result.error.partialObservation = withEvidenceCallerInputPath(parseEvidence(result.error.partialObservation), callerPath, additionalPaths);
        }
        catch (cause) {
            if (!(cause instanceof ZodError))
                throw cause;
        }
    }
    return result;
};
export const finishCliEvidenceCommand = (callerPath, run, service, providerId, operation, signal, additionalPaths) => finishAnalysisCommand(bindCliEvidenceCallerPath(callerPath, run, additionalPaths), service, providerId, operation, signal);
