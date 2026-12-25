import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { TOOL_FAMILY_IDS, init_toolFamilyIds } from "./toolFamilyIds-BdD-_Hcb.js";

// dist/cli/cliCommandRegistration.js
var plain, cliRegistrar, cliRegistrarWithEnvironment, withAnalysis;
function init_cliCommandRegistration() {
	return (init_cliCommandRegistration = __esmMin((() => {
		plain = (load, register) => ({
			analysis: false,
			load,
			register
		});
		cliRegistrar = (load, name) => plain(load, (module, context) => module[name](context.cli, context.logger));
		cliRegistrarWithEnvironment = (load, name) => plain(load, (module, context) => module[name](context.cli, context.logger, context.environment));
		withAnalysis = (load, register) => ({
			analysis: true,
			load,
			register
		});
	})))();
}

// dist/cli/cliCommandRegistrations.js
var CLI_COMMAND_REGISTRATIONS, CLI_FAMILY_REGISTRATIONS, CLI_REGISTRATION_ORDER;
function init_cliCommandRegistrations() {
	return (init_cliCommandRegistrations = __esmMin((() => {
		init_toolFamilyIds();
		init_cliCommandRegistration();
		CLI_COMMAND_REGISTRATIONS = {
			setup: plain(() => import("./setupCommands-CHn9s-uy.js").then((n) => (n.init_setupCommands(), n.setupCommands_exports)), (module, context) => module.registerSetupCommands(context.cli, context.logger, context.environment, context.savedDefaults)),
			coreAnalysis: withAnalysis(() => import("./coreAnalysisCommands-DfXTEW25.js").then((n) => (n.init_coreAnalysisCommands(), n.coreAnalysisCommands_exports)), (module, context) => module.registerCoreAnalysisCommands(context.cli, context.logger, context.analysis.runDirectAnalysis, context.environment, context.javascriptAnalysis)),
			reverseEngineering: cliRegistrarWithEnvironment(() => import("./reverseEngineeringCommands-DUy2EEOW.js").then((n) => (n.init_reverseEngineeringCommands(), n.reverseEngineeringCommands_exports)), "registerReverseEngineeringCommands"),
			cutter: cliRegistrarWithEnvironment(() => import("./cutterCommands-BjBBfGY5.js").then((n) => (n.init_cutterCommands(), n.cutterCommands_exports)), "registerCutterCommands"),
			userConfig: cliRegistrarWithEnvironment(() => import("./userConfigCommands-Q1PclRIM.js").then((n) => (n.init_userConfigCommands(), n.userConfigCommands_exports)), "registerUserConfigCommands"),
			utility: withAnalysis(() => import("./utilityCommands-DPD1u2ye.js").then((n) => (n.init_utilityCommands(), n.utilityCommands_exports)), (module, context) => module.registerUtilityCommands(context.cli, context.logger, context.environment, context.analysis)),
			binaryDiagnostics: cliRegistrarWithEnvironment(() => import("./binaryDiagnosticsCommands-HZylSIdU.js").then((n) => (n.init_binaryDiagnosticsCommands(), n.binaryDiagnosticsCommands_exports)), "registerBinaryDiagnosticsCommands"),
			wasm: cliRegistrarWithEnvironment(() => import("./wasmCommands-DsgpYK0_.js").then((n) => (n.init_wasmCommands(), n.wasmCommands_exports)), "registerWasmCommands"),
			apkSignature: cliRegistrarWithEnvironment(() => import("./apkSignatureCommands-DQ6bmk60.js").then((n) => (n.init_apkSignatureCommands(), n.apkSignatureCommands_exports)), "registerApkSignatureCommands"),
			capture: cliRegistrarWithEnvironment(() => import("./captureCommands-UvAwW-jy.js").then((n) => (n.init_captureCommands(), n.captureCommands_exports)), "registerCaptureCommands"),
			signal: cliRegistrarWithEnvironment(() => import("./signalCommands-DtFqIxMl.js").then((n) => (n.init_signalCommands(), n.signalCommands_exports)), "registerSignalCommands"),
			evm: cliRegistrarWithEnvironment(() => import("./evmCommands-GKlrXyx8.js").then((n) => (n.init_evmCommands(), n.evmCommands_exports)), "registerEvmCommands"),
			desktopApplication: cliRegistrar(() => import("./desktopApplicationCommands-D0VGkfSt.js").then((n) => (n.init_desktopApplicationCommands(), n.desktopApplicationCommands_exports)), "registerDesktopApplicationCommands"),
			releaseExposure: cliRegistrarWithEnvironment(() => import("./releaseExposureCommands-BU7TRi9Z.js").then((n) => (n.init_releaseExposureCommands(), n.releaseExposureCommands_exports)), "registerReleaseExposureCommands"),
			go: cliRegistrar(() => import("./goCommands-CDCBPThi.js").then((n) => (n.init_goCommands(), n.goCommands_exports)), "registerGoCommands"),
			labview: cliRegistrar(() => import("./labviewCommands-BjPbwpQE.js").then((n) => (n.init_labviewCommands(), n.labviewCommands_exports)), "registerLabviewCommands"),
			il2cpp: cliRegistrar(() => import("./il2cppCommands-BtNEKm7d.js").then((n) => (n.init_il2cppCommands(), n.il2cppCommands_exports)), "registerIl2cppCommands"),
			model: cliRegistrar(() => import("./modelCommands-CI6XsJll.js").then((n) => (n.init_modelCommands(), n.modelCommands_exports)), "registerModelCommands"),
			gpu: cliRegistrar(() => import("./gpuCommands-BDfsyJ64.js").then((n) => (n.init_gpuCommands(), n.gpuCommands_exports)), "registerGpuCommands"),
			rust: cliRegistrar(() => import("./rustCommands-BPZQ63nJ.js").then((n) => (n.init_rustCommands(), n.rustCommands_exports)), "registerRustCommands"),
			pythonPyc: cliRegistrar(() => import("./pythonPycCommands-Bayr7QG2.js").then((n) => (n.init_pythonPycCommands(), n.pythonPycCommands_exports)), "registerPythonPycCommands"),
			baml: cliRegistrar(() => import("./bamlCommands-nFpGzOzr.js").then((n) => (n.init_bamlCommands(), n.bamlCommands_exports)), "registerBamlCommands"),
			protobufDescriptors: cliRegistrar(() => import("./protobufDescriptorCommands-Kh8tg3O_.js").then((n) => (n.init_protobufDescriptorCommands(), n.protobufDescriptorCommands_exports)), "registerProtobufDescriptorCommands"),
			managedFeatureInventory: cliRegistrar(() => import("./managedFeatureInventoryCommands-CwlLVKVJ.js").then((n) => (n.init_managedFeatureInventoryCommands(), n.managedFeatureInventoryCommands_exports)), "registerManagedFeatureInventoryCommands"),
			debPackage: cliRegistrar(() => import("./debPackageCommands-DOzNiMnn.js").then((n) => (n.init_debPackageCommands(), n.debPackageCommands_exports)), "registerDebPackageCommands"),
			nugetNupkg: cliRegistrar(() => import("./nugetNupkgCommands-B-vjmQVQ.js").then((n) => (n.init_nugetNupkgCommands(), n.nugetNupkgCommands_exports)), "registerNugetNupkgCommands"),
			pythonWheel: cliRegistrar(() => import("./pythonWheelCommands-B581nVZp.js").then((n) => (n.init_pythonWheelCommands(), n.pythonWheelCommands_exports)), "registerPythonWheelCommands"),
			vsixPackage: cliRegistrar(() => import("./vsixPackageCommands-C80ner7j.js").then((n) => (n.init_vsixPackageCommands(), n.vsixPackageCommands_exports)), "registerVsixPackageCommands"),
			ociImageLayout: cliRegistrar(() => import("./ociImageLayoutCommands-CIS_pSTL.js").then((n) => (n.init_ociImageLayoutCommands(), n.ociImageLayoutCommands_exports)), "registerOciImageLayoutCommands"),
			yara: cliRegistrarWithEnvironment(() => import("./yaraCommands-D4rj7thf.js").then((n) => (n.init_yaraCommands(), n.yaraCommands_exports)), "registerYaraCommands"),
			erlang: cliRegistrar(() => import("./erlangCommands-BgUo3di7.js").then((n) => (n.init_erlangCommands(), n.erlangCommands_exports)), "registerErlangCommands"),
			v8CodeCache: cliRegistrar(() => import("./v8CodeCacheCommands-DsRf9R7q.js").then((n) => (n.init_v8CodeCacheCommands(), n.v8CodeCacheCommands_exports)), "registerV8CodeCacheCommands"),
			mavenGradleMetadata: cliRegistrar(() => import("./mavenGradleMetadataCommands-CfAhzbaF.js").then((n) => (n.init_mavenGradleMetadataCommands(), n.mavenGradleMetadataCommands_exports)), "registerMavenGradleMetadataCommands"),
			sqlite: cliRegistrarWithEnvironment(() => import("./sqliteCommands-DkZAMa5t.js").then((n) => (n.init_sqliteCommands(), n.sqliteCommands_exports)), "registerSqliteCommands"),
			artifact: withAnalysis(() => import("./artifactCommands-B1wSlxIs.js").then((n) => (n.init_artifactCommands(), n.artifactCommands_exports)), (module, context) => module.registerInventoryCommands(context.cli, context.logger, context.analysis.runProviderAnalysis)),
			artifactComparison: cliRegistrarWithEnvironment(() => import("./artifactComparisonCommand-3KUKC-VH.js").then((n) => (n.init_artifactComparisonCommand(), n.artifactComparisonCommand_exports)), "registerArtifactComparisonCommand"),
			appleBundleArtifact: withAnalysis(() => import("./artifactCommands-B1wSlxIs.js").then((n) => (n.init_artifactCommands(), n.artifactCommands_exports)), (module, context) => module.registerAppleBundleCommands(context.cli, context.logger, context.analysis.runProviderAnalysis)),
			managed: withAnalysis(() => import("./managedCommands-t7FTLBvi.js").then((n) => (n.init_managedCommands(), n.managedCommands_exports)), (module, context) => module.registerManagedCommands(context.cli, context.logger, context.analysis)),
			firmware: cliRegistrarWithEnvironment(() => import("./firmwareCommands-sj71rbgg.js").then((n) => (n.init_firmwareCommands(), n.firmwareCommands_exports)), "registerFirmwareCommands"),
			uefi: cliRegistrar(() => import("./uefiCommands-DPJWFV-e.js").then((n) => (n.init_uefiCommands(), n.uefiCommands_exports)), "registerUefiCommands"),
			android: cliRegistrarWithEnvironment(() => import("./androidCommands-CkDSBPBo.js").then((n) => (n.init_androidCommands(), n.androidCommands_exports)), "registerAndroidCommands"),
			pcap: cliRegistrarWithEnvironment(() => import("./pcapCommands-n97Ck_bI.js").then((n) => (n.init_pcapCommands(), n.pcapCommands_exports)), "registerPcapCommands"),
			flutter: cliRegistrarWithEnvironment(() => import("./flutterCommands-DssUNVlL.js").then((n) => (n.init_flutterCommands(), n.flutterCommands_exports)), "registerFlutterCommands"),
			frida: plain(() => import("./fridaCommands-D5QdFFQc.js").then((n) => (n.init_fridaCommands(), n.fridaCommands_exports)), (module, context) => module.registerFridaCommands(context.cli, context.logger, context.fridaInstrumentation)),
			apktool: cliRegistrarWithEnvironment(() => import("./apktoolCommands-Dksflz82.js").then((n) => (n.init_apktoolCommands(), n.apktoolCommands_exports)), "registerApktoolCommands"),
			jeb: cliRegistrarWithEnvironment(() => import("./jebCommands-DvewhsDW.js").then((n) => (n.init_jebCommands(), n.jebCommands_exports)), "registerJebCommands"),
			adb: cliRegistrarWithEnvironment(() => import("./adbCommands-UY-7H8Tf.js").then((n) => (n.init_adbCommands(), n.adbCommands_exports)), "registerAdbCommands"),
			browser: cliRegistrarWithEnvironment(() => import("./browserCommands-CqF4V_-a.js").then((n) => (n.init_browserCommands(), n.browserCommands_exports)), "registerBrowserCommands"),
			webRuntime: cliRegistrar(() => import("./webRuntimeCommands-B_HMJgit.js").then((n) => (n.init_webRuntimeCommands(), n.webRuntimeCommands_exports)), "registerWebRuntimeCommands"),
			webNetworkCapture: cliRegistrarWithEnvironment(() => import("./webNetworkCaptureCommands-D1COPsmQ.js").then((n) => (n.init_webNetworkCaptureCommands(), n.webNetworkCaptureCommands_exports)), "registerWebNetworkCaptureCommands"),
			advancedBrowser: cliRegistrar(() => import("./browserAdvancedCommands-C3DVjCYB.js").then((n) => (n.init_browserAdvancedCommands(), n.browserAdvancedCommands_exports)), "registerAdvancedBrowserCommands"),
			browserScenario: cliRegistrarWithEnvironment(() => import("./browserScenarioCommands-_XVzC_Vo.js").then((n) => (n.init_browserScenarioCommands(), n.browserScenarioCommands_exports)), "registerBrowserScenarioCommands"),
			electron: cliRegistrarWithEnvironment(() => import("./electronCommands--cTUvpMw.js").then((n) => (n.init_electronCommands(), n.electronCommands_exports)), "registerElectronCommands"),
			javaScriptApplication: plain(() => import("./javascriptApplicationAnalysis-CtP-sqh0.js").then((n) => (n.init_javascriptApplicationAnalysis(), n.javascriptApplicationAnalysis_exports)), (module, context) => module.registerJavaScriptApplicationCommand(context.cli, context.logger, context.environment, context.javascriptAnalysis)),
			javaScriptRuntimeReconciliation: cliRegistrar(() => import("./electronCommands--cTUvpMw.js").then((n) => (n.init_electronCommands(), n.electronCommands_exports)), "registerJavaScriptRuntimeReconciliationCommand"),
			javaScriptRuntimeObservation: cliRegistrarWithEnvironment(() => import("./javascriptRuntimeCommands-B8HzzPsm.js").then((n) => (n.init_javascriptRuntimeCommands(), n.javascriptRuntimeCommands_exports)), "registerJavaScriptRuntimeObservationCommands"),
			guidance: cliRegistrar(() => import("./guidanceCommands-3oLRy3CY.js").then((n) => (n.init_guidanceCommands(), n.guidanceCommands_exports)), "registerGuidanceCommands"),
			guidedWorkflow: cliRegistrar(() => import("./guidedWorkflowCommands-D6Iw6nRe.js").then((n) => (n.init_guidedWorkflowCommands(), n.guidedWorkflowCommands_exports)), "registerGuidedWorkflowCommands"),
			sourceToBundle: cliRegistrar(() => import("./sourceToBundleCommand-DJjcsFeF.js").then((n) => (n.init_sourceToBundleCommand(), n.sourceToBundleCommand_exports)), "registerSourceToBundleCommand"),
			staticObservedEndpoints: cliRegistrar(() => import("./staticObservedEndpointsCommand-CerdNs9O.js").then((n) => (n.init_staticObservedEndpointsCommand(), n.staticObservedEndpointsCommand_exports)), "registerStaticObservedEndpointsCommand"),
			analysisView: cliRegistrar(() => import("./analysisViewCommands-CUMuc42N.js").then((n) => (n.init_analysisViewCommands(), n.analysisViewCommands_exports)), "registerAnalysisViewCommands"),
			evidence: cliRegistrar(() => import("./evidenceCommands-bHjK9C4a.js").then((n) => (n.init_evidenceCommands(), n.evidenceCommands_exports)), "registerEvidenceCommands"),
			environment: cliRegistrarWithEnvironment(() => import("./environmentCommands-CLqctyvC.js").then((n) => (n.init_environmentCommands(), n.environmentCommands_exports)), "registerEnvironmentCommands"),
			process: cliRegistrarWithEnvironment(() => import("./processCommands-D_Lx5V7e.js").then((n) => (n.init_processCommands(), n.processCommands_exports)), "registerProcessCommands"),
			desktopCapture: cliRegistrarWithEnvironment(() => import("./desktopCaptureCommands-CGqyj2Vx.js").then((n) => (n.init_desktopCaptureCommands(), n.desktopCaptureCommands_exports)), "registerDesktopCaptureCommands"),
			javaScriptRecovery: cliRegistrarWithEnvironment(() => import("./javascriptRecoveryCommands-1RgRgzMY.js").then((n) => (n.init_javascriptRecoveryCommands(), n.javascriptRecoveryCommands_exports)), "registerJavaScriptRecoveryCommands"),
			webScript: cliRegistrar(() => import("./webScriptCommands-B7d9Elwq.js").then((n) => (n.init_webScriptCommands(), n.webScriptCommands_exports)), "registerWebScriptCommands"),
			webModule: cliRegistrarWithEnvironment(() => import("./webModuleCommands-Dh4uM5xs.js").then((n) => (n.init_webModuleCommands(), n.webModuleCommands_exports)), "registerWebModuleCommands"),
			webSourceLocation: cliRegistrarWithEnvironment(() => import("./webSourceLocationCommands-CnwM5N_N.js").then((n) => (n.init_webSourceLocationCommands(), n.webSourceLocationCommands_exports)), "registerWebSourceLocationCommands"),
			application: cliRegistrarWithEnvironment(() => import("./applicationCommands-BQajDXez.js").then((n) => (n.init_applicationCommands(), n.applicationCommands_exports)), "registerApplicationCommands"),
			nativeFunctionMatching: cliRegistrarWithEnvironment(() => import("./nativeFunctionMatchingCommands-DJtMwaYI.js").then((n) => (n.init_nativeFunctionMatchingCommands(), n.nativeFunctionMatchingCommands_exports)), "registerNativeFunctionMatchingCommands")
		};
		CLI_FAMILY_REGISTRATIONS = {
			setup: ["setup", "userConfig"],
			direct: ["coreAnalysis"],
			enhanced: [],
			native: [
				"reverseEngineering",
				"cutter",
				"utility",
				"binaryDiagnostics"
			],
			artifact: [
				"wasm",
				"apkSignature",
				"capture",
				"signal",
				"evm",
				"desktopApplication",
				"releaseExposure",
				"go",
				"il2cpp",
				"labview",
				"model",
				"gpu",
				"rust",
				"pythonPyc",
				"baml",
				"protobufDescriptors",
				"managedFeatureInventory",
				"debPackage",
				"nugetNupkg",
				"pythonWheel",
				"vsixPackage",
				"ociImageLayout",
				"yara",
				"erlang",
				"v8CodeCache",
				"mavenGradleMetadata",
				"sqlite",
				"artifact",
				"artifactComparison",
				"appleBundleArtifact"
			],
			managed: ["managed"],
			firmware: ["firmware"],
			uefi: ["uefi"],
			android: ["android"],
			pcap: ["pcap"],
			flutter: ["flutter"],
			frida: ["frida"],
			apktool: ["apktool"],
			jeb: ["jeb"],
			adb: ["adb"],
			browser: [
				"browser",
				"webRuntime",
				"webNetworkCapture",
				"advancedBrowser",
				"browserScenario"
			],
			electron: [
				"electron",
				"javaScriptApplication",
				"javaScriptRuntimeReconciliation"
			],
			"javascript-runtime": ["javaScriptRuntimeObservation"],
			application: [
				"guidance",
				"guidedWorkflow",
				"sourceToBundle",
				"staticObservedEndpoints",
				"analysisView",
				"evidence",
				"environment",
				"process",
				"desktopCapture",
				"javaScriptRecovery",
				"webScript",
				"webModule",
				"webSourceLocation",
				"application"
			],
			session: ["nativeFunctionMatching"]
		};
		CLI_REGISTRATION_ORDER = ["setup", ...TOOL_FAMILY_IDS].flatMap((family) => CLI_FAMILY_REGISTRATIONS[family]);
	})))();
}

export { CLI_COMMAND_REGISTRATIONS, CLI_REGISTRATION_ORDER, init_cliCommandRegistrations };