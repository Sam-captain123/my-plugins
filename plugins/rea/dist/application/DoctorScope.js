import { uniqueSorted } from "../domain/canonicalOrdering.js";
import { blocksProcessStart } from "../config/processStart.js";
import { manualRegistrationRemediation } from "./SupportedClients.js";
import { isDesktopBuildInformationalCheck } from "./DesktopBuildDoctor.js";
import { DESKTOP_BUILD_PROVIDER_ID, isDesktopBuildCheck, } from "../domain/doctorProviderIds.js";
/**
 * Select the registered clients with the configured or discovered providers;
 * absent when nothing is set up. Hopper is selected by presence, not
 * readiness, so a found but failing Hopper stays visible.
 */
export const selectConfiguredDoctorScope = (clients, providers) => {
    const selectedProviders = uniqueSorted([
        ...(providers.providerInspections ?? [])
            .filter(({ configured }) => configured)
            .map(({ id }) => id),
        ...(providers.hopperConfigured || providers.hopperDiscovered === true
            ? ["hopper"]
            : []),
    ]);
    return clients.length === 0 && selectedProviders.length === 0
        ? undefined
        : { clients: uniqueSorted(clients), providers: selectedProviders };
};
/**
 * Judge a configured selection as `rea doctor` judges its explicit scope. The
 * facts must be the ones that scope collects, including the skill copies of
 * the selected clients rather than every installed copy.
 */
export const configuredDoctorScope = (input) => {
    const { clients, providers } = input.selection;
    const skill = input.skillInstalled;
    const judged = scopeDoctorChecks({
        ...input,
        scope: {
            mode: "explicit",
            clients,
            providers,
            skill,
            target: input.target,
        },
    });
    const argv = [
        ...input.launcher,
        "doctor",
        ...clients.flatMap((client) => ["--client", client]),
        ...providers.flatMap((provider) => ["--provider", provider]),
        ...(skill ? ["--skill"] : []),
        // Attached, so a flag-shaped path such as `--json` or PowerShell's
        // stop-parsing `--%` stays the option's value rather than a token.
        ...(input.target === null ? [] : [`--target=${input.target}`]),
    ];
    return {
        clients,
        providers,
        skill,
        healthy: judged.healthy,
        argv,
        command: argv
            .map((argument) => shellArgument(argument, input.platform))
            .join(" "),
        failing_checks: judged.scopeChecks.filter(({ ok }) => !ok),
    };
};
/**
 * Quote one argument only when it needs it: single quotes with doubled quotes
 * for PowerShell, REA's documented Windows shell, or POSIX escaping elsewhere.
 * PowerShell also gives a leading `@` (splatting, `@()`, `@{}`) and `,` (array
 * construction) special meaning in argument mode, so those are quoted there.
 */
const shellArgument = (value, platform) => {
    if (platform === "win32")
        return /^(?!@)[\w./:@%+=-]+$/u.test(value)
            ? value
            : `'${value.replaceAll("'", "''")}'`;
    return /^[\w./:@%+=,-]+$/u.test(value)
        ? value
        : `'${value.replaceAll("'", "'\\''")}'`;
};
/** Normalize a caller-selected doctor readiness boundary. */
export const normalizeDoctorScope = (requested, target) => ({
    mode: requested === undefined ? "audit-wide" : "explicit",
    clients: uniqueSorted(requested?.clients ?? []),
    ...(requested?.skillClients === undefined
        ? {}
        : { skill_clients: uniqueSorted(requested.skillClients) }),
    providers: uniqueSorted(requested?.providers ?? []),
    skill: requested?.skill === true,
    target: target ?? null,
});
/** Evaluate audit-wide health while treating unconfigured providers as optional. */
export const doctorHealthy = (checks, providers) => {
    const { providerInspections } = providers;
    const requiredChecksPass = checks.every(({ name, ok }) => {
        if (isDesktopBuildCheck(name) || ok)
            return true;
        // Validate the supplied setting independently of provider discovery.
        if (providerInspections === undefined ||
            name === "hopper-startup-timeout" ||
            !isProviderCheck(name, providerInspections))
            return false;
        if (isHopperCheck(name))
            return !providers.hopperConfigured;
        return !providerInspections.some(({ id, configured }) => configured && doctorProviderCheckName(id, name));
    });
    return (requiredChecksPass &&
        (providerInspections === undefined ||
            providers.hopperAvailable ||
            providerInspections.some(({ available }) => available)));
};
/** Partition diagnostics into required and informational scope checks. */
export const scopeDoctorChecks = (input) => {
    const providerChecks = input.checks.filter((candidate) => isProviderCheck(candidate.name, input.providers.providerInspections));
    const coreChecks = input.checks.filter(({ name }) => name === "node" || (input.scope.target !== null && name === "target"));
    const clientChecks = input.scope.clients.map((client) => {
        const status = input.registrations.find((candidate) => candidate.client === client);
        return status === undefined
            ? undetectedRegistrationCheck(client)
            : clientRegistrationCheck(status);
    });
    const environmentChecks = input.checks.filter((check) => registrationEnvironmentInScope(check, input.scope));
    const skillChecks = input.scope.skill
        ? [selectedSkillCheck(input.skillState, input.checks)]
        : [];
    const selectedProviderChecks = input.scope.providers.flatMap((providerId) => providerId === DESKTOP_BUILD_PROVIDER_ID
        ? requiredDesktopBuildChecks(input.checks)
        : selectedProviderChecksFor(providerId, providerChecks, input.providers));
    const hopperHostChecks = input.scope.providers.includes("hopper")
        ? input.checks.filter(({ name }) => name === "host")
        : [];
    // parseConfig rejects these before the MCP server starts. Hopper's own
    // scope already includes hopper-startup-timeout through its provider checks.
    const blocksMcpStartup = (check) => check.name.startsWith("runtime-configuration:") ||
        check.name === "hopper-startup-timeout";
    const blocksProcess = (check) => {
        const setting = check.details?.setting;
        return (check.name.startsWith("runtime-configuration:") &&
            typeof setting === "string" &&
            blocksProcessStart(setting));
    };
    const exercisesMcpStartup = input.scope.clients.length > 0 || input.scope.providers.length > 0;
    const startupChecks = (exercisesMcpStartup
        ? input.checks.filter(blocksMcpStartup)
        : input.checks.filter(blocksProcess)).filter((check) => check.name !== "hopper-startup-timeout" ||
        !input.scope.providers.includes("hopper"));
    const scopeChecks = [
        ...coreChecks,
        ...startupChecks,
        ...hopperHostChecks,
        ...selectedProviderChecks,
        ...clientChecks,
        ...environmentChecks,
        ...skillChecks,
    ];
    const selectedNames = new Set(scopeChecks.map(({ name }) => name));
    return {
        healthy: coreChecks.every(({ ok }) => ok) &&
            startupChecks.every(({ ok }) => ok) &&
            hopperHostChecks.every(({ ok }) => ok) &&
            clientChecks.every(({ ok }) => ok) &&
            skillChecks.every(({ ok }) => ok) &&
            selectedProviderChecks.every(({ ok }) => ok),
        scopeChecks,
        informationalChecks: input.checks.filter(({ name }) => !selectedNames.has(name)),
    };
};
/** Follow the caller's question: a named client, or a provider it relies on. */
const registrationEnvironmentInScope = ({ name, details }, scope) => {
    const [family, client] = name.split(":");
    if (family !== "registration_environment" || client === undefined)
        return false;
    const providers = details?.providers;
    return (scope.clients.includes(client) ||
        (Array.isArray(providers) &&
            scope.providers.some((provider) => providers.includes(provider))));
};
const isHopperCheck = (name) => name.startsWith("hopper");
const isProviderCheck = (name, inspections) => isHopperCheck(name) ||
    inspections?.some(({ id }) => doctorProviderCheckName(id, name)) === true;
const selectedProviderChecksFor = (providerId, checks, providers) => {
    const selected = checks.filter(({ name }) => providerId === "hopper"
        ? isHopperCheck(name)
        : doctorProviderCheckName(providerId, name));
    const available = providerId === "hopper"
        ? providers.hopperAvailable
        : providers.providerInspections?.find(({ id }) => id === providerId)
            ?.available === true;
    if (available || selected.some(({ ok }) => !ok))
        return selected;
    return [
        ...selected,
        {
            name: `provider:${providerId}`,
            ok: false,
            classification: "missing_analysis_engine",
            detail: `Requested provider ${providerId} is unavailable.`,
            remediation: `Configure the ${providerId} provider, then rerun rea doctor.`,
        },
    ];
};
/** Informational desktop build checks stay outside the scope that decides health. */
const requiredDesktopBuildChecks = (checks) => {
    const required = checks.filter(({ name }) => isDesktopBuildCheck(name) && !isDesktopBuildInformationalCheck(name));
    return required.length > 0
        ? required
        : [
            {
                name: `provider:${DESKTOP_BUILD_PROVIDER_ID}`,
                ok: false,
                classification: "unknown",
                detail: "This doctor host does not check desktop build hosts.",
                remediation: "Run rea doctor --provider desktop_build from the CLI.",
            },
        ];
};
const undetectedRegistrationCheck = (client) => {
    const manual = manualRegistrationRemediation(client);
    return {
        name: `registration:${client}`,
        ok: false,
        classification: "config_drift",
        detail: manual === undefined
            ? `Requested client ${client} was not detected.`
            : `${client} is not registered through a local configuration file.`,
        remediation: manual ??
            `Install or select ${client}, then run rea setup --client ${client}.`,
    };
};
/** Project a detected registration for either an explicit client check or an audit. */
export const clientRegistrationCheck = (status) => {
    const aligned = status.state === "aligned";
    return {
        name: `registration:${status.client}`,
        ok: aligned,
        classification: aligned
            ? "healthy"
            : status.state === "unknown"
                ? "unknown"
                : "config_drift",
        detail: status.config_path,
        ...(status.scope === undefined ? {} : { details: { scope: status.scope } }),
        ...(aligned ? {} : { remediation: status.remediation }),
    };
};
const selectedSkillCheck = (state, checks) => checks.find(({ name }) => name === "skill:identity") ?? {
    name: "skill:identity",
    ok: state === "aligned",
    classification: state === "aligned"
        ? "healthy"
        : state === "unknown"
            ? "unknown"
            : "config_drift",
    ...(state === "aligned"
        ? { detail: "Installed REA skill identity is aligned." }
        : {
            remediation: state === "unmanaged"
                ? "Use regular skill directories, or run rea setup with --skill=false to configure the client without installing the skill."
                : state === "unknown"
                    ? "Verify access to the reported skill files before retrying."
                    : "Run rea setup to update the installed REA skill.",
        }),
};
const doctorProviderCheckName = (providerId, name) => name === providerId || name.startsWith(`${providerId}-`);
