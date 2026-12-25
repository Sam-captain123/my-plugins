import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { UnknownRegistryError, compareUnicodeCodePoints, init_isRecord, init_jsonStringByteLength, init_unicodeCodePointOrder, init_unknownRegistryError, isRecord, jsonStringByteLength } from "./cliOutput-BEhRRYpR.js";
import { err, init_result, ok } from "./cliBuiltinArguments-0yBMiUKC.js";
import { init_targetIdentity, unknownTarget } from "./targetIdentity-c6pV2Yxi.js";
import { analysisProfileSchema, committedProviderSchema, createEvidence, evidenceEnvelopeForAdmission, init_analysisProfile, init_evidence } from "./evidence-DV6bNxTV.js";
import { REA_WORKFLOW_PROVIDER, init_investigationProviders } from "./investigationProviders-DAFzRdfl.js";
import { estimateJsonStorage, init_JsonAuthenticationHeadroom } from "./EvidenceBundleFiles-DdFjVpq3.js";
import { admitInvestigationAuthentication, carrySessionExecutionProvenance, completedOperationEvidence, init_InvestigationRetention, init_SessionEvidenceReuse, init_recordEvidenceSources, init_sourcePublicationRecovery, preserveCompletedSourceEvidence, recordEvidenceSources, retainAnalysisResultSources, withEvidenceSources } from "./recordEvidenceSources-DlahDLy4.js";
import { init_WorkflowUnknown, workflowUnknownInput } from "./WorkflowUnknown-aHRI99AA.js";
import { init_WorkflowAnalysisProfile, workflowAnalysisProfile, workflowAnalysisProfileParameters } from "./BundleResourceOperations-CbUtmnFH.js";
import { init_SourceLimitations, renderSourceLimitations, sourceLimitationGroupKey, sourceLimitationKey } from "./SourceLimitations-BJ02Egkt.js";
import { EvidenceLedger, init_EvidenceLedger } from "./EvidenceLedger-CoqD-i2X.js";

// dist/ports/AnalysisWorkScope.js
var AnalysisWorkScope;
function init_AnalysisWorkScope() {
	return (init_AnalysisWorkScope = __esmMin((() => {
		AnalysisWorkScope = class {
			#entries = new Map();
			#closed = false;
			get(owner) {
				return this.#entries.get(owner);
			}
			set(owner, value) {
				if (!this.#closed) this.#entries.set(owner, value);
			}
			clear() {
				this.#closed = true;
				this.#entries.clear();
			}
		};
	})))();
}

// dist/application/WorkflowEvidence.js
var DECOMPILE_ALL_LIMITATIONS, composedLimitationBudget, executeComposedWorkflow, TRACE_FEATURE_REFERENCE_LIMITATION, WORKFLOW_DERIVATION_LIMITATION, workflowLimitations, workflowSubject, createWorkflowEvidence, createObservedWorkflowEvidence, admitWorkflowRecovery, retainComposedWorkflowSources, retainPartialWorkflowEvidence, batchProcedureLocations, workflowSnapshotRecord, recordWorkflowUnknowns;
function init_WorkflowEvidence() {
	return (init_WorkflowEvidence = __esmMin((() => {
		init_isRecord();
		init_targetIdentity();
		init_AnalysisWorkScope();
		init_unicodeCodePointOrder();
		init_jsonStringByteLength();
		init_SessionEvidenceReuse();
		init_investigationProviders();
		init_WorkflowAnalysisProfile();
		init_result();
		init_analysisProfile();
		init_evidence();
		init_unknownRegistryError();
		init_EvidenceLedger();
		init_recordEvidenceSources();
		init_sourcePublicationRecovery();
		init_InvestigationRetention();
		init_JsonAuthenticationHeadroom();
		init_WorkflowUnknown();
		init_SourceLimitations();
		DECOMPILE_ALL_LIMITATIONS = {
			perItemOperations: new Set(["procedure_info", "procedure_pseudo_code"]),
			maxDistinct: 8,
			retainedIn: "decompile-index.json keeps the latest record for each function; decompile-journal.jsonl keeps each attempt and its caveats"
		};
		composedLimitationBudget = (operation) => operation === "decompile_all" ? DECOMPILE_ALL_LIMITATIONS : undefined;
		executeComposedWorkflow = async (analysis, execute, budget) => {
			const limitations = new Map();
			const evidenceLinks = new Set();
			const sourceLedger = new EvidenceLedger();
			const perItemGroups = new Set();
			let perItemBytes = 0;
			let omittedObservations = 0;
			let cachePolicy;
			const workScope = new AnalysisWorkScope();
			const recordLimitations = (operation, execution) => {
				for (const limitation of execution.limitations) {
					const fact = {
						provider: execution.provider,
						operation,
						limitation
					};
					if (budget?.perItemOperations.has(operation) === true) {
						const maxBytes = budget.maxBytes ?? 8e3;
						const bytes = jsonStringByteLength(limitation, maxBytes);
						if (bytes > maxBytes) {
							omittedObservations += 1;
							continue;
						}
						const group = sourceLimitationGroupKey(fact);
						if (!perItemGroups.has(group)) {
							if (perItemGroups.size >= budget.maxDistinct || perItemBytes + bytes > maxBytes) {
								omittedObservations += 1;
								continue;
							}
							perItemGroups.add(group);
							perItemBytes += bytes;
						}
					}
					limitations.set(sourceLimitationKey(fact), fact);
				}
			};
			const observed = {
				recordItemLimitations: (operation, execution) => {
					if (budget?.perItemOperations.has(operation) === true) recordLimitations(operation, execution);
				},
				resourceScope: analysis.resourceScope,
				execute: async (operation, parameters, options) => {
					let execution = await analysis.execute(operation, parameters, {
						...options,
						workScope
					});
					if (execution.ok && execution.value.sourceEvidence !== undefined) {
						const recorded = recordEvidenceSources((source) => sourceLedger.record(source), execution.value.sourceEvidence);
						if (!recorded.ok) return recorded;
					}
					if (execution.ok && options?.retainEvidence === true && execution.value.evidenceId === undefined) {
						const materialized = completedOperationEvidence(operation, parameters, execution.value, { target: null });
						if (!materialized.ok) return materialized;
						const source = materialized.value;
						const recorded = recordEvidenceSources((evidence) => sourceLedger.record(evidence), [source]);
						if (!recorded.ok) return recorded;
						execution = ok(carrySessionExecutionProvenance(execution.value, {
							...execution.value,
							evidenceId: source.evidence_id
						}));
					}
					if (execution.ok && execution.value.evidenceId !== undefined) evidenceLinks.add(execution.value.evidenceId);
					if (execution.ok && execution.value.cachePolicy === "live") cachePolicy = "live";
					if (execution.ok && budget?.perItemOperations.has(operation) !== true) recordLimitations(operation, execution.value);
					return execution;
				}
			};
			const result = await Promise.resolve().then(() => execute(observed)).finally(() => workScope.clear());
			const sources = sourceLedger.recordsForAnalysis();
			if (!result.ok && !("partialResult" in result)) return withEvidenceSources(result, sources);
			for (const source of sources) evidenceLinks.add(source.evidence_id);
			const observation = (value) => ({
				result: value,
				limitations: [...renderSourceLimitations([...limitations.values()]), ...omittedObservations === 0 ? [] : [`${omittedObservations} per-item provider limitation observation${omittedObservations === 1 ? " was" : "s were"} omitted from this answer; ${budget?.retainedIn}.`]],
				...cachePolicy === undefined ? {} : { cachePolicy },
				...evidenceLinks.size === 0 ? {} : { evidenceLinks: [...evidenceLinks].sort(compareUnicodeCodePoints) }
			});
			return withEvidenceSources(result.ok ? ok(observation(result.value)) : {
				ok: false,
				error: result.error,
				partial: observation(result.partialResult)
			}, sources);
		};
		TRACE_FEATURE_REFERENCE_LIMITATION = "Reference queries cover only each matched start address, not interior bytes of strings and procedures. Empty references and truncated: false do not establish complete reference coverage.";
		WORKFLOW_DERIVATION_LIMITATION = "Derived by an REA composed workflow.";
		workflowLimitations = (operation) => operation === "trace_feature" ? [WORKFLOW_DERIVATION_LIMITATION, TRACE_FEATURE_REFERENCE_LIMITATION] : [WORKFLOW_DERIVATION_LIMITATION];
		workflowSubject = (target) => target ?? unknownTarget("derived-from-linked-evidence");
		createWorkflowEvidence = (input) => createEvidence(workflowSubject(input.target), REA_WORKFLOW_PROVIDER, {
			operation: input.operation,
			parameters: input.parameters,
			result: input.result,
			...input.upstreamProfile === undefined ? {} : { analysisProfile: workflowAnalysisProfile(input.upstreamProfile, input.operation) },
			confidence: "derived",
			...input.upstreamEvidenceLinks === undefined ? {} : { evidenceLinks: input.upstreamEvidenceLinks },
			limitations: [...workflowLimitations(input.operation), ...input.upstreamLimitations],
			...input.operation === "batch_decompile" ? { locations: batchProcedureLocations(input.result) } : {}
		}, { callerTarget: input.target });
		createObservedWorkflowEvidence = (context, observation) => createWorkflowEvidence({
			...context,
			result: observation.result,
			upstreamLimitations: observation.limitations,
			...observation.evidenceLinks === undefined ? {} : { upstreamEvidenceLinks: observation.evidenceLinks }
		});
		admitWorkflowRecovery = (observation, evidenceInput, admitRecovery) => {
			const admissionInput = {
				operation: evidenceInput.operation,
				parameters: evidenceInput.parameters,
				target: evidenceInput.target === undefined ? null : {
					path: evidenceInput.target.path,
					sha256: evidenceInput.target.sha256,
					format: evidenceInput.target.format,
					architecture: evidenceInput.target.architecture ?? null
				},
				profile: evidenceInput.upstreamProfile ?? null,
				result: observation.result,
				limitations: observation.limitations,
				links: observation.evidenceLinks ?? []
			};
			const shell = evidenceEnvelopeForAdmission(workflowSubject(evidenceInput.target), REA_WORKFLOW_PROVIDER, {
				operation: evidenceInput.operation,
				parameters: {},
				result: null,
				...evidenceInput.upstreamProfile === undefined ? {} : { analysisProfile: {
					provider: REA_WORKFLOW_PROVIDER,
					parameters: workflowAnalysisProfileParameters(null, evidenceInput.operation),
					digest: "0".repeat(64)
				} },
				confidence: "derived",
				limitations: workflowLimitations(evidenceInput.operation),
				locations: [],
				evidenceLinks: []
			}, evidenceInput.target);
			const additional = estimateJsonStorage([
				observation.result,
				evidenceInput.upstreamProfile ?? null,
				shell
			]);
			return admitRecovery(admissionInput, evidenceInput.operation, additional);
		};
		retainComposedWorkflowSources = (recordEvidence, result, evidenceInput, evidenceForAnalysis, admitRecovery = (input, operation, additional) => admitInvestigationAuthentication(input, operation, {}, additional)) => {
			const retained = retainAnalysisResultSources(evidenceInput.operation, recordEvidence, result);
			if (result.ok && !retained.ok) {
				const admitted = admitWorkflowRecovery(result.value, evidenceInput, admitRecovery);
				if (!admitted.ok) {
					retained.error.retainSourcePublication({
						kind: "omitted",
						reason: admitted.error._tag === "AnalysisResourceConstraintError" ? "insufficient-authentication-headroom" : "recovery-input-invalid",
						source_closure: "not-established"
					});
					return retained;
				}
				const evidence = createObservedWorkflowEvidence(evidenceInput, result.value);
				preserveCompletedSourceEvidence(retained.error, evidence, evidenceForAnalysis);
			}
			return retained;
		};
		retainPartialWorkflowEvidence = (outcome, context, admitRecovery = (input, operation, additional) => admitInvestigationAuthentication(input, operation, {}, additional)) => {
			if (outcome.ok || outcome.partial === undefined || outcome.error.partialObservation !== undefined) return;
			const admitted = admitWorkflowRecovery(outcome.partial, context, admitRecovery);
			if (!admitted.ok) {
				outcome.error.retainPartialObservation({
					kind: "omitted-observation",
					reason: admitted.error._tag === "AnalysisResourceConstraintError" ? "insufficient-authentication-headroom" : "recovery-input-invalid"
				});
				return;
			}
			const evidence = createObservedWorkflowEvidence(context, outcome.partial);
			outcome.error.retainPartialObservation(evidence);
		};
		batchProcedureLocations = (result) => {
			if (!isRecord(result) || !Array.isArray(result.items)) return [];
			const addresses = new Set();
			for (const item of result.items) {
				if (!isRecord(item)) continue;
				const procedure = item.procedure;
				if (isRecord(procedure) && procedure.status === "resolved" && typeof procedure.address === "string") addresses.add(procedure.address);
			}
			return [...addresses].map((address) => ({
				kind: "address",
				address
			}));
		};
		workflowSnapshotRecord = (evidence, operation, bindingProfile, cachePolicy) => {
			if (evidence.analysis_profile === null || bindingProfile === undefined || cachePolicy === "live") return undefined;
			return {
				operation,
				bindingProfile,
				parameters: evidence.parameters,
				execution: {
					result: evidence.normalized_result,
					rawResult: evidence.raw_result,
					provider: committedProviderSchema.parse(evidence.provider),
					analysisProfile: analysisProfileSchema.parse(evidence.analysis_profile),
					limitations: evidence.limitations,
					locations: evidence.locations,
					subject: evidence.subject
				}
			};
		};
		recordWorkflowUnknowns = ({ name, result, evidenceId, recordUnknown, evidenceRetained }) => {
			if (![
				"trace_feature",
				"trace_call_path",
				"inspect_native_api"
			].includes(name) || recordUnknown === undefined || !isRecord(result) || !Array.isArray(result.residual_unknowns)) return {
				ok: true,
				value: null
			};
			const questions = result.residual_unknowns;
			const total = questions.reduce((count, value) => count + (typeof value === "string" ? 1 : 0), 0);
			let created = 0;
			let existing = 0;
			const stopped = (error, index) => err(error.retainWorkflowUnknownPublication({
				evidence_id: evidenceId,
				evidence_retention: evidenceRetained === true ? "retained" : "unverified",
				total_questions: total,
				created_questions: created,
				existing_questions: existing,
				next_question_index: index
			}));
			for (let index = 0; index < questions.length; index += 1) {
				const question = questions[index];
				if (typeof question !== "string") continue;
				const input = workflowUnknownInput(evidenceId, {
					question,
					severity: "medium",
					domain: name === "inspect_native_api" ? "native-api" : "control-flow",
					required_authority: "shipped-artifact",
					required_confidence: "observed",
					required_environment: null,
					recommended_probes: [{
						operation: name,
						rationale: name === "inspect_native_api" ? "Confirm the unsupported boundary with a capable provider or ABI probe." : "Continue with a focused query or another available provider."
					}],
					relationships: []
				});
				if (!input.ok) return stopped(input.error, index);
				const recorded = recordUnknown(input.value);
				if (recorded.ok) created += 1;
				else if (recorded.error instanceof UnknownRegistryError && recorded.error.reason === "already-exists") existing += 1;
				else return stopped(recorded.error, index);
			}
			return {
				ok: true,
				value: null
			};
		};
	})))();
}

init_WorkflowEvidence();
export { composedLimitationBudget, createObservedWorkflowEvidence, createWorkflowEvidence, executeComposedWorkflow, recordWorkflowUnknowns, retainComposedWorkflowSources, retainPartialWorkflowEvidence, workflowSnapshotRecord };