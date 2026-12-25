/** The value when it is a string with a non-blank character; absent otherwise. */
export const nonBlankString = (value) => typeof value === "string" && value.trim() !== "" ? value : null;
