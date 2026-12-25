import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { z } from "zod";
import { ConfigurationError, HOST_PLATFORM, PRODUCT_IDENTITY, init_HostPlatform, init_configurationErrors, init_identity } from "./cliOutput-BEhRRYpR.js";
import { CURRENT_ENTRYPOINT_PATH, init_CurrentEntrypointPath } from "./CurrentEntrypointPath-CeQ3Ex96.js";
import { err, init_result, ok } from "./cliBuiltinArguments-0yBMiUKC.js";
import { classifyClientRegistrationCommand, equivalentClientRegistrationCommands, init_ClientRegistrationIdentity } from "./commandSuggestion-Bvphe50D.js";
import { clientConfigurationRecordSchema, clientConfigurationSyntaxName, clientDeadlines, clientRegistrationCommandLookup, clientRegistrationEntry, clientRegistrationLauncherEntry, clientRegistrationSource, clientServerForcedEnabled, clientServerListedDisabled, clientServerRowsReplace, dshDeadlineValue, gooseEnvironmentField, init_ClientConfigurationDocument, init_ClientConfigurationValues, init_ClientDeadlines, init_ClientRegistrationEnvironment, init_ClientRegistrationSource, init_DshCordisPatch, init_SupportedClients, openCodeDisabled, planClientDeadlines } from "./SupportedClients-BTHVTir8.js";
import { init_jsonRecord, jsonRecordSchema } from "./jsonRecord-4CToUmNb.js";

// dist/application/ClientRegistrationProfile.js
var stdioSelectingFields;
function init_ClientRegistrationProfile() {
	return (init_ClientRegistrationProfile = __esmMin((() => {
		stdioSelectingFields = (source, connection) => new Set(connection.stdio.flatMap((condition) => {
			if (condition.kind !== "required-enum" && condition.kind !== "optional-enum") return [];
			if (condition.preserveOnRewrite === false) return [];
			const value = Object.hasOwn(source, condition.field) ? source[condition.field] : undefined;
			return typeof value === "string" && condition.values.includes(value) ? [condition.field] : [];
		}));
	})))();
}

// dist/application/ClientRegistration.js
var tomlTimeoutSchema, launcherSchema, arrayLauncherSchema, opencodeLauncherSchema, normalizeOpencodeLauncher, registrationSchema, registrationActivationSchema, ignoresDisabledKey, ignoresEnabledKey, clientRegistrationActivation, codexApprovalModeSchema, codexToolPolicySchema, codexPolicySchema, registrationError, parseClientRegistrationActivation, parseClientRegistrationLauncher, clientRegistrationOwnership, clientRegistrationOwnershipRemediation, validateClientPolicy, parseClientRegistrationPolicy, managedPolicyKeys, clientRegistrationSourceFacts, inheritsGooseEnvironmentAlias, replaceClientRegistrationLauncher, writeRegistrationConnection, setupPreservedActivation, refreshClientRegistration;
function init_ClientRegistration() {
	return (init_ClientRegistration = __esmMin((() => {
		init_ClientRegistrationSource();
		init_identity();
		init_HostPlatform();
		init_jsonRecord();
		init_configurationErrors();
		init_result();
		init_ClientConfigurationDocument();
		init_ClientConfigurationValues();
		init_SupportedClients();
		init_ClientDeadlines();
		init_ClientRegistrationProfile();
		init_ClientRegistrationIdentity();
		init_CurrentEntrypointPath();
		init_DshCordisPatch();
		init_ClientRegistrationEnvironment();
		tomlTimeoutSchema = z.union([z.number().positive(), z.bigint().positive()]);
		launcherSchema = z.object({
			command: z.string().min(1),
			args: z.array(z.string()).default([])
		}).passthrough();
		arrayLauncherSchema = z.object({ command: z.array(z.string()).min(1) }).passthrough();
		opencodeLauncherSchema = arrayLauncherSchema.extend({ type: z.literal("local") });
		normalizeOpencodeLauncher = (entry) => {
			const [command = "", ...args] = entry.command;
			return {
				...entry,
				command,
				args
			};
		};
		registrationSchema = launcherSchema.extend({
			startup_timeout_sec: tomlTimeoutSchema.optional(),
			tool_timeout_sec: tomlTimeoutSchema.optional(),
			startupTimeoutMs: z.number().positive().optional(),
			toolTimeoutMs: z.number().positive().optional(),
			type: z.unknown().optional(),
			transport: z.unknown().optional(),
			serverName: z.string().optional(),
			disabled: z.boolean().optional(),
			enabled: z.boolean().optional()
		});
		registrationActivationSchema = registrationSchema.pick({
			disabled: true,
			enabled: true
		}).passthrough();
		ignoresDisabledKey = new Set([
			"codex",
			"kimi",
			"pi"
		]);
		ignoresEnabledKey = new Set(["devin"]);
		clientRegistrationActivation = (registration, client, parsed) => {
			const sharedDisabled = (parsed.dialect === "zcode" || parsed.dialect === "zcode_fallback" || client.sharedRegistration === true) && registration.enable === false;
			return client.format !== "grok" && !ignoresDisabledKey.has(client.name) && registration.disabled === true || registration.enabled === false && !ignoresEnabledKey.has(client.registrationProfile.nativeClient) && !clientServerForcedEnabled(parsed, PRODUCT_IDENTITY.mcpServerKey) || sharedDisabled || clientServerListedDisabled(parsed, PRODUCT_IDENTITY.mcpServerKey) ? "disabled" : "enabled";
		};
		codexApprovalModeSchema = z.enum([
			"auto",
			"prompt",
			"writes",
			"approve"
		]);
		codexToolPolicySchema = z.object({
			approval_mode: codexApprovalModeSchema.optional(),
			output_token_limit: z.bigint().positive().optional()
		}).passthrough();
		codexPolicySchema = z.object({
			startup_timeout_ms: z.bigint().nonnegative().optional(),
			cwd: z.string().optional(),
			required: z.boolean().optional(),
			supports_parallel_tool_calls: z.boolean().optional(),
			env_vars: z.array(z.union([z.string(), z.strictObject({
				name: z.string(),
				source: z.enum(["local", "remote"]).optional()
			})])).optional(),
			default_tools_approval_mode: codexApprovalModeSchema.optional(),
			enabled_tools: z.array(z.string()).optional(),
			disabled_tools: z.array(z.string()).optional(),
			tools: clientConfigurationRecordSchema.superRefine((tools, context) => {
				for (const [name, value] of Object.entries(tools)) {
					const policy = codexToolPolicySchema.safeParse(value);
					if (!policy.success) for (const issue of policy.error.issues) context.addIssue({
						...issue,
						path: [name, ...issue.path]
					});
				}
			}).optional()
		}).passthrough();
		registrationError = (error) => new ConfigurationError("Invalid client registration settings", { settings: error.issues.map((issue) => ({
			setting: issue.path.join("."),
			constraint: issue.message
		})) });
		parseClientRegistrationActivation = (value, client, document) => {
			const parsed = registrationActivationSchema.safeParse(value);
			return parsed.success ? ok(clientRegistrationActivation(parsed.data, client, document)) : err(registrationError(parsed.error));
		};
		parseClientRegistrationLauncher = (value, target) => {
			const { dialect, profile } = target;
			if (profile.connection.kind === "unavailable") return err(new ConfigurationError(profile.connection.reason));
			value = clientRegistrationSource(value, profile).connection ?? value;
			const parsed = dialect === "opencode" || dialect === "opencode_v2" || dialect === "fx" || dialect === "kilo" ? arrayLauncherSchema.transform(normalizeOpencodeLauncher).safeParse(value) : dialect === "goose" ? z.object({
				cmd: z.string().min(1),
				args: z.array(z.string()).default([])
			}).passthrough().transform((entry) => ({
				command: entry.cmd,
				args: entry.args
			})).safeParse(value) : launcherSchema.safeParse(value);
			return parsed.success ? ok({
				command: parsed.data.command,
				args: parsed.data.args
			}) : err(registrationError(parsed.error));
		};
		clientRegistrationOwnership = (value, client, currentCommandPath, context) => {
			const parsed = parseClientRegistrationLauncher(value, {
				dialect: context?.document.dialect ?? client.format ?? "json",
				profile: client.registrationProfile
			});
			if (!parsed.ok) return "unknown";
			return classifyClientRegistrationCommand([parsed.value.command, ...parsed.value.args], currentCommandPath === undefined && context === undefined ? CURRENT_ENTRYPOINT_PATH : currentCommandPath, clientRegistrationCommandLookup(value, client, context?.environment, context?.document.environmentKey));
		};
		clientRegistrationOwnershipRemediation = (ownership, paths) => `The existing "${PRODUCT_IDENTITY.mcpServerKey}" registration read from ${paths.join(", ")} has ${ownership} ownership and was not changed. Review its launcher and manually rename or remove that registration before rerunning setup. A different launcher path proves REA ownership only when it resolves to the CLI script of an installed ${PRODUCT_IDENTITY.packageName} package.`;
		validateClientPolicy = (value, client) => {
			const policy = client.name === "codex" ? codexPolicySchema.safeParse(value) : client.format === "copilot_cli" ? z.object({ tools: z.array(z.string()).optional() }).safeParse(value) : undefined;
			return policy === undefined || policy.success ? ok(undefined) : err(registrationError(policy.error));
		};
		parseClientRegistrationPolicy = (value, client) => {
			const policy = validateClientPolicy(value, client);
			if (!policy.ok) return policy;
			if (client.format === "dsh") {
				const parsed = registrationSchema.pick({
					command: true,
					args: true,
					serverName: true,
					transport: true
				}).extend({ toolCallTimeoutMs: z.unknown().transform(dshDeadlineValue).optional() }).strip().safeParse(value);
				return parsed.success ? ok(parsed.data) : err(registrationError(parsed.error));
			}
			if (client.format === "opencode" || client.format === "kilo") {
				const entry = opencodeLauncherSchema.extend({ environment: jsonRecordSchema(z.string()).optional() }).transform(normalizeOpencodeLauncher).safeParse(value);
				if (!entry.success) return err(registrationError(entry.error));
				value = entry.data;
			} else if (client.format === "fx" || client.format === "goose") {
				const launcher = parseClientRegistrationLauncher(value, {
					dialect: client.format,
					profile: client.registrationProfile
				});
				if (!launcher.ok) return launcher;
				const entry = clientConfigurationRecordSchema.safeParse(value);
				value = {
					...entry.success ? entry.data : {},
					command: launcher.value.command,
					args: launcher.value.args
				};
			}
			const source = clientRegistrationSource(value, client.registrationProfile);
			if (source.nested) value = {
				...source.source,
				command: source.connection?.command,
				args: source.connection?.args
			};
			const parsed = registrationSchema.safeParse(value);
			if (!parsed.success) return err(registrationError(parsed.error));
			const registration = parsed.data;
			return ok(registration);
		};
		managedPolicyKeys = new Set([
			"env",
			"envs",
			"environment",
			"enabled",
			"disabled",
			"enable",
			"serverName"
		]);
		clientRegistrationSourceFacts = (target, command, previous) => {
			const { profile } = target;
			const connection = profile.connection;
			if (connection.kind === "unavailable") return err(new ConfigurationError(connection.reason));
			const parsed = clientRegistrationSource(previous, profile);
			const { source } = parsed;
			const fields = new Set(Object.keys(clientRegistrationLauncherEntry(target.dialect, command)));
			if (connection.kind === "stdio-only") {
				const admitted = new Set([...fields, ...connection.documentedFields]);
				const unknown = Object.keys(source ?? {}).filter((key) => !admitted.has(key));
				if (previous !== undefined && source === undefined || unknown.length > 0 || source !== undefined && Object.hasOwn(source, "type") && source.type !== "stdio") return err(new ConfigurationError(`Write applicability for ${profile.nativeClient} is unknown outside its documented stdio profile. Review the selected row in the client's native settings; no configuration was changed.`, { settings: [{
					setting: unknown[0] ?? "type",
					constraint: "Native interpretation is not established by the documented stdio profile"
				}] }));
			} else {
				const launcherFields = new Set(fields);
				for (const field of connection.kind === "cline" ? [
					"transport",
					"type",
					"transportType",
					"url"
				] : connection.kind === "commandcode" ? ["type", "url"] : connection.fields) fields.add(field);
				if (connection.kind === "flat") {
					for (const field of stdioSelectingFields(source ?? {}, connection)) if (!launcherFields.has(field)) fields.delete(field);
				}
			}
			return ok({
				...parsed,
				connectionFields: fields
			});
		};
		inheritsGooseEnvironmentAlias = (inherited) => typeof inherited === "object" && inherited !== null && Object.hasOwn(inherited, "env");
		replaceClientRegistrationLauncher = (target, command, previous, inherited) => {
			const { dialect } = target;
			const facts = clientRegistrationSourceFacts(target, command, previous);
			if (!facts.ok) return facts;
			const { source, connectionFields: launcherConnectionKeys } = facts.value;
			const retained = source === undefined ? {} : Object.fromEntries(Object.entries(source).filter(([key]) => !launcherConnectionKeys.has(key)));
			const gooseField = dialect === "goose" ? gooseEnvironmentField(retained) : ok("envs");
			if (!gooseField.ok) return gooseField;
			if (gooseField.value === "env") {
				const alias = jsonRecordSchema(z.string()).safeParse(retained.env);
				if (!alias.success) return err(new ConfigurationError("Invalid Goose env alias", {
					cause: alias.error,
					settings: [{
						setting: "env",
						constraint: "Expected a mapping of string environment values"
					}]
				}));
				if (inheritsGooseEnvironmentAlias(inherited)) retained.env = alias.data;
				else {
					retained.envs = alias.data;
					delete retained.env;
				}
			}
			const defaults = clientRegistrationEntry(dialect, command, {});
			const inheritedPolicy = clientConfigurationRecordSchema.safeParse(clientServerRowsReplace(dialect) ? undefined : inherited);
			if (inheritedPolicy.success) {
				for (const key of Object.keys(defaults)) if (!launcherConnectionKeys.has(key) && (Object.hasOwn(inheritedPolicy.data, key) || dialect === "goose" && key === "envs" && inheritsGooseEnvironmentAlias(inherited))) delete defaults[key];
			}
			if (dialect === "opencode" && (openCodeDisabled(retained, dialect) !== undefined || inheritedPolicy.success && openCodeDisabled(inheritedPolicy.data, dialect) !== undefined)) delete defaults.enabled;
			const launcher = clientRegistrationLauncherEntry(dialect, command);
			if (facts.value.nested) for (const key of Object.keys(launcher)) delete defaults[key];
			return ok(writeRegistrationConnection(facts.value, {
				...defaults,
				...retained
			}, launcher));
		};
		writeRegistrationConnection = (facts, retained, fields) => facts.nested ? {
			...retained,
			transport: {
				...Object.fromEntries(Object.entries(facts.connection ?? {}).filter(([key]) => key !== "type" && key !== "url" && !Object.hasOwn(fields, key))),
				type: "stdio",
				...fields
			}
		} : {
			...retained,
			...fields
		};
		setupPreservedActivation = (client, dialect, registration) => {
			if (dialect === "pi" && typeof registration.enabled === "boolean") return {
				key: "enabled",
				value: registration.enabled
			};
			if (registration.enable === false && (client.sharedRegistration === true || dialect === "zcode_fallback")) return {
				key: "enable",
				value: false
			};
			return undefined;
		};
		refreshClientRegistration = (client, dialect, command, environment, previous, timeoutInputs, launcherEnvironment = process.env, platform = HOST_PLATFORM.platform) => {
			const target = {
				dialect,
				profile: client.registrationProfile
			};
			const facts = clientRegistrationSourceFacts(target, command, previous);
			if (!facts.ok) return facts;
			const existing = facts.value.source ?? {};
			const policy = validateClientPolicy(existing, client);
			if (!policy.ok) return policy;
			const prior = parseClientRegistrationLauncher(existing, target);
			const priorCommand = prior.ok ? [prior.value.command, ...prior.value.args] : undefined;
			const launcher = priorCommand !== undefined && equivalentClientRegistrationCommands(priorCommand, command, launcherEnvironment, platform) ? priorCommand : command;
			const defaults = clientRegistrationEntry(dialect, launcher, environment);
			const fields = facts.value.nested ? {
				...clientRegistrationLauncherEntry(dialect, launcher),
				...Object.keys(environment).length === 0 ? {} : { env: { ...environment } }
			} : clientRegistrationLauncherEntry(dialect, launcher);
			if (facts.value.nested) for (const key of Object.keys(fields)) delete defaults[key];
			const registration = writeRegistrationConnection(facts.value, {
				...defaults,
				...Object.fromEntries(Object.entries(existing).filter(([key]) => !facts.value.connectionFields.has(key) && (!managedPolicyKeys.has(key) || facts.value.nested && key === "env")))
			}, fields);
			const activation = setupPreservedActivation(client, dialect, existing);
			if (activation !== undefined) registration[activation.key] = activation.value;
			for (const { write } of planClientDeadlines(clientDeadlines(client), existing, timeoutInputs)) if (write !== undefined) registration[write.setting.key] = dialect !== "opencode_v2" && dialect !== "unsupported" && clientConfigurationSyntaxName(dialect) === "TOML" ? BigInt(write.value) : write.value;
			return ok(registration);
		};
	})))();
}

export { clientRegistrationActivation, clientRegistrationOwnership, clientRegistrationOwnershipRemediation, clientRegistrationSourceFacts, init_ClientRegistration, parseClientRegistrationActivation, parseClientRegistrationLauncher, parseClientRegistrationPolicy, refreshClientRegistration, replaceClientRegistrationLauncher, setupPreservedActivation };