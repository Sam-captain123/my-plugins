/** True for a byte in printable ASCII, 0x20 through 0x7e. */
export const isPrintableAsciiByte = (byte) => byte >= 0x20 && byte <= 0x7e;
/** Render a fixed-width field, replacing bytes outside printable ASCII. */
export const printableAscii = (bytes, replacement = "?") => {
    let text = "";
    for (const byte of bytes)
        text += isPrintableAsciiByte(byte)
            ? String.fromCharCode(byte)
            : replacement;
    return text;
};
/** Render printable ASCII up to, but excluding, the first NUL. */
export const nulTerminatedPrintableAscii = (bytes) => {
    const end = bytes.indexOf(0);
    return printableAscii(end < 0 ? bytes : bytes.subarray(0, end));
};
