import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { z } from "zod";
import { AnalysisError, init_analysisErrorBase, init_analysisErrorProjection, init_isRecord, isRecord, projectAnalysisError } from "./cliOutput-BEhRRYpR.js";
import { analysisErrorProjectionSchema, init_analysisErrorProjectionSchema } from "./analysisErrorProjectionSchema-QYRfmixR.js";

// dist/contracts/errorSchemas.js
var analysisCliErrorEnvelopeSchema, readCliErrorDocument;
function init_errorSchemas() {
	return (init_errorSchemas = __esmMin((() => {
		init_isRecord();
		init_analysisErrorProjectionSchema();
		analysisCliErrorEnvelopeSchema = z.object({
			error: z.string().min(1),
			input_path: z.string().optional(),
			input_reason: z.enum([
				"invalid-json",
				"read-failed",
				"too-large"
			]).optional()
		}).passthrough().superRefine((value, context) => {
			const { error: _label, input_path: _inputPath, input_reason: _inputReason, ...projection } = value;
			const parsed = analysisErrorProjectionSchema.safeParse(projection);
			if (!parsed.success) {
				context.addIssue({
					code: "custom",
					message: "CLI error envelope must contain a canonical analysis error projection"
				});
			}
		});
		readCliErrorDocument = (value) => {
			if (!isRecord(value)) return undefined;
			if (typeof value.error !== "string") return analysisErrorProjectionSchema.safeParse(value).success ? { projection: value } : undefined;
			if (!analysisCliErrorEnvelopeSchema.safeParse(value).success) return undefined;
			const { error, input_path: inputPath, input_reason: inputReason, ...projection } = value;
			return {
				envelope: {
					error,
					...inputPath === undefined ? {} : { input_path: inputPath },
					...inputReason === undefined ? {} : { input_reason: inputReason }
				},
				projection
			};
		};
	})))();
}

// dist/cliLogging.js
var CliOutcome, canonicalFailure, cliOperationFailurePayload, projectedCliOutcome, cliOutcomeFromResult, isCliOperationFailure, logCliCommand, logCliResult, logProjected, logOutcome;
function init_cliLogging() {
	return (init_cliLogging = __esmMin((() => {
		init_errorSchemas();
		init_analysisErrorProjectionSchema();
		init_analysisErrorBase();
		init_analysisErrorProjection();
		init_isRecord();
		CliOutcome = class CliOutcome {
			value;
			failure;
			constructor(value, failure) {
				this.value = value;
				this.failure = failure;
			}
			get failurePayload() {
				return this.failure?.kind === "analysis" ? this.failure.projection : this.failure === undefined ? undefined : this.value;
			}
			projectFailure(project) {
				if (this.failure?.kind !== "analysis") return this;
				const value = project(this.value);
				if (value === this.value) return this;
				const projection = this.failure.projection === this.value ? value : project(this.failure.projection);
				return new CliOutcome(value, {
					...this.failure,
					projection
				});
			}
		};
		canonicalFailure = (projection) => ({
			kind: "analysis",
			projection,
			identity: {
				code: projection.code,
				category: projection.category,
				retryable: projection.retryable
			}
		});
		cliOperationFailurePayload = (value) => {
			if (!isRecord(value)) return undefined;
			const split = readCliErrorDocument(value);
			if (split !== undefined) {
				const { envelope, projection: parsed } = split;
				if (envelope === undefined) return parsed;
				const { input_path: inputPath, input_reason: inputReason } = envelope;
				if (inputPath === undefined && inputReason === undefined) return parsed;
				return {
					...parsed,
					details: {
						...parsed.details,
						...inputPath === undefined ? {} : { input_path: inputPath },
						...inputReason === undefined ? {} : { input_reason: inputReason }
					}
				};
			}
			if (isRecord(value.error)) {
				const nested = analysisErrorProjectionSchema.safeParse(value.error);
				if (nested.success) return value.error;
			}
			return undefined;
		};
		projectedCliOutcome = (value) => {
			if (value instanceof CliOutcome) return value;
			const projection = cliOperationFailurePayload(value);
			return new CliOutcome(value, projection === undefined ? undefined : canonicalFailure(projection));
		};
		cliOutcomeFromResult = (result, errorLabel) => {
			if (result.ok) return new CliOutcome(result.value);
			if (result.error instanceof AnalysisError) {
				const projection = projectAnalysisError(result.error);
				return new CliOutcome(errorLabel === undefined ? projection : {
					error: errorLabel,
					...projection
				}, canonicalFailure(projection));
			}
			const projection = cliOperationFailurePayload(result.error);
			return new CliOutcome(result.error, projection === undefined ? { kind: "command" } : canonicalFailure(projection));
		};
		isCliOperationFailure = (value) => cliOperationFailurePayload(value) !== undefined;
		logCliCommand = (logger, command, execute, verdict) => logOutcome(logger, command, async () => {
			const value = await execute();
			const failed = verdict?.(value);
			return new CliOutcome(value, failed ? { kind: failed === "completedReport" ? "completedReport" : "command" } : undefined);
		});
		logCliResult = (logger, command, errorLabel, execute) => logOutcome(logger, command, async () => cliOutcomeFromResult(await execute(), errorLabel));
		logProjected = (logger, command, execute) => logOutcome(logger, command, async () => projectedCliOutcome(await execute()));
		logOutcome = async (logger, command, execute) => {
			const startedAt = performance.now();
			let outcome;
			try {
				outcome = await execute();
				return outcome;
			} catch (cause) {
				if (!(cause instanceof AnalysisError)) throw cause;
				return cliOutcomeFromResult({
					ok: false,
					error: cause
				});
			} finally {
				const failed = outcome === undefined || outcome.failure !== undefined;
				if (failed) process.exitCode ||= 1;
				logger[failed ? "error" : "info"]({
					command,
					durationMs: Math.round((performance.now() - startedAt) * 100) / 100,
					status: failed ? "error" : "ok"
				}, failed ? "CLI command failed" : "CLI command completed");
			}
		};
	})))();
}

export { CliOutcome, cliOutcomeFromResult, init_cliLogging, init_errorSchemas, logCliCommand, logCliResult, logProjected, readCliErrorDocument };