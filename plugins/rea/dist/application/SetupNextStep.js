import { NATIVE_ANALYSIS_PROVIDER_IDS } from "../domain/providerSelection.js";
import { clientDisplayName } from "./SupportedClients.js";
const addAnalysisToolMessage = (tools) => {
    if (tools.offerHopper)
        return "To look inside compiled programs, add Hopper (its free demo mode works with REA) or Ghidra: rea.tools/get-started/#native. You can ask your agent to set it up.";
    const programs = tools.platform === "win32"
        ? "programs such as .exe files"
        : "compiled programs";
    return `To look inside ${programs}, add Ghidra, a free tool that turns compiled programs into readable code: rea.tools/get-started/#ghidra. You can ask your agent to set it up.`;
};
export const SETUP_EXAMPLE_REQUEST = "Use REA to find out how [a feature] works in [an app on this computer].";
export const humanList = (values, type = "conjunction") => new Intl.ListFormat("en", { type }).format(values);
export const changedSetupClients = (clients) => Object.entries(clients)
    .filter(([, client]) => client.status === "configured")
    .map(([id]) => id);
export const readySetupClients = (clients, doctor) => [
    ...new Set([
        ...(doctor.identity?.registrations ?? [])
            .filter(({ state }) => state === "aligned")
            .map(({ client }) => client),
        ...changedSetupClients(clients),
    ]),
];
export const setupNextStep = (clients, doctor, tools) => {
    const step = clientNextStep(clients, doctor);
    if (tools === undefined ||
        doctor.availableProviders.some((id) => NATIVE_ANALYSIS_PROVIDER_IDS.has(id)))
        return step;
    return { ...step, addAnalysisTool: addAnalysisToolMessage(tools) };
};
const clientNextStep = (clients, doctor) => {
    const changed = changedSetupClients(clients);
    if (changed.length > 0) {
        const names = humanList(changed.map(clientDisplayName));
        return {
            action: "restart_clients",
            clients: changed,
            message: `Restart ${names} to load REA, then ask ${changed.length === 1 ? "it" : "one of them"} to use REA.`,
            exampleRequest: SETUP_EXAMPLE_REQUEST,
        };
    }
    const ready = readySetupClients(clients, doctor);
    if (ready.length > 0)
        return {
            action: "open_clients",
            clients: ready,
            message: `Open ${humanList(ready.map(clientDisplayName), "disjunction")} and ask it to use REA.`,
            exampleRequest: SETUP_EXAMPLE_REQUEST,
        };
    return {
        action: "connect_client",
        clients: [],
        message: "No AI agent can use REA yet. Run REA setup again and choose an agent.",
    };
};
