import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { EvidenceFileError, EvidenceReferenceError, analysisInputErrorFromIssues, cancelledBy, init_analysisErrorCore, init_evidenceErrors, init_inputIssueProjection, init_isRecord, init_jsonStringByteLength, invalidAnalysisInputValue, isRecord, jsonStringByteLength, projectInputIssuesBounded } from "./cliOutput-BEhRRYpR.js";
import { err, init_result, ok } from "./cliBuiltinArguments-0yBMiUKC.js";
import { init_evidenceFormat, isUnsupportedEvidenceFormat } from "./evidence-DV6bNxTV.js";
import { init_evidenceValidation, safeParseImmutableEvidence, unsupportedEvidenceFormatError } from "./evidenceValidation-CLDEAv3k.js";
import { getEvidenceInputContract, init_evidenceInputContract } from "./evidenceInputContract-Bx9no1H1.js";
import { init_evidenceReference, retainedEvidenceReferenceSchema } from "./evidenceReference-BbGmuxi6.js";
import { INSPECT_ANALYSIS_VIEW_OPERATION, init_analysisViewErrors } from "./analysisViewErrors-CSxe6oNc.js";
import { init_AnalysisInput, parseAnalysisInput } from "./AnalysisInput-BxKJ972F.js";
import { authenticateEvidenceBundleValue, evidenceFileEnvelopeKind, init_EvidenceBundleFiles, init_EvidenceFileEnvelope, init_JsonAuthenticationHeadroom, requireAuthenticationHeadroom, snapshotWrongEvidenceKind } from "./EvidenceBundleFiles-DdFjVpq3.js";
import { init_JsonFiles, readJsonFile } from "./JsonFiles-Yw_Hh_k3.js";

// dist/application/analysisView/evidenceFileSource.js
var ANALYSIS_VIEW_SOURCE, evidenceIdField, selectionError, RECORD_REFERENCE_PREVIEW_BYTES, selectBundleRecord, listRecordIds, EVIDENCE_CONTENT_ISSUE_BUDGET_BYTES, boundedContentIssues, readEvidenceFileSource;
function init_evidenceFileSource() {
	return (init_evidenceFileSource = __esmMin((() => {
		init_JsonAuthenticationHeadroom();
		init_EvidenceBundleFiles();
		init_analysisErrorCore();
		init_analysisViewErrors();
		init_result();
		init_jsonStringByteLength();
		init_evidenceValidation();
		init_evidenceFormat();
		init_evidenceErrors();
		init_inputIssueProjection();
		init_JsonFiles();
		init_EvidenceFileEnvelope();
		ANALYSIS_VIEW_SOURCE = {
			operation: INSPECT_ANALYSIS_VIEW_OPERATION,
			path: ["source"]
		};
		evidenceIdField = (site) => [...site.path, "evidence_id"].join(".");
		selectionError = (site, message, remediationAction) => invalidAnalysisInputValue(site.operation, [...site.path, "evidence_id"], message, {
			conformsToInputContract: true,
			remediationAction
		});
		RECORD_REFERENCE_PREVIEW_BYTES = 2048;
		selectBundleRecord = (records, path, evidenceId, site) => {
			const only = records[0];
			if (only === undefined) return err(selectionError(site, `Evidence bundle ${path} holds no records.`, "Select an Evidence file or bundle that holds a record."));
			if (evidenceId !== undefined) {
				const selected = records.find((record) => record.evidence_id === evidenceId);
				return selected === undefined ? err(selectionError(site, `Evidence bundle ${path} holds no record ${evidenceId}. It holds ${listRecordIds(records)}.`, `Retry with ${evidenceIdField(site)} set to one of the listed records.`)) : ok(selected);
			}
			if (records.length > 1) return err(selectionError(site, `Evidence bundle ${path} holds ${String(records.length)} records; select one with ${evidenceIdField(site)}. It holds ${listRecordIds(records)}.`, `Retry with ${evidenceIdField(site)} set to one of the listed records.`));
			return ok(only);
		};
		listRecordIds = (records) => {
			const labels = [];
			let remaining = RECORD_REFERENCE_PREVIEW_BYTES;
			const append = (label) => {
				const separator = labels.length === 0 ? "" : ", ";
				const size = jsonStringByteLength(separator + label, remaining);
				if (size > remaining) return false;
				labels.push(label);
				remaining -= size;
				return true;
			};
			for (const record of records) {
				if (record.operation.length <= remaining && append(`${record.evidence_id} (${record.operation})`)) continue;
				if (!append(`${record.evidence_id} (operation omitted)`)) break;
			}
			const omitted = records.length - labels.length;
			const listed = labels.join(", ");
			return omitted > 0 ? `${listed} and ${String(omitted)} more` : listed;
		};
		EVIDENCE_CONTENT_ISSUE_BUDGET_BYTES = 65536;
		boundedContentIssues = (issues, input) => {
			const bounded = projectInputIssuesBounded(issues, input, EVIDENCE_CONTENT_ISSUE_BUDGET_BYTES);
			if (bounded.omittedIssueCount === 0) return bounded.issues;
			return [...bounded.issues, {
				path: [],
				reason: "invalid_value",
				message: `${String(bounded.omittedIssueCount)} of ${String(issues.length)} validator issues were omitted because they do not fit the response budget; repair the reported fields and retry.`
			}];
		};
		readEvidenceFileSource = async (path, options = {}, evidenceId, site = ANALYSIS_VIEW_SOURCE) => {
			const { signal, resources } = options;
			const { operation } = site;
			const resolveSelected = site.resolveSelected ?? ((selected) => ok(selected));
			if (signal?.aborted) return err(cancelledBy(operation, signal));
			const loaded = await readJsonFile(path, signal, resources, operation);
			if (!loaded.ok) return loaded;
			if (signal?.aborted) return err(cancelledBy(operation, signal));
			const value = loaded.value;
			const kind = evidenceFileEnvelopeKind(value);
			if (kind === "analysis-snapshot") return err(snapshotWrongEvidenceKind(path, operation, "record-or-bundle"));
			if (kind === "evidence-bundle") {
				const bundle = authenticateEvidenceBundleValue(value, path, {
					operation,
					immutable: true
				});
				if (!bundle.ok) return bundle;
				const selected = selectBundleRecord(bundle.value.records, path, evidenceId, site);
				if (!selected.ok) return selected;
				const resolved = await resolveSelected(selected.value, (id) => bundle.value.records.find((record) => record.evidence_id === id));
				if (!resolved.ok) return resolved;
				if (signal?.aborted) return err(cancelledBy(operation, signal));
				return resolved;
			}
			const headroom = requireAuthenticationHeadroom(value, {
				operation,
				path,
				description: "Insufficient heap headroom to authenticate the Evidence file"
			});
			if (!headroom.ok) return headroom;
			const parsed = safeParseImmutableEvidence(value);
			if (!parsed.ok) return err(isUnsupportedEvidenceFormat(parsed.error) ? unsupportedEvidenceFormatError(parsed.error) : new EvidenceFileError("read", "wrong-kind", {
				path,
				cause: parsed.error,
				contentIssues: boundedContentIssues(parsed.error.issues, value),
				userMessage: "The selected file does not contain valid Evidence. Repair or recreate the file and try again."
			}));
			if (evidenceId !== undefined && parsed.value.evidence_id !== evidenceId) return err(selectionError(site, `Evidence file ${path} holds ${parsed.value.evidence_id}, not selected record ${evidenceId}.`, `Retry with ${evidenceIdField(site)} set to ${parsed.value.evidence_id}, or omit it.`));
			const resolved = await resolveSelected(parsed.value, (id) => parsed.value.evidence_id === id ? parsed.value : undefined);
			if (!resolved.ok) return resolved;
			if (signal?.aborted) return err(cancelledBy(operation, signal));
			return resolved;
		};
	})))();
}

// dist/application/EvidenceInputResolver.js
function resolveEvidenceRequest(operation, rawInput, schema, lookup, options = {}) {
	const contract = getEvidenceInputContract(schema);
	const parsed = parseAnalysisInput(operation, rawInput, contract.frameSchema, options.signal);
	if (!parsed.ok) return parsed;
	const records = new Map();
	const read = (id) => {
		if (!records.has(id)) records.set(id, lookup?.(id));
		return records.get(id);
	};
	const sources = new Set();
	const result = contract.resolve(parsed.value, (input, path) => {
		if (options.signal?.aborted) return err(cancelledBy(operation, options.signal));
		let selected = input;
		if (typeof input === "object" && input !== null && "kind" in input) {
			const reference = retainedEvidenceReferenceSchema.safeParse(input);
			if (!reference.success) return err(analysisInputErrorFromIssues(operation, reference.error.issues.map((issue) => ({
				...issue,
				path: [...path, ...issue.path]
			})), rawInput, { cause: reference.error }));
			const found = resolveEvidenceInput(reference.data, read, options.referenceScope);
			if (!found.ok) return err(new EvidenceReferenceError(found.error.evidenceId, found.error.reason, {
				cause: found.error,
				expected: found.error.expected,
				actual: found.error.actual,
				referenceScope: found.error.referenceScope,
				diagnostics: { input_path: [...path] }
			}));
			selected = found.value;
		}
		const completeProducers = typeof options.completeProducers === "function" ? options.completeProducers(path) : options.completeProducers;
		if (completeProducers !== undefined) {
			const parent = resolveSummaryParent(selected, (operation) => completeProducers.includes(operation), read, options.referenceScope);
			if (!parent.ok) {
				parent.error.retainDiagnostics({ input_path: [...path] });
				return parent;
			}
			selected = parent.value;
		}
		if (options.readEvidence !== undefined) {
			const admitted = options.readEvidence(selected, path);
			if (!admitted.ok) {
				if (admitted.error.diagnostics?.input_path === undefined) admitted.error.retainDiagnostics({ input_path: [...path] });
				return admitted;
			}
			selected = admitted.value;
		}
		if (options.signal?.aborted) return err(cancelledBy(operation, options.signal));
		sources.add(selected);
		return ok(selected);
	});
	return result.ok ? ok({
		input: result.value,
		sources: [...sources]
	}) : result;
}
var resolveSummaryParent, resolveEvidenceInput, resolveEvidenceSource;
function init_EvidenceInputResolver() {
	return (init_EvidenceInputResolver = __esmMin((() => {
		init_evidenceInputContract();
		init_evidenceReference();
		init_analysisErrorCore();
		init_evidenceErrors();
		init_result();
		init_isRecord();
		init_inputIssueProjection();
		init_AnalysisInput();
		init_evidenceFileSource();
		resolveSummaryParent = (selected, acceptsProducer, lookup, referenceScope) => {
			if (!isRecord(selected) || selected.operation !== "inspect_analysis_view") return ok(selected);
			const summary = selected.normalized_result;
			if (!isRecord(summary) || summary.kind !== "summary" || typeof summary.parent_operation !== "string" || !acceptsProducer(summary.parent_operation) || typeof summary.parent_evidence_id !== "string") return ok(selected);
			const parent = resolveEvidenceInput({
				kind: "retained-evidence",
				evidence_id: summary.parent_evidence_id
			}, lookup, referenceScope);
			if (!parent.ok) return parent;
			return parent.value.operation === summary.parent_operation ? parent : err(new EvidenceReferenceError(summary.parent_evidence_id, "wrong_operation", {
				expected: summary.parent_operation,
				actual: parent.value.operation
			}));
		};
		resolveEvidenceInput = (input, lookup, referenceScope) => {
			if (!("kind" in input)) return ok(input);
			const record = lookup?.(input.evidence_id);
			if (record === undefined) return err(new EvidenceReferenceError(input.evidence_id, "missing", {
				expected: "Evidence available to the selected source",
				actual: null,
				referenceScope
			}));
			if (record.evidence_id !== input.evidence_id) return err(new EvidenceReferenceError(input.evidence_id, "identity_mismatch", {
				expected: input.evidence_id,
				actual: record.evidence_id
			}));
			return ok(record);
		};
		resolveEvidenceSource = async (input, side, lookup, options) => {
			if ("kind" in input && input.kind === "evidence-file") return readEvidenceFileSource(input.path, options, input.evidence_id, {
				operation: options.operation,
				path: [side],
				resolveSelected: (selected, fileLookup) => options.resolveEvidence?.(selected, (id) => fileLookup(id) ?? lookup?.(id), side) ?? ok(selected)
			});
			const selected = resolveEvidenceInput(input, lookup);
			if (!selected.ok) return selected;
			const resolved = await (options.resolveEvidence?.(selected.value, lookup, side) ?? selected);
			if (!resolved.ok) return resolved;
			if (options.signal?.aborted) return err(cancelledBy(options.operation, options.signal));
			return resolved;
		};
	})))();
}

export { init_EvidenceInputResolver, init_evidenceFileSource, readEvidenceFileSource, resolveEvidenceInput, resolveEvidenceRequest, resolveEvidenceSource, resolveSummaryParent };