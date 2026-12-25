import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { evidenceEffects, init_toolEffects, toolContractMetadata } from "./toolEffects-DgJN0Jho.js";
import { analysisDetailOutputSchemaOf, analysisDetailSchema, init_analysisDetail } from "./analysisDetail-BSHvU2Jw.js";
import { init_labviewArtifact, inspectLabviewArtifactInputSchema, labviewArtifactSchema } from "./labviewArtifact-D6sLD-Ci.js";
import { init_labviewArtifactSummarySchema, labviewArtifactSummaryViewResultSchema } from "./labviewArtifactSummarySchema-C39rgSOZ.js";

// dist/contracts/labview/labviewToolContracts.js
var LABVIEW_TOOL_CONTRACTS;
function init_labviewToolContracts() {
	return (init_labviewToolContracts = __esmMin((() => {
		init_labviewArtifact();
		init_labviewArtifactSummarySchema();
		init_analysisDetail();
		init_toolEffects();
		LABVIEW_TOOL_CONTRACTS = [{
			name: "inspect_labview_artifact",
			availability: "standalone",
			cli: true,
			...toolContractMetadata("inspect_labview_artifact", evidenceEffects),
			kind: "artifact-provider",
			description: "Inspect the RSRC container of a local LabVIEW artifact: a .vi/.ctl/.llb file, or a LabVIEW-built PE whose VI tree is stored in a resource. Returns artifact identity, container header facts, the LabVIEW version recorded by its vers block, and the block inventory with each section's coding and decoded byte count. zlib-coded sections are decoded for their byte count only; no section payload is returned. A missing block-diagram heap (BDH*) or front-panel heap (FPH*) is reported as an explicit limitation rather than reconstructed. Complete detail returns the block inventory inline; summary (or omitted detail over the agent result budget) retains complete Evidence for inspect_analysis_view kind labview-artifact (collections blocks and sections, filterable by block) or evidence-json. Reads existing files only and starts no process; malformed or oversized containers fail rather than return a partial inventory.",
			inputSchema: inspectLabviewArtifactInputSchema.extend({ detail: analysisDetailSchema }),
			outputSchema: analysisDetailOutputSchemaOf(labviewArtifactSchema, labviewArtifactSummaryViewResultSchema),
			examples: [{
				title: "Inventory a LabVIEW VI container",
				input: { path: "/artifacts/example.vi" }
			}]
		}];
	})))();
}

export { LABVIEW_TOOL_CONTRACTS, init_labviewToolContracts };