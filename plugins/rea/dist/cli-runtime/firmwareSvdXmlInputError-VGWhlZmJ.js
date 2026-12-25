import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { AnalysisInputError, init_analysisErrorCore, init_sha256Hex, sha256Hex } from "./cliOutput-BEhRRYpR.js";

// dist/application/binaryDiagnostics/firmwareSvdEvidence.js
var SVD_TEXT_LIMITATION, firmwareSvdEvidenceFields;
function init_firmwareSvdEvidence() {
	return (init_firmwareSvdEvidence = __esmMin((() => {
		init_sha256Hex();
		SVD_TEXT_LIMITATION = "Inline svd_xml UTF-8 text is not retained in Evidence and is unavailable from this record; parameters.svd_xml_sha256 records the SHA-256 digest of the caller-supplied svd_xml.";
		firmwareSvdEvidenceFields = ({ svd_xml, ...parameters }, limitations) => {
			if (svd_xml === undefined) return {
				parameters,
				limitations
			};
			return {
				parameters: {
					...parameters,
					svd_xml_sha256: sha256Hex(svd_xml)
				},
				limitations: [...limitations, SVD_TEXT_LIMITATION]
			};
		};
	})))();
}

// dist/firmware/firmwareSvdXmlInputError.js
var firmwareSvdXmlInputError;
function init_firmwareSvdXmlInputError() {
	return (init_firmwareSvdXmlInputError = __esmMin((() => {
		init_analysisErrorCore();
		firmwareSvdXmlInputError = (operation, cause, analysisWithoutProfile) => new AnalysisInputError(operation, {
			cause,
			conformsToInputContract: true,
			userMessage: `Invalid svd_xml for ${operation}: ${cause.failure.detail}`,
			remediationAction: `Pass well-formed CMSIS-SVD XML whose root element is <device> without DOCTYPE declarations in svd_xml, or omit svd_xml to ${analysisWithoutProfile} without profile names, then retry.`,
			related: { parameters: ["svd_xml"] }
		}, [{
			path: ["svd_xml"],
			reason: "invalid_format",
			message: cause.failure.detail
		}]);
	})))();
}

export { firmwareSvdEvidenceFields, firmwareSvdXmlInputError, init_firmwareSvdEvidence, init_firmwareSvdXmlInputError };