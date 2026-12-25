import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { init_result, ok } from "./cliBuiltinArguments-0yBMiUKC.js";
import { completeSummaryView, init_analysisViewBase, init_viewParentIdentity, producerSummarySchema, viewParentIdentity } from "./analysisViewBase-BjftrRzU.js";
import { z } from "zod";
import { init_analysisViewErrors, invalidAnalysisViewSubject } from "./analysisViewErrors-CSxe6oNc.js";
import { init_byteBoundedViewRows, init_selectViewRows, matchingViewFields, pickFields, selectViewPageWithSingleRowFallback } from "./byteBoundedViewRows-CmVxU_lo.js";
import { createReportProjector, init_analysisViewParent } from "./analysisViewParent-Bxor3Mwo.js";
import { createSummaryTextBound, init_analysisViewText } from "./analysisViewText-ChzCBdBL.js";
import { desktopApplicationSchema, desktopCandidateSchema, desktopComponentSchema, desktopCoverageSchema, desktopDeferredProbeSchema, desktopFamilySchema, desktopFileSchema, desktopOmissionSchema, desktopProbeSchema, init_desktopApplication } from "./desktopApplication-Bj2HN1Hy.js";

// dist/domain/analysisView/desktopApplicationView.js
var DIAGNOSTIC_PREVIEW_FILES, DIAGNOSTIC_PREVIEW_UNITS, page, desktopViewRequestSchema, desktopViewItemsSchema, desktopSummarySchema, projectDesktopApplicationView;
function init_desktopApplicationView() {
	return (init_desktopApplicationView = __esmMin((() => {
		init_analysisViewBase();
		init_result();
		init_viewParentIdentity();
		init_desktopApplication();
		init_analysisViewErrors();
		init_analysisViewParent();
		init_analysisViewText();
		init_selectViewRows();
		init_byteBoundedViewRows();
		DIAGNOSTIC_PREVIEW_FILES = 2;
		DIAGNOSTIC_PREVIEW_UNITS = 256;
		page = {
			kind: z.literal("desktop-application"),
			offset: z.number().int().nonnegative().default(0),
			limit: z.number().int().positive().default(64)
		};
		desktopViewRequestSchema = z.discriminatedUnion("collection", [
			z.strictObject({
				...page,
				collection: z.literal("files"),
				paths: z.array(z.string()).optional(),
				file_ids: z.array(desktopFileSchema.shape.file_id).optional(),
				has_issues: z.boolean().optional(),
				fields: z.array(desktopFileSchema.keyof()).optional()
			}),
			z.strictObject({
				...page,
				collection: z.literal("candidates"),
				families: z.array(desktopFamilySchema).optional(),
				fields: z.array(desktopCandidateSchema.keyof()).optional()
			}),
			z.strictObject({
				...page,
				collection: z.literal("omissions"),
				paths: z.array(z.string()).optional(),
				omission_ids: z.array(desktopOmissionSchema.shape.omission_id).optional(),
				fields: z.array(desktopOmissionSchema.keyof()).optional()
			}),
			z.strictObject({
				...page,
				collection: z.literal("components"),
				fields: z.array(desktopComponentSchema.keyof()).optional()
			}),
			z.strictObject({
				...page,
				collection: z.literal("next_probes"),
				fields: z.array(desktopProbeSchema.keyof()).optional()
			})
		]);
		desktopViewItemsSchema = z.array(z.union([
			desktopFileSchema.partial(),
			desktopOmissionSchema.partial(),
			desktopCandidateSchema.partial(),
			desktopComponentSchema.partial(),
			desktopProbeSchema.partial()
		]));
		desktopSummarySchema = z.strictObject({
			root: desktopApplicationSchema.shape.root,
			source_coverage: desktopCoverageSchema,
			available_counts: z.strictObject({
				files: z.number().int().nonnegative(),
				omissions: z.number().int().nonnegative(),
				candidates: z.number().int().nonnegative(),
				components: z.number().int().nonnegative(),
				next_probes: z.number().int().nonnegative()
			}),
			probe_issues: z.strictObject({
				file_count: z.number().int().nonnegative(),
				issue_count: z.number().int().nonnegative(),
				preview: z.array(z.strictObject({
					file_id: desktopFileSchema.shape.file_id,
					path_preview: z.string(),
					read_status: desktopFileSchema.shape.read_status,
					issue_count: z.number().int().positive(),
					first_issue_preview: z.string(),
					text_truncated: z.boolean()
				})).max(DIAGNOSTIC_PREVIEW_FILES),
				preview_truncated: z.boolean().describe("More retained files have probe issues than fit in the preview.")
			}),
			candidates: z.array(desktopCandidateSchema.omit({ basis_file_ids: true }).extend({
				basis_file_count: z.number().int().positive(),
				basis_path_preview: z.array(z.string())
			})),
			components: z.array(desktopComponentSchema.omit({ basis_file_ids: true }).extend({
				basis_file_count: z.number().int().positive(),
				basis_path_preview: z.array(z.string())
			})),
			next_probe_groups: z.array(z.strictObject({
				operation: desktopProbeSchema.shape.operation,
				count: z.number().int().positive(),
				example: desktopProbeSchema
			})),
			deferred_probes: z.array(desktopDeferredProbeSchema)
		});
		projectDesktopApplicationView = createReportProjector(desktopApplicationSchema, ["summary", "desktop-application"], "Desktop directory Evidence supports summary and desktop-application views.", (parent, view, report) => {
			const target = parent.subject?.identity;
			const unobserved = target?.kind === "unknown" && target.reason === "not-observed";
			const legacySnapshot = (target?.kind === "directory" || target?.kind === "file" && target.format === "directory") && target.sha256 === report.root.snapshot_sha256;
			if (!unobserved && !legacySnapshot) return invalidAnalysisViewSubject("Parent must identify the same examined directory snapshot.");
			const shared = {
				...viewParentIdentity(parent, "inspect_desktop_application"),
				artifact: {
					path: report.root.path,
					sha256: report.root.snapshot_sha256
				},
				limitations: [...new Set([...parent.limitations, ...report.limitations])],
				unknowns: ["Runtime behavior and unread bytes remain unknown.", ...report.coverage.status === "partial" ? ["Source inspection is partial; an exhausted page does not establish absence."] : []]
			};
			if (view.kind === "summary") {
				const byId = new Map();
				const probeIssues = {
					file_count: 0,
					issue_count: 0,
					preview: [],
					preview_truncated: false
				};
				for (const file of report.files) {
					byId.set(file.file_id, file.path);
					const firstIssue = file.issues[0];
					if (firstIssue === undefined) continue;
					probeIssues.file_count++;
					probeIssues.issue_count += file.issues.length;
					if (probeIssues.preview.length === DIAGNOSTIC_PREVIEW_FILES) continue;
					const text = createSummaryTextBound(DIAGNOSTIC_PREVIEW_UNITS);
					probeIssues.preview.push({
						file_id: file.file_id,
						path_preview: text.clip(file.path),
						read_status: file.read_status,
						issue_count: file.issues.length,
						first_issue_preview: text.clip(firstIssue),
						text_truncated: text.truncated
					});
				}
				probeIssues.preview_truncated = probeIssues.file_count > probeIssues.preview.length;
				const summarizeBasis = (row) => {
					const { basis_file_ids, ...value } = row;
					return {
						...value,
						basis_file_count: basis_file_ids.length,
						basis_path_preview: basis_file_ids.slice(0, 2).map((id) => byId.get(id) ?? id)
					};
				};
				const groups = new Map();
				for (const probe of report.next_probes) {
					const group = groups.get(probe.operation);
					if (group === undefined) groups.set(probe.operation, {
						operation: probe.operation,
						count: 1,
						example: probe
					});
					else group.count++;
				}
				return completeSummaryView(shared, view, {
					root: report.root,
					source_coverage: report.coverage,
					available_counts: {
						files: report.files.length,
						omissions: report.omissions.length,
						candidates: report.candidates.length,
						components: report.components.length,
						next_probes: report.next_probes.length
					},
					probe_issues: probeIssues,
					candidates: report.candidates.map(summarizeBasis),
					components: report.components.map(summarizeBasis),
					next_probe_groups: [...groups.values()],
					deferred_probes: report.deferred_probes
				}, report.files.length);
			}
			const rows = report[view.collection];
			const fileView = view.collection === "files" ? view : undefined;
			const omissionView = view.collection === "omissions" ? view : undefined;
			const byField = matchingViewFields([
				["path", fileView?.paths ?? omissionView?.paths],
				["file_id", fileView?.file_ids],
				["omission_id", omissionView?.omission_ids],
				["family", view.collection === "candidates" ? view.families : undefined]
			]);
			const hasIssues = fileView?.has_issues;
			const matches = hasIssues === undefined ? byField : (row) => (byField?.(row) ?? true) && "issues" in row && row.issues.length > 0 === hasIssues;
			const idField = {
				files: "file_id",
				omissions: "omission_id",
				candidates: "candidate_id",
				components: "component_id",
				next_probes: "probe_id"
			}[view.collection];
			const fields = view.fields === undefined ? undefined : new Set([idField, ...view.fields]);
			const context = {
				...shared,
				kind: view.kind,
				view,
				source_coverage: report.coverage
			};
			const page = selectViewPageWithSingleRowFallback(rows, view, {
				matches,
				project: (row) => fields === undefined ? row : pickFields(row, fields)
			}, context, `desktop application ${view.collection}`);
			return ok({
				...context,
				items: desktopViewItemsSchema.parse(page.items),
				coverage: page.coverage
			});
		});
	})))();
}

// dist/domain/analysisView/summarySchemas/desktopApplicationSummarySchema.js
var desktopApplicationSummaryViewResultSchema;
function init_desktopApplicationSummarySchema() {
	return (init_desktopApplicationSummarySchema = __esmMin((() => {
		init_analysisViewBase();
		init_desktopApplicationView();
		desktopApplicationSummaryViewResultSchema = producerSummarySchema("inspect_desktop_application", desktopSummarySchema);
	})))();
}

export { desktopApplicationSummaryViewResultSchema, desktopViewItemsSchema, desktopViewRequestSchema, init_desktopApplicationSummarySchema, init_desktopApplicationView, projectDesktopApplicationView };