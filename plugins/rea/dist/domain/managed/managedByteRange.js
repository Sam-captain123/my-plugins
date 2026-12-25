import { isSafeByteRange } from "../../kernel/isSafeByteRange.js";
/** Whether the requested range is inside the buffer. */
export const rangeFits = (bytes, offset, length) => isSafeByteRange(offset, length) && offset <= bytes.length - length;
