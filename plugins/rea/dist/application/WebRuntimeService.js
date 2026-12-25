import { browserUrlTargetIdentity } from "../domain/browserObservation.js";
import { z } from "zod";
import { AnalysisOutputError, cancelledBy, } from "../domain/analysisErrorCore.js";
import { createEvidence } from "../domain/evidence.js";
import { err } from "../domain/result.js";
import { webExecutionSchema, webExecutionObservationSchema, } from "../domain/webExecution.js";
import { webEventListenersSchema, webEventListenersObservationSchema, } from "../domain/webEventListeners.js";
import { completeProviderEvidence, keepIncompleteObservation, } from "./ProviderOperationExecution.js";
export class WebRuntimeService {
    provider;
    constructor(provider) {
        this.provider = provider;
    }
    async observe(input, options) {
        const operation = "observe_web_execution";
        if (options?.signal?.aborted)
            return err(cancelledBy(operation, options.signal));
        const result = await this.provider.observeExecution(input, options);
        if (!result.ok)
            return this.retainRuntimePartial(result.error, operation, "Provider retained a non-JSON incomplete execution observation.", (partial) => {
                if (!("instrumentation" in partial) || !("window" in partial))
                    return undefined;
                const verified = webExecutionObservationSchema.safeParse(partial);
                if (!verified.success)
                    return undefined;
                return this.evidence(operation, input, verified.data);
            });
        const verified = webExecutionSchema.safeParse(result.value);
        if (!verified.success)
            return err(new AnalysisOutputError(operation, verified.error.message));
        return this.evidence(operation, input, verified.data, options);
    }
    async inspect(input, options) {
        const operation = "inspect_web_event_listeners";
        if (options?.signal?.aborted)
            return err(cancelledBy(operation, options.signal));
        const result = await this.provider.inspectEventListeners(input, options);
        if (!result.ok)
            return this.retainRuntimePartial(result.error, operation, "Provider retained a non-JSON incomplete event-listener observation.", (partial) => {
                if (!("selected_node" in partial) || !("listeners" in partial))
                    return undefined;
                const verified = webEventListenersObservationSchema.safeParse(partial);
                if (!verified.success)
                    return undefined;
                return this.evidence(operation, input, verified.data);
            });
        const verified = webEventListenersSchema.safeParse(result.value);
        if (!verified.success)
            return err(new AnalysisOutputError(operation, verified.error.message));
        return this.evidence(operation, input, verified.data, options);
    }
    retainRuntimePartial(error, operation, nonJsonReason, promote) {
        const partial = error.partialObservation;
        if (partial !== undefined && !("evidence_id" in partial)) {
            const evidence = promote(partial);
            if (evidence !== undefined) {
                if (evidence.ok) {
                    error.partialObservation = evidence.value;
                    return err(error);
                }
            }
        }
        return err(keepIncompleteObservation(error, operation, nonJsonReason));
    }
    evidence(operation, input, result, options) {
        if (result.target.target_id !== input.target_id ||
            ("observation_ms" in input &&
                (!("window" in result) ||
                    result.window.requested_ms !== input.observation_ms)) ||
            ("selector" in input &&
                (!("selected_node" in result) ||
                    result.selected_node.selector !== input.selector)))
            return err(new AnalysisOutputError(operation, "observation_ms" in input
                ? "Provider changed the selected target or requested window."
                : "Provider changed the selected target or node selector."));
        if (input.allowed_origins.length > 0 &&
            !input.allowed_origins.includes(result.target.origin))
            return err(new AnalysisOutputError(operation, "Provider returned a document outside the selected origin scope."));
        return completeProviderEvidence(createEvidence(browserUrlTargetIdentity(result.target.initial_url), this.provider.identity(), {
            predicateType: `rea.${operation.replaceAll("_", "-")}`,
            operation,
            parameters: { ...input, cdp_endpoint: input.cdp_endpoint.recorded },
            result,
            confidence: "observed",
            authority: "external-service",
            limitations: result.limitations,
        }), options?.signal);
    }
}
