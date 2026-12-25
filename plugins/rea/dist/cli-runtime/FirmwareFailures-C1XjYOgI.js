import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { AnalysisOutputError, AnalysisResourceConstraintError, AnalysisTimeoutError, BOUNDED_PRODUCER_LIMITS, MAX_NODE_TIMER_DELAY_MS, ProviderAdapterError, ProviderCleanupError, cancelledBy, deadlineParameterLimit, decodeLimit, errorMessage, init_analysisErrorCore, init_analysisResourceLimits, init_errorMessage, init_parseFailure, init_producerResourceLimits, init_providerAdapterError, init_providerCleanupError, isAborted } from "./cliOutput-BEhRRYpR.js";
import { analysisErrorWithCleanupDependencies, init_analysisErrorCleanup } from "./peSectionHeader-DEa34S86.js";
import { init_parseFailureAnalysisError, parseLimitConstraint } from "./zstandardFrameAllowance-mH_4UiF7.js";
import { bindArtifactFileCleanup, init_ArtifactFileOperation, init_StableArtifactFailure, init_resources, selectedFileRequirement } from "./resources-CK9M-Lve.js";
import { DEFAULT_FIRMWARE_ANALYSIS_TIMEOUT_MS, DEFAULT_FIRMWARE_PUBLICATION_TIMEOUT_MS, init_firmwareAnalysis } from "./firmwareAnalysis-CdUTTFr5.js";
import { z } from "zod";

// dist/firmware/FirmwareDeadline.js
var startFirmwareDeadline, firmwareDeadlineElapsed;
function init_FirmwareDeadline() {
	return (init_FirmwareDeadline = __esmMin((() => {
		startFirmwareDeadline = (phase, timeoutMs) => ({
			phase,
			expiresAtMs: performance.now() + timeoutMs,
			signal: AbortSignal.timeout(timeoutMs),
			timeoutMs
		});
		firmwareDeadlineElapsed = (deadline) => performance.now() >= deadline.expiresAtMs;
	})))();
}

// dist/firmware/FirmwareRelease.js
var FIRMWARE_LIMITS;
function init_FirmwareRelease() {
	return (init_FirmwareRelease = __esmMin((() => {
		init_producerResourceLimits();
		FIRMWARE_LIMITS = {
			inputBytes: 128 * 1024 * 1024,
			reportBytes: 8 * 1024 * 1024,
			diagnosticBytes: 8 * 1024 * 1024,
			addressSpaceBytes: BOUNDED_PRODUCER_LIMITS.address_space_bytes,
			cpuSeconds: 120
		};
	})))();
}

// dist/firmware/FirmwareFailures.js
var firmwareInputFileSizeConstraint, firmwareLimitRecovery, firmwareSignalLimitError, firmwareProcessLimitRecovery, timeoutFailure, deadlineTimeout, firmwareSignalInterruption, firmwarePhaseInterruption, firmwareFailureDialect;
function init_FirmwareFailures() {
	return (init_FirmwareFailures = __esmMin((() => {
		init_parseFailure();
		init_parseFailureAnalysisError();
		init_firmwareAnalysis();
		init_analysisResourceLimits();
		init_resources();
		init_analysisErrorCore();
		init_analysisErrorCleanup();
		init_providerAdapterError();
		init_providerCleanupError();
		init_FirmwareDeadline();
		init_FirmwareRelease();
		init_errorMessage();
		firmwareInputFileSizeConstraint = (operation, format, cause, limit, requiredValueCeiling = Number.MAX_SAFE_INTEGER) => {
			const { required_value } = selectedFileRequirement(cause);
			const required = required_value ?? cause.observedBytes;
			return parseLimitConstraint(operation, "file-size", decodeLimit(format, cause.message, {
				name: limit.parameter,
				maximum: limit.effective_value,
				...required === undefined ? {} : { required }
			}, { cause }), {
				retryable: false,
				limit: {
					...limit,
					...required_value !== undefined && required_value <= requiredValueCeiling ? { required_value } : {}
				}
			});
		};
		firmwareLimitRecovery = (allowance) => `${allowance}. This release has no runtime override. analysis_timeout_ms (--analysis-timeout-ms in the CLI) does not raise it. Repeating the unchanged request fails the same way.`;
		firmwareSignalLimitError = (operation, signal, fileSizeBytes, fileSizeAdjustable, capturedOutput) => {
			const recovery = (remediationAction) => new AnalysisResourceConstraintError(operation, signal === "SIGXCPU" ? "cpu" : "file-size", signal === "SIGXCPU" ? `Firmware analysis reached its ${String(FIRMWARE_LIMITS.cpuSeconds)}-second CPU allowance (cpuSeconds).` : `Firmware analysis reached its ${String(fileSizeBytes)}-byte file-size allowance.`, signal === "SIGXCPU" ? { cpu_seconds: FIRMWARE_LIMITS.cpuSeconds } : { file_size_bytes: fileSizeBytes }, {
				retryable: false,
				remediationAction,
				...capturedOutput === undefined ? {} : { capturedOutput }
			});
			if (signal === "SIGXCPU") return recovery(firmwareLimitRecovery(`cpuSeconds is ${String(FIRMWARE_LIMITS.cpuSeconds)}`));
			if (signal !== "SIGXFSZ") return undefined;
			return recovery(fileSizeAdjustable ? `The file-size cap for this extraction is ${String(fileSizeBytes)} bytes, one byte above max_output_bytes. analysis_timeout_ms does not raise it. Increase max_output_bytes when it is below its schema maximum and the larger staging budget is still required. Repeating the unchanged request fails the same way.` : firmwareLimitRecovery(`The firmware file-size allowance is ${String(fileSizeBytes)} bytes`));
		};
		firmwareProcessLimitRecovery = (fileSizeBytes, fileSizeAdjustable) => `cpuSeconds is ${String(FIRMWARE_LIMITS.cpuSeconds)}. The address-space allowance is ${String(FIRMWARE_LIMITS.addressSpaceBytes)} bytes. This release has no runtime override for those per-process allowances, and analysis_timeout_ms does not raise them. ${fileSizeAdjustable ? `The file-size cap for this call is ${String(fileSizeBytes)} bytes, one byte above max_output_bytes. analysis_timeout_ms does not raise it.` : `The file-size allowance is ${String(fileSizeBytes)} bytes. This release has no runtime override for that allowance, and analysis_timeout_ms does not raise it.`}`;
		timeoutFailure = (operation, reason, deadline, publication, details = {}) => new AnalysisTimeoutError(operation, deadline.timeoutMs, {
			...details,
			cause: reason,
			diagnostics: {
				phase: deadline.phase,
				...publication === undefined ? {} : { publication }
			},
			...deadline.phase === "publication" ? {
				limit: deadlineParameterLimit("publication_timeout_ms", deadline.timeoutMs, DEFAULT_FIRMWARE_PUBLICATION_TIMEOUT_MS),
				userMessage: `Firmware publication exceeded its ${deadline.timeoutMs}ms budget. Extraction already completed.`,
				remediationAction: `Read any retained publication receipt first. For a retry, choose an absent local output directory. ${deadline.timeoutMs < 0x7fffffff ? "You can increase publication_timeout_ms (--publication-timeout-ms in the CLI)." : "publication_timeout_ms is already at the maximum. Increasing analysis_timeout_ms cannot extend publication."}`
			} : {
				limit: deadlineParameterLimit("analysis_timeout_ms", deadline.timeoutMs, DEFAULT_FIRMWARE_ANALYSIS_TIMEOUT_MS),
				userMessage: `Firmware analysis exceeded its ${deadline.timeoutMs}ms wall-clock budget${operation === "extract_firmware" ? " before publication" : " during inspection or its final workspace cleanup"}.`,
				remediationAction: `Retry the same operation and preserve the selected input and analysis question. ${deadline.timeoutMs < 0x7fffffff ? `Increase analysis_timeout_ms (--analysis-timeout-ms in the CLI), an integer from 1 to ${MAX_NODE_TIMER_DELAY_MS} (default ${DEFAULT_FIRMWARE_ANALYSIS_TIMEOUT_MS}).` : `analysis_timeout_ms (--analysis-timeout-ms in the CLI) is already at the maximum ${MAX_NODE_TIMER_DELAY_MS}; do not increase it further.`} Set the client tool-call timeout above the analysis budget plus publication and cleanup headroom. publication_timeout_ms only controls the later publication phase and cannot repair this analysis timeout. Fixed per-process CPU, memory and byte limits are unchanged. If cleanup is incomplete, resolve the reported owned resources before retrying; no server restart is needed after confirmed cleanup.`
			}
		});
		deadlineTimeout = (operation, phase, details) => phase.signal.aborted && phase.deadline.signal.aborted && phase.signal.reason === phase.deadline.signal.reason ? timeoutFailure(operation, phase.signal.reason, phase.deadline, phase.publication, details) : undefined;
		firmwareSignalInterruption = (operation, signal, deadline, publication) => (deadline === undefined ? undefined : deadlineTimeout(operation, {
			signal,
			deadline,
			publication
		})) ?? cancelledBy(operation, signal);
		firmwarePhaseInterruption = (operation, signal, deadline, publication) => isAborted(signal) ? firmwareSignalInterruption(operation, signal, deadline, publication) : firmwareDeadlineElapsed(deadline) ? timeoutFailure(operation, undefined, deadline, publication) : undefined;
		firmwareFailureDialect = (context) => {
			const { engine, operation, phase, treeCleanupLease } = context;
			return {
				providerId: engine,
				operation,
				recognise: (cause, details) => cause instanceof z.ZodError ? new AnalysisOutputError(operation, "Tool report violated the pinned producer protocol", {
					...details,
					cause
				}) : undefined,
				...phase === undefined ? {} : { interruption: (details) => deadlineTimeout(operation, phase, details) },
				readCleanup: (read, primary) => {
					const cleanup = new ProviderCleanupError(engine, read.cleanup.resources, { reason: read.cleanup.reason }, {
						operation,
						cause: read
					});
					bindArtifactFileCleanup(read, cleanup);
					if (read.cleanupLeases === undefined) treeCleanupLease?.bindCleanupError(cleanup);
					if (primary === undefined) return cleanup;
					return analysisErrorWithCleanupDependencies(primary, cleanup, operation);
				},
				unclassified: (cause, details) => new ProviderAdapterError(engine, operation, {
					...details,
					cause,
					diagnostics: { reason: errorMessage(cause) }
				})
			};
		};
	})))();
}

export { FIRMWARE_LIMITS, firmwareFailureDialect, firmwareInputFileSizeConstraint, firmwareLimitRecovery, firmwarePhaseInterruption, firmwareProcessLimitRecovery, firmwareSignalInterruption, firmwareSignalLimitError, init_FirmwareDeadline, init_FirmwareFailures, init_FirmwareRelease, startFirmwareDeadline };