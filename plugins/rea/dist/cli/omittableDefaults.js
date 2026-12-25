import { z } from "zod";
import { cliCommands } from "./commandRegistry.js";
const INPUT_GROUPS = ["args", "options"];
export const presentOmittableDefaults = (cli) => {
    for (const { definition } of cliCommands(cli))
        presentInputs(definition);
};
const presentInputs = (command) => {
    for (const group of INPUT_GROUPS) {
        const schema = command[group];
        if (schema instanceof z.ZodObject)
            command[group] = withOmittableDefaults(schema);
    }
};
const withOmittableDefaults = (schema) => {
    const omittable = Object.entries(schema.shape).filter(([, field]) => fillsOmission(field));
    if (omittable.length === 0)
        return schema;
    const metadata = schema.meta();
    const result = schema.safeExtend(Object.fromEntries(omittable.map(([key, field]) => [key, optionalWithMetadata(field)])));
    return metadata === undefined ? result : result.meta(metadata);
};
const fillsOmission = (field) => field._zod.optout === undefined &&
    field._zod.optin !== undefined &&
    field.safeParse(undefined).success;
const optionalWithMetadata = (field) => {
    const metadata = field.meta();
    return metadata === undefined
        ? field.optional()
        : field.optional().meta(metadata);
};
