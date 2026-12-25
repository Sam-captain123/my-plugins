import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { z } from "zod";
import { init_wasmArtifact, wasmArtifactMatchesSubject, wasmArtifactSchema } from "./cliOutput-BEhRRYpR.js";
import { init_result, ok } from "./cliBuiltinArguments-0yBMiUKC.js";
import { init_canonicalOrdering, uniqueSorted } from "./canonicalOrdering-CSAABkw8.js";
import { evidenceSubjectTarget, init_evidence } from "./evidence-DV6bNxTV.js";
import { completeSummaryView, completeWithinViewCoverage, init_analysisViewBase, init_analysisViewCoverage, init_viewParentIdentity, producerSummarySchema, viewParentIdentity } from "./analysisViewBase-BjftrRzU.js";
import { init_analysisViewErrors, invalidAnalysisView, invalidAnalysisViewSubject } from "./analysisViewErrors-CSxe6oNc.js";
import { init_byteBoundedViewRows, selectViewPageWithSingleRowFallback } from "./byteBoundedViewRows-CmVxU_lo.js";
import { createReportProjector, init_analysisViewParent } from "./analysisViewParent-Bxor3Mwo.js";
import { analysisTextPageItemSchema, byteBoundedTextItemView, init_analysisViewText } from "./analysisViewText-ChzCBdBL.js";

// dist/domain/analysisView/wasmArtifactView.js
var wasmViewRequestSchema, wasmViewItemSchema, wasmSummarySchema, projectWasmArtifactView;
function init_wasmArtifactView() {
	return (init_wasmArtifactView = __esmMin((() => {
		init_analysisViewBase();
		init_byteBoundedViewRows();
		init_viewParentIdentity();
		init_analysisViewErrors();
		init_canonicalOrdering();
		init_result();
		init_analysisViewParent();
		init_wasmArtifact();
		init_analysisViewCoverage();
		init_analysisViewText();
		init_evidence();
		wasmViewRequestSchema = z.strictObject({
			kind: z.literal("wasm"),
			facet: z.enum([
				"sections",
				"imports",
				"exports",
				"candidates",
				"glue",
				"wat",
				"headers",
				"details",
				"tool_profile"
			]),
			offset: z.int().nonnegative().default(0),
			limit: z.int().positive().default(64)
		});
		wasmViewItemSchema = z.union([
			wasmArtifactSchema.shape.sections,
			wasmArtifactSchema.shape.imports,
			wasmArtifactSchema.shape.candidates,
			wasmArtifactSchema.shape.glue,
			wasmArtifactSchema.shape.tool_profile,
			analysisTextPageItemSchema
		]);
		wasmSummarySchema = z.strictObject({
			bytes: wasmArtifactSchema.shape.artifact.shape.bytes,
			validation: wasmArtifactSchema.shape.validation,
			debug_name_metadata: wasmArtifactSchema.shape.debug_name_metadata,
			custom_section_warnings: wasmArtifactSchema.shape.custom_section_warnings,
			available_counts: z.strictObject({
				sections: z.int().nonnegative(),
				imports: z.int().nonnegative(),
				exports: z.int().nonnegative(),
				candidates: z.int().nonnegative(),
				glue: z.int().nonnegative()
			}),
			wat: wasmArtifactSchema.shape.wat.omit({ text: true }).extend({ code_units: z.int().nonnegative() }),
			tool_profile: wasmArtifactSchema.shape.tool_profile,
			runtime_execution: wasmArtifactSchema.shape.runtime_execution,
			network_fetch: wasmArtifactSchema.shape.network_fetch,
			limitation_count: z.int().nonnegative()
		});
		projectWasmArtifactView = createReportProjector(wasmArtifactSchema, ["summary", "wasm"], "WASM Evidence supports summary and wasm views.", (parent, view, report) => {
			if (!wasmArtifactMatchesSubject(report.artifact, evidenceSubjectTarget(parent.subject))) return invalidAnalysisViewSubject("WASM parent Evidence subject must identify the report's file format and SHA-256.");
			const shared = {
				...viewParentIdentity(parent, "inspect_wasm_artifact"),
				artifact: {
					path: report.artifact.path,
					sha256: report.artifact.sha256
				},
				limitations: uniqueSorted([...parent.limitations, ...report.limitations]),
				unknowns: ["Decoded WAT is not original source. Runtime behavior and network acquisition were not performed.", ...report.glue.some((glue) => glue.parse_status !== "complete") ? ["Selected glue parsing is incomplete; unmatched references do not establish absence."] : []]
			};
			if (view.kind === "summary") {
				const summary = {
					bytes: report.artifact.bytes,
					validation: report.validation,
					debug_name_metadata: report.debug_name_metadata,
					custom_section_warnings: report.custom_section_warnings,
					available_counts: {
						sections: report.sections.length,
						imports: report.imports.length,
						exports: report.exports.length,
						candidates: report.candidates.length,
						glue: report.glue.length
					},
					wat: {
						sha256: report.wat.sha256,
						representation: report.wat.representation,
						code_units: report.wat.text.length
					},
					tool_profile: report.tool_profile,
					runtime_execution: report.runtime_execution,
					network_fetch: report.network_fetch,
					limitation_count: shared.limitations.length
				};
				const examined = report.sections.length + report.imports.length + report.exports.length;
				return completeSummaryView(shared, view, summary, examined);
			}
			const result = (item, coverage) => ok({
				kind: "wasm",
				view,
				item,
				coverage,
				...shared
			});
			if (view.facet === "tool_profile") {
				if (view.offset !== 0) return invalidAnalysisView("Singleton tool_profile requires offset 0.", "offset");
				return result(report.tool_profile, completeWithinViewCoverage(1));
			}
			if (view.facet === "wat" || view.facet === "headers" || view.facet === "details") {
				const text = view.facet === "wat" ? report.wat.text : report[view.facet];
				return byteBoundedTextItemView(text, {
					kind: "wasm",
					view,
					...shared
				}, view.facet);
			}
			const rows = report[view.facet];
			const context = {
				kind: "wasm",
				view,
				...shared
			};
			const page = selectViewPageWithSingleRowFallback(rows, view, {
				matches: undefined,
				project: (row) => row
			}, context, `WASM ${view.facet}`);
			return result(page.items, page.coverage);
		});
	})))();
}

// dist/domain/analysisView/summarySchemas/wasmArtifactSummarySchema.js
var wasmArtifactSummaryViewResultSchema;
function init_wasmArtifactSummarySchema() {
	return (init_wasmArtifactSummarySchema = __esmMin((() => {
		init_analysisViewBase();
		init_wasmArtifactView();
		wasmArtifactSummaryViewResultSchema = producerSummarySchema("inspect_wasm_artifact", wasmSummarySchema);
	})))();
}

export { init_wasmArtifactSummarySchema, init_wasmArtifactView, projectWasmArtifactView, wasmArtifactSummaryViewResultSchema, wasmViewItemSchema, wasmViewRequestSchema };