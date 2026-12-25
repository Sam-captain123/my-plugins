import { createEvidence } from "../../domain/evidence.js";
import { API_CONTRACT_OPERATION as operation, API_CONTRACT_PROVIDER, } from "../../domain/apiContract/apiContract.js";
export const apiContractEvidence = (input, report) => {
    const operationsPath = input.format === "graphql-sdl" ? input.operations_path : undefined;
    return createEvidence({ path: input.path, format: "file", sha256: report.artifact.sha256 }, API_CONTRACT_PROVIDER, {
        operation,
        predicateType: "rea.api-contract-inventory",
        parameters: {
            path: input.path,
            format: input.format,
            max_file_bytes: input.max_file_bytes,
            ...(operationsPath === undefined
                ? {}
                : { operations_path: operationsPath }),
        },
        result: report,
        confidence: "observed",
        limitations: report.limitations,
        locations: [
            { kind: "artifact-path", path: input.path },
            ...(operationsPath === undefined
                ? []
                : [{ kind: "artifact-path", path: operationsPath }]),
        ],
    });
};
