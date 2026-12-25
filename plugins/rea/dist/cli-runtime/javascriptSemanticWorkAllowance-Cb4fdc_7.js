import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { z } from "zod";
import { AnalysisResourceConstraintError, Budget, DEFAULT_JAVASCRIPT_MEMBER_MUTATION_ALIAS_STATES, MAXIMUM_JAVASCRIPT_MEMBER_MUTATION_ALIAS_STATES, analysisSettingLimit, init_analysisErrorCore, init_analysisResourceLimits, init_analysisSettingDefinitions, init_budget } from "./cliOutput-BEhRRYpR.js";

// dist/domain/javascript/javascriptSemanticWorkAllowance.js
var JAVASCRIPT_MEMBER_MUTATION_ALIAS_STATES_ENVIRONMENT, JAVASCRIPT_MEMBER_MUTATION_WORK_LIMIT, javaScriptRefusedPhaseSchema, DEFAULT_JAVASCRIPT_MEMBER_MUTATION_ALLOWANCE, javaScriptMemberMutationAllowanceSchema, javaScriptMemberMutationAllowanceField, javaScriptMemberMutationAllowanceFromField, javaScriptMemberMutationRefusal, isJavaScriptMemberMutationRefusal, reportsJavaScriptMemberMutationRefusal, JavaScriptSemanticWorkMeter;
function init_javascriptSemanticWorkAllowance() {
	return (init_javascriptSemanticWorkAllowance = __esmMin((() => {
		init_budget();
		init_analysisErrorCore();
		init_analysisResourceLimits();
		init_analysisSettingDefinitions();
		JAVASCRIPT_MEMBER_MUTATION_ALIAS_STATES_ENVIRONMENT = "REA_JAVASCRIPT_MEMBER_MUTATION_ALIAS_STATES";
		JAVASCRIPT_MEMBER_MUTATION_WORK_LIMIT = "javascript_member_mutation_alias_state_limit";
		javaScriptRefusedPhaseSchema = z.literal("member-mutations");
		DEFAULT_JAVASCRIPT_MEMBER_MUTATION_ALLOWANCE = {
			aliasStates: DEFAULT_JAVASCRIPT_MEMBER_MUTATION_ALIAS_STATES,
			source: "default"
		};
		javaScriptMemberMutationAllowanceSchema = z.strictObject({
			alias_states: z.int().min(1).max(MAXIMUM_JAVASCRIPT_MEMBER_MUTATION_ALIAS_STATES),
			source: z.enum([
				"default",
				"setting",
				"runtime",
				"request"
			])
		});
		javaScriptMemberMutationAllowanceField = (allowance) => ({
			alias_states: allowance.aliasStates,
			source: allowance.source
		});
		javaScriptMemberMutationAllowanceFromField = (field) => ({
			aliasStates: field.alias_states,
			source: field.source
		});
		javaScriptMemberMutationRefusal = (operation, allowance, limits = {}, capturedOutput) => {
			return new AnalysisResourceConstraintError(operation, "cpu", `JavaScript member-mutation analysis scheduled more than ${String(allowance.aliasStates)} alias states for one source`, {
				...limits,
				[JAVASCRIPT_MEMBER_MUTATION_WORK_LIMIT]: allowance.aliasStates
			}, {
				retryable: false,
				limit: analysisSettingLimit("javascript.member_mutation_alias_states", allowance.aliasStates, allowance.source),
				...capturedOutput === undefined ? {} : { capturedOutput }
			});
		};
		isJavaScriptMemberMutationRefusal = (cause) => cause instanceof AnalysisResourceConstraintError && reportsJavaScriptMemberMutationRefusal(cause.reportedLimits);
		reportsJavaScriptMemberMutationRefusal = (limits) => typeof limits?.[JAVASCRIPT_MEMBER_MUTATION_WORK_LIMIT] === "number";
		JavaScriptSemanticWorkMeter = class {
			allowance;
			#aliasStates;
			constructor(allowance = DEFAULT_JAVASCRIPT_MEMBER_MUTATION_ALLOWANCE) {
				this.allowance = allowance;
				this.#aliasStates = new Budget(allowance.aliasStates);
			}
			charge(units = 1) {
				this.#aliasStates.charge(units, () => javaScriptMemberMutationRefusal("analyze_javascript_semantics", this.allowance));
			}
		};
	})))();
}

export { DEFAULT_JAVASCRIPT_MEMBER_MUTATION_ALLOWANCE, JAVASCRIPT_MEMBER_MUTATION_ALIAS_STATES_ENVIRONMENT, JavaScriptSemanticWorkMeter, init_javascriptSemanticWorkAllowance, isJavaScriptMemberMutationRefusal, javaScriptMemberMutationAllowanceField, javaScriptMemberMutationAllowanceSchema, javaScriptMemberMutationRefusal, javaScriptRefusedPhaseSchema, reportsJavaScriptMemberMutationRefusal };