import { readFileHandleRange } from "../filesystem/readFileHandleRange.js";
export const readElfDeclarations = async (handle, prefix, steps, checkCancelled) => {
    let next = steps.next();
    let window;
    while (!next.done) {
        checkCancelled();
        const { offset, size } = next.value;
        let bytes;
        if (offset + size <= prefix.length)
            bytes = prefix.subarray(offset, offset + size);
        else {
            window ??= Buffer.allocUnsafe(64 * 1024);
            bytes = await readFileHandleRange(handle, offset, size, checkCancelled, window.subarray(0, size));
        }
        checkCancelled();
        next = steps.next(bytes);
    }
    return next.value;
};
