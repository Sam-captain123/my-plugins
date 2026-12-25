import { err, ok } from "../domain/result.js";
import { readStableArtifact, } from "../resources/index.js";
const snapshotIdentity = (input, snapshot) => ({
    path: input.path,
    sha256: snapshot.sha256,
    bytes: snapshot.bytes.length,
});
/** Admit a selected file once, then decode its verified bytes after descriptor close. */
export const inspectBufferedArtifact = async (resources, input, options, allowance, decode, failure) => {
    let snapshot;
    try {
        snapshot = await resources.run(() => readStableArtifact(input.path, allowance(input), options?.signal, undefined, resources));
        return ok(decode(snapshot.bytes, snapshotIdentity(input, snapshot), input));
    }
    catch (cause) {
        return err(failure(cause, input, snapshot));
    }
};
/** Keep the artifact scope active through decoding and retain a completed read on failure. */
export const inspectScopedBufferedArtifact = async (resources, input, options, decode, failure) => {
    let snapshot;
    try {
        const report = await resources.run(async () => {
            snapshot = await readStableArtifact(input.path, input.max_file_bytes, options?.signal, undefined, resources);
            return decode(snapshot.bytes, snapshotIdentity(input, snapshot), input);
        });
        return ok(report);
    }
    catch (cause) {
        return err(failure(cause, input, snapshot));
    }
};
