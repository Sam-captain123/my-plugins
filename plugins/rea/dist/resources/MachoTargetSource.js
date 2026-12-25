import { readFileHandleRange } from "../filesystem/readFileHandleRange.js";
import { withArtifactRegularFile, assertArtifactReadActive, artifactSelectedPathErrno, } from "./ArtifactFileOperation.js";
import { ArtifactReaderFailure, malformedArtifact } from "./ArtifactReader.js";
import { hashStableRootArtifactHandle } from "./StableRootArtifact.js";
import { targetDigestChangedFailure } from "./withArtifactTargetIdentity.js";
import { errorMessage } from "../kernel/errorMessage.js";
import { isSafeByteRange } from "../kernel/isSafeByteRange.js";
/** Preserve the producer outcome when later identity validation fails. */
export class MachoTargetSourceVerificationFailure extends ArtifactReaderFailure {
    outcome;
    verificationCause;
    constructor(outcome, verificationCause) {
        super(verificationCause instanceof ArtifactReaderFailure
            ? verificationCause.reason
            : "io", errorMessage(verificationCause), {
            cause: verificationCause,
            ...(verificationCause instanceof ArtifactReaderFailure
                ? {
                    ...verificationCause.primaryFacts(),
                    ...(verificationCause.cancellation === undefined
                        ? {}
                        : { cancellation: verificationCause.cancellation }),
                }
                : { integrityCheck: undefined, parseFailure: undefined }),
        }, verificationCause instanceof ArtifactReaderFailure
            ? verificationCause.details
            : undefined);
        this.outcome = outcome;
        this.verificationCause = verificationCause;
    }
    /** Compatibility accessor for a completed callback; failures remain in outcome. */
    get completed() {
        return this.outcome.kind === "completed" ? this.outcome.value : undefined;
    }
}
/**
 * Bind bounded slice reads, and any output derived beside them, to one
 * selected target and its admitted digest.
 * Every callback outcome is checked against the same descriptor and selected
 * path before it can escape, including returned and thrown failures.
 * The supplied scope retains the exact descriptor owner if cleanup fails.
 */
export const withMachoTargetSource = (target, resources, signal, run) => withArtifactRegularFile(target.path, resources, signal, async ({ handle, initial }) => {
    const verify = async () => {
        const digest = await hashStableRootArtifactHandle(target.path, handle, initial, signal).catch((cause) => {
            if (artifactSelectedPathErrno(cause) !== undefined)
                throw new ArtifactReaderFailure("integrity", `Active Mach-O target changed: ${target.path}`, { cause, integrityCheck: "container-identity" });
            throw cause;
        });
        if (digest.sha256 !== target.sha256)
            throw targetDigestChangedFailure("Mach-O target", target.sha256, digest.sha256);
    };
    await verify();
    const source = {
        bytes: initial.size,
        async readSlice(sliceOffset, sliceSize, offset, length) {
            if (!isSafeByteRange(sliceOffset, sliceSize) ||
                !isSafeByteRange(offset, length) ||
                sliceOffset > initial.size - sliceSize ||
                offset > sliceSize - length)
                throw malformedArtifact("macho", "Mach-O read exceeds the selected slice.");
            const bytes = await readFileHandleRange(handle, sliceOffset + offset, length, () => assertArtifactReadActive(signal));
            if (bytes.byteLength !== length)
                throw new ArtifactReaderFailure("integrity", "Mach-O source changed during slice read.", { integrityCheck: "read-coverage" });
            return bytes;
        },
    };
    let outcome;
    try {
        outcome = { kind: "completed", value: await run(source) };
    }
    catch (cause) {
        outcome = { kind: "failed", cause };
    }
    try {
        await verify();
    }
    catch (cause) {
        throw new MachoTargetSourceVerificationFailure(outcome, cause);
    }
    if (outcome.kind === "failed")
        throw outcome.cause;
    return outcome.value;
});
