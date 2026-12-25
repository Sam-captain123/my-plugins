import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { cachedImmutableJsonIndex, init_immutableJson } from "./cliOutput-BEhRRYpR.js";
import { init_result, ok } from "./cliBuiltinArguments-0yBMiUKC.js";
import { evidenceSubjectTarget, init_evidence } from "./evidence-DV6bNxTV.js";
import { boundedList, init_boundedList } from "./boundedList-DSoe_Ykn.js";
import { boundedViewLimitations, completeSummaryView, init_analysisViewBase, init_analysisViewCoverage, init_viewParentIdentity, producerSummarySchema, selectedViewPage, summaryViewResultBase, viewParentIdentity, viewResultBaseFields } from "./analysisViewBase-BjftrRzU.js";
import { indexedRow, init_byteBoundedViewRows, init_selectViewRows, itemsPageOwner, matchingViewFields, pickFields, selectByteBoundedViewRows, selectViewPageWithSingleRowFallback } from "./byteBoundedViewRows-CmVxU_lo.js";
import { createReportProjector, init_analysisViewParent, parentArtifactPath, validateAnalysisViewSubject } from "./analysisViewParent-Bxor3Mwo.js";
import { init_analysisViewCounts, namedCountRowsSchema, namedCounts } from "./analysisViewCounts-DsbLqIyi.js";
import { ffsTypeNameSchema, guidSchema, init_uefiFirmwareAnalysis, uefiResultSchemas, uefiSectionTypeNameSchema } from "./uefiFirmwareAnalysis-DKc_dul5.js";
import { z } from "zod";

// dist/domain/analysisView/uefiViewSelection.js
var exactNames, pageLimit, matchesName;
function init_uefiViewSelection() {
	return (init_uefiViewSelection = __esmMin((() => {
		exactNames = (schema, what) => z.array(schema).min(1).optional().describe(`Exact ${what}; any listed value matches`);
		pageLimit = (defaultRows) => z.int().positive().max(256).default(defaultRows);
		matchesName = (names, value) => names === undefined || value != null && names.includes(value);
	})))();
}

// dist/domain/analysisView/uefiFirmwareView.js
var inspection, volumeRecord, fileRecord$1, sectionRecord, count$1, sourceIndex$1, page, pagedCollection, uefiFirmwareViewRequestSchema, UEFI_FILE_ROW_SECTION_LIMIT, fileSectionSchema, fileSectionFields, sectionPreview, fileRow$1, sectionRow, uefiFirmwareViewItemsSchema, uefiFirmwarePageContextSchema, uefiFirmwareSummarySchema, buildFirmwareIndex, cachedFirmwareIndex, firmwareSummary, fileFilter$1, sectionFilter, fileRowOf, selectedRows$1, projectUefiFirmwareView;
function init_uefiFirmwareView() {
	return (init_uefiFirmwareView = __esmMin((() => {
		init_immutableJson();
		init_byteBoundedViewRows();
		init_analysisViewBase();
		init_result();
		init_viewParentIdentity();
		init_uefiViewSelection();
		init_analysisViewCounts();
		init_evidence();
		init_uefiFirmwareAnalysis();
		init_selectViewRows();
		init_analysisViewCoverage();
		init_analysisViewParent();
		inspection = uefiResultSchemas.inspect_uefi_firmware;
		volumeRecord = inspection.shape.firmware_volumes.element;
		fileRecord$1 = volumeRecord.shape.ffs_files.element;
		sectionRecord = fileRecord$1.shape.sections.element;
		count$1 = z.int().nonnegative();
		sourceIndex$1 = { source_index: count$1.describe("Index in the parent's flattened collection order") };
		page = {
			offset: z.int().nonnegative().default(0),
			limit: pageLimit(32)
		};
		pagedCollection = (collection) => z.strictObject({
			kind: z.literal("uefi-firmware"),
			collection: z.literal(collection),
			...page
		});
		uefiFirmwareViewRequestSchema = z.discriminatedUnion("collection", [
			pagedCollection("volumes"),
			z.strictObject({
				kind: z.literal("uefi-firmware"),
				collection: z.literal("files"),
				guids: exactNames(guidSchema, "lowercase FFS file GUIDs"),
				ui_names: exactNames(z.string().min(1), "user-interface names"),
				type_names: exactNames(ffsTypeNameSchema, "FFS file type names"),
				volume_path: z.string().min(1).optional().describe("Exact logical_path of the owning firmware volume"),
				offset: page.offset,
				limit: pageLimit(16).describe("File rows carry their section lists")
			}),
			z.strictObject({
				kind: z.literal("uefi-firmware"),
				collection: z.literal("sections"),
				file_path: z.string().min(1).optional().describe("Exact logical_path of the owning FFS file"),
				type_names: exactNames(uefiSectionTypeNameSchema, "section type names"),
				...page
			}),
			pagedCollection("unknown-regions"),
			pagedCollection("integrity"),
			pagedCollection("psp-tables"),
			pagedCollection("psp-candidates")
		]);
		UEFI_FILE_ROW_SECTION_LIMIT = 32;
		fileSectionSchema = sectionRecord.pick({
			type_name: true,
			offset: true,
			header_length: true,
			length: true,
			sha256: true,
			source_stream: true,
			truncated: true,
			malformed: true
		});
		fileSectionFields = fileSectionSchema.keyof().options;
		sectionPreview = (section) => pickFields(section, fileSectionFields);
		fileRow$1 = fileRecord$1.omit({ sections: true }).extend({
			volume_logical_path: z.string(),
			section_count: count$1,
			sections: z.array(fileSectionSchema).max(32).describe(`The file's first ${String(32)} sections in order; when section_count is larger, page the rest from the sections collection with file_path, which also carries complete records`),
			...sourceIndex$1
		});
		sectionRow = sectionRecord.extend({
			file_logical_path: z.string(),
			...sourceIndex$1
		});
		uefiFirmwareViewItemsSchema = z.union([
			z.array(volumeRecord.omit({ ffs_files: true }).extend({
				file_count: count$1,
				...sourceIndex$1
			})),
			z.array(fileRow$1),
			z.array(sectionRow),
			z.array(inspection.shape.unknown_regions.element.extend(sourceIndex$1)),
			z.array(inspection.shape.integrity.element.extend(sourceIndex$1)),
			z.array(inspection.shape.psp_tables.element.extend(sourceIndex$1)),
			z.array(inspection.shape.psp_candidates.element.extend(sourceIndex$1))
		]);
		uefiFirmwarePageContextSchema = inspection.pick({
			parser: true,
			input_size: true,
			flash_image: true,
			coverage: true
		}).extend({
			volume_count: count$1,
			top_level_volume_count: count$1.describe("Volumes at depth 0"),
			file_count: count$1,
			named_file_count: count$1.describe("FFS files with a ui_string"),
			section_count: count$1,
			unknown_region_count: count$1,
			integrity_count: count$1,
			psp_table_count: count$1,
			psp_candidate_count: count$1
		});
		uefiFirmwareSummarySchema = uefiFirmwarePageContextSchema.extend({
			file_types: namedCountRowsSchema(ffsTypeNameSchema, count$1),
			section_types: namedCountRowsSchema(uefiSectionTypeNameSchema, count$1),
			volume_depths: z.array(z.strictObject({
				depth: count$1,
				count: count$1
			}))
		});
		buildFirmwareIndex = (r) => {
			const files = [];
			const sections = [];
			let named = 0;
			for (const volume of r.firmware_volumes) for (const file of volume.ffs_files) {
				files.push({
					volume: volume.logical_path,
					file
				});
				if (file.ui_string !== null) named += 1;
				for (const section of file.sections) sections.push({
					file: file.logical_path,
					section
				});
			}
			return {
				files,
				sections,
				context: {
					parser: r.parser,
					input_size: r.input_size,
					flash_image: r.flash_image,
					coverage: r.coverage,
					volume_count: r.firmware_volumes.length,
					top_level_volume_count: r.firmware_volumes.filter((v) => v.depth === 0).length,
					file_count: files.length,
					named_file_count: named,
					section_count: sections.length,
					unknown_region_count: r.unknown_regions.length,
					integrity_count: r.integrity.length,
					psp_table_count: r.psp_tables.length,
					psp_candidate_count: r.psp_candidates.length
				}
			};
		};
		cachedFirmwareIndex = cachedImmutableJsonIndex(buildFirmwareIndex);
		firmwareSummary = (r, index) => index.summary ??= {
			...index.context,
			file_types: namedCounts(index.files.map(({ file }) => file.type_name)),
			section_types: namedCounts(index.sections.map(({ section }) => section.type_name)),
			volume_depths: namedCounts(r.firmware_volumes.map((v) => v.depth)).sort((a, b) => a.name - b.name).map(({ name, count: n }) => ({
				depth: name,
				count: n
			}))
		};
		fileFilter$1 = (view) => view.guids === undefined && view.ui_names === undefined && view.type_names === undefined && view.volume_path === undefined ? undefined : ({ volume, file }) => matchesName(view.guids, file.guid) && matchesName(view.ui_names, file.ui_string) && matchesName(view.type_names, file.type_name) && (view.volume_path === undefined || view.volume_path === volume);
		sectionFilter = (view) => view.file_path === undefined && view.type_names === undefined ? undefined : ({ file, section }) => (view.file_path === undefined || view.file_path === file) && matchesName(view.type_names, section.type_name);
		fileRowOf = ({ volume, file }, index) => {
			const { sections, ...rest } = file;
			return {
				...rest,
				volume_logical_path: volume,
				section_count: sections.length,
				sections: sections.slice(0, 32).map(sectionPreview),
				source_index: index
			};
		};
		selectedRows$1 = (view, r, index, context) => {
			const page = (rows, matches, project) => selectViewPageWithSingleRowFallback(rows, view, {
				matches,
				project
			}, context, `UEFI firmware ${view.collection}`);
			switch (view.collection) {
				case "volumes": return page(r.firmware_volumes, undefined, (v, i) => {
					const { ffs_files, ...rest } = v;
					return {
						...rest,
						file_count: ffs_files.length,
						source_index: i
					};
				});
				case "files": return page(index.files, fileFilter$1(view), fileRowOf);
				case "sections": return page(index.sections, sectionFilter(view), ({ file, section }, i) => ({
					...section,
					file_logical_path: file,
					source_index: i
				}));
				case "unknown-regions": return page(r.unknown_regions, undefined, indexedRow);
				case "integrity": return page(r.integrity, undefined, indexedRow);
				case "psp-tables": return page(r.psp_tables, undefined, indexedRow);
				case "psp-candidates": return page(r.psp_candidates, undefined, indexedRow);
			}
		};
		projectUefiFirmwareView = createReportProjector(inspection, ["summary", "uefi-firmware"], "UEFI firmware Evidence supports summary and uefi-firmware views.", (parent, view, r) => {
			const bound = validateAnalysisViewSubject(parent.subject, r.flash_image.sha256);
			if (!bound.ok) return bound;
			const index = cachedFirmwareIndex(r) ?? buildFirmwareIndex(r);
			const shared = {
				...viewParentIdentity(parent, "inspect_uefi_firmware"),
				artifact: {
					path: evidenceSubjectTarget(parent.subject)?.path ?? parentArtifactPath(parent),
					sha256: r.flash_image.sha256
				},
				limitations: boundedViewLimitations(parent, r.limitations),
				unknowns: ["Page exhaustion covers retained rows only; volumes, files and sections beyond the parser's depth, volume or file limits remain unmapped."]
			};
			if (view.kind === "summary") return completeSummaryView(shared, view, firmwareSummary(r, index), r.firmware_volumes.length);
			const envelope = {
				...shared,
				kind: view.kind,
				view,
				uefi_firmware: index.context
			};
			return ok({
				...envelope,
				...selectedRows$1(view, r, index, envelope)
			});
		});
	})))();
}

// dist/domain/analysisView/summarySchemas/uefiFirmwareSummarySchema.js
var uefiFirmwareSummaryViewResultSchema, uefiFirmwarePageViewResultSchema;
function init_uefiFirmwareSummarySchema() {
	return (init_uefiFirmwareSummarySchema = __esmMin((() => {
		init_analysisViewBase();
		init_uefiFirmwareView();
		uefiFirmwareSummaryViewResultSchema = producerSummarySchema("inspect_uefi_firmware", uefiFirmwareSummarySchema);
		uefiFirmwarePageViewResultSchema = z.strictObject({
			...viewResultBaseFields,
			kind: z.literal("uefi-firmware"),
			parent_operation: z.literal("inspect_uefi_firmware"),
			view: uefiFirmwareViewRequestSchema,
			uefi_firmware: uefiFirmwarePageContextSchema,
			items: uefiFirmwareViewItemsSchema
		});
	})))();
}

// dist/domain/analysisView/uefiExtractionView.js
var extraction, fileRecord, gapRecord, count, sourceIndex, offset, UEFI_EXTRACTION_PREVIEW_FILES, uefiExtractionViewRequestSchema, fileRow, uefiExtractionViewItemsSchema, uefiExtractionPageContextSchema, uefiExtractionSummarySchema, buildExtractionIndex, cachedExtractionIndex, extractionSummary, fileFilter, selectedRows, projectUefiExtractionView;
function init_uefiExtractionView() {
	return (init_uefiExtractionView = __esmMin((() => {
		init_immutableJson();
		init_byteBoundedViewRows();
		init_analysisViewBase();
		init_viewParentIdentity();
		init_uefiViewSelection();
		init_analysisViewCounts();
		init_boundedList();
		init_evidence();
		init_uefiFirmwareAnalysis();
		init_result();
		init_analysisViewCoverage();
		init_analysisViewParent();
		init_selectViewRows();
		extraction = uefiResultSchemas.extract_uefi_firmware;
		fileRecord = extraction.shape.files.element;
		gapRecord = extraction.shape.extraction_gaps.element;
		count = z.int().nonnegative();
		sourceIndex = { source_index: count.describe("Index in the parent's files, derivations or gaps") };
		offset = z.int().nonnegative().default(0);
		UEFI_EXTRACTION_PREVIEW_FILES = 8;
		uefiExtractionViewRequestSchema = z.discriminatedUnion("collection", [
			z.strictObject({
				kind: z.literal("uefi-extraction"),
				collection: z.literal("files"),
				media_types: exactNames(z.string().min(1), "media types, for example application/vnd.microsoft.portable-executable"),
				sources: exactNames(fileRecord.shape.source, "payload sources"),
				ffs_guids: exactNames(guidSchema, "lowercase owning FFS file GUIDs"),
				ffs_ui_names: exactNames(z.string().min(1), "owning FFS user-interface names"),
				ffs_type_names: exactNames(ffsTypeNameSchema, "owning FFS file types"),
				order: z.enum(["source", "size-desc"]).default("source").describe("source keeps publication order; size-desc lists the largest files first, ties in publication order"),
				offset,
				limit: pageLimit(16)
			}),
			z.strictObject({
				kind: z.literal("uefi-extraction"),
				collection: z.literal("derivations"),
				offset,
				limit: pageLimit(32)
			}),
			z.strictObject({
				kind: z.literal("uefi-extraction"),
				collection: z.literal("gaps"),
				gap_kinds: exactNames(gapRecord.shape.kind, "gap kinds"),
				offset,
				limit: pageLimit(32)
			})
		]);
		fileRow = fileRecord.extend(sourceIndex);
		uefiExtractionViewItemsSchema = z.union([
			z.array(fileRow),
			z.array(extraction.shape.derivations.element.extend(sourceIndex)),
			z.array(gapRecord.extend(sourceIndex))
		]);
		uefiExtractionPageContextSchema = extraction.pick({
			parser: true,
			selection: true,
			output_directory: true,
			coverage: true,
			published_bytes: true,
			diagnostics: true
		}).extend({
			file_count: count,
			derivation_count: count,
			gap_count: count
		});
		uefiExtractionSummarySchema = uefiExtractionPageContextSchema.extend({
			sources: namedCountRowsSchema(fileRecord.shape.source, count),
			media_types: namedCountRowsSchema(z.string().nullable(), count),
			gap_kinds: namedCountRowsSchema(gapRecord.shape.kind, count),
			files_preview: z.strictObject({
				items: z.array(fileRow).max(8),
				omitted: count
			}).describe(`The first ${String(8)} published files in publication order; page the omitted files with collection files`)
		});
		buildExtractionIndex = (r) => {
			return { context: {
				parser: r.parser,
				selection: r.selection,
				output_directory: r.output_directory,
				coverage: r.coverage,
				published_bytes: r.published_bytes,
				diagnostics: r.diagnostics,
				file_count: r.files.length,
				derivation_count: r.derivations.length,
				gap_count: r.extraction_gaps.length
			} };
		};
		cachedExtractionIndex = cachedImmutableJsonIndex(buildExtractionIndex);
		extractionSummary = (r, index) => {
			if (index.summary !== undefined) return index.summary;
			const preview = boundedList(r.files, 8);
			index.summary = {
				...index.context,
				sources: namedCounts(r.files.map((file) => file.source)),
				media_types: namedCounts(r.files.map((file) => file.media_type)),
				gap_kinds: namedCounts(r.extraction_gaps.map((gap) => gap.kind)),
				files_preview: {
					items: preview.items.map(indexedRow),
					omitted: preview.omitted
				}
			};
			return index.summary;
		};
		fileFilter = (view) => view.media_types === undefined && view.sources === undefined && view.ffs_guids === undefined && view.ffs_ui_names === undefined && view.ffs_type_names === undefined ? undefined : (file) => {
			const owner = file.ffs_file ?? null;
			return matchesName(view.media_types, file.media_type) && matchesName(view.sources, file.source) && matchesName(view.ffs_guids, owner?.guid) && matchesName(view.ffs_ui_names, owner?.ui_string) && matchesName(view.ffs_type_names, owner?.type_name);
		};
		selectedRows = (view, r, index, context) => {
			const facet = `UEFI extraction ${view.collection}`;
			const page = (rows, project, matches) => {
				const selection = {
					matches,
					project
				};
				let pageContext = context;
				if (context.uefi_extraction.diagnostics !== "") {
					const selected = selectByteBoundedViewRows(rows, view, selection, itemsPageOwner(context.parent_evidence_id, facet, context));
					if (selected.ok) return {
						...context,
						...selectedViewPage(view.offset, selected.value)
					};
					pageContext = {
						...context,
						uefi_extraction: {
							...context.uefi_extraction,
							diagnostics: ""
						},
						limitations: [...context.limitations, "Extraction diagnostics exceed the page budget and were omitted from this page. Read the parent Evidence for the complete diagnostics."]
					};
				}
				return {
					...pageContext,
					...selectViewPageWithSingleRowFallback(rows, view, selection, pageContext, facet)
				};
			};
			switch (view.collection) {
				case "files": {
					const matches = fileFilter(view);
					if (view.order !== "size-desc") return page(r.files, indexedRow, matches);
					const order = index.bySize ??= r.files.map((_, i) => i).sort((a, b) => r.files[b].size - r.files[a].size || a - b);
					return page(order, (sourceIndex) => indexedRow(r.files[sourceIndex], sourceIndex), matches === undefined ? undefined : (sourceIndex) => matches(r.files[sourceIndex]));
				}
				case "derivations": return page(r.derivations, indexedRow);
				case "gaps": return page(r.extraction_gaps, indexedRow, matchingViewFields([["kind", view.gap_kinds]]));
			}
		};
		projectUefiExtractionView = createReportProjector(extraction, ["summary", "uefi-extraction"], "UEFI extraction Evidence supports summary and uefi-extraction views.", (parent, view, r) => {
			const index = cachedExtractionIndex(r) ?? buildExtractionIndex(r);
			const subject = evidenceSubjectTarget(parent.subject);
			const shared = {
				...viewParentIdentity(parent, "extract_uefi_firmware"),
				artifact: {
					path: subject?.path ?? parentArtifactPath(parent),
					sha256: subject?.sha256 ?? null
				},
				limitations: boundedViewLimitations(parent),
				unknowns: ["Page exhaustion covers published files and recorded gaps only; extraction gaps and parser limits name what was not published."]
			};
			if (view.kind === "summary") return completeSummaryView(shared, view, extractionSummary(r, index), r.files.length);
			const context = {
				...shared,
				kind: view.kind,
				view,
				uefi_extraction: index.context
			};
			return ok(selectedRows(view, r, index, context));
		});
	})))();
}

// dist/domain/analysisView/summarySchemas/uefiExtractionSummarySchema.js
var uefiExtractionSummaryViewResultSchema, uefiExtractionPageViewResultSchema;
function init_uefiExtractionSummarySchema() {
	return (init_uefiExtractionSummarySchema = __esmMin((() => {
		init_analysisViewBase();
		init_uefiExtractionView();
		uefiExtractionSummaryViewResultSchema = z.strictObject({
			...summaryViewResultBase,
			parent_operation: z.literal("extract_uefi_firmware"),
			summary: uefiExtractionSummarySchema
		});
		uefiExtractionPageViewResultSchema = z.strictObject({
			...viewResultBaseFields,
			kind: z.literal("uefi-extraction"),
			parent_operation: z.literal("extract_uefi_firmware"),
			view: uefiExtractionViewRequestSchema,
			uefi_extraction: uefiExtractionPageContextSchema,
			items: uefiExtractionViewItemsSchema
		});
	})))();
}

export { init_uefiExtractionSummarySchema, init_uefiExtractionView, init_uefiFirmwareSummarySchema, init_uefiFirmwareView, projectUefiExtractionView, projectUefiFirmwareView, uefiExtractionPageViewResultSchema, uefiExtractionSummaryViewResultSchema, uefiExtractionViewRequestSchema, uefiFirmwarePageViewResultSchema, uefiFirmwareSummaryViewResultSchema, uefiFirmwareViewRequestSchema };