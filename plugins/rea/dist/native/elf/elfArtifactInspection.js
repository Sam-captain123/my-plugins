import { err, ok } from "../../domain/result.js";
import { withStableArtifactHandle, } from "../../resources/index.js";
const HEADER_PREFIX_BYTES = 4096;
/** Read one selected ELF on its already-admitted scope and retain only verified facts. */
export const readElfArtifact = (resources, input, options, observed, parse) => withStableArtifactHandle(input.path, input.max_file_bytes, {
    signal: options?.signal,
    resourceScope: resources,
    retainBytes: (size) => Math.min(size, HEADER_PREFIX_BYTES),
    onIdentity: (identity) => {
        observed.identity = identity;
    },
    onVerifiedResult: (report) => {
        observed.completed = report;
    },
}, (handle) => parse(handle, {
    path: input.path,
    sha256: handle.sha256,
    bytes: handle.size,
}));
/** Admit a single-file ELF inspection and project its own failure after finalization. */
export const inspectElfArtifact = async (resources, input, options, parse, failure) => {
    const observed = {};
    try {
        return await resources.run(async () => ok(await readElfArtifact(resources, input, options, observed, parse)));
    }
    catch (cause) {
        return err(failure(cause, observed));
    }
};
