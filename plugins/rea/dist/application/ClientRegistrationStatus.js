import { claudeCodeMcpBlock, readClaudeCodeMcpPolicy, } from "./ClaudeCodeMcpPolicy.js";
import { qwenMcpRegistrationBlock, qwenMcpWorkspacePath, readQwenMcpSettings, } from "./QwenMcpSettings.js";
import { clientProjectConfigurationPaths, } from "./SupportedClientLocations.js";
import { RegularFileCleanupFailure } from "../filesystem/OwnedRegularFile.js";
import { HOST_PLATFORM } from "../platform/HostPlatform.js";
import { readClientPolicyBlock } from "./GeminiClientSettings.js";
import { throwCleanupFailure, contributingRegistrationSource, hasProjectRegistrationContribution, inlineRegistrationOrigins, readConfigurationFile, readEffectiveClientRegistrationConfiguration, resolveClientProjectConfiguration, } from "./ClientConfigurationFiles.js";
import { effectiveClientServer, clientConfigurationHasRequiredVersion, } from "./ClientConfigurationDocument.js";
import { lstat, stat } from "node:fs/promises";
import { err, ok } from "../domain/result.js";
import { PRODUCT_IDENTITY } from "../identity.js";
import { CURRENT_ENTRYPOINT_PATH } from "../process/CurrentEntrypointPath.js";
import { clientDeadlineAdvisories, planClientDeadlines, } from "./ClientDeadlines.js";
import { inspectClientRegistrationCommand, managedClientLauncher, transientClientLauncherPaths, } from "./ClientRegistrationIdentity.js";
import { clientDeadlines, clientEvidencePaths, clientOwnershipEvidencePaths, manualRegistrationRemediation, resolveSupportedClients, tccDisclaimingClientDisplayName, } from "./SupportedClients.js";
import { compareUnicodeCodePoints } from "../domain/unicodeCodePointOrder.js";
import { dshDocument } from "./DshCordisPatch.js";
import { clientRegistrationCommandLookup, clientRegistrationEnvironment, clientRegistrationEnvironmentDetailsWithBudget, recordedProviderSettings, registrationRecordsSetting, } from "./ClientRegistrationEnvironment.js";
import { clientRegistrationActivation, clientRegistrationOwnership, parseClientRegistrationPolicy, clientRegistrationOwnershipRemediation, setupPreservedActivation, } from "./ClientRegistration.js";
import { admitClientStdioConnection } from "./ClientRegistrationConnection.js";
import { errorMessage } from "../kernel/errorMessage.js";
import { isMissingPathError } from "../filesystem/isMissingPathError.js";
import { isEnoentError } from "./ClientConfigPath.js";
export const readClientRegistrationStatuses = async (home, currentCommandPath = CURRENT_ENTRYPOINT_PATH, options) => (await readClientRegistrationInspections(home, currentCommandPath, options)).map(({ status }) => status);
const runningRegistrationView = (configuration) => {
    const path = configuration.overridingConfigPath;
    if (path === undefined)
        return configuration;
    const { scope: _scope, ...facts } = configuration;
    const view = { ...facts, configPath: path };
    const activation = configuration.overridingActivationPath;
    const launcher = configuration.overridingLauncherPath;
    if (activation !== undefined) {
        delete view.activationScope;
        view.activationConfigPath = activation;
    }
    if (launcher !== undefined) {
        delete view.launcherScope;
        view.launcherConfigPath = launcher;
    }
    return view;
};
export const readClientRegistrationInspections = async (home, currentCommandPath = CURRENT_ENTRYPOINT_PATH, options) => {
    const inspections = [];
    const cwd = options.scope === "user" || options.platform !== HOST_PLATFORM.platform
        ? undefined
        : process.cwd();
    const preferManaged = managedClientLauncher(currentCommandPath, options.environment ?? process.env, options.platform) !== undefined;
    for (const client of await resolveSupportedClients(home, options.platform, options.environment, options.systemPaths, options.resources)) {
        if (options.evidence === "ownership" &&
            client.registrationOwner !== undefined)
            continue;
        let migrationAdvisory;
        let caution = client.inlineConfiguration?.caution;
        const record = (status, activation = "unknown", readOnlyRegistration = false) => {
            const withMigration = migrationAdvisory === undefined
                ? status
                : { ...status, migration_advisory: migrationAdvisory };
            const withCaution = caution === undefined || status.remediation?.includes(caution) === true
                ? withMigration
                : withMigration.state === "aligned"
                    ? {
                        ...withMigration,
                        advisory: [status.advisory, caution].filter(Boolean).join(" "),
                    }
                    : {
                        ...withMigration,
                        remediation: [status.remediation, caution]
                            .filter(Boolean)
                            .join(" "),
                    };
            inspections.push({
                status: withCaution,
                activation,
                client,
                ...(readOnlyRegistration ? { readOnlyRegistration: true } : {}),
            });
        };
        let selectedConfigPath = client.configPath;
        let selectedScope;
        const recordUnavailable = (state, { path = selectedConfigPath, scope = selectedScope, commandIdentity = "unknown", message = remediation(client, path, scope), } = {}) => record({
            client: client.name,
            config_path: path,
            ...(scope === undefined ? {} : { scope }),
            command: [],
            command_identity: commandIdentity,
            state,
            remediation: message,
        });
        const selected = options.selectedClientIds?.includes(client.name) === true;
        if (client.configPathError !== undefined) {
            recordUnavailable("unknown", {
                message: client.configPathError,
            });
            continue;
        }
        const project = await resolveClientProjectConfiguration(client, cwd, {
            environment: options.environment ?? process.env,
            platform: options.platform,
            ...(options.signal === undefined ? {} : { signal: options.signal }),
        });
        const presence = await clientEvidencePresent(client, {
            selected,
            ownership: options.evidence === "ownership",
            projectDirectory: project?.projectDirectory,
            platform: options.platform,
        });
        if (!presence.ok) {
            record({
                client: client.name,
                config_path: presence.error.path,
                command: [],
                command_identity: "unknown",
                ...("kind" in presence.error ? { scope: presence.error.scope } : {}),
                state: "kind" in presence.error ? "unknown" : "invalid",
                remediation: presence.error.detail,
            });
            continue;
        }
        if (!presence.value)
            continue;
        const manualRemediation = manualRegistrationRemediation(client.name);
        if (client.format === "unsupported") {
            if (manualRemediation !== undefined)
                recordUnavailable("manual", {
                    path: client.markerPath ?? client.configPath,
                    message: manualRemediation,
                });
            continue;
        }
        try {
            if (client.retiredConfigPaths !== undefined)
                migrationAdvisory = await retiredRegistrationAdvisory(client.retiredConfigPaths, client, currentCommandPath, options.resources);
            const managed = await readClaudeCodeMcpPolicy(client.claudeCodeManaged, options.resources);
            if (!managed.ok) {
                throwCleanupFailure(managed.error, options.resources);
                recordUnavailable("invalid", {
                    path: managed.error.path,
                    message: managed.error.detail,
                });
                continue;
            }
            const controlled = claudeCodeMcpBlock(managed.value, undefined);
            if (controlled !== undefined) {
                recordUnavailable("manual", {
                    path: controlled.path,
                    message: controlled.reason,
                });
                continue;
            }
            const configuration = await readEffectiveClientRegistrationConfiguration(client, options.resources, options.platform, project);
            if (!configuration.ok) {
                const { error } = configuration;
                throwCleanupFailure(error, options.resources);
                recordUnavailable(error.kind === "unresolved" || error.kind === "unknown_project_root"
                    ? "unknown"
                    : "invalid", {
                    path: error.path,
                    scope: error.scope === "project" ? "project" : undefined,
                    message: error.scope === "project" && error.kind !== "unknown_project_root"
                        ? `${error.detail} REA setup writes only user-level configuration and does not modify project-scoped configuration at ${error.path}. Repair or remove ${error.path}, then rerun rea doctor.`
                        : error.detail,
                });
                continue;
            }
            caution = configuration.value.upperLayerCaution;
            let effective = runningRegistrationView(configuration.value);
            let qwenBlock;
            let qwenReadOnly = false;
            let qwenApprovalUnknown = false;
            if (client.qwenMcpSettings !== undefined) {
                const qwen = await readQwenMcpSettings(client.qwenMcpSettings, effective.document, cwd, options.resources);
                if (!qwen.ok) {
                    throwCleanupFailure(qwen.error, options.resources);
                    recordUnavailable("invalid", {
                        path: qwen.error.path,
                        message: qwen.error.detail,
                    });
                    continue;
                }
                qwenBlock = qwenMcpRegistrationBlock(qwen.value);
                if (qwen.value.exclusion !== undefined && qwenBlock !== undefined) {
                    recordUnavailable("manual", {
                        path: qwen.value.exclusion.path,
                        message: qwenBlock,
                    });
                    continue;
                }
                const selectedLayer = qwen.value.selected;
                qwenApprovalUnknown = selectedLayer?.fromWorkspace === true;
                if (selectedLayer !== undefined && selectedLayer.scope !== "user") {
                    qwenReadOnly = true;
                    effective = {
                        document: selectedLayer.document,
                        configPath: selectedLayer.path,
                        launcherConfigPath: selectedLayer.path,
                        declarations: [],
                        ...(selectedLayer.scope === "project"
                            ? { scope: "project", launcherScope: "project" }
                            : {}),
                    };
                }
            }
            const { document: parsed, configPath, scope, launcherScope, launcherConfigPath, } = effective;
            const launcherPath = launcherConfigPath ?? configPath;
            const launcherRegistrationScope = launcherScope ?? scope;
            selectedConfigPath = configPath;
            selectedScope = scope;
            const reportsAbsence = selected || client.registrationApplicability !== true;
            if (parsed === undefined) {
                if (client.name === "vibe") {
                    const envPolicy = await readClientPolicyBlock(client, undefined, undefined, options.resources, options.environment ?? process.env);
                    if (envPolicy.ok && envPolicy.value !== undefined) {
                        recordUnavailable("manual", {
                            message: envPolicy.value,
                        });
                        continue;
                    }
                }
                if (reportsAbsence)
                    recordUnavailable("missing");
                continue;
            }
            const raw = effectiveClientServer(parsed, PRODUCT_IDENTITY.mcpServerKey);
            const policy = client.claudeCodeManaged !== undefined
                ? ok(claudeCodeMcpBlock(managed.value, raw)?.reason)
                : client.qwenMcpSettings !== undefined
                    ? ok(undefined)
                    : await readClientPolicyBlock(client, parsed, undefined, options.resources, options.environment ?? process.env, options.platform);
            if (!policy.ok) {
                throwCleanupFailure(policy.error, options.resources);
                recordUnavailable("invalid", {
                    message: policy.error.detail,
                });
                continue;
            }
            const policyBlock = policy.value;
            const clientMcpDisabled = (client.name === "mastracode" || client.name === "vibe") &&
                policyBlock !== undefined;
            if (raw === undefined) {
                if (client.name === "vibe" && policyBlock !== undefined) {
                    recordUnavailable("manual", {
                        message: policyBlock,
                    });
                    continue;
                }
                const editabilityError = parsed.dialect === "dsh"
                    ? dshDocument(parsed.document).editabilityError
                    : undefined;
                if (editabilityError !== undefined) {
                    recordUnavailable("invalid", {
                        message: editabilityError.message,
                    });
                    continue;
                }
                if (reportsAbsence)
                    recordUnavailable("missing");
                continue;
            }
            const effectiveClient = parsed.dialect === "zcode_fallback"
                ? {
                    ...client,
                    configPath,
                    configPaths: [configPath],
                    format: "zcode_fallback",
                }
                : client;
            const parsedRegistration = parseClientRegistrationPolicy(raw, effectiveClient);
            if (!parsedRegistration.ok) {
                const commandIdentity = clientRegistrationOwnership(raw, client, currentCommandPath, { document: parsed, environment: options.environment ?? process.env });
                record(invalidRegistrationStatus(client, effective, parsedRegistration.error, commandIdentity));
                continue;
            }
            const registration = parsedRegistration.value;
            const command = [
                registration.command,
                ...registration.args,
            ];
            const commandFacts = inspectClientRegistrationCommand(command, currentCommandPath, clientRegistrationCommandLookup(raw, client, options.environment ?? process.env, parsed.environmentKey));
            const transientPaths = transientClientLauncherPaths(command, options.environment ?? process.env, options.platform);
            const nativeApplicability = admitClientStdioConnection(raw, {
                dialect: parsed.dialect,
                profile: client.registrationProfile,
            });
            if (!nativeApplicability.ok &&
                nativeApplicability.error.kind === "invalid") {
                record(invalidRegistrationStatus(client, effective, nativeApplicability.error.cause, commandFacts.identity));
                continue;
            }
            if (qwenReadOnly) {
                const environment = clientRegistrationEnvironment(parsed, client, options.platform);
                if (!environment.ok) {
                    record(invalidRegistrationStatus(client, effective, environment.error, commandFacts.identity));
                    continue;
                }
            }
            const deadlines = clientDeadlines(client);
            const registrationEnvironment = deadlines.length > 0 || client.name === "lm_studio"
                ? await clientRegistrationEnvironmentDetailsWithBudget(parsed, client, {}, "effective", deadlines.length > 0
                    ? options.resolveProviderRequestBudget
                    : undefined, options.platform)
                : undefined;
            if (registrationEnvironment !== undefined &&
                !registrationEnvironment.ok) {
                recordUnavailable("invalid", {
                    commandIdentity: commandFacts.identity,
                    message: registrationEnvironment.error.message,
                });
                continue;
            }
            const packageReference = commandFacts.package?.reference;
            const activation = clientRegistrationActivation(registration, client, parsed);
            const packageVersion = commandFacts.package?.exactVersion;
            const packageVersionDrift = packageVersion !== undefined &&
                packageVersion !== PRODUCT_IDENTITY.packageVersion;
            const preservedActivation = activation === "disabled"
                ? setupPreservedActivation(effectiveClient, effectiveClient.format, registration)
                : undefined;
            const sharedDisabledConflict = preservedActivation?.key === "enable";
            const piDisabledConflict = preservedActivation?.key === "enabled" && scope !== "project";
            const timeoutInputs = registrationEnvironment?.ok === true
                ? registrationEnvironment.value.timeoutInputs
                : undefined;
            const deadlinePlans = timeoutInputs === undefined
                ? []
                : planClientDeadlines(deadlines, registration, timeoutInputs);
            const alignment = !nativeApplicability.ok
                ? "unknown"
                : registrationAligned({
                    registration,
                    client: effectiveClient,
                    commandFacts,
                    preferManaged,
                    deadlinePlans,
                });
            const observeProbeSetting = qwenReadOnly ||
                qwenApprovalUnknown ||
                scope === "project" ||
                hasProjectRegistrationContribution(effective)
                ? undefined
                : options.observeProbeSetting;
            const ampApprovalUnknown = client.name === "amp" &&
                scope === "project" &&
                activation === "enabled";
            const duplicates = duplicateServerOwnership(parsed, effectiveClient, currentCommandPath, options.environment ?? process.env);
            const effectiveIdentity = commandFacts.identity !== "owned"
                ? commandFacts.identity
                : (duplicates.nonOwned ?? "owned");
            const status = configuredStatus({
                client: effectiveClient,
                command,
                commandIdentity: effectiveIdentity,
                state: alignment === "unknown" ||
                    effectiveIdentity === "unknown" ||
                    qwenApprovalUnknown ||
                    ampApprovalUnknown
                    ? "unknown"
                    : activation === "enabled" &&
                        clientConfigurationHasRequiredVersion(parsed) &&
                        !packageVersionDrift &&
                        alignment === "aligned" &&
                        effectiveIdentity === "owned" &&
                        duplicates.count === 0 &&
                        transientPaths.length === 0 &&
                        (parsed.dialect !== "dsh" ||
                            dshDocument(parsed.document).ready) &&
                        policyBlock === undefined
                        ? "aligned"
                        : "stale",
                policyRemediation: (clientMcpDisabled ? policyBlock : undefined) ??
                    qwenBlock ??
                    (qwenApprovalUnknown
                        ? "Run qwen mcp list in the workspace to check its server approval."
                        : undefined) ??
                    (nativeApplicability.ok
                        ? await missingTransientLauncherRemediation(transientPaths, commandFacts.identity, effectiveClient)
                        : undefined) ??
                    (parsed.dialect !== "dsh" && effectiveIdentity !== "owned"
                        ? clientRegistrationOwnershipRemediation(effectiveIdentity, [
                            ...new Set([
                                launcherPath,
                                ...inlineRegistrationOrigins(client),
                            ]),
                        ])
                        : undefined) ??
                    (!nativeApplicability.ok
                        ? nativeApplicability.error.cause.message
                        : undefined) ??
                    policyBlock ??
                    (packageReference !== undefined &&
                        (packageVersionDrift || launcherRegistrationScope === "project")
                        ? packageLauncherRemediation(packageReference, client, {
                            path: launcherPath,
                            scope: launcherRegistrationScope,
                            preferManaged,
                        }, packageVersionDrift)
                        : alignment === "unknown"
                            ? unknownEntryPointRemediation()
                            : undefined) ??
                    (sharedDisabledConflict
                        ? sharedDisabledActivationRemediation()
                        : undefined) ??
                    (transientPaths.length > 0 && effectiveIdentity === "owned"
                        ? `The saved launcher uses a session path (${transientPaths.join(", ")}). ${remediation(effectiveClient, launcherPath, launcherRegistrationScope)}`
                        : undefined) ??
                    (commandFacts.removedNpxCache === true
                        ? `The saved launcher is in an npx cache entry that npm has removed. ${remediation(effectiveClient, launcherPath, launcherRegistrationScope, `npx ${PRODUCT_IDENTITY.packageSpecifier} setup`)}`
                        : undefined) ??
                    (commandFacts.installation === "other"
                        ? `The saved launcher starts another installed ${PRODUCT_IDENTITY.packageName} package or runtime, not the installation running this check. ${remediation(effectiveClient, launcherPath, launcherRegistrationScope)}`
                        : undefined) ??
                    (duplicates.count > 0
                        ? `Multiple "${PRODUCT_IDENTITY.mcpServerKey}" registrations exist in ${configPath}. ${remediation(effectiveClient, configPath, selectedScope)}`
                        : undefined),
                activationRemediation: piDisabledConflict
                    ? "Open /mcp in Pi and enable the REA server."
                    : undefined,
                approvalRemediation: ampApprovalUnknown
                    ? "Amp requires approval for workspace MCP servers. Run amp mcp doctor rea in the project to check its approval and connection."
                    : undefined,
                packageReference,
                advisory: timeoutInputs === undefined
                    ? undefined
                    : timeoutAdvisory(client, deadlinePlans, timeoutInputs),
                configuration: effective,
                alignmentStale: alignment === "stale",
                providerSettings: options.providerSettings === undefined || clientMcpDisabled
                    ? undefined
                    : recordedProviderSettings(parsed, client, options.providerSettings, options.platform, options.ownedProviderSetting, observeProbeSetting === undefined
                        ? undefined
                        : (name, value) => observeProbeSetting(client.name, name, value)),
                recordsHopperLauncher: tccDisclaimingClientDisplayName(client.name) !== undefined &&
                    registrationRecordsSetting(parsed, client, "HOPPER_LAUNCHER_PATH", options.platform) === true,
                activation,
            });
            record(sharedDisabledConflict && status.state !== "aligned"
                ? { ...status, manual_conflict: "shared_disabled_activation" }
                : status, clientMcpDisabled
                ? "disabled"
                : qwenApprovalUnknown || ampApprovalUnknown
                    ? "unknown"
                    : activation, qwenReadOnly);
        }
        catch (cause) {
            if (options.resources === undefined &&
                cause instanceof RegularFileCleanupFailure)
                throw cause;
            recordUnavailable(isEnoentError(cause) ? "missing" : "invalid");
        }
    }
    return inspections.sort((left, right) => compareUnicodeCodePoints(left.status.client, right.status.client));
};
const duplicateServerOwnership = (parsed, client, currentCommandPath, environment) => {
    const duplicates = parsed.duplicateServers?.[PRODUCT_IDENTITY.mcpServerKey] ?? [];
    let nonOwned;
    for (const duplicate of duplicates) {
        const identity = clientRegistrationOwnership(duplicate, client, currentCommandPath, { document: parsed, environment });
        if (identity === "foreign")
            return { count: duplicates.length, nonOwned: "foreign" };
        if (identity === "unknown")
            nonOwned ??= "unknown";
    }
    return { count: duplicates.length, nonOwned };
};
const retiredRegistrationAdvisory = async (paths, client, currentCommandPath, resources) => {
    const messages = [];
    for (const path of paths) {
        const source = await readConfigurationFile(path, client.format, resources);
        if (!source.ok) {
            throwCleanupFailure(source.error, resources);
            messages.push(`${source.error.detail} Review that former setup file for an older REA launcher.`);
            continue;
        }
        if (source.value === undefined)
            continue;
        const name = PRODUCT_IDENTITY.mcpServerKey;
        const row = effectiveClientServer(source.value, name);
        if (clientRegistrationOwnership(row, client, currentCommandPath) !== "owned")
            continue;
        messages.push(`An earlier REA registration remains in ${path}. Run rea setup --client ${client.name} to register at ${client.configPath}. If you still use the earlier file, update its ${name} launcher separately. Otherwise, remove that row from ${path} after verifying the new registration.`);
    }
    return messages.length === 0 ? undefined : messages.join(" ");
};
/** A disable that setup preserves is a manual conflict: its remediation
 * must not point at an ineffective setup run. */
const sharedDisabledActivationRemediation = () => "This shared registration row carries enable: false, which binds every reader of the shared storage, including ZCode's fallback view. REA preserves that flag, so rea setup will not change this row. Re-enable it with the product that disabled it, or remove enable: false manually, then rerun rea doctor.";
const registrationAligned = ({ registration, client, commandFacts, preferManaged, deadlinePlans, }) => {
    const { identity } = commandFacts;
    if (identity === "unknown")
        return "unknown";
    if (identity === "foreign")
        return "stale";
    if (deadlinePlans.some(({ write }) => write !== undefined))
        return "stale";
    if (client.format === "dsh" && registration.serverName !== "rea")
        return "stale";
    if (commandFacts.package !== undefined ||
        commandFacts.installation === "other")
        return "stale";
    if (commandFacts.launch === "managed_shim")
        return commandFacts.independentFallback === true ? "aligned" : "stale";
    return commandFacts.launch === "runtime_script" && !preferManaged
        ? "aligned"
        : "stale";
};
const remediation = (client, configPath, scope, setupCommand = `${PRODUCT_IDENTITY.cliBinary} setup`) => {
    if (scope === "project") {
        const target = configPath ?? client.configPath;
        return `REA setup writes only user-level client configuration and does not modify project-scoped configuration at ${target}. Update or remove the rea registration in ${target}, then restart the client.`;
    }
    const inline = inlineRegistrationRemediation(client);
    if (client.quitBeforeSetup !== true)
        return `Run ${setupCommand} to refresh this registration, then restart the client.${inline}`;
    const name = client.displayName ?? client.name;
    return `Quit ${name} fully, run ${setupCommand} to refresh this registration, then start ${name} again. A running ${name} can rewrite its configuration from memory and drop the registration.${inline}`;
};
const inlineRegistrationRemediation = (client) => {
    const origins = inlineRegistrationOrigins(client);
    const name = PRODUCT_IDENTITY.mcpServerKey;
    return origins.length === 0
        ? ""
        : ` ${origins.join(", ")} also sets the ${name} entry and overrides the client's files; REA does not edit it, so change or remove ${name} there if setup reports that it overrides the registration.`;
};
const unknownEntryPointRemediation = () => "The existing registration was retained because its executable identity cannot be verified. Check the registered launcher path, symlink targets and access permissions. Run the installed REA CLI or a supported package runner, then rerun rea doctor; no registration was changed.";
const invalidRegistrationStatus = (client, configuration, error, commandIdentity) => {
    const source = contributingRegistrationSource(configuration, error);
    const path = source?.sourcePath ?? configuration.configPath;
    const scope = source === undefined ? configuration.scope : source.scope;
    const constraints = error.settings
        .map(({ setting, constraint }) => `${setting}: ${constraint}`)
        .join("; ");
    const detail = constraints === "" ? error.message : `${error.message}: ${constraints}`;
    return {
        client: client.name,
        config_path: path,
        ...(scope === "project" ? { scope } : {}),
        command: [],
        command_identity: commandIdentity,
        state: "invalid",
        remediation: scope === "project"
            ? `${detail}. ${remediation(client, path, scope)}`
            : detail,
    };
};
const missingTransientLauncherRemediation = async (paths, identity, client) => {
    if (identity !== "unknown")
        return undefined;
    for (const path of paths) {
        try {
            await stat(path);
        }
        catch (cause) {
            if (isEnoentError(cause)) {
                const detail = `The saved session launcher path ${path} is missing.`;
                return client.format === "dsh"
                    ? `${detail} Run rea setup --client dsh to review and refresh the installed REA registration, then restart the client.`
                    : `${detail} Launcher ownership is unknown. Back up the client configuration and replace that path with the verified installed interpreter or REA script, then rerun rea doctor and restart the client.`;
            }
        }
    }
    return undefined;
};
const configuredStatus = (input) => {
    const { client, command, commandIdentity, state, policyRemediation, activationRemediation, approvalRemediation, packageReference, advisory, configuration, alignmentStale, providerSettings, recordsHopperLauncher, activation, } = input;
    const { configPath, scope, launcherScope, launcherConfigPath, activationScope, activationConfigPath, } = configuration;
    const base = {
        client: client.name,
        config_path: configPath,
        ...(scope === undefined ? {} : { scope }),
        ...(scope === "project" && launcherScope === "user"
            ? { launcher_scope: "user" }
            : {}),
        command,
        command_identity: commandIdentity,
        ...(packageReference === undefined
            ? {}
            : { package_reference: packageReference }),
        ...(providerSettings === undefined
            ? {}
            : { provider_settings: providerSettings }),
        ...(recordsHopperLauncher
            ? { records_hopper_launcher: true }
            : {}),
    };
    if (state === "aligned")
        return {
            ...base,
            state,
            remediation: null,
            ...(advisory === undefined ? {} : { advisory }),
        };
    const launcherRepair = policyRemediation ??
        (alignmentStale
            ? remediation(client, launcherConfigPath ?? configPath, launcherScope ?? scope)
            : undefined);
    const activationRepair = activationRemediation ??
        (activation === "disabled" &&
            (scope === "project" ||
                launcherScope === "project" ||
                activationScope === "project")
            ? remediation(client, activationConfigPath ?? configPath, activationScope ?? scope)
            : undefined);
    const repairs = [
        ...new Set([launcherRepair, activationRepair, approvalRemediation].filter((message) => message !== undefined)),
    ];
    return {
        ...base,
        state,
        remediation: repairs.length > 0
            ? repairs.join(" ")
            : remediation(client, configPath, scope),
        ...(advisory === undefined ? {} : { advisory }),
    };
};
const timeoutAdvisory = (client, plans, timeoutInputs) => {
    const batchScope = timeoutInputs.ghidraDecompileTimeoutMs !== undefined &&
        (timeoutInputs.analysisProvider === "ghidra" ||
            timeoutInputs.analysisProvider === "auto") &&
        plans.some(({ deadline }) => deadline.covers !== "startup" && deadline.progressResets !== true)
        ? "The derived Ghidra deadline is a single-decompile estimate. For multi-function workflows such as batch_decompile, decompile_all or trace_native_values, allow startup plus every attempted function's limit and other work; split calls, reduce trace_native_values max_functions, or select a larger client deadline when needed. Explicit caller deadlines remain unchanged."
        : undefined;
    const advisories = [
        ...clientDeadlineAdvisories(client.displayName ?? client.name, plans, timeoutInputs),
        ...(batchScope === undefined ? [] : [batchScope]),
    ];
    return advisories.length === 0 ? undefined : advisories.join(" ");
};
const packageLauncherRemediation = (packageReference, client, launcher, versionDrift) => {
    const packageDetail = versionDrift
        ? `requests ${packageReference}, while the current REA CLI package is ${PRODUCT_IDENTITY.packageVersion}`
        : `uses the package runner ${packageReference}`;
    const setupCommand = `rea setup --client ${client.name}`;
    if (launcher.scope !== "project")
        return `This registration ${packageDetail}. REA does not resolve package-runner requests during doctor; update the registration with ${setupCommand}, then restart the client.`;
    const repair = launcher.preferManaged
        ? `Run ${setupCommand} to prepare the user-level registration. Replace the launcher in ${launcher.path} with its managed launcher, or remove the project override to use the user-level registration.`
        : `Replace the launcher in ${launcher.path} with the installed JavaScript runtime and REA entry script, or remove the project override and run ${setupCommand} to configure REA at user scope.`;
    return `This project-scoped registration in ${launcher.path} ${packageDetail}. ${repair} Restart the client after making the change.`;
};
const clientEvidencePresent = async (client, evidence) => {
    if (evidence.selected)
        return ok(true);
    if (inlineRegistrationOrigins(client).length > 0)
        return ok(true);
    const qwen = client.qwenMcpSettings;
    const projectPaths = evidence.projectDirectory === undefined
        ? ok([])
        : clientProjectConfigurationPaths(client, evidence.projectDirectory, evidence.platform, "discovery");
    if (!projectPaths.ok)
        return projectPaths;
    const discoveryPaths = new Set(client.discoveryPaths ?? []);
    const paths = [
        ...(client.registrationApplicability === true
            ? [client.configPath, ...(client.configPaths ?? [])]
            : clientEvidencePaths(client)),
        ...projectPaths.value,
        ...(qwen === undefined || evidence.ownership
            ? []
            : [qwen.defaults, qwen.system]),
        ...(qwen !== undefined && evidence.projectDirectory !== undefined
            ? [qwenMcpWorkspacePath(evidence.projectDirectory, evidence.platform)]
            : []),
        ...(evidence.ownership ? clientOwnershipEvidencePaths(client) : []),
    ];
    let unavailable;
    for (const path of new Set(paths)) {
        try {
            await (discoveryPaths.has(path) ? stat(path) : lstat(path));
            return ok(true);
        }
        catch (cause) {
            if (!isMissingPathError(cause))
                unavailable ??= {
                    path,
                    detail: `Client configuration evidence at ${path} could not be inspected: ${errorMessage(cause)}. Check file permissions and rerun rea doctor.`,
                };
        }
    }
    return unavailable === undefined ? ok(false) : err(unavailable);
};
