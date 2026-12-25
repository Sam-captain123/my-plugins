import { readCliErrorDocument } from "./contracts/errorSchemas.js";
import { analysisErrorProjectionSchema } from "./domain/analysisErrorProjectionSchema.js";
import { AnalysisError } from "./domain/analysisErrorBase.js";
import { projectAnalysisError, } from "./domain/analysisErrorProjection.js";
import { isRecord } from "./kernel/isRecord.js";
export class CliOutcome {
    value;
    failure;
    constructor(value, failure) {
        this.value = value;
        this.failure = failure;
    }
    get failurePayload() {
        return this.failure?.kind === "analysis"
            ? this.failure.projection
            : this.failure === undefined
                ? undefined
                : this.value;
    }
    projectFailure(project) {
        if (this.failure?.kind !== "analysis")
            return this;
        const value = project(this.value);
        if (value === this.value)
            return this;
        const projection = this.failure.projection === this.value
            ? value
            : project(this.failure.projection);
        return new CliOutcome(value, { ...this.failure, projection });
    }
}
const canonicalFailure = (projection) => ({
    kind: "analysis",
    projection,
    identity: {
        code: projection.code,
        category: projection.category,
        retryable: projection.retryable,
    },
});
export const cliOperationFailurePayload = (value) => {
    if (!isRecord(value))
        return undefined;
    const split = readCliErrorDocument(value);
    if (split !== undefined) {
        const { envelope, projection: parsed } = split;
        if (envelope === undefined)
            return parsed;
        const { input_path: inputPath, input_reason: inputReason } = envelope;
        if (inputPath === undefined && inputReason === undefined)
            return parsed;
        return {
            ...parsed,
            details: {
                ...parsed.details,
                ...(inputPath === undefined ? {} : { input_path: inputPath }),
                ...(inputReason === undefined ? {} : { input_reason: inputReason }),
            },
        };
    }
    if (isRecord(value.error)) {
        const nested = analysisErrorProjectionSchema.safeParse(value.error);
        if (nested.success)
            return value.error;
    }
    return undefined;
};
export const projectedCliOutcome = (value) => {
    if (value instanceof CliOutcome)
        return value;
    const projection = cliOperationFailurePayload(value);
    return new CliOutcome(value, projection === undefined ? undefined : canonicalFailure(projection));
};
export const cliOutcomeFromResult = (result, errorLabel) => {
    if (result.ok)
        return new CliOutcome(result.value);
    if (result.error instanceof AnalysisError) {
        const projection = projectAnalysisError(result.error);
        return new CliOutcome(errorLabel === undefined
            ? projection
            : { error: errorLabel, ...projection }, canonicalFailure(projection));
    }
    const projection = cliOperationFailurePayload(result.error);
    return new CliOutcome(result.error, projection === undefined
        ? { kind: "command" }
        : canonicalFailure(projection));
};
export const isCliOperationFailure = (value) => cliOperationFailurePayload(value) !== undefined;
export const logCliCommand = (logger, command, execute, verdict) => logOutcome(logger, command, async () => {
    const value = await execute();
    const failed = verdict?.(value);
    return new CliOutcome(value, failed
        ? { kind: failed === "completedReport" ? "completedReport" : "command" }
        : undefined);
});
export const logCliResult = (logger, command, errorLabel, execute) => logOutcome(logger, command, async () => cliOutcomeFromResult(await execute(), errorLabel));
export const logProjected = (logger, command, execute) => logOutcome(logger, command, async () => projectedCliOutcome(await execute()));
const logOutcome = async (logger, command, execute) => {
    const startedAt = performance.now();
    let outcome;
    try {
        outcome = await execute();
        return outcome;
    }
    catch (cause) {
        if (!(cause instanceof AnalysisError))
            throw cause;
        return cliOutcomeFromResult({ ok: false, error: cause });
    }
    finally {
        const failed = outcome === undefined || outcome.failure !== undefined;
        if (failed)
            process.exitCode ||= 1;
        logger[failed ? "error" : "info"]({
            command,
            durationMs: Math.round((performance.now() - startedAt) * 100) / 100,
            status: failed ? "error" : "ok",
        }, failed ? "CLI command failed" : "CLI command completed");
    }
};
