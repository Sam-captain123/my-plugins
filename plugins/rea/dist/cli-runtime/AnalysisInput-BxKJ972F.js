import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { analysisInputErrorFromIssues, cancelledBy, init_analysisErrorCore, init_inputIssueProjection, init_isRecord, isRecord } from "./cliOutput-BEhRRYpR.js";
import { err, init_result, ok } from "./cliBuiltinArguments-0yBMiUKC.js";

// dist/application/AnalysisInput.js
var callerAnalysisParameters, parseAnalysisInput, admitSelectedAnalysisInput;
function init_AnalysisInput() {
	return (init_AnalysisInput = __esmMin((() => {
		init_analysisErrorCore();
		init_inputIssueProjection();
		init_result();
		init_isRecord();
		callerAnalysisParameters = (rawInput) => {
			const selected = new Set(isRecord(rawInput) ? Object.keys(rawInput).filter((name) => rawInput[name] !== undefined) : []);
			return (resolved) => {
				const parameters = { ...resolved };
				for (const name of Object.keys(parameters)) if (!selected.has(name)) Reflect.deleteProperty(parameters, name);
				return parameters;
			};
		};
		parseAnalysisInput = (operation, rawInput, schema, signal) => {
			if (signal?.aborted) return err(cancelledBy(operation, signal));
			const input = schema.safeParse(rawInput);
			if (!input.success) return err(analysisInputErrorFromIssues(operation, input.error.issues, rawInput, { cause: input.error }));
			return signal?.aborted ? err(cancelledBy(operation, signal)) : ok(input.data);
		};
		admitSelectedAnalysisInput = (name, rawInput, schema, signal) => {
			const parsed = parseAnalysisInput(name, rawInput, schema, signal);
			if (!parsed.ok) return parsed;
			const input = callerAnalysisParameters(rawInput)(parsed.value);
			return ok({
				name,
				input
			});
		};
	})))();
}

export { admitSelectedAnalysisInput, callerAnalysisParameters, init_AnalysisInput, parseAnalysisInput };