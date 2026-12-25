import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { z } from "zod";
import { DEFAULT_AGENT_RESULT_BUDGET_BYTES, DEFAULT_CLI_RETAINED_EVIDENCE_BYTES, MAXIMUM_AGENT_RESULT_BUDGET_BYTES, MAXIMUM_CLI_RETAINED_EVIDENCE_BYTES, MINIMUM_AGENT_RESULT_BUDGET_BYTES, init_analysisResourceLimits, init_jsonValueByteLength, jsonValueByteLength } from "./cliOutput-BEhRRYpR.js";
import { currentAnalysisSettingOverride, init_analysisOperationSnapshot } from "./zstandardFrameAllowance-mH_4UiF7.js";

// dist/domain/agentResultBudget.js
var AGENT_RESULT_BUDGET_SETTING, ESTIMATED_JSON_BYTES_PER_TOKEN, AGENT_RESULT_BUDGET_ENVIRONMENT, decimalInteger, seedConstraint, agentResultBudgetBytesSchema, CLI_RETAINED_EVIDENCE_SETTING, CLI_RETAINED_EVIDENCE_ENVIRONMENT, retentionConstraint, cliRetainedEvidenceBytesSchema, cliRetainedEvidenceBytes, currentAgentResultBudget, estimatedJsonTokens, budgetedSummaryBytes, PARTIAL_OBSERVATION_DELIVERY, failureEnvelopeBytes, sizeAndBudget, FAILURE_DELIVERY, OMITTED_FAILURE_DETAILS, TRUNCATED_FAILURE_FIELDS, EVIDENCE_OUTPUT_PLACEHOLDER, agentBudgetDeliverySchema, RERUN_ARGUMENTS, pageSource, recoveryNote, failureRecoveryNote, agentBudgetDelivery, agentBudgetSummaryResultOf;
function init_agentResultBudget() {
	return (init_agentResultBudget = __esmMin((() => {
		init_analysisResourceLimits();
		init_analysisOperationSnapshot();
		init_jsonValueByteLength();
		AGENT_RESULT_BUDGET_SETTING = "delivery.agent_result_budget_bytes";
		ESTIMATED_JSON_BYTES_PER_TOKEN = 3;
		AGENT_RESULT_BUDGET_ENVIRONMENT = "REA_AGENT_RESULT_BUDGET_BYTES";
		decimalInteger = /^[1-9]\d*$/u;
		seedConstraint = `${AGENT_RESULT_BUDGET_ENVIRONMENT} must be a decimal integer from ${String(MINIMUM_AGENT_RESULT_BUDGET_BYTES)} to ${String(MAXIMUM_AGENT_RESULT_BUDGET_BYTES)} bytes; the default is ${String(DEFAULT_AGENT_RESULT_BUDGET_BYTES)}.`;
		agentResultBudgetBytesSchema = z.string().regex(decimalInteger, { error: seedConstraint }).transform(Number).pipe(z.int().min(MINIMUM_AGENT_RESULT_BUDGET_BYTES, { error: seedConstraint }).max(MAXIMUM_AGENT_RESULT_BUDGET_BYTES, { error: seedConstraint }));
		CLI_RETAINED_EVIDENCE_SETTING = "delivery.cli_retained_evidence_bytes";
		CLI_RETAINED_EVIDENCE_ENVIRONMENT = "REA_CLI_RETAINED_EVIDENCE_BYTES";
		retentionConstraint = `${CLI_RETAINED_EVIDENCE_ENVIRONMENT} must be a decimal integer from ${String(0)} to ${String(MAXIMUM_CLI_RETAINED_EVIDENCE_BYTES)} bytes; 0 turns retention off and the default is ${String(DEFAULT_CLI_RETAINED_EVIDENCE_BYTES)}.`;
		cliRetainedEvidenceBytesSchema = z.string().regex(/^(0|[1-9]\d*)$/u, { error: retentionConstraint }).transform(Number).pipe(z.int().min(0, { error: retentionConstraint }).max(MAXIMUM_CLI_RETAINED_EVIDENCE_BYTES, { error: retentionConstraint }));
		cliRetainedEvidenceBytes = (seed) => {
			if (seed === undefined) return DEFAULT_CLI_RETAINED_EVIDENCE_BYTES;
			const parsed = cliRetainedEvidenceBytesSchema.safeParse(seed);
			return parsed.success ? parsed.data : 0;
		};
		currentAgentResultBudget = (seed) => {
			const override = currentAnalysisSettingOverride(AGENT_RESULT_BUDGET_SETTING);
			if (override !== undefined) return {
				bytes: override,
				source: "runtime"
			};
			if (seed === undefined) return {
				bytes: DEFAULT_AGENT_RESULT_BUDGET_BYTES,
				source: "default"
			};
			const parsed = agentResultBudgetBytesSchema.safeParse(seed);
			return parsed.success ? {
				bytes: parsed.data,
				source: "setting"
			} : undefined;
		};
		estimatedJsonTokens = (bytes) => Math.ceil(bytes / 3);
		budgetedSummaryBytes = (input) => {
			const { budget, evidence } = input;
			if (input.detail !== undefined || budget === undefined || !input.retained || !input.pageable) return undefined;
			const remaining = Math.max(0, budget.bytes - (input.envelopeBytes ?? 0));
			return jsonValueByteLength(evidence, remaining) <= remaining ? undefined : jsonValueByteLength(evidence);
		};
		PARTIAL_OBSERVATION_DELIVERY = "partial_observation_delivery";
		failureEnvelopeBytes = (failure) => {
			const details = failure.details !== null && typeof failure.details === "object" && !Array.isArray(failure.details) ? {
				...failure.details,
				partial_observation: null
			} : failure.details;
			return jsonValueByteLength({
				...failure,
				...details === undefined ? {} : { details }
			});
		};
		sizeAndBudget = (completeBytes, budget) => `${String(completeBytes)} bytes (about ${String(estimatedJsonTokens(completeBytes))} tokens, estimated at ${String(3)} bytes per token), over the agent result budget of ${String(budget.bytes)} bytes (${AGENT_RESULT_BUDGET_SETTING}, source ${budget.source})`;
		FAILURE_DELIVERY = "failure_delivery";
		OMITTED_FAILURE_DETAILS = "omitted_details";
		TRUNCATED_FAILURE_FIELDS = "truncated_fields";
		EVIDENCE_OUTPUT_PLACEHOLDER = "<new-bundle-path>";
		agentBudgetDeliverySchema = z.strictObject({
			kind: z.literal("agent-budget-summary"),
			setting: z.literal(AGENT_RESULT_BUDGET_SETTING),
			budget_bytes: z.int().positive(),
			budget_source: z.enum([
				"default",
				"setting",
				"runtime"
			]),
			budget_minimum: z.int().positive(),
			budget_maximum: z.int().positive(),
			complete_bytes: z.int().positive(),
			estimated_complete_tokens: z.int().positive(),
			evidence_id: z.string().min(1),
			retained: z.enum([
				"session",
				"evidence-file",
				"cache-file",
				"not-retained"
			]),
			next: z.strictObject({
				operation: z.literal("inspect_analysis_view"),
				arguments: z.strictObject({
					source: z.record(z.string(), z.string()),
					retain_page: z.literal(false).optional(),
					view: z.strictObject({
						kind: z.literal("evidence-json"),
						offset: z.literal(0)
					})
				})
			}).optional(),
			rerun: z.strictObject({
				complete: z.array(z.string()).readonly(),
				retained: z.array(z.string()).readonly()
			}).optional(),
			retention_failure: z.string().optional(),
			note: z.string().min(1)
		});
		RERUN_ARGUMENTS = {
			complete: ["--detail", "complete"],
			retained: ["--evidence_output", EVIDENCE_OUTPUT_PLACEHOLDER]
		};
		pageSource = (evidenceId, recovery) => {
			if (recovery.kind === "session") return {
				kind: "retained-evidence",
				evidence_id: evidenceId
			};
			if ((recovery.kind === "evidence-file" || recovery.kind === "cache-file") && recovery.path !== undefined) return {
				kind: "evidence-file",
				path: recovery.path,
				evidence_id: evidenceId
			};
			return undefined;
		};
		recoveryNote = (recovery) => {
			if (recovery.kind === "session") return `It is retained in this session: next pages its exact JSON through inspect_analysis_view (follow coverage.next_offset); the producer's own views select facts more cheaply. Pass detail complete for all of it inline, or raise ${AGENT_RESULT_BUDGET_SETTING} with update_analysis_settings.`;
			if (recovery.kind === "evidence-file") return "It is in the --evidence_output bundle: rea inspect-analysis-view with next.arguments pages its exact JSON. Pass --detail complete for all of it inline.";
			if (recovery.kind === "cache-file") return recovery.reason === undefined ? `It was saved to REA's private retained-Evidence cache, named by its Evidence ID: rea inspect-analysis-view with next.arguments pages its exact JSON. The cache keeps at most ${CLI_RETAINED_EVIDENCE_SETTING} bytes in total and removes records unused for 7 days. Pass --detail complete for all of it inline, --evidence_output <path> to save it elsewhere, or --no-retain to write nothing.` : `The saved bundle exceeded ${CLI_RETAINED_EVIDENCE_SETTING} and could not be removed (see retention_failure), so it remains in REA's private retained-Evidence cache: rea inspect-analysis-view with next.arguments pages its exact JSON.`;
			return `This invocation retained nothing and wrote nothing (no --evidence_output, and --no-retain, ${CLI_RETAINED_EVIDENCE_SETTING} 0, or a failed save named by retention_failure): rerun the same command with rerun.complete (--detail complete) for all of it inline, or with rerun.retained (--evidence_output ${EVIDENCE_OUTPUT_PLACEHOLDER}) to save it for inspect-analysis-view.`;
		};
		failureRecoveryNote = (recovery) => {
			if (recovery.kind === "session") return `It is retained in this session: next pages its exact JSON through inspect_analysis_view (follow coverage.next_offset). Raise ${AGENT_RESULT_BUDGET_SETTING} with update_analysis_settings to receive larger failures inline.`;
			if (recovery.kind === "not-retained") return "It was not retained.";
			return "It was saved as an Evidence bundle: rea inspect-analysis-view with next.arguments pages its exact JSON.";
		};
		agentBudgetDelivery = (input) => {
			const { budget, completeBytes, evidenceId, recovery } = input;
			const source = pageSource(evidenceId, recovery);
			return {
				kind: "agent-budget-summary",
				setting: AGENT_RESULT_BUDGET_SETTING,
				budget_bytes: budget.bytes,
				budget_source: budget.source,
				budget_minimum: MINIMUM_AGENT_RESULT_BUDGET_BYTES,
				budget_maximum: MAXIMUM_AGENT_RESULT_BUDGET_BYTES,
				complete_bytes: completeBytes,
				estimated_complete_tokens: estimatedJsonTokens(completeBytes),
				evidence_id: evidenceId,
				retained: recovery.kind,
				...source === undefined ? {} : { next: {
					operation: "inspect_analysis_view",
					arguments: {
						source,
						view: {
							kind: "evidence-json",
							offset: 0
						},
						...source.kind === "retained-evidence" ? { retain_page: false } : {}
					}
				} },
				...recovery.kind === "not-retained" ? { rerun: RERUN_ARGUMENTS } : {},
				...(recovery.kind === "not-retained" || recovery.kind === "cache-file") && recovery.reason !== undefined ? { retention_failure: recovery.reason } : {},
				note: input.withheld === "retention" ? `Complete ${input.operation} Evidence ${evidenceId} is ${sizeAndBudget(completeBytes, budget)}, and its summary could not be retained, so neither was delivered. Nothing was truncated. ${recoveryNote(recovery)}` : input.withheld === true ? `Complete ${input.operation} Evidence ${evidenceId} is ${sizeAndBudget(completeBytes, budget)}, and its summary is over the budget too, so neither was delivered. Nothing was truncated. ${recoveryNote(recovery)}` : input.failure === undefined ? `Complete ${input.operation} Evidence ${evidenceId} is ${sizeAndBudget(completeBytes, budget)}, so its summary was delivered. Nothing was truncated. ${recoveryNote(recovery)}` : `The complete ${input.failure.tool} failure is ${sizeAndBudget(completeBytes, budget)}, so a bounded summary of it was delivered: details.${OMITTED_FAILURE_DETAILS} names the detail fields left out and details.${TRUNCATED_FAILURE_FIELDS} any shortened text. ${input.operation} Evidence ${evidenceId} holds every fact. ${failureRecoveryNote(recovery)}`
			};
		};
		agentBudgetSummaryResultOf = (summary) => z.strictObject({
			summary,
			delivery: agentBudgetDeliverySchema
		});
	})))();
}

export { AGENT_RESULT_BUDGET_ENVIRONMENT, AGENT_RESULT_BUDGET_SETTING, CLI_RETAINED_EVIDENCE_ENVIRONMENT, FAILURE_DELIVERY, OMITTED_FAILURE_DETAILS, PARTIAL_OBSERVATION_DELIVERY, TRUNCATED_FAILURE_FIELDS, agentBudgetDelivery, agentBudgetSummaryResultOf, agentResultBudgetBytesSchema, budgetedSummaryBytes, cliRetainedEvidenceBytes, cliRetainedEvidenceBytesSchema, currentAgentResultBudget, failureEnvelopeBytes, init_agentResultBudget };