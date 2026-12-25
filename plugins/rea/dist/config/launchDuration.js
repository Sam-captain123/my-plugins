import { ConfigurationError } from "../domain/configurationErrors.js";
import { err, ok } from "../domain/result.js";
import { positiveDecimalIntegerSchema } from "../domain/positiveDecimalInteger.js";
export const createLaunchDurationParser = (setting, minimum, maximum, defaultMs, defaultValue, fromMilliseconds) => {
    const constraint = `${setting} must be a decimal integer from ${String(minimum)} to ${String(maximum)} ms; the default is ${String(defaultMs)} ms`;
    const schema = positiveDecimalIntegerSchema(minimum, maximum, constraint);
    return (value) => {
        if (value === undefined)
            return ok(defaultValue);
        const parsed = schema.safeParse(value);
        return parsed.success
            ? ok(fromMilliseconds(parsed.data))
            : err(new ConfigurationError(`Invalid ${setting}`, {
                cause: parsed.error,
                settings: [{ setting, constraint }],
                remediationAction: `Set ${setting} to a decimal integer from ${String(minimum)} to ${String(maximum)} ms, or unset it for the ${String(defaultMs)} ms default, in the environment that starts REA, then restart REA. update_analysis_settings does not change it.`,
            }));
    };
};
