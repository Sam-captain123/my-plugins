import { AnalysisError } from "../../domain/analysisErrorBase.js";
import { jsonValueValidationSteps } from "../../domain/jsonValue.js";
import { err, ok } from "../../domain/result.js";
import { API_CONTRACT_OPERATION as operation, apiContractSchema, } from "../../domain/apiContract/apiContract.js";
import { inspectApiContractInputSchema, } from "../../domain/apiContract/apiContractQuery.js";
import { parseApiContractSteps } from "../../domain/apiContract/parseApiContract.js";
import { parseAnalysisInput } from "../AnalysisInput.js";
import { parseUtf8Json } from "../Utf8JsonInput.js";
import { apiContractEvidence } from "./ApiContractEvidence.js";
import { apiContractFormatFailure, apiContractParseMemoryFailure, readApiContract, } from "./ApiContractRead.js";
import { completeApiContractSteps } from "./ApiContractTraversal.js";
import { completeProviderEvidence } from "../ProviderOperationExecution.js";
const decodeDocument = (bytes, path) => {
    const memoryFailure = apiContractParseMemoryFailure(bytes.length, "Insufficient parser headroom for the admitted JSON representation expansion.", "Select a smaller complete document or free parser memory; paging a reply does not reduce JSON parsing work.");
    if (memoryFailure !== undefined)
        return err(memoryFailure);
    try {
        const parsed = parseUtf8Json(bytes, operation, path);
        return parsed.ok
            ? ok(parsed.value)
            : err(apiContractFormatFailure(parsed.error, { cause: parsed.cause }));
    }
    catch (cause) {
        if (cause instanceof AnalysisError)
            return err(cause);
        throw cause;
    }
};
function* documentSteps(document, artifact) {
    const issue = yield* jsonValueValidationSteps(document);
    if (issue !== undefined)
        return err(apiContractFormatFailure(issue));
    return yield* parseApiContractSteps(document, artifact);
}
const importDocument = async (input, bytes, artifact, signal) => {
    const document = decodeDocument(bytes, input.path);
    if (!document.ok)
        return document;
    const parsed = await completeApiContractSteps(documentSteps(document.value, artifact), signal);
    if (!parsed.ok) {
        const partial = apiContractSchema.safeParse(parsed.error.partialObservation);
        if (partial.success)
            parsed.error.partialObservation = apiContractEvidence(input, partial.data);
        return parsed;
    }
    return completeProviderEvidence(apiContractEvidence(input, parsed.value), signal);
};
export const inspectApiContractEvidence = async (rawInput, resources, options = {}) => {
    const admitted = parseAnalysisInput(operation, rawInput, inspectApiContractInputSchema, options.signal);
    if (!admitted.ok)
        return admitted;
    const input = admitted.value;
    if (input.format === "graphql-sdl") {
        const { importGraphqlContract } = await import("./GraphqlContractImport.js");
        return importGraphqlContract(input, resources, options.signal);
    }
    const source = await readApiContract(input, resources, options.signal);
    if (!source.ok)
        return source;
    const result = await importDocument(input, source.value.bytes, source.value.artifact, options.signal);
    if (!result.ok)
        result.error.retainPartialObservation({
            kind: "file-snapshot-hash",
            ...source.value.artifact,
        });
    return result;
};
