import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { init_targetIdentity, unknownTarget } from "./targetIdentity-c6pV2Yxi.js";
import { createEvidence, init_evidence } from "./evidence-DV6bNxTV.js";
import { ProviderOperationService, init_ProviderOperationExecution } from "./ProviderOperationExecution-Cwi8DbWR.js";
import { apktoolRequestSchema, flutterRequestSchema, init_apktoolResourceAnalysis, init_flutterBuildAnalysis, init_pcapAnalysis, init_uefiFirmwareAnalysis, pcapRequestSchema, uefiRequestSchema } from "./uefiFirmwareAnalysis-DKc_dul5.js";
import { init_jebAnalysis, jebRequestSchema } from "./jebAnalysis-CIRpnzlJ.js";

// dist/domain/pcap/pcapEvidence.js
var createPcapEvidence;
function init_pcapEvidence() {
	return (init_pcapEvidence = __esmMin((() => {
		init_targetIdentity();
		init_evidence();
		createPcapEvidence = (request, observation) => createEvidence(observation.subject ?? unknownTarget("not-observed"), observation.provider, {
			operation: request.operation,
			parameters: request.input,
			result: observation.result,
			rawResult: observation.rawResult,
			limitations: observation.limitations,
			locations: observation.locations,
			confidence: request.operation === "inspect_pcap_capture" ? "derived" : "observed",
			...request.operation === "inspect_pcap_capture" ? { authority: "historical-reference" } : {}
		});
	})))();
}

// dist/application/ProviderOperationServices.js
var createApktoolResourceAnalysisService, createFlutterBuildAnalysisService, createJebAnalysisService, createUefiAnalysisService, createPcapAnalysisService;
function init_ProviderOperationServices() {
	return (init_ProviderOperationServices = __esmMin((() => {
		init_apktoolResourceAnalysis();
		init_flutterBuildAnalysis();
		init_jebAnalysis();
		init_pcapAnalysis();
		init_pcapEvidence();
		init_uefiFirmwareAnalysis();
		init_ProviderOperationExecution();
		createApktoolResourceAnalysisService = (provider) => new ProviderOperationService(provider, apktoolRequestSchema, "observed");
		createFlutterBuildAnalysisService = (provider) => new ProviderOperationService(provider, flutterRequestSchema, "observed");
		createJebAnalysisService = (provider) => new ProviderOperationService(provider, jebRequestSchema, (operation) => operation === "decompile_jeb_item" ? "derived" : "observed");
		createUefiAnalysisService = (provider) => new ProviderOperationService(provider, uefiRequestSchema, "observed");
		createPcapAnalysisService = (provider) => new ProviderOperationService(provider, pcapRequestSchema, "observed", createPcapEvidence);
	})))();
}

export { createApktoolResourceAnalysisService, createFlutterBuildAnalysisService, createJebAnalysisService, createPcapAnalysisService, createPcapEvidence, createUefiAnalysisService, init_ProviderOperationServices, init_pcapEvidence };