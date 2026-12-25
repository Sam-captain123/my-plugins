import { z } from "zod";
import { primaryAnalysisError, } from "../domain/analysisErrorBase.js";
import { AnalysisCancelledError, AnalysisOutputError, cancelledBy, } from "../domain/analysisErrorCore.js";
import { freezeJsonSnapshot, isImmutableJsonSnapshot, } from "../domain/immutableJson.js";
import { jsonValueSchema, serializedJsonValueSchema, } from "../domain/jsonValue.js";
import { analysisOperationInputErrorFromIssues } from "../domain/inputIssueProjection.js";
import { err, ok } from "../domain/result.js";
import { createAnalysisExecutionEvidence } from "../domain/analysisObservation.js";
/**
 * Shared CLI/MCP admission, execution, and Evidence composition for
 * single-request providers. The caller retains its operation vocabulary and
 * confidence; this normalizes cancellation, input validation, and Evidence
 * assembly once instead of per provider.
 */
export const executeProviderOperation = async (operation, input, options, schema, provider, confidence, buildEvidence) => {
    if (options?.signal?.aborted)
        return err(cancelledBy(operation, options.signal));
    const request = schema.safeParse({ operation, input });
    if (!request.success)
        return err(analysisOperationInputErrorFromIssues(operation, request.error.issues, input, request.error));
    const executed = await provider.execute(request.data, options);
    if (!executed.ok)
        return executed;
    const evidence = buildEvidence !== undefined
        ? buildEvidence(request.data, executed.value)
        : createAnalysisExecutionEvidence(operation, request.data.input, executed.value, confidence);
    return completeProviderEvidence(evidence, options?.signal);
};
/**
 * Shared single-request provider service wrapping {@link executeProviderOperation}
 * and optional provider cleanup. Replaces per-provider pass-through service classes.
 */
export class ProviderOperationService {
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
        return (this.provider.close?.() ??
            Promise.resolve());
    }
    execute(operation, input, options) {
        const resolvedConfidence = typeof this.confidence === "function"
            ? this.confidence(operation)
            : this.confidence;
        return executeProviderOperation(operation, input, options, this.schema, this.provider, resolvedConfidence, this.buildEvidence);
    }
}
/** Normalize the source receipt before parsing its operation-specific facts. */
export const parseProviderJsonReport = (operation, result, schema, nonJsonMessage, malformedMessage) => {
    const json = jsonValueSchema.safeParse(result);
    if (!json.success)
        return err(new AnalysisOutputError(operation, nonJsonMessage, { cause: json.error }));
    const report = schema.safeParse(json.data);
    if (!report.success)
        return err(new AnalysisOutputError(operation, malformedMessage, {
            cause: report.error,
        }));
    return ok({ source: json.data, facts: report.data });
};
/** Classify completion after Evidence assembly, preserving facts on late abort. */
export const completeProviderEvidence = (evidence, signal, capturedOutput) => {
    if (signal?.aborted)
        return err(cancelledBy(evidence.operation, signal, {
            partialObservation: evidence,
            ...(capturedOutput === undefined ? {} : { capturedOutput }),
        }));
    return ok(evidence);
};
/** Select the observation visible on a failure, then on its primary owner. */
export const artifactFailureObservation = (failure) => failure.partialObservation ??
    primaryAnalysisError(failure).partialObservation;
/** Share projected partial Evidence with cleanup owners retaining the same source or no observation. */
export const retainProjectedArtifactObservation = (failure, source, evidence, includeEmptyOwners = true) => {
    for (let owner = failure; owner !== undefined; owner = owner.cleanupPrimary)
        if (owner.partialObservation === source ||
            (includeEmptyOwners && owner.partialObservation === undefined))
            owner.partialObservation = evidence;
};
/** Use the admitted Evidence on every failure retaining the same report. */
export const retainCompletedArtifactEvidence = (error, evidence) => {
    const source = error.partialObservation;
    if (source !== undefined)
        retainProjectedArtifactObservation(error, source, evidence, false);
};
/**
 * Retain an incomplete observation when projection can serialize it.
 * A JSON partial is replaced by one frozen snapshot, so a later mutation
 * cannot make projection throw and projection does not copy it again.
 * A partial that is not JSON is cleared from the returned error and from
 * every cleanup primary projection can select later. Each cleared error
 * records an output failure, leaving cancellation or timeout primary.
 */
export const keepIncompleteObservation = (error, operation, reason) => {
    const seen = new Set();
    // One source object can sit on a wrapper and its cleanup primary.
    const judged = new Map();
    let current = error;
    while (current !== undefined && !seen.has(current)) {
        seen.add(current);
        const partial = current.partialObservation;
        if (partial !== undefined &&
            !isImmutableJsonSnapshot(partial) &&
            typeof partial === "object") {
            // safeParse clones only after validation succeeds. Freeze that copy once.
            let snapshot = judged.get(partial);
            if (!judged.has(partial)) {
                const parsed = serializedJsonValueSchema.safeParse(partial);
                snapshot = parsed.success
                    ? freezeJsonSnapshot(parsed.data)
                    : undefined;
                judged.set(partial, snapshot);
            }
            if (snapshot === undefined) {
                current.partialObservation = undefined;
                current.retainSecondaryFailure(new AnalysisOutputError(operation, reason));
            }
            else
                current.partialObservation = snapshot;
        }
        current = current.cleanupPrimary;
    }
    return error;
};
