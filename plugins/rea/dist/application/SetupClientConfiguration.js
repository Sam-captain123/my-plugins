import { HOST_PLATFORM } from "../platform/HostPlatform.js";
import { readClientPolicyBlock } from "./GeminiClientSettings.js";
import { throwCleanupFailure, readClientConfigurationFiles, selectKiroAgentConfigurationPath, inlineRegistrationEnvironment, inlineRegistrationOrigins, inlineCaution, inlineRegistrationOverride, clientConfigurationForWrite, clientWriteDialect, effectiveClientConfiguration, readConfigurationText, } from "./ClientConfigurationFiles.js";
import { err, ok } from "../domain/result.js";
import { effectiveClientServer, clientServerListedDisabled, clientServerPath, legacyClientServerPath, shadowedClientServers, OMP_DISABLED_SERVERS_KEY, parseClientConfiguration, serializeClientConfiguration, withClientServers, } from "./ClientConfigurationDocument.js";
import { clientConfigurationValuesEqual } from "./ClientConfigurationValues.js";
import { DISCOVERED_REGISTRATION_SETTINGS } from "./SetupRegistrationEnvironment.js";
import { registrationEnvironmentProposal } from "./UserConfigurationLocation.js";
import { snapshotEnvironment } from "../process/snapshotEnvironment.js";
import { dshDocument, DshCordisDocument } from "./DshCordisPatch.js";
import { mkdir } from "node:fs/promises";
import { dirname } from "node:path";
import { ClientPrivateProfileError, PRIVATE_PROFILE_MODES, privateProfileModesCurrent, securePrivateDirectory, } from "./ClientPrivateProfile.js";
import { RegularFileChangedError } from "../filesystem/RegularFile.js";
import { withClientConfigurationTransaction } from "./ClientConfigurationTransaction.js";
import { isClientConfigurationCleanupFailure } from "./ClientConfigurationCleanup.js";
import { ClientConfigurationPublication, ClientConfigurationWriteError, } from "./ClientConfigurationPublication.js";
import { clientRegistrationEnvironment, clientRegistrationEnvironmentDetailsWithBudget, } from "./ClientRegistrationEnvironment.js";
import { clientRegistrationOwnership, clientRegistrationOwnershipRemediation, refreshClientRegistration, } from "./ClientRegistration.js";
import { PRODUCT_IDENTITY } from "../identity.js";
import { currentClientRegistrationCommand } from "./ClientRegistrationIdentity.js";
import { isEnoentError, resolveClientConfigTransactionPath, } from "./ClientConfigPath.js";
import { packageReadTargetChanged } from "./MsixPackageStorage.js";
import { RegularFileCleanupFailure } from "../filesystem/OwnedRegularFile.js";
import { readRegularFileText, readRegularFileTextSnapshot, InvalidUtf8FileError, } from "../process/RegularFileRead.js";
import { preserveCurrentRecoveryBackup, selectCurrentRecoveryBackup, } from "./SetupRecoveryBackup.js";
import { preservePrivateRecoveryBackup } from "./ClientRegistrationBackup.js";
import { clientDeadlines, registrationWriteBlocker, } from "./SupportedClients.js";
import { planClientDeadlines } from "./ClientDeadlines.js";
import { errorMessage } from "../kernel/errorMessage.js";
import { isRecord } from "../kernel/isRecord.js";
export class ClientConfigurationCleanupRollbackFailure extends RegularFileCleanupFailure {
    configurationFailure;
    constructor(failure, configurationFailure) {
        super({
            ...failure,
            cleanupCause: new AggregateError([failure.cleanupCause, configurationFailure], `Configuration readback cleanup and rollback failed: ${failure.path}`),
        });
        this.configurationFailure = configurationFailure;
    }
}
const kiroRegistrationClient = async (client, platform) => {
    if (client.name !== "kiro")
        return ok(client);
    const files = await readClientConfigurationFiles(client, undefined, platform);
    if (!files.ok) {
        throwCleanupFailure(files.error);
        return err(files.error.detail);
    }
    const agent = selectKiroAgentConfigurationPath(files.value, client, platform);
    if (!agent.ok)
        return err(agent.error.detail);
    const target = agent.value ?? client.configPath;
    return ok(target === client.configPath &&
        (client.configPaths === undefined ||
            (client.configPaths.length === 1 && client.configPaths[0] === target))
        ? client
        : { ...client, configPath: target, configPaths: [target] });
};
export const configureClientConfiguration = async (client, environment = {}, command = currentClientRegistrationCommand(), resolveProviderRequestBudget, platform = HOST_PLATFORM.platform, launcherEnvironment = process.env) => {
    const registrationClient = await kiroRegistrationClient(client, platform);
    if (!registrationClient.ok)
        return {
            status: "failed",
            reason: "invalid_configuration",
            detail: registrationClient.error,
        };
    if (registrationClient.value !== client)
        return configureClientConfiguration(registrationClient.value, environment, command, resolveProviderRequestBudget, platform, launcherEnvironment);
    if (command.length === 0)
        return {
            status: "failed",
            reason: "registration_ownership",
            detail: "The running REA entrypoint could not be identified; run setup from an installed REA command.",
        };
    if (client.configPathError !== undefined)
        return { status: "failed", reason: "path" };
    const transactionPath = await resolveClientConfigTransactionPath(client.configPath);
    if (transactionPath === undefined)
        return { status: "failed", reason: "path" };
    return withClientConfigurationTransaction(transactionPath, () => configureClientDocument({ client, transactionPath, platform, launcherEnvironment }, environment, command, resolveProviderRequestBudget));
};
const configurationRemediation = (error) => error.settings.length === 0
    ? error.message
    : `${error.message}: ${error.settings.map(({ setting, constraint }) => `${setting}: ${constraint}`).join("; ")}`;
const configureClientDocument = async ({ client, transactionPath, platform, launcherEnvironment, }, environment, command, resolveProviderRequestBudget) => {
    const format = client.format;
    if (format === undefined || format === "unsupported")
        return { status: "failed", reason: "readback" };
    const files = await readClientConfigurationFiles(client, undefined, platform, { writeOverrides: environment });
    if (!files.ok) {
        throwCleanupFailure(files.error);
        return { status: "failed", reason: "readback" };
    }
    const existing = files.value.find(({ sourcePath }) => sourcePath === client.configPath);
    const editabilityError = existing?.dialect === "dsh"
        ? dshDocument(existing.document).editabilityError
        : undefined;
    if (editabilityError !== undefined)
        return { status: "failed", reason: "readback" };
    let snapshot;
    try {
        snapshot = await readRegularFileTextSnapshot(transactionPath, {
            symlinks: "reject",
        });
    }
    catch (cause) {
        if (cause instanceof RegularFileCleanupFailure)
            throw cause;
        if (!isEnoentError(cause))
            return { status: "failed", reason: "readback" };
    }
    const original = snapshot?.text;
    const document = parseClientConfiguration(original ??
        (format === "toml" ||
            format === "grok" ||
            format === "vibe" ||
            format === "dsh"
            ? ""
            : "{}"), format);
    if (!document.ok)
        return { status: "failed", reason: "readback" };
    const writeDocument = clientConfigurationForWrite(document.value, files.value);
    if (!writeDocument.ok)
        return {
            status: "failed",
            reason: "invalid_configuration",
            detail: configurationRemediation(writeDocument.error),
        };
    const parsed = writeDocument.value;
    const ownershipBlocker = registrationOwnershipBlocker(client, parsed, original ?? "", files.value, platform);
    if (ownershipBlocker !== undefined)
        return {
            status: "failed",
            reason: "registration_ownership",
            detail: ownershipBlocker,
        };
    const policyEntry = await clientConfigurationDesired(client, environment, command, parsed, files.value, platform, launcherEnvironment, resolveProviderRequestBudget);
    if (!policyEntry.ok)
        return desiredReadbackFailure(policyEntry.error);
    const policy = await readClientPolicyBlock(client, parsed, policyEntry.value, undefined, launcherEnvironment, platform);
    if (!policy.ok) {
        throwCleanupFailure(policy.error);
        return { status: "failed", reason: "readback" };
    }
    if (policy.value !== undefined)
        return { status: "failed", reason: "readback" };
    const fallback = await readZcodeFallbackServers(client, platform, parsed);
    if (!fallback.ok) {
        if (fallback.error.kind !== "registration_ownership")
            throwCleanupFailure(fallback.error);
        return fallback.error.kind === "registration_ownership"
            ? {
                status: "failed",
                reason: "registration_ownership",
                detail: fallback.error.detail,
            }
            : { status: "failed", reason: "readback" };
    }
    const desiredResult = await clientConfigurationDesired(client, environment, command, {
        ...parsed,
        servers: { ...fallback.value, ...parsed.servers },
    }, files.value, platform, launcherEnvironment, resolveProviderRequestBudget);
    if (!desiredResult.ok)
        return desiredReadbackFailure(desiredResult.error);
    const desired = desiredResult.value;
    const override = inlineOverrideBlocker(client, files.value, desired, platform, parsed);
    if (override !== undefined)
        return { status: "failed", reason: "read_only_override", detail: override };
    if (registrationCurrent(parsed, desired) &&
        (await privateProfileCurrent(client, original)))
        return { status: "unchanged" };
    return persistClientConfiguration({
        client,
        transactionPath,
        snapshot,
        format,
        original,
        parsed,
        desired,
        fallbackServers: fallback.value,
        platform,
    });
};
const desiredReadbackFailure = (error) => {
    if (error.cleanupIncomplete)
        throw error;
    return { status: "failed", reason: "readback" };
};
const persistClientConfiguration = async ({ client, transactionPath, snapshot, format, original, parsed, desired, fallbackServers, platform, }) => {
    if (client.msixPackage !== undefined) {
        const target = await packageReadTargetChanged(client.msixPackage, client.configPath);
        if (!target.ok)
            return {
                status: "failed",
                reason: "target_unavailable",
                failure: {
                    kind: "inspect",
                    path: target.error.path,
                    detail: target.error.detail,
                },
            };
        if (target.value)
            return { status: "failed", reason: "target_changed" };
    }
    const legacyPath = legacyClientServerPath(parsed, PRODUCT_IDENTITY.mcpServerKey);
    const registered = withClientServers(parsed, {
        ...fallbackServers,
        ...parsed.servers,
        [PRODUCT_IDENTITY.mcpServerKey]: desired,
    }, platform, PRODUCT_IDENTITY.mcpServerKey);
    const ompDisabled = parsed.dialect === "omp"
        ? parsed.document[OMP_DISABLED_SERVERS_KEY]
        : undefined;
    const enableOmp = Array.isArray(ompDisabled) &&
        ompDisabled.includes(PRODUCT_IDENTITY.mcpServerKey);
    const document = enableOmp && Array.isArray(ompDisabled)
        ? {
            ...registered,
            [OMP_DISABLED_SERVERS_KEY]: ompDisabled.filter((name) => name !== PRODUCT_IDENTITY.mcpServerKey),
        }
        : registered;
    const serialized = serializeClientConfiguration(document, format, original, [
        ...Object.keys(fallbackServers)
            .filter((name) => name !== PRODUCT_IDENTITY.mcpServerKey)
            .map((name) => clientServerPath(parsed, name)),
        clientServerPath(parsed, PRODUCT_IDENTITY.mcpServerKey),
        ...(legacyPath === undefined ? [] : [legacyPath]),
        ...(enableOmp ? [[OMP_DISABLED_SERVERS_KEY]] : []),
        // Muse Code requires the numeric version at the root, so it is written with
        // the registration rather than only living in the in-memory document.
        ...(parsed.dialect === "muse" ? [["schema_version"]] : []),
    ], { removeShadowedMembersAt: legacyPath === undefined ? [] : [legacyPath] });
    if (!serialized.ok)
        return serialized.error.kind === "shadowed_member"
            ? {
                status: "failed",
                reason: "shadowed_member",
                path: serialized.error.path,
            }
            : {
                status: "failed",
                reason: "write",
                failure: new ClientConfigurationWriteError(client.configPath, "serialize", serialized.error.cause).problem,
            };
    let recoveryBackupPath;
    if (original !== undefined) {
        const preserved = await (client.privateProfile === undefined
            ? preserveCurrentRecoveryBackup
            : preservePrivateRecoveryBackup)(`${client.configPath}.rea.backup`, transactionPath, original);
        if (!preserved.ok)
            return { status: "failed", reason: "backup" };
        recoveryBackupPath = preserved.value;
    }
    let publication;
    try {
        await mkdir(dirname(client.configPath), {
            recursive: true,
            ...(client.privateProfile !== undefined
                ? { mode: PRIVATE_PROFILE_MODES.directory }
                : {}),
        });
        if (client.privateProfile !== undefined &&
            HOST_PLATFORM.platform !== "win32")
            await securePrivateDirectory(dirname(transactionPath), client.privateProfile.home, () => { }, undefined);
        publication = await ClientConfigurationPublication.write(transactionPath, serialized.value, original, {
            requestedPath: client.configPath,
            state: snapshot?.state,
            ...(client.privateProfile !== undefined
                ? { requiredMode: PRIVATE_PROFILE_MODES.file }
                : {}),
        });
    }
    catch (cause) {
        if (isClientConfigurationCleanupFailure(cause))
            throw cause;
        if (cause instanceof ClientPrivateProfileError && cause.cleanupIncomplete)
            throw cause;
        if (isConfigurationConflict(cause))
            return conflictFailure(recoveryBackupPath);
        return {
            status: "failed",
            reason: "write",
            failure: (cause instanceof ClientConfigurationWriteError
                ? cause
                : new ClientConfigurationWriteError(client.configPath, "publish", cause)).problem,
            ...(recoveryBackupPath === undefined
                ? {}
                : { backupPath: recoveryBackupPath }),
        };
    }
    return publication.verify(async () => {
        try {
            const text = await readRegularFileText(publication.path);
            await publication.assertCurrent(text);
            const readback = parseClientConfiguration(text, format);
            if (!readback.ok ||
                !registrationCurrent(readback.value, desired) ||
                Object.entries(fallbackServers).some(([name, entry]) => name !== PRODUCT_IDENTITY.mcpServerKey &&
                    !clientConfigurationValuesEqual(readback.value.servers[name], entry))) {
                return await rollbackOrReadbackFailure(publication, original, recoveryBackupPath);
            }
        }
        catch (cause) {
            if (isConfigurationConflict(cause) || isEnoentError(cause))
                return conflictFailure(recoveryBackupPath);
            if (cause instanceof RegularFileCleanupFailure) {
                const rollback = await restoreConfig(publication, original);
                if (!rollback.ok)
                    throw new ClientConfigurationCleanupRollbackFailure(cause, rollbackFailure(rollback.error, recoveryBackupPath));
                throw cause;
            }
            void cause;
            return rollbackOrReadbackFailure(publication, original, recoveryBackupPath);
        }
        return {
            status: "configured",
            ...(recoveryBackupPath === undefined
                ? {}
                : { backupPath: recoveryBackupPath }),
        };
    });
};
const readClientRefresh = async (client, providerEnvironment, command, { platform, resolveProviderRequestBudget, resources, currentCommandPath, launcherEnvironment, }) => {
    const files = await readClientConfigurationFiles(client, resources, platform, { writeOverrides: providerEnvironment });
    if (!files.ok) {
        throwCleanupFailure(files.error);
        return files;
    }
    let original;
    try {
        original = await readRegularFileText(client.configPath, resources === undefined ? {} : { resources });
    }
    catch (cause) {
        if (!isEnoentError(cause))
            throw cause;
    }
    const document = original === undefined
        ? undefined
        : parseClientConfiguration(original, client.format);
    if (document?.ok === false)
        return err({
            kind: "malformed",
            path: client.configPath,
            detail: document.error.detail,
        });
    const writeDocument = document === undefined
        ? undefined
        : clientConfigurationForWrite(document.value, files.value);
    if (writeDocument?.ok === false)
        return err({
            kind: "malformed",
            path: client.configPath,
            detail: configurationRemediation(writeDocument.error),
        });
    const parsed = writeDocument?.value;
    const desiredResult = await clientConfigurationDesired(client, providerEnvironment, command, parsed, files.value, platform, launcherEnvironment, resolveProviderRequestBudget);
    if (!desiredResult.ok)
        return err({
            kind: "malformed",
            path: client.configPath,
            detail: configurationRemediation(desiredResult.error),
        });
    const desired = desiredResult.value;
    const refresh = { original, parsed, desired, sources: files.value };
    const target = dshEditabilityBlocker(client, files.value) ??
        writeTargetOwnershipBlocker(client, files.value, parsed, original, platform, currentCommandPath);
    if (target !== undefined)
        return ok({ ...refresh, refusal: target });
    const overrideOrigin = inlineRegistrationOverride(client, files.value, desired, platform, parsed);
    if (overrideOrigin !== undefined)
        return ok({
            ...refresh,
            overrideOrigin,
            refusal: inlineOverrideRemediation(client, overrideOrigin),
        });
    const policy = await readClientPolicyBlock(client, parsed, desired, resources, launcherEnvironment, platform);
    if (!policy.ok) {
        throwCleanupFailure(policy.error);
        return ok({ ...refresh, refusal: policy.error.detail });
    }
    return ok({ ...refresh, refusal: policy.value });
};
export const clientConfigurationAligned = async (client, providerEnvironment, command, resolveProviderRequestBudget, platform = HOST_PLATFORM.platform, launcherEnvironment = process.env) => {
    if (client.configPathError !== undefined)
        return false;
    try {
        const refresh = await readClientRefresh(client, providerEnvironment, command, resolveProviderRequestBudget === undefined
            ? { platform, launcherEnvironment }
            : { platform, launcherEnvironment, resolveProviderRequestBudget });
        return (refresh.ok &&
            refresh.value.original !== undefined &&
            refresh.value.parsed !== undefined &&
            refresh.value.refusal === undefined &&
            registrationCurrent(refresh.value.parsed, refresh.value.desired) &&
            (await privateProfileCurrent(client, refresh.value.original)));
    }
    catch (cause) {
        if (cause instanceof RegularFileCleanupFailure)
            throw cause;
        void cause;
        return false;
    }
};
export const clientRefreshRefusal = async (client, providerEnvironment, command, { platform, currentCommandPath, resources, launcherEnvironment = process.env, }) => {
    const refused = (remediation) => ({
        alignment: "refused",
        remediation: cautioned(client, remediation),
    });
    if (client.configPathError !== undefined)
        return refused(client.configPathError);
    try {
        const refresh = await readClientRefresh(client, providerEnvironment, command, {
            platform,
            currentCommandPath,
            launcherEnvironment,
            ...(resources === undefined ? {} : { resources }),
        });
        if (!refresh.ok)
            return refused(refresh.error.detail);
        const discoveredResult = await discoveredInlineSettings(client, providerEnvironment, command, refresh.value, platform, launcherEnvironment);
        if (!discoveredResult.ok)
            return refused(configurationRemediation(discoveredResult.error));
        const discovered = discoveredResult.value;
        if (discovered !== undefined)
            return {
                alignment: "unknown",
                remediation: `${discovered.origin} sets ${discovered.settings.join(", ")} in REA's ${PRODUCT_IDENTITY.mcpServerKey} registration for ${client.configPath}; setup discovers ${discovered.settings.length === 1 ? "that setting" : "those settings"} from the installed providers and update does not, so REA cannot tell whether this registration is current. Run ${PRODUCT_IDENTITY.cliBinary} setup to check and refresh it.`,
            };
        return refresh.value.refusal === undefined
            ? undefined
            : refused(refresh.value.refusal);
    }
    catch (cause) {
        if (cause instanceof RegularFileCleanupFailure)
            throw cause;
        return refused(`The configuration could not be read. Check its permissions before rerunning setup. ${errorMessage(cause)}`);
    }
};
const discoveredInlineSettings = async (client, providerEnvironment, command, refresh, platform, launcherEnvironment) => {
    const [origin] = inlineRegistrationOrigins(client);
    if (origin === undefined)
        return ok(undefined);
    if (refresh.refusal !== undefined && refresh.overrideOrigin === undefined)
        return ok(undefined);
    const declared = snapshotEnvironment(inlineRegistrationEnvironment(refresh.sources, platform), platform);
    const selected = snapshotEnvironment(providerEnvironment, platform);
    const adopted = Object.fromEntries(DISCOVERED_REGISTRATION_SETTINGS.flatMap((setting) => {
        const value = declared[setting];
        return Object.hasOwn(selected, setting) || value === undefined
            ? []
            : [[setting, value]];
    }));
    const settings = Object.keys(adopted);
    if (settings.length === 0)
        return ok(undefined);
    if (refresh.overrideOrigin === undefined)
        return ok({ origin, settings });
    const desired = await clientConfigurationDesired(client, { ...providerEnvironment, ...adopted }, command, refresh.parsed, refresh.sources, platform, launcherEnvironment);
    if (!desired.ok)
        return desired;
    return ok(inlineRegistrationOverride(client, refresh.sources, desired.value, platform, refresh.parsed) === undefined
        ? { origin, settings }
        : undefined);
};
export const inspectClientConfiguration = async (client, providerEnvironment, command, resolveProviderRequestBudget, platform = HOST_PLATFORM.platform, launcherEnvironment = process.env) => {
    const registrationClient = await kiroRegistrationClient(client, platform);
    if (!registrationClient.ok)
        return { status: "invalid", remediation: registrationClient.error };
    const resolvedClient = registrationClient.value;
    const inspection = await inspectClientDocument(resolvedClient, providerEnvironment, command, platform, launcherEnvironment, resolveProviderRequestBudget);
    if (inspection.status === "invalid")
        return {
            ...inspection,
            remediation: cautioned(resolvedClient, inspection.remediation),
        };
    const withTarget = resolvedClient === client
        ? inspection
        : { ...inspection, targetClient: resolvedClient };
    if (inspection.status !== "create" && inspection.status !== "update")
        return withTarget;
    const blocker = registrationWriteBlocker(resolvedClient, "setup");
    return blocker === undefined
        ? withTarget
        : { status: "invalid", remediation: blocker };
};
const cautioned = (client, refusal) => {
    const caution = inlineCaution(client);
    return refusal.includes(caution) ? refusal : `${refusal}${caution}`;
};
const inspectClientDocument = async (client, providerEnvironment, command, platform, launcherEnvironment, resolveProviderRequestBudget) => {
    if (client.configPathError !== undefined)
        return { status: "invalid", remediation: client.configPathError };
    if (client.format === "unsupported")
        return { status: "already_current" };
    const files = await readClientConfigurationFiles(client, undefined, platform, { writeOverrides: providerEnvironment });
    if (!files.ok) {
        throwCleanupFailure(files.error);
        return {
            status: "invalid",
            remediation: files.error.detail,
        };
    }
    const editabilityError = dshEditabilityBlocker(client, files.value);
    if (editabilityError !== undefined)
        return { status: "invalid", remediation: editabilityError };
    const transactionPath = await resolveClientConfigTransactionPath(client.configPath);
    if (transactionPath === undefined)
        return {
            status: "invalid",
            remediation: "The configuration path is unsafe or unresolved. Check ownership and symbolic links before rerunning setup.",
        };
    const inspectRegistration = async (parsed, original) => {
        const ownershipBlocker = writeTargetOwnershipBlocker(client, files.value, parsed, original, platform);
        if (ownershipBlocker !== undefined)
            return err(ownershipBlocker);
        const desired = await clientConfigurationDesired(client, providerEnvironment, command, parsed, files.value, platform, launcherEnvironment, resolveProviderRequestBudget);
        if (!desired.ok)
            return err(configurationRemediation(desired.error));
        const override = inlineOverrideBlocker(client, files.value, desired.value, platform, parsed);
        if (override !== undefined)
            return err(override);
        const policy = await readClientPolicyBlock(client, parsed, desired.value, undefined, launcherEnvironment, platform);
        if (!policy.ok) {
            throwCleanupFailure(policy.error);
            return err(policy.error.detail);
        }
        return policy.value === undefined ? desired : err(policy.value);
    };
    let original;
    try {
        original = await readRegularFileText(transactionPath);
    }
    catch (cause) {
        if (cause instanceof RegularFileCleanupFailure)
            throw cause;
        if (isEnoentError(cause)) {
            const preflight = await inspectRegistration();
            if (!preflight.ok)
                return { status: "invalid", remediation: preflight.error };
            const fallback = await readZcodeFallbackServers(client, platform);
            if (!fallback.ok) {
                if (fallback.error.kind !== "registration_ownership")
                    throwCleanupFailure(fallback.error);
                return { status: "invalid", remediation: fallback.error.detail };
            }
            return { status: "create" };
        }
        return {
            status: "invalid",
            remediation: `The configuration file could not be read. Check its permissions before rerunning setup. ${errorMessage(cause)}`,
        };
    }
    try {
        const document = parseClientConfiguration(original, client.format);
        if (!document.ok)
            return {
                status: "invalid",
                remediation: document.error.kind === "document"
                    ? configurationRemediation(document.error.cause)
                    : "The existing configuration is malformed. Repair it before setup applies any other changes.",
            };
        const writeDocument = clientConfigurationForWrite(document.value, files.value);
        if (!writeDocument.ok)
            return {
                status: "invalid",
                remediation: configurationRemediation(writeDocument.error),
            };
        const parsed = writeDocument.value;
        const desired = await inspectRegistration(parsed, original);
        if (!desired.ok)
            return { status: "invalid", remediation: desired.error };
        if (registrationCurrent(parsed, desired.value) &&
            (await privateProfileCurrent(client, original)))
            return { status: "already_current" };
        const fallback = await readZcodeFallbackServers(client, platform, parsed);
        if (!fallback.ok) {
            if (fallback.error.kind !== "registration_ownership")
                throwCleanupFailure(fallback.error);
            return { status: "invalid", remediation: fallback.error.detail };
        }
    }
    catch (cause) {
        if (cause instanceof RegularFileCleanupFailure)
            throw cause;
        void cause;
        return {
            status: "invalid",
            remediation: "The existing configuration is malformed. Repair it before setup applies any other changes.",
        };
    }
    const backupSelection = await selectCurrentRecoveryBackup(`${client.configPath}.rea.backup`, original);
    if (!backupSelection.ok)
        return {
            status: "invalid",
            remediation: backupSelection.error.detail,
        };
    return {
        status: "update",
        backupPath: backupSelection.value.backupPath,
    };
};
const inlineOverrideBlocker = (client, sources, desired, platform, target) => {
    const origin = inlineRegistrationOverride(client, sources, desired, platform, target);
    return origin === undefined
        ? undefined
        : inlineOverrideRemediation(client, origin);
};
const inlineOverrideRemediation = (client, origin) => `${origin} overrides REA's ${PRODUCT_IDENTITY.mcpServerKey} registration in ${client.configPath}, and REA does not edit it. Remove the ${PRODUCT_IDENTITY.mcpServerKey} server from ${origin} or make it match, then rerun setup.`;
const dshEditabilityBlocker = (client, sources) => {
    const existing = sources.find(({ sourcePath }) => sourcePath === client.configPath);
    return existing?.dialect === "dsh"
        ? dshDocument(existing.document).editabilityError?.message
        : undefined;
};
const writeTargetOwnershipBlocker = (client, sources, parsed, original, platform, currentCommandPath) => {
    if (parsed !== undefined)
        return registrationOwnershipBlocker(client, parsed, original ?? "", sources, platform, currentCommandPath);
    const inherited = effectiveClientConfiguration(sources, { client, document: undefined }, platform);
    return inherited === undefined
        ? undefined
        : registrationOwnershipBlocker(client, inherited, "", sources, platform, currentCommandPath);
};
const registrationOwnershipBlocker = (client, parsed, original, sources, platform, currentCommandPath) => {
    if (parsed.dialect === "dsh")
        return undefined;
    const name = PRODUCT_IDENTITY.mcpServerKey;
    const entries = [];
    const effective = effectiveClientConfiguration(sources, { client, document: parsed }, platform);
    if (effective !== undefined && Object.hasOwn(effective.servers, name))
        entries.push({
            value: effective.servers[name],
            paths: [
                ...(client.configPaths ?? [client.configPath]),
                ...inlineRegistrationOrigins(client),
            ],
        });
    const fragment = parsed.servers[name];
    const inheritsLauncher = effective !== undefined &&
        effective !== parsed &&
        isRecord(fragment) &&
        !Object.hasOwn(fragment, "command");
    if (Object.hasOwn(parsed.servers, name) && !inheritsLauncher)
        entries.push({ value: parsed.servers[name], paths: [client.configPath] });
    if (parsed.dialect === "vibe")
        entries.push(...shadowedClientServers(original, parsed, name).servers.map((value) => ({
            value,
            paths: [client.configPath],
        })));
    if (legacyClientServerPath(parsed, name) !== undefined) {
        entries.push({
            value: parsed.legacyServers[name],
            paths: [client.configPath],
        });
        entries.push(...shadowedClientServers(original, parsed, name).legacyServers.map((value) => ({ value, paths: [client.configPath] })));
    }
    for (const entry of entries) {
        const ownership = clientRegistrationOwnership(entry.value, client, currentCommandPath);
        if (ownership !== "owned")
            return clientRegistrationOwnershipRemediation(ownership, entry.paths);
    }
    return undefined;
};
const readZcodeFallbackServers = async (client, platform, parsed) => {
    if (client.format !== "zcode" ||
        (parsed !== undefined && Object.keys(parsed.servers).length > 0))
        return ok({});
    const path = client.zcodeFallbackPath;
    const detail = `The ZCode fallback configuration ${path ?? "path"} is unresolved, malformed or unreadable. Repair it before rerunning setup: the first native server would suppress that fallback.`;
    if (path === undefined)
        return err({ kind: "unreadable", path: client.configPath, detail });
    const transactionPath = await resolveClientConfigTransactionPath(path);
    if (transactionPath === undefined)
        return err({ kind: "unreadable", path, detail });
    const source = await readConfigurationText(transactionPath);
    if (!source.ok)
        return err({ ...source.error, detail: `${detail} ${source.error.detail}` });
    if (source.value === undefined)
        return ok({});
    const document = parseClientConfiguration(source.value, "zcode_fallback");
    if (!document.ok)
        return err({
            kind: "malformed",
            path,
            detail: `${detail} ${document.error.detail}`,
        });
    const fallback = document.value;
    try {
        const ownershipBlocker = registrationOwnershipBlocker({ ...client, configPath: path, format: "zcode_fallback" }, fallback, source.value, [], platform);
        if (ownershipBlocker !== undefined)
            return err({
                kind: "registration_ownership",
                path,
                detail: ownershipBlocker,
            });
        const environment = clientRegistrationEnvironment(fallback, client, platform);
        if (!environment.ok)
            return err({
                kind: "malformed",
                path,
                detail: `${detail} ${environment.error.settings.map(({ setting, constraint }) => `${setting}: ${constraint}`).join("; ")}`,
            });
        return ok(fallback.servers);
    }
    catch (cause) {
        return err({
            kind: "malformed",
            path,
            detail: `${detail} ${errorMessage(cause)}`,
        });
    }
};
const restoreConfig = async (publication, original) => {
    try {
        await publication.restore(original);
        return ok(undefined);
    }
    catch (cause) {
        if (isConfigurationConflict(cause) || isEnoentError(cause))
            return err({ kind: "conflict" });
        return err({
            kind: "restore",
            path: publication.path,
            detail: errorMessage(cause),
        });
    }
};
const rollbackOrReadbackFailure = async (publication, original, backupPath) => {
    const rollback = await restoreConfig(publication, original);
    return rollback.ok
        ? {
            status: "failed",
            reason: "readback",
            ...(backupPath === undefined ? {} : { backupPath }),
        }
        : rollbackFailure(rollback.error, backupPath);
};
const rollbackFailure = (failure, backupPath) => failure.kind === "conflict"
    ? conflictFailure(backupPath)
    : {
        status: "failed",
        reason: "rollback",
        failure,
        ...(backupPath === undefined ? {} : { backupPath }),
    };
const isConfigurationConflict = (cause) => cause instanceof RegularFileChangedError ||
    cause instanceof InvalidUtf8FileError;
const conflictFailure = (backupPath) => ({
    status: "failed",
    reason: "conflict",
    ...(backupPath === undefined ? {} : { backupPath }),
});
const registrationCurrent = (parsed, desired) => parsed.requiresRewrite !== true &&
    // Muse Code rejects a settings file without the required numeric version, so a
    // document that lacks it is not current even when its server row already matches.
    (parsed.dialect !== "muse" ||
        typeof parsed.document.schema_version === "number") &&
    (parsed.dialect !== "dsh" || dshDocument(parsed.document).ready) &&
    (parsed.dialect !== "vibe" ||
        (parsed.duplicateServers?.[PRODUCT_IDENTITY.mcpServerKey]?.length ?? 0) ===
            0) &&
    clientConfigurationValuesEqual(parsed.servers[PRODUCT_IDENTITY.mcpServerKey], desired) &&
    !Object.hasOwn(parsed.legacyServers, PRODUCT_IDENTITY.mcpServerKey) &&
    !clientServerListedDisabled(parsed, PRODUCT_IDENTITY.mcpServerKey);
const privateProfileCurrent = async (client, original) => client.privateProfile === undefined ||
    (original !== undefined &&
        (await privateProfileModesCurrent(client.configPath, HOST_PLATFORM.platform)));
const clientConfigurationDesired = async (client, providerEnvironment, command, parsed, sources, platform, launcherEnvironment, resolveProviderRequestBudget) => {
    const effective = effectiveClientConfiguration(sources, { client, document: parsed }, platform);
    const format = clientWriteDialect(parsed?.dialect ?? client.format ?? "json", sources);
    const launcher = command.length === 0 ? [PRODUCT_IDENTITY.cliBinary, "mcp"] : command;
    if (format === "dsh") {
        const validated = await clientRegistrationEnvironmentDetailsWithBudget(effective, client, providerEnvironment, "effective", resolveProviderRequestBudget, platform);
        if (!validated.ok)
            return validated;
        const desired = (parsed === undefined
            ? new DshCordisDocument("")
            : dshDocument(parsed.document)).desired(launcher, providerEnvironment, platform, {
            declared: clientDeadlines(client),
            inputs: validated.value.timeoutInputs,
        });
        return desired;
    }
    const validated = await clientRegistrationEnvironmentDetailsWithBudget(effective, client, providerEnvironment, "effective", clientDeadlines(client).length > 0
        ? resolveProviderRequestBudget
        : undefined, platform);
    if (!validated.ok)
        return validated;
    const writeEnvironment = validated.value.configHomeFallbackApplied === true
        ? providerEnvironment
        : registrationEnvironmentProposal(providerEnvironment).overrides;
    const environment = clientRegistrationEnvironment(parsed, client, platform, writeEnvironment, "fragment");
    if (!environment.ok)
        return environment;
    const registration = refreshClientRegistration(client, format, launcher, environment.value, parsed === undefined
        ? undefined
        : effectiveClientServer(parsed, PRODUCT_IDENTITY.mcpServerKey), validated.value.timeoutInputs, launcherEnvironment, platform);
    if (!registration.ok)
        return registration;
    return withInheritedGooseSettings(registration.value, format, client, parsed, sources, effective, writeEnvironment, validated.value.timeoutInputs, platform);
};
const GOOSE_INHERITABLE_SETTINGS = [
    "name",
    "description",
    "enabled",
    "timeout",
];
const withInheritedGooseSettings = (withoutInherited, format, client, parsed, sources, effective, providerEnvironment, timeoutInputs, platform) => {
    if (format !== "goose")
        return ok(withoutInherited);
    const effectiveEntry = effective === undefined
        ? undefined
        : effectiveClientServer(effective, PRODUCT_IDENTITY.mcpServerKey);
    const raised = new Set(planClientDeadlines(clientDeadlines(client), isRecord(effectiveEntry) ? effectiveEntry : {}, timeoutInputs).flatMap(({ write }) => (write === undefined ? [] : [write.setting.key])));
    const lower = effectiveClientConfiguration(sources, { client, document: undefined }, platform);
    const declares = (document, keys) => {
        const entry = document === undefined
            ? undefined
            : effectiveClientServer(document, PRODUCT_IDENTITY.mcpServerKey);
        return (typeof entry === "object" &&
            entry !== null &&
            keys.some((key) => Object.hasOwn(entry, key)));
    };
    const spelled = (registration) => {
        if (!declares(lower, ["env"]) || !Object.hasOwn(registration, "envs"))
            return registration;
        const { envs, ...rest } = registration;
        return { ...rest, env: envs };
    };
    const userDeclares = (keys) => declares(parsed, keys);
    const registration = Object.fromEntries(Object.entries(withoutInherited).filter(([key]) => !GOOSE_INHERITABLE_SETTINGS.includes(key) ||
        userDeclares([key]) ||
        !declares(lower, [key]) ||
        raised.has(key)));
    const environmentKeys = ["envs", "env"];
    if (userDeclares(environmentKeys) || !declares(lower, environmentKeys))
        return ok(spelled(registration));
    const { envs: _generated, ...rest } = registration;
    if (Object.keys(providerEnvironment).length === 0)
        return ok(rest);
    const inherited = clientRegistrationEnvironment(effective, client, platform, providerEnvironment, "fragment");
    return inherited.ok
        ? ok(spelled({ ...rest, envs: { ...inherited.value } }))
        : inherited;
};
