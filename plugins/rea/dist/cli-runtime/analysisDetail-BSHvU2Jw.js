import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { z } from "zod";
import { evidenceResultOf, init_toolOutputSchemaPrimitives } from "./toolOutputSchemaPrimitives-koa-iVTT.js";

// dist/contracts/analysisDetail.js
var analysisDetailSchema, analysisDetailSummaryDefaultSchema, analysisDetailOutputSchemaOf;
function init_analysisDetail() {
	return (init_analysisDetail = __esmMin((() => {
		init_toolOutputSchemaPrimitives();
		analysisDetailSchema = z.enum(["complete", "summary"]).optional().describe("Omitted: complete Evidence inline when it fits the agent result budget (32768 bytes by default) and this session can page a summary; otherwise the retained summary, whose delivery facts name the budget and recovery. complete: always inline. summary: retain the Evidence and return its inspect_analysis_view summary; page it through normalized_result.parent_evidence_id.");
		analysisDetailSummaryDefaultSchema = z.enum(["complete", "summary"]).default("summary").describe("summary (default) returns a compact dossier and retains the complete analyze_function Evidence in this session; page pseudocode, references and value-flow through normalized_result.parent_evidence_id with inspect_analysis_view. complete returns the full dossier inline.");
		analysisDetailOutputSchemaOf = (analysis, summary) => evidenceResultOf(z.union([analysis, summary]));
	})))();
}

export { analysisDetailOutputSchemaOf, analysisDetailSchema, analysisDetailSummaryDefaultSchema, init_analysisDetail };