import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { z } from "zod";
import { digestSchema, init_digests, prefixedDigestSchema } from "./cliOutput-BEhRRYpR.js";
import { init_result, ok } from "./cliBuiltinArguments-0yBMiUKC.js";
import { init_canonicalOrdering, uniqueSorted } from "./canonicalOrdering-CSAABkw8.js";
import { evidenceSubjectTarget, init_evidence } from "./evidence-DV6bNxTV.js";
import { init_analysisViewErrors, invalidAnalysisViewSubject } from "./analysisViewErrors-CSxe6oNc.js";
import { init_analysisViewShape, summaryViewSchema } from "./analysisViewShape-CFFKelmr.js";

// dist/domain/analysisView/viewParentIdentity.js
var viewParentIdentity;
function init_viewParentIdentity() {
	return (init_viewParentIdentity = __esmMin((() => {
		viewParentIdentity = (parent, operation) => ({
			parent_evidence_id: parent.evidenceId,
			parent_operation: operation,
			parent_digest: parent.evidenceId.slice(3)
		});
	})))();
}

// dist/domain/analysisView/analysisViewCoverage.js
var analysisViewCoverageSchema, unavailableViewCoverageSchema, nullableCollectionViewCoverageSchema, unavailableViewCoverage, completeWithinViewCoverage, pageViewCoverage, selectedViewPage, byteBoundedItemsPage, ANALYSIS_VIEW_MESSAGE_BYTE_LIMIT, messageWireBytes, boundedViewMessages, boundedViewLimitations, artifactReportContext;
function init_analysisViewCoverage() {
	return (init_analysisViewCoverage = __esmMin((() => {
		init_viewParentIdentity();
		init_canonicalOrdering();
		analysisViewCoverageSchema = z.strictObject({
			status: z.enum([
				"complete-within-view",
				"page",
				"empty"
			]),
			examined: z.int().nonnegative(),
			total: z.int().nonnegative(),
			next_offset: z.int().nonnegative().nullable(),
			exhausted: z.boolean()
		});
		unavailableViewCoverageSchema = z.strictObject({
			status: z.literal("unavailable"),
			examined: z.literal(0),
			total: z.null(),
			next_offset: z.null(),
			exhausted: z.literal(false)
		});
		nullableCollectionViewCoverageSchema = z.discriminatedUnion("status", [analysisViewCoverageSchema, unavailableViewCoverageSchema]);
		unavailableViewCoverage = () => ({
			status: "unavailable",
			examined: 0,
			total: null,
			next_offset: null,
			exhausted: false
		});
		completeWithinViewCoverage = (returned) => ({
			status: "complete-within-view",
			examined: returned,
			total: returned,
			next_offset: null,
			exhausted: true
		});
		pageViewCoverage = (offset, examined, total) => {
			const exhausted = offset >= total || offset + examined >= total;
			return {
				status: examined === 0 ? "empty" : "page",
				examined,
				total,
				next_offset: exhausted ? null : offset + examined,
				exhausted
			};
		};
		selectedViewPage = (offset, { rows, total }) => ({
			items: rows,
			coverage: pageViewCoverage(offset, rows.length, total)
		});
		byteBoundedItemsPage = (context, page) => {
			const { items, coverage } = selectedViewPage(context.view.offset, page);
			return {
				...context,
				items,
				byte_limited: page.byte_limited,
				coverage
			};
		};
		ANALYSIS_VIEW_MESSAGE_BYTE_LIMIT = 256 * 1024;
		messageWireBytes = (value) => (value.length * 18 + 6) * 3;
		boundedViewMessages = (values, parentEvidenceId, field, required = []) => {
			const priority = uniqueSorted(required);
			const unique = uniqueSorted([...priority, ...values]);
			const notice = (omitted) => `${String(omitted)} additional ${field} omitted from this view; consult source parent Evidence ${parentEvidenceId} for the complete list (the caller-supplied record, or its retaining session).`;
			const totalBytes = unique.reduce((total, value) => total + messageWireBytes(value), 0);
			if (totalBytes <= 262144) return unique;
			let remaining = ANALYSIS_VIEW_MESSAGE_BYTE_LIMIT - messageWireBytes(notice(unique.length));
			const retained = new Set();
			for (const value of [...priority, ...unique]) {
				if (retained.has(value)) continue;
				const bytes = messageWireBytes(value);
				if (bytes > remaining) continue;
				retained.add(value);
				remaining -= bytes;
			}
			const omitted = unique.length - retained.size;
			return omitted === 0 ? unique : [...uniqueSorted([...retained]), notice(omitted)];
		};
		boundedViewLimitations = (parent, reportLimitations, required) => boundedViewMessages(reportLimitations === undefined ? parent.limitations : [...parent.limitations, ...reportLimitations], parent.evidenceId, "limitations", required);
		artifactReportContext = (parent, operation, report) => ({
			...viewParentIdentity(parent, operation),
			artifact: {
				path: report.artifact.path,
				sha256: report.artifact.sha256
			},
			limitations: boundedViewLimitations(parent, report.limitations)
		});
	})))();
}

// dist/domain/analysisView/analysisViewBase.js
var artifactSchema, viewResultBaseFields, summaryViewResultBase, producerSummarySchema, viewPageVariants, subjectContext, completeSummaryView, selectedReportView, artifactSummaryViewFields, artifactSummaryView;
function init_analysisViewBase() {
	return (init_analysisViewBase = __esmMin((() => {
		init_evidence();
		init_analysisViewErrors();
		init_result();
		init_digests();
		init_analysisViewCoverage();
		init_analysisViewShape();
		init_viewParentIdentity();
		artifactSchema = z.strictObject({
			path: z.string().describe("Selected artifact path, or the canonical resource root when resource-only Evidence has no executable subject."),
			sha256: digestSchema.nullable()
		});
		viewResultBaseFields = {
			parent_evidence_id: prefixedDigestSchema("ev"),
			parent_digest: digestSchema,
			view_digest: digestSchema,
			artifact: artifactSchema,
			coverage: analysisViewCoverageSchema,
			limitations: z.array(z.string()),
			unknowns: z.array(z.string())
		};
		summaryViewResultBase = {
			kind: z.literal("summary"),
			view: summaryViewSchema,
			...viewResultBaseFields
		};
		producerSummarySchema = (operation, summary) => z.strictObject({
			...summaryViewResultBase,
			parent_operation: z.literal(operation),
			summary
		});
		viewPageVariants = (kind, ...pages) => z.object({ kind }).passthrough().pipe(z.union(pages));
		subjectContext = (parent, operation, missingSubject) => {
			const subject = evidenceSubjectTarget(parent.subject);
			if (subject === undefined) return invalidAnalysisViewSubject(missingSubject);
			return ok({
				...viewParentIdentity(parent, operation),
				artifact: {
					path: subject.path,
					sha256: subject.sha256
				},
				limitations: boundedViewLimitations(parent)
			});
		};
		completeSummaryView = (context, view, summary, examined = 1) => ok({
			...context,
			kind: "summary",
			view,
			summary,
			coverage: completeWithinViewCoverage(examined)
		});
		selectedReportView = (context, view, details, page) => {
			const kind = view.kind;
			return ok({
				...context,
				kind,
				view,
				...details,
				...selectedViewPage(view.offset, page)
			});
		};
		artifactSummaryViewFields = (view, context, examined = 1) => ({
			kind: "summary",
			view,
			artifact: {
				path: context.artifact.path,
				sha256: context.artifact.sha256
			},
			summary: context,
			coverage: completeWithinViewCoverage(examined)
		});
		artifactSummaryView = (parent, view, options) => {
			const { artifact, ...fields } = artifactSummaryViewFields(view, options.summary, options.examined);
			return ok({
				...viewParentIdentity(parent, options.operation),
				artifact,
				limitations: boundedViewLimitations(parent, options.reportLimitations, options.requiredLimitations),
				unknowns: [],
				...fields
			});
		};
	})))();
}

export { analysisViewCoverageSchema, artifactReportContext, artifactSchema, artifactSummaryView, artifactSummaryViewFields, boundedViewLimitations, boundedViewMessages, byteBoundedItemsPage, completeSummaryView, completeWithinViewCoverage, init_analysisViewBase, init_analysisViewCoverage, init_viewParentIdentity, nullableCollectionViewCoverageSchema, pageViewCoverage, producerSummarySchema, selectedReportView, selectedViewPage, subjectContext, summaryViewResultBase, unavailableViewCoverage, viewPageVariants, viewParentIdentity, viewResultBaseFields };