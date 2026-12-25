import { AnalysisInputError } from "../domain/analysisErrorCore.js";
export const firmwareSvdXmlInputError = (operation, cause, analysisWithoutProfile) => new AnalysisInputError(operation, {
    cause,
    conformsToInputContract: true,
    userMessage: `Invalid svd_xml for ${operation}: ${cause.failure.detail}`,
    remediationAction: `Pass well-formed CMSIS-SVD XML whose root element is <device> without DOCTYPE declarations in svd_xml, or omit svd_xml to ${analysisWithoutProfile} without profile names, then retry.`,
    related: { parameters: ["svd_xml"] },
}, [
    {
        path: ["svd_xml"],
        reason: "invalid_format",
        message: cause.failure.detail,
    },
]);
