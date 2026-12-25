import { __esmMin, __exportAll } from "./rolldown-runtime-CMYIdR5l.js";
import { mkdir } from "node:fs/promises";
import { dirname } from "node:path";
import { ConfigurationError, HOST_PLATFORM, errorMessage, init_HostPlatform, init_configurationErrors, init_errorMessage } from "./cliOutput-BEhRRYpR.js";
import { analysisErrorWithCleanupDependencies, init_analysisErrorCleanup, init_reportedSystemCode, systemCodeFromError, withInheritedCleanupOwnership } from "./peSectionHeader-DEa34S86.js";
import { err, init_result, ok } from "./cliBuiltinArguments-0yBMiUKC.js";
import { AnalysisCleanupLeaseGroup, ArtifactFileCleanupFailure, ArtifactReaderFailure, ArtifactResourceScope, NonRegularFileReadError, OwnedStagedOutput, RegularFileChangedError, RegularFileCleanupFailure, RejectedRegularFileSymlink, assertStableRegularFileIdentity, init_AnalysisCleanupLease, init_ArtifactFileOperation, init_ArtifactReader, init_ArtifactResourceScope, init_OwnedRegularFile, init_OwnedStagedOutput, init_RegularFile, init_TextFileWrite, init_resources, withArtifactRegularFile, writeTextFile } from "./resources-CK9M-Lve.js";
import { init_ClientConfigPath, resolveClientConfigTransactionPath } from "./ClientConfigPath-B2n9f_yC.js";
import { applyUserConfigurationDefaults, init_UserConfigurationLocation, init_userConfig, parseUserConfig, parseUserConfigText, userConfigFilePath } from "./UserConfigurationLocation-CdXXX3Z7.js";
import { InvalidUtf8FileError, bindRegularFileCleanup, init_RegularFileRead, readRegularFileTextSnapshot } from "./RegularFileRead-CAu4HnYU.js";
import { ClientConfigurationPublication, init_ClientConfigurationCleanup, init_ClientConfigurationPublication, isClientConfigurationCleanupFailure, retryClientConfigurationCleanup } from "./ClientConfigurationPublication-B4X2Fi0G.js";

// dist/application/UserConfigurationStore.js
var UserConfigurationStore_exports = /* @__PURE__ */ __exportAll({ loadUserConfiguration: () => loadUserConfiguration });
var resources, configFileError, configReadFailure, readConfigSnapshot, parseConfigSnapshot, loadUserConfigurationDefaults, loadUserConfiguration, configWriteFailure, serializeConfig, HardLinkedBackupError, restrictExistingBackup, preserveOriginal, publishEdit, reviseConfig, invalidUserConfigRequest, updateUserConfig;
function init_UserConfigurationStore() {
	return (init_UserConfigurationStore = __esmMin((() => {
		init_userConfig();
		init_analysisErrorCleanup();
		init_configurationErrors();
		init_result();
		init_OwnedStagedOutput();
		init_OwnedRegularFile();
		init_RegularFile();
		init_errorMessage();
		init_reportedSystemCode();
		init_HostPlatform();
		init_RegularFileRead();
		init_resources();
		init_ClientConfigPath();
		init_ClientConfigurationCleanup();
		init_ClientConfigurationPublication();
		init_UserConfigurationLocation();
		resources = new ArtifactResourceScope();
		configFileError = (path, detail, options) => new ConfigurationError(`Cannot use the REA user configuration at ${path}. ${detail}`, {
			settings: [{
				setting: path,
				constraint: detail
			}],
			remediationAction: "Check the named file and its parent directory before retrying.",
			...options
		});
		configReadFailure = (path, cause) => {
			const primary = cause instanceof RegularFileCleanupFailure && cause.outcome.kind === "failed" ? cause.outcome.cause : cause;
			const detail = primary instanceof NonRegularFileReadError || primary instanceof RejectedRegularFileSymlink ? "could not be read as a regular JSON file" : primary instanceof InvalidUtf8FileError ? "must be valid UTF-8" : primary instanceof RegularFileChangedError ? "changed while being read; retry after the edit finishes" : "could not be read";
			const cleanup = cause instanceof RegularFileCleanupFailure ? {
				reason: errorMessage(cause.cleanupCause),
				resources: [cause.path]
			} : cause instanceof ArtifactReaderFailure ? cause.cleanup : undefined;
			const failure = configFileError(path, detail, {
				cause,
				cleanup
			});
			bindRegularFileCleanup(cause, failure);
			return failure;
		};
		readConfigSnapshot = async (path, symlinks) => {
			try {
				return ok(await readRegularFileTextSnapshot(path, {
					symlinks,
					resources
				}));
			} catch (cause) {
				return systemCodeFromError(cause) === "ENOENT" ? ok(undefined) : err(configReadFailure(path, cause));
			}
		};
		parseConfigSnapshot = (path, snapshot) => {
			if (snapshot === undefined) return ok({});
			const result = parseUserConfigText(snapshot.text);
			if (result.ok) return result;
			const detail = result.error.settings.map(({ setting, constraint }) => `${setting}: ${constraint}`).join(", ");
			return err(configFileError(path, detail, { cause: result.error }));
		};
		loadUserConfigurationDefaults = async (environment, platform = HOST_PLATFORM.platform) => {
			const path = userConfigFilePath(environment, platform);
			const input = await readConfigSnapshot(path, "follow");
			return input.ok ? parseConfigSnapshot(path, input.value) : input;
		};
		loadUserConfiguration = async (environment, platform = HOST_PLATFORM.platform) => {
			const defaults = await loadUserConfigurationDefaults(environment, platform);
			return defaults.ok ? ok(applyUserConfigurationDefaults(environment, defaults.value)) : defaults;
		};
		configWriteFailure = async (path, cause) => {
			if (isClientConfigurationCleanupFailure(cause)) {
				const retry = await retryClientConfigurationCleanup(cause, resources);
				const failure = configFileError(path, "could not complete the configuration write", {
					cause: retry.primary,
					cleanup: retry.cleanup
				});
				if (retry.cleanupLeases.length > 0) new AnalysisCleanupLeaseGroup(failure, retry.cleanupLeases);
				return failure;
			}
			if (cause instanceof ArtifactReaderFailure && cause.cleanup !== undefined) {
				const failure = configFileError(path, "could not release resources from an earlier edit", {
					cause,
					cleanup: cause.cleanup
				});
				bindRegularFileCleanup(cause, failure);
				return failure;
			}
			return configFileError(path, cause instanceof RegularFileChangedError ? "changed during the edit; retry with the current file" : "could not write the configuration", { cause });
		};
		serializeConfig = (settings) => JSON.stringify(Object.fromEntries(Object.entries(settings).sort(([a], [b]) => a.localeCompare(b))), null, 2) + "\n";
		HardLinkedBackupError = class extends Error {};
		restrictExistingBackup = async (backup) => {
			try {
				await withArtifactRegularFile(backup, resources, undefined, async (file) => {
					if (file.initial.nlink > 1) throw new HardLinkedBackupError(backup);
					await file.handle.chmod(384);
					const after = await file.handle.stat();
					if (after.nlink > 1 || HOST_PLATFORM.platform !== "win32" && (after.mode & 511) !== 384) throw new RegularFileChangedError(backup);
					await assertStableRegularFileIdentity(file.handle, backup, after, { symlinks: "reject" });
				});
				return ok(true);
			} catch (cause) {
				if (systemCodeFromError(cause) === "ENOENT") return ok(false);
				const cleanupFailure = cause instanceof ArtifactFileCleanupFailure ? cause.fileCleanupFailure : cause;
				const primary = cleanupFailure instanceof RegularFileCleanupFailure && cleanupFailure.outcome.kind === "failed" ? cleanupFailure.outcome.cause : cause;
				const cleanup = cause instanceof RegularFileCleanupFailure ? {
					reason: errorMessage(cause.cleanupCause),
					resources: [cause.path]
				} : cause instanceof ArtifactReaderFailure ? cause.cleanup : undefined;
				const failure = configFileError(backup, primary instanceof NonRegularFileReadError || primary instanceof RejectedRegularFileSymlink ? "The backup is not a regular file, so the original configuration cannot be preserved there" : primary instanceof HardLinkedBackupError ? "The backup has multiple hard links, so the original configuration cannot be preserved there" : primary instanceof RegularFileChangedError ? "The backup changed while it was being checked; retry the edit" : "The existing backup could not be secured before preserving the original configuration", {
					cause,
					cleanup
				});
				bindRegularFileCleanup(cause, failure);
				return err(failure);
			}
		};
		preserveOriginal = async (path, text) => {
			const backup = `${path}.rea.backup`;
			const existing = await restrictExistingBackup(backup);
			if (!existing.ok) return existing;
			if (existing.value) return ok(undefined);
			const write = await writeTextFile(text, backup, false, resources);
			if (write.ok) return ok(undefined);
			if (write.error.reason === "exists" || write.error.reason === "not-file") {
				const raced = await restrictExistingBackup(backup);
				if (!raced.ok) return raced;
				if (raced.value) return ok(undefined);
			}
			return err(withInheritedCleanupOwnership(configFileError(backup, "could not preserve the original configuration", {
				cause: write.error,
				cleanup: write.error.cleanup
			}), write.error));
		};
		publishEdit = async (path, text, input) => {
			const transactionPath = await resolveClientConfigTransactionPath(path);
			if (transactionPath === undefined) return err(configFileError(path, "could not resolve the edit destination"));
			if (input !== undefined) {
				const backup = await preserveOriginal(transactionPath, input.text);
				if (!backup.ok) return backup;
			}
			const publication = await ClientConfigurationPublication.write(transactionPath, text, input?.text, {
				requestedPath: path,
				state: input?.state
			});
			await publication.verify(async () => {
				const current = await readRegularFileTextSnapshot(publication.path, {
					resources,
					symlinks: "reject"
				});
				await publication.assertCurrent(current.text);
			});
			return ok(undefined);
		};
		reviseConfig = async (path, settings, remove) => {
			const input = await readConfigSnapshot(path, "reject");
			if (!input.ok) return input;
			const before = parseConfigSnapshot(path, input.value);
			if (!before.ok) return before;
			const next = {
				...before.value,
				...settings
			};
			const removed = [...new Set(remove)].filter((key) => Object.hasOwn(next, key));
			for (const key of removed) delete next[key];
			const text = serializeConfig(next);
			if (serializeConfig(before.value) !== text) {
				const publication = await publishEdit(path, text, input.value);
				if (!publication.ok) return publication;
			}
			return ok({
				settings: next,
				removed
			});
		};
		invalidUserConfigRequest = (settings, cause) => new ConfigurationError("Invalid rea config request", {
			settings,
			cause,
			remediationAction: "Run rea config --help, then correct the options or values in your rea config command and retry."
		});
		updateUserConfig = async (environment, settings, remove, platform = HOST_PLATFORM.platform) => {
			const path = userConfigFilePath(environment, platform);
			const checked = parseUserConfig(settings);
			if (!checked.ok) throw invalidUserConfigRequest(checked.error.settings, checked.error);
			const conflicts = remove.filter((name) => Object.hasOwn(settings, name));
			if (conflicts.length > 0) throw invalidUserConfigRequest(conflicts.map((setting) => ({
				setting,
				constraint: "a setting cannot be set and unset in the same edit"
			})));
			if (resources.hasPending) {
				try {
					await resources.retryCleanup();
				} catch (cause) {
					throw await configWriteFailure(path, cause);
				}
			}
			const hasNewSettings = Object.keys(checked.value).length > 0;
			if (hasNewSettings) await mkdir(dirname(path), { recursive: true }).catch((cause) => {
				throw configFileError(path, "could not create the configuration directory", { cause });
			});
			const lock = `${path}.lock`;
			try {
				await mkdir(lock);
			} catch (cause) {
				if (systemCodeFromError(cause) === "ENOENT" && !hasNewSettings) return {
					settings: {},
					removed: []
				};
				if (systemCodeFromError(cause) === "EEXIST") throw configFileError(path, `another edit holds ${lock}. Retry after it finishes. If a previous process was interrupted, remove the empty lock directory after confirming no edit is active`, { cause });
				throw configFileError(path, "could not acquire the configuration lock", { cause });
			}
			const lockOwner = await OwnedStagedOutput.create(lock);
			const edit = await reviseConfig(path, checked.value, remove).catch(async (cause) => err(await configWriteFailure(path, cause)));
			const release = await resources.release({
				kind: "staged-output",
				resource: lock,
				output: lockOwner
			});
			if (release.kind === "failed") {
				const failure = configFileError(lock, "could not release the configuration lock", {
					cause: release.cause,
					cleanup: {
						reason: errorMessage(release.cause),
						resources: [lock]
					}
				});
				release.lease.bindCleanupError(failure);
				throw edit.ok ? failure : analysisErrorWithCleanupDependencies(edit.error, failure, "config");
			}
			if (!edit.ok) throw edit.error;
			return edit.value;
		};
	})))();
}

export { UserConfigurationStore_exports, init_UserConfigurationStore, invalidUserConfigRequest, loadUserConfiguration, loadUserConfigurationDefaults, updateUserConfig };