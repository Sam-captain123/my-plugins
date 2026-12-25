import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import "zod";
import { AnalysisOutputError, analysisOperationInputErrorFromIssues, cancelledBy, freezeJsonSnapshot, init_analysisErrorBase, init_analysisErrorCore, init_immutableJson, init_inputIssueProjection, init_jsonValue, isImmutableJsonSnapshot, jsonValueSchema, primaryAnalysisError, serializedJsonValueSchema } from "./cliOutput-BEhRRYpR.js";
import { err, init_result, ok } from "./cliBuiltinArguments-0yBMiUKC.js";
import { createAnalysisExecutionEvidence, init_analysisObservation } from "./analysisObservation-DGV0Blji.js";

// dist/application/ProviderOperationExecution.js
var executeProviderOperation, ProviderOperationService, parseProviderJsonReport, completeProviderEvidence, artifactFailureObservation, retainProjectedArtifactObservation, retainCompletedArtifactEvidence, keepIncompleteObservation;
function init_ProviderOperationExecution() {
	return (init_ProviderOperationExecution = __esmMin((() => {
		init_analysisErrorBase();
		init_analysisErrorCore();
		init_immutableJson();
		init_jsonValue();
		init_inputIssueProjection();
		init_result();
		init_analysisObservation();
		executeProviderOperation = async (operation, input, options, schema, provider, confidence, buildEvidence) => {
			if (options?.signal?.aborted) return err(cancelledBy(operation, options.signal));
			const request = schema.safeParse({
				operation,
				input
			});
			if (!request.success) return err(analysisOperationInputErrorFromIssues(operation, request.error.issues, input, request.error));
			const executed = await provider.execute(request.data, options);
			if (!executed.ok) return executed;
			const evidence = buildEvidence !== undefined ? buildEvidence(request.data, executed.value) : createAnalysisExecutionEvidence(operation, request.data.input, executed.value, confidence);
			return completeProviderEvidence(evidence, options?.signal);
		};
		ProviderOperationService = class {
			provider;
			schema;
			confidence;
			buildEvidence;
			constructor(provider, schema, confidence = "observed", buildEvidence) {
				this.provider = provider;
				this.schema = schema;
				this.confidence = confidence;
				this.buildEvidence = buildEvidence;
			}
			close() {
				return this.provider.close?.() ?? Promise.resolve();
			}
			execute(operation, input, options) {
				const resolvedConfidence = typeof this.confidence === "function" ? this.confidence(operation) : this.confidence;
				return executeProviderOperation(operation, input, options, this.schema, this.provider, resolvedConfidence, this.buildEvidence);
			}
		};
		parseProviderJsonReport = (operation, result, schema, nonJsonMessage, malformedMessage) => {
			const json = jsonValueSchema.safeParse(result);
			if (!json.success) return err(new AnalysisOutputError(operation, nonJsonMessage, { cause: json.error }));
			const report = schema.safeParse(json.data);
			if (!report.success) return err(new AnalysisOutputError(operation, malformedMessage, { cause: report.error }));
			return ok({
				source: json.data,
				facts: report.data
			});
		};
		completeProviderEvidence = (evidence, signal, capturedOutput) => {
			if (signal?.aborted) return err(cancelledBy(evidence.operation, signal, {
				partialObservation: evidence,
				...capturedOutput === undefined ? {} : { capturedOutput }
			}));
			return ok(evidence);
		};
		artifactFailureObservation = (failure) => failure.partialObservation ?? primaryAnalysisError(failure).partialObservation;
		retainProjectedArtifactObservation = (failure, source, evidence, includeEmptyOwners = true) => {
			for (let owner = failure; owner !== undefined; owner = owner.cleanupPrimary) if (owner.partialObservation === source || includeEmptyOwners && owner.partialObservation === undefined) owner.partialObservation = evidence;
		};
		retainCompletedArtifactEvidence = (error, evidence) => {
			const source = error.partialObservation;
			if (source !== undefined) retainProjectedArtifactObservation(error, source, evidence, false);
		};
		keepIncompleteObservation = (error, operation, reason) => {
			const seen = new Set();
			const judged = new Map();
			let current = error;
			while (current !== undefined && !seen.has(current)) {
				seen.add(current);
				const partial = current.partialObservation;
				if (partial !== undefined && !isImmutableJsonSnapshot(partial) && typeof partial === "object") {
					let snapshot = judged.get(partial);
					if (!judged.has(partial)) {
						const parsed = serializedJsonValueSchema.safeParse(partial);
						snapshot = parsed.success ? freezeJsonSnapshot(parsed.data) : undefined;
						judged.set(partial, snapshot);
					}
					if (snapshot === undefined) {
						current.partialObservation = undefined;
						current.retainSecondaryFailure(new AnalysisOutputError(operation, reason));
					} else current.partialObservation = snapshot;
				}
				current = current.cleanupPrimary;
			}
			return error;
		};
	})))();
}

export { ProviderOperationService, artifactFailureObservation, completeProviderEvidence, executeProviderOperation, init_ProviderOperationExecution, keepIncompleteObservation, parseProviderJsonReport, retainCompletedArtifactEvidence, retainProjectedArtifactObservation };