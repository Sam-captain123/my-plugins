import { __esmMin, __exportAll } from "./rolldown-runtime-CMYIdR5l.js";
import { z } from "zod";
import { analysisInputErrorFromIssues, init_inputIssueProjection, init_localPath, localPathStringSchema } from "./cliOutput-BEhRRYpR.js";
import { err, init_result } from "./cliBuiltinArguments-0yBMiUKC.js";
import { ArtifactResourceScope, init_ArtifactResourceScope, init_resources } from "./resources-CK9M-Lve.js";
import { init_cliEvidenceRetention, renewRetainedEvidence } from "./cliEvidenceRetention-h22Iq0wQ.js";
import { CLI_COMMANDS, init_cliCommandNames } from "./cliCommandNames-DTMX8z0L.js";
import { init_commandRegistry, registerCliCommand } from "./commandRegistry-BSJSbCM5.js";
import { cliPublicationInvocation, init_cliEvidencePublication } from "./cliEvidencePublication-BovFdWYX.js";
import { init_cliLogging, logCliResult } from "./cliLogging-BfdiLLuo.js";
import { init_commandCancellation, withCommandCancellation } from "./commandCancellation-Xm_skNpR.js";
import { contractNamed, init_contractCliDescription } from "./contractCliDescription-BFMBbdJK.js";
import { init_cliJsonInput, parseCliJsonInput } from "./cliJsonInput-CtEB-bZF.js";
import { finishAnalysisCommand, init_finishAnalysisCommand } from "./finishAnalysisCommand-BHYrUJ3h.js";
import { ANALYSIS_VIEW_PROVIDER, init_investigationProviders } from "./investigationProviders-DAFzRdfl.js";
import { init_contractDocumentCommand, init_jsonInputArgument, jsonInputArgument, registerContractDocumentCommand } from "./contractDocumentCommand-BUdD3b_w.js";
import { getEvidenceBundleInputSchema, importEvidenceBundleInputSchema, init_sessionToolSchemas } from "./sessionToolSchemas-B6R1s6lo.js";
import { init_EvidenceBundleCommands, inspectEvidenceBundleCommand } from "./EvidenceBundleCommands-DMYlf9qM.js";
import { ANALYSIS_VIEW_TOOL_CONTRACTS, init_analysisViewToolContracts } from "./analysisViewToolContracts-BzZ2fXe_.js";

// dist/cli/analysisViewCommands.js
var analysisViewCommands_exports = /* @__PURE__ */ __exportAll({ registerAnalysisViewCommands: () => registerAnalysisViewCommands });
var renewReadRetainedEvidence, inspectEvidenceBundleCliInputSchema, registerAnalysisViewCommands;
function init_analysisViewCommands() {
	return (init_analysisViewCommands = __esmMin((() => {
		init_resources();
		init_investigationProviders();
		init_EvidenceBundleCommands();
		init_analysisViewToolContracts();
		init_sessionToolSchemas();
		init_cliCommandNames();
		init_cliJsonInput();
		init_cliLogging();
		init_result();
		init_inputIssueProjection();
		init_commandRegistry();
		init_localPath();
		init_commandCancellation();
		init_cliEvidencePublication();
		init_cliEvidenceRetention();
		init_contractCliDescription();
		init_contractDocumentCommand();
		init_finishAnalysisCommand();
		init_jsonInputArgument();
		renewReadRetainedEvidence = async (document, bundlePath) => {
			const { retention } = cliPublicationInvocation();
			const source = typeof document === "object" && document !== null ? document.source : undefined;
			const sourcePath = typeof source === "object" && source !== null && source.kind === "evidence-file" ? source.path : undefined;
			for (const path of [sourcePath, bundlePath]) if (typeof path === "string") await renewRetainedEvidence(path, retention);
		};
		inspectEvidenceBundleCliInputSchema = getEvidenceBundleInputSchema.safeExtend({ path: importEvidenceBundleInputSchema.shape.path });
		registerAnalysisViewCommands = (cli, logger) => {
			registerCliCommand(cli, CLI_COMMANDS.inspectEvidenceBundle, {
				description: "Inspect a local Evidence bundle completely, as optionally paged discovery metadata, as a page of selected complete records, or as direct-link and retained-closure membership and direct referrers.",
				args: z.object({ inputJson: jsonInputArgument("JSON or JSON file with absolute path, detail, optional source-record filters, summary/records/links offset/limit, and links traversal/linked_evidence_id/link_status (default all with a linked ID, otherwise missing)", inspectEvidenceBundleCliInputSchema) }),
				run: ({ args }) => withCommandCancellation((signal) => logCliResult(logger, CLI_COMMANDS.inspectEvidenceBundle, "Evidence bundle inspection failed", async () => {
					const input = await parseCliJsonInput(args.inputJson, CLI_COMMANDS.inspectEvidenceBundle, signal);
					if (!input.ok) return input;
					const parsed = inspectEvidenceBundleCliInputSchema.safeParse(input.value);
					if (!parsed.success) return err(analysisInputErrorFromIssues(CLI_COMMANDS.inspectEvidenceBundle, parsed.error.issues, input.value));
					return inspectEvidenceBundleCommand(parsed.data, signal);
				}))
			});
			registerContractDocumentCommand(cli, logger, contractNamed(ANALYSIS_VIEW_TOOL_CONTRACTS, "inspect_analysis_view"), {
				description: "Project a selected view of completed Evidence JSON for a supported analysis operation. For inventory rows, use --format csv or --format tsv with --filter-output normalized_result.items and --columns logical_path,artifact_id (if those fields are included in the view).",
				document: "Inline workflow JSON or JSON file path",
				callerPaths: [["source", "path"], ["view", "artifact_path"]],
				cliOptions: { evidenceBundle: localPathStringSchema.optional().describe("Read the exact retained-evidence source ID from this local Evidence bundle without reopening the target; omit for inline Evidence") }
			}, async (document, { signal, operation, cliOptions }) => {
				const resources = new ArtifactResourceScope();
				const bundlePath = cliOptions.evidenceBundle;
				const result = await finishAnalysisCommand(async () => {
					const { inspectAnalysisView } = await import("./application__analysisView__AnalysisViewService-Drqkfcym.js");
					return inspectAnalysisView(document, undefined, {
						signal,
						resources,
						agentBudgetSeed: cliPublicationInvocation().agentBudgetSeed,
						...bundlePath === undefined ? {} : { evidenceBundlePath: bundlePath }
					});
				}, resources, ANALYSIS_VIEW_PROVIDER.id, operation, signal);
				if (result.ok) await renewReadRetainedEvidence(document, bundlePath);
				return result.ok ? result.value : bundlePath === undefined ? {
					error: "Application workflow failed",
					...result.error
				} : result.error;
			});
		};
	})))();
}

export { analysisViewCommands_exports, init_analysisViewCommands };