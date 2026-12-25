import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { z } from "zod";
import { AnalysisInputError, init_analysisErrorCore, init_safeJson, safeParseJson } from "./cliOutput-BEhRRYpR.js";
import { err, init_result, ok } from "./cliBuiltinArguments-0yBMiUKC.js";

// dist/cli/cliJsonOption.js
var cliJsonText, parseCliJsonOption;
function init_cliJsonOption() {
	return (init_cliJsonOption = __esmMin((() => {
		init_analysisErrorCore();
		init_result();
		init_safeJson();
		cliJsonText = (invalidMessage) => z.string().transform((text, context) => {
			const parsed = safeParseJson(text);
			if (parsed.ok) return parsed.value;
			context.addIssue({
				code: "custom",
				message: invalidMessage
			});
			return z.NEVER;
		});
		parseCliJsonOption = (operation, name, text, message) => {
			if (text === undefined) return ok(undefined);
			const parsed = safeParseJson(text);
			return parsed.ok ? parsed : err(new AnalysisInputError(operation, { cause: parsed.cause }, [{
				path: [name],
				reason: "invalid_format",
				expected: "JSON",
				message
			}]));
		};
	})))();
}

export { cliJsonText, init_cliJsonOption, parseCliJsonOption };