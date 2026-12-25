import { createEvidence, } from "./evidence.js";
import { unknownTarget } from "./targetIdentity.js";
/** One Evidence interpretation for complete and interrupted directory observations. */
export const createDesktopApplicationEvidence = (input, report, provider) => createEvidence(unknownTarget("not-observed"), provider, {
    operation: "inspect_desktop_application",
    parameters: input,
    result: report,
    rawResult: null,
    confidence: "observed",
    limitations: report.limitations,
    locations: [{ kind: "artifact-path", path: input.path }],
});
