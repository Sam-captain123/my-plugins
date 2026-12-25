import { __esmMin, __exportAll } from "./rolldown-runtime-CMYIdR5l.js";
import { ConfigurationError, DESKTOP_BUILD_PROVIDER_ID, DOCTOR_PROVIDER_IDS, HOST_PLATFORM, PRODUCT_IDENTITY, init_HostPlatform, init_configurationErrors, init_doctorProviderIds, init_identity, init_localPath, localPathStringSchema } from "./cliOutput-BEhRRYpR.js";
import { z } from "zod";
import { init_snapshotEnvironment, omitEnvironmentSettings } from "./snapshotEnvironment-B12-ZiB4.js";
import { homeDirectoryFromEnvironment, init_homeDirectory } from "./homeDirectory-BFgwZQCn.js";
import { cancel, confirm, intro, isCancel, multiselect, outro } from "@clack/prompts";
import { CLI_COMMANDS, init_cliCommandNames } from "./cliCommandNames-DTMX8z0L.js";
import { init_commandRegistry, registerCliCommand } from "./commandRegistry-BSJSbCM5.js";
import { init_cliLogging, logCliCommand } from "./cliLogging-BfdiLLuo.js";
import { init_commandCancellation, withCommandCancellation } from "./commandCancellation-Xm_skNpR.js";
import { init_ClientRegistrationIdentity, init_commandSuggestion, invokingPackageRunner, suggestCommand } from "./commandSuggestion-Bvphe50D.js";
import { NATIVE_ANALYSIS_PROVIDER_IDS, init_providerSelection } from "./providerSelection-BPT2rx1O.js";
import { init_mcpToolCatalogProfile, init_mcpToolFamilies, mcpToolCatalogProfileSchema, mcpToolFamiliesSchema, toolFamiliesConstraint } from "./mcpToolFamilies-nhtzWkXE.js";
import { SUPPORTED_CLIENT_DEFINITIONS, clientDisplayName, init_SupportedClients, supportedClientDefinition } from "./SupportedClients-BTHVTir8.js";

// dist/application/SetupTypes.js
var isSetupFailure, SYSTEM_PACKAGE_MANAGER_TARGET;
function init_SetupTypes() {
	return (init_SetupTypes = __esmMin((() => {
		isSetupFailure = (result) => {
			const status = result.status;
			switch (status) {
				case "planned":
				case "cancelled":
				case "ready": return false;
				case "needs_confirmation":
				case "needs_human": return true;
				default: {
					const exhaustive = status;
					throw new TypeError(`Unhandled setup result status: ${String(exhaustive)}`);
				}
			}
		};
		SYSTEM_PACKAGE_MANAGER_TARGET = "system package manager";
	})))();
}

// dist/application/UninstallFailure.js
var isUninstallFailure;
function init_UninstallFailure() {
	return (init_UninstallFailure = __esmMin((() => {
		isUninstallFailure = (result) => {
			const status = result.status;
			switch (status) {
				case "complete": return false;
				case "failed": return true;
				default: {
					const exhaustive = status;
					throw new TypeError(`Unhandled uninstall result status: ${String(exhaustive)}`);
				}
			}
		};
	})))();
}

// dist/application/UpdateFailure.js
var isUpdateFailure;
function init_UpdateFailure() {
	return (init_UpdateFailure = __esmMin((() => {
		isUpdateFailure = (result) => {
			if (result.cleanupFailure !== undefined) return true;
			const status = result.status;
			switch (status) {
				case "current":
				case "updated": return false;
				case "failed": return true;
				default: {
					const exhaustive = status;
					throw new TypeError(`Unhandled update result status: ${String(exhaustive)}`);
				}
			}
		};
	})))();
}

// dist/application/SetupNextStep.js
var addAnalysisToolMessage, SETUP_EXAMPLE_REQUEST, humanList, changedSetupClients, readySetupClients, setupNextStep, clientNextStep;
function init_SetupNextStep() {
	return (init_SetupNextStep = __esmMin((() => {
		init_providerSelection();
		init_SupportedClients();
		addAnalysisToolMessage = (tools) => {
			if (tools.offerHopper) return "To look inside compiled programs, add Hopper (its free demo mode works with REA) or Ghidra: rea.tools/get-started/#native. You can ask your agent to set it up.";
			const programs = tools.platform === "win32" ? "programs such as .exe files" : "compiled programs";
			return `To look inside ${programs}, add Ghidra, a free tool that turns compiled programs into readable code: rea.tools/get-started/#ghidra. You can ask your agent to set it up.`;
		};
		SETUP_EXAMPLE_REQUEST = "Use REA to find out how [a feature] works in [an app on this computer].";
		humanList = (values, type = "conjunction") => new Intl.ListFormat("en", { type }).format(values);
		changedSetupClients = (clients) => Object.entries(clients).filter(([, client]) => client.status === "configured").map(([id]) => id);
		readySetupClients = (clients, doctor) => [...new Set([...(doctor.identity?.registrations ?? []).filter(({ state }) => state === "aligned").map(({ client }) => client), ...changedSetupClients(clients)])];
		setupNextStep = (clients, doctor, tools) => {
			const step = clientNextStep(clients, doctor);
			if (tools === undefined || doctor.availableProviders.some((id) => NATIVE_ANALYSIS_PROVIDER_IDS.has(id))) return step;
			return {
				...step,
				addAnalysisTool: addAnalysisToolMessage(tools)
			};
		};
		clientNextStep = (clients, doctor) => {
			const changed = changedSetupClients(clients);
			if (changed.length > 0) {
				const names = humanList(changed.map(clientDisplayName));
				return {
					action: "restart_clients",
					clients: changed,
					message: `Restart ${names} to load REA, then ask ${changed.length === 1 ? "it" : "one of them"} to use REA.`,
					exampleRequest: SETUP_EXAMPLE_REQUEST
				};
			}
			const ready = readySetupClients(clients, doctor);
			if (ready.length > 0) return {
				action: "open_clients",
				clients: ready,
				message: `Open ${humanList(ready.map(clientDisplayName), "disjunction")} and ask it to use REA.`,
				exampleRequest: SETUP_EXAMPLE_REQUEST
			};
			return {
				action: "connect_client",
				clients: [],
				message: "No AI agent can use REA yet. Run REA setup again and choose an agent."
			};
		};
	})))();
}

// dist/cli/interactiveSetup.js
var promptStreams, createSetupJourney, confirmInteractiveSetup, renderSetupProgress, renderSetupPlan, renderInteractiveSetupResult, selectSetupActions, clientHint, selectClients, selectClientsAccessibly, renderDetectedSummary, renderKeyboardHelp, cliInvocation, renderReadyCapabilities, readyNextStep, readyProviders, PROVIDER_DISPLAY_NAMES, displayProviderId, renderPreflight, reviewTitle, reviewTarget, cancelledDecision, writeLine;
function init_interactiveSetup() {
	return (init_interactiveSetup = __esmMin((() => {
		init_HostPlatform();
		init_SetupTypes();
		init_SupportedClients();
		init_SetupNextStep();
		init_ClientRegistrationIdentity();
		promptStreams = {
			input: process.stdin,
			output: process.stderr,
			withGuide: true
		};
		createSetupJourney = () => ({ introduced: false });
		confirmInteractiveSetup = async (actions, accessible, context, signal, journey = createSetupJourney()) => {
			if (!journey.introduced) {
				journey.introduced = true;
				intro("REA setup", promptStreams);
				writeLine("│  Understand local apps and binaries from your terminal or agent.");
				renderDetectedSummary(context?.clientStates ?? []);
				renderKeyboardHelp(accessible);
			}
			if (context?.stage === "select") {
				const selected = await selectSetupActions(actions, accessible, context, signal);
				return selected === undefined ? cancelledDecision() : {
					approved: false,
					selectedActionIds: selected
				};
			}
			if (actions.length === 0) return {
				approved: true,
				selectedActionIds: []
			};
			renderPreflight(actions);
			if (context?.remediation !== undefined) {
				writeLine("│");
				writeLine(`│  ${context.remediation}`);
			}
			const approved = await confirm({
				...promptStreams,
				...signal === undefined ? {} : { signal },
				message: actions.length === 1 ? "Apply this change?" : `Apply these ${String(actions.length)} changes?`,
				initialValue: true,
				active: "Yes, apply",
				inactive: "No, cancel",
				vertical: accessible
			});
			if (isCancel(approved) || !approved) return cancelledDecision();
			return {
				approved: true,
				selectedActionIds: actions.map(({ id }) => id)
			};
		};
		renderSetupProgress = (event) => {
			const [symbol, status] = event.state === "started" ? ["◇", "working…"] : event.state === "completed" ? ["◆", "done"] : event.state === "warning" ? ["!", "needs attention"] : ["✗", "failed"];
			const suffix = event.detail === undefined ? "" : ` · ${event.detail}`;
			writeLine(`${symbol}  ${event.label}: ${status}${suffix}`);
		};
		renderSetupPlan = (actions, remediation, closing) => {
			intro("REA setup plan", promptStreams);
			renderPreflight(actions);
			if (remediation !== undefined) {
				writeLine("│");
				writeLine(`│  ${remediation}`);
			}
			outro(closing, promptStreams);
		};
		renderInteractiveSetupResult = (result, environment = process.env, journey) => {
			if (result.status === "planned" || result.status === "cancelled") return;
			if (journey !== undefined && !journey.introduced) {
				journey.introduced = true;
				intro("REA setup", promptStreams);
			}
			if (result.status === "ready") {
				const { nextStep } = result;
				renderReadyCapabilities(result, nextStep);
				if (nextStep !== undefined) outro(readyNextStep(nextStep, environment), promptStreams);
				return;
			}
			writeLine(`!  ${result.remediation ?? "Setup needs attention."}`);
			for (const resource of result.cleanup?.resources ?? []) writeLine(`   Pending cleanup: ${resource}`);
			outro(`Run \`${cliInvocation(environment)} doctor\` for the remaining checks.`, promptStreams);
		};
		selectSetupActions = async (actions, accessible, context, signal) => {
			const clientStates = context.clientStates.filter(({ client }) => client.format !== "unsupported");
			const initial = new Set(context.selectedClientIds);
			let selectedClientIds;
			for (;;) {
				selectedClientIds = accessible ? await selectClientsAccessibly(clientStates, initial, signal) : await selectClients(clientStates, initial, signal);
				if (selectedClientIds === undefined) return undefined;
				if (selectedClientIds.length > 0 || clientStates.length === 0) break;
				const proceed = await confirm({
					...promptStreams,
					...signal === undefined ? {} : { signal },
					message: "No agent selected, so your AI agent won't be able to use REA. Continue anyway?",
					initialValue: false,
					active: "Yes, continue",
					inactive: "No, choose an agent",
					vertical: accessible
				});
				if (isCancel(proceed)) return undefined;
				if (proceed) break;
			}
			const selectedActionIds = selectedClientIds.map((id) => `configure_client:${id}`);
			const skill = actions.find(({ kind }) => kind === "install_skill");
			if (skill !== undefined) {
				if (selectedClientIds.length > 0) selectedActionIds.push(skill.id);
				else {
					const included = await confirm({
						...promptStreams,
						...signal === undefined ? {} : { signal },
						message: "Add REA's guide for AI agents that run REA from the terminal?",
						initialValue: false,
						vertical: accessible
					});
					if (isCancel(included)) return undefined;
					if (included) selectedActionIds.push(skill.id);
				}
			}
			const hopper = actions.find(({ kind }) => kind === "install_hopper");
			if (hopper !== undefined) {
				const included = await confirm({
					...promptStreams,
					...signal === undefined ? {} : { signal },
					message: "Install Hopper for deep binary analysis?",
					initialValue: false,
					vertical: accessible
				});
				if (isCancel(included)) return undefined;
				if (included) selectedActionIds.push(hopper.id);
			}
			return selectedActionIds;
		};
		clientHint = (state) => state.configured ? "REA already configured · selected from existing configuration" : state.client.configPathError !== undefined ? state.client.configPathError : state.status === "invalid" ? "Existing configuration needs repair before setup" : state.status === "foreign" ? "Another program uses the name rea here · rename or remove it first" : state.detected ? "Detected on this computer" : "Not detected · configuration is still available";
		selectClients = async (states, initial, signal) => {
			if (states.length === 0) return [];
			const selection = await multiselect({
				...promptStreams,
				...signal === undefined ? {} : { signal },
				message: "Which agents should use REA?",
				options: states.map((state) => ({
					value: state.client.name,
					label: clientDisplayName(state.client.name),
					hint: clientHint(state)
				})),
				initialValues: states.filter(({ client }) => initial.has(client.name)).map(({ client }) => client.name),
				required: false,
				maxItems: Math.max(3, Math.min(states.length, (process.stderr.rows ?? 24) - 8)),
				showInstructions: true
			});
			return isCancel(selection) ? undefined : selection;
		};
		selectClientsAccessibly = async (states, initial, signal) => {
			const selected = [];
			for (const state of states) {
				const included = await confirm({
					...promptStreams,
					...signal === undefined ? {} : { signal },
					message: `Configure ${clientDisplayName(state.client.name)}? ${clientHint(state)}`,
					initialValue: initial.has(state.client.name),
					vertical: true
				});
				if (isCancel(included)) return undefined;
				if (included) selected.push(state.client.name);
			}
			return selected;
		};
		renderDetectedSummary = (states) => {
			const detected = states.filter(({ detected }) => detected);
			writeLine("│");
			writeLine(detected.length === 0 ? "◆  No agents detected. Choose any supported agent below." : `◆  Detected: ${humanList(detected.map(({ client }) => clientDisplayName(client.name)))}`);
		};
		renderKeyboardHelp = (accessible) => {
			writeLine("│");
			writeLine(accessible ? "│  Keys: Enter answer · Ctrl-C cancel" : "│  Keys: ↑/↓ navigate · Space toggle · Enter confirm · Ctrl-C cancel");
		};
		cliInvocation = (environment) => {
			const runner = invokingPackageRunner(environment, HOST_PLATFORM.platform);
			return runner === undefined ? "rea" : `${runner} rea-agents`;
		};
		renderReadyCapabilities = (result, nextStep) => {
			writeLine("◆  What you can do now");
			const readyClients = readySetupClients(result.clients, result.doctor);
			writeLine(readyClients.length > 0 ? `│  Agents that can use REA: ${humanList(readyClients.map(clientDisplayName))}` : "│  No AI agent is connected to REA yet.");
			const providers = readyProviders(result);
			if (providers.length > 0) writeLine(`│  Deep analysis: ${humanList(providers)}`);
			if (nextStep?.exampleRequest !== undefined) {
				writeLine("│");
				writeLine("│  Ask your agent something like:");
				writeLine(`│  "${nextStep.exampleRequest}"`);
			}
			if (nextStep?.addAnalysisTool !== undefined) {
				writeLine("│");
				writeLine(`│  ${nextStep.addAnalysisTool}`);
			}
		};
		readyNextStep = (nextStep, environment) => nextStep.action === "connect_client" ? `Next: to use REA from your AI agent, run \`${cliInvocation(environment)} setup\` again, make sure your agent is selected, then press Enter.` : `Next: ${nextStep.message}`;
		readyProviders = (result) => result.doctor.availableProviders.map(displayProviderId);
		PROVIDER_DISPLAY_NAMES = {
			ida: "IDA",
			jadx: "JADX"
		};
		displayProviderId = (id) => PROVIDER_DISPLAY_NAMES[id] ?? (id.length === 0 ? id : `${id[0]?.toUpperCase() ?? ""}${id.slice(1)}`);
		renderPreflight = (actions) => {
			writeLine("│");
			writeLine("◆  Setup will make these changes");
			for (const action of actions) {
				writeLine("│");
				writeLine(`│  ${reviewTitle(action)}`);
				if (action.prerequisite !== undefined) writeLine(`│     Before you approve: ${action.prerequisite}`);
				writeLine(`│     ${reviewTarget(action)}`);
				for (const origin of action.networkOrigins ?? []) writeLine(`│     Downloads from: ${origin}`);
				for (const command of action.commands ?? []) writeLine(`│     Runs: ${command}`);
			}
			writeLine("│");
			writeLine("│  Your other settings stay as they are. Setup won't install or update Node.js, npm, Homebrew, Java, or Ghidra.");
		};
		reviewTitle = (action) => {
			switch (action.kind) {
				case "configure_client": return `Connect REA to ${action.label}`;
				case "install_skill": return action.id === "install_skill:claude_code" ? "Add REA's guide for Claude Code" : "Add REA's guide for your AI agents";
				case "install_hopper": return "Install Hopper, a tool for analyzing compiled programs";
				case "install_agentenv": return `Install ${action.label}`;
				case "pack_build_runtime": return "Create REA's build-computer archive";
			}
		};
		reviewTarget = (action) => {
			if (action.backupPath !== undefined) return `Changes ${action.target} (a backup is kept at ${action.backupPath})`;
			if (action.target === "system package manager") return "Uses your system's package manager";
			switch (action.operation) {
				case "create": return `Adds ${action.target}`;
				case "update": return `Changes ${action.target}`;
				case "install": return `Adds or updates ${action.target}`;
			}
		};
		cancelledDecision = () => {
			cancel("Setup cancelled. No changes were made.", promptStreams);
			return {
				approved: false,
				selectedActionIds: [],
				cancelled: true
			};
		};
		writeLine = (line) => {
			process.stderr.write(`${line}\n`);
		};
	})))();
}

// dist/cli/clientNameInput.js
var supportedClientIds, normalizedClientName, resolveSupportedClientName, unknownClientMessage, resolvedClientInput, supportedClientSchema, skillClientIds, skillClientSchema;
function init_clientNameInput() {
	return (init_clientNameInput = __esmMin((() => {
		init_SupportedClients();
		init_commandSuggestion();
		supportedClientIds = SUPPORTED_CLIENT_DEFINITIONS.map(({ name }) => name);
		normalizedClientName = (input) => input.trim().toLowerCase().replace(/[-_\s]+/gu, "_");
		resolveSupportedClientName = (input) => {
			const key = normalizedClientName(input);
			return supportedClientIds.find((id) => id === key) ?? supportedClientIds.find((id) => (supportedClientDefinition(id).mcpAdd?.aliases ?? []).some((alias) => normalizedClientName(alias) === key));
		};
		unknownClientMessage = (input, candidates) => {
			if (typeof input !== "string") return undefined;
			const key = normalizedClientName(input);
			const suggestion = key === "" ? undefined : suggestCommand(key, candidates);
			return suggestion === undefined ? `Unknown client '${input}'. Supported clients: ${candidates.join(", ")}.` : `Unknown client '${input}'. Did you mean '${suggestion}'?`;
		};
		resolvedClientInput = (value) => typeof value === "string" ? resolveSupportedClientName(value) ?? value : value;
		supportedClientSchema = z.preprocess(resolvedClientInput, z.enum(supportedClientIds, { error: (issue) => unknownClientMessage(issue.input, supportedClientIds) }));
		skillClientIds = ["shared", ...supportedClientIds];
		skillClientSchema = z.preprocess((value) => typeof value === "string" && normalizedClientName(value) === "shared" ? "shared" : resolvedClientInput(value), z.union([z.literal("shared"), z.enum(supportedClientIds)], { error: (issue) => unknownClientMessage(issue.input, skillClientIds) }));
	})))();
}

// dist/cli/setupCommands.js
var setupCommands_exports = /* @__PURE__ */ __exportAll({ registerSetupCommands: () => registerSetupCommands });
var registerSetupCommands, registerSetupCommand, registerDoctorCommand, registerMaintenanceCommands, runSetupCommand, setupRunOptions, setupIsInteractive, hasInteractiveTerminal, doctorScope;
function init_setupCommands() {
	return (init_setupCommands = __esmMin((() => {
		init_HostPlatform();
		init_commandCancellation();
		init_snapshotEnvironment();
		init_doctorProviderIds();
		init_SetupTypes();
		init_UninstallFailure();
		init_homeDirectory();
		init_localPath();
		init_configurationErrors();
		init_mcpToolFamilies();
		init_UpdateFailure();
		init_mcpToolCatalogProfile();
		init_interactiveSetup();
		init_identity();
		init_cliLogging();
		init_cliCommandNames();
		init_commandRegistry();
		init_clientNameInput();
		registerSetupCommands = (cli, logger, environment, savedDefaults) => {
			registerSetupCommand(cli, logger, environment, savedDefaults);
			registerDoctorCommand(cli, logger, environment, savedDefaults);
			registerMaintenanceCommands(cli, logger, omitEnvironmentSettings(environment, savedDefaults));
		};
		registerSetupCommand = (cli, logger, environment, savedDefaults) => {
			registerCliCommand(cli, CLI_COMMANDS.setup, {
				description: "Configure agent integrations and optional analysis providers",
				outputPolicy: "agent-only",
				options: z.object({
					yes: z.boolean().default(false).describe("Approve user-owned setup actions without prompting"),
					installHopper: z.boolean().default(false).describe("Also approve Hopper installation with --yes"),
					desktopBuild: z.boolean().default(false).describe("Prepare this host for desktop builds: pack REA's build-computer runtime and record the build settings in the selected registrations"),
					installAgentenv: z.boolean().default(false).describe("With --desktop-build, also install the agentenv-framework release bundles target with uv"),
					client: z.array(supportedClientSchema).default([]).describe("Agent integration to configure; repeat for multiple agents"),
					skillClient: z.array(skillClientSchema).default([]).describe("Existing client skill destination to update; repeatable"),
					toolFamilies: z.string().optional().refine((value) => value === undefined || mcpToolFamiliesSchema.safeParse(value).success, { message: toolFamiliesConstraint }).describe("Comma-separated tool families this registration advertises; omit to preserve the saved selection, or advertise every tool if none is saved. To restore every tool, remove REA_MCP_TOOL_FAMILIES from the client's registration and restart the client."),
					toolCatalogProfile: mcpToolCatalogProfileSchema.optional().describe("MCP catalog: full advertises every in-scope tool; hot-cold loads tools on demand and requires client catalog refresh. Omit to preserve the saved profile, or use full if none is saved. Restart the client after changing it."),
					allDetected: z.boolean().default(false).describe("Configure every detected supported agent"),
					skill: z.boolean().optional().describe("Override the bundled skill included with agent integrations"),
					dryRun: z.boolean().default(false).describe("Print the resolved plan without applying it"),
					accessible: z.boolean().default(false).describe("Use sequential accessible setup prompts")
				}),
				alias: { yes: "y" },
				run: ({ options, structuredOutput, stdoutIsTerminal }) => withCommandCancellation((signal) => logCliCommand(logger, CLI_COMMANDS.setup, () => runSetupCommand({
					options,
					structuredOutput,
					stdoutIsTerminal
				}, environment, signal, savedDefaults), isSetupFailure))
			});
		};
		registerDoctorCommand = (cli, logger, environment, savedDefaults) => {
			registerCliCommand(cli, CLI_COMMANDS.doctor, {
				description: "Check whether REA is ready",
				options: z.object({
					target: localPathStringSchema.optional().describe("Optional app path to check"),
					client: z.array(supportedClientSchema).default([]).describe("Agent registration whose readiness is required; repeatable"),
					provider: z.array(z.enum(DOCTOR_PROVIDER_IDS)).default([]).describe("Deep-analysis provider, or desktop_build for a desktop build host, whose readiness is required"),
					skill: z.boolean().optional().describe("Require the installed REA skill identity to be aligned")
				}),
				run: ({ options }) => withCommandCancellation((signal) => logCliCommand(logger, "doctor", async () => {
					const [{ runDoctorOwned }, { createSystemDoctorHost }] = await Promise.all([import("./Doctor-CO9iKSx4.js").then((n) => (n.init_Doctor(), n.Doctor_exports)), import("./doctorRuntime-BrkHJ0MK.js")]);
					return runDoctorOwned(options.target, createSystemDoctorHost(environment, signal, HOST_PLATFORM, savedDefaults), doctorScope(options));
				}, (report) => report.healthy ? false : "completedReport"))
			});
		};
		registerMaintenanceCommands = (cli, logger, environment) => {
			registerCliCommand(cli, CLI_COMMANDS.uninstall, {
				description: "Remove REA-owned agent configuration and skill files",
				options: z.object({
					project: localPathStringSchema.optional().describe("Remove owned registrations from supported project configuration files in this directory only"),
					purgeData: z.boolean().default(false).describe("Also remove REA caches and state")
				}),
				run: ({ options }) => logCliCommand(logger, "uninstall", async () => {
					if (options.project !== undefined && options.purgeData) throw new ConfigurationError("--project cannot be combined with --purge-data.");
					const { runUninstall, systemUninstallHost } = await import("./application__Uninstall-B3uvuShC.js");
					return runUninstall(options.purgeData, systemUninstallHost(homeDirectoryFromEnvironment(environment, HOST_PLATFORM.platform), undefined, environment, HOST_PLATFORM.platform, undefined, options.project));
				}, isUninstallFailure)
			});
			registerCliCommand(cli, CLI_COMMANDS.update, {
				description: "Update this REA installation and verify the installed release",
				run: ({ structuredOutput }) => logCliCommand(logger, CLI_COMMANDS.update, async () => {
					const [{ runUpdate }, { systemUpdateHost }] = await Promise.all([import("./Update-DcoS3P7x.js").then((n) => (n.init_Update(), n.Update_exports)), import("./application__UpdateRuntime-BKfE_Obp.js")]);
					return runUpdate(PRODUCT_IDENTITY.packageVersion, systemUpdateHost(undefined, undefined, environment, HOST_PLATFORM.platform), structuredOutput ? "structured" : "human");
				}, isUpdateFailure)
			});
		};
		runSetupCommand = async (input, environment, signal, savedDefaults) => {
			const { options } = input;
			const interactive = setupIsInteractive(options, input.structuredOutput, input.stdoutIsTerminal);
			const journey = createSetupJourney();
			const [{ runSetup }, { systemSetupHost }, { createSystemDoctorHost }] = await Promise.all([
				import("./application__Setup-D6bI6toM.js"),
				import("./SetupHost-Bd33foUt.js").then((n) => (n.init_SetupHost(), n.SetupHost_exports)),
				import("./doctorRuntime-BrkHJ0MK.js")
			]);
			const result = await runSetup({
				...setupRunOptions(input, interactive),
				signal
			}, systemSetupHost(createSystemDoctorHost(environment, signal, HOST_PLATFORM, savedDefaults, "user"), environment, savedDefaults), interactive ? (actions, context) => confirmInteractiveSetup(actions, options.accessible, context, signal, journey) : undefined);
			if (interactive) renderInteractiveSetupResult(result, environment, journey);
			else if (!input.structuredOutput && input.stdoutIsTerminal) {
				if (result.status === "planned") renderSetupPlan(result.plannedActions, result.remediation, "Dry run complete. No changes were made.");
				else if (result.status === "needs_confirmation") renderSetupPlan(result.plannedActions, result.remediation, "No changes were made.");
				else renderInteractiveSetupResult(result, environment, journey);
			}
			return result;
		};
		setupRunOptions = (input, interactive) => {
			const { options } = input;
			const desktopBuild = options.desktopBuild || options.installAgentenv;
			const hasSkillClients = options.skillClient.length > 0;
			const hasSelectedClients = options.client.length > 0 || hasSkillClients;
			const agentIntegrationSelected = options.allDetected || hasSelectedClients || desktopBuild;
			const hasExplicitScope = agentIntegrationSelected || options.skill !== undefined || options.installHopper;
			const installSkill = options.skill ?? agentIntegrationSelected;
			return {
				approved: options.yes && !options.dryRun,
				installHopper: options.installHopper,
				structured: input.structuredOutput || options.dryRun,
				dryRun: options.dryRun,
				allDetectedClients: options.allDetected,
				proposeHopper: interactive || options.installHopper,
				...desktopBuild ? {
					desktopBuild: true,
					installAgentenv: options.installAgentenv
				} : {},
				...hasSelectedClients ? { clientIds: options.client } : {},
				...hasSkillClients ? { skillClientIds: options.skillClient } : {},
				...hasExplicitScope ? { installSkill } : {},
				...options.toolFamilies === undefined ? {} : { toolFamilies: options.toolFamilies },
				...options.toolCatalogProfile === undefined ? {} : { toolCatalogProfile: options.toolCatalogProfile },
				...interactive ? { onProgress: renderSetupProgress } : {},
				...hasSelectedClients && !options.allDetected ? { readinessScope: {
					clients: options.client,
					...hasSkillClients ? { skillClients: options.skillClient } : {},
					providers: [...options.installHopper ? ["hopper"] : [], ...desktopBuild ? [DESKTOP_BUILD_PROVIDER_ID] : []],
					skill: installSkill
				} } : {}
			};
		};
		setupIsInteractive = (options, structuredOutput, stdoutIsTerminal) => !options.yes && !options.dryRun && !structuredOutput && hasInteractiveTerminal(stdoutIsTerminal);
		hasInteractiveTerminal = (stdoutIsTerminal) => process.stdin.isTTY === true && stdoutIsTerminal && process.stderr.isTTY === true;
		doctorScope = (options) => options.client.length === 0 && options.provider.length === 0 && options.skill === undefined ? undefined : {
			clients: options.client,
			providers: options.provider,
			skill: options.skill === true
		};
	})))();
}

export { SYSTEM_PACKAGE_MANAGER_TARGET, init_SetupNextStep, init_SetupTypes, init_setupCommands, setupCommands_exports, setupNextStep };