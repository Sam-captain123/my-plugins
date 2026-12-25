import { lstat } from "node:fs/promises";
import { systemCodeFromError } from "../kernel/reportedSystemCode.js";
import { sameRegularFileState } from "./RegularFile.js";
/** Check the selected entry at its name without following a replacement symlink. */
export const publicationPathMatchesSelection = async (path, selected) => {
    let named;
    try {
        named = await lstat(path);
    }
    catch (cause) {
        if (systemCodeFromError(cause) === "ENOENT")
            return selected === undefined;
        throw cause;
    }
    return (selected !== undefined &&
        !named.isSymbolicLink() &&
        sameRegularFileState(selected, named));
};
