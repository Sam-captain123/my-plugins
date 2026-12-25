import { HOST_PLATFORM } from "../platform/HostPlatform.js";
import { cancel, confirm, intro, isCancel, multiselect, outro, } from "@clack/prompts";
import { SYSTEM_PACKAGE_MANAGER_TARGET, } from "../application/SetupTypes.js";
import { clientDisplayName } from "../application/SupportedClients.js";
import { humanList, readySetupClients, } from "../application/SetupNextStep.js";
import { invokingPackageRunner } from "../application/ClientRegistrationIdentity.js";
const promptStreams = {
    input: process.stdin,
    output: process.stderr,
    withGuide: true,
};
export const createSetupJourney = () => ({ introduced: false });
export const confirmInteractiveSetup = async (actions, accessible, context, signal, journey = createSetupJourney()) => {
    if (!journey.introduced) {
        journey.introduced = true;
        intro("REA setup", promptStreams);
        writeLine("│  Understand local apps and binaries from your terminal or agent.");
        renderDetectedSummary(context?.clientStates ?? []);
        renderKeyboardHelp(accessible);
    }
    if (context?.stage === "select") {
        const selected = await selectSetupActions(actions, accessible, context, signal);
        return selected === undefined
            ? cancelledDecision()
            : { approved: false, selectedActionIds: selected };
    }
    if (actions.length === 0)
        return { approved: true, selectedActionIds: [] };
    renderPreflight(actions);
    if (context?.remediation !== undefined) {
        writeLine("│");
        writeLine(`│  ${context.remediation}`);
    }
    const approved = await confirm({
        ...promptStreams,
        ...(signal === undefined ? {} : { signal }),
        message: actions.length === 1
            ? "Apply this change?"
            : `Apply these ${String(actions.length)} changes?`,
        initialValue: true,
        active: "Yes, apply",
        inactive: "No, cancel",
        vertical: accessible,
    });
    if (isCancel(approved) || !approved)
        return cancelledDecision();
    return { approved: true, selectedActionIds: actions.map(({ id }) => id) };
};
export const renderSetupProgress = (event) => {
    const [symbol, status] = event.state === "started"
        ? ["◇", "working…"]
        : event.state === "completed"
            ? ["◆", "done"]
            : event.state === "warning"
                ? ["!", "needs attention"]
                : ["✗", "failed"];
    const suffix = event.detail === undefined ? "" : ` · ${event.detail}`;
    writeLine(`${symbol}  ${event.label}: ${status}${suffix}`);
};
export const renderSetupPlan = (actions, remediation, closing) => {
    intro("REA setup plan", promptStreams);
    renderPreflight(actions);
    if (remediation !== undefined) {
        writeLine("│");
        writeLine(`│  ${remediation}`);
    }
    outro(closing, promptStreams);
};
export const renderInteractiveSetupResult = (result, environment = process.env, journey) => {
    if (result.status === "planned" || result.status === "cancelled")
        return;
    if (journey !== undefined && !journey.introduced) {
        journey.introduced = true;
        intro("REA setup", promptStreams);
    }
    if (result.status === "ready") {
        const { nextStep } = result;
        renderReadyCapabilities(result, nextStep);
        if (nextStep !== undefined)
            outro(readyNextStep(nextStep, environment), promptStreams);
        return;
    }
    writeLine(`!  ${result.remediation ?? "Setup needs attention."}`);
    for (const resource of result.cleanup?.resources ?? [])
        writeLine(`   Pending cleanup: ${resource}`);
    outro(`Run \`${cliInvocation(environment)} doctor\` for the remaining checks.`, promptStreams);
};
const selectSetupActions = async (actions, accessible, context, signal) => {
    const clientStates = context.clientStates.filter(({ client }) => client.format !== "unsupported");
    const initial = new Set(context.selectedClientIds);
    let selectedClientIds;
    for (;;) {
        selectedClientIds = accessible
            ? await selectClientsAccessibly(clientStates, initial, signal)
            : await selectClients(clientStates, initial, signal);
        if (selectedClientIds === undefined)
            return undefined;
        if (selectedClientIds.length > 0 || clientStates.length === 0)
            break;
        const proceed = await confirm({
            ...promptStreams,
            ...(signal === undefined ? {} : { signal }),
            message: "No agent selected, so your AI agent won't be able to use REA. Continue anyway?",
            initialValue: false,
            active: "Yes, continue",
            inactive: "No, choose an agent",
            vertical: accessible,
        });
        if (isCancel(proceed))
            return undefined;
        if (proceed)
            break;
    }
    const selectedActionIds = selectedClientIds.map((id) => `configure_client:${id}`);
    const skill = actions.find(({ kind }) => kind === "install_skill");
    if (skill !== undefined) {
        if (selectedClientIds.length > 0)
            selectedActionIds.push(skill.id);
        else {
            const included = await confirm({
                ...promptStreams,
                ...(signal === undefined ? {} : { signal }),
                message: "Add REA's guide for AI agents that run REA from the terminal?",
                initialValue: false,
                vertical: accessible,
            });
            if (isCancel(included))
                return undefined;
            if (included)
                selectedActionIds.push(skill.id);
        }
    }
    const hopper = actions.find(({ kind }) => kind === "install_hopper");
    if (hopper !== undefined) {
        const included = await confirm({
            ...promptStreams,
            ...(signal === undefined ? {} : { signal }),
            message: "Install Hopper for deep binary analysis?",
            initialValue: false,
            vertical: accessible,
        });
        if (isCancel(included))
            return undefined;
        if (included)
            selectedActionIds.push(hopper.id);
    }
    return selectedActionIds;
};
const clientHint = (state) => state.configured
    ? "REA already configured · selected from existing configuration"
    : state.client.configPathError !== undefined
        ? state.client.configPathError
        : state.status === "invalid"
            ? "Existing configuration needs repair before setup"
            : state.status === "foreign"
                ? "Another program uses the name rea here · rename or remove it first"
                : state.detected
                    ? "Detected on this computer"
                    : "Not detected · configuration is still available";
const selectClients = async (states, initial, signal) => {
    if (states.length === 0)
        return [];
    const selection = await multiselect({
        ...promptStreams,
        ...(signal === undefined ? {} : { signal }),
        message: "Which agents should use REA?",
        options: states.map((state) => ({
            value: state.client.name,
            label: clientDisplayName(state.client.name),
            hint: clientHint(state),
        })),
        initialValues: states
            .filter(({ client }) => initial.has(client.name))
            .map(({ client }) => client.name),
        required: false,
        maxItems: Math.max(3, Math.min(states.length, (process.stderr.rows ?? 24) - 8)),
        showInstructions: true,
    });
    return isCancel(selection) ? undefined : selection;
};
const selectClientsAccessibly = async (states, initial, signal) => {
    const selected = [];
    for (const state of states) {
        const included = await confirm({
            ...promptStreams,
            ...(signal === undefined ? {} : { signal }),
            message: `Configure ${clientDisplayName(state.client.name)}? ${clientHint(state)}`,
            initialValue: initial.has(state.client.name),
            vertical: true,
        });
        if (isCancel(included))
            return undefined;
        if (included)
            selected.push(state.client.name);
    }
    return selected;
};
const renderDetectedSummary = (states) => {
    const detected = states.filter(({ detected }) => detected);
    writeLine("│");
    writeLine(detected.length === 0
        ? "◆  No agents detected. Choose any supported agent below."
        : `◆  Detected: ${humanList(detected.map(({ client }) => clientDisplayName(client.name)))}`);
};
const renderKeyboardHelp = (accessible) => {
    writeLine("│");
    writeLine(accessible
        ? "│  Keys: Enter answer · Ctrl-C cancel"
        : "│  Keys: ↑/↓ navigate · Space toggle · Enter confirm · Ctrl-C cancel");
};
const cliInvocation = (environment) => {
    const runner = invokingPackageRunner(environment, HOST_PLATFORM.platform);
    return runner === undefined ? "rea" : `${runner} rea-agents`;
};
const renderReadyCapabilities = (result, nextStep) => {
    writeLine("◆  What you can do now");
    const readyClients = readySetupClients(result.clients, result.doctor);
    writeLine(readyClients.length > 0
        ? `│  Agents that can use REA: ${humanList(readyClients.map(clientDisplayName))}`
        : "│  No AI agent is connected to REA yet.");
    const providers = readyProviders(result);
    if (providers.length > 0)
        writeLine(`│  Deep analysis: ${humanList(providers)}`);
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
const readyNextStep = (nextStep, environment) => nextStep.action === "connect_client"
    ? `Next: to use REA from your AI agent, run \`${cliInvocation(environment)} setup\` again, make sure your agent is selected, then press Enter.`
    : `Next: ${nextStep.message}`;
const readyProviders = (result) => result.doctor.availableProviders.map(displayProviderId);
const PROVIDER_DISPLAY_NAMES = {
    ida: "IDA",
    jadx: "JADX",
};
const displayProviderId = (id) => PROVIDER_DISPLAY_NAMES[id] ??
    (id.length === 0 ? id : `${id[0]?.toUpperCase() ?? ""}${id.slice(1)}`);
const renderPreflight = (actions) => {
    writeLine("│");
    writeLine("◆  Setup will make these changes");
    for (const action of actions) {
        writeLine("│");
        writeLine(`│  ${reviewTitle(action)}`);
        if (action.prerequisite !== undefined)
            writeLine(`│     Before you approve: ${action.prerequisite}`);
        writeLine(`│     ${reviewTarget(action)}`);
        for (const origin of action.networkOrigins ?? [])
            writeLine(`│     Downloads from: ${origin}`);
        for (const command of action.commands ?? [])
            writeLine(`│     Runs: ${command}`);
    }
    writeLine("│");
    writeLine("│  Your other settings stay as they are. Setup won't install or update Node.js, npm, Homebrew, Java, or Ghidra.");
};
const reviewTitle = (action) => {
    switch (action.kind) {
        case "configure_client":
            return `Connect REA to ${action.label}`;
        case "install_skill":
            return action.id === "install_skill:claude_code"
                ? "Add REA's guide for Claude Code"
                : "Add REA's guide for your AI agents";
        case "install_hopper":
            return "Install Hopper, a tool for analyzing compiled programs";
        case "install_agentenv":
            return `Install ${action.label}`;
        case "pack_build_runtime":
            return "Create REA's build-computer archive";
    }
};
const reviewTarget = (action) => {
    if (action.backupPath !== undefined)
        return `Changes ${action.target} (a backup is kept at ${action.backupPath})`;
    if (action.target === SYSTEM_PACKAGE_MANAGER_TARGET)
        return "Uses your system's package manager";
    switch (action.operation) {
        case "create":
            return `Adds ${action.target}`;
        case "update":
            return `Changes ${action.target}`;
        case "install":
            return `Adds or updates ${action.target}`;
    }
};
const cancelledDecision = () => {
    cancel("Setup cancelled. No changes were made.", promptStreams);
    return {
        approved: false,
        selectedActionIds: [],
        cancelled: true,
    };
};
const writeLine = (line) => {
    process.stderr.write(`${line}\n`);
};
