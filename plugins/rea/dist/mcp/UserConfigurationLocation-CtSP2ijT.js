import { t as __esmMin } from "./rolldown-runtime-2uK-DVrA.js";
import { n as mergeEnvironmentOverrides, t as init_snapshotEnvironment } from "./snapshotEnvironment-DeV8h-IZ.js";
import { aa as appendCallerPath, ca as isQualifiedCallerPath, ia as absoluteCallerPath, la as HOST_PLATFORM, sa as init_callerPath, ua as init_HostPlatform } from "./resources-DRqLRL6Q.js";
import { _ as init_analysisErrorCore, a as AnalysisCapabilityUnavailableError } from "./analysisErrorCore-b9O9_YS5.js";
import { Fn as init_configurationErrors, Mn as ConfigurationError } from "./appleBundleTypes-uuQCYmRH.js";
import { c as err, l as init_result, n as init_errorMessage, t as errorMessage, u as ok } from "./errorMessage-B_Z4p8KG.js";
import { D as init_isRecord, O as isRecord } from "./jsonValue-CgKR-vlZ.js";
import { U as init_sha256Hex, W as sha256Hex } from "./jsonSerialization-6957i1gK.js";
import { r as parseEnvironmentValues, t as init_environment } from "./environment-bxPNqJy1.js";
import { P as BinaryReader, Z as init_binaryContainer } from "./hexLiteral-DPXOXoqi.js";
import { r as systemCodeFromError, t as init_reportedSystemCode } from "./reportedSystemCode-BNXkADUD.js";
import { C as readPeOptionalHeaderStructure, S as readPeOptionalHeaderIdentity, a as readPeSectionHeader, c as readPeCoffHeader, d as init_dosMz, i as peSectionVirtualExtent, o as init_peCoffHeader, p as observeMzWindowsHeader, r as peSectionTableExtent, t as init_peSectionHeader, v as init_peOptionalHeader } from "./peSectionHeader-B59-FHME.js";
import { createRequire } from "node:module";
import { readFileSync } from "node:fs";
import { basename, dirname, isAbsolute, join } from "node:path";
import { fileURLToPath } from "node:url";
import { z } from "zod";
import { userInfo } from "node:os";
import { lstat, realpath } from "node:fs/promises";
import { PACKAGE_METADATA } from "../generatedPackageMetadata.js";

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

// dist/domain/windowsNativeArtifactHost.js
var WINDOWS_NATIVE_HOST, windowsNativeHostSupported;
function init_windowsNativeArtifactHost() {
	return (init_windowsNativeArtifactHost = __esmMin((() => {
		WINDOWS_NATIVE_HOST = {
			platform: "win32",
			architecture: "x64"
		};
		windowsNativeHostSupported = (host) => host.platform === WINDOWS_NATIVE_HOST.platform && host.architecture === WINDOWS_NATIVE_HOST.architecture;
	})))();
}

// dist/domain/keyedCollection.js
var keyedBy, uniqueKeyed, allKeyed, firstKeyed;
function init_keyedCollection() {
	return (init_keyedCollection = __esmMin((() => {
		init_result();
		keyedBy = (values, keyOf) => {
			const entries = [];
			const seen = new Set();
			const duplicates = new Set();
			for (const value of values) {
				const key = keyOf(value);
				if (key === undefined || key === null) continue;
				if (seen.has(key)) duplicates.add(key);
				seen.add(key);
				entries.push({
					key,
					ordinal: entries.length,
					value
				});
			}
			return {
				entries,
				duplicates: [...duplicates]
			};
		};
		uniqueKeyed = (keyed, key) => {
			const matches = keyed.entries.filter((entry) => entry.key === key);
			if (matches.length > 1) return err({
				kind: "duplicate",
				key,
				ordinals: matches.map(({ ordinal }) => ordinal)
			});
			return ok(matches[0]?.value);
		};
		allKeyed = (keyed, key) => keyed.entries.flatMap((entry) => entry.key === key ? [entry.value] : []);
		firstKeyed = (keyed, key, precedence) => {
			if (precedence.trim() === "") throw new TypeError("A keyed precedence must state its format rule");
			return keyed.entries.find((entry) => entry.key === key)?.value;
		};
	})))();
}

// dist/domain/windowsNativeArtifact.js
var WINDOWS_NATIVE_ARTIFACT, WindowsNativeArtifactError, parseWindowsNativeManifest, validateWindowsX64Artifact, validateWindowsNativeArtifact, DELAY_IMPORT_DIRECTORY, DELAY_DESCRIPTOR_BYTES, PE64_THUNK_BYTES, PE64_IMPORT_BY_ORDINAL, IMAGE_SCN_MEM_READ, IMAGE_SCN_MEM_WRITE, validateWindowsNativeDelayImports, createWindowsNativeManifest;
function init_windowsNativeArtifact() {
	return (init_windowsNativeArtifact = __esmMin((() => {
		init_windowsNativeArtifactHost();
		init_binaryContainer();
		init_keyedCollection();
		init_dosMz();
		init_peCoffHeader();
		init_peOptionalHeader();
		init_peSectionHeader();
		init_result();
		init_sha256Hex();
		WINDOWS_NATIVE_ARTIFACT = {
			...WINDOWS_NATIVE_HOST,
			abiVersion: 1,
			nodeApiVersion: 8,
			artifact: "rea-windows-x64.node"
		};
		WindowsNativeArtifactError = class extends Error {
			_tag = "WindowsNativeArtifactError";
		};
		parseWindowsNativeManifest = (value, packageVersion) => {
			if (value === null || typeof value !== "object" || Array.isArray(value)) return err(new WindowsNativeArtifactError("Windows native artifact manifest must be an object"));
			const manifest = value;
			const keys = [
				"packageVersion",
				...Object.keys(WINDOWS_NATIVE_ARTIFACT),
				"artifactSha256"
			];
			if (Object.keys(manifest).length !== keys.length || keys.some((key) => !Object.hasOwn(manifest, key))) return err(new WindowsNativeArtifactError("Windows native artifact manifest has missing or unknown fields"));
			for (const [key, expected] of Object.entries(WINDOWS_NATIVE_ARTIFACT)) if (manifest[key] !== expected) return err(new WindowsNativeArtifactError(`Windows native artifact manifest has an invalid ${key}`));
			if (typeof manifest.packageVersion !== "string" || manifest.packageVersion.length > 128 || !/^[0-9A-Za-z][0-9A-Za-z.+-]*$/u.test(manifest.packageVersion)) return err(new WindowsNativeArtifactError("Windows native artifact manifest has an invalid packageVersion (expected a SemVer of at most 128 characters)"));
			if (typeof manifest.artifactSha256 !== "string" || !/^[a-f0-9]{64}$/u.test(manifest.artifactSha256)) return err(new WindowsNativeArtifactError("Windows native artifact manifest has an invalid artifactSha256"));
			if (manifest.packageVersion !== packageVersion) return err(new WindowsNativeArtifactError(`Windows native artifact belongs to another REA version: its manifest declares packageVersion ${JSON.stringify(manifest.packageVersion)} and this REA package is ${JSON.stringify(packageVersion)}`));
			return ok({
				...WINDOWS_NATIVE_ARTIFACT,
				packageVersion: manifest.packageVersion,
				artifactSha256: manifest.artifactSha256
			});
		};
		validateWindowsX64Artifact = (bytes) => {
			if (bytes.length < 64 || bytes.toString("latin1", 0, 2) !== "MZ") return err(new WindowsNativeArtifactError("Windows native artifact is not a PE image"));
			const observed = observeMzWindowsHeader(bytes);
			if (observed.state !== "declared" || observed.signature !== "PE") return err(new WindowsNativeArtifactError("Windows native artifact is not a Windows x64 PE32+ image"));
			const offset = observed.offset;
			const coff = readPeCoffHeader(bytes.subarray(offset + 4, offset + 24));
			if (!coff.ok || coff.value.machine !== 34404 || coff.value.optionalHeaderSize > bytes.length - offset - 24) return err(new WindowsNativeArtifactError("Windows native artifact is not a Windows x64 PE32+ image"));
			const optional = readPeOptionalHeaderIdentity(bytes.subarray(offset + 24, offset + 24 + coff.value.optionalHeaderSize));
			if (!optional.ok || optional.value.bits !== 64) return err(new WindowsNativeArtifactError("Windows native artifact is not a Windows x64 PE32+ image"));
			return ok({
				optionalHeaderOffset: offset + 24,
				...coff.value
			});
		};
		validateWindowsNativeArtifact = (manifest, bytes) => {
			if (sha256Hex(bytes) !== manifest.artifactSha256) return err(new WindowsNativeArtifactError("Windows native artifact SHA-256 does not match package metadata"));
			const valid = validateWindowsX64Artifact(bytes);
			return valid.ok ? ok(undefined) : valid;
		};
		DELAY_IMPORT_DIRECTORY = 13;
		DELAY_DESCRIPTOR_BYTES = 32;
		PE64_THUNK_BYTES = 8;
		PE64_IMPORT_BY_ORDINAL = 1n << 63n;
		IMAGE_SCN_MEM_READ = 0x40000000;
		IMAGE_SCN_MEM_WRITE = 0x80000000;
		validateWindowsNativeDelayImports = (bytes) => {
			const image = validateWindowsX64Artifact(bytes);
			if (!image.ok) return image;
			const { optionalHeaderOffset, optionalHeaderSize, sectionCount } = image.value;
			const { sectionTableOffset, sectionTableBytes } = peSectionTableExtent(optionalHeaderOffset, optionalHeaderSize, sectionCount);
			const fail = (message) => err(new WindowsNativeArtifactError(`Windows native artifact ${message}`));
			const optional = readPeOptionalHeaderStructure(bytes.subarray(optionalHeaderOffset, sectionTableOffset));
			const directory = optional.ok ? optional.value.dataDirectories[DELAY_IMPORT_DIRECTORY] : undefined;
			if (directory === undefined || directory.address === 0 || directory.size < DELAY_DESCRIPTOR_BYTES || directory.size % DELAY_DESCRIPTOR_BYTES !== 0) return fail("has no valid delay-import directory; check the MinGW linker");
			const sections = [];
			if (sectionTableOffset + sectionTableBytes > bytes.length) return fail("has a truncated PE section table");
			for (let offset = sectionTableOffset; offset < sectionTableOffset + sectionTableBytes; offset += 40) {
				const section = readPeSectionHeader(bytes.subarray(offset, offset + 40));
				if (section.ok) sections.push(section.value);
			}
			const locate = (rva, length, backing = "file") => {
				const candidates = sections.filter((section) => rva >= section.virtual_address && rva - section.virtual_address + length <= (backing === "file" ? section.size : peSectionVirtualExtent(section.virtual_size, section.raw_size)) && section.offset + section.size <= bytes.length);
				const selected = uniqueKeyed(keyedBy(candidates, () => rva), rva);
				return selected.ok ? selected.value : undefined;
			};
			const owner = locate(directory.address, directory.size);
			if (owner === undefined) return fail("has an unmapped delay-import directory");
			if ((owner.characteristics & IMAGE_SCN_MEM_READ) === 0) return fail("has an unreadable delay-import directory");
			const start = owner.offset + directory.address - owner.virtual_address;
			const reader = new BinaryReader(bytes, true, "pe");
			const thunkAt = (rva, writable) => {
				const section = locate(rva, PE64_THUNK_BYTES);
				if (section === undefined || (section.characteristics & IMAGE_SCN_MEM_READ) === 0 || writable && (section.characteristics & IMAGE_SCN_MEM_WRITE) === 0) return undefined;
				return reader.word(section.offset + rva - section.virtual_address, 64);
			};
			const writableIat = (iatRva, namesRva) => {
				const section = locate(iatRva, PE64_THUNK_BYTES);
				if (section?.name !== ".didat" || sections.filter((candidate) => candidate.name === ".didat").length !== 1 || section.virtual_address !== iatRva || section.size !== peSectionVirtualExtent(section.virtual_size, section.raw_size) || section.size % PE64_THUNK_BYTES !== 0 || locate(iatRva, section.size) !== section || (section.characteristics & IMAGE_SCN_MEM_WRITE) === 0) return false;
				let terminated = false;
				for (let offset = 0; offset < section.size; offset += PE64_THUNK_BYTES) {
					const address = thunkAt(iatRva + offset, !terminated);
					if (address === undefined) return false;
					if (terminated) {
						if (address !== 0n) return false;
						continue;
					}
					const name = thunkAt(namesRva + offset, false);
					if (name === undefined || name === 0n !== (address === 0n)) return false;
					if (name === 0n) terminated = true;
					else if (!validImportName(name)) return false;
				}
				return terminated;
			};
			const readableName = (rva, prefixBytes = 0) => {
				const section = locate(rva, prefixBytes + 1);
				if (section === undefined || (section.characteristics & IMAGE_SCN_MEM_READ) === 0) return false;
				const start = section.offset + rva - section.virtual_address + prefixBytes;
				return bytes.subarray(start, section.offset + section.size).indexOf(0) > 0;
			};
			const validImportName = (thunk) => (thunk & PE64_IMPORT_BY_ORDINAL) !== 0n ? (thunk & ~(PE64_IMPORT_BY_ORDINAL | 65535n)) === 0n : thunk <= 2147483647n && readableName(Number(thunk), 2);
			const writableModuleHandle = (rva) => {
				const section = locate(rva, PE64_THUNK_BYTES, "image");
				if (section === undefined || (section.characteristics & IMAGE_SCN_MEM_WRITE) === 0) return false;
				const offset = rva - section.virtual_address;
				const backedBytes = Math.min(PE64_THUNK_BYTES, Math.max(0, section.size - offset));
				const start = section.offset + offset;
				return bytes.subarray(start, start + backedBytes).every((byte) => byte === 0);
			};
			const isNullDescriptor = (offset) => bytes.subarray(offset, offset + DELAY_DESCRIPTOR_BYTES).every((byte) => byte === 0);
			const end = start + directory.size;
			for (let descriptor = start; descriptor < end; descriptor += DELAY_DESCRIPTOR_BYTES) {
				const attributes = reader.u32(descriptor);
				const nameRva = reader.u32(descriptor + 4);
				const moduleHandleRva = reader.u32(descriptor + 8);
				const iatRva = reader.u32(descriptor + 12);
				const namesRva = reader.u32(descriptor + 16);
				if (descriptor > start && isNullDescriptor(descriptor)) return ok(undefined);
				if (descriptor !== start || attributes !== 1 || nameRva === 0 || iatRva === 0 || namesRva === 0) return fail("has an invalid RVA-based delay-import descriptor");
				if (reader.u32(descriptor + 20) !== 0 || reader.u32(descriptor + 24) !== 0 || reader.u32(descriptor + 28) !== 0) return fail("has unsupported bound/unload/timestamp delay-import fields");
				if (!writableIat(iatRva, namesRva)) return fail("has a delay-import address table outside writable PE data or inconsistent with its name table; check the MinGW linker");
				if (!readableName(nameRva)) return fail("has an unreadable or unterminated delay-import DLL name");
				if (moduleHandleRva === 0 || !writableModuleHandle(moduleHandleRva)) return fail("has a delay-import module handle outside writable PE data or with a nonzero initial value");
			}
			if (locate(directory.address, directory.size + DELAY_DESCRIPTOR_BYTES) === owner && isNullDescriptor(end)) return ok(undefined);
			return fail("has an unterminated delay-import directory");
		};
		createWindowsNativeManifest = (packageVersion, bytes) => {
			const valid = validateWindowsX64Artifact(bytes);
			if (!valid.ok) return valid;
			return parseWindowsNativeManifest({
				...WINDOWS_NATIVE_ARTIFACT,
				packageVersion,
				artifactSha256: sha256Hex(bytes)
			}, packageVersion);
		};
	})))();
}

// dist/domain/runtimeControlUnavailableError.js
var RuntimeControlUnavailableError, runtimeControlCapabilityError;
function init_runtimeControlUnavailableError() {
	return (init_runtimeControlUnavailableError = __esmMin((() => {
		init_analysisErrorCore();
		RuntimeControlUnavailableError = class extends Error {
			retryable;
			/** Caller-facing recovery, when the owner knows a specific one. */
			remediationAction;
			constructor(message, options) {
				super(message, options);
				this.retryable = options?.retryable ?? false;
				this.remediationAction = options?.remediationAction;
			}
		};
		runtimeControlCapabilityError = (providerId, operation, cause) => new AnalysisCapabilityUnavailableError(providerId, operation, cause.message, {
			cause,
			...cause.retryable ? { retry: "same_call" } : {},
			...cause.remediationAction === undefined ? {} : {
				userMessage: cause.message,
				remediationAction: cause.remediationAction
			}
		});
	})))();
}

// dist/windows/WindowsNativeLoader.js
var windowsHandleSchema, windowsFileIdentitySchema, inspectionSchema, bindingSchema, missingWindowsNativeFileReason, WINDOWS_NATIVE_LOAD_REFUSED_REMEDIATION, windowsNativeFailureRemediation, WindowsNativeAuthorityUnavailableError, MissingWindowsNativeFileError, readPackagedWindowsNativeFile, loadWindowsNativeAuthority, cached, loadPackagedWindowsNativeAuthority, systemWindowsNativeAuthority, requireWindowsNativeAuthority;
function init_WindowsNativeLoader() {
	return (init_WindowsNativeLoader = __esmMin((() => {
		init_windowsNativeArtifactHost();
		init_HostPlatform();
		init_windowsNativeArtifact();
		init_runtimeControlUnavailableError();
		init_errorMessage();
		init_isRecord();
		windowsHandleSchema = z.custom((value) => isRecord(value));
		windowsFileIdentitySchema = z.strictObject({
			requestedPath: z.string(),
			finalPath: z.string(),
			filesystem: z.enum(["NTFS", "ReFS"]),
			volumeSerial: z.string().regex(/^[a-f0-9]{16}$/u),
			fileId: z.string().regex(/^[a-f0-9]{32}$/u),
			size: z.int().nonnegative().max(Number.MAX_SAFE_INTEGER),
			directory: z.boolean()
		});
		inspectionSchema = z.strictObject({
			abiVersion: z.literal(WINDOWS_NATIVE_ARTIFACT.abiVersion),
			nodeApiVersion: z.literal(WINDOWS_NATIVE_ARTIFACT.nodeApiVersion),
			architecture: z.literal(WINDOWS_NATIVE_ARTIFACT.architecture),
			filesystem: windowsFileIdentitySchema,
			privateDacl: z.literal(true),
			privateBridgeDescriptorAccess: z.literal(true),
			atomicJobAssignment: z.literal(true),
			killOnOwnerClose: z.literal(true),
			protocolStdin: z.boolean().optional(),
			/** Absent from artifacts built before owned Job Object commit limits. */
			jobMemoryLimit: z.literal(true).optional(),
			/** Absent from artifacts built before transient private-runtime writes. */
			runtimeWriteTransient: z.literal(true).optional(),
			/** Absent from artifacts built before Windows read-only process sampling. */
			processSample: z.literal(true).optional(),
			/** Absent from artifacts built before Windows config-path ownership lookup. */
			configPathOwnership: z.literal(true).optional(),
			/** Absent from artifacts built before Windows native UI observation, or hosts where UIA/WIC could not initialize. */
			nativeUi: z.literal(true).optional()
		});
		bindingSchema = z.strictObject({ call: z.custom((value) => typeof value === "function") });
		missingWindowsNativeFileReason = (file) => `Missing packaged Windows native file native/windows/build/${file} (ENOENT). Restore both native/windows/build/manifest.json and native/windows/build/rea-windows-x64.node from the rea-agents@${PACKAGE_METADATA.version} tarball only when this checkout matches that published release's native contract. Matching package version alone is insufficient; otherwise build them from this exact source checkout using native/windows/README.md. No native artifact was loaded.`;
		WINDOWS_NATIVE_LOAD_REFUSED_REMEDIATION = "The file matched the package manifest, so restoring or reinstalling it will not help. If Windows reports that an Application Control policy blocked the file, Smart App Control or an App Control for Business policy refused it. Windows native controls, which Ghidra and JADX need on Windows, stay unavailable; rea setup can still register clients. Run REA on a host whose policy allows this file, or ask the REA maintainers about a signed build.";
		windowsNativeFailureRemediation = (failureStage) => failureStage === "host" ? "Use a Windows x64 host and a supported Node.js runtime with Node-API 8 or newer." : failureStage === "load" ? WINDOWS_NATIVE_LOAD_REFUSED_REMEDIATION : failureStage === "artifact" ? "Use the matching published Windows x64 REA package. Restore native/windows/build/manifest.json and native/windows/build/rea-windows-x64.node from a same-version rea-agents tarball only for its corresponding release source. Matching package version alone is insufficient for an unreleased checkout; otherwise build them from this exact source checkout using native/windows/README.md. The loader checks version, ABI, architecture, and digest before granting authority; no download or install is performed automatically." : failureStage === "inspection" ? "Install the matching Windows x64 REA package; its native inspection must prove every required security control." : "Inspect the preserved native self-test error. Check that the process has a writable local NTFS/ReFS temporary directory and that its filesystem, DACL, Job Object, and cleanup operations are permitted. Resolve the reported constraint, then rerun rea doctor; reinstalling Ghidra or Java cannot fix this self-test.";
		WindowsNativeAuthorityUnavailableError = class extends RuntimeControlUnavailableError {
			code = "windows-native-authority-unavailable";
			failureStage;
			constructor(loaded) {
				super(loaded.reason, {
					retryable: loaded.retryable === true,
					remediationAction: windowsNativeFailureRemediation(loaded.failureStage)
				});
				this.name = "WindowsNativeAuthorityUnavailableError";
				this.failureStage = loaded.failureStage;
			}
		};
		MissingWindowsNativeFileError = class extends Error {};
		readPackagedWindowsNativeFile = (file, read) => {
			try {
				return read();
			} catch (cause) {
				if (typeof cause === "object" && cause !== null && "code" in cause && cause.code === "ENOENT") throw new MissingWindowsNativeFileError(missingWindowsNativeFileReason(file), { cause });
				throw cause;
			}
		};
		loadWindowsNativeAuthority = (host) => {
			if (!windowsNativeHostSupported(host)) return {
				available: false,
				failureStage: "host",
				reason: "REA Windows native controls require a Windows x64 host."
			};
			const nodeApiVersion = Number(host.nodeApiVersion);
			if (!Number.isSafeInteger(nodeApiVersion) || nodeApiVersion < WINDOWS_NATIVE_ARTIFACT.nodeApiVersion) return {
				available: false,
				failureStage: "host",
				reason: "REA Windows native controls require Node-API 8 or newer."
			};
			try {
				const manifest = parseWindowsNativeManifest(readPackagedWindowsNativeFile("manifest.json", () => host.readManifest()), host.packageVersion);
				if (!manifest.ok) throw manifest.error;
				const artifact = readPackagedWindowsNativeFile(WINDOWS_NATIVE_ARTIFACT.artifact, () => host.readArtifact());
				const valid = validateWindowsNativeArtifact(manifest.value, artifact);
				if (!valid.ok) throw valid.error;
				let loadedModule;
				try {
					loadedModule = host.loadArtifact();
				} catch (cause) {
					return {
						available: false,
						failureStage: "load",
						reason: `REA Windows native controls are unavailable: Windows refused to load the verified native/windows/build/rea-windows-x64.node: ${errorMessage(cause)} ${WINDOWS_NATIVE_LOAD_REFUSED_REMEDIATION}`
					};
				}
				const binding = bindingSchema.parse(loadedModule);
				let observed;
				try {
					observed = binding.call("inspect", []);
				} catch (cause) {
					return {
						available: false,
						failureStage: "self-test",
						retryable: true,
						reason: `REA Windows native self-test failed: ${errorMessage(cause)}`
					};
				}
				const parsed = inspectionSchema.safeParse(observed);
				if (!parsed.success) return {
					available: false,
					failureStage: "inspection",
					reason: `REA Windows native inspection is invalid: ${parsed.error.message}`
				};
				const inspection = parsed.data;
				return {
					available: true,
					authority: {
						call: binding.call,
						inspection
					}
				};
			} catch (cause) {
				const recovery = cause instanceof MissingWindowsNativeFileError ? "" : `. ${windowsNativeFailureRemediation("artifact")}`;
				return {
					available: false,
					failureStage: "artifact",
					reason: `REA Windows native controls are unavailable: ${errorMessage(cause)}${recovery}`
				};
			}
		};
		;
		loadPackagedWindowsNativeAuthority = ({ platform, architecture }) => loadWindowsNativeAuthority({
			platform,
			architecture,
			nodeApiVersion: process.versions.napi,
			packageVersion: PACKAGE_METADATA.version,
			readManifest: () => {
				const encoded = readFileSync(new URL("../../native/windows/build/manifest.json", new URL("../windows/WindowsNativeLoader.js", import.meta.url).href), "utf8");
				const value = JSON.parse(encoded);
				return value;
			},
			readArtifact: () => readFileSync(new URL("../../native/windows/build/rea-windows-x64.node", new URL("../windows/WindowsNativeLoader.js", import.meta.url).href)),
			loadArtifact: () => {
				const value = createRequire(new URL("../windows/WindowsNativeLoader.js", import.meta.url).href)(fileURLToPath(new URL("../../native/windows/build/rea-windows-x64.node", new URL("../windows/WindowsNativeLoader.js", import.meta.url).href)));
				return value;
			}
		});
		systemWindowsNativeAuthority = (host = HOST_PLATFORM) => {
			if (host !== HOST_PLATFORM) return loadPackagedWindowsNativeAuthority(host);
			if (cached?.available === false && cached.retryable === true) cached = undefined;
			cached ??= loadPackagedWindowsNativeAuthority(host);
			return cached;
		};
		requireWindowsNativeAuthority = () => {
			const loaded = systemWindowsNativeAuthority();
			if (!loaded.available) throw new WindowsNativeAuthorityUnavailableError(loaded);
			return loaded.authority;
		};
	})))();
}

// dist/filesystem/isMissingPathError.js
var isMissingPathError;
function init_isMissingPathError() {
	return (init_isMissingPathError = __esmMin((() => {
		isMissingPathError = (cause) => cause instanceof Error && "code" in cause && (cause.code === "ENOENT" || cause.code === "ENOTDIR");
	})))();
}

// dist/application/ClientConfigPath.js
var systemFileSystem, systemWindowsOwnerChecker, resolveClientConfigTransactionPath, resolveOwnedConfigSymlink, canonicalRegularConfigPath, isEnoentError;
function init_ClientConfigPath() {
	return (init_ClientConfigPath = __esmMin((() => {
		init_HostPlatform();
		init_WindowsNativeLoader();
		init_reportedSystemCode();
		init_callerPath();
		init_isMissingPathError();
		systemFileSystem = {
			lstat,
			realpath
		};
		systemWindowsOwnerChecker = (path) => {
			const loaded = systemWindowsNativeAuthority();
			if (!loaded.available) return undefined;
			try {
				const observed = loaded.authority.call("config_path_owner_is_current_user", [path]);
				return typeof observed === "object" && observed !== null && "owned" in observed && observed.owned === true;
			} catch {
				return undefined;
			}
		};
		resolveClientConfigTransactionPath = async (requestedPath, fileSystem = systemFileSystem, windowsOwnerChecker) => {
			const isOwnedByCurrentUser = windowsOwnerChecker ?? systemWindowsOwnerChecker;
			let requestedStats;
			try {
				requestedStats = await fileSystem.lstat(requestedPath);
			} catch (cause) {
				if (!isEnoentError(cause)) return undefined;
			}
			if (requestedStats?.isSymbolicLink() === true) return resolveOwnedConfigSymlink(requestedPath, requestedStats, fileSystem, isOwnedByCurrentUser);
			return canonicalRegularConfigPath(requestedPath, fileSystem);
		};
		resolveOwnedConfigSymlink = async (requestedPath, requestedStats, fileSystem, isOwnedByCurrentUser) => {
			if (fileSystem.realpath === undefined) return undefined;
			const currentUid = typeof process.getuid === "function" ? process.getuid() : undefined;
			const ownedByCurrentUser = (path, uid) => currentUid === undefined ? isOwnedByCurrentUser(path) === true : uid === currentUid;
			if (!ownedByCurrentUser(requestedPath, requestedStats.uid) || fileSystem.realpath === undefined) return undefined;
			try {
				const canonicalPath = await fileSystem.realpath(requestedPath);
				const targetStats = await fileSystem.lstat(canonicalPath);
				return targetStats.isFile?.() === true && ownedByCurrentUser(canonicalPath, targetStats.uid) ? canonicalPath : undefined;
			} catch (cause) {
				void cause;
				return undefined;
			}
		};
		canonicalRegularConfigPath = async (requestedPath, fileSystem) => {
			if (fileSystem.realpath === undefined) return requestedPath;
			let ancestor = absoluteCallerPath(requestedPath);
			const directoryRequired = HOST_PLATFORM.platform !== "win32" && ancestor.endsWith("/");
			const missing = [];
			while (true) {
				try {
					const canonical = join(await fileSystem.realpath(ancestor), ...missing);
					return directoryRequired && !canonical.endsWith("/") ? `${canonical}/` : canonical;
				} catch (cause) {
					if (!isMissingPathError(cause) || dirname(ancestor) === ancestor) return requestedPath;
					if (basename(ancestor) === "..") return undefined;
					missing.unshift(basename(ancestor));
					ancestor = dirname(ancestor);
				}
			}
		};
		isEnoentError = (cause) => systemCodeFromError(cause) === "ENOENT";
	})))();
}

// dist/filesystem/fileHandleMatchesBytes.js
var fileHandleMatchesBytes;
function init_fileHandleMatchesBytes() {
	return (init_fileHandleMatchesBytes = __esmMin((() => {
		fileHandleMatchesBytes = async (handle, expected) => {
			if ((await handle.stat()).size !== expected.length) return false;
			const chunk = Buffer.allocUnsafe(Math.min(64 * 1024, expected.length));
			for (let position = 0; position < expected.length;) {
				const { bytesRead } = await handle.read(chunk, 0, Math.min(chunk.length, expected.length - position), position);
				if (bytesRead === 0 || !chunk.subarray(0, bytesRead).equals(expected.subarray(position, position + bytesRead))) return false;
				position += bytesRead;
			}
			return true;
		};
	})))();
}

// dist/config/homeDirectory.js
var selectedHomeDirectory, selectedHomeDirectorySettings, homeDirectoryFromEnvironment;
function init_homeDirectory() {
	return (init_homeDirectory = __esmMin((() => {
		selectedHomeDirectory = (platform, read) => {
			const nonempty = (name) => {
				const value = read(name);
				return value === "" ? undefined : value;
			};
			if (platform !== "win32") return nonempty("HOME") ?? nonempty("USERPROFILE");
			const profile = nonempty("USERPROFILE");
			if (profile !== undefined) return profile;
			const drive = nonempty("HOMEDRIVE");
			if (drive !== undefined) {
				const path = nonempty("HOMEPATH");
				if (path !== undefined) return `${drive}${path}`;
			}
			return nonempty("HOME");
		};
		selectedHomeDirectorySettings = (platform, environment) => {
			const names = [];
			selectedHomeDirectory(platform, (name) => {
				names.push(name);
				return environment[name];
			});
			return names;
		};
		homeDirectoryFromEnvironment = (environment, platform) => selectedHomeDirectory(platform, (name) => environment[name]) ?? userInfo().homedir;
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

export { windowsNativeHostSupported as A, runtimeControlCapabilityError as C, keyedBy as D, init_keyedCollection as E, init_userConfig as M, parseUserConfig as N, uniqueKeyed as O, parseUserConfigText as P, init_runtimeControlUnavailableError as S, firstKeyed as T, systemWindowsNativeAuthority as _, init_homeDirectory as a, windowsNativeFailureRemediation as b, init_fileHandleMatchesBytes as c, resolveClientConfigTransactionPath as d, init_isMissingPathError as f, requireWindowsNativeAuthority as g, init_WindowsNativeLoader as h, homeDirectoryFromEnvironment as i, applyUserConfigurationDefaults as j, init_windowsNativeArtifactHost as k, init_ClientConfigPath as l, WindowsNativeAuthorityUnavailableError as m, mergeRegistrationEnvironment as n, selectedHomeDirectorySettings as o, isMissingPathError as p, userConfigFilePath as r, fileHandleMatchesBytes as s, init_UserConfigurationLocation as t, isEnoentError as u, windowsFileIdentitySchema as v, allKeyed as w, RuntimeControlUnavailableError as x, windowsHandleSchema as y };