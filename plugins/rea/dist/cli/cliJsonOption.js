import { z } from "zod";
import { AnalysisInputError } from "../domain/analysisErrorCore.js";
import { err, ok } from "../domain/result.js";
import { safeParseJson } from "../domain/safeJson.js";
export const cliJsonText = (invalidMessage) => z.string().transform((text, context) => {
    const parsed = safeParseJson(text);
    if (parsed.ok)
        return parsed.value;
    context.addIssue({ code: "custom", message: invalidMessage });
    return z.NEVER;
});
export const parseCliJsonOption = (operation, name, text, message) => {
    if (text === undefined)
        return ok(undefined);
    const parsed = safeParseJson(text);
    return parsed.ok
        ? parsed
        : err(new AnalysisInputError(operation, { cause: parsed.cause }, [
            { path: [name], reason: "invalid_format", expected: "JSON", message },
        ]));
};
