import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { z } from "zod";
import { digestSchema, init_digests, init_jsonValue, jsonObjectSchema } from "./cliOutput-BEhRRYpR.js";
import { init_analysisViewBase, summaryViewResultBase } from "./analysisViewBase-BjftrRzU.js";
import { init_javascriptSourceSelection, javaScriptSourceSelectionSchema } from "./javascriptSourceSelection-D1zuogXr.js";

// dist/domain/analysisView/summarySchemas/javascriptApplicationSummarySchema.js
var javascriptSummarySchema, javascriptApplicationSummaryViewResultSchema;
function init_javascriptApplicationSummarySchema() {
	return (init_javascriptApplicationSummarySchema = __esmMin((() => {
		init_digests();
		init_javascriptSourceSelection();
		init_jsonValue();
		init_analysisViewBase();
		javascriptSummarySchema = z.strictObject({
			input_path: z.string().min(1),
			format: z.enum(["asar", "directory"]),
			root_artifact_sha256: digestSchema,
			source_selection: javaScriptSourceSelectionSchema.exactOptional(),
			statistics: jsonObjectSchema,
			electron: jsonObjectSchema,
			coverage: jsonObjectSchema,
			limitation_count: z.int().nonnegative()
		});
		javascriptApplicationSummaryViewResultSchema = z.strictObject({
			...summaryViewResultBase,
			summary: javascriptSummarySchema,
			parent_operation: z.literal("analyze_javascript_application")
		});
	})))();
}

export { init_javascriptApplicationSummarySchema, javascriptApplicationSummaryViewResultSchema };