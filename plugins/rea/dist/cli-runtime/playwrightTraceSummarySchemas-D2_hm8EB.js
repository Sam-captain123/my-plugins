import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { MAX_JSON_DEPTH, absoluteLocalPathStringSchema, digestSchema, init_coverage, init_digests, init_immutableJson, init_jsonValue, init_localPath, init_parameterBudget, init_schemaAnnotations, isImmutableJsonSnapshot, jsonValueSchema, knownCoverageStatusSchema, localPathStringSchema, parameterBudgetDefaultsFor, parameterBudgetLimit, prefixedDigestSchema, presentRootDiscriminator } from "./cliOutput-BEhRRYpR.js";
import { appendToMapList, init_appendToMapList } from "./peSectionHeader-DEa34S86.js";
import { init_result, ok } from "./cliBuiltinArguments-0yBMiUKC.js";
import { analysisViewCoverageSchema, artifactSchema, artifactSummaryViewFields, boundedViewLimitations, init_analysisViewBase, init_analysisViewCoverage, init_viewParentIdentity, producerSummarySchema, summaryViewResultBase, viewPageVariants, viewParentIdentity, viewResultBaseFields } from "./analysisViewBase-BjftrRzU.js";
import { init_analysisViewErrors, invalidAnalysisView } from "./analysisViewErrors-CSxe6oNc.js";
import { WIDEST_VIEW_PAGE_COVERAGE, init_analysisViewPageBudget } from "./analysisViewPageBudget-B6So8M6N.js";
import { filterSet, init_byteBoundedViewRows, init_selectViewRows, matchingViewFields, pickFields, selectViewPageWithSingleRowFallback } from "./byteBoundedViewRows-CmVxU_lo.js";
import { completeDelivery, init_analysisViewShape, ownedView, summaryDelivery, summaryViewSchema } from "./analysisViewShape-CFFKelmr.js";
import { createAnalysisViewResultReader, createReportProjector, createSummaryReportProjector, init_analysisViewParent } from "./analysisViewParent-Bxor3Mwo.js";
import { analysisTextPage, analysisTextPageItemSchema, byteBoundedAnalysisTextPage, init_analysisViewText } from "./analysisViewText-ChzCBdBL.js";
import { analysisViewPageFields, init_analysisViewPageFields } from "./analysisViewPageFields-BRsJC2t8.js";
import { featureTraceSummarySchema, featureTraceViewCollections, featureTraceViewContextSchema, init_featureTraceView } from "./endpointComparisonView-nT8MgMaO.js";
import { z } from "zod";
import { constants } from "node:buffer";

// dist/domain/apiContract/apiContract.js
var API_CONTRACT_MAX_FILE_BYTES, API_CONTRACT_FACT_BYTES, API_CONTRACT_OPERATION, API_CONTRACT_PROVIDER, apiContractArtifactSchema, apiContractOperationSchema, apiContractPathReferenceSchema, apiContractDiagnosticSchema, apiContractSchema;
function init_apiContract() {
	return (init_apiContract = __esmMin((() => {
		init_digests();
		init_localPath();
		API_CONTRACT_MAX_FILE_BYTES = 32 * 1024 * 1024;
		API_CONTRACT_FACT_BYTES = 32 * 1024 * 1024;
		API_CONTRACT_OPERATION = "inspect_api_contract";
		API_CONTRACT_PROVIDER = {
			id: "rea-api-contract",
			name: "REA offline API contract inventory",
			version: "1"
		};
		apiContractArtifactSchema = z.strictObject({
			path: localPathStringSchema,
			sha256: digestSchema,
			bytes: z.int().nonnegative()
		});
		apiContractOperationSchema = z.strictObject({
			operation_id: prefixedDigestSchema("api_operation"),
			operation_key: prefixedDigestSchema("api_operation_key"),
			method: z.string(),
			path: z.string(),
			declared_id: z.string().nullable(),
			source_pointer: z.string(),
			state: z.enum(["declared", "unknown"]),
			reason: z.enum(["unresolved-path-item-reference", "malformed-operation"]).nullable()
		});
		apiContractPathReferenceSchema = z.strictObject({
			reference_id: prefixedDigestSchema("api_path_reference"),
			path: z.string(),
			source_pointer: z.string(),
			reference: z.string().nullable(),
			credential_redacted: z.boolean(),
			state: z.enum([
				"unresolved",
				"malformed",
				"resolved"
			]),
			target_pointer: z.string().optional(),
			reason: z.enum([
				"external-reference",
				"invalid-fragment",
				"missing-target",
				"invalid-target",
				"cyclic-reference",
				"conflicting-fields"
			]).optional()
		});
		apiContractDiagnosticSchema = z.strictObject({
			diagnostic_id: prefixedDigestSchema("api_contract_diagnostic"),
			source_pointer: z.string(),
			code: z.enum([
				"invalid-info",
				"invalid-paths",
				"invalid-path-key",
				"invalid-path-item",
				"invalid-path-reference",
				"invalid-operation",
				"invalid-operation-id",
				"unknown-path-item-field",
				"invalid-additional-operations",
				"invalid-additional-method"
			]),
			message: z.string()
		});
		apiContractSchema = z.strictObject({
			contract_id: prefixedDigestSchema("api_contract"),
			format: z.literal("openapi-json"),
			openapi: z.string(),
			artifact: apiContractArtifactSchema,
			info: z.strictObject({
				title: z.string().nullable(),
				version: z.string().nullable()
			}),
			operations: z.array(apiContractOperationSchema),
			path_item_references: z.array(apiContractPathReferenceSchema),
			diagnostics: z.array(apiContractDiagnosticSchema),
			summary: z.strictObject({
				operation_slots: z.int().nonnegative(),
				declared: z.int().nonnegative(),
				unknown: z.int().nonnegative(),
				unresolved_path_items: z.int().nonnegative(),
				diagnostics: z.int().nonnegative()
			}),
			source_coverage: z.strictObject({
				scope: z.enum(["inline-path-operations", "path-operations"]),
				status: z.enum(["complete-within-scope", "partial"]),
				paths_state: z.enum([
					"object",
					"absent",
					"malformed"
				]),
				path_entries_examined: z.int().nonnegative(),
				reference_resolution: z.enum(["not-attempted", "same-document-path-items"]),
				schema_validation: z.literal("not-performed"),
				duplicate_json_members: z.literal("last-value-wins")
			}),
			limitations: z.array(z.string())
		});
	})))();
}

// dist/domain/apiContract/graphqlContract.js
var GRAPHQL_CONTRACT_LIMITS, GRAPHQL_CONTRACT_PROFILE, graphqlSourceSchema, graphqlTypeSchema, graphqlFieldSchema, graphqlDefinitionSchema, graphqlReferenceSchema, graphqlSpreadSchema, graphqlDiagnosticSchema, graphqlContractSchema;
function init_graphqlContract() {
	return (init_graphqlContract = __esmMin((() => {
		init_coverage();
		init_digests();
		init_apiContract();
		GRAPHQL_CONTRACT_LIMITS = {
			lexicalTokens: 262144,
			comments: 65536,
			astDepth: 128
		};
		GRAPHQL_CONTRACT_PROFILE = "graphql-sdl-field-bindings-v1";
		graphqlSourceSchema = z.strictObject({
			role: z.enum(["schema", "operations"]),
			sha256: digestSchema,
			start_utf16: z.int().nonnegative(),
			end_utf16: z.int().nonnegative(),
			line: z.int().positive(),
			column: z.int().positive()
		});
		graphqlTypeSchema = z.strictObject({
			type_id: prefixedDigestSchema("graphql_type"),
			name: z.string(),
			kind: z.enum([
				"object",
				"interface",
				"input-object",
				"scalar",
				"enum",
				"union"
			]),
			extension: z.boolean(),
			interfaces: z.array(z.string()),
			members: z.array(z.string()),
			source: graphqlSourceSchema
		});
		graphqlFieldSchema = z.strictObject({
			field_id: prefixedDigestSchema("graphql_field"),
			field_key: z.string(),
			owner_type_id: graphqlTypeSchema.shape.type_id,
			owner_type_name: z.string(),
			kind: z.enum(["output", "input"]),
			name: z.string(),
			type_ref: z.string(),
			named_type: z.string(),
			source: graphqlSourceSchema
		});
		graphqlDefinitionSchema = z.strictObject({
			definition_id: prefixedDigestSchema("graphql_definition"),
			kind: z.enum([
				"query",
				"mutation",
				"subscription",
				"fragment"
			]),
			name: z.string().nullable(),
			type_condition: z.string().nullable(),
			source: graphqlSourceSchema
		});
		graphqlReferenceSchema = z.strictObject({
			reference_id: prefixedDigestSchema("graphql_reference"),
			definition_id: graphqlDefinitionSchema.shape.definition_id,
			parent_reference_id: prefixedDigestSchema("graphql_reference").nullable(),
			field_name: z.string(),
			response_key: z.string(),
			parent_type_name: z.string().nullable(),
			schema_field_id: graphqlFieldSchema.shape.field_id.nullable(),
			result_type: z.string().nullable(),
			state: z.enum([
				"resolved",
				"model-only",
				"unknown"
			]),
			reason: z.enum([
				"schema-model-unavailable",
				"parent-type-unavailable",
				"unknown-field",
				"no-sdl-source"
			]).nullable(),
			source: graphqlSourceSchema
		});
		graphqlSpreadSchema = z.strictObject({
			spread_id: prefixedDigestSchema("graphql_spread"),
			definition_id: graphqlDefinitionSchema.shape.definition_id,
			parent_reference_id: graphqlReferenceSchema.shape.reference_id.nullable(),
			name: z.string(),
			target_definition_id: graphqlDefinitionSchema.shape.definition_id.nullable(),
			matching_definitions: z.int().nonnegative(),
			state: z.enum([
				"resolved",
				"missing",
				"ambiguous"
			]),
			source: graphqlSourceSchema
		});
		graphqlDiagnosticSchema = z.strictObject({
			diagnostic_id: prefixedDigestSchema("graphql_diagnostic"),
			code: z.string(),
			message: z.string(),
			source_role: graphqlSourceSchema.shape.role,
			source: graphqlSourceSchema.nullable()
		});
		graphqlContractSchema = z.strictObject({
			kind: z.literal("graphql-contract"),
			format: z.literal("graphql-sdl"),
			contract_id: prefixedDigestSchema("graphql_contract"),
			decoder_profile: z.literal(GRAPHQL_CONTRACT_PROFILE),
			interpreter: z.strictObject({
				id: z.literal("graphql-js"),
				version: z.string()
			}),
			artifact: apiContractArtifactSchema,
			operations_artifact: apiContractArtifactSchema.nullable(),
			offset_units: z.literal("utf16-code-units"),
			model_roots: z.strictObject({
				query: z.string().nullable(),
				mutation: z.string().nullable(),
				subscription: z.string().nullable()
			}),
			types: z.array(graphqlTypeSchema),
			fields: z.array(graphqlFieldSchema),
			definitions: z.array(graphqlDefinitionSchema),
			references: z.array(graphqlReferenceSchema),
			fragment_spreads: z.array(graphqlSpreadSchema),
			diagnostics: z.array(graphqlDiagnosticSchema),
			summary: z.strictObject({
				types: z.int().nonnegative(),
				fields: z.int().nonnegative(),
				definitions: z.int().nonnegative(),
				references: z.int().nonnegative(),
				unknown_references: z.int().nonnegative(),
				model_only_references: z.int().nonnegative(),
				fragment_spreads: z.int().nonnegative(),
				unresolved_spreads: z.int().nonnegative(),
				diagnostics: z.int().nonnegative()
			}),
			source_coverage: z.strictObject({
				status: z.enum(["complete-within-scope", "partial"]),
				schema_declarations: z.enum([...knownCoverageStatusSchema.options, "unavailable"]),
				schema_model: z.enum(["constructed", "unavailable"]),
				operations: z.enum([
					...knownCoverageStatusSchema.options,
					"unavailable",
					"not-supplied"
				]),
				operation_validation: z.literal("field-resolution-only"),
				endpoint_behavior: z.literal("unknown")
			}),
			limitations: z.array(z.string())
		});
	})))();
}

// dist/domain/apiContract/graphqlContractQuery.js
var page$2, graphqlContractViewRequestSchema;
function init_graphqlContractQuery() {
	return (init_graphqlContractQuery = __esmMin((() => {
		init_analysisViewPageFields();
		init_graphqlContract();
		page$2 = analysisViewPageFields("graphql-contract");
		graphqlContractViewRequestSchema = z.discriminatedUnion("collection", [
			z.strictObject({
				...page$2,
				collection: z.literal("types"),
				type_ids: z.array(graphqlTypeSchema.shape.type_id).optional(),
				names: z.array(z.string()).optional(),
				fields: z.array(graphqlTypeSchema.keyof()).optional()
			}),
			z.strictObject({
				...page$2,
				collection: z.literal("fields"),
				field_ids: z.array(graphqlFieldSchema.shape.field_id).optional(),
				field_keys: z.array(z.string()).optional(),
				owner_type_names: z.array(z.string()).optional(),
				fields: z.array(graphqlFieldSchema.keyof()).optional()
			}),
			z.strictObject({
				...page$2,
				collection: z.literal("definitions"),
				definition_ids: z.array(graphqlDefinitionSchema.shape.definition_id).optional(),
				names: z.array(z.string()).optional(),
				kinds: z.array(graphqlDefinitionSchema.shape.kind).optional(),
				fields: z.array(graphqlDefinitionSchema.keyof()).optional()
			}),
			z.strictObject({
				...page$2,
				collection: z.literal("references"),
				reference_ids: z.array(graphqlReferenceSchema.shape.reference_id).optional(),
				definition_ids: z.array(graphqlDefinitionSchema.shape.definition_id).optional(),
				schema_field_ids: z.array(graphqlFieldSchema.shape.field_id).optional(),
				states: z.array(graphqlReferenceSchema.shape.state).optional(),
				fields: z.array(graphqlReferenceSchema.keyof()).optional()
			}),
			z.strictObject({
				...page$2,
				collection: z.literal("fragment-spreads"),
				definition_ids: z.array(graphqlDefinitionSchema.shape.definition_id).optional(),
				names: z.array(z.string()).optional(),
				states: z.array(graphqlSpreadSchema.shape.state).optional(),
				fields: z.array(graphqlSpreadSchema.keyof()).optional()
			}),
			z.strictObject({
				...page$2,
				collection: z.literal("diagnostics"),
				codes: z.array(z.string()).optional(),
				fields: z.array(graphqlDiagnosticSchema.keyof()).optional()
			})
		]);
	})))();
}

// dist/domain/playwrightTrace/playwrightTrace.js
var PLAYWRIGHT_TRACE_OPERATION, PLAYWRIGHT_TRACE_PROVIDER, TRACE_REPORTED_RECORD_DEPTH, PLAYWRIGHT_TRACE_LIMIT_BOUNDS, traceLimitField, playwrightTraceLimitsSchema, playwrightTraceLimits, playwrightTraceLimit, playwrightTraceLimitRecovery, traceMemberSchema, traceSourceSchema, traceResourceReferenceSchema, traceEventSchema, traceDiagnosticSchema, traceStreamSchema, playwrightTraceSchema;
function init_playwrightTrace() {
	return (init_playwrightTrace = __esmMin((() => {
		init_digests();
		init_localPath();
		init_jsonValue();
		init_parameterBudget();
		PLAYWRIGHT_TRACE_OPERATION = "inspect_playwright_trace";
		PLAYWRIGHT_TRACE_PROVIDER = {
			id: "rea-playwright-trace",
			name: "REA offline Playwright trace inventory",
			version: "1"
		};
		TRACE_REPORTED_RECORD_DEPTH = 4;
		PLAYWRIGHT_TRACE_LIMIT_BOUNDS = {
			archive_bytes: {
				default_value: 256 * 1024 * 1024,
				maximum: Number.MAX_SAFE_INTEGER,
				unit: "bytes"
			},
			decoded_bytes: {
				default_value: 32 * 1024 * 1024,
				maximum: Number.MAX_SAFE_INTEGER,
				unit: "bytes"
			},
			facts_bytes: {
				default_value: 32 * 1024 * 1024,
				maximum: Number.MAX_SAFE_INTEGER,
				unit: "bytes"
			},
			metadata_bytes: {
				default_value: 4 * 1024 * 1024,
				maximum: Number.MAX_SAFE_INTEGER,
				unit: "bytes"
			},
			line_bytes: {
				default_value: 4 * 1024 * 1024,
				maximum: constants.MAX_STRING_LENGTH,
				unit: "bytes"
			},
			nesting_depth: {
				default_value: 64,
				maximum: MAX_JSON_DEPTH - TRACE_REPORTED_RECORD_DEPTH,
				unit: "count"
			}
		};
		traceLimitField = (field) => z.int().min(1).max(PLAYWRIGHT_TRACE_LIMIT_BOUNDS[field].maximum).optional();
		playwrightTraceLimitsSchema = z.strictObject({
			archive_bytes: traceLimitField("archive_bytes"),
			decoded_bytes: traceLimitField("decoded_bytes"),
			facts_bytes: traceLimitField("facts_bytes"),
			metadata_bytes: traceLimitField("metadata_bytes"),
			line_bytes: traceLimitField("line_bytes"),
			nesting_depth: traceLimitField("nesting_depth")
		});
		playwrightTraceLimits = parameterBudgetDefaultsFor(PLAYWRIGHT_TRACE_LIMIT_BOUNDS);
		playwrightTraceLimit = (field, limits) => parameterBudgetLimit(`trace_limits.${field}`, {
			...PLAYWRIGHT_TRACE_LIMIT_BOUNDS[field],
			minimum: 1
		}, limits[field]);
		playwrightTraceLimitRecovery = (field, limits) => ({
			retryable: false,
			limit: playwrightTraceLimit(field, limits)
		});
		traceMemberSchema = z.strictObject({
			member_id: prefixedDigestSchema("trace_member"),
			path: z.string().describe("Original ZIP member name reported by the reader"),
			logical_path: z.string().describe("Separate reader-normalized logical path"),
			kind: z.enum([
				"file",
				"directory",
				"symlink",
				"slice",
				"metadata"
			]),
			declared_bytes: z.int().nonnegative().nullable(),
			declared_compressed_bytes: z.int().nonnegative().nullable(),
			encrypted: z.boolean(),
			decoded: z.boolean(),
			limitations: z.array(z.string())
		});
		traceSourceSchema = z.strictObject({
			member_id: prefixedDigestSchema("trace_member"),
			line: z.int().positive(),
			record_pointer: z.string()
		});
		traceResourceReferenceSchema = z.strictObject({
			path: z.string(),
			source_pointer: z.string(),
			state: z.enum([
				"present-unread",
				"missing",
				"ambiguous",
				"unavailable"
			]),
			member_id: traceMemberSchema.shape.member_id.nullable(),
			matching_members: z.int().nonnegative()
		});
		traceEventSchema = z.strictObject({
			event_id: prefixedDigestSchema("trace_event"),
			stream_id: prefixedDigestSchema("trace_stream"),
			ordinal: z.int().nonnegative(),
			source: traceSourceSchema,
			kind: z.enum([
				"action-before",
				"action-after",
				"console",
				"network",
				"screenshot"
			]),
			call_id: z.string().nullable(),
			page_id: z.string().nullable(),
			time: z.number().finite().nullable(),
			method: z.string().nullable(),
			url: z.string().nullable(),
			status: z.number().finite().nullable(),
			text: z.string().nullable(),
			selector: z.string().nullable(),
			resource_references: z.array(traceResourceReferenceSchema),
			credential_redacted: z.boolean(),
			reported: jsonValueSchema,
			numeric_literals: z.array(z.strictObject({
				pointer: z.string(),
				literal: z.string()
			})),
			redactions: z.array(z.strictObject({
				pointer: z.string(),
				reason: z.string()
			}))
		});
		traceDiagnosticSchema = z.strictObject({
			diagnostic_id: prefixedDigestSchema("trace_diagnostic"),
			member_id: traceMemberSchema.shape.member_id.nullable(),
			line: z.int().positive().nullable(),
			code: z.string(),
			message: z.string()
		});
		traceStreamSchema = z.strictObject({
			stream_id: traceEventSchema.shape.stream_id,
			member_id: traceMemberSchema.shape.member_id,
			role: z.enum(["trace", "network"]),
			version: z.literal(10).nullable(),
			state: z.enum([
				"supported",
				"unknown",
				"unavailable"
			]),
			lines: z.int().nonnegative(),
			supported_events: z.int().nonnegative(),
			omitted_event_types: z.array(z.strictObject({
				type: z.string(),
				count: z.int().nonnegative()
			})),
			producer: z.strictObject({
				playwright_version: z.string().nullable(),
				browser_name: z.string().nullable(),
				origin: z.string().nullable()
			}).nullable()
		});
		playwrightTraceSchema = z.strictObject({
			kind: z.literal("playwright-trace"),
			trace_id: prefixedDigestSchema("playwright_trace"),
			decoder_profile: z.literal("playwright-trace-v10"),
			artifact: z.strictObject({
				path: localPathStringSchema,
				sha256: digestSchema,
				bytes: z.int().nonnegative()
			}),
			ordering: z.literal("per-stream-source-order-only"),
			streams: z.array(traceStreamSchema),
			members: z.array(traceMemberSchema),
			events: z.array(traceEventSchema),
			diagnostics: z.array(traceDiagnosticSchema),
			summary: z.strictObject({
				events: z.int().nonnegative(),
				action_before: z.int().nonnegative(),
				action_after: z.int().nonnegative(),
				console: z.int().nonnegative(),
				network: z.int().nonnegative(),
				screenshots: z.int().nonnegative(),
				unavailable_references: z.int().nonnegative()
			}),
			source_coverage: z.strictObject({
				recording_completeness: z.literal("unknown"),
				interpretation: z.enum(["scoped", "partial"]),
				resource_contents: z.literal("not-decoded")
			}),
			limitations: z.array(z.string())
		});
	})))();
}

// dist/domain/playwrightTrace/playwrightTraceQuery.js
var page$1, playwrightTraceViewRequestSchema, inspectPlaywrightTraceInputSchema;
function init_playwrightTraceQuery() {
	return (init_playwrightTraceQuery = __esmMin((() => {
		init_localPath();
		init_playwrightTrace();
		page$1 = {
			kind: z.literal("playwright-trace"),
			offset: z.int().nonnegative().default(0),
			limit: z.int().positive().default(32)
		};
		playwrightTraceViewRequestSchema = z.discriminatedUnion("collection", [
			z.strictObject({
				...page$1,
				collection: z.literal("event-text"),
				event_id: traceEventSchema.shape.event_id,
				limit: z.int().positive().default(2048)
			}),
			z.strictObject({
				...page$1,
				collection: z.literal("streams"),
				stream_ids: z.array(traceStreamSchema.shape.stream_id).optional(),
				fields: z.array(traceStreamSchema.keyof()).optional()
			}),
			z.strictObject({
				...page$1,
				collection: z.literal("events"),
				event_ids: z.array(traceEventSchema.shape.event_id).optional(),
				stream_ids: z.array(traceEventSchema.shape.stream_id).optional(),
				kinds: z.array(traceEventSchema.shape.kind).optional(),
				call_ids: z.array(z.string()).optional(),
				fields: z.array(z.enum([...traceEventSchema.keyof().options, "text_preview"])).optional()
			}),
			z.strictObject({
				...page$1,
				collection: z.literal("members"),
				member_ids: z.array(traceMemberSchema.shape.member_id).optional(),
				paths: z.array(z.string()).optional().describe("Exact original ZIP member names; logical_path is separate"),
				fields: z.array(traceMemberSchema.keyof()).optional()
			}),
			z.strictObject({
				...page$1,
				collection: z.literal("diagnostics"),
				codes: z.array(z.string()).optional(),
				fields: z.array(traceDiagnosticSchema.keyof()).optional()
			})
		]);
		inspectPlaywrightTraceInputSchema = z.strictObject({
			path: absoluteLocalPathStringSchema.describe("Absolute path to an offline Playwright v10 trace ZIP"),
			detail: z.enum(["summary", "complete"]).default("summary"),
			trace_limits: playwrightTraceLimitsSchema.optional().describe(`Import admission for this call; omitted fields use ${JSON.stringify(playwrightTraceLimits())}. archive_bytes bounds the trace ZIP, metadata_bytes its directory reads, decoded_bytes the decoded stream bytes, line_bytes one record line, nesting_depth one record's JSON nesting, and facts_bytes the retained facts (record parser nodes are facts_bytes / 256). A refusal reports the field in details.limit; paging does not raise these.`),
			view: playwrightTraceViewRequestSchema.optional().describe("Return this selected page immediately; complete supported Evidence is retained")
		});
	})))();
}

// dist/domain/apiContract/apiContractQuery.js
var page, apiContractViewRequestSchema, API_CONTRACT_FILE_BYTES_BUDGET, apiContractFileBytesLimit, apiContractFileBytesSchema, commonInput, selectionDescription, inspectApiContractInputSchema;
function init_apiContractQuery() {
	return (init_apiContractQuery = __esmMin((() => {
		init_analysisViewPageFields();
		init_localPath();
		init_parameterBudget();
		init_graphqlContractQuery();
		init_apiContract();
		init_schemaAnnotations();
		page = analysisViewPageFields("api-contract");
		apiContractViewRequestSchema = z.discriminatedUnion("collection", [
			z.strictObject({
				...page,
				collection: z.literal("operations"),
				operation_ids: z.array(apiContractOperationSchema.shape.operation_id).optional(),
				operation_keys: z.array(apiContractOperationSchema.shape.operation_key).optional(),
				methods: z.array(z.string()).optional(),
				paths: z.array(z.string()).optional(),
				declared_ids: z.array(z.string()).optional(),
				states: z.array(apiContractOperationSchema.shape.state).optional(),
				fields: z.array(apiContractOperationSchema.keyof()).optional()
			}),
			z.strictObject({
				...page,
				collection: z.literal("path-item-references"),
				reference_ids: z.array(apiContractPathReferenceSchema.shape.reference_id).optional(),
				states: z.array(apiContractPathReferenceSchema.shape.state).optional(),
				fields: z.array(apiContractPathReferenceSchema.keyof()).optional()
			}),
			z.strictObject({
				...page,
				collection: z.literal("diagnostics"),
				codes: z.array(apiContractDiagnosticSchema.shape.code).optional(),
				fields: z.array(apiContractDiagnosticSchema.keyof()).optional()
			})
		]);
		API_CONTRACT_FILE_BYTES_BUDGET = {
			minimum: 1,
			maximum: API_CONTRACT_MAX_FILE_BYTES,
			default_value: API_CONTRACT_MAX_FILE_BYTES,
			unit: "bytes"
		};
		apiContractFileBytesLimit = (effectiveValue, requiredValue) => ({
			...parameterBudgetLimit("max_file_bytes", API_CONTRACT_FILE_BYTES_BUDGET, effectiveValue),
			...requiredValue === undefined ? {} : { required_value: requiredValue }
		});
		apiContractFileBytesSchema = z.int().positive().max(API_CONTRACT_FILE_BYTES_BUDGET.maximum).default(API_CONTRACT_FILE_BYTES_BUDGET.default_value).describe("Maximum bytes per input document (up to 32 MiB); reply paging does not increase parser allowances");
		commonInput = {
			path: absoluteLocalPathStringSchema.describe("Absolute path to a local API contract document"),
			max_file_bytes: apiContractFileBytesSchema,
			detail: z.enum(["summary", "complete"]).default("summary")
		};
		selectionDescription = "Return this selected page immediately; complete Evidence is retained and view takes precedence over detail";
		inspectApiContractInputSchema = presentRootDiscriminator(z.union([z.strictObject({
			...commonInput,
			format: z.literal("openapi-json").default("openapi-json"),
			view: apiContractViewRequestSchema.optional().describe(selectionDescription)
		}), z.strictObject({
			...commonInput,
			format: z.literal("graphql-sdl"),
			operations_path: absoluteLocalPathStringSchema.optional().describe("Optional absolute path to one local GraphQL operation/fragment document; parsed without execution"),
			view: graphqlContractViewRequestSchema.optional().describe(selectionDescription)
		})]), "format");
	})))();
}

// dist/domain/analysisView/graphqlContractView.js
var graphqlContractViewContextSchema, requiredFields$2, graphqlContractViewItemsSchema, referenceDefaults, selectRows$2, projectGraphqlContractView;
function init_graphqlContractView() {
	return (init_graphqlContractView = __esmMin((() => {
		init_analysisViewBase();
		init_viewParentIdentity();
		init_graphqlContract();
		init_graphqlContractQuery();
		init_result();
		init_analysisViewShape();
		init_analysisViewCoverage();
		init_analysisViewErrors();
		init_byteBoundedViewRows();
		init_selectViewRows();
		graphqlContractViewContextSchema = graphqlContractSchema.omit({
			types: true,
			fields: true,
			definitions: true,
			references: true,
			fragment_spreads: true,
			diagnostics: true,
			limitations: true
		});
		requiredFields$2 = {
			types: {
				type_id: true,
				source: true
			},
			fields: {
				field_id: true,
				owner_type_id: true,
				source: true
			},
			definitions: {
				definition_id: true,
				source: true
			},
			references: {
				reference_id: true,
				definition_id: true,
				source: true,
				state: true,
				reason: true
			},
			fragment_spreads: {
				spread_id: true,
				definition_id: true,
				source: true,
				state: true
			},
			diagnostics: {
				diagnostic_id: true,
				source: true,
				source_role: true,
				code: true
			}
		};
		graphqlContractViewItemsSchema = z.union([
			z.array(graphqlTypeSchema.partial().required(requiredFields$2.types)),
			z.array(graphqlFieldSchema.partial().required(requiredFields$2.fields)),
			z.array(graphqlDefinitionSchema.partial().required(requiredFields$2.definitions)),
			z.array(graphqlReferenceSchema.partial().required(requiredFields$2.references)),
			z.array(graphqlSpreadSchema.partial().required(requiredFields$2.fragment_spreads)),
			z.array(graphqlDiagnosticSchema.partial().required(requiredFields$2.diagnostics))
		]);
		referenceDefaults = [
			"field_name",
			"response_key",
			"parent_type_name",
			"schema_field_id",
			"result_type",
			"parent_reference_id"
		];
		selectRows$2 = (report, view, context) => {
			const select = (rows, filters, defaults, required) => {
				const keys = new Set(view.fields ?? defaults);
				for (const key of Object.keys(required)) keys.add(key);
				return selectViewPageWithSingleRowFallback(rows, view, {
					matches: matchingViewFields(filters),
					project: (row) => pickFields(row, keys)
				}, context, `GraphQL ${view.collection}`);
			};
			switch (view.collection) {
				case "types": return select(report.types, [["type_id", view.type_ids], ["name", view.names]], [
					"name",
					"kind",
					"extension"
				], requiredFields$2.types);
				case "fields": return select(report.fields, [
					["field_id", view.field_ids],
					["field_key", view.field_keys],
					["owner_type_name", view.owner_type_names]
				], [
					"field_key",
					"kind",
					"type_ref"
				], requiredFields$2.fields);
				case "definitions": return select(report.definitions, [
					["definition_id", view.definition_ids],
					["name", view.names],
					["kind", view.kinds]
				], [
					"name",
					"kind",
					"type_condition"
				], requiredFields$2.definitions);
				case "references": return select(report.references, [
					["reference_id", view.reference_ids],
					["definition_id", view.definition_ids],
					["schema_field_id", view.schema_field_ids],
					["state", view.states]
				], referenceDefaults, requiredFields$2.references);
				case "fragment-spreads": return select(report.fragment_spreads, [
					["definition_id", view.definition_ids],
					["name", view.names],
					["state", view.states]
				], [
					"name",
					"target_definition_id",
					"matching_definitions",
					"parent_reference_id"
				], requiredFields$2.fragment_spreads);
				case "diagnostics": return select(report.diagnostics, [["code", view.codes]], ["message"], requiredFields$2.diagnostics);
			}
		};
		projectGraphqlContractView = (parent, admitted, report) => {
			const view = ownedView(admitted, "summary", "graphql-contract");
			if (view === undefined) return invalidAnalysisView("GraphQL inventories support summary and graphql-contract pages.");
			const { types: _types, fields: _fields, definitions: _definitions, references: _references, fragment_spreads: _spreads, diagnostics: _diagnostics, limitations, ...context } = report;
			const shared = {
				...viewParentIdentity(parent, "inspect_api_contract"),
				limitations: boundedViewLimitations(parent, limitations),
				unknowns: context.source_coverage.status === "partial" ? ["Unresolved bindings, fragment edges or unavailable parsing/model stages limit this inventory; inspect references, fragment-spreads and diagnostics."] : []
			};
			if (view.kind === "summary") return ok({
				...shared,
				...artifactSummaryViewFields(view, context)
			});
			const envelope = {
				...shared,
				...context,
				view
			};
			return ok({
				...envelope,
				...selectRows$2(report, view, envelope)
			});
		};
	})))();
}

// dist/domain/analysisView/apiContractView.js
var apiContractViewContextSchema, requiredFields$1, apiContractViewItemsSchema, readReport, selectRows$1, projectApiContractView;
function init_apiContractView() {
	return (init_apiContractView = __esmMin((() => {
		init_analysisViewBase();
		init_viewParentIdentity();
		init_graphqlContract();
		init_graphqlContractView();
		init_apiContract();
		init_apiContractQuery();
		init_result();
		init_analysisViewParent();
		init_analysisViewShape();
		init_analysisViewCoverage();
		init_selectViewRows();
		init_byteBoundedViewRows();
		init_analysisViewErrors();
		apiContractViewContextSchema = apiContractSchema.omit({
			operations: true,
			path_item_references: true,
			diagnostics: true,
			limitations: true
		});
		requiredFields$1 = {
			operations: {
				operation_id: true,
				operation_key: true,
				source_pointer: true,
				state: true,
				reason: true
			},
			pathReferences: {
				reference_id: true,
				source_pointer: true,
				state: true,
				credential_redacted: true
			},
			diagnostics: {
				diagnostic_id: true,
				source_pointer: true,
				code: true
			}
		};
		apiContractViewItemsSchema = z.union([
			z.array(apiContractOperationSchema.partial().required(requiredFields$1.operations)),
			z.array(apiContractPathReferenceSchema.partial().required(requiredFields$1.pathReferences)),
			z.array(apiContractDiagnosticSchema.partial().required(requiredFields$1.diagnostics))
		]);
		readReport = createAnalysisViewResultReader(z.union([apiContractSchema, graphqlContractSchema]));
		selectRows$1 = (report, view, context) => {
			const select = (rows, filters, defaults, required) => {
				const fields = [...view.fields ?? defaults, ...Object.keys(required)];
				const referenceFields = view.collection === "path-item-references" ? [...fields, "reason"] : fields;
				return selectViewPageWithSingleRowFallback(rows, view, {
					matches: matchingViewFields(filters),
					project: (row) => pickFields(row, row.reason === undefined ? fields : referenceFields)
				}, context, `OpenAPI ${view.collection}`);
			};
			if (view.collection === "operations") {
				return select(report.operations, [
					["operation_id", view.operation_ids],
					["operation_key", view.operation_keys],
					["method", view.methods],
					["path", view.paths],
					["state", view.states],
					["declared_id", view.declared_ids]
				], [
					"method",
					"path",
					"declared_id"
				], requiredFields$1.operations);
			}
			if (view.collection === "path-item-references") {
				return select(report.path_item_references, [["reference_id", view.reference_ids], ["state", view.states]], [
					"path",
					"reference",
					"target_pointer"
				], requiredFields$1.pathReferences);
			}
			return select(report.diagnostics, [["code", view.codes]], ["message"], requiredFields$1.diagnostics);
		};
		projectApiContractView = (parent, admitted) => {
			const parsed = readReport(parent);
			if (!parsed.ok) return parsed;
			if (parsed.value.format === "graphql-sdl") return projectGraphqlContractView(parent, admitted, parsed.value);
			const view = ownedView(admitted, "summary", "api-contract");
			if (view === undefined) return invalidAnalysisView("API contract inventories support summary and api-contract pages.");
			const { operations: _operations, path_item_references: _references, diagnostics: _diagnostics, limitations, ...context } = parsed.value;
			const shared = {
				...viewParentIdentity(parent, API_CONTRACT_OPERATION),
				limitations: boundedViewLimitations(parent, limitations),
				unknowns: context.source_coverage.status === "partial" ? ["This inventory is partial. Inspect limitations for coverage and query path-item-references with states [\"unresolved\",\"malformed\"] and diagnostics for any retained source pointers."] : []
			};
			if (view.kind === "summary") return ok({
				...shared,
				...artifactSummaryViewFields(view, context)
			});
			const envelope = {
				...shared,
				...context,
				kind: "api-contract",
				view
			};
			return ok({
				...envelope,
				...selectRows$1(parsed.value, view, envelope)
			});
		};
	})))();
}

// dist/domain/analysisView/summarySchemas/apiContractSummarySchemas.js
var apiContractSummaryViewResultSchema, apiContractPageViewResultSchema, graphqlContractPageViewResultSchema;
function init_apiContractSummarySchemas() {
	return (init_apiContractSummarySchemas = __esmMin((() => {
		init_apiContract();
		init_apiContractQuery();
		init_graphqlContractQuery();
		init_analysisViewBase();
		init_apiContractView();
		init_graphqlContractView();
		apiContractSummaryViewResultSchema = producerSummarySchema("inspect_api_contract", z.union([apiContractViewContextSchema, graphqlContractViewContextSchema]));
		apiContractPageViewResultSchema = z.strictObject({
			...viewResultBaseFields,
			...apiContractViewContextSchema.shape,
			kind: z.literal("api-contract"),
			artifact: apiContractArtifactSchema,
			parent_operation: z.literal("inspect_api_contract"),
			view: apiContractViewRequestSchema,
			items: apiContractViewItemsSchema
		});
		graphqlContractPageViewResultSchema = z.strictObject({
			...viewResultBaseFields,
			...graphqlContractViewContextSchema.shape,
			parent_operation: z.literal("inspect_api_contract"),
			view: graphqlContractViewRequestSchema,
			items: graphqlContractViewItemsSchema
		});
	})))();
}

// dist/domain/evtxArchive/evtxArchive.js
var EVTX_ARCHIVE_MAX_FILE_BYTES, EVTX_ARCHIVE_MAX_RECORDS, EVTX_ARCHIVE_CHUNK_BYTES, EVTX_ARCHIVE_MAX_DIAGNOSTICS, EVTX_ARCHIVE_OPERATION, EVTX_ARCHIVE_PROVIDER, evtxArchiveArtifactSchema, recordIdSchema, evtxEventSchema, evtxDiagnosticSchema, evtxArchiveSchema;
function init_evtxArchive() {
	return (init_evtxArchive = __esmMin((() => {
		init_digests();
		init_localPath();
		EVTX_ARCHIVE_MAX_FILE_BYTES = 64 * 1024 * 1024;
		EVTX_ARCHIVE_MAX_RECORDS = 2e4;
		EVTX_ARCHIVE_CHUNK_BYTES = 65536;
		EVTX_ARCHIVE_MAX_DIAGNOSTICS = 1e4;
		EVTX_ARCHIVE_OPERATION = "inspect_evtx_archive";
		EVTX_ARCHIVE_PROVIDER = {
			id: "rea-evtx-archive",
			name: "REA offline Windows event log inventory",
			version: "1"
		};
		evtxArchiveArtifactSchema = z.strictObject({
			path: localPathStringSchema,
			sha256: digestSchema,
			bytes: z.int().nonnegative()
		});
		recordIdSchema = z.string().regex(/^(0|[1-9][0-9]{0,19})$/u);
		evtxEventSchema = z.strictObject({
			event_id: prefixedDigestSchema("evtx_event"),
			ordinal: z.int().nonnegative(),
			/** Chunk position the record was found in; the chunk's stated number may differ. */
			chunk_number: z.int().nonnegative(),
			/** Byte offset of the record inside its 64 KiB chunk. */
			chunk_offset: z.int().nonnegative(),
			/** Unsigned 64-bit record identifier as decimal text; repeated across wrapped logs. */
			event_record_id: recordIdSchema,
			/** Header FILETIME as UTC with its full 100-nanosecond precision. */
			header_timestamp: z.string().nullable(),
			header_timestamp_ms: z.int().nullable(),
			/** Bytes the record occupies, as its header states. */
			record_bytes: z.int().nonnegative()
		});
		evtxDiagnosticSchema = z.strictObject({
			diagnostic_id: prefixedDigestSchema("evtx_diagnostic"),
			/** Chunk sequence number that produced this diagnostic; null for file-wide facts. */
			chunk_number: z.int().nullable(),
			/** Ordinal of the event that produced this diagnostic; null for chunk-wide facts. */
			ordinal: z.int().nullable(),
			code: z.enum([
				"not-an-evtx-file",
				"invalid-header",
				"file-header-checksum-mismatch",
				"file-header-dirty",
				"chunk-number-mismatch",
				"next-record-id-mismatch",
				"invalid-chunk",
				"chunk-checksum-mismatch",
				"first-record-id-mismatch",
				"last-record-id-mismatch",
				"chunk-count-mismatch",
				"record-limit-reached",
				"diagnostic-limit-reached",
				"truncated-record"
			]),
			message: z.string()
		});
		evtxArchiveSchema = z.strictObject({
			archive_id: prefixedDigestSchema("evtx_archive"),
			format: z.literal("evtx"),
			artifact: evtxArchiveArtifactSchema,
			file_version: z.strictObject({
				major: z.int().nonnegative(),
				minor: z.int().nonnegative(),
				header_block_bytes: z.int().nonnegative(),
				/** Count declared by the file header, not inferred from its length. */
				chunk_count: z.int().nonnegative(),
				/** Complete chunk-sized slots physically present after the header. */
				physical_chunk_count: z.int().nonnegative()
			}),
			chunks: z.array(z.strictObject({
				chunk_number: z.int().nonnegative(),
				ordinal: z.int().nonnegative(),
				/** Bytes this chunk occupies in the file; a short final chunk stays short. */
				bytes: z.int().nonnegative(),
				first_event_record_id: recordIdSchema.nullable(),
				last_event_record_id: recordIdSchema.nullable(),
				first_timestamp_ms: z.int().nullable(),
				last_timestamp_ms: z.int().nullable(),
				events: z.int().nonnegative(),
				/** Header checksum matched, mismatched, or was not checked. */
				checksum: z.enum([
					"matched",
					"mismatched",
					"not-checked"
				])
			})),
			events: z.array(evtxEventSchema),
			/**
			* The listed window of record ordinals. `total` counts every record the walk
			* examined; repeat with `offset` set to `next_offset` for the next records.
			*/
			page: z.strictObject({
				offset: z.int().nonnegative(),
				limit: z.int().positive(),
				returned: z.int().nonnegative(),
				total: z.int().nonnegative(),
				next_offset: z.int().nonnegative().nullable()
			}),
			diagnostics: z.array(evtxDiagnosticSchema),
			/** `events` matches `page.total`, not the listed `page.returned`. */
			summary: z.strictObject({
				chunks: z.int().nonnegative(),
				events: z.int().nonnegative(),
				diagnostics: z.int().nonnegative()
			}),
			/** What this inventory did and did not examine, stated rather than implied. */
			source_coverage: z.strictObject({
				scope: z.literal("record-headers"),
				status: z.enum(["complete-within-scope", "partial"]),
				event_xml: z.literal("not-decoded"),
				typed_payload_values: z.literal("not-decoded"),
				templates: z.literal("not-resolved"),
				record_checksums: z.literal("not-verified"),
				network: z.literal("not-contacted")
			}),
			limitations: z.array(z.string())
		});
	})))();
}

// dist/domain/analysisView/evtxArchiveView.js
var evtxArchiveCompleteDeliveryShape, evtxArchiveSummaryDeliveryShape, evtxArchiveSummarySchema, projectEvtxArchiveView;
function init_evtxArchiveView() {
	return (init_evtxArchiveView = __esmMin((() => {
		init_viewParentIdentity();
		init_evtxArchive();
		init_result();
		init_analysisViewBase();
		init_analysisViewCoverage();
		init_analysisViewParent();
		init_analysisViewShape();
		evtxArchiveCompleteDeliveryShape = completeDelivery();
		evtxArchiveSummaryDeliveryShape = summaryDelivery(summaryViewSchema);
		evtxArchiveSummarySchema = evtxArchiveSchema.pick({
			artifact: true,
			file_version: true,
			page: true,
			summary: true,
			source_coverage: true
		});
		projectEvtxArchiveView = createSummaryReportProjector(evtxArchiveSchema, "EvtxArchive Evidence supports the summary view; retrieve the parent Evidence for the complete inventory.", (parent, view, report) => ok({
			...viewParentIdentity(parent, "inspect_evtx_archive"),
			...artifactSummaryViewFields(view, {
				artifact: report.artifact,
				file_version: report.file_version,
				page: report.page,
				summary: report.summary,
				source_coverage: report.source_coverage
			}),
			limitations: boundedViewLimitations(parent, report.limitations),
			unknowns: ["Event XML and payload values are not decoded."]
		}));
	})))();
}

// dist/domain/analysisView/summarySchemas/evtxArchiveSummarySchema.js
var evtxArchiveSummaryViewResultSchema;
function init_evtxArchiveSummarySchema() {
	return (init_evtxArchiveSummarySchema = __esmMin((() => {
		init_analysisViewBase();
		init_evtxArchiveView();
		evtxArchiveSummaryViewResultSchema = producerSummarySchema("inspect_evtx_archive", evtxArchiveSummarySchema);
	})))();
}

// dist/domain/analysisView/summarySchemas/featureTraceSummarySchemas.js
var featureTraceSummaryViewResultSchema, featureTracePage, featureTraceViewResultSchema;
function init_featureTraceSummarySchemas() {
	return (init_featureTraceSummarySchemas = __esmMin((() => {
		init_analysisViewBase();
		init_featureTraceView();
		featureTraceSummaryViewResultSchema = z.strictObject({
			...summaryViewResultBase,
			artifact: artifactSchema.nullable(),
			parent_operation: z.literal("trace_application_feature"),
			summary: featureTraceSummarySchema
		});
		featureTracePage = (collection) => z.strictObject({
			...viewResultBaseFields,
			...featureTraceViewContextSchema.shape,
			kind: z.literal("feature-trace"),
			artifact: artifactSchema.nullable(),
			parent_operation: z.literal("trace_application_feature"),
			view: featureTraceViewCollections[collection].request,
			items: featureTraceViewCollections[collection].rows
		});
		featureTraceViewResultSchema = viewPageVariants(z.literal("feature-trace"), featureTracePage("paths"), featureTracePage("nodes"), featureTracePage("edges"), featureTracePage("seed_matches"), featureTracePage("native_handoffs"));
	})))();
}

// dist/domain/analysisView/playwrightTraceView.js
var playwrightTraceViewContextSchema, requiredFields, defaultFields, playwrightTraceViewItemsSchema, eventTextPreview, createEventProjector, traceIndexes, candidateIndices, createIndexedRowSelector, createRowProjector, selectRows, selectEventText, projectPlaywrightTraceView;
function init_playwrightTraceView() {
	return (init_playwrightTraceView = __esmMin((() => {
		init_analysisViewBase();
		init_viewParentIdentity();
		init_appendToMapList();
		init_analysisViewText();
		init_analysisViewPageBudget();
		init_playwrightTrace();
		init_playwrightTraceQuery();
		init_result();
		init_analysisViewParent();
		init_analysisViewCoverage();
		init_immutableJson();
		init_selectViewRows();
		init_analysisViewErrors();
		init_byteBoundedViewRows();
		playwrightTraceViewContextSchema = playwrightTraceSchema.omit({
			streams: true,
			members: true,
			events: true,
			diagnostics: true,
			limitations: true
		}).extend({ counts: z.strictObject({
			streams: z.int().nonnegative(),
			members: z.int().nonnegative(),
			diagnostics: z.int().nonnegative()
		}) });
		requiredFields = {
			members: {
				member_id: true,
				path: true,
				logical_path: true,
				kind: true,
				encrypted: true,
				decoded: true,
				limitations: true
			},
			streams: {
				stream_id: true,
				member_id: true,
				role: true,
				version: true,
				state: true
			},
			diagnostics: {
				diagnostic_id: true,
				member_id: true,
				line: true,
				code: true
			}
		};
		defaultFields = {
			members: ["declared_bytes", "declared_compressed_bytes"],
			streams: [
				"producer",
				"lines",
				"supported_events"
			],
			diagnostics: ["message"]
		};
		playwrightTraceViewItemsSchema = z.union([
			z.array(analysisTextPageItemSchema.extend({
				event_id: traceEventSchema.shape.event_id,
				source: traceSourceSchema
			})),
			z.array(traceEventSchema.partial().required({
				event_id: true,
				stream_id: true,
				ordinal: true,
				source: true,
				kind: true,
				credential_redacted: true
			}).extend({ text_preview: analysisTextPageItemSchema.extend({ coverage: analysisViewCoverageSchema }).nullable().optional() })),
			z.array(traceMemberSchema.partial().required(requiredFields.members)),
			z.array(traceStreamSchema.partial().required(requiredFields.streams)),
			z.array(traceDiagnosticSchema.partial().required(requiredFields.diagnostics))
		]);
		eventTextPreview = (text) => {
			if (text === null) return null;
			const page = analysisTextPage(text, 0, 256, "Recorded event text");
			if (!page.ok) throw page.error;
			return {
				...page.value.item,
				coverage: page.value.coverage
			};
		};
		createEventProjector = (view) => {
			const selected = view.fields?.filter((field) => field !== "text_preview") ?? [
				"call_id",
				"page_id",
				"time",
				"method",
				"url",
				"status",
				"selector",
				"resource_references"
			];
			const preview = view.fields === undefined || view.fields.includes("text_preview");
			return (row) => {
				const text_preview = preview ? eventTextPreview(row.text) : null;
				return {
					...pickFields(row, selected),
					...preview ? { text_preview } : {},
					event_id: row.event_id,
					stream_id: row.stream_id,
					ordinal: row.ordinal,
					source: row.source,
					kind: row.kind,
					credential_redacted: row.credential_redacted
				};
			};
		};
		traceIndexes = new WeakMap();
		candidateIndices = (report, rows, key, filter) => {
			if (!isImmutableJsonSnapshot(report)) return undefined;
			if (filter.size === 0) return [];
			let indexes = traceIndexes.get(rows);
			if (indexes === undefined) {
				indexes = new Map();
				traceIndexes.set(rows, indexes);
			}
			let index = indexes.get(key);
			if (index === undefined) {
				const built = new Map();
				for (let i = 0; i < rows.length; i += 1) {
					const value = rows[i]?.[key];
					if (typeof value !== "string") continue;
					appendToMapList(built, value, i);
				}
				index = built;
				indexes.set(key, index);
			}
			if (filter.size === 1) return index.get(filter.values().next().value) ?? [];
			const indices = [];
			for (const value of filter) {
				const positions = index.get(value);
				if (positions !== undefined) for (const position of positions) indices.push(position);
			}
			return indices.sort((left, right) => left - right);
		};
		createIndexedRowSelector = (report, view, page) => (rows, filterPairs, project) => {
			const filters = [];
			for (const [key, values] of filterPairs) {
				const filter = filterSet(values);
				if (filter !== undefined) filters.push([key, filter]);
			}
			const first = filters[0];
			const candidates = first === undefined ? undefined : candidateIndices(report, rows, ...first);
			const matches = (row) => filters.every(([field, allowed]) => {
				const value = row[field];
				return value !== null && allowed.has(value);
			});
			const needsFilter = first !== undefined && (candidates === undefined || filters.length > 1);
			return selectViewPageWithSingleRowFallback(rows, view, {
				matches: needsFilter ? matches : undefined,
				project,
				candidateIndices: candidates
			}, page, `Playwright trace ${view.collection}`);
		};
		createRowProjector = (collection, selection) => {
			const fields = [...selection ?? defaultFields[collection], ...Object.keys(requiredFields[collection])];
			return (row) => pickFields(row, fields);
		};
		selectRows = (report, view, page) => {
			const select = createIndexedRowSelector(report, view, page);
			if (view.collection === "events") return select(report.events, [
				["event_id", view.event_ids],
				["call_id", view.call_ids],
				["stream_id", view.stream_ids],
				["kind", view.kinds]
			], createEventProjector(view));
			if (view.collection === "members") {
				return select(report.members, [["member_id", view.member_ids], ["path", view.paths]], createRowProjector(view.collection, view.fields));
			}
			if (view.collection === "streams") {
				return select(report.streams, [["stream_id", view.stream_ids]], createRowProjector(view.collection, view.fields));
			}
			return select(report.diagnostics, [["code", view.codes]], createRowProjector(view.collection, view.fields));
		};
		selectEventText = (report, view, envelope) => {
			const candidates = candidateIndices(report, report.events, "event_id", new Set([view.event_id]));
			const event = candidates !== undefined ? candidates.length > 0 ? report.events[candidates[0]] : undefined : report.events.find((row) => row.event_id === view.event_id);
			if (event === undefined || event.text === null) return invalidAnalysisView("Choose a retained event with interpreted text; events without a text value remain unknown.", "event_id");
			const itemMeta = {
				event_id: event.event_id,
				source: event.source
			};
			const page = byteBoundedAnalysisTextPage(event.text, view, {
				...envelope,
				items: [{
					text: "",
					unit: "utf16-code-units",
					...itemMeta
				}],
				coverage: WIDEST_VIEW_PAGE_COVERAGE
			}, "Recorded event text");
			if (!page.ok) return page;
			return ok({
				items: [{
					...page.value.item,
					...itemMeta
				}],
				coverage: page.value.coverage
			});
		};
		projectPlaywrightTraceView = createReportProjector(playwrightTraceSchema, ["summary", "playwright-trace"], "Playwright trace inventories support summary and playwright-trace pages.", (parent, view, retainedReport) => {
			const { streams, members, events: _events, diagnostics, limitations, ...metadata } = retainedReport;
			const context = {
				...metadata,
				counts: {
					streams: streams.length,
					members: members.length,
					diagnostics: diagnostics.length
				}
			};
			const shared = {
				...viewParentIdentity(parent, PLAYWRIGHT_TRACE_OPERATION),
				limitations: boundedViewLimitations(parent, limitations),
				unknowns: ["Recording completeness and cross-stream ordering remain unknown. Resource contents are not decoded."]
			};
			if (view.kind === "summary") return ok({
				...shared,
				...artifactSummaryViewFields(view, context)
			});
			const page = {
				...shared,
				...context,
				kind: "playwright-trace",
				view
			};
			if (view.collection === "event-text") {
				const text = selectEventText(retainedReport, view, page);
				return text.ok ? ok({
					...page,
					...text.value
				}) : text;
			}
			return ok({
				...page,
				...selectRows(retainedReport, view, page)
			});
		});
	})))();
}

// dist/domain/analysisView/summarySchemas/playwrightTraceSummarySchemas.js
var playwrightTraceSummaryViewResultSchema, playwrightTracePageViewResultSchema;
function init_playwrightTraceSummarySchemas() {
	return (init_playwrightTraceSummarySchemas = __esmMin((() => {
		init_playwrightTraceQuery();
		init_analysisViewBase();
		init_playwrightTraceView();
		playwrightTraceSummaryViewResultSchema = producerSummarySchema("inspect_playwright_trace", playwrightTraceViewContextSchema);
		playwrightTracePageViewResultSchema = z.strictObject({
			...viewResultBaseFields,
			...playwrightTraceViewContextSchema.shape,
			kind: z.literal("playwright-trace"),
			parent_operation: z.literal("inspect_playwright_trace"),
			view: playwrightTraceViewRequestSchema,
			items: playwrightTraceViewItemsSchema
		});
	})))();
}

export { API_CONTRACT_FACT_BYTES, API_CONTRACT_MAX_FILE_BYTES, API_CONTRACT_OPERATION, API_CONTRACT_PROVIDER, EVTX_ARCHIVE_CHUNK_BYTES, EVTX_ARCHIVE_MAX_DIAGNOSTICS, EVTX_ARCHIVE_MAX_FILE_BYTES, EVTX_ARCHIVE_MAX_RECORDS, EVTX_ARCHIVE_OPERATION, EVTX_ARCHIVE_PROVIDER, GRAPHQL_CONTRACT_LIMITS, GRAPHQL_CONTRACT_PROFILE, PLAYWRIGHT_TRACE_OPERATION, PLAYWRIGHT_TRACE_PROVIDER, apiContractFileBytesLimit, apiContractPageViewResultSchema, apiContractSchema, apiContractSummaryViewResultSchema, apiContractViewRequestSchema, evtxArchiveCompleteDeliveryShape, evtxArchiveSchema, evtxArchiveSummaryDeliveryShape, evtxArchiveSummaryViewResultSchema, featureTraceSummaryViewResultSchema, featureTraceViewResultSchema, graphqlContractPageViewResultSchema, graphqlContractSchema, graphqlContractViewRequestSchema, init_apiContract, init_apiContractQuery, init_apiContractSummarySchemas, init_apiContractView, init_evtxArchive, init_evtxArchiveSummarySchema, init_evtxArchiveView, init_featureTraceSummarySchemas, init_graphqlContract, init_graphqlContractQuery, init_playwrightTrace, init_playwrightTraceQuery, init_playwrightTraceSummarySchemas, init_playwrightTraceView, inspectApiContractInputSchema, inspectPlaywrightTraceInputSchema, playwrightTraceLimitRecovery, playwrightTraceLimits, playwrightTracePageViewResultSchema, playwrightTraceSchema, playwrightTraceSummaryViewResultSchema, playwrightTraceViewRequestSchema, projectApiContractView, projectEvtxArchiveView, projectPlaywrightTraceView };