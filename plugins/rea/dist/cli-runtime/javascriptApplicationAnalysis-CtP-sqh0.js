import { __esmMin, __exportAll } from "./rolldown-runtime-CMYIdR5l.js";
import { z } from "zod";
import { analysisInputErrorFromIssues, init_analysisErrorProjection, init_inputIssueProjection, projectAnalysisError } from "./cliOutput-BEhRRYpR.js";
import { analysisErrorWithCleanupDependencies, init_analysisErrorCleanup } from "./peSectionHeader-DEa34S86.js";
import { ArtifactResourceScope, init_ArtifactResourceScope, init_resources } from "./resources-CK9M-Lve.js";
import { init_cliResources, ownCliProcessResource } from "./cliResources-IvSQBAVL.js";
import { init_projectCliAnalysisResult, projectCliAnalysisResult } from "./projectCliAnalysisResult-CMABL5MO.js";
import { init_javascriptSourceSelection, javaScriptSourcePathsSchema } from "./javascriptSourceSelection-D1zuogXr.js";
import { JAVASCRIPT_APPLICATION_CONTRACT, init_javascriptApplicationContract } from "./javascriptApplicationContract-CAkmImL2.js";
import { classifyProviderFailure, init_classifyProviderFailure } from "./classifyProviderFailure-NQTOGf6q.js";
import { artifactCloseFailureDialect, init_artifactCloseFailure } from "./runOwned-tVNGxzM3.js";
import { init_cliJsonInput, parseCliJsonInput } from "./cliJsonInput-CtEB-bZF.js";
import { init_contractCommand, registerContractCommand } from "./contractCommand-C1qUVBgI.js";
import { finishAnalysisCommand, init_finishAnalysisCommand } from "./finishAnalysisCommand-BHYrUJ3h.js";
import { init_analysisEvidenceDelivery, publishCliAnalysisEvidence } from "./analysisEvidenceDelivery-B501E6yU.js";
import { JAVASCRIPT_APPLICATION_PROVIDER, init_investigationProviders } from "./investigationProviders-DAFzRdfl.js";
import { createProgressReporter, init_ProgressReporter } from "./ProgressReporter-D0nXUSz8.js";
import { completeProviderEvidence, init_ProviderOperationExecution } from "./ProviderOperationExecution-Cwi8DbWR.js";
import { init_cliProgress, writeCliProgressLine } from "./cliProgress-BeC7yPBF.js";

// dist/cli/javascriptApplicationAnalysis.js
var javascriptApplicationAnalysis_exports = /* @__PURE__ */ __exportAll({
	CliJavaScriptAnalysisHost: () => CliJavaScriptAnalysisHost,
	cliJavaScriptSourcePaths: () => cliJavaScriptSourcePaths,
	javaScriptApplicationCliProjection: () => javaScriptApplicationCliProjection,
	registerJavaScriptApplicationCommand: () => registerJavaScriptApplicationCommand,
	runCliJavaScriptApplicationAnalysis: () => runCliJavaScriptApplicationAnalysis,
	runJavaScriptApplicationCommand: () => runJavaScriptApplicationCommand
});
var OPERATION, CLI_ERROR, CLI_SOURCE_PROGRESS_INTERVAL_MS, cliJavaScriptSourcePaths, CliJavaScriptAnalysisHost, processJavaScriptAnalysis, runCliJavaScriptApplicationAnalysis, cliError, javaScriptApplicationCliProjection, runJavaScriptApplicationCommand, registerJavaScriptApplicationCommand;
function init_javascriptApplicationAnalysis() {
	return (init_javascriptApplicationAnalysis = __esmMin((() => {
		init_javascriptApplicationContract();
		init_contractCommand();
		init_analysisEvidenceDelivery();
		init_investigationProviders();
		init_ProgressReporter();
		init_resources();
		init_analysisErrorCleanup();
		init_ProviderOperationExecution();
		init_analysisErrorProjection();
		init_inputIssueProjection();
		init_javascriptSourceSelection();
		init_cliJsonInput();
		init_cliProgress();
		init_cliResources();
		init_finishAnalysisCommand();
		init_projectCliAnalysisResult();
		init_classifyProviderFailure();
		init_artifactCloseFailure();
		OPERATION = "analyze_javascript_application";
		CLI_ERROR = "JavaScript application analysis failed";
		CLI_SOURCE_PROGRESS_INTERVAL_MS = 1e3;
		cliJavaScriptSourcePaths = async (sourcePath, sourcePathsJson, signal) => {
			if (sourcePathsJson === undefined) return {
				ok: true,
				value: sourcePath
			};
			const input = await parseCliJsonInput(sourcePathsJson, OPERATION, signal);
			if (!input.ok) return input;
			const parsed = javaScriptSourcePathsSchema.safeParse(input.value);
			if (!parsed.success) return {
				ok: false,
				error: cliError(analysisInputErrorFromIssues(OPERATION, parsed.error.issues.map((issue) => ({
					...issue,
					path: ["source_paths_json", ...issue.path]
				})), { source_paths_json: input.value }))
			};
			return {
				ok: true,
				value: [...sourcePath ?? [], ...parsed.data]
			};
		};
		CliJavaScriptAnalysisHost = class {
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
				if (this.#closing !== undefined) return this.#closing;
				const scope = this.#retainedScope;
				if (scope === undefined) return Promise.resolve();
				let published;
				published = scope.close().then(() => {
					if (this.#retainedScope === scope) this.#retainedScope = undefined;
				}).finally(() => {
					if (this.#closing === published) this.#closing = undefined;
				});
				this.#closing = published;
				return published;
			}
		};
		processJavaScriptAnalysis = new CliJavaScriptAnalysisHost();
		ownCliProcessResource("javascript-analysis", () => processJavaScriptAnalysis.close());
		runCliJavaScriptApplicationAnalysis = async (input, environment, signal, delivery, host = processJavaScriptAnalysis) => {
			const [{ analyzeJavaScriptApplication }, { javascriptSourceAnalysis }] = await Promise.all([import("./application__javascript__JavaScriptApplicationService-ftOn3p55.js"), import("./composition__javascriptSourceAnalysis-CapQuDAF.js")]);
			const progress = createProgressReporter(async (update) => {
				writeCliProgressLine(update);
			}, {
				minimumIntervalMs: 0,
				streamIntervalMs: CLI_SOURCE_PROGRESS_INTERVAL_MS
			});
			const resources = host.scope();
			let result;
			try {
				result = await analyzeJavaScriptApplication(input, resources, {
					sourceAnalysis: javascriptSourceAnalysis,
					environment,
					progress,
					...signal === undefined ? {} : { signal }
				});
			} finally {
				progress.close();
			}
			let completedBeforeCleanup;
			try {
				await resources.retryCleanup();
			} catch (cause) {
				const failure = classifyProviderFailure(cause, artifactCloseFailureDialect(JAVASCRIPT_APPLICATION_PROVIDER.id, OPERATION, "JavaScript application resources"));
				const completed = result.ok ? completeProviderEvidence(result.value, signal) : result;
				if (completed.ok) {
					completedBeforeCleanup = completed;
					failure.retainPartialObservation(completed.value);
				}
				result = {
					ok: false,
					error: completed.ok ? failure : analysisErrorWithCleanupDependencies(completed.error, failure, "analyze_javascript_application")
				};
			}
			if (host.callerLifetime === "invocation") {
				const finalized = await finishAnalysisCommand(async () => result, host, JAVASCRIPT_APPLICATION_PROVIDER.id, OPERATION, signal ?? new AbortController().signal, undefined, { recoverResolvedCleanup: () => completedBeforeCleanup?.ok ? completedBeforeCleanup.value : undefined });
				const output = finalized.ok ? finalized : {
					ok: false,
					error: {
						error: CLI_ERROR,
						...finalized.error
					}
				};
				return delivery === undefined ? projectCliAnalysisResult(output) : publishCliAnalysisEvidence(output, {
					...delivery,
					operation: OPERATION,
					signal: signal ?? new AbortController().signal
				});
			}
			const completed = result.ok ? completeProviderEvidence(result.value, signal) : result;
			const finalized = completed.ok ? completed : {
				ok: false,
				error: cliError(completed.error)
			};
			return delivery === undefined ? finalized.ok ? finalized.value : finalized.error : publishCliAnalysisEvidence(finalized, {
				...delivery,
				operation: "analyze_javascript_application",
				signal: signal ?? new AbortController().signal
			});
		};
		cliError = (error) => ({
			error: CLI_ERROR,
			...projectAnalysisError(error)
		});
		javaScriptApplicationCliProjection = (target) => ({
			positionals: ["input_path"],
			callerPaths: ["input_path"],
			fields: {
				input_path: {
					name: "path",
					description: target
				},
				format: {
					name: "artifactFormat",
					description: "Application artifact format"
				},
				source_paths: { name: "sourcePath" },
				integrity_policy: { description: "Behavior when declared application integrity does not match" },
				semantic_precision: { description: "Inline JSON or JSON file with per-source semantic_precision evaluator budgets; independent of graph retention and worker memory." },
				semantic_analysis: { description: "complete (default) builds semantic analysis for every selected source; structure-only returns static and application-graph facts without semantic analysis." }
			},
			jsonInputs: { semantic_precision: "semanticPrecision must be inline JSON or a JSON file path" },
			cliOptions: { sourcePathsJson: z.string().min(1).optional().describe("Inline JSON array or JSON file path of exact inventoried file paths relative to the application root, selected after any --source-path values. Use a file for selections that exceed the host command-line limit.") }
		});
		runJavaScriptApplicationCommand = (environment, host = processJavaScriptAnalysis) => async (input, { signal, delivery, cliOptions }) => {
			const sourcePaths = await cliJavaScriptSourcePaths(input.source_paths, cliOptions.sourcePathsJson, signal);
			if (!sourcePaths.ok) return sourcePaths.error;
			return runCliJavaScriptApplicationAnalysis({
				...input,
				...sourcePaths.value === undefined ? {} : { source_paths: sourcePaths.value }
			}, environment, signal, delivery === undefined ? undefined : {
				...delivery,
				callerInputPath: input.input_path
			}, host);
		};
		registerJavaScriptApplicationCommand = (cli, logger, environment, javascriptAnalysis) => {
			registerContractCommand(cli, logger, JAVASCRIPT_APPLICATION_CONTRACT, {
				description: "Statically reconstruct a local JavaScript/Electron application",
				...javaScriptApplicationCliProjection("ASAR or extracted application path"),
				evidenceDelivery: true,
				viewDelivery: { invalidJson: "view must be valid JSON" }
			}, runJavaScriptApplicationCommand(environment, javascriptAnalysis));
		};
	})))();
}

export { init_javascriptApplicationAnalysis, javaScriptApplicationCliProjection, javascriptApplicationAnalysis_exports, runJavaScriptApplicationCommand };