import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { artifactSummaryView, init_analysisViewBase, producerSummarySchema } from "./analysisViewBase-BjftrRzU.js";
import { z } from "zod";
import { createSummaryReportProjector, init_analysisViewParent } from "./analysisViewParent-Bxor3Mwo.js";
import { bamlDocumentSchema, init_baml } from "./baml-D3rDuJc8.js";
import { createSummaryTextBound, init_analysisViewText } from "./analysisViewText-ChzCBdBL.js";

// dist/domain/analysisView/bamlDocumentView.js
var SUMMARY_TEXT_UNITS, count, bamlDocumentSummarySchema, projectBamlDocumentView;
function init_bamlDocumentView() {
	return (init_bamlDocumentView = __esmMin((() => {
		init_analysisViewBase();
		init_baml();
		init_analysisViewText();
		init_analysisViewParent();
		SUMMARY_TEXT_UNITS = 200;
		count = z.int().nonnegative();
		bamlDocumentSummarySchema = bamlDocumentSchema.pick({
			artifact: true,
			format: true,
			known_types_source: true,
			class_name: true,
			coverage: true
		}).extend({
			root_type: z.string().nullable(),
			text_truncated: z.boolean(),
			assembly_count: count,
			type_count: count,
			element_count: count,
			named_element_count: count,
			keyed_element_count: count,
			connection_count: count,
			binding_count: count,
			resource_reference_count: count,
			limitation_count: count
		});
		projectBamlDocumentView = createSummaryReportProjector(bamlDocumentSchema, "BAML document Evidence supports the summary view.", (parent, view, report) => {
			const text = createSummaryTextBound(SUMMARY_TEXT_UNITS);
			const countPresent = (field) => report.elements.filter((row) => row[field] !== null).length;
			const summary = {
				artifact: report.artifact,
				format: report.format,
				known_types_source: report.known_types_source,
				class_name: text.clip(report.class_name),
				root_type: text.clip(report.elements[0]?.type ?? null),
				coverage: report.coverage,
				text_truncated: text.truncated,
				assembly_count: report.assemblies.length,
				type_count: report.types.length,
				element_count: report.elements.length,
				named_element_count: countPresent("name"),
				keyed_element_count: countPresent("key"),
				connection_count: countPresent("connection_id"),
				binding_count: report.bindings.length,
				resource_reference_count: report.resource_references.length,
				limitation_count: report.limitations.length
			};
			return artifactSummaryView(parent, view, {
				operation: "inspect_baml",
				summary,
				examined: summary.element_count,
				reportLimitations: report.limitations,
				requiredLimitations: text.truncationNotice(parent.evidenceId, "The class or root type name")
			});
		});
	})))();
}

// dist/domain/analysisView/summarySchemas/bamlDocumentSummarySchema.js
var bamlDocumentSummaryViewResultSchema;
function init_bamlDocumentSummarySchema() {
	return (init_bamlDocumentSummarySchema = __esmMin((() => {
		init_analysisViewBase();
		init_bamlDocumentView();
		bamlDocumentSummaryViewResultSchema = producerSummarySchema("inspect_baml", bamlDocumentSummarySchema);
	})))();
}

export { bamlDocumentSummaryViewResultSchema, init_bamlDocumentSummarySchema, init_bamlDocumentView, projectBamlDocumentView };