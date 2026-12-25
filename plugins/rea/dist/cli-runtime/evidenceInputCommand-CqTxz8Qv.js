import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { init_analysisErrorProjection, init_localPath, localPathStringSchema, projectAnalysisError } from "./cliOutput-BEhRRYpR.js";
import { absoluteCallerPath, init_callerPath } from "./peSectionHeader-DEa34S86.js";
import { err, init_result } from "./cliBuiltinArguments-0yBMiUKC.js";
import { ArtifactResourceScope, init_ArtifactResourceScope, init_resources } from "./resources-CK9M-Lve.js";
import { finishAnalysisCommand, init_finishAnalysisCommand } from "./finishAnalysisCommand-BHYrUJ3h.js";
import { init_AnalysisInput, parseAnalysisInput } from "./AnalysisInput-BxKJ972F.js";

// dist/cli/evidenceInputCommand.js
var evidenceBundleOption, runEvidenceInputCommand;
function init_evidenceInputCommand() {
	return (init_evidenceInputCommand = __esmMin((() => {
		init_localPath();
		init_result();
		init_analysisErrorProjection();
		init_resources();
		init_callerPath();
		init_AnalysisInput();
		init_finishAnalysisCommand();
		evidenceBundleOption = localPathStringSchema.optional().describe("Resolve exact retained Evidence IDs from this local Evidence bundle without reopening an analysis target");
		runEvidenceInputCommand = (document, context, execute) => {
			const { operation, signal, frame } = context;
			const bundlePath = context.cliOptions.evidenceBundle;
			const framed = parseAnalysisInput(operation, document, frame, signal);
			if (!framed.ok) return Promise.resolve(err(projectAnalysisError(framed.error)));
			const resources = new ArtifactResourceScope();
			return finishAnalysisCommand(async () => {
				let lookup;
				if (bundlePath !== undefined) {
					const { readImmutableEvidenceBundle } = await import("./EvidenceBundleFiles-DdFjVpq3.js").then((n) => (n.init_EvidenceBundleFiles(), n.EvidenceBundleFiles_exports));
					const bundle = await readImmutableEvidenceBundle(absoluteCallerPath(bundlePath), signal, resources, operation);
					if (!bundle.ok) return bundle;
					const records = new Map(bundle.value.records.map((record) => [record.evidence_id, record]));
					lookup = (id) => records.get(id);
				}
				return execute(lookup, resources);
			}, resources, "rea", operation, signal);
		};
	})))();
}

export { evidenceBundleOption, init_evidenceInputCommand, runEvidenceInputCommand };