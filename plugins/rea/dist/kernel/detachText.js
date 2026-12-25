/** Copy UTF-16 code units so a slice can release the larger source string. */
export const detachText = (value) => Buffer.from(value, "utf16le").toString("utf16le");
