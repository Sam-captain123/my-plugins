import { ParseFailureError } from "../domain/parseFailure.js";
import { artifactParseFailure } from "../resources/index.js";
import { createBoundedArtifactRead } from "./ArtifactFileRange.js";
export const readAssetLayout = async ({ handle, initial }, format, parse, signal) => {
    const read = createBoundedArtifactRead(format, handle, initial.size, signal);
    const header = await read(0, 4096);
    try {
        return await parse(header, initial.size, read);
    }
    catch (cause) {
        if (cause instanceof ParseFailureError)
            throw artifactParseFailure(cause, signal);
        throw cause;
    }
};
