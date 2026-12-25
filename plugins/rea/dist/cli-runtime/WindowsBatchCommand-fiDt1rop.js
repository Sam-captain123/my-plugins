import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { win32 } from "node:path";
import { init_snapshotEnvironment, snapshotEnvironment } from "./snapshotEnvironment-B12-ZiB4.js";

// dist/process/WindowsBatchCommand.js
var WindowsBatchCommandError, isWindowsBatchFile, percentExpansion, quoteWindowsBatchToken, windowsBatchCommand;
function init_WindowsBatchCommand() {
	return (init_WindowsBatchCommand = __esmMin((() => {
		init_snapshotEnvironment();
		WindowsBatchCommandError = class extends Error {
			reason;
			constructor(reason, message) {
				super(message);
				this.reason = reason;
				this.name = "WindowsBatchCommandError";
			}
		};
		isWindowsBatchFile = (command) => /\.(?:bat|cmd)$/iu.test(command);
		percentExpansion = (value) => {
			for (let index = 0; index < value.length; index += 1) {
				if (value[index] !== "%") continue;
				const next = value.indexOf("%", index + 1);
				if (next === -1) return false;
				if (next > index + 1) return true;
			}
			return false;
		};
		quoteWindowsBatchToken = (value) => {
			if (value.length === 0) throw new WindowsBatchCommandError("empty", "Windows batch arguments cannot be empty");
			if (value.includes("\0") || value.includes("\r") || value.includes("\n") || value.includes("\"") || percentExpansion(value)) throw new WindowsBatchCommandError("metacharacter", "Windows batch arguments cannot contain command-interpreter metacharacters");
			return `"${value}"`;
		};
		windowsBatchCommand = (options) => {
			const environment = snapshotEnvironment(options.environment, "win32");
			const systemRoot = environment.SYSTEMROOT;
			const comSpec = options.comSpec ?? environment.COMSPEC ?? (systemRoot === undefined ? "C:\\Windows\\System32\\cmd.exe" : win32.join(systemRoot, "System32", "cmd.exe"));
			if (!win32.isAbsolute(comSpec) || win32.basename(comSpec).toLowerCase() !== "cmd.exe") throw new WindowsBatchCommandError("invalid_comspec", "Windows ComSpec must be an absolute cmd.exe path");
			const tokens = [options.batchPath, ...options.arguments].map(quoteWindowsBatchToken);
			const joined = tokens.join(" ");
			if (percentExpansion(joined)) throw new WindowsBatchCommandError("metacharacter", "Windows batch arguments cannot contain command-interpreter metacharacters");
			return {
				command: comSpec,
				arguments: [
					"/d",
					"/e:on",
					"/v:off",
					"/s",
					"/c",
					`"${joined}"`
				]
			};
		};
	})))();
}

export { WindowsBatchCommandError, init_WindowsBatchCommand, isWindowsBatchFile, quoteWindowsBatchToken, windowsBatchCommand };