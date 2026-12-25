import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { AnalysisCapabilityUnavailableError, AnalysisError, ProviderAdapterError, init_analysisErrorBase, init_analysisErrorCore, init_jsonValue, init_providerAdapterError, jsonValueSchema } from "./cliOutput-BEhRRYpR.js";
import { init_WindowsNativeLoader, systemWindowsNativeAuthority } from "./WindowsNativeLoader-CycqjUDZ.js";
import { init_WindowsAuthority, init_WindowsPrivateRuntime, inspectWindowsNativeReadiness, windowsRuntimeWriteTransientFailure } from "./WindowsAuthority-Dk1BXXSs.js";
import { init_WindowsOwnedProcess, windowsProcessControlFailure } from "./ProviderDeadline-Cp2LTS8R.js";
import { DARWIN_PROCESS_OWNERSHIP_REMEDIATION, DarwinProcessOwnershipInspectionError, LINUX_PROCESS_OWNERSHIP_REMEDIATION, LinuxOwnedProcessPrerequisiteError, PackagedDarwinHelperError, init_DarwinProcessRunTokenReader, init_ProcessOwnershipObservation, init_packagedDarwinHelper, prepareProcessOwnershipInspection } from "./ProviderProcess-CVtti1Bh.js";
import { OwnedCommandFailure, init_OwnedCommand, preparationHostCapacityFailure } from "./ProviderOutcome-CSIPAJCL.js";
import { init_OwnedCommandCleanup, processInspectionCancellationError, processInspectionFailure, retainProcessInspectionCleanup } from "./OwnedCommandCleanup-SklB7rfJ.js";
import { init_JavaScriptWorkerMemoryLimit, javaScriptWorkerNeedsJobMemoryLimit } from "./JavaScriptWorkerMemoryLimit-CS-156_X.js";

// dist/providers/ownedProcessAvailability.js
var prerequisiteRefusal, ownershipPreparationError, preparationDiagnostics, darwinPrerequisiteRefusal, darwinOwnershipPrerequisite, PREREQUISITE_DIAGNOSTIC_KEYS, ownedProcessPrerequisiteAvailability, inspectOwnedProcessPrerequisites;
function init_ownedProcessAvailability() {
	return (init_ownedProcessAvailability = __esmMin((() => {
		init_analysisErrorBase();
		init_JavaScriptWorkerMemoryLimit();
		init_WindowsOwnedProcess();
		init_WindowsAuthority();
		init_WindowsNativeLoader();
		init_WindowsPrivateRuntime();
		init_analysisErrorCore();
		init_providerAdapterError();
		init_jsonValue();
		init_packagedDarwinHelper();
		init_DarwinProcessRunTokenReader();
		init_OwnedCommand();
		init_ProcessOwnershipObservation();
		init_OwnedCommandCleanup();
		prerequisiteRefusal = (cause) => {
			if (!(cause instanceof AnalysisCapabilityUnavailableError) || cause.cleanupIncomplete) return undefined;
			for (let current = cause; current instanceof AnalysisCapabilityUnavailableError; current = current.cause) if (current instanceof LinuxOwnedProcessPrerequisiteError) return current;
			return undefined;
		};
		ownershipPreparationError = (providerId, operation, cause, capturedOutput) => {
			const preparation = processInspectionFailure(cause);
			const darwin = preparation instanceof DarwinProcessOwnershipInspectionError ? preparation : undefined;
			const output = capturedOutput ?? darwin?.capturedOutput;
			return new ProviderAdapterError(providerId, operation, {
				cause,
				...output === undefined ? {} : { capturedOutput: output },
				diagnostics: preparationDiagnostics(darwin)
			});
		};
		preparationDiagnostics = (darwin) => ({
			stage: "ownership_preparation",
			...darwin?.compilerOutcome === undefined ? {} : { compiler_outcome: jsonValueSchema.parse(darwin.compilerOutcome) }
		});
		darwinPrerequisiteRefusal = (cause) => {
			let current = cause;
			while (current instanceof ProviderAdapterError) {
				if (current.cleanupIncomplete || current.diagnostics?.stage !== "ownership_preparation") return undefined;
				current = current.cause;
			}
			if (current instanceof OwnedCommandFailure) {
				if (current.reason !== "process" || current.cleanupOwner !== undefined || current.cleanupFailure !== null || current.cleanupResult !== undefined || current.cancellation !== undefined) return undefined;
				current = current.preparationFailure;
			}
			if (current instanceof PackagedDarwinHelperError) return current;
			return current instanceof DarwinProcessOwnershipInspectionError && preparationHostCapacityFailure(current) === undefined && current.cleanupFailure === undefined && current.cleanupOwner === undefined && current.cancellation === undefined ? current : undefined;
		};
		darwinOwnershipPrerequisite = (cause) => {
			const refusal = darwinPrerequisiteRefusal(cause);
			if (refusal === undefined) return undefined;
			if (refusal instanceof PackagedDarwinHelperError) return {
				reason: refusal.message,
				details: {
					userMessage: refusal.message,
					remediationAction: refusal.remediation,
					diagnostics: preparationDiagnostics()
				}
			};
			return {
				reason: `${refusal.message}. ${DARWIN_PROCESS_OWNERSHIP_REMEDIATION}`,
				details: {
					userMessage: refusal.message,
					remediationAction: DARWIN_PROCESS_OWNERSHIP_REMEDIATION,
					capturedOutput: refusal.capturedOutput,
					diagnostics: preparationDiagnostics(refusal)
				}
			};
		};
		PREREQUISITE_DIAGNOSTIC_KEYS = [
			"admission_code",
			"system_code",
			"ps_command",
			"ps_source"
		];
		ownedProcessPrerequisiteAvailability = (cause) => {
			const refusal = prerequisiteRefusal(cause);
			if (refusal !== undefined) {
				const remediation = refusal.remediationAction ?? LINUX_PROCESS_OWNERSHIP_REMEDIATION;
				return {
					status: "unavailable",
					code: "runtime_unavailable",
					reason: `${refusal.reason}. ${remediation}`,
					remediation,
					diagnostics: {
						stage: "ownership_preparation",
						prerequisite_provider_id: refusal.providerId,
						prerequisite_operation: refusal.operation,
						...Object.fromEntries(PREREQUISITE_DIAGNOSTIC_KEYS.flatMap((key) => {
							const value = refusal.diagnostics?.[key];
							return value === undefined ? [] : [[key, value]];
						}))
					}
				};
			}
			const darwin = darwinOwnershipPrerequisite(cause);
			if (darwin === undefined) return undefined;
			return {
				status: "unavailable",
				code: "runtime_unavailable",
				reason: darwin.reason,
				remediation: darwin.details.remediationAction,
				diagnostics: darwin.details.diagnostics
			};
		};
		inspectOwnedProcessPrerequisites = async (host, resources, signal, operation) => {
			if (host.platform === "win32") {
				const loaded = systemWindowsNativeAuthority(host);
				if (loaded.available) {
					const failure = windowsProcessControlFailure(loaded.authority, {
						protocolStdin: true,
						jobMemoryLimit: javaScriptWorkerNeedsJobMemoryLimit()
					}) ?? windowsRuntimeWriteTransientFailure(loaded.authority);
					if (failure === undefined) return undefined;
					return {
						status: "unavailable",
						code: "runtime_missing",
						reason: failure.message,
						remediation: failure.remediationAction ?? failure.message,
						diagnostics: {
							stage: "ownership_preparation",
							missing_control: failure.control
						}
					};
				}
				const readiness = inspectWindowsNativeReadiness(host.platform, loaded);
				if (readiness.available) return undefined;
				return {
					status: "unavailable",
					code: readiness.code,
					reason: readiness.reason,
					remediation: readiness.remediation,
					diagnostics: {
						stage: "ownership_preparation",
						failure_stage: readiness.failureStage
					}
				};
			}
			if (host.platform !== "darwin" && host.platform !== "linux") return undefined;
			return resources.track(async () => {
				try {
					await prepareProcessOwnershipInspection(signal, "discovery");
					return undefined;
				} catch (cause) {
					const refusal = ownedProcessPrerequisiteAvailability(cause);
					if (refusal !== undefined) return refusal;
					const primary = processInspectionCancellationError(cause, operation) ?? (cause instanceof AnalysisError ? cause : ownershipPreparationError("process-ownership", operation, cause));
					throw retainProcessInspectionCleanup(cause, primary, resources, operation);
				}
			});
		};
	})))();
}

export { darwinOwnershipPrerequisite, init_ownedProcessAvailability, ownedProcessPrerequisiteAvailability, ownershipPreparationError };