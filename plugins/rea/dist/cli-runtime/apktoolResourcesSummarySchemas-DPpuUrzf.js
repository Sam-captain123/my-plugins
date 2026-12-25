import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { z } from "zod";
import { cachedImmutableJsonIndex, init_coverage, init_immutableJson, init_isRecord, isRecord, knownCoverageStatusSchema } from "./cliOutput-BEhRRYpR.js";
import { init_result, ok } from "./cliBuiltinArguments-0yBMiUKC.js";
import { boundedViewLimitations, byteBoundedItemsPage, completeSummaryView, init_analysisViewBase, init_analysisViewCoverage, init_viewParentIdentity, producerSummarySchema, viewParentIdentity, viewResultBaseFields } from "./analysisViewBase-BjftrRzU.js";
import { init_analysisViewErrors, invalidAnalysisView } from "./analysisViewErrors-CSxe6oNc.js";
import { byteBoundedItemsPageOwner, filterSet, init_byteBoundedViewRows, init_selectViewRows, selectByteBoundedViewRowsWithSingleRowFallback } from "./byteBoundedViewRows-CmVxU_lo.js";
import { init_analysisViewShape, ownedView } from "./analysisViewShape-CFFKelmr.js";
import { createAnalysisViewResultReader, init_analysisViewParent } from "./analysisViewParent-Bxor3Mwo.js";
import { analysisTextPage, analysisTextPageItemSchema, init_analysisViewText } from "./analysisViewText-ChzCBdBL.js";
import { init_analysisViewPageFields, nameFilter } from "./analysisViewPageFields-BRsJC2t8.js";
import { init_namePrefixFilter, nameFilter as nameFilter$1 } from "./namePrefixFilter-cBuRyWCz.js";
import { apktoolResultSchemas, init_apktoolResourceAnalysis, stringTableSchema } from "./uefiFirmwareAnalysis-DKc_dul5.js";

// dist/domain/apktool/apktoolResourcesQuery.js
var apktoolStringsViewRequestSchema, apktoolManifestViewRequestSchema, apktoolResourcesViewRequestSchema;
function init_apktoolResourcesQuery() {
	return (init_apktoolResourcesQuery = __esmMin((() => {
		init_analysisViewPageFields();
		apktoolStringsViewRequestSchema = z.strictObject({
			kind: z.literal("android-resources"),
			facet: z.literal("strings"),
			offset: z.int().nonnegative().default(0),
			limit: z.int().positive().default(64),
			locales: z.array(z.string().min(1).nullable()).min(1).optional().describe("Decoded tables to read: null for the default table, or a locale exactly as string_tables[].locale reports it. Omit for every decoded table."),
			names: nameFilter("Exact string resource names"),
			name_prefixes: nameFilter("String resource name prefixes, matched exactly")
		});
		apktoolManifestViewRequestSchema = z.strictObject({
			kind: z.literal("android-resources"),
			facet: z.literal("manifest"),
			offset: z.int().nonnegative().default(0),
			limit: z.int().positive().max(65536).default(16384)
		});
		apktoolResourcesViewRequestSchema = z.discriminatedUnion("facet", [apktoolStringsViewRequestSchema, apktoolManifestViewRequestSchema]);
	})))();
}

// dist/domain/analysisView/apktoolResourcesView.js
var DECODE_ANDROID_RESOURCES_OPERATION, decodeSchema, apktoolStringTableSummarySchema, apktoolResourcesSummarySchema, apktoolStringRowSchema, apktoolManifestPageItemSchema, readReport, decodedTables, summarizeTable, buildStringRows, cachedStringRows, stringsUnread, summarize, stringsPage, projectApktoolResourcesView;
function init_apktoolResourcesView() {
	return (init_apktoolResourcesView = __esmMin((() => {
		init_immutableJson();
		init_analysisViewBase();
		init_viewParentIdentity();
		init_apktoolResourceAnalysis();
		init_apktoolResourcesQuery();
		init_isRecord();
		init_result();
		init_byteBoundedViewRows();
		init_selectViewRows();
		init_namePrefixFilter();
		init_analysisViewErrors();
		init_analysisViewParent();
		init_analysisViewCoverage();
		init_analysisViewShape();
		init_analysisViewText();
		DECODE_ANDROID_RESOURCES_OPERATION = "decode_android_resources";
		decodeSchema = apktoolResultSchemas.decode_android_resources;
		apktoolStringTableSummarySchema = stringTableSchema.omit({ strings: true }).extend({ returned_count: z.int().nonnegative() });
		apktoolResourcesSummarySchema = decodeSchema.omit({
			manifest: true,
			strings: true,
			string_tables: true
		}).extend({
			manifest: z.strictObject({ code_units: z.int().nonnegative() }).nullable().describe("The decoded manifest's length in UTF-16 code units, or null when it was not decoded; page it with facet manifest"),
			primary_strings: z.strictObject({ returned_count: z.int().nonnegative() }),
			string_tables: z.array(apktoolStringTableSummarySchema).optional()
		});
		apktoolStringRowSchema = z.strictObject({
			locale: z.string().nullable(),
			name: z.string().min(1),
			value: z.string()
		});
		apktoolManifestPageItemSchema = analysisTextPageItemSchema;
		readReport = createAnalysisViewResultReader(decodeSchema);
		decodedTables = (report) => report.string_tables ?? [report];
		summarizeTable = ({ strings, ...table }) => ({
			...table,
			returned_count: strings.length
		});
		buildStringRows = (report) => decodedTables(report).flatMap((table) => table.strings.map((row) => ({
			locale: table.locale,
			...row
		})));
		cachedStringRows = cachedImmutableJsonIndex(buildStringRows);
		stringsUnread = (parent) => isRecord(parent.parameters) && parent.parameters.include_strings === false;
		summarize = (report) => {
			const { manifest, strings, string_tables, ...facts } = report;
			return {
				...facts,
				manifest: manifest === null ? null : { code_units: manifest.length },
				primary_strings: { returned_count: strings.length },
				...string_tables === undefined ? {} : { string_tables: string_tables.map(summarizeTable) }
			};
		};
		stringsPage = (parent, report, view, shared) => {
			if (stringsUnread(parent)) return invalidAnalysisView("This decode did not read strings (include_strings false); decode again with include_strings true to page them.", "facet");
			const locales = filterSet(view.locales);
			if (locales !== undefined) {
				const decoded = new Set(decodedTables(report).map((table) => table.locale));
				const missing = [...locales].filter((locale) => !decoded.has(locale));
				if (missing.length > 0) return invalidAnalysisView(`This decode has no string table for ${missing.map((locale) => JSON.stringify(locale)).join(", ")}; decode those locales first. Decoded tables: ${[...decoded].map((locale) => JSON.stringify(locale)).join(", ")}.`, "locales");
			}
			const name = nameFilter$1(view.names, view.name_prefixes);
			const matchesLocale = (locale) => locales?.has(locale) ?? true;
			const matches = locales === undefined && name === undefined ? undefined : (row) => matchesLocale(row.locale) && (name === undefined || name(row.name));
			const context = {
				...shared,
				kind: "android-resources",
				facet: "strings",
				view,
				tables: (report.string_tables ?? []).flatMap((table) => matchesLocale(table.locale) ? [summarizeTable(table)] : []),
				decode_coverage: report.coverage
			};
			const selected = selectByteBoundedViewRowsWithSingleRowFallback(cachedStringRows(report) ?? buildStringRows(report), view, {
				matches,
				project: (row) => row
			}, byteBoundedItemsPageOwner(parent.evidenceId, "strings", context));
			return ok(byteBoundedItemsPage(context, selected));
		};
		projectApktoolResourcesView = (parent, request) => {
			const admitted = ownedView(request, "summary", "android-resources");
			if (admitted === undefined) return invalidAnalysisView("Select an android-resources or summary view.", "kind");
			const parsed = readReport(parent);
			if (!parsed.ok) return parsed;
			const report = parsed.value;
			const shared = {
				...viewParentIdentity(parent, DECODE_ANDROID_RESOURCES_OPERATION),
				artifact: {
					path: report.target.path,
					sha256: report.target.sha256
				},
				limitations: boundedViewLimitations(parent),
				unknowns: ["Decoded resources are static declarations; they do not establish which strings or components the app uses at runtime."]
			};
			if (admitted.kind === "summary") return completeSummaryView(shared, admitted, summarize(report));
			const view = admitted;
			if (view.facet === "manifest") {
				if (report.manifest === null) return invalidAnalysisView("This decode recorded no manifest text.", "facet");
				const page = analysisTextPage(report.manifest, view.offset, view.limit, "Manifest");
				if (!page.ok) return page;
				return ok({
					...shared,
					kind: "android-resources",
					facet: "manifest",
					view,
					item: page.value.item,
					coverage: page.value.coverage
				});
			}
			return stringsPage(parent, report, view, shared);
		};
	})))();
}

// dist/domain/analysisView/summarySchemas/apktoolResourcesSummarySchemas.js
var apktoolResourcesSummaryViewResultSchema, parent_operation, apktoolStringsViewResultSchema, apktoolManifestViewResultSchema, apktoolResourcesPageViewResultSchema;
function init_apktoolResourcesSummarySchemas() {
	return (init_apktoolResourcesSummarySchemas = __esmMin((() => {
		init_coverage();
		init_apktoolResourcesQuery();
		init_analysisViewBase();
		init_apktoolResourcesView();
		apktoolResourcesSummaryViewResultSchema = producerSummarySchema("decode_android_resources", apktoolResourcesSummarySchema);
		({parent_operation} = apktoolResourcesSummaryViewResultSchema.shape);
		apktoolStringsViewResultSchema = z.strictObject({
			...viewResultBaseFields,
			kind: z.literal("android-resources"),
			facet: z.literal("strings"),
			parent_operation,
			view: apktoolStringsViewRequestSchema,
			tables: z.array(apktoolStringTableSummarySchema),
			decode_coverage: knownCoverageStatusSchema,
			items: z.array(apktoolStringRowSchema),
			byte_limited: z.boolean()
		});
		apktoolManifestViewResultSchema = z.strictObject({
			...viewResultBaseFields,
			kind: z.literal("android-resources"),
			facet: z.literal("manifest"),
			parent_operation,
			view: apktoolManifestViewRequestSchema,
			item: apktoolManifestPageItemSchema
		});
		apktoolResourcesPageViewResultSchema = z.discriminatedUnion("facet", [apktoolStringsViewResultSchema, apktoolManifestViewResultSchema]);
	})))();
}

export { apktoolResourcesPageViewResultSchema, apktoolResourcesSummaryViewResultSchema, apktoolResourcesViewRequestSchema, init_apktoolResourcesQuery, init_apktoolResourcesSummarySchemas, init_apktoolResourcesView, projectApktoolResourcesView };