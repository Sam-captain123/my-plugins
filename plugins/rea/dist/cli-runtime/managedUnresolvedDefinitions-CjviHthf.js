import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { z } from "zod";
import { AnalysisTargetFailureError, init_analysisErrorCore } from "./cliOutput-BEhRRYpR.js";

// dist/domain/managed/managedReaderFailure.js
var ManagedReaderFailure, ManagedHeapAmbiguityFailure, isManagedCoverageGap, MANAGED_PE_CLI_FORMAT, managedIssueTargetFailure, managedMetadataFailureStatus, managedInspectionTargetFailure, managedFailure, retainManagedValueFailure, readManagedValue, uniqueManagedParseIssues, appendManagedParseIssues;
function init_managedReaderFailure() {
	return (init_managedReaderFailure = __esmMin((() => {
		init_analysisErrorCore();
		ManagedReaderFailure = class extends Error {
			issue;
			metadataHeader;
			constructor(issue, options) {
				super(issue.detail, options);
				this.issue = issue;
				this.metadataHeader = options?.metadataHeader ?? null;
			}
		};
		ManagedHeapAmbiguityFailure = class extends ManagedReaderFailure {};
		isManagedCoverageGap = (code) => code === "unsupported-metadata" || code === "unsupported-signature";
		MANAGED_PE_CLI_FORMAT = "pe-cli";
		managedIssueTargetFailure = ({ code, scope, offset, detail }) => {
			if (code === "resource-limit") return undefined;
			const facts = {
				format: MANAGED_PE_CLI_FORMAT,
				detail,
				field: scope,
				...offset === null ? {} : { offset }
			};
			return isManagedCoverageGap(code) ? {
				kind: "unsupported",
				...facts,
				undecodedContent: true
			} : {
				kind: "malformed",
				...facts
			};
		};
		managedMetadataFailureStatus = (issue) => managedIssueTargetFailure(issue)?.kind === "malformed" ? "malformed" : "partial";
		managedInspectionTargetFailure = (operation, path, cause) => {
			if (!(cause instanceof ManagedReaderFailure)) return undefined;
			const failure = managedIssueTargetFailure(cause.issue);
			return failure === undefined ? undefined : new AnalysisTargetFailureError(operation, path, failure, { cause });
		};
		managedFailure = (code, scope, detail, offset = null) => new ManagedReaderFailure({
			code,
			scope,
			offset,
			detail
		});
		retainManagedValueFailure = (cause, issues) => {
			if (!(cause instanceof ManagedReaderFailure) || cause.issue.code === "resource-limit" || cause.issue.code === "unsupported-metadata") throw cause;
			if (!(cause instanceof ManagedHeapAmbiguityFailure)) issues.push(cause.issue);
			return cause;
		};
		readManagedValue = (operation, issues) => {
			try {
				return operation();
			} catch (cause) {
				retainManagedValueFailure(cause, issues);
				return undefined;
			}
		};
		uniqueManagedParseIssues = (issues) => [...new Map(issues.map((issue) => [JSON.stringify(issue), issue])).values()];
		appendManagedParseIssues = (issues, ...found) => {
			for (const list of found) for (const issue of list) issues.push(issue);
		};
	})))();
}

// dist/domain/managed/managedUnresolvedDefinitions.js
var uint32, typeToken, methodToken, failedDefinitionFieldSchema, coordinates, unresolvedDefinitionSchema, unresolvedDefinitionsSchema, readDefinitionField, tokenRow, validateUnresolvedDefinitions;
function init_managedUnresolvedDefinitions() {
	return (init_managedUnresolvedDefinitions = __esmMin((() => {
		init_managedReaderFailure();
		uint32 = z.int().min(0).max(0xffffffff);
		typeToken = z.string().regex(/^0x02[0-9a-f]{6}$/u);
		methodToken = z.string().regex(/^0x06[0-9a-f]{6}$/u);
		failedDefinitionFieldSchema = z.strictObject({
			field: z.enum(["Name", "Namespace"]),
			field_offset: z.int().nonnegative(),
			heap_index: uint32,
			reason: z.enum([
				"ambiguous-string-heap",
				"invalid-heap-index",
				"invalid-string",
				"empty-required-name"
			])
		});
		coordinates = {
			row_offset: z.int().nonnegative(),
			failed_fields: z.array(failedDefinitionFieldSchema).min(1).max(2)
		};
		unresolvedDefinitionSchema = z.discriminatedUnion("kind", [z.strictObject({
			kind: z.literal("TypeDef"),
			token: typeToken,
			...coordinates
		}), z.strictObject({
			kind: z.literal("MethodDef"),
			token: methodToken,
			...coordinates,
			declaring_type_token: typeToken.nullable(),
			rva: uint32.describe("Raw MethodDef RVA, including zero; a nonzero value does not establish a file-backed body.")
		})]);
		unresolvedDefinitionsSchema = z.strictObject({
			rows: z.array(unresolvedDefinitionSchema).describe("Physical TypeDef coordinates from the assembly-wide name scan, then MethodDef coordinates within the source method interval and selected declaring types. These rows carry local coordinates only and do not satisfy nominal selectors."),
			method_names_examined: z.boolean().describe("Whether method names were examined within the recorded method interval and any exact declaring-type selection. False means capacity recovery retained only the type coordinates.")
		});
		readDefinitionField = (operation, issues, field, offset, heapIndex) => {
			try {
				return operation();
			} catch (cause) {
				const failure = retainManagedValueFailure(cause, issues);
				let reason;
				if (failure instanceof ManagedHeapAmbiguityFailure) reason = "ambiguous-string-heap";
				else switch (failure.issue.code) {
					case "invalid-heap-index":
					case "invalid-string":
						reason = failure.issue.code;
						break;
					case "invalid-row":
						reason = "empty-required-name";
						break;
					default: throw failure;
				}
				return {
					field,
					field_offset: offset,
					heap_index: heapIndex,
					reason
				};
			}
		};
		tokenRow = (token) => Number.parseInt(token.slice(4), 16);
		validateUnresolvedDefinitions = (report, context) => {
			const projection = report.unresolved_definitions;
			if (projection === undefined) return;
			const fail = (path, message) => context.addIssue({
				code: "custom",
				path: ["unresolved_definitions", ...path],
				message
			});
			if (projection.method_names_examined !== (report.signature_resolution !== null) || projection.method_names_examined && report.method_rows === null) fail(["method_names_examined"], "Method name coverage must agree with member examination and the recorded MethodDef interval.");
			if (projection.rows.length === 0) return;
			if (report.coverage.state !== "partial" || report.metadata.status !== "partial") fail(["rows"], "Unresolved definitions require partial metadata and coverage.");
			const typeTokens = new Set(report.types.map(({ token }) => token));
			const methodTokens = new Set(report.methods.map(({ token }) => token));
			const { byte_length: byteLength } = report.artifact;
			const counts = report.metadata.table_row_counts;
			let previous = "";
			for (const [index, row] of projection.rows.entries()) {
				const rid = tokenRow(row.token);
				if (rid < 1 || rid > (counts[row.kind] ?? 0) || row.token <= previous || (row.kind === "TypeDef" ? typeTokens : methodTokens).has(row.token)) fail([
					"rows",
					index,
					"token"
				], "Expected a unique, in-table token in order, distinct from named rows.");
				previous = row.token;
				if (row.kind === "MethodDef") {
					const interval = report.method_rows;
					if (!projection.method_names_examined || interval === null || rid <= interval.offset || rid - interval.offset > interval.count) fail([
						"rows",
						index,
						"token"
					], "MethodDef coordinate is outside the examined interval.");
					const owner = row.declaring_type_token;
					if (owner !== null && (tokenRow(owner) < 1 || tokenRow(owner) > (counts.TypeDef ?? 0)) || report.selection !== null && (owner === null || !typeTokens.has(owner))) fail([
						"rows",
						index,
						"declaring_type_token"
					], "MethodDef owner must be an admitted TypeDef within the applicable selection.");
				}
				const fields = new Set();
				let previousFieldOffset = row.row_offset;
				for (const [column, fact] of row.failed_fields.entries()) {
					if (row.kind === "MethodDef" && fact.field !== "Name" || fields.has(fact.field) || fact.field_offset <= previousFieldOffset || fact.field_offset > byteLength - 2 || fact.reason === "empty-required-name" && fact.field !== "Name" || fact.heap_index === 0 && fact.reason !== "empty-required-name") fail([
						"rows",
						index,
						"failed_fields",
						column
					], "Expected a distinct failed name column within the checked row and artifact.");
					fields.add(fact.field);
					previousFieldOffset = fact.field_offset;
				}
			}
		};
	})))();
}

export { MANAGED_PE_CLI_FORMAT, ManagedHeapAmbiguityFailure, ManagedReaderFailure, appendManagedParseIssues, init_managedReaderFailure, init_managedUnresolvedDefinitions, isManagedCoverageGap, managedFailure, managedInspectionTargetFailure, managedIssueTargetFailure, managedMetadataFailureStatus, readDefinitionField, readManagedValue, uniqueManagedParseIssues, unresolvedDefinitionSchema, unresolvedDefinitionsSchema, validateUnresolvedDefinitions };