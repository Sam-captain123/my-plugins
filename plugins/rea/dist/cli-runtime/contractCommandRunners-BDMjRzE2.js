import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { AnalysisOutputError, init_analysisErrorCore, init_analysisErrorProjection, projectAnalysisError } from "./cliOutput-BEhRRYpR.js";
import { ArtifactResourceScope, closeArtifactScope, init_ArtifactResourceScope, init_StableArtifactFailure, init_resources } from "./resources-CK9M-Lve.js";
import { cliPublicationInvocation, init_cliEvidencePublication } from "./cliEvidencePublication-BovFdWYX.js";
import { init_projectCliAnalysisResult, projectCliInputFields } from "./projectCliAnalysisResult-CMABL5MO.js";
import { cliOutcomeFromResult, init_cliLogging } from "./cliLogging-BfdiLLuo.js";
import { init_sessionLifecycleInputs, openBinaryTargetSelection } from "./sessionLifecycleInputs-CRCdX5v0.js";
import { finalizedResult, init_runOwned, runOwned } from "./runOwned-tVNGxzM3.js";
import { dispatchQueuedInterrupts, init_queuedInterrupts } from "./queuedInterrupts-BVv1LPVe.js";
import { finishAnalysisCommand, init_finishAnalysisCommand } from "./finishAnalysisCommand-BHYrUJ3h.js";
import { deliverCliAnalysisEvidence, init_analysisEvidenceDelivery, publishCliAnalysisEvidence } from "./analysisEvidenceDelivery-B501E6yU.js";
import { finishCliEvidenceCommand, init_cliEvidenceCallerPath } from "./cliEvidenceCallerPath-DEnNoKgf.js";
import { cliProgressReporter, init_cliProgress } from "./cliProgress-BeC7yPBF.js";

// dist/cli/contractCommandRunners.js
var bindProviderInspection, createArtifactInspectionService, callerSpellings, inspectWithService, runOnSessionTarget, directAnalysisOpening, runDirectOnTarget, runOnEvidenceTargets, analyzeWithService, deliverWithService, deliverCompleteWithService;
function init_contractCommandRunners() {
	return (init_contractCommandRunners = __esmMin((() => {
		init_cliLogging();
		init_cliEvidencePublication();
		init_sessionLifecycleInputs();
		init_analysisErrorCore();
		init_analysisErrorProjection();
		init_queuedInterrupts();
		init_runOwned();
		init_resources();
		init_analysisEvidenceDelivery();
		init_cliEvidenceCallerPath();
		init_finishAnalysisCommand();
		init_cliProgress();
		init_projectCliAnalysisResult();
		bindProviderInspection = (service, provider) => (operation) => () => ({
			inspect: (input, options) => service.execute(operation, input, options),
			close: () => provider.close()
		});
		createArtifactInspectionService = (provider, operation, inspect) => {
			const resources = new ArtifactResourceScope();
			return {
				inspect: (input, { signal }) => inspect(input, resources, signal),
				close: () => closeArtifactScope(resources, provider, operation)
			};
		};
		callerSpellings = (context, primary = "path") => {
			const { [primary]: path, ...others } = context.callerInputs;
			if (typeof path !== "string") throw new Error(`${context.operation} has no caller path field named ${primary}`);
			return {
				path,
				others: Object.keys(others).length === 0 ? undefined : others
			};
		};
		inspectWithService = (service, providerId, primary = "path") => async (input, context) => {
			const spellings = callerSpellings(context, primary);
			const owned = await service();
			return finishCliEvidenceCommand(spellings.path, () => owned.inspect(input, { signal: context.signal }), owned, providerId, context.operation, context.signal, spellings.others).then(cliOutcomeFromResult);
		};
		runOnSessionTarget = (runProviderAnalysis, logger) => async (input, context) => {
			const { sessionTarget, operation, signal, delivery, opening } = context;
			if (sessionTarget === undefined) throw new Error(`${operation} declares no session target`);
			const values = input;
			const result = await (Object.keys(opening).length === 0 ? runProviderAnalysis(sessionTarget, operation, values, logger, signal) : runProviderAnalysis(sessionTarget, operation, values, logger, signal, openBinaryTargetSelection(opening)));
			if (delivery === undefined) return cliOutcomeFromResult(result);
			return publishCliAnalysisEvidence(result, {
				operation,
				signal,
				callerInputPath: sessionTarget,
				...delivery
			});
		};
		directAnalysisOpening = ({ provider_id: providerId, snapshot_path: snapshotPath, ...selection }) => ({
			...openBinaryTargetSelection(selection),
			...providerId === undefined ? {} : { providerId },
			...snapshotPath === undefined ? {} : { snapshotPath }
		});
		runDirectOnTarget = (runDirectAnalysis, logger, options = {}) => async (input, context) => {
			const { sessionTarget, operation, signal, delivery, opening } = context;
			if (sessionTarget === undefined) throw new Error(`${operation} declares no session target`);
			const evidenceOutput = delivery?.evidenceOutput;
			const result = await runDirectAnalysis(sessionTarget, operation, input, {
				logger,
				signal,
				progress: cliProgressReporter,
				...directAnalysisOpening(opening),
				...evidenceOutput !== undefined || delivery !== undefined && delivery.detail === undefined && cliPublicationInvocation().retention !== undefined ? { includeEvidenceSources: true } : {}
			});
			if (delivery === undefined) return cliOutcomeFromResult(result);
			if (options.requireSourceEvidence === true && result.ok && evidenceOutput !== undefined && result.sourceEvidence === undefined) return projectAnalysisError(new AnalysisOutputError(operation, "The CLI session did not return its source Evidence.").retainPartialObservation(result.value));
			return publishCliAnalysisEvidence(result, {
				operation,
				signal,
				callerInputPath: sessionTarget,
				detail: delivery.detail,
				evidenceOutput,
				rerunRecoversResult: delivery.rerunRecoversResult
			});
		};
		runOnEvidenceTargets = (runSource, compose) => async (input, context) => {
			const { evidenceTargets, operation, signal } = context;
			if (evidenceTargets === undefined) throw new Error(`${operation} declares no Evidence targets`);
			const parameters = context.opening;
			const sources = {};
			const retainSources = (failure) => {
				for (const [field, evidence] of Object.entries(sources)) failure.retainArgumentObservation(field, evidence);
				return failure;
			};
			for (const { field, key, target } of evidenceTargets.targets) {
				const source = await runSource(target, parameters, signal);
				if (!source.ok) return projectCliInputFields({
					error: "Analysis failed",
					...projectAnalysisError(retainSources(source.error), "invocation")
				}, {
					operation: evidenceTargets.source,
					fields: { path: key },
					flags: evidenceTargets.sourceFlags
				});
				sources[field] = source.value;
			}
			const result = finalizedResult(await runOwned(async () => {
				try {
					return await compose({
						...input,
						...sources
					}, {
						...context,
						evidenceTargets
					});
				} catch (cause) {
					return {
						ok: false,
						error: new AnalysisOutputError(operation, `${operation} produced invalid output`, { cause })
					};
				}
			}, {
				providerId: evidenceTargets.source,
				operation,
				signal,
				close: dispatchQueuedInterrupts,
				partial: (value) => value
			}));
			if (result.ok) return result.value;
			return {
				error: "Analysis failed",
				...projectAnalysisError(retainSources(result.error), "invocation")
			};
		};
		analyzeWithService = (service, providerId) => (input, context) => {
			if (Object.keys(context.callerInputs).length > 0) throw new Error(`${context.operation} selects a caller path`);
			const owned = service();
			return finishAnalysisCommand(() => owned.inspect(input, { signal: context.signal }), owned, providerId, context.operation, context.signal).then(cliOutcomeFromResult);
		};
		deliverWithService = (service, providerId) => async (input, context) => {
			const spellings = callerSpellings(context);
			const { delivery } = context;
			if (delivery === undefined) throw new Error(`${context.operation} does not declare evidenceDelivery`);
			const owned = await service();
			return deliverCliAnalysisEvidence({
				callerInputPath: spellings.path,
				...spellings.others === undefined ? {} : { callerInputPaths: spellings.others },
				run: () => owned.inspect(input, { signal: context.signal }),
				service: owned,
				providerId,
				operation: context.operation,
				signal: context.signal,
				...delivery
			});
		};
		deliverCompleteWithService = (...args) => {
			const deliver = deliverWithService(...args);
			return (input, context) => deliver({
				...input,
				detail: "complete"
			}, context);
		};
	})))();
}

export { analyzeWithService, bindProviderInspection, createArtifactInspectionService, deliverCompleteWithService, deliverWithService, init_contractCommandRunners, inspectWithService, runDirectOnTarget, runOnEvidenceTargets, runOnSessionTarget };