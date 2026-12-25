import { analysisSettingDefinition } from "./analysisSettingDefinitions.js";
import { currentAnalysisRefusalSpelling } from "./analysisRefusalSpelling.js";
import { fixedAllowanceRemediation, } from "./fixedAllowanceRemediation.js";
const fieldName = (field) => field.map(String).join(".");
const UNCHANGED = "Repeating the unchanged request is not expected to succeed.";
const budgetControl = (budget) => "control_kind" in budget
    ? budget.parameter
    : (budget.parameter ?? budget.setting);
const adjustableBudgetFacts = (operation, budget) => ({
    kind: "adjustable_budget",
    operation,
    control: budgetControl(budget),
    ...("control_kind" in budget
        ? {}
        : {
            setting: budget.setting,
            ...(budget.source === undefined ? {} : { source: budget.source }),
        }),
    effective_value: budget.effective_value,
    unit: budget.unit,
    range: { minimum: budget.minimum, maximum: budget.maximum },
    ...("default_value" in budget ? { default_value: budget.default_value } : {}),
    ...(budget.required_value === undefined
        ? {}
        : { required_value: budget.required_value }),
});
const settingRoute = (setting, callerLifetime) => {
    const { environment, updateMode } = analysisSettingDefinition(setting);
    if (callerLifetime === "invocation")
        return environment === undefined
            ? undefined
            : {
                alone: `Set ${environment} for the next invocation`,
                after: `To raise it for later invocations, set ${environment} in the environment that starts them.`,
            };
    if (updateMode === "runtime")
        return {
            alone: `Raise ${setting} with update_analysis_settings`,
            after: `To raise it for this session, set ${setting} with update_analysis_settings.`,
        };
    const seed = environment ?? setting;
    return {
        alone: `Set ${seed} in the environment that starts REA, then restart REA`,
        after: `To raise it for later calls, set ${seed} in the environment that starts REA, then restart REA.`,
    };
};
const quantity = (value, unit) => (unit === "count" ? String(value) : `${String(value)} ${unit}`);
const adjustableBudgetRemediation = (facts, projectedLifetime) => {
    const spelling = currentAnalysisRefusalSpelling();
    const callerLifetime = spelling.callerLifetime ?? projectedLifetime;
    const { operation, control, setting, source, unit, range: { minimum, maximum }, effective_value: value, required_value: required, } = facts;
    const range = quantity(`${String(minimum)}..${String(maximum)}`, unit);
    const spelledControl = setting !== undefined && control === setting
        ? control
        : spelling.control(control, operation);
    const effective = value === null
        ? `The effective ${control} value is unknown`
        : `${operation} reached its ${control} budget of ${quantity(value, unit)}${source === undefined ? "" : ` (source ${source})`}`;
    if (value !== null && value >= maximum)
        return `${effective}. ${spelledControl} is already at its maximum (${range}); narrow the request or select a smaller input. ${UNCHANGED}`;
    if (required !== undefined && required > maximum)
        return `${effective}. The request requires ${quantity(required, unit)}, above the ${spelledControl} maximum (${range}); narrow the request or select a smaller input. ${UNCHANGED}`;
    const atLeast = required === undefined ? "" : `at least ${quantity(required, unit)}; `;
    const bounds = `(${atLeast}range ${range}), then retry.`;
    const route = setting === undefined ? undefined : settingRoute(setting, callerLifetime);
    if (setting !== undefined && control === setting)
        return `${effective}. ${route?.alone ?? `Set ${setting} for the next invocation`} ${bounds}`;
    const perCall = `${effective}. Pass a larger ${spelledControl} on ${spelling.call(operation)} ${bounds}`;
    return route === undefined ? perCall : `${perCall} ${route.after}`;
};
export const analysisRefusalRemediation = (refusal, callerLifetime = "continuing") => {
    switch (refusal.kind) {
        case "fixed_ceiling": {
            const { ceiling } = refusal;
            const base = fixedAllowanceRemediation(ceiling.name, ceiling.kind);
            const value = ceiling.limit === undefined || ceiling.unit === undefined
                ? ""
                : ` The allowance is ${String(ceiling.limit)} ${ceiling.unit}; this release has no runtime override.`;
            return ceiling.narrowing === undefined
                ? `${base}${value}`
                : `${base}${value} ${ceiling.narrowing}`;
        }
        case "adjustable_budget": {
            const facts = adjustableBudgetFacts(refusal.operation, refusal.budget);
            const recovery = adjustableBudgetRemediation(facts, callerLifetime);
            const context = facts.setting === undefined
                ? undefined
                : analysisSettingDefinition(facts.setting).budgetRecoveryContext;
            return context === undefined ? recovery : `${recovery} ${context}`;
        }
        case "host_capacity": {
            const { capacity } = refusal;
            const lifetime = currentAnalysisRefusalSpelling().callerLifetime ?? callerLifetime;
            const route = lifetime === "invocation"
                ? "Start the next REA invocation"
                : "Restart REA";
            return `${refusal.operation} needs ${String(capacity.requiredBytes)} wire bytes, above the host allowance of ${String(capacity.effectiveBytes)} bytes (source ${capacity.derivation.source}: ${String(capacity.derivation.observedBytes)} bytes divided among ${String(capacity.derivation.simultaneousCopies)} simultaneous copies). ${route} with a larger Node --max-old-space-size and retry when the resulting allowance covers the answer. ${UNCHANGED}`;
        }
        case "ambiguous_selector": {
            const { field, candidates } = refusal.selector;
            return `Set ${fieldName(field)} to exactly one of the ${String(candidates.length)} candidates in details.refusal.candidates, then retry ${refusal.operation}. ${UNCHANGED}`;
        }
    }
};
export const analysisRefusalMessage = (refusal) => refusal.kind === "ambiguous_selector"
    ? `${fieldName(refusal.selector.field)} matches ${String(refusal.selector.candidates.length)} candidates; ${refusal.operation} needs exactly one.`
    : undefined;
export const analysisRefusalDetails = (refusal) => {
    switch (refusal.kind) {
        case "fixed_ceiling": {
            const { ceiling } = refusal;
            return {
                kind: refusal.kind,
                operation: refusal.operation,
                allowance: ceiling.name,
                allowance_kind: ceiling.kind,
                ...(ceiling.limit === undefined ? {} : { limit: ceiling.limit }),
                ...(ceiling.unit === undefined ? {} : { unit: ceiling.unit }),
                ...(ceiling.narrowing === undefined
                    ? {}
                    : { narrowing: ceiling.narrowing }),
            };
        }
        case "adjustable_budget":
            return adjustableBudgetFacts(refusal.operation, refusal.budget);
        case "host_capacity":
            return {
                kind: refusal.kind,
                operation: refusal.operation,
                effective_value: refusal.capacity.effectiveBytes,
                required_value: refusal.capacity.requiredBytes,
                unit: "bytes",
                derivation: {
                    source: refusal.capacity.derivation.source,
                    observed_bytes: refusal.capacity.derivation.observedBytes,
                    simultaneous_copies: refusal.capacity.derivation.simultaneousCopies,
                },
                recovery: refusal.capacity.recovery,
                applies_at: "next_startup",
            };
        case "ambiguous_selector":
            return {
                kind: refusal.kind,
                operation: refusal.operation,
                field: [...refusal.selector.field],
                candidates: [...refusal.selector.candidates],
            };
    }
};
