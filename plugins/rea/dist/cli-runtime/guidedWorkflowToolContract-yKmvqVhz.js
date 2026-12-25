import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { z } from "zod";
import { NON_BLANK_MESSAGE, NON_BLANK_PATTERN, init_schemaAnnotations, init_stringPatterns, presentObjectRoot } from "./cliOutput-BEhRRYpR.js";
import { init_toolEffects, toolContractMetadata, toolEffects } from "./toolEffects-DgJN0Jho.js";

// dist/contracts/guidedWorkflowSchemas.js
var guidedWorkflowsInputSchema, guidedWorkflowItemSchema, guidedWorkflowsOutputSchema;
function init_guidedWorkflowSchemas() {
	return (init_guidedWorkflowSchemas = __esmMin((() => {
		init_schemaAnnotations();
		init_stringPatterns();
		guidedWorkflowsInputSchema = z.discriminatedUnion("action", [z.strictObject({ action: z.literal("list") }), z.strictObject({
			action: z.literal("render"),
			workflow_id: z.string().regex(NON_BLANK_PATTERN, NON_BLANK_MESSAGE).describe("Exact guided workflow identifier from the list result"),
			arguments: z.record(z.string(), z.string()).optional().describe("Caller-supplied string values for the selected workflow")
		})]);
		guidedWorkflowItemSchema = z.strictObject({
			workflow_id: z.string(),
			description: z.string(),
			arguments: z.array(z.strictObject({
				name: z.string(),
				description: z.string(),
				required: z.boolean()
			}))
		});
		guidedWorkflowsOutputSchema = presentObjectRoot(z.discriminatedUnion("action", [z.strictObject({
			action: z.literal("list"),
			workflows: z.array(guidedWorkflowItemSchema)
		}), z.strictObject({
			action: z.literal("render"),
			workflow_id: z.string(),
			rendered_prompt: z.string()
		})]));
	})))();
}

// dist/contracts/guidedWorkflowToolContract.js
var GUIDED_WORKFLOWS_TOOL_CONTRACT;
function init_guidedWorkflowToolContract() {
	return (init_guidedWorkflowToolContract = __esmMin((() => {
		init_toolEffects();
		init_guidedWorkflowSchemas();
		GUIDED_WORKFLOWS_TOOL_CONTRACT = {
			name: "guided_workflows",
			cli: true,
			...toolContractMetadata("guided_workflows", toolEffects()),
			description: "List or render REA's existing guided workflows. Rendering returns guidance only; it does not inspect targets, start analysis, or change session state.",
			kind: "application",
			inputSchema: guidedWorkflowsInputSchema,
			outputSchema: guidedWorkflowsOutputSchema,
			examples: [{
				title: "List the available guided workflows",
				input: { action: "list" }
			}, {
				title: "Render feature investigation guidance",
				input: {
					action: "render",
					workflow_id: "investigate_feature",
					arguments: { feature: "offline search" }
				}
			}]
		};
	})))();
}

export { GUIDED_WORKFLOWS_TOOL_CONTRACT, guidedWorkflowsInputSchema, init_guidedWorkflowSchemas, init_guidedWorkflowToolContract };