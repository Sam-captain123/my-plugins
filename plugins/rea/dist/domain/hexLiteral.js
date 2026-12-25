/**
 * A hexadecimal address or field value as the reports spell it. Twenty-odd readers
 * and parsers defined this expression themselves, so the spelling lives here once.
 */
export const hexLiteral = (value) => `0x${value.toString(16)}`;
