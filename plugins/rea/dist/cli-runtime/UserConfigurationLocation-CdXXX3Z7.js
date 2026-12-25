import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { isAbsolute } from "node:path";
import { ConfigurationError, init_configurationErrors } from "./cliOutput-BEhRRYpR.js";
import { appendCallerPath, init_callerPath, isQualifiedCallerPath } from "./peSectionHeader-DEa34S86.js";
import { err, init_result, ok } from "./cliBuiltinArguments-0yBMiUKC.js";
import { init_snapshotEnvironment, mergeEnvironmentOverrides } from "./snapshotEnvironment-B12-ZiB4.js";
import { homeDirectoryFromEnvironment, init_homeDirectory, selectedHomeDirectorySettings } from "./homeDirectory-BFgwZQCn.js";
import { init_environment, parseEnvironmentValues } from "./environment-BwK0OwyI.js";

// dist/config/userConfig.js
var USER_CONFIG_FILE_NAME, PERSISTED_SETTINGS, PROVIDER_OWNED_ABSOLUTE_SETTINGS, parseUserConfig, applyUserConfigurationDefaults, parseUserConfigText;
function init_userConfig() {
	return (init_userConfig = __esmMin((() => {
		init_configurationErrors();
		init_result();
		init_environment();
		USER_CONFIG_FILE_NAME = "rea.json";
		PERSISTED_SETTINGS = [
			"GHIDRA_INSTALL_DIR",
			"JAVA_HOME",
			"REA_IDA_MCP_CONFIG",
			"REA_JADX_MCP_JAR",
			"REA_GHIDRA_NATIVEAOT_JAR",
			"REA_ILSPY_CMD_PATH",
			"HOPPER_LAUNCHER_PATH",
			"REA_WABT_BIN_DIRECTORY",
			"REA_KUNA_COMMAND"
		];
		PROVIDER_OWNED_ABSOLUTE_SETTINGS = [
			"REA_JADX_MCP_JAR",
			"REA_WABT_BIN_DIRECTORY",
			"REA_KUNA_COMMAND"
		];
		parseUserConfig = (raw) => {
			if (raw === null || typeof raw !== "object" || Array.isArray(raw)) {
				return err(new ConfigurationError("Invalid REA user configuration", { settings: [{
					setting: USER_CONFIG_FILE_NAME,
					constraint: "must be a JSON object of provider settings"
				}] }));
			}
			const settings = [];
			const parsed = {};
			for (const [key, value] of Object.entries(raw)) {
				if (!PERSISTED_SETTINGS.includes(key)) {
					settings.push({
						setting: key,
						constraint: "is not a persistable REA setting; supported: " + PERSISTED_SETTINGS.join(", ")
					});
					continue;
				}
				if (typeof value !== "string" || value.length === 0) {
					settings.push({
						setting: key,
						constraint: "must be a non-empty string"
					});
					continue;
				}
				parsed[key] = value;
			}
			if (settings.length > 0) {
				return err(new ConfigurationError("Invalid REA user configuration", { settings }));
			}
			const native = parseEnvironmentValues(parsed);
			if (!native.ok) return native;
			const relative = PROVIDER_OWNED_ABSOLUTE_SETTINGS.filter((setting) => {
				const value = parsed[setting];
				return value !== undefined && !isAbsolute(value);
			});
			if (relative.length > 0) return err(new ConfigurationError("Invalid REA user configuration", { settings: relative.map((setting) => ({
				setting,
				constraint: "must be absolute"
			})) }));
			return ok(parsed);
		};
		applyUserConfigurationDefaults = (environment, defaults) => {
			const savedDefaults = new Set();
			const merged = { ...environment };
			for (const [key, value] of Object.entries(defaults)) {
				if (merged[key] !== undefined) continue;
				merged[key] = value;
				savedDefaults.add(key);
			}
			return {
				environment: savedDefaults.size === 0 ? environment : Object.freeze(merged),
				savedDefaults
			};
		};
		parseUserConfigText = (contents) => {
			let raw;
			try {
				raw = JSON.parse(contents);
			} catch (cause) {
				return err(new ConfigurationError("Invalid REA user configuration", {
					cause,
					settings: [{
						setting: USER_CONFIG_FILE_NAME,
						constraint: "must be valid JSON"
					}]
				}));
			}
			return parseUserConfig(raw);
		};
	})))();
}

// dist/application/UserConfigurationLocation.js
var defaultConfigHome, selectedConfigHome, configFileAt, userConfigFilePath, userConfigLocationSettings, userConfigRegistrationFallback, registrationEnvironmentProposal, mergeRegistrationEnvironment;
function init_UserConfigurationLocation() {
	return (init_UserConfigurationLocation = __esmMin((() => {
		init_homeDirectory();
		init_userConfig();
		init_snapshotEnvironment();
		init_callerPath();
		defaultConfigHome = (environment, platform) => appendCallerPath(homeDirectoryFromEnvironment(environment, platform), ".config", platform);
		selectedConfigHome = (environment, platform) => {
			const xdg = environment.XDG_CONFIG_HOME;
			return xdg !== undefined && isQualifiedCallerPath(xdg, platform) ? xdg : undefined;
		};
		configFileAt = (root, platform) => appendCallerPath(appendCallerPath(root, "rea", platform), USER_CONFIG_FILE_NAME, platform);
		userConfigFilePath = (environment, platform) => configFileAt(selectedConfigHome(environment, platform) ?? defaultConfigHome(environment, platform), platform);
		userConfigLocationSettings = (environment, platform) => {
			return new Set(["XDG_CONFIG_HOME", ...selectedConfigHome(environment, platform) === undefined ? selectedHomeDirectorySettings(platform, environment) : []]);
		};
		userConfigRegistrationFallback = (environment, platform) => {
			const selected = selectedConfigHome(environment, platform);
			return selected === undefined || configFileAt(selected, platform) === configFileAt(defaultConfigHome(environment, platform), platform) ? {} : { XDG_CONFIG_HOME: selected };
		};
		registrationEnvironmentProposal = (proposed) => {
			if (!Object.hasOwn(proposed, "XDG_CONFIG_HOME")) return { overrides: proposed };
			const { XDG_CONFIG_HOME: configHomeFallback, ...overrides } = proposed;
			return configHomeFallback === undefined ? { overrides } : {
				configHomeFallback,
				overrides
			};
		};
		mergeRegistrationEnvironment = (existing, proposed, platform) => {
			const { configHomeFallback, overrides } = registrationEnvironmentProposal(proposed);
			const values = mergeEnvironmentOverrides(existing, overrides, platform);
			if (configHomeFallback === undefined || Object.keys(values).some((name) => (platform === "win32" ? name.toUpperCase() : name) === "XDG_CONFIG_HOME")) return { values };
			return {
				values: {
					...values,
					XDG_CONFIG_HOME: configHomeFallback
				},
				configHomeFallbackApplied: true
			};
		};
	})))();
}

export { PERSISTED_SETTINGS, applyUserConfigurationDefaults, init_UserConfigurationLocation, init_userConfig, mergeRegistrationEnvironment, parseUserConfig, parseUserConfigText, registrationEnvironmentProposal, userConfigFilePath, userConfigLocationSettings, userConfigRegistrationFallback };