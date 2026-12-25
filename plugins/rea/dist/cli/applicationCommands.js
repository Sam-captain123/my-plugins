import { registerPlaywrightTraceCommand } from "./playwrightTraceCommand.js";
import { registerApiContractCommand } from "./apiContractCommand.js";
import { registerEvtxArchiveCommand } from "./evtxArchiveCommand.js";
import { registerNtfsJournalCommand } from "./ntfsJournalCommand.js";
import { projectAnalysisError } from "../domain/analysisErrorProjection.js";
import { APPLICATION_TOOL_CONTRACTS } from "../contracts/applicationToolContracts.js";
import { contractNamed } from "./contractCliDescription.js";
import { registerContractDocumentCommand } from "./contractDocumentCommand.js";
import { evidenceBundleOption, runEvidenceInputCommand, } from "./evidenceInputCommand.js";
const workflowJsonDescription = "Inline workflow JSON or JSON file path";
export const registerApplicationCommands = (cli, logger, environment = process.env) => {
    registerPlaywrightTraceCommand(cli, logger, environment);
    registerEvidenceJsonCommand({
        cli,
        logger,
        operation: "trace_application_feature",
        omit: {
            view: "A one-shot command retains no session Evidence for a selected view; save the complete trace and query it with inspect-analysis-view",
        },
        description: "Trace a typed seed through authenticated application Evidence JSON",
        loadWorkflow: async () => (await import("../application/javascript/JavaScriptApplicationWorkflowService.js")).traceApplicationFeatureEvidence,
    });
    registerEvidenceJsonCommand({
        cli,
        logger,
        operation: "trace_javascript_semantics",
        description: "Trace bounded static semantic relations through authenticated application Evidence",
        loadWorkflow: async () => (await import("../application/javascript/JavaScriptSemanticTraceService.js")).traceJavaScriptSemanticsEvidence,
    });
    registerEvidenceJsonCommand({
        cli,
        logger,
        operation: "compare_application_versions",
        description: "Compare two authenticated JavaScript Application Graph versions",
        loadWorkflow: async () => (await import("../application/javascript/JavaScriptApplicationWorkflowService.js")).compareApplicationVersionsEvidence,
    });
    registerApiContractCommand(cli, logger);
    registerEvtxArchiveCommand(cli, logger);
    registerNtfsJournalCommand(cli, logger);
    registerEvidenceJsonCommand({
        cli,
        logger,
        operation: "compare_javascript_export_shapes",
        description: "Compare exact static JavaScript export return shapes without execution",
        loadWorkflow: async () => (await import("../application/javascript/JavaScriptApplicationWorkflowService.js")).compareJavaScriptExportShapesEvidence,
    });
    registerObligationLedgerCommand(cli, logger);
    registerCoverageCommand(cli, logger);
    registerEvidenceJsonCommand({
        cli,
        logger,
        operation: "project_android_application_graph",
        description: "Project authenticated APK inventory Evidence into an Android application graph",
        loadWorkflow: async () => (await import("../application/InventoryProjectionEvidence.js"))
            .projectAndroidApplicationEvidence,
    });
    registerEvidenceJsonCommand({
        cli,
        logger,
        operation: "project_apple_application_graph",
        description: "Project authenticated IPA or macOS app inventory Evidence into an Apple application graph",
        loadWorkflow: async () => (await import("../application/InventoryProjectionEvidence.js"))
            .projectAppleApplicationEvidence,
    });
    registerEvidenceJsonCommand({
        cli,
        logger,
        operation: "project_harmony_application_graph",
        description: "Project authenticated HarmonyOS HAP, HSP, or App Pack inventory Evidence into an application graph",
        loadWorkflow: async () => (await import("../application/InventoryProjectionEvidence.js"))
            .projectHarmonyApplicationEvidence,
    });
};
const registerReconstructionDocumentCommand = (cli, logger, operation, description, workflow) => registerContractDocumentCommand(cli, logger, contractNamed(APPLICATION_TOOL_CONTRACTS, operation), { description, document: workflowJsonDescription }, async (input) => {
    const result = await workflow(input);
    return result.ok
        ? result.value
        : {
            error: "Application workflow failed",
            ...projectAnalysisError(result.error, "invocation"),
        };
});
const registerObligationLedgerCommand = (cli, logger) => registerReconstructionDocumentCommand(cli, logger, "build_reconstruction_obligation_ledger", "Generate a deterministic Evidence-backed reconstruction obligation ledger page", async (input) => {
    const { buildReconstructionObligationLedgerEvidence } = await import("../application/ReconstructionObligationLedgerService.js");
    return buildReconstructionObligationLedgerEvidence(input);
});
const registerCoverageCommand = (cli, logger) => registerReconstructionDocumentCommand(cli, logger, "evaluate_reconstruction_coverage", "Evaluate inline fail-closed reconstruction coverage", async (input) => {
    const { evaluateReconstructionCoverage } = await import("../application/ReconstructionCoverageService.js");
    return evaluateReconstructionCoverage(input);
});
const registerEvidenceJsonCommand = ({ cli, logger, operation, description, omit, loadWorkflow, }) => registerContractDocumentCommand(cli, logger, contractNamed(APPLICATION_TOOL_CONTRACTS, operation), {
    description,
    document: workflowJsonDescription,
    ...(omit === undefined ? {} : { omit }),
    cliOptions: { evidenceBundle: evidenceBundleOption },
}, async (input, { signal, frame, cliOptions }) => {
    const result = await runEvidenceInputCommand(input, { operation, signal, frame, cliOptions }, async (lookup) => {
        const workflow = await loadWorkflow();
        const selected = workflow(input, lookup, { signal });
        return selected.ok
            ? { ok: true, value: selected.value.evidence }
            : selected;
    });
    return result.ok
        ? result.value
        : { error: "Application workflow failed", ...result.error };
});
