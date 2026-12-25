import { __esmMin, __exportAll } from "./rolldown-runtime-CMYIdR5l.js";
import { init_analysisErrorProjection, projectAnalysisError } from "./cliOutput-BEhRRYpR.js";
import { contractNamed, init_contractCliDescription, pathWithEvidence } from "./contractCliDescription-BFMBbdJK.js";
import { init_contractCommand, registerContractCommand } from "./contractCommand-C1qUVBgI.js";
import { createArtifactInspectionService, deliverWithService, init_contractCommandRunners, inspectWithService } from "./contractCommandRunners-BDMjRzE2.js";
import { init_contractDocumentCommand, registerContractDocumentCommand } from "./contractDocumentCommand-BUdD3b_w.js";
import { evidenceBundleOption, init_evidenceInputCommand, runEvidenceInputCommand } from "./evidenceInputCommand-CqTxz8Qv.js";
import { API_CONTRACT_OPERATION, API_CONTRACT_PROVIDER, EVTX_ARCHIVE_OPERATION, EVTX_ARCHIVE_PROVIDER, PLAYWRIGHT_TRACE_OPERATION, PLAYWRIGHT_TRACE_PROVIDER, init_apiContract, init_evtxArchive, init_playwrightTrace } from "./playwrightTraceSummarySchemas-D2_hm8EB.js";
import { API_CONTRACT_TOOL_CONTRACTS, APPLICATION_TOOL_CONTRACTS, EVTX_ARCHIVE_TOOL_CONTRACTS, NTFS_JOURNAL_OPERATION, NTFS_JOURNAL_PROVIDER, NTFS_JOURNAL_TOOL_CONTRACTS, PLAYWRIGHT_TRACE_TOOL_CONTRACTS, init_apiContractToolContracts, init_applicationToolContracts, init_evtxArchiveToolContracts, init_ntfsJournalQuery, init_ntfsJournalToolContracts, init_playwrightTraceToolContracts } from "./applicationToolContracts-Cr4DaHwf.js";

// dist/cli/playwrightTraceCommand.js
var registerPlaywrightTraceCommand, createPlaywrightTraceService;
function init_playwrightTraceCommand() {
	return (init_playwrightTraceCommand = __esmMin((() => {
		init_playwrightTraceToolContracts();
		init_playwrightTrace();
		init_contractCliDescription();
		init_contractCommand();
		init_contractCommandRunners();
		registerPlaywrightTraceCommand = (cli, logger, environment = process.env) => registerContractCommand(cli, logger, contractNamed(PLAYWRIGHT_TRACE_TOOL_CONTRACTS, PLAYWRIGHT_TRACE_OPERATION), {
			description: "Inventory local saved Playwright v10 trace ZIP events offline without launching a browser",
			...pathWithEvidence,
			viewDelivery: { invalidJson: "view must be valid JSON" },
			jsonText: ["trace_limits"],
			fields: {
				path: { description: "Local Playwright trace ZIP path" },
				view: { description: "JSON playwright-trace page; requires --detail summary and --evidence_output" }
			}
		}, deliverWithService(() => createPlaywrightTraceService(environment), PLAYWRIGHT_TRACE_PROVIDER.id));
		createPlaywrightTraceService = (environment) => createArtifactInspectionService(PLAYWRIGHT_TRACE_PROVIDER, PLAYWRIGHT_TRACE_OPERATION, async (input, resources, signal) => {
			const { PlaywrightTraceService } = await import("./application__playwrightTrace__PlaywrightTraceService-CEi-_mmd.js");
			const { PlaywrightTraceDecoder } = await import("./browser__history__playwrightTrace__PlaywrightTraceDecoder-CLl0RRAS.js");
			return new PlaywrightTraceService(new PlaywrightTraceDecoder(resources, environment)).inspect(input, signal);
		});
	})))();
}

// dist/cli/apiContractCommand.js
var registerApiContractCommand, createApiContractService;
function init_apiContractCommand() {
	return (init_apiContractCommand = __esmMin((() => {
		init_apiContractToolContracts();
		init_apiContract();
		init_contractCliDescription();
		init_contractCommand();
		init_contractCommandRunners();
		registerApiContractCommand = (cli, logger) => registerContractCommand(cli, logger, contractNamed(API_CONTRACT_TOOL_CONTRACTS, API_CONTRACT_OPERATION), {
			description: "Inspect local OpenAPI JSON or GraphQL SDL declarations and field bindings offline",
			positionals: ["path"],
			callerPaths: ["path", "operations_path"],
			evidenceDelivery: true,
			viewDelivery: { invalidJson: "view must be valid JSON" },
			fields: {
				path: { description: "Local OpenAPI JSON or GraphQL SDL path" },
				format: {
					name: "contractFormat",
					description: "Input API contract syntax: OpenAPI JSON or GraphQL SDL"
				},
				operations_path: { description: "Local operation/fragment document, only with --contract-format graphql-sdl" },
				view: { description: "JSON api-contract or graphql-contract page; requires --detail summary and --evidence_output" }
			}
		}, deliverWithService(createApiContractService, API_CONTRACT_PROVIDER.id));
		createApiContractService = () => createArtifactInspectionService(API_CONTRACT_PROVIDER, API_CONTRACT_OPERATION, async (input, resources, signal) => {
			const { inspectApiContractEvidence } = await import("./ApiContractService-DcLuaB5W.js").then((n) => (n.init_ApiContractService(), n.ApiContractService_exports));
			return inspectApiContractEvidence(input, resources, { signal });
		});
	})))();
}

// dist/cli/evtxArchiveCommand.js
var registerEvtxArchiveCommand, createEvtxArchiveService;
function init_evtxArchiveCommand() {
	return (init_evtxArchiveCommand = __esmMin((() => {
		init_evtxArchiveToolContracts();
		init_evtxArchive();
		init_contractCliDescription();
		init_contractCommand();
		init_contractCommandRunners();
		registerEvtxArchiveCommand = (cli, logger) => registerContractCommand(cli, logger, contractNamed(EVTX_ARCHIVE_TOOL_CONTRACTS, EVTX_ARCHIVE_OPERATION), {
			description: "Inspect the records of a local Windows Event Log (.evtx) file offline",
			...pathWithEvidence,
			viewDelivery: { invalidJson: "view must be valid JSON" },
			fields: {
				path: { description: "Local .evtx path" },
				format: {
					name: "evtxFormat",
					description: "Input archive syntax: Windows Event Log (evtx)"
				}
			}
		}, deliverWithService(createEvtxArchiveService, EVTX_ARCHIVE_PROVIDER.id));
		createEvtxArchiveService = () => createArtifactInspectionService(EVTX_ARCHIVE_PROVIDER, EVTX_ARCHIVE_OPERATION, async (input, resources, signal) => {
			const { inspectEvtxArchiveEvidence } = await import("./application__evtxArchive__EvtxArchiveService-0OmYOFpT.js");
			const inspected = await inspectEvtxArchiveEvidence(input, resources, { signal });
			return inspected.ok ? {
				ok: true,
				value: inspected.value.evidence
			} : inspected;
		});
	})))();
}

// dist/cli/ntfsJournalCommand.js
var registerNtfsJournalCommand, createNtfsJournalService;
function init_ntfsJournalCommand() {
	return (init_ntfsJournalCommand = __esmMin((() => {
		init_ntfsJournalToolContracts();
		init_ntfsJournalQuery();
		init_contractCliDescription();
		init_contractCommand();
		init_contractCommandRunners();
		registerNtfsJournalCommand = (cli, logger) => registerContractCommand(cli, logger, contractNamed(NTFS_JOURNAL_TOOL_CONTRACTS, NTFS_JOURNAL_OPERATION), {
			description: "Inspect paired offline NTFS MFT and USN journal acquisitions",
			positionals: ["mft_path", "journal_path"],
			callerPaths: ["mft_path", "journal_path"],
			fields: {
				mft_path: { description: "Acquired NTFS Master File Table stream" },
				journal_path: { description: "Acquired NTFS change journal data stream" }
			}
		}, inspectWithService(createNtfsJournalService, NTFS_JOURNAL_PROVIDER.id, "journal_path"));
		createNtfsJournalService = () => createArtifactInspectionService(NTFS_JOURNAL_PROVIDER, NTFS_JOURNAL_OPERATION, async (input, resources, signal) => {
			const { inspectNtfsJournalEvidence } = await import("./application__ntfs__NtfsJournalService-B6eN27gz.js");
			return inspectNtfsJournalEvidence(input, resources, signal);
		});
	})))();
}

// dist/cli/applicationCommands.js
var applicationCommands_exports = /* @__PURE__ */ __exportAll({ registerApplicationCommands: () => registerApplicationCommands });
var workflowJsonDescription, registerApplicationCommands, registerReconstructionDocumentCommand, registerObligationLedgerCommand, registerCoverageCommand, registerEvidenceJsonCommand;
function init_applicationCommands() {
	return (init_applicationCommands = __esmMin((() => {
		init_playwrightTraceCommand();
		init_apiContractCommand();
		init_evtxArchiveCommand();
		init_ntfsJournalCommand();
		init_analysisErrorProjection();
		init_applicationToolContracts();
		init_contractCliDescription();
		init_contractDocumentCommand();
		init_evidenceInputCommand();
		workflowJsonDescription = "Inline workflow JSON or JSON file path";
		registerApplicationCommands = (cli, logger, environment = process.env) => {
			registerPlaywrightTraceCommand(cli, logger, environment);
			registerEvidenceJsonCommand({
				cli,
				logger,
				operation: "trace_application_feature",
				omit: { view: "A one-shot command retains no session Evidence for a selected view; save the complete trace and query it with inspect-analysis-view" },
				description: "Trace a typed seed through authenticated application Evidence JSON",
				loadWorkflow: async () => (await import("./application__javascript__JavaScriptApplicationWorkflowService-BoB4HxHh.js")).traceApplicationFeatureEvidence
			});
			registerEvidenceJsonCommand({
				cli,
				logger,
				operation: "trace_javascript_semantics",
				description: "Trace bounded static semantic relations through authenticated application Evidence",
				loadWorkflow: async () => (await import("./application__javascript__JavaScriptSemanticTraceService-DCV9dtaE.js")).traceJavaScriptSemanticsEvidence
			});
			registerEvidenceJsonCommand({
				cli,
				logger,
				operation: "compare_application_versions",
				description: "Compare two authenticated JavaScript Application Graph versions",
				loadWorkflow: async () => (await import("./application__javascript__JavaScriptApplicationWorkflowService-BoB4HxHh.js")).compareApplicationVersionsEvidence
			});
			registerApiContractCommand(cli, logger);
			registerEvtxArchiveCommand(cli, logger);
			registerNtfsJournalCommand(cli, logger);
			registerEvidenceJsonCommand({
				cli,
				logger,
				operation: "compare_javascript_export_shapes",
				description: "Compare exact static JavaScript export return shapes without execution",
				loadWorkflow: async () => (await import("./application__javascript__JavaScriptApplicationWorkflowService-BoB4HxHh.js")).compareJavaScriptExportShapesEvidence
			});
			registerObligationLedgerCommand(cli, logger);
			registerCoverageCommand(cli, logger);
			registerEvidenceJsonCommand({
				cli,
				logger,
				operation: "project_android_application_graph",
				description: "Project authenticated APK inventory Evidence into an Android application graph",
				loadWorkflow: async () => (await import("./application__InventoryProjectionEvidence-4qxeVc1Q.js")).projectAndroidApplicationEvidence
			});
			registerEvidenceJsonCommand({
				cli,
				logger,
				operation: "project_apple_application_graph",
				description: "Project authenticated IPA or macOS app inventory Evidence into an Apple application graph",
				loadWorkflow: async () => (await import("./application__InventoryProjectionEvidence-4qxeVc1Q.js")).projectAppleApplicationEvidence
			});
			registerEvidenceJsonCommand({
				cli,
				logger,
				operation: "project_harmony_application_graph",
				description: "Project authenticated HarmonyOS HAP, HSP, or App Pack inventory Evidence into an application graph",
				loadWorkflow: async () => (await import("./application__InventoryProjectionEvidence-4qxeVc1Q.js")).projectHarmonyApplicationEvidence
			});
		};
		registerReconstructionDocumentCommand = (cli, logger, operation, description, workflow) => registerContractDocumentCommand(cli, logger, contractNamed(APPLICATION_TOOL_CONTRACTS, operation), {
			description,
			document: workflowJsonDescription
		}, async (input) => {
			const result = await workflow(input);
			return result.ok ? result.value : {
				error: "Application workflow failed",
				...projectAnalysisError(result.error, "invocation")
			};
		});
		registerObligationLedgerCommand = (cli, logger) => registerReconstructionDocumentCommand(cli, logger, "build_reconstruction_obligation_ledger", "Generate a deterministic Evidence-backed reconstruction obligation ledger page", async (input) => {
			const { buildReconstructionObligationLedgerEvidence } = await import("./application__ReconstructionObligationLedgerService-SJv7rafv.js");
			return buildReconstructionObligationLedgerEvidence(input);
		});
		registerCoverageCommand = (cli, logger) => registerReconstructionDocumentCommand(cli, logger, "evaluate_reconstruction_coverage", "Evaluate inline fail-closed reconstruction coverage", async (input) => {
			const { evaluateReconstructionCoverage } = await import("./application__ReconstructionCoverageService-DTAQivyQ.js");
			return evaluateReconstructionCoverage(input);
		});
		registerEvidenceJsonCommand = ({ cli, logger, operation, description, omit, loadWorkflow }) => registerContractDocumentCommand(cli, logger, contractNamed(APPLICATION_TOOL_CONTRACTS, operation), {
			description,
			document: workflowJsonDescription,
			...omit === undefined ? {} : { omit },
			cliOptions: { evidenceBundle: evidenceBundleOption }
		}, async (input, { signal, frame, cliOptions }) => {
			const result = await runEvidenceInputCommand(input, {
				operation,
				signal,
				frame,
				cliOptions
			}, async (lookup) => {
				const workflow = await loadWorkflow();
				const selected = workflow(input, lookup, { signal });
				return selected.ok ? {
					ok: true,
					value: selected.value.evidence
				} : selected;
			});
			return result.ok ? result.value : {
				error: "Application workflow failed",
				...result.error
			};
		});
	})))();
}

export { applicationCommands_exports, init_applicationCommands };