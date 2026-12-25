import { malformedInput } from "../parseFailure.js";
import { isSafeByteRange } from "../../kernel/isSafeByteRange.js";
/** The bytes violate the PE structure this parser admits. */
export const peFailure = (message) => {
    throw malformedInput("pe", message);
};
export const requirePeExtent = (fileSize, offset, length) => {
    if (!isSafeByteRange(offset, length) || offset > fileSize - length)
        peFailure(`PE range ${String(offset)} + ${String(length)} leaves the artifact.`);
};
