import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { artifactSummaryView, init_analysisViewBase, producerSummarySchema } from "./analysisViewBase-BjftrRzU.js";
import { z } from "zod";
import { createSummaryReportProjector, init_analysisViewParent } from "./analysisViewParent-Bxor3Mwo.js";
import { debPackageSchema, init_debPackage } from "./tarFormat-yERF7TY-.js";

// dist/domain/analysisView/debPackageView.js
var debPackageSummarySchema, projectDebPackageView;
function init_debPackageView() {
	return (init_debPackageView = __esmMin((() => {
		init_analysisViewBase();
		init_debPackage();
		init_analysisViewParent();
		debPackageSummarySchema = debPackageSchema.pick({
			artifact: true,
			ar: true,
			coverage: true
		}).extend({
			package: z.string().min(1).nullable(),
			version: z.string().min(1).nullable(),
			architecture: z.string().min(1).nullable(),
			relationship_group_count: z.int().nonnegative(),
			maintainer_script_count: z.int().nonnegative(),
			data_entry_count: z.int().nonnegative(),
			issue_count: z.int().nonnegative(),
			limitation_count: z.int().nonnegative()
		});
		projectDebPackageView = createSummaryReportProjector(debPackageSchema, "Debian package Evidence supports the summary view.", (parent, view, report) => {
			const summary = {
				artifact: report.artifact,
				ar: report.ar,
				coverage: report.coverage,
				package: report.control?.package ?? null,
				version: report.control?.version?.raw ?? null,
				architecture: report.control?.architecture ?? null,
				relationship_group_count: report.control === null ? 0 : Object.values(report.control.relationships).reduce((total, groups) => total + (groups?.length ?? 0), 0),
				maintainer_script_count: report.control?.maintainer_scripts.length ?? 0,
				data_entry_count: report.data_entries.length,
				issue_count: report.issues.length,
				limitation_count: report.limitations.length
			};
			return artifactSummaryView(parent, view, {
				operation: "inspect_deb_package",
				summary,
				examined: summary.data_entry_count,
				reportLimitations: report.limitations
			});
		});
	})))();
}

// dist/domain/analysisView/summarySchemas/debPackageSummarySchema.js
var debPackageSummaryViewResultSchema;
function init_debPackageSummarySchema() {
	return (init_debPackageSummarySchema = __esmMin((() => {
		init_analysisViewBase();
		init_debPackageView();
		debPackageSummaryViewResultSchema = producerSummarySchema("inspect_deb_package", debPackageSummarySchema);
	})))();
}

export { debPackageSummaryViewResultSchema, init_debPackageSummarySchema, init_debPackageView, projectDebPackageView };