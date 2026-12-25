import { ConfigurationError } from "../domain/configurationErrors.js";
import { err, ok } from "../domain/result.js";
import { clientConfigurationRecordSchema } from "./ClientConfigurationValues.js";
export const clientRegistrationSource = (value, profile) => {
    const parsed = clientConfigurationRecordSchema.safeParse(value);
    if (!parsed.success)
        return { source: undefined, connection: undefined, nested: false };
    if (profile?.connection.kind === "cline") {
        const transport = clientConfigurationRecordSchema.safeParse(parsed.data.transport);
        if (transport.success)
            return { source: parsed.data, connection: transport.data, nested: true };
    }
    return { source: parsed.data, connection: parsed.data, nested: false };
};
export const gooseEnvironmentField = (connection) => {
    if (connection === undefined || !Object.hasOwn(connection, "env"))
        return ok("envs");
    if (Object.hasOwn(connection, "envs"))
        return err(new ConfigurationError("Goose environment is ambiguous: keep only envs or its env alias, not both.", {
            settings: [
                {
                    setting: "envs",
                    constraint: "env and envs declare the same native field",
                },
            ],
        }));
    return ok("env");
};
