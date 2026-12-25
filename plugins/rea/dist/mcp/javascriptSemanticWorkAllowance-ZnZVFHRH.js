import { t as __esmMin } from "./rolldown-runtime-2uK-DVrA.js";
import { z } from "zod";
import { _ as init_analysisErrorCore, l as AnalysisResourceConstraintError } from "./analysisErrorCore-b9O9_YS5.js";
import { I as analysisSettingLimit, R as init_analysisSettingDefinitions } from "./appleBundleTypes-uuQCYmRH.js";
import { i as init_budget, r as Budget } from "./errorMessage-B_Z4p8KG.js";
import { K as MAXIMUM_JAVASCRIPT_MEMBER_MUTATION_ALIAS_STATES, lt as init_analysisResourceLimits, x as DEFAULT_JAVASCRIPT_MEMBER_MUTATION_ALIAS_STATES } from "./analysisResourceLimits-8c5xlWq0.js";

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

export { isJavaScriptMemberMutationRefusal as a, javaScriptMemberMutationRefusal as c, init_javascriptSemanticWorkAllowance as i, javaScriptRefusedPhaseSchema as l, JAVASCRIPT_MEMBER_MUTATION_ALIAS_STATES_ENVIRONMENT as n, javaScriptMemberMutationAllowanceField as o, JavaScriptSemanticWorkMeter as r, javaScriptMemberMutationAllowanceSchema as s, DEFAULT_JAVASCRIPT_MEMBER_MUTATION_ALLOWANCE as t, reportsJavaScriptMemberMutationRefusal as u };