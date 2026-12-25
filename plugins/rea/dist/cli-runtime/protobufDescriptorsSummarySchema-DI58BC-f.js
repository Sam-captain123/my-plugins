import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { z } from "zod";
import { absoluteLocalPathStringSchema, artifactReportSourceSchema, coverageStatusSchema, digestSchema, init_artifactReportSource, init_coverage, init_digests, init_localPath, init_parameterBudget, parameterBudgetLimit } from "./cliOutput-BEhRRYpR.js";
import { boundedList, init_boundedList } from "./boundedList-DSoe_Ykn.js";
import { artifactSummaryView, init_analysisViewBase, producerSummarySchema } from "./analysisViewBase-BjftrRzU.js";
import { createSummaryReportProjector, init_analysisViewParent } from "./analysisViewParent-Bxor3Mwo.js";
import { createSummaryTextBound, init_analysisViewText, omissionNotice } from "./analysisViewText-ChzCBdBL.js";
import { init_managedInspectionLimits, managedInspectionBudgetShape } from "./managedInspectionLimits-0ySRCwv_.js";

// dist/domain/managed/protobufDescriptors.js
var PROTOBUF_DESCRIPTORS_FORMAT, PROTOBUF_DESCRIPTOR_BUDGET, PROTOBUF_DESCRIPTOR_DEPTH, protobufDescriptorBudgetLimit, protobufDescriptorDepthLimit, recoverProtobufDescriptorsInputSchema, count$1, methodSchema, descriptorSchema, protobufDescriptorsSchema;
function init_protobufDescriptors() {
	return (init_protobufDescriptors = __esmMin((() => {
		init_coverage();
		init_artifactReportSource();
		init_digests();
		init_localPath();
		init_parameterBudget();
		init_managedInspectionLimits();
		PROTOBUF_DESCRIPTORS_FORMAT = "managed-protobuf-descriptors";
		PROTOBUF_DESCRIPTOR_BUDGET = {
			minimum: 1,
			maximum: 256 * 1024 * 1024,
			default_value: 64 * 1024 * 1024
		};
		PROTOBUF_DESCRIPTOR_DEPTH = {
			minimum: 1,
			maximum: 1e3,
			default_value: 100
		};
		protobufDescriptorBudgetLimit = (effectiveValue) => parameterBudgetLimit("max_descriptor_bytes", {
			...PROTOBUF_DESCRIPTOR_BUDGET,
			unit: "bytes"
		}, effectiveValue);
		protobufDescriptorDepthLimit = (effectiveValue) => parameterBudgetLimit("max_descriptor_depth", {
			...PROTOBUF_DESCRIPTOR_DEPTH,
			unit: "count"
		}, effectiveValue);
		recoverProtobufDescriptorsInputSchema = z.strictObject({
			path: absoluteLocalPathStringSchema.describe("Absolute filesystem path to a managed PE assembly"),
			...managedInspectionBudgetShape,
			max_descriptor_bytes: z.int().min(PROTOBUF_DESCRIPTOR_BUDGET.minimum).max(PROTOBUF_DESCRIPTOR_BUDGET.maximum).default(PROTOBUF_DESCRIPTOR_BUDGET.default_value).describe("Maximum decoded FileDescriptorProto bytes to retain across the assembly; exceeding it fails without partial success"),
			max_descriptor_depth: z.int().min(PROTOBUF_DESCRIPTOR_DEPTH.minimum).max(PROTOBUF_DESCRIPTOR_DEPTH.maximum).default(PROTOBUF_DESCRIPTOR_DEPTH.default_value).describe("Maximum message nesting within one descriptor; exceeding it fails without partial success")
		});
		count$1 = z.int().nonnegative();
		methodSchema = z.strictObject({
			name: z.string(),
			input_type: z.string(),
			output_type: z.string(),
			client_streaming: z.boolean(),
			server_streaming: z.boolean()
		});
		descriptorSchema = z.strictObject({
			/** The type whose static constructor holds the descriptor. */
			type: z.string(),
			/** That static constructor's MethodDef token. */
			method_token: z.string(),
			/** `assembly` when recovered from the static constructor's literals; `well-known` when added from the bundled protobuf types. */
			source: z.enum(["assembly", "well-known"]),
			file: z.string(),
			package: z.string(),
			syntax: z.string(),
			dependencies: z.array(z.string()),
			message_types: z.array(z.string()),
			enum_types: z.array(z.string()),
			services: z.array(z.strictObject({
				name: z.string(),
				methods: z.array(methodSchema)
			})),
			bytes: count$1,
			sha256: digestSchema
		});
		protobufDescriptorsSchema = z.strictObject({
			artifact: artifactReportSourceSchema(count$1),
			descriptors: z.array(descriptorSchema),
			/**
			* A FileDescriptorSet of every recovered file, dependencies first, with
			* the well-known protobuf files they import; null when none was recovered.
			*/
			descriptor_set: z.strictObject({
				bytes: count$1,
				sha256: digestSchema,
				base64: z.string()
			}).nullable(),
			/** Imports neither recovered nor bundled; a registry built from the set lacks them. */
			missing_dependencies: z.array(z.string()),
			/** `FromBase64String` sites whose concatenated literals are not a FileDescriptorProto. */
			rejected: z.array(z.strictObject({
				type: z.string(),
				method_token: z.string(),
				reason: z.string()
			})),
			coverage: z.strictObject({
				status: coverageStatusSchema,
				static_constructors: count$1,
				decode_sites: count$1
			}),
			limitations: z.array(z.string().min(1))
		});
	})))();
}

// dist/domain/analysisView/protobufDescriptorsView.js
var SUMMARY_FILES, SUMMARY_MISSING, SUMMARY_TEXT_UNITS, count, protobufDescriptorsSummarySchema, projectProtobufDescriptorsView;
function init_protobufDescriptorsView() {
	return (init_protobufDescriptorsView = __esmMin((() => {
		init_analysisViewBase();
		init_protobufDescriptors();
		init_analysisViewParent();
		init_boundedList();
		init_analysisViewText();
		SUMMARY_FILES = 32;
		SUMMARY_MISSING = 16;
		SUMMARY_TEXT_UNITS = 200;
		count = z.int().nonnegative();
		protobufDescriptorsSummarySchema = protobufDescriptorsSchema.pick({
			artifact: true,
			coverage: true
		}).extend({
			missing_dependencies: z.array(z.string()),
			missing_dependency_count: count,
			files: z.array(z.strictObject({
				file: z.string(),
				package: z.string(),
				source: z.enum(["assembly", "well-known"]),
				message_count: count,
				service_count: count,
				method_count: count
			})),
			file_count: count,
			descriptor_set: z.strictObject({
				bytes: count,
				sha256: z.string()
			}).nullable(),
			rejected_count: count,
			text_truncated: z.boolean(),
			limitation_count: count
		});
		projectProtobufDescriptorsView = createSummaryReportProjector(protobufDescriptorsSchema, "Protobuf descriptor Evidence supports the summary view.", (parent, view, report) => {
			const text = createSummaryTextBound(SUMMARY_TEXT_UNITS);
			const listed = boundedList(report.descriptors, SUMMARY_FILES);
			const missing = boundedList(report.missing_dependencies, SUMMARY_MISSING);
			const summary = {
				artifact: report.artifact,
				coverage: report.coverage,
				missing_dependencies: missing.items.map((name) => text.clip(name)),
				missing_dependency_count: report.missing_dependencies.length,
				files: listed.items.map((descriptor) => ({
					file: text.clip(descriptor.file),
					package: text.clip(descriptor.package),
					source: descriptor.source,
					message_count: descriptor.message_types.length,
					service_count: descriptor.services.length,
					method_count: descriptor.services.reduce((total, { methods }) => total + methods.length, 0)
				})),
				file_count: report.descriptors.length,
				descriptor_set: report.descriptor_set === null ? null : {
					bytes: report.descriptor_set.bytes,
					sha256: report.descriptor_set.sha256
				},
				rejected_count: report.rejected.length,
				text_truncated: text.truncated,
				limitation_count: report.limitations.length
			};
			const { evidenceId } = parent;
			const required = [
				...omissionNotice(listed, "files", evidenceId, "omits"),
				...omissionNotice(missing, "missing imports", evidenceId),
				...text.truncationNotice(evidenceId)
			];
			return artifactSummaryView(parent, view, {
				operation: "recover_protobuf_descriptors",
				summary,
				examined: summary.file_count,
				reportLimitations: report.limitations,
				requiredLimitations: required
			});
		});
	})))();
}

// dist/domain/analysisView/summarySchemas/protobufDescriptorsSummarySchema.js
var protobufDescriptorsSummaryViewResultSchema;
function init_protobufDescriptorsSummarySchema() {
	return (init_protobufDescriptorsSummarySchema = __esmMin((() => {
		init_analysisViewBase();
		init_protobufDescriptorsView();
		protobufDescriptorsSummaryViewResultSchema = producerSummarySchema("recover_protobuf_descriptors", protobufDescriptorsSummarySchema);
	})))();
}

export { PROTOBUF_DESCRIPTORS_FORMAT, init_protobufDescriptors, init_protobufDescriptorsSummarySchema, init_protobufDescriptorsView, projectProtobufDescriptorsView, protobufDescriptorBudgetLimit, protobufDescriptorDepthLimit, protobufDescriptorsSchema, protobufDescriptorsSummaryViewResultSchema, recoverProtobufDescriptorsInputSchema };