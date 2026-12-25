import { capturedProviderOutput } from "../process/capturedProviderOutput.js";
import { OwnedCommandFailure } from "../process/OwnedCommand.js";
import { DarwinProcessOwnershipInspectionError } from "../process/DarwinProcessRunTokenReader.js";
export const capturedApktoolFailureOutput = (cause) => {
    if (cause instanceof OwnedCommandFailure)
        return cause.snapshot === null
            ? cause.preparationFailure instanceof
                DarwinProcessOwnershipInspectionError
                ? cause.preparationFailure.capturedOutput
                : undefined
            : capturedProviderOutput(cause.snapshot);
    return cause instanceof DarwinProcessOwnershipInspectionError
        ? cause.capturedOutput
        : undefined;
};
