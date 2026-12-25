import { win32 } from "node:path";
import { snapshotEnvironment } from "./snapshotEnvironment.js";
export class WindowsBatchCommandError extends Error {
    reason;
    constructor(reason, message) {
        super(message);
        this.reason = reason;
        this.name = "WindowsBatchCommandError";
    }
}
/**
 * Windows runs `.bat` and `.cmd` files only through cmd.exe, so Node rejects
 * them without a shell (CVE-2024-27980).
 */
export const isWindowsBatchFile = (command) => /\.(?:bat|cmd)$/iu.test(command);
/**
 * A `%name%` span, including the inner span of `%%name%%`. cmd.exe expands
 * that span inside quotes. A trailing `%` has no span. `%%` restarts at the
 * second percent so `%%PATH%%` is still a span.
 */
const percentExpansion = (value) => {
    for (let index = 0; index < value.length; index += 1) {
        if (value[index] !== "%")
            continue;
        const next = value.indexOf("%", index + 1);
        if (next === -1)
            return false;
        if (next > index + 1)
            return true;
    }
    return false;
};
/**
 * Quote one token for `cmd.exe /s /c`. Quotes keep `& | < > ( ) ^` literal,
 * and the launcher disables delayed expansion so `!` is literal. Every
 * `%name%` span is refused, including when that name is unset, because the
 * child environment can define it.
 */
export const quoteWindowsBatchToken = (value) => {
    if (value.length === 0)
        throw new WindowsBatchCommandError("empty", "Windows batch arguments cannot be empty");
    if (value.includes("\0") ||
        value.includes("\r") ||
        value.includes("\n") ||
        value.includes('"') ||
        percentExpansion(value))
        throw new WindowsBatchCommandError("metacharacter", "Windows batch arguments cannot contain command-interpreter metacharacters");
    return `"${value}"`;
};
/** Run a batch file through an explicit, non-AutoRun cmd.exe invocation. */
export const windowsBatchCommand = (options) => {
    const environment = snapshotEnvironment(options.environment, "win32");
    const systemRoot = environment.SYSTEMROOT;
    const comSpec = options.comSpec ??
        environment.COMSPEC ??
        (systemRoot === undefined
            ? "C:\\Windows\\System32\\cmd.exe"
            : win32.join(systemRoot, "System32", "cmd.exe"));
    if (!win32.isAbsolute(comSpec) ||
        win32.basename(comSpec).toLowerCase() !== "cmd.exe")
        throw new WindowsBatchCommandError("invalid_comspec", "Windows ComSpec must be an absolute cmd.exe path");
    const tokens = [options.batchPath, ...options.arguments].map(quoteWindowsBatchToken);
    const joined = tokens.join(" ");
    // cmd.exe sees the joined line, so a `%…%` span can cross a token boundary
    // even when each token has only one percent.
    if (percentExpansion(joined))
        throw new WindowsBatchCommandError("metacharacter", "Windows batch arguments cannot contain command-interpreter metacharacters");
    return {
        command: comSpec,
        arguments: ["/d", "/e:on", "/v:off", "/s", "/c", `"${joined}"`],
    };
};
