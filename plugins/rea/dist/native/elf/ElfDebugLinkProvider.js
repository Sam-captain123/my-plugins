import { readElfArtifact, } from "./elfArtifactInspection.js";
import { parseLimitConstraint } from "../../domain/parseFailureAnalysisError.js";
import { decodeLimit } from "../../domain/parseFailure.js";
import { closeArtifactScope, ArtifactReaderFailure, completedStableArtifactStream, streamStableArtifact, artifactFileCompletion, ArtifactResourceScope, selectedFileRequirement, } from "../../resources/index.js";
import { projectOfflineArtifactFailure } from "../../providers/classifyProviderFailure.js";
import { ELF_DEBUG_LINK_CANDIDATE_INCOMPLETE_LIMITATION, ELF_DEBUG_LINK_CANDIDATE_COMPARISON_INCOMPLETE_LIMITATION, ELF_DEBUG_LINK_READ_BUDGETS, DEFAULT_ELF_DEBUG_CANDIDATE_BYTES, elfDebugCandidateBudgetLimit, } from "../../domain/native/elfDebugLink.js";
import { err, ok } from "../../domain/result.js";
import { ELF_DEBUG_LINK_PROVIDER } from "../../domain/investigationProviders.js";
import { nativeStructureConstraint } from "../../domain/native/nativeStructureBudget.js";
import { continueGnuDebuglinkCrc32, parseElfDebugLinkFromHandle, unreadableElfDebugCandidate, verifyElfDebugCandidate, verifyElfDebugCandidateCooperative, } from "./ElfDebugLink.js";
import { elfNoteLimitConstraint } from "./elfNoteLimitConstraint.js";
import { elfReadBudgetLimit } from "../../domain/native/elfReadBudgets.js";
const OPERATION = "inspect_elf_debug_link";
/** Portable parser over one bounded ELF and an optional caller-selected candidate. */
export class ElfDebugLinkProvider {
    identity = ELF_DEBUG_LINK_PROVIDER;
    #resources = new ArtifactResourceScope();
    close() {
        return closeArtifactScope(this.#resources, ELF_DEBUG_LINK_PROVIDER, OPERATION);
    }
    async inspect(input, options) {
        let field = "path";
        let candidatePhase;
        let candidate;
        let crc32 = 0;
        const observedImage = {};
        try {
            return await this.#resources.run(async () => {
                field = "path";
                const image = await readElfArtifact(this.#resources, input, options, observedImage, (handle, artifact) => parseElfDebugLinkFromHandle(handle, artifact, input, options?.signal));
                if (input.candidate_path === undefined)
                    return ok(image);
                field = "candidate_path";
                candidatePhase = { report: image, path: input.candidate_path };
                try {
                    // Stream the whole candidate for the debuglink CRC32 and SHA-256.
                    // Only a file within max_file_bytes is retained for ELF decoding;
                    // a larger one keeps just its ELF header.
                    candidate = await streamStableArtifact(input.candidate_path, input.max_candidate_bytes ?? DEFAULT_ELF_DEBUG_CANDIDATE_BYTES, {
                        retainBytes: (size) => size <= input.max_file_bytes ? size : ELF_HEADER_PREFIX_BYTES,
                        onChunk: (chunk) => {
                            crc32 = continueGnuDebuglinkCrc32(crc32, chunk);
                        },
                        signal: options?.signal,
                        resourceScope: this.#resources,
                    });
                }
                catch (cause) {
                    if (!candidateUnreadable(cause))
                        throw cause;
                    return ok(unreadableElfDebugCandidate(image));
                }
                return ok(await verifiedCandidate(candidatePhase, candidate, crc32, input, options?.signal));
            });
        }
        catch (cause) {
            let retained;
            if (candidatePhase !== undefined)
                retained = candidatePhaseObservation(candidatePhase, cause, crc32, input, candidate);
            else if (observedImage.completed !== undefined) {
                retained =
                    input.candidate_path === undefined
                        ? observedImage.completed
                        : incompleteCandidateObservation(observedImage.completed);
            }
            return err(elfDebugLinkFailure(cause, input, field, {
                retained,
                imageSnapshot: candidatePhase === undefined ? observedImage.identity : undefined,
            }));
        }
    }
}
const candidateFile = (phase, candidate, crc32) => ({
    path: phase.path,
    sha256: candidate.sha256,
    bytes: candidate.size,
    crc32,
    prefix: candidate.prefix,
});
const verifiedCandidate = (phase, candidate, crc32, input, signal) => verifyElfDebugCandidateCooperative(phase.report, candidateFile(phase, candidate, crc32), input, signal);
const incompleteCandidateObservation = (report) => ({
    ...report,
    limitation_codes: [...report.limitation_codes, "candidate_read_incomplete"],
    limitations: [
        ...report.limitations,
        ELF_DEBUG_LINK_CANDIDATE_INCOMPLETE_LIMITATION,
    ],
});
const unverifiedCandidateObservation = (report, candidate) => ({
    ...report,
    candidate: {
        path: candidate.path,
        sha256: candidate.sha256,
        bytes: candidate.bytes,
        format: null,
        byte_order: null,
        debug_info: "unknown",
        symtab: "unknown",
    },
    limitation_codes: [
        ...report.limitation_codes,
        "candidate_comparison_incomplete",
    ],
    limitations: [
        ...report.limitations,
        ELF_DEBUG_LINK_CANDIDATE_COMPARISON_INCOMPLETE_LIMITATION,
    ],
});
/** Retain the completed stream without restarting an interrupted comparison. */
const candidatePhaseObservation = (phase, cause, crc32, input, candidate) => {
    if (candidate !== undefined)
        return unverifiedCandidateObservation(phase.report, candidateFile(phase, candidate, crc32));
    const completed = completedStableArtifactStream(cause);
    if (completed === undefined)
        return incompleteCandidateObservation(phase.report);
    const file = candidateFile(phase, completed, crc32);
    if (artifactFileCompletion(cause)?.cancellation !== undefined)
        return unverifiedCandidateObservation(phase.report, file);
    // A close failure alone can retain a complete comparison.
    try {
        return verifyElfDebugCandidate(phase.report, file, input);
    }
    catch {
        return unverifiedCandidateObservation(phase.report, file);
    }
};
/** Enough retained bytes for an ELF32 or ELF64 fixed header. */
const ELF_HEADER_PREFIX_BYTES = 64;
/**
 * A candidate that is missing, unreadable, fails a data read, or changed while
 * streamed cannot be compared. Exceeding `max_candidate_bytes`, path-shape
 * refusals, cancellation, and descriptor close failures, including a close that
 * failed after an integrity or limit refusal, still fail the call while
 * retaining the decoded image linkage.
 */
const candidateUnreadable = (cause) => {
    // A failed close keeps the original reason beside the cleanup observation;
    // it must stay a failure so the pending handle remains visible.
    if (cause instanceof ArtifactReaderFailure)
        return cause.cleanup === undefined && cause.reason === "integrity";
    if (!(cause instanceof Error) || !("code" in cause))
        return false;
    return (cause.code === "ENOENT" ||
        cause.code === "ENOTDIR" ||
        cause.code === "EACCES" ||
        cause.code === "EPERM" ||
        cause.code === "EIO");
};
const selectedPath = (input, field) => field === "candidate_path"
    ? (input.candidate_path ?? input.path)
    : input.path;
const elfDebugLinkFailure = (cause, input, field, { retained, imageSnapshot, }) => {
    const path = selectedPath(input, field);
    return projectOfflineArtifactFailure(cause, {
        providerId: ELF_DEBUG_LINK_PROVIDER.id,
        operation: OPERATION,
        path,
        description: field === "candidate_path" ? "debug file candidate" : "ELF image",
        field,
        fallbackMessage: "ELF debug-link inspection failed.",
        recognise: (failure) => nativeStructureConstraint(OPERATION, failure) ??
            elfNoteLimitConstraint(OPERATION, failure, input, ELF_DEBUG_LINK_READ_BUDGETS),
        fileSize: (failure) => {
            const candidate = field === "candidate_path";
            const maxCandidateBytes = input.max_candidate_bytes ?? DEFAULT_ELF_DEBUG_CANDIDATE_BYTES;
            return parseLimitConstraint(OPERATION, "file-size", decodeLimit("elf-debug-link", failure.message, {
                name: candidate ? "max_candidate_bytes" : "max_file_bytes",
                maximum: candidate ? maxCandidateBytes : input.max_file_bytes,
                ...(failure.observedBytes === undefined
                    ? {}
                    : { required: failure.observedBytes }),
            }, { cause: failure }), {
                retryable: false,
                limit: candidate
                    ? elfDebugCandidateBudgetLimit(maxCandidateBytes, selectedFileRequirement(failure).required_value)
                    : elfReadBudgetLimit(ELF_DEBUG_LINK_READ_BUDGETS, "max_file_bytes", input.max_file_bytes),
            });
        },
    }, imageSnapshot, retained);
};
