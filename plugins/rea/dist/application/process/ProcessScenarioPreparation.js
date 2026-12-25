import { AnalysisError } from "../../domain/analysisErrorBase.js";
import { AnalysisInputError, cancelledBy, isAborted, } from "../../domain/analysisErrorCore.js";
import { admitFilesystemObservationRoots } from "../../process/capture/FilesystemSnapshot.js";
import { processCaptureHostRefusal } from "../../process/capture/ProcessCaptureCapability.js";
import { createProcessSensitiveOutput } from "../../process/capture/ProcessSensitiveOutput.js";
import { resolveProcessScenarioRuntimePaths } from "../../process/capture/ProcessScenarioRuntimeValidation.js";
import { err, ok } from "../../domain/result.js";
export const prepareProcessScenarioPlan = async (scenario, environment, platform, signal) => {
    if (signal?.aborted === true)
        return err(cancelledBy("capture_process_scenario", signal));
    const unsupported = processCaptureHostRefusal(platform);
    if (unsupported !== undefined)
        return err(unsupported);
    try {
        const { dry_run: _dryRun, ...resolved } = await resolveProcessScenarioRuntimePaths(scenario, environment, platform);
        if (isAborted(signal))
            return err(cancelledBy("capture_process_scenario", signal));
        const privacy = createProcessSensitiveOutput(scenario);
        if (!privacy.ok)
            return privacy;
        const admitted = await admitFilesystemObservationRoots(resolved, signal);
        if (!admitted.ok)
            return isAborted(signal)
                ? err(cancelledBy("capture_process_scenario", signal))
                : admitted;
        if (isAborted(signal))
            return err(cancelledBy("capture_process_scenario", signal));
        return ok(resolved);
    }
    catch (cause) {
        if (isAborted(signal))
            return err(cancelledBy("capture_process_scenario", signal));
        return err(cause instanceof AnalysisError
            ? cause
            : new AnalysisInputError("capture_process_scenario", { cause }, []));
    }
};
