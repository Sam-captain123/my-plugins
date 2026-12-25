import { ConfigurationError } from "../domain/configurationErrors.js";
import { err, ok } from "../domain/result.js";
export const optionalSettingParser = (setting, schema, constraint) => (value) => {
    if (value === undefined)
        return ok(undefined);
    const parsed = schema.safeParse(value);
    return parsed.success
        ? ok(parsed.data)
        : err(new ConfigurationError(constraint, {
            settings: [{ setting, constraint }],
        }));
};
export const defaultedNumberSettingParser = (setting, schema, constraint, fallback, fromSetting) => {
    const parse = optionalSettingParser(setting, schema, constraint);
    return (value) => {
        const parsed = parse(value);
        if (!parsed.ok)
            return parsed;
        return ok(parsed.value === undefined ? fallback : fromSetting(parsed.value));
    };
};
