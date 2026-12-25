import { setImmediate } from "node:timers/promises";
import { ArtifactReaderFailure } from "../../resources/index.js";
export const assertJavaScriptAnalysisActive = (signal) => {
    if (signal?.aborted === true)
        throw new ArtifactReaderFailure("cancelled", "JavaScript application analysis cancelled", { cause: signal.reason });
};
export const checkpointJavaScriptAnalysis = async (signal) => {
    assertJavaScriptAnalysisActive(signal);
    await setImmediate();
    assertJavaScriptAnalysisActive(signal);
};
export const completeJavaScriptAnalysisSteps = async (steps, signal) => {
    let deadline = performance.now() + 8;
    try {
        for (;;) {
            assertJavaScriptAnalysisActive(signal);
            const step = steps.next();
            if (step.done) {
                assertJavaScriptAnalysisActive(signal);
                return step.value;
            }
            if (performance.now() >= deadline) {
                await checkpointJavaScriptAnalysis(signal);
                deadline = performance.now() + 8;
            }
        }
    }
    finally {
        steps.return?.();
    }
};
