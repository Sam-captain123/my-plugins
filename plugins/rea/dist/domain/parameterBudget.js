import { z } from "zod";
/** The integer schema of a per-call budget, defaulting when omitted. */
export const parameterBudgetSchema = (budget) => z
    .number()
    .int()
    .min(budget.minimum)
    .max(budget.maximum)
    .default(budget.default_value);
/**
 * The per-call control that stopped an operation, named by its contract
 * field; each adapter names the option that sets it. The structured
 * control can carry a numeric requirement when the parser reports one.
 */
export const parameterBudgetLimit = (parameter, budget, effectiveValue, requiredValue) => ({
    control_kind: "parameter",
    parameter,
    effective_value: effectiveValue,
    unit: budget.unit,
    minimum: budget.minimum,
    maximum: budget.maximum,
    default_value: budget.default_value,
    applies_at: "next_call",
    ...(typeof requiredValue === "number"
        ? { required_value: requiredValue }
        : {}),
});
/** Bind a reader's parameter names to the bounds its input schema uses. */
export const parameterBudgetLimitFor = (budgets) => (parameter, effectiveValue, requiredValue) => parameterBudgetLimit(parameter, budgets[parameter], effectiveValue, requiredValue);
/** Bind budget defaults, preserving every explicit selection. */
export const parameterBudgetDefaultsFor = (budgets) => (selected) => {
    const resolved = {};
    for (const key of Object.keys(budgets))
        resolved[key] = selected?.[key] ?? budgets[key].default_value;
    return resolved;
};
