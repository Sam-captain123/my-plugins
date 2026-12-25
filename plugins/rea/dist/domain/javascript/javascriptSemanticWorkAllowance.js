import { z } from "zod";
import { Budget } from "../budget.js";
import { AnalysisResourceConstraintError } from "../analysisErrorCore.js";
import { DEFAULT_JAVASCRIPT_MEMBER_MUTATION_ALIAS_STATES, MAXIMUM_JAVASCRIPT_MEMBER_MUTATION_ALIAS_STATES, } from "../analysisResourceLimits.js";
import { analysisSettingLimit } from "../analysisSettingDefinitions.js";
/** Launch seed for CLI and future REA processes. */
export const JAVASCRIPT_MEMBER_MUTATION_ALIAS_STATES_ENVIRONMENT = "REA_JAVASCRIPT_MEMBER_MUTATION_ALIAS_STATES";
/** Reported-limit key that names this allowance across worker boundaries. */
export const JAVASCRIPT_MEMBER_MUTATION_WORK_LIMIT = "javascript_member_mutation_alias_state_limit";
/**
 * The analysis phase a work allowance refused. Facts that depend on it were
 * not examined; syntax facts gathered before it remain.
 */
export const javaScriptRefusedPhaseSchema = z.literal("member-mutations");
export const DEFAULT_JAVASCRIPT_MEMBER_MUTATION_ALLOWANCE = {
    aliasStates: DEFAULT_JAVASCRIPT_MEMBER_MUTATION_ALIAS_STATES,
    source: "default",
};
/** Worker request field: the parent's resolved allowance for one source. */
export const javaScriptMemberMutationAllowanceSchema = z.strictObject({
    alias_states: z
        .int()
        .min(1)
        .max(MAXIMUM_JAVASCRIPT_MEMBER_MUTATION_ALIAS_STATES),
    source: z.enum(["default", "setting", "runtime", "request"]),
});
/** Encode an allowance for a worker request. */
export const javaScriptMemberMutationAllowanceField = (allowance) => ({
    alias_states: allowance.aliasStates,
    source: allowance.source,
});
/** Decode the allowance a worker request carries. */
export const javaScriptMemberMutationAllowanceFromField = (field) => ({
    aliasStates: field.alias_states,
    source: field.source,
});
/**
 * The refusal for a source whose member-mutation phase exceeded the allowance.
 * Worker parents rebuild it from the allowance they sent, so every adapter
 * reports the same setting, value and recovery.
 */
export const javaScriptMemberMutationRefusal = (operation, allowance, limits = {}, capturedOutput) => {
    return new AnalysisResourceConstraintError(operation, "cpu", `JavaScript member-mutation analysis scheduled more than ${String(allowance.aliasStates)} alias states for one source`, {
        ...limits,
        [JAVASCRIPT_MEMBER_MUTATION_WORK_LIMIT]: allowance.aliasStates,
    }, {
        retryable: false,
        limit: analysisSettingLimit("javascript.member_mutation_alias_states", allowance.aliasStates, allowance.source),
        ...(capturedOutput === undefined ? {} : { capturedOutput }),
    });
};
/** Whether a thrown value is this allowance's refusal. */
export const isJavaScriptMemberMutationRefusal = (cause) => cause instanceof AnalysisResourceConstraintError &&
    reportsJavaScriptMemberMutationRefusal(cause.reportedLimits);
/** Whether a worker reported this allowance as the limit it reached. */
export const reportsJavaScriptMemberMutationRefusal = (limits) => typeof limits?.[JAVASCRIPT_MEMBER_MUTATION_WORK_LIMIT] === "number";
/**
 * Work meter for one analysis phase. Charging past the allowance refuses the
 * phase before its retained state can exhaust the worker heap; a partial
 * mutation index would let later reads keep stale values.
 */
export class JavaScriptSemanticWorkMeter {
    allowance;
    #aliasStates;
    constructor(allowance = DEFAULT_JAVASCRIPT_MEMBER_MUTATION_ALLOWANCE) {
        this.allowance = allowance;
        this.#aliasStates = new Budget(allowance.aliasStates);
    }
    charge(units = 1) {
        this.#aliasStates.charge(units, () => javaScriptMemberMutationRefusal("analyze_javascript_semantics", this.allowance));
    }
}
