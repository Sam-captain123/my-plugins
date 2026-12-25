import { abortIfNeeded, digestReadableToCompletion, hashStableRootArtifactHandle, } from "../resources/index.js";
import { createArtifactClassificationProbe, } from "./ArtifactClassificationProbe.js";
export const hashReadable = async (stream, signal, integrityAlgorithm, asarHeaderAdmission, observeChunk) => {
    const completed = await hashReadableToCompletion(stream, signal, integrityAlgorithm, asarHeaderAdmission, observeChunk);
    abortIfNeeded(signal);
    return completed;
};
export const hashReadableToCompletion = async (stream, signal, integrityAlgorithm, asarHeaderAdmission, observeChunk) => {
    const probe = createArtifactClassificationProbe(asarHeaderAdmission);
    const digest = await digestReadableToCompletion(stream, signal, integrityAlgorithm, (chunk) => {
        observeChunk?.(chunk);
        probe.write(chunk);
    });
    return { ...digest, ...probe.finish(digest.bytes) };
};
export const classifyStableRootArtifactHandle = async (path, handle, initial, signal) => {
    const probe = createArtifactClassificationProbe(undefined);
    const digest = await hashStableRootArtifactHandle(path, handle, initial, signal, (chunk) => probe.write(chunk));
    return { ...digest, ...probe.finish(digest.bytes) };
};
