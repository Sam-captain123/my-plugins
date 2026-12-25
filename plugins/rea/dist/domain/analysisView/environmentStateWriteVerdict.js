import { at, isObject, } from "./environmentStateRules.js";
import { laterItemFields } from "./environmentStateWriteApply.js";
const renders = (plan, input) => {
    const { response } = plan;
    if ((plan.effect !== "update" && plan.effect !== "delete") ||
        response?.shape !== "entity")
        return true;
    const shown = input.io.withBody(response.ordinal, (body) => {
        const object = body === undefined ? undefined : at(body, response.pointer ?? "");
        return isObject(object) ? Object.keys(object) : undefined;
    });
    const written = new Set(plan.effect === "update"
        ? plan.rules.flatMap((rule) => rule.rule === "increment" ? [] : [rule.field])
        : []);
    const later = laterItemFields(input.views.values(), input.entities, plan.target);
    return (shown === undefined ||
        input.entities.some((entity) => entity.type === plan.target &&
            shown.every((field) => Object.hasOwn(entity.fields, field) ||
                written.has(field) ||
                later.has(field))));
};
const steady = (plan, draft) => {
    if (plan.address?.by !== "action")
        return true;
    const set = plan.rules.flatMap((rule) => rule.rule === "set" ? [rule.field] : []);
    return ((set.length > 0 || plan.rules.some((rule) => rule.rule === "toggle")) &&
        set.every((field) => draft.steady.has(field)));
};
const unstamped = (plan, draft) => [...draft.unstamped].some((field) => !plan.rules.some((rule) => rule.field === field));
export const writeVerdict = (draft, input) => {
    const plan = draft.plan;
    if (plan.reason === null) {
        if (draft.calls === 0)
            plan.reason = "no-call";
        else if (draft.contradictedBy !== undefined) {
            plan.reason = "contradicted";
            plan.contradicted_by = draft.contradictedBy;
        }
        else if (draft.sideEffect)
            plan.reason = "side-effect";
        else if (draft.confirmed.length === 0 ||
            !steady(plan, draft) ||
            unstamped(plan, draft))
            plan.reason = "unconfirmed";
        else if (!renders(plan, input))
            plan.reason = "incomplete-entities";
    }
    plan.served = plan.reason === null;
    plan.checked_record_ordinals = [...new Set(draft.confirmed)];
    return { ...plan };
};
