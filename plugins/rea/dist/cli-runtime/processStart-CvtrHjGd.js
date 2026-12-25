import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { z } from "zod";
import { ConfigurationError, init_configurationErrors } from "./cliOutput-BEhRRYpR.js";
import { err, init_result, ok } from "./cliBuiltinArguments-0yBMiUKC.js";

// dist/config/processStart.js
var processStartConfigurationSchema, blocksProcessStart, parseLogLevel;
function init_processStart() {
	return (init_processStart = __esmMin((() => {
		init_configurationErrors();
		init_result();
		processStartConfigurationSchema = z.object({ REA_LOG_LEVEL: z.enum([
			"trace",
			"debug",
			"info",
			"warn",
			"error",
			"fatal",
			"silent"
		]).default("info") });
		blocksProcessStart = (setting) => Object.hasOwn(processStartConfigurationSchema.shape, setting);
		parseLogLevel = (value) => {
			const parsed = processStartConfigurationSchema.shape.REA_LOG_LEVEL.safeParse(value);
			if (parsed.success) return ok(parsed.data);
			return err(new ConfigurationError("Invalid REA environment configuration", {
				cause: parsed.error,
				settings: parsed.error.issues.map(({ message }) => ({
					setting: "REA_LOG_LEVEL",
					constraint: message
				}))
			}));
		};
	})))();
}

export { blocksProcessStart, init_processStart, parseLogLevel, processStartConfigurationSchema };