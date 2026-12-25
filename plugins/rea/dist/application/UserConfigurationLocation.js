import { homeDirectoryFromEnvironment, selectedHomeDirectorySettings, } from "../config/homeDirectory.js";
import { USER_CONFIG_FILE_NAME } from "../config/userConfig.js";
import { mergeEnvironmentOverrides } from "../process/snapshotEnvironment.js";
import { appendCallerPath, isQualifiedCallerPath, } from "../filesystem/callerPath.js";
const defaultConfigHome = (environment, platform) => appendCallerPath(homeDirectoryFromEnvironment(environment, platform), ".config", platform);
const selectedConfigHome = (environment, platform) => {
    const xdg = environment.XDG_CONFIG_HOME;
    return xdg !== undefined && isQualifiedCallerPath(xdg, platform)
        ? xdg
        : undefined;
};
const configFileAt = (root, platform) => appendCallerPath(appendCallerPath(root, "rea", platform), USER_CONFIG_FILE_NAME, platform);
export const userConfigFilePath = (environment, platform) => configFileAt(selectedConfigHome(environment, platform) ??
    defaultConfigHome(environment, platform), platform);
export const userConfigLocationSettings = (environment, platform) => {
    return new Set([
        "XDG_CONFIG_HOME",
        ...(selectedConfigHome(environment, platform) === undefined
            ? selectedHomeDirectorySettings(platform, environment)
            : []),
    ]);
};
export const userConfigRegistrationFallback = (environment, platform) => {
    const selected = selectedConfigHome(environment, platform);
    return selected === undefined ||
        configFileAt(selected, platform) ===
            configFileAt(defaultConfigHome(environment, platform), platform)
        ? {}
        : { XDG_CONFIG_HOME: selected };
};
export const registrationEnvironmentProposal = (proposed) => {
    if (!Object.hasOwn(proposed, "XDG_CONFIG_HOME"))
        return { overrides: proposed };
    const { XDG_CONFIG_HOME: configHomeFallback, ...overrides } = proposed;
    return configHomeFallback === undefined
        ? { overrides }
        : { configHomeFallback, overrides };
};
export const mergeRegistrationEnvironment = (existing, proposed, platform) => {
    const { configHomeFallback, overrides } = registrationEnvironmentProposal(proposed);
    const values = mergeEnvironmentOverrides(existing, overrides, platform);
    if (configHomeFallback === undefined ||
        Object.keys(values).some((name) => (platform === "win32" ? name.toUpperCase() : name) ===
            "XDG_CONFIG_HOME"))
        return { values };
    return {
        values: { ...values, XDG_CONFIG_HOME: configHomeFallback },
        configHomeFallbackApplied: true,
    };
};
