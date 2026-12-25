import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { z } from "zod";
import { cachedImmutableJsonIndex, init_immutableJson } from "./cliOutput-BEhRRYpR.js";
import { init_result, ok } from "./cliBuiltinArguments-0yBMiUKC.js";
import { artifactReportContext, completeSummaryView, init_analysisViewBase, init_analysisViewCoverage, producerSummarySchema, selectedViewPage } from "./analysisViewBase-BjftrRzU.js";
import { init_analysisViewErrors, invalidAnalysisView } from "./analysisViewErrors-CSxe6oNc.js";
import { PLACEHOLDER_COVERAGE, init_byteBoundedViewRows, init_selectViewRows, selectByteBoundedViewRows, selectViewRows } from "./byteBoundedViewRows-CmVxU_lo.js";
import { createReportProjector, init_analysisViewParent } from "./analysisViewParent-Bxor3Mwo.js";
import { init_labviewArtifact, labviewArtifactSchema, labviewSectionSchema } from "./labviewArtifact-D6sLD-Ci.js";

// dist/domain/analysisView/labviewArtifactView.js
var labviewArtifactViewRequestSchema, sourceIndex, count, labviewArtifactViewItemsSchema, context, labviewArtifactSummarySchema, labviewArtifactPageContextSchema, buildSectionIndex, cachedSectionIndex, projectLabviewArtifactView;
function init_labviewArtifactView() {
	return (init_labviewArtifactView = __esmMin((() => {
		init_analysisViewBase();
		init_immutableJson();
		init_labviewArtifact();
		init_result();
		init_analysisViewErrors();
		init_analysisViewParent();
		init_analysisViewCoverage();
		init_selectViewRows();
		init_byteBoundedViewRows();
		labviewArtifactViewRequestSchema = z.strictObject({
			kind: z.literal("labview-artifact"),
			collection: z.enum(["blocks", "sections"]),
			block: z.string().length(4).optional().describe("Exact four-character block identifier filter; supported only for the sections collection"),
			offset: z.int().nonnegative().default(0),
			limit: z.int().positive().max(1024).default(64)
		});
		sourceIndex = { source_index: z.int().nonnegative() };
		count = z.int().nonnegative();
		labviewArtifactViewItemsSchema = z.union([z.array(z.strictObject({
			identifier: z.string().length(4),
			section_count: count,
			...sourceIndex
		})), z.array(labviewSectionSchema.extend({
			block: z.string().length(4),
			block_index: count,
			...sourceIndex
		}))]);
		context = {
			...labviewArtifactSchema.pick({
				artifact: true,
				container: true,
				labview_version: true,
				version_coverage: true,
				block_diagram: true,
				front_panel: true
			}).shape,
			block_count: count,
			section_count: count
		};
		labviewArtifactSummarySchema = z.strictObject(context);
		labviewArtifactPageContextSchema = z.strictObject(context);
		buildSectionIndex = (report) => {
			let total = 0;
			for (const block of report.blocks) total += block.sections.length;
			const blockOf = new Uint32Array(total);
			const sectionOf = new Uint32Array(total);
			const byBlock = new Map();
			let at = 0;
			report.blocks.forEach((block, blockIndex) => {
				let positions = byBlock.get(block.identifier);
				if (positions === undefined) {
					positions = [];
					byBlock.set(block.identifier, positions);
				}
				for (let index = 0; index < block.sections.length; index += 1) {
					blockOf[at] = blockIndex;
					sectionOf[at] = index;
					positions.push(at);
					at += 1;
				}
			});
			return {
				blockOf,
				sectionOf,
				byBlock
			};
		};
		cachedSectionIndex = cachedImmutableJsonIndex(buildSectionIndex);
		projectLabviewArtifactView = createReportProjector(labviewArtifactSchema, ["summary", "labview-artifact"], "LabVIEW artifact Evidence supports summary and labview-artifact views.", (parent, view, r) => {
			const index = cachedSectionIndex(r) ?? buildSectionIndex(r);
			const facts = {
				artifact: r.artifact,
				container: r.container,
				labview_version: r.labview_version,
				version_coverage: r.version_coverage,
				block_diagram: r.block_diagram,
				front_panel: r.front_panel,
				block_count: r.blocks.length,
				section_count: index.blockOf.length
			};
			const shared = {
				...artifactReportContext(parent, "inspect_labview_artifact", r),
				unknowns: []
			};
			if (view.kind === "summary") return completeSummaryView(shared, view, facts, r.blocks.length);
			if (view.block !== undefined && view.collection !== "sections") return invalidAnalysisView("block filters only the sections collection.");
			const page = {
				...shared,
				kind: "labview-artifact",
				view,
				labview: facts
			};
			if (view.collection === "blocks") return ok({
				...page,
				...selectedViewPage(view.offset, selectViewRows(r.blocks, view, undefined, ({ identifier, sections }, source_index) => ({
					identifier,
					section_count: sections.length,
					source_index
				})))
			});
			const positions = view.block === undefined ? undefined : index.byBlock.get(view.block) ?? [];
			const selected = selectByteBoundedViewRows(positions ?? index.blockOf, view, {
				matches: undefined,
				project: (value, position) => {
					const source_index = positions === undefined ? position : value;
					const block_index = index.blockOf[source_index];
					const block = r.blocks[block_index];
					return {
						...block.sections[index.sectionOf[source_index]],
						block: block.identifier,
						block_index,
						source_index
					};
				}
			}, {
				parentEvidenceId: page.parent_evidence_id,
				envelope: {
					...page,
					items: [],
					coverage: PLACEHOLDER_COVERAGE
				},
				facet: "LabVIEW section"
			});
			if (!selected.ok) return selected;
			return ok({
				...page,
				...selectedViewPage(view.offset, selected.value)
			});
		});
	})))();
}

// dist/domain/analysisView/summarySchemas/labviewArtifactSummarySchema.js
var labviewArtifactSummaryViewResultSchema;
function init_labviewArtifactSummarySchema() {
	return (init_labviewArtifactSummarySchema = __esmMin((() => {
		init_analysisViewBase();
		init_labviewArtifactView();
		labviewArtifactSummaryViewResultSchema = producerSummarySchema("inspect_labview_artifact", labviewArtifactSummarySchema);
	})))();
}

export { init_labviewArtifactSummarySchema, init_labviewArtifactView, labviewArtifactPageContextSchema, labviewArtifactSummaryViewResultSchema, labviewArtifactViewItemsSchema, labviewArtifactViewRequestSchema, projectLabviewArtifactView };