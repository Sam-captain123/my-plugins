import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { ConfigurationError, HOST_PLATFORM, PRODUCT_IDENTITY, appendAll, errorMessage, init_HostPlatform, init_appendAll, init_configurationErrors, init_errorMessage, init_identity, init_isRecord, isRecord } from "./cliOutput-BEhRRYpR.js";
import { err, init_result, ok } from "./cliBuiltinArguments-0yBMiUKC.js";
import { canonicalCallerPath, init_canonicalCallerPath } from "./canonicalCallerPath-DtKFQNCt.js";
import { currentClientRegistrationCommand, init_ClientRegistrationIdentity } from "./commandSuggestion-Bvphe50D.js";
import { init_ClientConfigPath, isEnoentError } from "./ClientConfigPath-B2n9f_yC.js";
import { init_processArgument, processArgumentSchema } from "./processArgument-D5PYqbBD.js";
import { clientConfigurationRecordSchema, clientConfigurationValuesEqual, clientRegistrationEntry, clientRegistrationSource, currentUpperLayers, effectiveClientServer, geminiServerPolicyBlock, init_ClientConfigurationDocument, init_ClientConfigurationFiles, init_ClientConfigurationValues, init_ClientRegistrationSource, inlineCaution, launchedRegistrationEntry, parseGeminiMcpPolicy, readConfigurationFile, readConfigurationText } from "./SupportedClients-BTHVTir8.js";
import { init_jsonRecord, jsonRecordSchema } from "./jsonRecord-4CToUmNb.js";
import { clientRegistrationSourceFacts, init_ClientRegistration, parseClientRegistrationLauncher } from "./ClientRegistration-BQbv3Rjm.js";
import { dirname, posix, resolve, win32 } from "node:path";
import { z } from "zod";
import { realpath, stat } from "node:fs/promises";
import { parse, stripComments } from "jsonc-parser";

// dist/application/ClaudeCodeMcpPolicy.js
var key$1, readClaudeCodeMcpPolicy, claudeCodeMcpBlock;
function init_ClaudeCodeMcpPolicy() {
	return (init_ClaudeCodeMcpPolicy = __esmMin((() => {
		init_result();
		init_identity();
		init_isRecord();
		init_ClientConfigurationFiles();
		key$1 = PRODUCT_IDENTITY.mcpServerKey;
		readClaudeCodeMcpPolicy = async (paths, resources) => {
			if (paths === undefined) return ok({ denied: [] });
			const exclusive = await readConfigurationFile(paths.mcp, "claude_code", resources);
			if (!exclusive.ok) return exclusive;
			if (exclusive.value !== undefined) return ok({
				control: {
					path: paths.mcp,
					reason: `Claude Code manages MCP through ${paths.mcp}. Use that file to inspect the managed server set. REA leaves this file and the shadowed registration alone during setup.`
				},
				denied: []
			});
			const settings = await readConfigurationFile(paths.settings, "claude_code", resources);
			if (!settings.ok) return settings;
			if (settings.value === undefined) return ok({ denied: [] });
			const { managedMcpServers, deniedMcpServers } = settings.value.document;
			const provided = isRecord(managedMcpServers) ? managedMcpServers[key$1] : undefined;
			if (isRecord(provided) && (provided.type === "http" || provided.type === "sse") && typeof provided.url === "string" && provided.url.length > 0) return ok({
				control: {
					path: paths.settings,
					reason: `Claude Code provides the ${key$1} server through managedMcpServers in ${paths.settings}. Inspect that managed entry to see what Claude Code uses.`
				},
				denied: []
			});
			const denied = [];
			if (Array.isArray(deniedMcpServers)) for (const entry of deniedMcpServers) {
				if (!isRecord(entry) || Object.keys(entry).length !== 1) continue;
				if (typeof entry.serverName === "string") denied.push(entry.serverName);
				else if (Array.isArray(entry.serverCommand) && entry.serverCommand.length > 0 && entry.serverCommand.every((arg) => typeof arg === "string" && !arg.includes("${"))) denied.push(entry.serverCommand);
			}
			return ok({
				denied,
				settingsPath: paths.settings
			});
		};
		claudeCodeMcpBlock = (policy, entry) => {
			if (policy.control !== undefined) return policy.control;
			if (policy.settingsPath === undefined) return undefined;
			const command = isRecord(entry) && typeof entry.command === "string" && (entry.args === undefined || Array.isArray(entry.args)) ? [entry.command, ...entry.args ?? []] : undefined;
			const blocked = policy.denied.some((rule) => typeof rule === "string" ? rule === key$1 : command !== undefined && rule.length === command.length && rule.every((arg, index) => arg === command[index]));
			if (!blocked) return undefined;
			return {
				path: policy.settingsPath,
				reason: `Claude Code deniedMcpServers in ${policy.settingsPath} blocks the ${key$1} server. Ask the policy owner to review the matching rule.`
			};
		};
	})))();
}

// dist/application/QwenMcpSettings.js
var key, trustLevels, qwenMcpWorkspacePath, parseQwenTrust, qwenWorkspaceTrusted, exclusionPattern, readQwenWorkspaceLayer, readQwenMcpSettings, qwenMcpRegistrationBlock;
function init_QwenMcpSettings() {
	return (init_QwenMcpSettings = __esmMin((() => {
		init_result();
		init_canonicalCallerPath();
		init_identity();
		init_isRecord();
		init_errorMessage();
		init_ClientConfigurationDocument();
		init_ClientConfigurationFiles();
		key = PRODUCT_IDENTITY.mcpServerKey;
		trustLevels = new Set([
			"TRUST_FOLDER",
			"TRUST_PARENT",
			"DO_NOT_TRUST"
		]);
		qwenMcpWorkspacePath = (directory, platform) => (platform === "win32" ? win32 : posix).join(directory, ".qwen", "settings.json");
		parseQwenTrust = (text) => {
			const errors = [];
			const value = parse(text, errors, { allowTrailingComma: true });
			if (errors.length > 0 || !isRecord(value) || Object.values(value).some((level) => typeof level !== "string" || !trustLevels.has(level))) throw new TypeError("Expected a map of folder trust rules");
			return value;
		};
		qwenWorkspaceTrusted = async (settings, layers, directory, resources) => {
			let enabled = false;
			for (const { document } of layers) {
				const security = document.document.security;
				const trust = isRecord(security) ? security.folderTrust : undefined;
				if (isRecord(trust) && typeof trust.enabled === "boolean") enabled = trust.enabled;
			}
			if (!enabled) return ok(true);
			const trust = await readConfigurationText(settings.trust, resources);
			if (!trust.ok) return trust;
			if (trust.value === undefined) return ok(false);
			const paths = settings.platform === "win32" ? win32 : posix;
			const variants = async (path) => new Set([paths.resolve(path), await realpath(path).then((resolved) => paths.normalize(resolved), () => paths.resolve(path))]);
			try {
				const config = parseQwenTrust(trust.value);
				const locations = await variants(directory);
				let winningDepth = -1;
				let trusted = false;
				for (const [path, level] of Object.entries(config)) {
					const roots = await variants(level === "TRUST_PARENT" ? paths.dirname(path) : path);
					for (const root of roots) {
						const depth = paths.relative(paths.parse(root).root, root).split(paths.sep).filter(Boolean).length;
						for (const location of locations) {
							const relative = paths.relative(root, location);
							if (relative === ".." || relative.startsWith(`..${paths.sep}`) || paths.isAbsolute(relative)) continue;
							if (depth > winningDepth || depth === winningDepth && level === "DO_NOT_TRUST") {
								trusted = level !== "DO_NOT_TRUST";
								winningDepth = depth;
							}
						}
					}
				}
				return ok(trusted);
			} catch (cause) {
				return err({
					kind: "malformed",
					path: settings.trust,
					detail: `Qwen Code folder trust could not be read from ${settings.trust}: ${errorMessage(cause)}`
				});
			}
		};
		exclusionPattern = (pattern) => {
			const expression = pattern.replace(/[.+^${}()|[\]\\]/gu, "\\$&").replaceAll("*", ".*").replaceAll("?", ".");
			return new RegExp(`^${expression}$`, "u").test(key);
		};
		readQwenWorkspaceLayer = async (path, layers, platform, resources) => {
			const pathKey = async (name) => {
				const canonical = await canonicalCallerPath(name);
				return platform === "win32" ? canonical.toLowerCase() : canonical;
			};
			try {
				const projectKey = await pathKey(path);
				const aliases = await Promise.all(layers.map(async (layer) => ({
					layer,
					key: await pathKey(layer.path)
				})));
				const alias = aliases.findLast(({ key }) => key === projectKey);
				if (alias !== undefined) return ok({
					...alias.layer,
					fromWorkspace: true
				});
			} catch (cause) {
				return err({
					kind: "unreadable",
					path,
					scope: "project",
					detail: `Qwen Code workspace settings identity could not be established at ${path}: ${errorMessage(cause)}.`
				});
			}
			const project = await readConfigurationFile(path, "json", resources);
			if (!project.ok) return err({
				...project.error,
				scope: "project"
			});
			return ok(project.value === undefined ? undefined : {
				scope: "project",
				path,
				document: project.value,
				fromWorkspace: true
			});
		};
		readQwenMcpSettings = async (paths, userDocument, projectDirectory, resources) => {
			const defaults = await readConfigurationFile(paths.defaults, "json", resources);
			if (!defaults.ok) return defaults;
			const system = await readConfigurationFile(paths.system, "json", resources);
			if (!system.ok) return system;
			const layer = (scope, path, document) => document === undefined ? [] : [{
				scope,
				path,
				document
			}];
			const lower = [...layer("defaults", paths.defaults, defaults.value), ...layer("user", paths.user, userDocument)];
			const upper = layer("system", paths.system, system.value);
			const ordered = [...lower];
			if (projectDirectory !== undefined) {
				const workspace = await realpath(projectDirectory).catch(() => projectDirectory);
				const home = await realpath(paths.home).catch(() => paths.home);
				const path = qwenMcpWorkspacePath(projectDirectory, paths.platform);
				if (workspace !== home) {
					const trusted = await qwenWorkspaceTrusted(paths, [...lower, ...upper], workspace, resources);
					if (!trusted.ok) return trusted;
					if (trusted.value) {
						const project = await readQwenWorkspaceLayer(path, [...lower, ...upper], paths.platform, resources);
						if (!project.ok) return project;
						if (project.value !== undefined) ordered.push(project.value);
					}
				}
			}
			ordered.push(...upper);
			const selected = ordered.findLast(({ document }) => effectiveClientServer(document, key) !== undefined);
			const exclusion = ordered.findLast(({ document }) => {
				const mcp = document.document.mcp;
				return isRecord(mcp) && Array.isArray(mcp.excluded) && mcp.excluded.some((pattern) => typeof pattern === "string" && exclusionPattern(pattern));
			});
			return ok({
				...selected === undefined ? {} : { selected },
				...exclusion === undefined ? {} : { exclusion }
			});
		};
		qwenMcpRegistrationBlock = (view) => {
			if (view.exclusion !== undefined) return `Qwen Code mcp.excluded blocks ${key} in ${view.exclusion.path}. Ask the configuration owner to review the matching rule.`;
			const selected = view.selected;
			if (selected?.scope === "project") return `Qwen Code selects ${key} from ${selected.path}. Run qwen mcp list in the workspace to check its server approval.`;
			if (selected?.scope === "defaults") return `Qwen Code supplies ${key} through ${selected.path}. To change it, ask the configuration owner to update the defaults or create a user override that retains the settings you need.`;
			if (selected?.scope === "system") return `Qwen Code selects ${key} from the system settings in ${selected.path}. Ask the configuration owner to change that registration.`;
			return undefined;
		};
	})))();
}

// dist/application/OpenCodePolicy.js
var mcpStatements, matches, readOpenCodePolicyBlock;
function init_OpenCodePolicy() {
	return (init_OpenCodePolicy = __esmMin((() => {
		init_appendAll();
		init_identity();
		init_result();
		init_isRecord();
		init_ClientConfigurationFiles();
		mcpStatements = (document, file) => {
			const experimental = isRecord(document.experimental) ? document.experimental.policies : undefined;
			return [experimental, document.policies].flatMap((list) => (Array.isArray(list) ? list : []).flatMap((statement) => {
				if (!isRecord(statement)) return [];
				const { action, resource, effect } = statement;
				if (typeof resource !== "string") return [];
				if (effect !== "allow" && effect !== "deny") return [];
				const named = action === "mcp.use" ? resource : action === "integration.use" && resource.startsWith("mcp:") ? resource.slice("mcp:".length) : undefined;
				return named === undefined ? [] : [{
					resource: named,
					effect,
					file
				}];
			}));
		};
		matches = (pattern, name, platform) => {
			if (platform === "win32") {
				pattern = pattern.toLowerCase();
				name = name.toLowerCase();
			}
			const positions = new Uint8Array(name.length + 1);
			positions[0] = 1;
			for (let offset = 0; offset < pattern.length; offset++) {
				const character = pattern[offset] === "\\" ? "/" : pattern[offset];
				if (character === "*") {
					for (let index = 1; index < positions.length; index++) if (positions[index - 1] === 1) positions[index] = 1;
					continue;
				}
				for (let index = name.length; index > 0; index--) positions[index] = positions[index - 1] === 1 && (character === "?" || character === name[index - 1]) ? 1 : 0;
				positions[0] = 0;
			}
			return positions[name.length] === 1;
		};
		readOpenCodePolicyBlock = async (client, platform, resources) => {
			const statements = [];
			for (const path of (client.configPaths ?? [client.configPath]).toReversed()) {
				const read = await readConfigurationFile(path, "opencode", resources);
				if (!read.ok) return read;
				if (read.value !== undefined) appendAll(statements, mcpStatements(read.value.document, path));
			}
			const current = await currentUpperLayers(client, resources);
			if (!current.ok) return current;
			for (const { document, readOnlyPath } of current.value.inlineConfiguration?.documents ?? []) if (readOnlyPath !== undefined) appendAll(statements, mcpStatements(document, readOnlyPath));
			const name = PRODUCT_IDENTITY.mcpServerKey;
			const decisive = statements.findLast(({ resource }) => matches(resource, name, platform));
			const fromUpper = current.value.inlineConfiguration?.documents.some(({ readOnlyPath }) => readOnlyPath === decisive?.file);
			return ok(decisive?.effect === "deny" ? `OpenCode policy in ${decisive.file} denies mcp.use for the ${name} server, so OpenCode does not load it; REA does not edit policies. Change that statement, then rerun ${PRODUCT_IDENTITY.cliBinary} doctor.${fromUpper === true ? inlineCaution(current.value) : ""}` : undefined);
		};
	})))();
}

// dist/application/JunieClientSettings.js
var readJunieLocationBlock;
function init_JunieClientSettings() {
	return (init_JunieClientSettings = __esmMin((() => {
		init_result();
		init_ClientConfigurationValues();
		init_ClientConfigurationFiles();
		init_errorMessage();
		readJunieLocationBlock = async (settings, resources) => {
			if (settings.mcpDefaultLocations?.toLowerCase() === "false") return ok("Junie's default MCP locations are disabled by JUNIE_MCP_DEFAULT_LOCATIONS, so Junie does not load this registration.");
			if (settings.configLocation) return ok("Cannot determine Junie's MCP location selection while JUNIE_CONFIG_LOCATION is set. Inspect the additional Junie configuration before registering.");
			if (settings.configDefaultLocations?.toLowerCase() === "false") return ok(undefined);
			const read = await readConfigurationText(settings.userConfigPath, resources);
			if (!read.ok) return err({
				...read.error,
				detail: `Cannot inspect Junie's user configuration to determine its MCP locations. ${read.error.detail}`
			});
			if (read.value === undefined) return ok(undefined);
			let parsed;
			try {
				parsed = JSON.parse(read.value);
			} catch (cause) {
				return err({
					kind: "malformed",
					path: settings.userConfigPath,
					detail: `Cannot parse Junie's user configuration as JSON to determine its MCP locations: ${errorMessage(cause)}`
				});
			}
			const record = clientConfigurationRecordSchema.safeParse(parsed);
			const value = record.success ? record.data["mcp-default-locations"] : undefined;
			if (record.success && value === undefined) return ok(undefined);
			if (typeof value !== "boolean") return err({
				kind: "malformed",
				path: settings.userConfigPath,
				detail: "Junie's user configuration does not establish whether default MCP locations are enabled: mcp-default-locations is not a boolean."
			});
			return ok(value ? undefined : "Junie's user configuration disables its default MCP locations, so Junie does not load this registration.");
		};
	})))();
}

// dist/application/MastraCodeSettings.js
var MASTRACODE_DISABLE_MCP, truthy, mastracodeMcpDisabled, mastracodeMcpDisabledPolicy;
function init_MastraCodeSettings() {
	return (init_MastraCodeSettings = __esmMin((() => {
		MASTRACODE_DISABLE_MCP = "MASTRACODE_DISABLE_MCP";
		truthy = new Set([
			"1",
			"true",
			"yes",
			"on"
		]);
		mastracodeMcpDisabled = (environment) => {
			const value = environment[MASTRACODE_DISABLE_MCP]?.trim().toLowerCase();
			return value !== undefined && truthy.has(value);
		};
		mastracodeMcpDisabledPolicy = (environment) => mastracodeMcpDisabled(environment) ? `${MASTRACODE_DISABLE_MCP} turns off every MCP source in Mastra Code, so this registration is not loaded in an environment that sets it. Unset ${MASTRACODE_DISABLE_MCP} or set it to 0, then restart Mastra Code.` : undefined;
	})))();
}

// dist/application/VibeClientSettings.js
var VIBE_ENABLE_MCP, falsyEnvValues, vibeMcpEnvDisabled, readVibeMcpPolicyBlock;
function init_VibeClientSettings() {
	return (init_VibeClientSettings = __esmMin((() => {
		init_result();
		VIBE_ENABLE_MCP = "VIBE_ENABLE_MCP";
		falsyEnvValues = new Set([
			"0",
			"false",
			"f",
			"n",
			"no",
			"off"
		]);
		vibeMcpEnvDisabled = (environment) => {
			const value = environment[VIBE_ENABLE_MCP]?.trim().toLowerCase();
			return value !== undefined && falsyEnvValues.has(value);
		};
		readVibeMcpPolicyBlock = (configPath, userDocument, environment) => {
			const setting = userDocument?.document.enable_mcp;
			if (setting !== undefined && typeof setting !== "boolean") return err({
				kind: "malformed",
				path: configPath,
				detail: `Mistral Vibe CLI setting enable_mcp in ${configPath} must be a boolean.`
			});
			if (setting === false) return ok(`Mistral Vibe CLI disables MCP with enable_mcp = false in ${configPath}, which blocks MCP tools and native MCP registration commands. Remove enable_mcp = false or set enable_mcp = true (or ask the policy owner if managed) before configuring Mistral Vibe CLI.`);
			if (vibeMcpEnvDisabled(environment)) return ok(`${VIBE_ENABLE_MCP} disables MCP in Mistral Vibe CLI, which blocks MCP tools and native MCP registration commands. Unset ${VIBE_ENABLE_MCP} or set it to true, then restart Mistral Vibe CLI.`);
			return ok(undefined);
		};
	})))();
}

// dist/application/GeminiClientSettings.js
var folderTrustSchema, trustRulesSchema, sourceFailure, normalizedPath, physicalPath, workspaceTrusted, readClientPolicyBlock;
function init_GeminiClientSettings() {
	return (init_GeminiClientSettings = __esmMin((() => {
		init_HostPlatform();
		init_OpenCodePolicy();
		init_ClaudeCodeMcpPolicy();
		init_QwenMcpSettings();
		init_jsonRecord();
		init_result();
		init_identity();
		init_ClientConfigPath();
		init_ClientRegistrationIdentity();
		init_ClientConfigurationDocument();
		init_ClientConfigurationValues();
		init_ClientConfigurationFiles();
		init_JunieClientSettings();
		init_MastraCodeSettings();
		init_VibeClientSettings();
		init_errorMessage();
		folderTrustSchema = z.object({ security: z.object({ folderTrust: z.object({ enabled: z.boolean().optional() }).passthrough().optional() }).passthrough().optional() }).passthrough();
		trustRulesSchema = jsonRecordSchema(z.enum([
			"TRUST_FOLDER",
			"TRUST_PARENT",
			"DO_NOT_TRUST"
		]));
		sourceFailure = (path, cause) => ({
			kind: "malformed",
			path,
			detail: `Gemini settings in ${path} are malformed: ${errorMessage(cause)}`
		});
		normalizedPath = (path, platform) => {
			const absolute = resolve(path).replaceAll("\\", "/");
			return platform === "win32" || platform === "darwin" ? absolute.toLowerCase() : absolute;
		};
		physicalPath = async (path, platform) => normalizedPath(await realpath(path).catch(() => path), platform);
		workspaceTrusted = async (settings, sources, resources) => {
			let enabled = true;
			for (const { path, document } of sources) {
				const parsed = folderTrustSchema.safeParse(document.document);
				if (!parsed.success) return err(sourceFailure(path, parsed.error));
				enabled = parsed.data.security?.folderTrust?.enabled ?? enabled;
			}
			if (settings.trustOverride !== undefined) return ok(settings.trustOverride);
			if (!enabled) return ok(true);
			const text = await readConfigurationText(settings.trustedFoldersPath, resources);
			if (!text.ok) return text;
			if (text.value === undefined) return ok(false);
			let rules;
			try {
				const parsed = trustRulesSchema.parse(JSON.parse(stripComments(text.value)));
				rules = new Map(Object.entries(parsed).map(([path, level]) => [normalizedPath(path, settings.platform), level]));
			} catch (cause) {
				return err(sourceFailure(settings.trustedFoldersPath, cause));
			}
			const workspace = await physicalPath(settings.workspaceDirectory, settings.platform);
			let longest = -1;
			let trusted = false;
			for (const [path, level] of rules) {
				const effective = await physicalPath(level === "TRUST_PARENT" ? dirname(path) : path, settings.platform);
				if ((workspace === effective || workspace.startsWith(effective.endsWith("/") ? effective : `${effective}/`)) && path.length > longest) {
					longest = path.length;
					trusted = level !== "DO_NOT_TRUST";
				}
			}
			return ok(trusted);
		};
		readClientPolicyBlock = async (client, userDocument, desiredRegistration, resources, launcherEnvironment = process.env, platform = HOST_PLATFORM.platform) => {
			if (client.claudeCodeManaged !== undefined) {
				const policy = await readClaudeCodeMcpPolicy(client.claudeCodeManaged, resources);
				if (!policy.ok) return policy;
				return ok(claudeCodeMcpBlock(policy.value, desiredRegistration ?? (userDocument === undefined ? undefined : effectiveClientServer(userDocument, PRODUCT_IDENTITY.mcpServerKey)))?.reason);
			}
			if (client.qwenMcpSettings !== undefined) {
				const settings = await readQwenMcpSettings(client.qwenMcpSettings, userDocument, process.cwd(), resources);
				return settings.ok ? ok(qwenMcpRegistrationBlock(settings.value)) : settings;
			}
			if (client.junieSettings !== undefined) return readJunieLocationBlock(client.junieSettings, resources);
			if (client.name === "opencode") return readOpenCodePolicyBlock(client, platform, resources);
			if (client.name === "mastracode") return ok(mastracodeMcpDisabledPolicy(launcherEnvironment));
			if (client.name === "vibe") return readVibeMcpPolicyBlock(client.configPath, userDocument, launcherEnvironment);
			if (client.name !== "gemini_cli" || client.geminiSettings === undefined) return ok(undefined);
			const settings = client.geminiSettings;
			const sources = [];
			const higher = [];
			for (const path of [
				settings.defaultsPath,
				client.configPath,
				settings.systemPath
			]) {
				const parsed = path === client.configPath ? ok(userDocument) : await readConfigurationFile(path, "json", resources);
				if (!parsed.ok) return parsed;
				if (parsed.value !== undefined) sources.push({
					path,
					document: parsed.value
				});
			}
			const workspace = await physicalPath(settings.workspaceDirectory, settings.platform);
			const home = await physicalPath(dirname(dirname(client.configPath)), settings.platform);
			if (workspace !== home) {
				const path = resolve(settings.workspaceDirectory, ".gemini", "settings.json");
				const present = await stat(path).then(() => ok(true), (cause) => isEnoentError(cause) ? ok(false) : err({
					kind: "unreadable",
					path,
					detail: `Configuration ${path} could not be read: ${errorMessage(cause)}`
				}));
				if (!present.ok) return present;
				const includeWorkspace = present.value ? await workspaceTrusted(settings, sources, resources) : ok(false);
				if (!includeWorkspace.ok) return includeWorkspace;
				if (includeWorkspace.value) {
					const document = await readConfigurationFile(path, "json", resources);
					if (!document.ok) return document;
					if (document.value !== undefined) {
						const source = {
							path,
							document: document.value
						};
						const systemIndex = sources.findIndex((item) => item.path === settings.systemPath);
						sources.splice(systemIndex < 0 ? sources.length : systemIndex, 0, source);
						higher.push(source);
					}
				}
			}
			const system = sources.find(({ path }) => path === settings.systemPath);
			if (system !== undefined) higher.push(system);
			const policies = [];
			for (const { path, document } of sources) {
				try {
					policies.push(parseGeminiMcpPolicy(document));
				} catch (cause) {
					return err(sourceFailure(path, cause));
				}
			}
			const policy = geminiServerPolicyBlock(policies, PRODUCT_IDENTITY.mcpServerKey);
			if (policy !== undefined) return ok(`${policy} Settings sources: ${sources.map(({ path }) => path).join(", ")}.`);
			const override = higher.findLast(({ document }) => Object.hasOwn(document.servers, PRODUCT_IDENTITY.mcpServerKey));
			const desired = desiredRegistration ?? userDocument?.servers[PRODUCT_IDENTITY.mcpServerKey] ?? clientRegistrationEntry("json", currentClientRegistrationCommand(), {});
			if (override !== undefined && !clientConfigurationValuesEqual(launchedRegistrationEntry(override.document.servers[PRODUCT_IDENTITY.mcpServerKey], override.document.environmentKey, settings.platform), launchedRegistrationEntry(desired, override.document.environmentKey, settings.platform))) return ok(`Gemini mcpServers.${PRODUCT_IDENTITY.mcpServerKey} in ${override.path} overrides the user registration. Review that settings file before rerunning setup; REA does not modify system or workspace settings.`);
			return ok(undefined);
		};
	})))();
}

// dist/application/ClientRegistrationConnection.js
var incompatible, admitClientStdioConnection;
function init_ClientRegistrationConnection() {
	return (init_ClientRegistrationConnection = __esmMin((() => {
		init_ClientRegistrationSource();
		init_configurationErrors();
		init_result();
		init_processArgument();
		init_ClientConfigurationValues();
		init_ClientRegistration();
		incompatible = (condition, source) => {
			if (condition.kind === "all") return condition.conditions.every((item) => incompatible(item, source));
			const value = Object.hasOwn(source, condition.field) ? source[condition.field] : undefined;
			switch (condition.kind) {
				case "truthy": return Boolean(value);
				case "non-nullish": return value !== undefined && value !== null;
				case "present": return Object.hasOwn(source, condition.field);
				case "missing": return value === undefined;
				case "nullish": return value === undefined || value === null;
				case "string": return typeof value === "string";
				case "invalid-string": return value !== undefined && typeof value !== "string";
				case "equals": return value === condition.value;
				case "required-enum": return typeof value !== "string" || !condition.values.includes(value);
				case "optional-enum": return value !== undefined && (typeof value !== "string" || !condition.values.includes(value));
			}
		};
		admitClientStdioConnection = (value, target) => {
			const parsed = clientConfigurationRecordSchema.safeParse(value);
			if (!parsed.success) return err({
				kind: "invalid",
				cause: new ConfigurationError("The native client connection is not an admitted server mapping.")
			});
			const source = parsed.data;
			const connection = target.profile.connection;
			if (connection.kind === "unavailable") return err({
				kind: "unknown",
				cause: new ConfigurationError(connection.reason)
			});
			if (connection.kind === "commandcode") {
				const selector = source.transport ?? source.type ?? "";
				if (typeof selector !== "string") return err({
					kind: "invalid",
					cause: new ConfigurationError("The selected native CommandCode transport tag must be text.")
				});
				const transport = selector.toLowerCase();
				if (transport === "http" || transport === "sse" || transport !== "stdio" && source.url && !source.command) return err({
					kind: "unknown",
					cause: new ConfigurationError("The native CommandCode configuration selects a remote connection rather than the retained stdio launcher.")
				});
			}
			if (connection.kind === "flat") {
				const conflict = connection.stdio.find((item) => incompatible(item, source));
				if (conflict !== undefined) return err({
					kind: conflict.kind === "required-enum" || conflict.kind === "optional-enum" ? "invalid" : "unknown",
					cause: new ConfigurationError(`The native ${target.profile.nativeClient} connection does not establish the retained stdio launcher as selected. Repair its native transport selectors before treating the registration as aligned.`, { settings: [{
						setting: conflict.kind === "all" ? "native transport" : conflict.field,
						constraint: "Native connection selection does not establish stdio"
					}] })
				});
			}
			if (connection.kind === "cline") {
				const selected = clientRegistrationSource(source, target.profile);
				const type = selected.nested ? selected.connection?.type : source.type ?? source.transportType;
				if (type !== undefined && type !== "stdio") return err({
					kind: "unknown",
					cause: new ConfigurationError("The native Cline transport does not select stdio.")
				});
			}
			const launcher = parseClientRegistrationLauncher(value, target);
			if (!launcher.ok) return err({
				kind: "invalid",
				cause: launcher.error
			});
			if ([launcher.value.command, ...launcher.value.args].some((word) => !processArgumentSchema.safeParse(word).success)) return err({
				kind: "invalid",
				cause: new ConfigurationError("The stored stdio executable or arguments contain NUL and cannot be launched. The existing registration was retained; correct its process arguments in the client settings.")
			});
			if (connection.kind === "stdio-only") {
				const applicability = clientRegistrationSourceFacts(target, [launcher.value.command, ...launcher.value.args], value);
				if (!applicability.ok) return err({
					kind: "unknown",
					cause: applicability.error
				});
			}
			return ok(launcher.value);
		};
	})))();
}

export { admitClientStdioConnection, claudeCodeMcpBlock, init_ClaudeCodeMcpPolicy, init_ClientRegistrationConnection, init_GeminiClientSettings, init_MastraCodeSettings, init_OpenCodePolicy, init_QwenMcpSettings, init_VibeClientSettings, mastracodeMcpDisabled, mastracodeMcpDisabledPolicy, qwenMcpRegistrationBlock, qwenMcpWorkspacePath, readClaudeCodeMcpPolicy, readClientPolicyBlock, readOpenCodePolicyBlock, readQwenMcpSettings, vibeMcpEnvDisabled };