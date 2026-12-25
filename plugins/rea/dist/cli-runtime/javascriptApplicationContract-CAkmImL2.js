import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { z } from "zod";
import { absoluteLocalPathStringSchema, init_localPath, init_schemaAnnotations, presentRootDiscriminator } from "./cliOutput-BEhRRYpR.js";
import { init_toolEffects, toolContractMetadata, toolEffects } from "./toolEffects-DgJN0Jho.js";
import { init_javascriptRoutesSummarySchema, init_javascriptRoutesView, javaScriptRoutesCompleteDeliveryShape, javaScriptRoutesSummaryDeliveryShape, javaScriptRoutesViewResultSchema } from "./javascriptRoutesSummarySchema-CSp40qEu.js";
import { init_javascriptApplicationSummarySchema, javascriptApplicationSummaryViewResultSchema } from "./javascriptApplicationSummarySchema-BmycGJjL.js";
import { analysisDetailOutputSchemaOf, init_analysisDetail } from "./analysisDetail-BSHvU2Jw.js";
import { analyzeJavaScriptApplicationInputSchema, init_javascriptApplicationAnalysis, javascriptApplicationAnalysisResultSchema } from "./javascriptApplicationAnalysis-CyU7scxA.js";

// dist/contracts/javascript/javascriptApplicationContract.js
var javascriptApplicationMcpInputSchema, analyzeJavaScriptApplicationRequestSchema, applicationOutputSchema, JAVASCRIPT_APPLICATION_CONTRACT;
function init_javascriptApplicationContract() {
	return (init_javascriptApplicationContract = __esmMin((() => {
		init_localPath();
		init_schemaAnnotations();
		init_toolEffects();
		init_javascriptRoutesView();
		init_javascriptApplicationSummarySchema();
		init_javascriptRoutesSummarySchema();
		init_analysisDetail();
		init_javascriptApplicationAnalysis();
		javascriptApplicationMcpInputSchema = analyzeJavaScriptApplicationInputSchema.extend({ input_path: absoluteLocalPathStringSchema.describe("Absolute path to the JavaScript application on the machine running REA.") });
		analyzeJavaScriptApplicationRequestSchema = presentRootDiscriminator(z.discriminatedUnion("detail", [javascriptApplicationMcpInputSchema.extend(javaScriptRoutesCompleteDeliveryShape), javascriptApplicationMcpInputSchema.extend(javaScriptRoutesSummaryDeliveryShape)]), "detail");
		applicationOutputSchema = analysisDetailOutputSchemaOf(javascriptApplicationAnalysisResultSchema, z.union([javascriptApplicationSummaryViewResultSchema, javaScriptRoutesViewResultSchema]));
		JAVASCRIPT_APPLICATION_CONTRACT = {
			name: "analyze_javascript_application",
			availability: "standalone",
			cli: true,
			...toolContractMetadata("analyze_javascript_application", toolEffects({
				mutatesSession: true,
				writesFilesystem: true,
				launchesProcess: true
			})),
			description: "Build a static application graph from a local ASAR or extracted JavaScript app without executing it. Supply input_path, e.g. {input_path:\"/apps/client\",source_paths:[\"main.js\"],detail:\"summary\"}. Copy source_paths exactly from the inventory, not host-absolute paths inferred from input_path. Returns nodes, edges, semantic relations, integrity contradictions, coverage and unknowns. source_paths limits source analysis to exact inventoried paths without narrowing inventory or artifact identity; dependencies are not implicitly analyzed and unselected sources remain unknown. detail summary reduces delivery, retaining complete Evidence for inspect_analysis_view; it does not reduce analysis. With summary detail, view {kind:\"javascript-routes\",collection:\"routes\",offset:0,limit:64} selects static route patterns; static routes do not prove reachability or the complete route set; {kind:\"javascript-fact-groups\",where:{kinds:[\"ipc-channel\"]},group_by:[\"operation\",\"channel\"]} counts distinct IPC channels, and javascript-facts with the same where reads their observations. Integrity mismatches fail by default; record-and-continue retains untrusted observed bytes and partial coverage. analysis_timeout_ms is a per-source provider budget. A host-only timeout needs a longer client deadline, not that budget; do not repeat unchanged work or assume it stopped. If configuration cannot be edited, report the host setting (Codex: mcp_servers.<server>.tool_timeout_sec, seconds).",
			kind: "electron-provider",
			inputSchema: analyzeJavaScriptApplicationRequestSchema,
			outputSchema: applicationOutputSchema,
			examples: [
				{
					title: "Analyze one local JavaScript application",
					input: {
						input_path: "/Applications/Example.app/Contents/Resources/app.asar",
						format: "auto",
						integrity_policy: "fail"
					}
				},
				{
					title: "Analyze selected entry sources before unrelated vendor files",
					input: {
						input_path: "/Applications/Example.app/Contents/Resources/app.asar",
						source_paths: [
							"package.json",
							"main.js",
							"preload.js"
						],
						detail: "summary"
					}
				},
				{
					title: "Retain the complete analysis and return its summary view",
					input: {
						input_path: "/Applications/Example.app/Contents/Resources/app.asar",
						detail: "summary"
					}
				}
			]
		};
	})))();
}

export { JAVASCRIPT_APPLICATION_CONTRACT, init_javascriptApplicationContract };