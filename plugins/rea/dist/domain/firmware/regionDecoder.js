import { err, ok } from "../result.js";
/** Refuse the stated file size before constructing the format's decoder. */
export const regionFileSizeLimit = (fileBytes, maximumBytes) => Number.isSafeInteger(fileBytes) && fileBytes >= 0 && fileBytes <= maximumBytes
    ? undefined
    : err({
        kind: "limit",
        boundary: "file-size",
        message: `file is ${String(fileBytes)} bytes, exceeding the fixed ${String(maximumBytes)}-byte (${String(maximumBytes / (1024 * 1024))} MiB) ceiling`,
    });
/** Retain up to the admitted file size and decode the bytes received so far. */
export const createBufferedRegionDecoder = (fileBytes, decode) => {
    const bytes = new Uint8Array(fileBytes);
    let length = 0;
    return {
        write(chunk) {
            if (length + chunk.length > bytes.length)
                return err({
                    kind: "limit",
                    boundary: "file-size",
                    message: "file grew beyond its admitted size while being read",
                });
            bytes.set(chunk, length);
            length += chunk.length;
            return ok(undefined);
        },
        finish: () => decode(bytes.subarray(0, length)),
    };
};
