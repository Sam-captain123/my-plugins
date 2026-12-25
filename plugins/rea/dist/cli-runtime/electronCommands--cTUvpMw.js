import { __esmMin, __exportAll } from "./rolldown-runtime-CMYIdR5l.js";
import "zod";
import { init_analysisErrorProjection, projectAnalysisError } from "./cliOutput-BEhRRYpR.js";
import { init_projectCliAnalysisResult, projectCliAnalysisResult } from "./projectCliAnalysisResult-CMABL5MO.js";
import { contractNamed, init_contractCliDescription } from "./contractCliDescription-BFMBbdJK.js";
import { admittedContractInput, init_contractCommand, registerContractCommand } from "./contractCommand-C1qUVBgI.js";
import { finishAnalysisCommand, init_finishAnalysisCommand } from "./finishAnalysisCommand-BHYrUJ3h.js";
import { init_contractCommandRunners, inspectWithService } from "./contractCommandRunners-BDMjRzE2.js";
import { init_contractDocumentCommand, registerContractDocumentCommand } from "./contractDocumentCommand-BUdD3b_w.js";
import { evidenceBundleOption, init_evidenceInputCommand, runEvidenceInputCommand } from "./evidenceInputCommand-CqTxz8Qv.js";
import { ELECTRON_FUSE_PROVIDER_IDENTITY, init_ElectronFuseProviderIdentity } from "./ElectronFuseProviderIdentity-BCA2QLR2.js";
import { ELECTRON_TOOL_CONTRACTS, init_electronToolContracts } from "./electronToolContracts-DIvSZDyJ.js";

// dist/cli/electronCommands.js
var electronCommands_exports = /* @__PURE__ */ __exportAll({
	registerElectronCommands: () => registerElectronCommands,
	registerJavaScriptRuntimeReconciliationCommand: () => registerJavaScriptRuntimeReconciliationCommand
});
var registerElectronCommands, registerElectronFuseCommand, registerElectronActiveCommand, registerJavaScriptRuntimeReconciliationCommand, registerElectronObservationCommands, registerElectronTargetList, registerElectronPageInspection, electronEndpoint, observeElectron, createCliElectronObservationProvider, cliError;
function init_electronCommands() {
	return (init_electronCommands = __esmMin((() => {
		init_contractDocumentCommand();
		init_projectCliAnalysisResult();
		init_electronToolContracts();
		init_contractCliDescription();
		init_contractCommand();
		init_contractCommandRunners();
		init_analysisErrorProjection();
		init_ElectronFuseProviderIdentity();
		init_finishAnalysisCommand();
		init_evidenceInputCommand();
		registerElectronCommands = (cli, logger, environment, options = {}) => {
			registerElectronObservationCommands(cli, logger, environment);
			registerElectronFuseCommand(cli, logger);
			registerElectronActiveCommand(cli, logger, environment, options);
		};
		registerElectronFuseCommand = (cli, logger) => registerContractCommand(cli, logger, contractNamed(ELECTRON_TOOL_CONTRACTS, "inspect_electron_fuses"), {
			description: "Inspect packaged Electron fuse bytes without launching the application",
			positionals: ["path"],
			callerPaths: ["path"],
			fields: { path: { description: "Local Electron .app, Electron Framework binary, PE executable, or ELF executable" } }
		}, inspectWithService(async () => (await import("./electronFuses-CuotYWWB.js").then((n) => (n.init_electronFuses(), n.electronFuses_exports))).createElectronFuseService(), ELECTRON_FUSE_PROVIDER_IDENTITY.id));
		registerElectronActiveCommand = (cli, logger, environment, options) => {
			registerContractDocumentCommand(cli, logger, contractNamed(ELECTRON_TOOL_CONTRACTS, "capture_electron_scenario"), {
				description: "Run one owned Electron scenario with cancellable actions",
				document: "Inline JSON or a JSON file matching capture_electron_scenario",
				callerPaths: [
					["executable_path"],
					["application_path"],
					["application_root"]
				]
			}, async (_document, context) => {
				const { signal, operation } = context;
				const parsed = admittedContractInput(context);
				if (!parsed.ok) return cliError(parsed.error);
				const { captureElectronScenario } = await import("./application__javascript__ElectronActiveObservationService-DMW17R2k.js");
				const provider = options.createActiveProvider === undefined ? await import("./composition__electronScenario-Dj4bjKlW.js").then(({ createElectronScenarioProvider }) => createElectronScenarioProvider(environment)) : options.createActiveProvider(environment);
				const result = await finishAnalysisCommand(() => captureElectronScenario(provider, parsed.value, { signal }), { close: async () => {
					await provider.close?.();
				} }, provider.identity().id, operation, signal);
				return result.ok ? result.value : {
					error: "Electron analysis failed",
					...result.error
				};
			});
		};
		registerJavaScriptRuntimeReconciliationCommand = (cli, logger) => registerContractDocumentCommand(cli, logger, contractNamed(ELECTRON_TOOL_CONTRACTS, "reconcile_javascript_runtime"), {
			description: "Reconcile static application and passive runtime Evidence JSON",
			document: "Inline JSON or a JSON file path matching reconcile_javascript_runtime",
			cliOptions: { evidenceBundle: evidenceBundleOption }
		}, async (document, { signal, operation, frame, cliOptions }) => {
			const { reconcileJavaScriptRuntimeEvidence } = await import("./application__javascript__JavaScriptRuntimeReconciliationService-Cs5OgX5s.js");
			const result = await runEvidenceInputCommand(document, {
				operation,
				signal,
				frame,
				cliOptions
			}, async (lookup) => {
				const reconciled = reconcileJavaScriptRuntimeEvidence(document, lookup, { signal });
				return reconciled.ok ? {
					ok: true,
					value: reconciled.value.evidence
				} : reconciled;
			});
			return result.ok ? result.value : {
				error: "Application workflow failed",
				...result.error
			};
		});
		registerElectronObservationCommands = (cli, logger, environment) => {
			registerElectronTargetList(cli, logger, environment);
			registerElectronPageInspection(cli, logger, environment);
		};
		registerElectronTargetList = (cli, logger, environment) => {
			const contract = contractNamed(ELECTRON_TOOL_CONTRACTS, "list_electron_targets");
			registerContractCommand(cli, logger, contract, {
				description: "List local file pages exposed by the selected Electron CDP endpoint",
				positionals: ["cdp_endpoint"],
				fields: { cdp_endpoint: electronEndpoint }
			}, observeElectron(environment, contract, async (provider, input, signal) => {
				const { listElectronTargets } = await import("./application__javascript__ElectronObservationService-CMYJ8Iv3.js");
				return listElectronTargets(provider, input, { signal });
			}));
		};
		registerElectronPageInspection = (cli, logger, environment) => {
			const contract = contractNamed(ELECTRON_TOOL_CONTRACTS, "inspect_electron_page");
			registerContractCommand(cli, logger, contract, {
				description: "Passively inspect one Electron file page",
				positionals: ["cdp_endpoint", "target_id"],
				fields: {
					cdp_endpoint: electronEndpoint,
					target_id: { description: "Target ID from list-electron-targets" },
					observation_ms: { description: "Observation duration in milliseconds" },
					include_script_sources: { description: "Include JavaScript source text" }
				}
			}, observeElectron(environment, contract, async (provider, input, signal) => {
				const { inspectElectronPage } = await import("./application__javascript__ElectronObservationService-CMYJ8Iv3.js");
				return inspectElectronPage(provider, input, { signal });
			}));
		};
		electronEndpoint = {
			name: "endpoint",
			description: "Literal-loopback Electron CDP endpoint"
		};
		observeElectron = (environment, contract, run) => async (_input, context) => {
			const admitted = admittedContractInput(context);
			if (!admitted.ok) return cliError(admitted.error);
			const input = admitted.value;
			const provider = await createCliElectronObservationProvider(environment);
			return finishAnalysisCommand(() => run(provider, input, context.signal), { close: async () => {
				await provider.close?.();
			} }, provider.identity().id, contract.name, context.signal).then(projectCliAnalysisResult);
		};
		createCliElectronObservationProvider = async (environment) => {
			const { createElectronObservationProvider } = await import("./composition__electronObservation-pUkYlg_0.js");
			return createElectronObservationProvider(environment);
		};
		cliError = (error, label = "Electron analysis failed") => ({
			error: label,
			...projectAnalysisError(error)
		});
	})))();
}

export { electronCommands_exports, init_electronCommands };