import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { decodeLimit, init_parseFailure } from "./cliOutput-BEhRRYpR.js";
import { BinaryResourceFailure, binaryResourceAllowance, init_binaryContainer } from "./peSectionHeader-DEa34S86.js";
import { init_parseFailureAnalysisError, parseLimitConstraint } from "./zstandardFrameAllowance-mH_4UiF7.js";
import { artifactFileCeilingConstraint, artifactReadBudgetConstraint, init_artifactReadBudget, init_resources } from "./resources-CK9M-Lve.js";
import { init_classifyProviderFailure, projectOfflineArtifactFailure } from "./classifyProviderFailure-NQTOGf6q.js";

// dist/native/pe/PeBinaryFailure.js
var projectPeBinaryFailure;
function init_PeBinaryFailure() {
	return (init_PeBinaryFailure = __esmMin((() => {
		init_parseFailure();
		init_parseFailureAnalysisError();
		init_resources();
		init_binaryContainer();
		init_classifyProviderFailure();
		projectPeBinaryFailure = (cause, input, options, snapshot) => {
			const { operation, providerId } = options;
			return projectOfflineArtifactFailure(cause, {
				providerId,
				operation,
				path: input.path,
				description: "image",
				recognise: (failure) => {
					const readBudget = artifactReadBudgetConstraint(operation, failure, { max_file_bytes: input.max_file_bytes });
					if (readBudget !== undefined) return readBudget;
					if (failure instanceof BinaryResourceFailure && options.limits !== undefined && options.limitRecovery !== undefined) {
						const limit = binaryResourceAllowance(failure, options.limits);
						if (limit === null) return undefined;
						return parseLimitConstraint(operation, "capacity", failure, {
							path: input.path,
							...options.limitRecovery(limit, failure)
						});
					}
					return undefined;
				},
				fileSize: (failure) => {
					if (!("parameterLimit" in options.fileCeiling)) return artifactFileCeilingConstraint(operation, failure, options.fileCeiling, { max_file_bytes: input.max_file_bytes });
					const { parameterLimit } = options.fileCeiling;
					const requiredBytes = failure.observedBytes;
					const limit = requiredBytes === undefined || requiredBytes > BigInt(Number.MAX_SAFE_INTEGER) ? parameterLimit : {
						...parameterLimit,
						required_value: Number(requiredBytes)
					};
					return parseLimitConstraint(operation, "file-size", decodeLimit("pe", failure.message, {
						name: parameterLimit.parameter,
						maximum: parameterLimit.effective_value,
						...requiredBytes === undefined ? {} : { required: requiredBytes }
					}, { cause: failure }), {
						retryable: false,
						limit
					});
				}
			}, snapshot, options.completed);
		};
	})))();
}

export { init_PeBinaryFailure, projectPeBinaryFailure };