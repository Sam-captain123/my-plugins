import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { z } from "zod";
import { completeOrUnknownCoverageSchema, init_coverage } from "./cliOutput-BEhRRYpR.js";
import { init_result, ok } from "./cliBuiltinArguments-0yBMiUKC.js";
import { artifactReportContext, boundedViewMessages, completeSummaryView, init_analysisViewBase, init_analysisViewCoverage, nullableCollectionViewCoverageSchema, summaryViewResultBase, unavailableViewCoverage, viewResultBaseFields } from "./analysisViewBase-BjftrRzU.js";
import { analysisViewPageTooLarge, init_analysisViewErrors, invalidAnalysisView } from "./analysisViewErrors-CSxe6oNc.js";
import { fallbackEnvelopeTooLarge, init_analysisViewPageBudget } from "./analysisViewPageBudget-B6So8M6N.js";
import { filterSet, init_byteBoundedViewRows, init_selectViewRows, matchingViewFields, pickFields, selectViewPageWithSingleRowFallback } from "./byteBoundedViewRows-CmVxU_lo.js";
import { init_analysisViewShape, ownedView } from "./analysisViewShape-CFFKelmr.js";
import { init_rustBinary, init_rustBinaryQuery, rustAuditableMetadataSchema, rustBinarySchema, rustBinaryViewPageSchema, rustBinaryViewRequestSchema, rustcCommitOmissionSchema, rustcCommitSchema } from "./rustBinaryQuery-DhE7bfuZ.js";
import { createMetadataReportReader, init_metadataReportSubject } from "./metadataReportSubject-BsjFWVmC.js";

// dist/domain/analysisView/rustBinaryView.js
var count, rustBinaryUnknowns, rustBinarySummarySchema, rustBinaryViewContextSchema, readRustMetadataReport, summarize, projectRustBinaryView;
function init_rustBinaryView() {
	return (init_rustBinaryView = __esmMin((() => {
		init_analysisViewBase();
		init_coverage();
		init_metadataReportSubject();
		init_rustBinary();
		init_result();
		init_analysisViewShape();
		init_rustBinaryQuery();
		init_byteBoundedViewRows();
		init_analysisViewCoverage();
		init_analysisViewErrors();
		init_analysisViewPageBudget();
		init_selectViewRows();
		count = z.number().int().nonnegative();
		rustBinaryUnknowns = (report) => {
			const required = ["Embedded dependency records do not authenticate build provenance or establish complete runtime dependencies or target behavior."];
			const values = [...required];
			if (report.auditable_metadata === null) values.push("No cargo-auditable metadata was observed; missing metadata does not establish an empty dependency set.");
			return {
				required,
				values
			};
		};
		rustBinarySummarySchema = z.strictObject({
			bytes: count,
			format: rustBinarySchema.shape.format,
			architecture: rustBinarySchema.shape.architecture,
			bits: rustBinarySchema.shape.bits,
			byte_order: rustBinarySchema.shape.byte_order,
			selected_slice: rustBinarySchema.shape.selected_slice,
			auditable_metadata: rustAuditableMetadataSchema.omit({
				packages: true,
				dependency_edges: true,
				cyclic_dependency_indices: true
			}).extend({ counts: z.strictObject({
				packages: count,
				edges: count,
				cyclic_packages: count
			}) }).nullable(),
			rustc_commit: rustcCommitSchema.omit({ hashes: true }).extend({ hashes_count: count }).nullable(),
			rustc_commit_omission: rustcCommitOmissionSchema.exactOptional()
		});
		rustBinaryViewContextSchema = z.strictObject({ source_coverage: z.strictObject({
			auditable_metadata_available: z.boolean(),
			embedded_records: completeOrUnknownCoverageSchema,
			runtime_dependencies: z.literal("unknown")
		}) });
		readRustMetadataReport = createMetadataReportReader(rustBinarySchema, "Rust parent subject must identify the report's exact artifact.");
		summarize = (report) => {
			const { artifact, auditable_metadata: metadata, rustc_commit: compiler } = report;
			const section = metadata === null ? null : {
				section_name: metadata.section_name,
				file_offset: metadata.file_offset,
				section_bytes: metadata.section_bytes,
				compressed_bytes: metadata.compressed_bytes,
				uncompressed_bytes: metadata.uncompressed_bytes,
				format_version: metadata.format_version,
				root_package_index: metadata.root_package_index,
				counts: {
					packages: metadata.packages.length,
					edges: metadata.dependency_edges.length,
					cyclic_packages: metadata.cyclic_dependency_indices.length
				}
			};
			let compilerSummary = null;
			if (compiler !== null) {
				const { hashes, ...facts } = compiler;
				compilerSummary = {
					...facts,
					hashes_count: hashes.length
				};
			}
			return {
				format: report.format,
				architecture: report.architecture,
				bits: report.bits,
				byte_order: report.byte_order,
				...report.selected_slice === undefined ? {} : { selected_slice: report.selected_slice },
				bytes: artifact.bytes,
				auditable_metadata: section,
				rustc_commit: compilerSummary,
				...report.rustc_commit_omission === undefined ? {} : { rustc_commit_omission: report.rustc_commit_omission }
			};
		};
		projectRustBinaryView = (parent, admitted) => {
			const view = ownedView(admitted, "summary", "rust");
			if (view === undefined) return invalidAnalysisView("Rust Evidence supports summary, rust and cyclonedx views.");
			const parsed = readRustMetadataReport(parent);
			if (!parsed.ok) return parsed;
			const report = parsed.value;
			const metadata = report.auditable_metadata;
			const unknowns = rustBinaryUnknowns(report);
			const shared = {
				...artifactReportContext(parent, "inspect_rust_binary", report),
				source_coverage: {
					auditable_metadata_available: metadata !== null,
					embedded_records: metadata === null ? "unknown" : "complete",
					runtime_dependencies: "unknown"
				},
				unknowns: boundedViewMessages(unknowns.values, parent.evidenceId, "unknowns", unknowns.required)
			};
			const summary = summarize(report);
			if (view.kind === "summary") return completeSummaryView(shared, view, summary);
			const envelope = {
				kind: "rust",
				view,
				...shared,
				rust: summary,
				page: {
					collection: view.collection,
					rows: []
				}
			};
			const rustPage = (collection, { items, coverage }) => {
				if (fallbackEnvelopeTooLarge(items.length, envelope, coverage)) return analysisViewPageTooLarge(parent.evidenceId, "The Rust view exceeds the page byte allowance before adding any rows.", { collection });
				return ok({
					...envelope,
					page: {
						collection,
						rows: items
					},
					coverage
				});
			};
			if (metadata === null) return rustPage(view.collection, {
				items: [],
				coverage: unavailableViewCoverage()
			});
			const indices = filterSet(view.indices);
			const fields = filterSet(view.fields);
			const projectRustPage = (collection, rows, matches, defaults, optional = []) => {
				const columns = fields === undefined ? defaults : [...defaults, ...optional].filter((key) => fields.has(key));
				const project = (row, index) => ({
					index,
					...pickFields(row, columns)
				});
				return rustPage(collection, selectViewPageWithSingleRowFallback(rows, view, {
					matches,
					project,
					candidateIndices: indices
				}, envelope, `Rust ${collection}`));
			};
			if (view.collection === "packages") {
				return projectRustPage("packages", metadata.packages, matchingViewFields([["name", view.names], ["version", view.versions]]), [
					"name",
					"version",
					"source",
					"kind",
					"root"
				], ["dependencies", "features"]);
			}
			const from = filterSet(view.from_indices);
			const to = filterSet(view.to_indices);
			const matchEdge = from === undefined && to === undefined ? undefined : (row) => (from?.has(row.from_index) ?? true) && (to?.has(row.to_index) ?? true);
			return projectRustPage("edges", metadata.dependency_edges, matchEdge, ["from_index", "to_index"]);
		};
	})))();
}

// dist/domain/analysisView/summarySchemas/rustBinarySummarySchemas.js
var rustBinarySummaryViewResultSchema, rustBinaryPageViewResultSchema;
function init_rustBinarySummarySchemas() {
	return (init_rustBinarySummarySchemas = __esmMin((() => {
		init_rustBinaryQuery();
		init_analysisViewBase();
		init_analysisViewCoverage();
		init_rustBinaryView();
		rustBinarySummaryViewResultSchema = z.strictObject({
			...summaryViewResultBase,
			...rustBinaryViewContextSchema.shape,
			parent_operation: z.literal("inspect_rust_binary"),
			summary: rustBinarySummarySchema
		});
		rustBinaryPageViewResultSchema = z.strictObject({
			...viewResultBaseFields,
			coverage: nullableCollectionViewCoverageSchema,
			...rustBinaryViewContextSchema.shape,
			kind: z.literal("rust"),
			parent_operation: z.literal("inspect_rust_binary"),
			view: rustBinaryViewRequestSchema,
			rust: rustBinarySummarySchema,
			page: rustBinaryViewPageSchema
		});
	})))();
}

export { init_rustBinarySummarySchemas, init_rustBinaryView, projectRustBinaryView, readRustMetadataReport, rustBinaryPageViewResultSchema, rustBinarySummaryViewResultSchema, rustBinaryUnknowns };