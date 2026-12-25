import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { setImmediate } from "node:timers/promises";
import { AnalysisOutputError, cancelledBy, init_analysisErrorCore } from "./cliOutput-BEhRRYpR.js";
import { err, init_result, ok } from "./cliBuiltinArguments-0yBMiUKC.js";
import { completeProviderEvidence, init_ProviderOperationExecution, retainCompletedArtifactEvidence } from "./ProviderOperationExecution-Cwi8DbWR.js";
import { init_AnalysisViewRetention, requireAnalysisViewRetention } from "./AnalysisViewRetention-DrJ-O1YJ.js";
import { init_AnalysisInput, parseAnalysisInput } from "./AnalysisInput-BxKJ972F.js";

// dist/application/ArtifactInspectionExecution.js
var reportAtPath, NO_RETENTION, drainCooperativeEvidenceSteps, executeArtifactInspection, executeMappedArtifactInspection, runArtifactInspection;
function init_ArtifactInspectionExecution() {
	return (init_ArtifactInspectionExecution = __esmMin((() => {
		init_analysisErrorCore();
		init_result();
		init_AnalysisInput();
		init_AnalysisViewRetention();
		init_ProviderOperationExecution();
		reportAtPath = (validate) => (report, parameters) => report.artifact.path === parameters.path && validate(report, parameters);
		NO_RETENTION = {
			evidenceById: undefined,
			recordEvidence: undefined
		};
		drainCooperativeEvidenceSteps = async (steps, operation, signal, partialObservation) => {
			let completed = false;
			try {
				for (;;) {
					if (signal?.aborted === true) {
						return err(cancelledBy(operation, signal, { partialObservation }));
					}
					const next = steps.next();
					if (next.done === true) {
						completed = true;
						return ok(next.value);
					}
					await setImmediate(undefined, signal === undefined ? {} : { signal });
				}
			} catch (cause) {
				if (signal?.aborted === true) {
					return err(cancelledBy(operation, signal, { partialObservation }));
				}
				throw cause;
			} finally {
				if (!completed) steps.return(undefined);
			}
		};
		executeArtifactInspection = (spec, rawInput, options, retention) => runArtifactInspection(spec, rawInput, (input) => input, options, retention);
		executeMappedArtifactInspection = (spec, rawInput, options, retention) => runArtifactInspection(spec, rawInput, (input) => spec.toParameters(input), options, retention);
		runArtifactInspection = async (spec, rawInput, toParameters, options, retention = NO_RETENTION) => {
			const input = parseAnalysisInput(spec.operation, rawInput, spec.inputSchema, options?.signal);
			if (!input.ok) return input;
			if (spec.checkInput !== undefined) {
				const checkedInput = spec.checkInput(input.value);
				if (!checkedInput.ok) return checkedInput;
			}
			const retainedView = spec.selectRetainedView?.(input.value);
			if (retainedView !== undefined) {
				const ready = requireAnalysisViewRetention(spec.operation, retention);
				if (!ready.ok) return ready;
			}
			const parameters = toParameters(input.value);
			const inspected = await spec.provider.inspect(parameters, options);
			const report = inspected.ok ? inspected.value : spec.retainCompletedReport === true ? inspected.error.partialObservation : undefined;
			if (!inspected.ok && report === undefined) return inspected;
			const checked = spec.outputSchema.safeParse(report);
			if (!checked.success || !spec.validateReport(checked.data, parameters)) return inspected.ok ? err(new AnalysisOutputError(spec.operation, spec.invalidOutputMessage)) : inspected;
			let evidence;
			if (typeof spec.buildEvidence === "function") {
				evidence = spec.buildEvidence(checked.data, spec.provider.identity, parameters);
			} else {
				const partial = spec.buildEvidence.partialObservation(checked.data);
				if (!inspected.ok) {
					retainCompletedArtifactEvidence(inspected.error, partial);
					if (options?.signal?.aborted === true) return inspected;
				}
				const stepped = await drainCooperativeEvidenceSteps(spec.buildEvidence.steps(checked.data, spec.provider.identity, parameters), spec.operation, options?.signal, partial);
				if (!stepped.ok) return inspected.ok ? stepped : inspected;
				evidence = stepped.value;
			}
			if (!inspected.ok) {
				retainCompletedArtifactEvidence(inspected.error, evidence);
				return inspected;
			}
			const completed = completeProviderEvidence(evidence, options?.signal);
			if (!completed.ok || retainedView === undefined) return completed;
			const service = await import("./application__analysisView__AnalysisViewService-Drqkfcym.js");
			const ready = completeProviderEvidence(completed.value, options?.signal);
			if (!ready.ok) return ready;
			return service.projectRetainedAnalysis(ready.value, retention, retainedView);
		};
	})))();
}

export { executeArtifactInspection, executeMappedArtifactInspection, init_ArtifactInspectionExecution, reportAtPath };