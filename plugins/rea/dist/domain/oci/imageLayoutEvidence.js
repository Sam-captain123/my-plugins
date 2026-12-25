import { createEvidence, } from "../evidence.js";
export const INSPECT_OCI_IMAGE_LAYOUT_OPERATION = "inspect_oci_image_layout";
/** One Evidence shape for completed and cleanup-recovered OCI inventories. */
export const createOciImageLayoutEvidence = (provider, parameters, report) => createEvidence(
// The snapshot commits to the two layout documents. This operation
// does not observe a complete content-addressed directory identity.
{ kind: "unknown", reason: "not-observed" }, provider, {
    operation: INSPECT_OCI_IMAGE_LAYOUT_OPERATION,
    parameters,
    result: report,
    confidence: "observed",
    limitations: report.limitations,
    locations: [{ kind: "artifact-path", path: report.artifact.path }],
});
