import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { z } from "zod";
import { absoluteLocalPathStringSchema, artifactReportSourceSchema, coverageStatusSchema, init_artifactReportSource, init_coverage, init_localPath, init_parameterBudget, parameterBudgetLimitFor, parameterBudgetSchema } from "./cliOutput-BEhRRYpR.js";
import { artifactSummaryView, init_analysisViewBase, producerSummarySchema } from "./analysisViewBase-BjftrRzU.js";
import { createSummaryReportProjector, init_analysisViewParent } from "./analysisViewParent-Bxor3Mwo.js";

// dist/domain/nuget/nupkg.js
var NUGET_NUPKG_FORMAT, uint, MAX_INSPECT_NUGET_NUPKG_FILE_BYTES, MAX_INSPECT_NUGET_NUPKG_ENTRIES, MAX_INSPECT_NUGET_NUPKG_NUSPEC_BYTES, NUGET_NUPKG_BUDGETS, nugetNupkgBudgetLimit, NUGET_NUPKG_FOLDER_ROLES, NUGET_NUPKG_ENTRY_ROLES, FOLDER_ROLES, nugetNupkgLogicalPath, nugetNupkgEntryRole, inspectNugetNupkgInputSchema, nullableText, dependencySchema, dependencyGroupSchema, contentSchema, nugetNupkgSchema;
function init_nupkg() {
	return (init_nupkg = __esmMin((() => {
		init_parameterBudget();
		init_artifactReportSource();
		init_localPath();
		init_coverage();
		NUGET_NUPKG_FORMAT = "nuget-nupkg";
		uint = z.number().int().min(0).max(0xffffffff);
		MAX_INSPECT_NUGET_NUPKG_FILE_BYTES = 536870912;
		MAX_INSPECT_NUGET_NUPKG_ENTRIES = 65536;
		MAX_INSPECT_NUGET_NUPKG_NUSPEC_BYTES = 16 * 1024 * 1024;
		NUGET_NUPKG_BUDGETS = {
			max_file_bytes: {
				unit: "bytes",
				minimum: 16,
				maximum: MAX_INSPECT_NUGET_NUPKG_FILE_BYTES,
				default_value: 256 * 1024 * 1024
			},
			max_entries: {
				unit: "count",
				minimum: 1,
				maximum: MAX_INSPECT_NUGET_NUPKG_ENTRIES,
				default_value: 4096
			},
			max_nuspec_bytes: {
				unit: "bytes",
				minimum: 1,
				maximum: MAX_INSPECT_NUGET_NUPKG_NUSPEC_BYTES,
				default_value: 1024 * 1024
			}
		};
		nugetNupkgBudgetLimit = parameterBudgetLimitFor(NUGET_NUPKG_BUDGETS);
		NUGET_NUPKG_FOLDER_ROLES = [
			"lib",
			"ref",
			"runtimes",
			"native",
			"analyzers",
			"build",
			"buildTransitive",
			"buildMultiTargeting",
			"content",
			"contentFiles",
			"tools"
		];
		NUGET_NUPKG_ENTRY_ROLES = [
			...NUGET_NUPKG_FOLDER_ROLES,
			"nuspec",
			"opc",
			"unknown"
		];
		FOLDER_ROLES = new Map(NUGET_NUPKG_FOLDER_ROLES.map((role) => [role.toLowerCase(), role]));
		nugetNupkgLogicalPath = (name) => name.replaceAll("\\", "/").replace(/^(?:\.\/)+/u, "");
		nugetNupkgEntryRole = (name) => {
			const logical = nugetNupkgLogicalPath(name);
			const lower = logical.toLowerCase();
			if (lower === "[content_types].xml" || lower.startsWith("_rels/") || lower.startsWith("package/") || lower.endsWith(".rels")) return "opc";
			const slash = lower.indexOf("/");
			if (slash === -1) return lower.endsWith(".nuspec") ? "nuspec" : "unknown";
			return FOLDER_ROLES.get(lower.slice(0, slash)) ?? "unknown";
		};
		inspectNugetNupkgInputSchema = z.strictObject({
			path: absoluteLocalPathStringSchema.describe("Absolute filesystem path to a NuGet .nupkg package"),
			max_file_bytes: parameterBudgetSchema(NUGET_NUPKG_BUDGETS.max_file_bytes).describe(`Maximum stable artifact bytes to read (default ${String(NUGET_NUPKG_BUDGETS.max_file_bytes.default_value)})`),
			max_entries: parameterBudgetSchema(NUGET_NUPKG_BUDGETS.max_entries).describe("Maximum ZIP entries to inventory; exceeding the budget fails without partial success"),
			max_nuspec_bytes: parameterBudgetSchema(NUGET_NUPKG_BUDGETS.max_nuspec_bytes).describe("Maximum expanded bytes to decode for the .nuspec and the OPC _rels/.rels member; exceeding the budget fails without partial success")
		});
		nullableText = z.string().min(1).nullable();
		dependencySchema = z.strictObject({
			id: nullableText,
			version: nullableText,
			include: nullableText,
			exclude: nullableText
		});
		dependencyGroupSchema = z.strictObject({
			target_framework: nullableText,
			dependencies: z.array(dependencySchema)
		});
		contentSchema = z.strictObject({
			/** ZIP member name as stored in the archive. */
			name: z.string().min(1),
			/** Name with separators normalized and leading `./` removed; drives role and lookup. */
			path: z.string().min(1),
			uncompressed_size: z.number().int().nonnegative().nullable(),
			compressed_size: z.number().int().nonnegative().nullable(),
			role: z.enum(NUGET_NUPKG_ENTRY_ROLES),
			encrypted: z.boolean()
		});
		nugetNupkgSchema = z.strictObject({
			artifact: artifactReportSourceSchema(uint),
			identity: z.strictObject({
				id: nullableText,
				version: nullableText,
				authors: nullableText,
				description: nullableText,
				development_dependency: z.boolean().nullable()
			}).nullable(),
			license: z.strictObject({
				type: z.enum(["expression", "file"]).nullable(),
				value: nullableText
			}).nullable(),
			repository: z.strictObject({
				type: nullableText,
				url: nullableText,
				url_credentials_redacted: z.boolean(),
				commit: nullableText,
				branch: nullableText
			}).nullable(),
			dependency_groups: z.array(dependencyGroupSchema),
			contents: z.array(contentSchema),
			nuspec: z.strictObject({
				path: z.string().min(1),
				bytes: uint.nullable().describe("Decoded manifest bytes; null when the member was not extracted"),
				source: z.enum(["opc-relationship", "root-nuspec"])
			}).nullable(),
			coverage: z.strictObject({
				status: coverageStatusSchema,
				entries: uint,
				examined_nuspec_bytes: uint
			}),
			limitations: z.array(z.string().min(1)).min(1)
		});
	})))();
}

// dist/domain/analysisView/nugetNupkgView.js
var nugetNupkgSummarySchema, projectNugetNupkgView;
function init_nugetNupkgView() {
	return (init_nugetNupkgView = __esmMin((() => {
		init_analysisViewBase();
		init_nupkg();
		init_analysisViewParent();
		nugetNupkgSummarySchema = nugetNupkgSchema.pick({
			artifact: true,
			identity: true,
			license: true,
			repository: true,
			nuspec: true,
			coverage: true
		}).extend({
			dependency_group_count: z.int().nonnegative(),
			dependency_count: z.int().nonnegative(),
			content_count: z.int().nonnegative(),
			limitation_count: z.int().nonnegative()
		});
		projectNugetNupkgView = createSummaryReportProjector(nugetNupkgSchema, "NuGet package Evidence supports the summary view.", (parent, view, report) => {
			const summary = {
				artifact: report.artifact,
				identity: report.identity,
				license: report.license,
				repository: report.repository,
				nuspec: report.nuspec,
				coverage: report.coverage,
				dependency_group_count: report.dependency_groups.length,
				dependency_count: report.dependency_groups.reduce((total, group) => total + group.dependencies.length, 0),
				content_count: report.contents.length,
				limitation_count: report.limitations.length
			};
			return artifactSummaryView(parent, view, {
				operation: "inspect_nuget_nupkg",
				summary,
				examined: summary.content_count,
				reportLimitations: report.limitations
			});
		});
	})))();
}

// dist/domain/analysisView/summarySchemas/nugetNupkgSummarySchema.js
var nugetNupkgSummaryViewResultSchema;
function init_nugetNupkgSummarySchema() {
	return (init_nugetNupkgSummarySchema = __esmMin((() => {
		init_analysisViewBase();
		init_nugetNupkgView();
		nugetNupkgSummaryViewResultSchema = producerSummarySchema("inspect_nuget_nupkg", nugetNupkgSummarySchema);
	})))();
}

export { NUGET_NUPKG_BUDGETS, NUGET_NUPKG_FORMAT, init_nugetNupkgSummarySchema, init_nugetNupkgView, init_nupkg, inspectNugetNupkgInputSchema, nugetNupkgBudgetLimit, nugetNupkgEntryRole, nugetNupkgLogicalPath, nugetNupkgSchema, nugetNupkgSummaryViewResultSchema, projectNugetNupkgView };