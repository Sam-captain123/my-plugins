const unsignedHex32 = (value) => (value >>> 0).toString(16);
/**
 * A 32-bit field as the reports spell it. Unlike `hexLiteral`, a number is read as
 * unsigned, which is what a header field means even when the high bit is set.
 */
export const hex32Literal = (value) => `0x${unsignedHex32(value)}`;
/** An unsigned 32-bit field as eight bare lowercase hex digits. */
export const hex32Digits = (value) => unsignedHex32(value).padStart(8, "0");
