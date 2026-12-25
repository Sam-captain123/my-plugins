import { isAbsolute } from "node:path";
import { ConfigurationError } from "../domain/configurationErrors.js";
import { err, ok } from "../domain/result.js";
import { parseEnvironmentValues } from "./environment.js";
export const USER_CONFIG_FILE_NAME = "rea.json";
export const PERSISTED_SETTINGS = [
    "GHIDRA_INSTALL_DIR",
    "JAVA_HOME",
    "REA_IDA_MCP_CONFIG",
    "REA_JADX_MCP_JAR",
    "REA_GHIDRA_NATIVEAOT_JAR",
    "REA_ILSPY_CMD_PATH",
    "HOPPER_LAUNCHER_PATH",
    "REA_WABT_BIN_DIRECTORY",
    "REA_KUNA_COMMAND",
];
const PROVIDER_OWNED_ABSOLUTE_SETTINGS = [
    "REA_JADX_MCP_JAR",
    "REA_WABT_BIN_DIRECTORY",
    "REA_KUNA_COMMAND",
];
export const parseUserConfig = (raw) => {
    if (raw === null || typeof raw !== "object" || Array.isArray(raw)) {
        return err(new ConfigurationError("Invalid REA user configuration", {
            settings: [
                {
                    setting: USER_CONFIG_FILE_NAME,
                    constraint: "must be a JSON object of provider settings",
                },
            ],
        }));
    }
    const settings = [];
    const parsed = {};
    for (const [key, value] of Object.entries(raw)) {
        if (!PERSISTED_SETTINGS.includes(key)) {
            settings.push({
                setting: key,
                constraint: "is not a persistable REA setting; supported: " +
                    PERSISTED_SETTINGS.join(", "),
            });
            continue;
        }
        if (typeof value !== "string" || value.length === 0) {
            settings.push({
                setting: key,
                constraint: "must be a non-empty string",
            });
            continue;
        }
        parsed[key] = value;
    }
    if (settings.length > 0) {
        return err(new ConfigurationError("Invalid REA user configuration", { settings }));
    }
    const native = parseEnvironmentValues(parsed);
    if (!native.ok)
        return native;
    const relative = PROVIDER_OWNED_ABSOLUTE_SETTINGS.filter((setting) => {
        const value = parsed[setting];
        return value !== undefined && !isAbsolute(value);
    });
    if (relative.length > 0)
        return err(new ConfigurationError("Invalid REA user configuration", {
            settings: relative.map((setting) => ({
                setting,
                constraint: "must be absolute",
            })),
        }));
    return ok(parsed);
};
export const applyUserConfigurationDefaults = (environment, defaults) => {
    const savedDefaults = new Set();
    const merged = { ...environment };
    for (const [key, value] of Object.entries(defaults)) {
        if (merged[key] !== undefined)
            continue;
        merged[key] = value;
        savedDefaults.add(key);
    }
    return {
        environment: savedDefaults.size === 0 ? environment : Object.freeze(merged),
        savedDefaults,
    };
};
export const parseUserConfigText = (contents) => {
    let raw;
    try {
        raw = JSON.parse(contents);
    }
    catch (cause) {
        return err(new ConfigurationError("Invalid REA user configuration", {
            cause,
            settings: [
                {
                    setting: USER_CONFIG_FILE_NAME,
                    constraint: "must be valid JSON",
                },
            ],
        }));
    }
    return parseUserConfig(raw);
};
