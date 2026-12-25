import { unknownTarget } from "../targetIdentity.js";
import { createEvidence, } from "../evidence.js";
import { gpuCodeObjectsBudgetFields } from "./gpuCodeObjectsBudgets.js";
const budgetKeys = Object.keys(gpuCodeObjectsBudgetFields);
const gpuParameters = (parameters) => {
    const selected = {
        path: parameters.path,
        analysis: parameters.analysis,
        ...(parameters.object_ids === undefined
            ? {}
            : { object_ids: parameters.object_ids }),
        ...(parameters.targets === undefined
            ? {}
            : { targets: parameters.targets }),
        ...(parameters.expected_sha256 === undefined
            ? {}
            : { expected_sha256: parameters.expected_sha256 }),
    };
    for (const key of budgetKeys) {
        const value = parameters[key];
        if (value !== undefined)
            selected[key] = value;
    }
    return selected;
};
/** Commit an artifact identity only when inspection verified the digest. */
export const createGpuCodeObjectsEvidence = (report, provider, parameters) => {
    const { path, sha256 } = report.artifact;
    return createEvidence(sha256 === null
        ? unknownTarget("not-observed")
        : { path, sha256, format: "file" }, provider, {
        operation: "inspect_gpu_code_objects",
        parameters: gpuParameters(parameters),
        result: report,
        confidence: "observed",
        locations: [{ kind: "artifact-path", path }],
        limitations: sha256 === null
            ? [
                "The interrupted inspection did not complete final file identity verification; root digest and completeness are unknown.",
                ...report.limitations,
            ]
            : report.limitations,
    });
};
