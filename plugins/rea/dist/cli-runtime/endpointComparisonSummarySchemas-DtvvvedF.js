import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { z } from "zod";
import { init_analysisViewBase, summaryViewResultBase, viewResultBaseFields } from "./analysisViewBase-BjftrRzU.js";
import { endpointComparisonViewContextSchema, endpointComparisonViewItemsSchema, endpointComparisonViewRequestSchema, init_endpointComparisonView } from "./endpointComparisonView-nT8MgMaO.js";

// dist/domain/analysisView/summarySchemas/endpointComparisonSummarySchemas.js
var endpointComparisonSummaryViewResultSchema, endpointComparisonPageViewResultSchema;
function init_endpointComparisonSummarySchemas() {
	return (init_endpointComparisonSummarySchemas = __esmMin((() => {
		init_analysisViewBase();
		init_endpointComparisonView();
		endpointComparisonSummaryViewResultSchema = z.strictObject({
			...summaryViewResultBase,
			artifact: z.null(),
			parent_operation: z.literal("compare_static_and_observed_endpoints"),
			summary: endpointComparisonViewContextSchema
		});
		endpointComparisonPageViewResultSchema = z.strictObject({
			...viewResultBaseFields,
			...endpointComparisonViewContextSchema.shape,
			kind: z.literal("endpoint-comparison"),
			artifact: z.null(),
			parent_operation: z.literal("compare_static_and_observed_endpoints"),
			view: endpointComparisonViewRequestSchema,
			items: endpointComparisonViewItemsSchema
		});
	})))();
}

export { endpointComparisonPageViewResultSchema, endpointComparisonSummaryViewResultSchema, init_endpointComparisonSummarySchemas };