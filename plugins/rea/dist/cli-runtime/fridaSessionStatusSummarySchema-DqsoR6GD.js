import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { z } from "zod";
import { MAX_JSON_DEPTH, init_jsonValue } from "./cliOutput-BEhRRYpR.js";
import { err, init_result, ok } from "./cliBuiltinArguments-0yBMiUKC.js";
import { init_evidence, providerSchema } from "./evidence-DV6bNxTV.js";
import { artifactSchema, boundedViewMessages, completeWithinViewCoverage, init_analysisViewBase, init_analysisViewCoverage, summaryViewResultBase } from "./analysisViewBase-BjftrRzU.js";
import { analysisViewInputError, init_analysisViewErrors } from "./analysisViewErrors-CSxe6oNc.js";
import { createSummaryReportProjector, init_analysisViewParent } from "./analysisViewParent-Bxor3Mwo.js";

// dist/domain/fridaCapturePolicy.js
var FRIDA_CAPTURE_MAX_JSON_DEPTH, CAPTURE_POLICY_DESCRIPTION, sessionCapturePolicySchema, fridaCapturePolicySchema, fridaCapturePolicyInputSchema, resolveFridaCapturePolicy;
function init_fridaCapturePolicy() {
	return (init_fridaCapturePolicy = __esmMin((() => {
		init_jsonValue();
		FRIDA_CAPTURE_MAX_JSON_DEPTH = MAX_JSON_DEPTH - 8;
		CAPTURE_POLICY_DESCRIPTION = "Retention budgets selected before attaching or spawning, fixed for this session. Defaults: 16 MiB session, 4 KiB type, 32 KiB error text, 250000 JSON nodes and depth64. Session bytes include JSON/base64 expansion and capture metadata; a budget too small for one event retains no event. Raising these cannot recover already discarded observations or raise MCP/client delivery limits. Select larger budgets before a new explicitly chosen experiment; no REA restart is required.";
		sessionCapturePolicySchema = z.strictObject({
			session_bytes: z.int().positive().default(16 * 1024 * 1024),
			message_type_bytes: z.int().positive().default(4 * 1024),
			message_text_bytes: z.int().positive().default(32 * 1024),
			json_nodes: z.int().positive().default(25e4),
			json_depth: z.int().min(1).max(FRIDA_CAPTURE_MAX_JSON_DEPTH).default(64)
		}).describe(CAPTURE_POLICY_DESCRIPTION);
		fridaCapturePolicySchema = z.strictObject({
			session_bytes: sessionCapturePolicySchema.shape.session_bytes.removeDefault(),
			message_type_bytes: sessionCapturePolicySchema.shape.message_type_bytes.removeDefault(),
			message_text_bytes: sessionCapturePolicySchema.shape.message_text_bytes.removeDefault(),
			json_nodes: sessionCapturePolicySchema.shape.json_nodes.removeDefault(),
			json_depth: sessionCapturePolicySchema.shape.json_depth.removeDefault()
		}).describe("Retention budgets reported by the session owner. An omitted policy is unknown.");
		fridaCapturePolicyInputSchema = fridaCapturePolicySchema.partial().describe(CAPTURE_POLICY_DESCRIPTION);
		resolveFridaCapturePolicy = (input) => sessionCapturePolicySchema.safeParse(input);
	})))();
}

// dist/domain/fridaSessionStatus.js
var fridaSessionStatusInputSchema, fridaDetachmentSchema, fridaDetachmentOutput, fridaSessionObservationSchema, fridaSessionStatusSchema;
function init_fridaSessionStatus() {
	return (init_fridaSessionStatus = __esmMin((() => {
		init_fridaCapturePolicy();
		fridaSessionStatusInputSchema = z.strictObject({
			session_id: z.string().uuid(),
			detail: z.enum(["complete", "summary"]).optional()
		});
		fridaDetachmentSchema = z.strictObject({
			reason: z.string().min(1),
			crash_summary: z.string().optional()
		});
		fridaDetachmentOutput = (detachment) => detachment === undefined ? {} : { detachment: {
			reason: detachment.reason,
			...detachment.crashSummary === undefined ? {} : { crash_summary: detachment.crashSummary }
		} };
		fridaSessionObservationSchema = z.strictObject({
			capture_limits: fridaCapturePolicySchema.optional(),
			session_id: z.string().uuid(),
			device_id: z.string(),
			state: z.enum([
				"paused",
				"running",
				"detached"
			]),
			detachment: fridaDetachmentSchema.optional(),
			target: z.string(),
			pid: z.number().int().nonnegative(),
			mode: z.enum(["attach", "spawn"])
		});
		fridaSessionStatusSchema = fridaSessionObservationSchema.extend({
			scripts: z.array(z.strictObject({
				script_id: z.string().uuid(),
				name: z.string()
			})),
			messages: z.array(z.unknown()),
			messages_truncated: z.boolean()
		});
	})))();
}

// dist/domain/analysisView/fridaSessionStatusView.js
var fridaSessionStatusSummarySchema, fridaSessionStatusViewContext, projectFridaSessionStatusView;
function init_fridaSessionStatusView() {
	return (init_fridaSessionStatusView = __esmMin((() => {
		init_evidence();
		init_fridaSessionStatus();
		init_result();
		init_analysisViewParent();
		init_analysisViewCoverage();
		init_analysisViewErrors();
		fridaSessionStatusSummarySchema = fridaSessionStatusSchema.omit({ messages: true }).extend({ messages_retained: z.number().int().nonnegative() });
		fridaSessionStatusViewContext = {
			source_provider: providerSchema.nullable(),
			source_parameters: z.strictObject({ session_id: z.string().uuid() })
		};
		projectFridaSessionStatusView = createSummaryReportProjector(fridaSessionStatusSchema, "Frida session status supports summary views.", (parent, view, report) => {
			const parameters = fridaSessionStatusViewContext.source_parameters.safeParse(parent.parameters);
			if (!parameters.success || parameters.data.session_id !== report.session_id) return err(analysisViewInputError([{
				path: [
					"source",
					"parameters",
					"session_id"
				],
				reason: "invalid_value",
				message: "The Frida status must identify the session selected by its source parameters."
			}]));
			const { messages, ...status } = report;
			return ok({
				kind: "summary",
				view,
				parent_evidence_id: parent.evidenceId,
				parent_digest: parent.evidenceId.slice(3),
				parent_operation: "frida_session_status",
				artifact: null,
				source_provider: parent.provider ?? null,
				source_parameters: parameters.data,
				summary: {
					...status,
					messages_retained: messages.length
				},
				coverage: completeWithinViewCoverage(1),
				limitations: boundedViewMessages([...parent.limitations, `Message payloads remain in complete parent Evidence ${parent.evidenceId}; export_evidence_bundle preserves them.`], parent.evidenceId, "limitations"),
				unknowns: ["This is a captured session observation; querying retained Evidence does not refresh live state or establish target process identity after exit or reuse.", "messages_retained counts queued messages, not all target events. messages_truncated preserves the provider's capture limitation; payload meanings and global event coverage are unknown."]
			});
		});
	})))();
}

// dist/domain/analysisView/summarySchemas/fridaSessionStatusSummarySchema.js
var fridaSessionStatusSummaryViewResultSchema;
function init_fridaSessionStatusSummarySchema() {
	return (init_fridaSessionStatusSummarySchema = __esmMin((() => {
		init_analysisViewBase();
		init_fridaSessionStatusView();
		fridaSessionStatusSummaryViewResultSchema = z.strictObject({
			...summaryViewResultBase,
			...fridaSessionStatusViewContext,
			parent_operation: z.literal("frida_session_status"),
			artifact: artifactSchema.nullable(),
			summary: fridaSessionStatusSummarySchema
		});
	})))();
}

export { FRIDA_CAPTURE_MAX_JSON_DEPTH, fridaCapturePolicyInputSchema, fridaCapturePolicySchema, fridaDetachmentOutput, fridaSessionObservationSchema, fridaSessionStatusInputSchema, fridaSessionStatusSchema, fridaSessionStatusSummaryViewResultSchema, init_fridaCapturePolicy, init_fridaSessionStatus, init_fridaSessionStatusSummarySchema, init_fridaSessionStatusView, projectFridaSessionStatusView, resolveFridaCapturePolicy };