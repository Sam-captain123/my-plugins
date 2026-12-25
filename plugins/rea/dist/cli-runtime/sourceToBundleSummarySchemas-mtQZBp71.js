import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { z } from "zod";
import { init_analysisViewBase, summaryViewResultBase, viewResultBaseFields } from "./analysisViewBase-BjftrRzU.js";
import { init_sourceToBundleView, sourceToBundleViewContextSchema, sourceToBundleViewItemsSchema, sourceToBundleViewRequestSchema } from "./endpointComparisonView-nT8MgMaO.js";

// dist/domain/analysisView/summarySchemas/sourceToBundleSummarySchemas.js
var sourceToBundleSummaryViewResultSchema, sourceToBundlePageViewResultSchema;
function init_sourceToBundleSummarySchemas() {
	return (init_sourceToBundleSummarySchemas = __esmMin((() => {
		init_analysisViewBase();
		init_sourceToBundleView();
		sourceToBundleSummaryViewResultSchema = z.strictObject({
			...summaryViewResultBase,
			artifact: z.null(),
			parent_operation: z.literal("compare_source_to_bundle"),
			summary: sourceToBundleViewContextSchema
		});
		sourceToBundlePageViewResultSchema = z.strictObject({
			...viewResultBaseFields,
			...sourceToBundleViewContextSchema.shape,
			kind: z.literal("source-to-bundle"),
			artifact: z.null(),
			parent_operation: z.literal("compare_source_to_bundle"),
			view: sourceToBundleViewRequestSchema,
			items: sourceToBundleViewItemsSchema
		});
	})))();
}

export { init_sourceToBundleSummarySchemas, sourceToBundlePageViewResultSchema, sourceToBundleSummaryViewResultSchema };