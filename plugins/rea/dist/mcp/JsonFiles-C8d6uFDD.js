import { t as __esmMin } from "./rolldown-runtime-2uK-DVrA.js";
import { Ai as analysisErrorWithCleanupDependencies, Bt as fileAccessFailureReason, Gr as init_ArtifactReader, Pi as init_analysisErrorCleanup, Vt as init_TextFileWrite, di as regularFileCancellation, ia as absoluteCallerPath, li as RegularFileCleanupFailure, mi as NonRegularFileReadError, sa as init_callerPath, t as init_resources, ui as init_OwnedRegularFile, xi as init_RegularFile, zr as ArtifactReaderFailure } from "./resources-DRqLRL6Q.js";
import { _ as init_analysisErrorCore, h as carriedReason, l as AnalysisResourceConstraintError, m as cancelledBy, z as init_analysisErrorBase } from "./analysisErrorCore-b9O9_YS5.js";
import { c as err, l as init_result, n as init_errorMessage, t as errorMessage, u as ok } from "./errorMessage-B_Z4p8KG.js";
import { _ as init_evidenceErrors, f as EvidenceFileError } from "./jsonSerialization-6957i1gK.js";
import { n as childFailureDiagnostics, r as init_analysisErrorProjection } from "./analysisErrorProjection-B_fsiI7B.js";
import { n as isAbortOf, t as init_SignalAbort } from "./SignalAbort-BTiu7fhF.js";
import { a as readJsonInputFile, n as JsonInputPhysicalReadFailure, o as readJsonObjectFile, r as init_JsonInputFile, t as JsonInputCancellationFailure } from "./JsonInputFile-Z-9U7KyE.js";
import { a as init_RegularFileRead, i as bindRegularFileCleanup, l as regularFileCleanupLeases } from "./RegularFileRead-BcmAQOrL.js";

// dist/application/JsonFiles.js
var jsonReadLeases, jsonFileReadCleanupLeases, rememberJsonReadCleanup, readJsonFile, readJsonFileWithSource, readJsonObjectMembersFile, readJsonFileInput, decodedJsonFileResult, jsonFileReadFailure, jsonFileCleanupError;
function init_JsonFiles() {
	return (init_JsonFiles = __esmMin((() => {
		init_evidenceErrors();
		init_SignalAbort();
		init_analysisErrorCore();
		init_analysisErrorBase();
		init_analysisErrorCleanup();
		init_analysisErrorProjection();
		init_result();
		init_JsonInputFile();
		init_RegularFile();
		init_OwnedRegularFile();
		init_RegularFileRead();
		init_resources();
		init_callerPath();
		init_errorMessage();
		jsonReadLeases = new WeakMap();
		jsonFileReadCleanupLeases = (error) => jsonReadLeases.get(error);
		rememberJsonReadCleanup = (error, cause) => {
			const leases = regularFileCleanupLeases(cause);
			if (leases !== undefined) jsonReadLeases.set(error, leases);
		};
		readJsonFile = async (path, signal, resources, operation = "read_evidence_file") => {
			const read = await readJsonFileWithSource(path, signal, resources, operation);
			return read.ok ? ok(read.value.data) : read;
		};
		readJsonFileWithSource = (path, signal, resources, operation = "read_evidence_file") => readJsonFileInput(path, async (selected) => {
			const read = await readJsonInputFile(selected, operation, signal, resources);
			return read.ok ? ok({
				data: read.value,
				path: selected
			}) : read;
		}, signal, operation);
		readJsonObjectMembersFile = (path, scans, signal, resources, operation = "read_evidence_file") => readJsonFileInput(path, (selected) => readJsonObjectFile(selected, operation, scans, signal, resources), signal, operation);
		readJsonFileInput = async (path, read, signal, operation = "read_evidence_file") => {
			const requestedPath = absoluteCallerPath(path);
			try {
				return decodedJsonFileResult(await read(requestedPath), requestedPath);
			} catch (cause) {
				if (signal?.aborted === true && cause === signal.reason) return err(cancelledBy(operation, carriedReason(cause)));
				if (cause instanceof RegularFileCleanupFailure) return err(jsonFileCleanupError(cause, requestedPath, operation, signal));
				if (cause instanceof ArtifactReaderFailure && cause.cleanup !== undefined) {
					const primary = cause.reason === "cancelled" ? cancelledBy(operation, carriedReason(cause.cancellation === undefined ? cause.cause : cause.cancellation.reason), { partialObservation: cause.partialObservation }) : undefined;
					const error = new EvidenceFileError("read", "io", {
						cause,
						path: requestedPath,
						cleanup: cause.cleanup,
						partialObservation: cause.partialObservation,
						cleanupPrimary: primary,
						...primary === undefined ? {} : childFailureDiagnostics({ primary_error: { error: primary } })
					});
					bindRegularFileCleanup(cause, error);
					rememberJsonReadCleanup(error, cause);
					return err(error);
				}
				return err(jsonFileReadFailure(cause, requestedPath, operation, signal));
			}
		};
		decodedJsonFileResult = (decoded, path) => {
			if (decoded.ok) return decoded;
			if (decoded.error instanceof AnalysisResourceConstraintError) return err(decoded.error);
			return err(new EvidenceFileError("read", "invalid-json", {
				cause: decoded.error.cause ?? new SyntaxError(decoded.error.issues[0]?.message ?? decoded.error.message),
				path,
				...decoded.error.userMessage === undefined ? {} : { userMessage: decoded.error.userMessage },
				contentIssues: decoded.error.issues
			}));
		};
		jsonFileReadFailure = (cause, path, operation, signal) => {
			if (cause instanceof AnalysisResourceConstraintError) return cause;
			if (cause instanceof JsonInputCancellationFailure) return cancelledBy(operation, carriedReason(cause.reason));
			if (cause instanceof JsonInputPhysicalReadFailure) return new EvidenceFileError("read", "io", {
				cause: cause.physicalCause,
				path
			});
			if (isAbortOf(cause, signal)) return cancelledBy(operation, signal);
			return new EvidenceFileError("read", cause instanceof NonRegularFileReadError ? "not-file" : fileAccessFailureReason(cause), {
				cause,
				path
			});
		};
		jsonFileCleanupError = (failure, path, operation, signal) => {
			const cleanup = new EvidenceFileError("read", "io", {
				cause: failure,
				path,
				cleanup: {
					reason: errorMessage(failure.cleanupCause),
					resources: [failure.path]
				}
			});
			bindRegularFileCleanup(failure, cleanup);
			rememberJsonReadCleanup(cleanup, failure);
			const cancellation = regularFileCancellation(failure);
			let primary;
			if (failure.outcome.kind === "failed") {
				primary = cancellation === undefined ? jsonFileReadFailure(failure.outcome.cause, path, operation, signal) : cancelledBy(operation, carriedReason(cancellation.reason));
			} else {
				const decoded = decodedJsonFileResult(failure.outcome.value, path);
				if (!decoded.ok) primary = decoded.error;
				else if (cancellation !== undefined) primary = cancelledBy(operation, carriedReason(cancellation.reason));
			}
			if (primary === undefined) return cleanup;
			const combined = analysisErrorWithCleanupDependencies(primary, cleanup, operation, (readFailure, closeFailure) => new EvidenceFileError("read", "io", {
				path,
				cause: new AggregateError([readFailure, closeFailure], "JSON read and cleanup failures", { cause: readFailure }),
				cleanupPrimary: readFailure,
				cleanup: closeFailure.cleanup,
				...childFailureDiagnostics({ primary_error: { error: readFailure } })
			}));
			if (!primary.cleanupIncomplete) rememberJsonReadCleanup(combined, failure);
			return combined;
		};
	})))();
}

export { readJsonObjectMembersFile as i, readJsonFile as n, readJsonFileWithSource as r, init_JsonFiles as t };