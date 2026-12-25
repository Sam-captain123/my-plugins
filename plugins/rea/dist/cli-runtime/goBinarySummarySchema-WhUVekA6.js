import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { z } from "zod";
import { init_result, ok } from "./cliBuiltinArguments-0yBMiUKC.js";
import { artifactReportContext, boundedViewMessages, completeSummaryView, init_analysisViewBase, init_analysisViewCoverage, summaryViewResultBase, unavailableViewCoverage } from "./analysisViewBase-BjftrRzU.js";
import { analysisViewPageTooLarge, init_analysisViewErrors, invalidAnalysisView } from "./analysisViewErrors-CSxe6oNc.js";
import { fallbackEnvelopeTooLarge, init_analysisViewPageBudget } from "./analysisViewPageBudget-B6So8M6N.js";
import { filterSet, init_byteBoundedViewRows, init_selectViewRows, matchingViewFields, pickFields, selectViewPageWithSingleRowFallback } from "./byteBoundedViewRows-CmVxU_lo.js";
import { init_analysisViewShape, ownedView } from "./analysisViewShape-CFFKelmr.js";
import { goBinarySchema, goBuildInfoSchema, goModuleMetadataSchema, goModuleSchema, goStringLiteralSchema, goStringLiteralsSchema, init_goBinary } from "./goBinary-CNyLAnBF.js";
import { createMetadataReportReader, init_metadataReportSubject } from "./metadataReportSubject-BsjFWVmC.js";

// dist/domain/analysisView/goBinaryView.js
var indexSchema, count, settingSchema, dependencyFields, settingFields, literalFields, page, goBinaryViewRequestSchema, goBinaryViewPageSchema, goBinaryViewContextSchema, goBinarySummarySchema, readGoMetadataReport, GO_BINARY_RUNTIME_UNKNOWN, goBinaryUnknowns, projectGoBinaryView;
function init_goBinaryView() {
	return (init_goBinaryView = __esmMin((() => {
		init_analysisViewPageBudget();
		init_analysisViewBase();
		init_goBinary();
		init_result();
		init_metadataReportSubject();
		init_analysisViewShape();
		init_byteBoundedViewRows();
		init_analysisViewCoverage();
		init_analysisViewErrors();
		init_selectViewRows();
		indexSchema = z.number().int().nonnegative();
		count = z.number().int().nonnegative();
		settingSchema = goModuleMetadataSchema.shape.settings.element;
		dependencyFields = goModuleSchema.keyof();
		settingFields = settingSchema.keyof();
		literalFields = goStringLiteralSchema.keyof();
		page = {
			kind: z.literal("go"),
			indices: z.array(indexSchema).optional(),
			offset: indexSchema.default(0),
			limit: z.number().int().positive().default(64)
		};
		goBinaryViewRequestSchema = z.discriminatedUnion("collection", [
			z.strictObject({
				...page,
				collection: z.literal("dependencies"),
				paths: z.array(z.string()).optional(),
				fields: z.array(dependencyFields).optional()
			}),
			z.strictObject({
				...page,
				collection: z.literal("settings"),
				keys: z.array(z.string()).optional(),
				fields: z.array(settingFields).optional()
			}),
			z.strictObject({
				...page,
				collection: z.literal("string_literals"),
				values: z.array(z.string()).optional(),
				contains: z.string().min(1).optional(),
				fields: z.array(literalFields).optional()
			})
		]);
		goBinaryViewPageSchema = z.discriminatedUnion("collection", [
			z.strictObject({
				collection: z.literal("dependencies"),
				rows: z.array(goModuleSchema.partial().extend({ index: indexSchema }))
			}),
			z.strictObject({
				collection: z.literal("settings"),
				rows: z.array(settingSchema.partial().extend({ index: indexSchema }))
			}),
			z.strictObject({
				collection: z.literal("string_literals"),
				rows: z.array(goStringLiteralSchema.partial().extend({ index: indexSchema }))
			})
		]);
		goBinaryViewContextSchema = z.strictObject({ source_coverage: z.strictObject({
			build_info_available: z.boolean(),
			module_parse_complete: z.boolean().nullable(),
			runtime_dependencies: z.literal("unknown"),
			string_literals: z.enum([
				"not-requested",
				"complete",
				"truncated"
			])
		}) });
		goBinarySummarySchema = z.strictObject({
			bytes: count,
			format: goBinarySchema.shape.format,
			architecture: goBinarySchema.shape.architecture,
			bits: goBinarySchema.shape.bits,
			byte_order: goBinarySchema.shape.byte_order,
			selected_slice: goBinarySchema.shape.selected_slice,
			build_info: goBuildInfoSchema.omit({
				go_version_bytes_base64: true,
				module_text: true,
				module_bytes_base64: true,
				module: true
			}).extend({ module: goModuleMetadataSchema.omit({
				dependencies: true,
				settings: true,
				unparsed_lines: true,
				unparsed_line_bytes_base64: true
			}).extend({ available_counts: z.strictObject({
				dependencies: count,
				settings: count,
				unparsed_lines: count,
				unparsed_line_bytes_base64: count
			}) }) }).nullable(),
			string_literals: goStringLiteralsSchema.omit({ items: true }).extend({ available_count: count }).exactOptional()
		});
		readGoMetadataReport = createMetadataReportReader(goBinarySchema, "Go parent subject must identify the report's exact artifact.");
		GO_BINARY_RUNTIME_UNKNOWN = "Embedded build records do not establish complete runtime dependencies or target behavior.";
		goBinaryUnknowns = (report) => {
			const info = report.build_info;
			const stringLiterals = report.string_literals;
			const required = [GO_BINARY_RUNTIME_UNKNOWN];
			const values = [...required];
			if (info === null) {
				values.push("Build information is unavailable; language and dependencies remain unknown.");
			} else {
				if (!info.module.complete) values.push("Some module records were not parsed; consult the complete parent Evidence for original lines and bytes.");
				if (info.module.main === null) values.push("No main module was decoded; embedded dependency coverage remains unknown.");
			}
			if (stringLiterals !== undefined) {
				values.push("Recovered string_literals reflect static (ptr, len) pairs into read-only data; stack/immediate strings and runtime reachability remain unknown.");
				if (stringLiterals.truncated) values.push("Static (ptr, len) string_literals were truncated by item, aggregate-byte or scan budgets; additional candidates remain uninspected.");
			}
			return {
				required,
				values
			};
		};
		projectGoBinaryView = (parent, admitted) => {
			const view = ownedView(admitted, "summary", "go");
			if (view === undefined) return invalidAnalysisView("Go build Evidence supports summary, go and cyclonedx views.");
			const parsed = readGoMetadataReport(parent);
			if (!parsed.ok) return parsed;
			const report = parsed.value;
			const info = report.build_info;
			const unknowns = goBinaryUnknowns(report);
			const stringLiterals = report.string_literals;
			const shared = {
				...artifactReportContext(parent, "inspect_go_binary", report),
				source_coverage: {
					build_info_available: info !== null,
					module_parse_complete: info?.module.complete ?? null,
					runtime_dependencies: "unknown",
					string_literals: stringLiterals === undefined ? "not-requested" : stringLiterals.truncated ? "truncated" : "complete"
				},
				unknowns: boundedViewMessages(unknowns.values, parent.evidenceId, "unknowns", unknowns.required)
			};
			if (view.kind === "summary") {
				let stringSummary;
				if (stringLiterals !== undefined) {
					const { items, ...facts } = stringLiterals;
					stringSummary = {
						...facts,
						available_count: items.length
					};
				}
				return completeSummaryView(shared, view, {
					bytes: report.artifact.bytes,
					format: report.format,
					architecture: report.architecture,
					bits: report.bits,
					byte_order: report.byte_order,
					...report.selected_slice === undefined ? {} : { selected_slice: report.selected_slice },
					build_info: info === null ? null : {
						header_offset: info.header_offset,
						encoding: info.encoding,
						go_version: info.go_version,
						version_location: info.version_location,
						module_location: info.module_location,
						module: {
							path: info.module.path,
							main: info.module.main,
							complete: info.module.complete,
							available_counts: {
								dependencies: info.module.dependencies.length,
								settings: info.module.settings.length,
								unparsed_lines: info.module.unparsed_lines.length,
								unparsed_line_bytes_base64: info.module.unparsed_line_bytes_base64.length
							}
						}
					},
					...stringSummary === undefined ? {} : { string_literals: stringSummary }
				});
			}
			const projectPage = (request, rows, matches, fieldKeys) => {
				const fields = filterSet(rows === null ? undefined : view.fields);
				const selectedFields = fields === undefined ? fieldKeys : fieldKeys.filter((key) => fields.has(key));
				const collection = request.collection;
				const envelope = (rows) => ({
					kind: "go",
					view: request,
					...shared,
					page: {
						collection,
						rows
					}
				});
				const pageEnvelope = envelope([]);
				const { items, coverage } = rows === null ? {
					items: [],
					coverage: unavailableViewCoverage()
				} : selectViewPageWithSingleRowFallback(rows, request, {
					matches,
					project: (row, index) => ({
						index,
						...pickFields(row, selectedFields)
					}),
					candidateIndices: filterSet(request.indices)
				}, pageEnvelope, `Go ${collection}`);
				if (fallbackEnvelopeTooLarge(items.length, pageEnvelope, coverage)) return analysisViewPageTooLarge(parent.evidenceId, "The Go view exceeds the page byte allowance before adding any rows.", { collection });
				return ok({
					...envelope(items),
					coverage
				});
			};
			if (view.collection === "string_literals") {
				if (stringLiterals === undefined) return invalidAnalysisView("Parent Go Evidence did not collect string_literals; re-run inspect_go_binary with include_string_literals: true.", "collection");
				const values = filterSet(view.values);
				const needle = view.contains;
				const matchLiteral = values === undefined && needle === undefined ? undefined : (row) => (values?.has(row.value) ?? true) && (needle === undefined || row.value.includes(needle));
				return projectPage(view, stringLiterals.items, matchLiteral, literalFields.options);
			}
			if (info === null) return projectPage(view, null, undefined, []);
			if (view.collection === "dependencies") return projectPage(view, info.module.dependencies, matchingViewFields([["path", view.paths]]), dependencyFields.options);
			return projectPage(view, info.module.settings, matchingViewFields([["key", view.keys]]), settingFields.options);
		};
	})))();
}

// dist/domain/analysisView/summarySchemas/goBinarySummarySchema.js
var goBinarySummaryViewResultSchema;
function init_goBinarySummarySchema() {
	return (init_goBinarySummarySchema = __esmMin((() => {
		init_analysisViewBase();
		init_goBinaryView();
		goBinarySummaryViewResultSchema = z.strictObject({
			...summaryViewResultBase,
			...goBinaryViewContextSchema.shape,
			parent_operation: z.literal("inspect_go_binary"),
			summary: goBinarySummarySchema
		});
	})))();
}

export { goBinarySummaryViewResultSchema, goBinaryUnknowns, goBinaryViewContextSchema, goBinaryViewPageSchema, goBinaryViewRequestSchema, init_goBinarySummarySchema, init_goBinaryView, projectGoBinaryView, readGoMetadataReport };