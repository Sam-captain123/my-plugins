import { z } from "zod";
import { JAVASCRIPT_APPLICATION_CONTRACT } from "../contracts/javascript/javascriptApplicationContract.js";
import { registerContractCommand, } from "./contractCommand.js";
import { publishCliAnalysisEvidence } from "./analysisEvidenceDelivery.js";
import { JAVASCRIPT_APPLICATION_PROVIDER } from "../domain/investigationProviders.js";
import { createProgressReporter } from "../ports/ProgressReporter.js";
import { ArtifactResourceScope } from "../resources/index.js";
import { analysisErrorWithCleanupDependencies } from "../domain/analysisErrorCleanup.js";
import { completeProviderEvidence } from "../application/ProviderOperationExecution.js";
import { projectAnalysisError } from "../domain/analysisErrorProjection.js";
import { analysisInputErrorFromIssues } from "../domain/inputIssueProjection.js";
import { javaScriptSourcePathsSchema } from "../domain/javascript/javascriptSourceSelection.js";
import { parseCliJsonInput } from "./cliJsonInput.js";
import { writeCliProgressLine } from "./cliProgress.js";
import { ownCliProcessResource } from "./cliResources.js";
import { finishAnalysisCommand } from "./finishAnalysisCommand.js";
import { projectCliAnalysisResult } from "./projectCliAnalysisResult.js";
import { classifyProviderFailure } from "../providers/classifyProviderFailure.js";
import { artifactCloseFailureDialect } from "../providers/artifactCloseFailure.js";
const OPERATION = "analyze_javascript_application";
const CLI_ERROR = "JavaScript application analysis failed";
const CLI_SOURCE_PROGRESS_INTERVAL_MS = 1000;
export const cliJavaScriptSourcePaths = async (sourcePath, sourcePathsJson, signal) => {
    if (sourcePathsJson === undefined)
        return { ok: true, value: sourcePath };
    const input = await parseCliJsonInput(sourcePathsJson, OPERATION, signal);
    if (!input.ok)
        return input;
    const parsed = javaScriptSourcePathsSchema.safeParse(input.value);
    if (!parsed.success)
        return {
            ok: false,
            error: cliError(analysisInputErrorFromIssues(OPERATION, parsed.error.issues.map((issue) => ({
                ...issue,
                path: ["source_paths_json", ...issue.path],
            })), { source_paths_json: input.value })),
        };
    return { ok: true, value: [...(sourcePath ?? []), ...parsed.data] };
};
export class CliJavaScriptAnalysisHost {
    callerLifetime;
    #retainedScope;
    #closing;
    constructor(callerLifetime = "continuing") {
        this.callerLifetime = callerLifetime;
    }
    scope() {
        this.#retainedScope ??= new ArtifactResourceScope();
        return this.#retainedScope;
    }
    close() {
        if (this.#closing !== undefined)
            return this.#closing;
        const scope = this.#retainedScope;
        if (scope === undefined)
            return Promise.resolve();
        let published;
        published = scope
            .close()
            .then(() => {
            if (this.#retainedScope === scope)
                this.#retainedScope = undefined;
        })
            .finally(() => {
            if (this.#closing === published)
                this.#closing = undefined;
        });
        this.#closing = published;
        return published;
    }
}
const processJavaScriptAnalysis = new CliJavaScriptAnalysisHost();
ownCliProcessResource("javascript-analysis", () => processJavaScriptAnalysis.close());
export const runCliJavaScriptApplicationAnalysis = async (input, environment, signal, delivery, host = processJavaScriptAnalysis) => {
    const [{ analyzeJavaScriptApplication }, { javascriptSourceAnalysis }] = await Promise.all([
        import("../application/javascript/JavaScriptApplicationService.js"),
        import("../composition/javascriptSourceAnalysis.js"),
    ]);
    const progress = createProgressReporter(async (update) => {
        writeCliProgressLine(update);
    }, { minimumIntervalMs: 0, streamIntervalMs: CLI_SOURCE_PROGRESS_INTERVAL_MS });
    const resources = host.scope();
    let result;
    try {
        result = await analyzeJavaScriptApplication(input, resources, {
            sourceAnalysis: javascriptSourceAnalysis,
            environment,
            progress,
            ...(signal === undefined ? {} : { signal }),
        });
    }
    finally {
        progress.close();
    }
    let completedBeforeCleanup;
    try {
        await resources.retryCleanup();
    }
    catch (cause) {
        const failure = classifyProviderFailure(cause, artifactCloseFailureDialect(JAVASCRIPT_APPLICATION_PROVIDER.id, OPERATION, "JavaScript application resources"));
        const completed = result.ok
            ? completeProviderEvidence(result.value, signal)
            : result;
        if (completed.ok) {
            completedBeforeCleanup = completed;
            failure.retainPartialObservation(completed.value);
        }
        result = {
            ok: false,
            error: completed.ok
                ? failure
                : analysisErrorWithCleanupDependencies(completed.error, failure, "analyze_javascript_application"),
        };
    }
    if (host.callerLifetime === "invocation") {
        const finalized = await finishAnalysisCommand(async () => result, host, JAVASCRIPT_APPLICATION_PROVIDER.id, OPERATION, signal ?? new AbortController().signal, undefined, {
            recoverResolvedCleanup: () => completedBeforeCleanup?.ok ? completedBeforeCleanup.value : undefined,
        });
        const output = finalized.ok
            ? finalized
            : { ok: false, error: { error: CLI_ERROR, ...finalized.error } };
        return delivery === undefined
            ? projectCliAnalysisResult(output)
            : publishCliAnalysisEvidence(output, {
                ...delivery,
                operation: OPERATION,
                signal: signal ?? new AbortController().signal,
            });
    }
    const completed = result.ok
        ? completeProviderEvidence(result.value, signal)
        : result;
    const finalized = completed.ok
        ? completed
        : { ok: false, error: cliError(completed.error) };
    return delivery === undefined
        ? finalized.ok
            ? finalized.value
            : finalized.error
        : publishCliAnalysisEvidence(finalized, {
            ...delivery,
            operation: "analyze_javascript_application",
            signal: signal ?? new AbortController().signal,
        });
};
const cliError = (error) => ({
    error: CLI_ERROR,
    ...projectAnalysisError(error),
});
export const javaScriptApplicationCliProjection = (target) => ({
    positionals: ["input_path"],
    callerPaths: ["input_path"],
    fields: {
        input_path: { name: "path", description: target },
        format: {
            name: "artifactFormat",
            description: "Application artifact format",
        },
        source_paths: { name: "sourcePath" },
        integrity_policy: {
            description: "Behavior when declared application integrity does not match",
        },
        semantic_precision: {
            description: "Inline JSON or JSON file with per-source semantic_precision evaluator budgets; independent of graph retention and worker memory.",
        },
        semantic_analysis: {
            description: "complete (default) builds semantic analysis for every selected source; structure-only returns static and application-graph facts without semantic analysis.",
        },
    },
    jsonInputs: {
        semantic_precision: "semanticPrecision must be inline JSON or a JSON file path",
    },
    cliOptions: {
        sourcePathsJson: z
            .string()
            .min(1)
            .optional()
            .describe("Inline JSON array or JSON file path of exact inventoried file paths relative to the application root, selected after any --source-path values. Use a file for selections that exceed the host command-line limit."),
    },
});
export const runJavaScriptApplicationCommand = (environment, host = processJavaScriptAnalysis) => async (input, { signal, delivery, cliOptions, }) => {
    const sourcePaths = await cliJavaScriptSourcePaths(input.source_paths, cliOptions.sourcePathsJson, signal);
    if (!sourcePaths.ok)
        return sourcePaths.error;
    return runCliJavaScriptApplicationAnalysis({
        ...input,
        ...(sourcePaths.value === undefined
            ? {}
            : { source_paths: sourcePaths.value }),
    }, environment, signal, delivery === undefined
        ? undefined
        : { ...delivery, callerInputPath: input.input_path }, host);
};
export const registerJavaScriptApplicationCommand = (cli, logger, environment, javascriptAnalysis) => {
    registerContractCommand(cli, logger, JAVASCRIPT_APPLICATION_CONTRACT, {
        description: "Statically reconstruct a local JavaScript/Electron application",
        ...javaScriptApplicationCliProjection("ASAR or extracted application path"),
        evidenceDelivery: true,
        viewDelivery: { invalidJson: "view must be valid JSON" },
    }, runJavaScriptApplicationCommand(environment, javascriptAnalysis));
};
