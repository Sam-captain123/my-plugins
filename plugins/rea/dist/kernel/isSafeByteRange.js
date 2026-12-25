/** Check both byte coordinates before applying the containing extent and limits. */
export const isSafeByteRange = (offset, length) => Number.isSafeInteger(offset) &&
    Number.isSafeInteger(length) &&
    offset >= 0 &&
    length >= 0;
