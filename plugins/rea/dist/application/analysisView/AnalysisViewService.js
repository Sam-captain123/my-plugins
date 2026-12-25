import { unknownTarget } from "../../domain/targetIdentity.js";
import { projectAnalysisErrorWithoutCapturedOutput } from "../../domain/analysisErrorProjection.js";
import { analysisErrorWithCleanupDependencies } from "../../domain/analysisErrorCleanup.js";
import { parseAnalysisInput } from "../AnalysisInput.js";
import { isNativeObservationOperation } from "../../domain/native/nativeOperations.js";
import { dispatchQueuedInterrupts } from "../../process/queuedInterrupts.js";
import { readImmutableEvidenceBundle } from "../EvidenceBundleFiles.js";
import { INSPECT_ANALYSIS_VIEW_OPERATION } from "../../domain/analysisView/analysisViewErrors.js";
import { ANALYSIS_VIEW_PROVIDER } from "../../domain/investigationProviders.js";
import { resolveEvidenceInput, resolveSummaryParent, } from "../EvidenceInputResolver.js";
import { isRetainedViewOperation } from "../../domain/analysisView/retainedViewOperations.js";
import { AnalysisInputError, cancelledBy, } from "../../domain/analysisErrorCore.js";
import { analysisInputErrorFromIssues } from "../../domain/inputIssueProjection.js";
import { validateAnalysisViewSubject } from "../../domain/analysisView/analysisViewParent.js";
import { safeParseEvidence, unsupportedEvidenceFormatError, } from "../../domain/evidenceValidation.js";
import { isUnsupportedEvidenceFormat } from "../../domain/evidenceFormat.js";
import { createEvidence, evidenceLocalTarget, evidenceSubjectDisplay, evidenceSubjectInput, evidenceSubjectTarget, rebindEvidenceToTargetPath, } from "../../domain/evidence.js";
import { inspectAnalysisViewInputSchema, } from "../../domain/analysisView/analysisViewRequest.js";
import { prepareAnalysisViewProjection } from "../../domain/analysisView/analysisView.js";
import { formatRecordPageSource } from "../../domain/analysisView/artifactInventoryView.js";
import { readFormatRecordHeaderPage } from "../../artifacts/formatRecordHeaderPage.js";
import { translateArtifactFailure } from "../../resources/index.js";
import { immutableJsonSnapshotMember, isImmutableJsonSnapshot, } from "../../domain/immutableJson.js";
import { err, ok } from "../../domain/result.js";
import { currentAgentResultBudget } from "../../domain/agentResultBudget.js";
import { DEFAULT_AGENT_RESULT_BUDGET_BYTES } from "../../domain/analysisResourceLimits.js";
import { jsonValueByteLength } from "../../domain/jsonValueByteLength.js";
import { jsonStringByteLength } from "../../domain/jsonStringByteLength.js";
import { readEvidenceFileSource, } from "./evidenceFileSource.js";
import { requireAnalysisViewRetention, } from "./AnalysisViewRetention.js";
const viewBudgetBytes = (agentBudgetSeed) => currentAgentResultBudget(agentBudgetSeed)?.bytes ??
    DEFAULT_AGENT_RESULT_BUDGET_BYTES;
export const inspectAnalysisView = async (rawInput, lookup, options = {}) => {
    const parsed = parseAnalysisInput(INSPECT_ANALYSIS_VIEW_OPERATION, rawInput, inspectAnalysisViewInputSchema, options.signal);
    if (!parsed.ok)
        return parsed;
    const budgetBytes = viewBudgetBytes(options.agentBudgetSeed);
    if (options.evidenceBundlePath !== undefined)
        return inspectBundleView(parsed.value, options.evidenceBundlePath, budgetBytes, options);
    const source = parsed.value.source;
    if (source.kind === "evidence-file")
        return inspectFileView({ ...parsed.value, source }, lookup, budgetBytes, options);
    if (pagesFormatRecords(parsed.value.view))
        return inspectFormatRecordPage({ ...parsed.value, source }, lookup, budgetBytes, options);
    return projectReadyAnalysisView({ ...parsed.value, source }, lookup, budgetBytes);
};
const pagesFormatRecords = (view) => view.kind === "inventory" && view.collection === "format_record_headers";
const inspectFormatRecordPage = async (input, lookup, budgetBytes, { signal, resources }) => {
    const projection = prepareAnalysisViewProjection(input.view);
    const resolved = resolveAnalysisViewSource(input, lookup, projection);
    if (!resolved.ok)
        return resolved;
    const parent = resolved.value;
    const target = formatRecordPageSource(analysisViewParentOf(parent));
    if (!target.ok)
        return target;
    const view = input.view;
    if (view.kind !== "inventory" || view.collection !== "format_record_headers")
        return projectResolvedAnalysisView(input, projection, parent, budgetBytes);
    const project = (items) => projectResolvedAnalysisView(input, projection, parent, budgetBytes, {
        formatRecordPage: { items, total: target.value.total },
    });
    let projected;
    try {
        const items = await readFormatRecordHeaderPage({
            path: view.artifact_path,
            format: target.value.format,
            sha256: target.value.sha256,
            start: view.offset,
            limit: view.limit,
            signal,
            resources,
        }, (completed) => {
            projected = project(completed);
            return projected.ok ? projected.value : undefined;
        });
        projected = project(items);
    }
    catch (cause) {
        return err(translateArtifactFailure(INSPECT_ANALYSIS_VIEW_OPERATION, view.artifact_path, cause));
    }
    if (!projected.ok || !signal?.aborted)
        return projected;
    return err(cancelledBy(INSPECT_ANALYSIS_VIEW_OPERATION, signal, {
        partialObservation: projected.value,
    }));
};
const inspectFileView = async (input, lookup, budgetBytes, options) => {
    const loaded = await readEvidenceFileSource(input.source.path, options, input.source.evidence_id, {
        operation: INSPECT_ANALYSIS_VIEW_OPERATION,
        path: ["source"],
        resolveSelected: (selected, records) => {
            if (input.view.kind === "evidence-json")
                return ok(selected);
            const parent = resolveSummaryParent(selected, isRetainedViewOperation, (evidenceId) => records(evidenceId) ?? lookup?.(evidenceId));
            if (!parent.ok)
                parent.error.retainDiagnostics({ input_path: ["source"] });
            return parent;
        },
    });
    await dispatchQueuedInterrupts();
    const admitted = cancelledFileViewResult(loaded, options.signal, loaded.ok ? loaded.value : undefined);
    if (!admitted.ok)
        return admitted;
    const id = admitted.value.evidence_id;
    const retained = {
        ...input,
        source: { kind: "retained-evidence", evidence_id: id },
    };
    const fileLookup = (evidenceId) => evidenceId === id ? admitted.value : lookup?.(evidenceId);
    const projected = pagesFormatRecords(input.view)
        ? await inspectFormatRecordPage(retained, fileLookup, budgetBytes, options)
        : projectReadyAnalysisView(retained, fileLookup, budgetBytes);
    await dispatchQueuedInterrupts();
    if (!projected.ok)
        return projected;
    return cancelledFileViewResult(projected, options.signal, projected.value);
};
const inspectBundleView = async (input, bundlePath, budgetBytes, { resources, signal }) => {
    if (input.source.kind !== "retained-evidence")
        return err(new AnalysisInputError("inspect_analysis_view", undefined, [
            {
                path: ["source", "kind"],
                reason: "invalid_value",
                message: "An Evidence bundle needs a retained-evidence source with the exact parent evidence_id; inline Evidence already supplies its source",
            },
        ]));
    const loaded = await readImmutableEvidenceBundle(bundlePath, signal, resources, "inspect_analysis_view");
    await dispatchQueuedInterrupts();
    if (!loaded.ok)
        return loaded;
    const parentId = input.source.evidence_id;
    const admitted = cancelledFileViewResult(loaded, signal, signal?.aborted
        ? loaded.value.records.find((record) => record.evidence_id === parentId)
        : undefined);
    if (!admitted.ok)
        return admitted;
    const projected = projectReadyAnalysisView({ source: input.source, view: input.view }, (id) => admitted.value.records.find((record) => record.evidence_id === id), budgetBytes);
    await dispatchQueuedInterrupts();
    if (!projected.ok)
        return projected;
    return cancelledFileViewResult(projected, signal, projected.value);
};
const cancelledFileViewResult = (result, signal, completedEvidence) => {
    if (!signal?.aborted)
        return result;
    const cancellation = cancelledBy(INSPECT_ANALYSIS_VIEW_OPERATION, signal, completedEvidence !== undefined
        ? { partialObservation: completedEvidence }
        : {});
    if (!result.ok)
        cancellation.retainSecondaryFailure(result.error, {
            source_error: projectAnalysisErrorWithoutCapturedOutput(result.error),
        });
    return err(!result.ok && result.error.cleanupIncomplete
        ? analysisErrorWithCleanupDependencies(cancellation, result.error, INSPECT_ANALYSIS_VIEW_OPERATION)
        : cancellation);
};
export const inspectAnalysisViewValidated = (input, lookup, agentBudgetSeed) => projectReadyAnalysisView(input, lookup, viewBudgetBytes(agentBudgetSeed));
const projectReadyAnalysisView = (input, lookup, budgetBytes) => {
    const projection = prepareAnalysisViewProjection(input.view);
    const resolved = resolveAnalysisViewSource(input, lookup, projection);
    if (!resolved.ok)
        return resolved;
    return projectResolvedAnalysisView(input, projection, resolved.value, budgetBytes);
};
const projectResolvedAnalysisView = (input, projection, parent, budgetBytes, { selectedTarget, formatRecordPage, } = {}) => {
    const presentation = selectedTarget === undefined
        ? parent
        : rebindEvidenceToTargetPath(parent, selectedTarget);
    const viewParent = {
        ...analysisViewParentOf(parent, presentation),
        ...(formatRecordPage === undefined ? {} : { formatRecordPage }),
    };
    const project = (pageBytes) => {
        const projected = projection.project(viewParent, pageBytes);
        if (!projected.ok)
            return projected;
        const identity = validateAnalysisViewSubject(parent.subject, projected.value.artifact?.sha256);
        if (!identity.ok)
            return identity;
        return ok(createAnalysisViewEvidence(input, presentation, projected.value));
    };
    return input.view.kind === "evidence-json" && input.view.limit === undefined
        ? evidenceJsonPageWithin(budgetBytes, project)
        : project(budgetBytes);
};
const evidenceJsonPageWithin = (budgetBytes, project) => {
    let pageBytes = budgetBytes;
    for (;;) {
        const page = project(pageBytes);
        if (!page.ok)
            return page;
        const excess = jsonValueByteLength(page.value) - budgetBytes;
        if (excess <= 0 || pageBytes === 1)
            return page;
        const { text } = page.value.normalized_result;
        const textBytes = jsonStringByteLength(text) - 2;
        pageBytes = Math.max(1, Math.min(pageBytes - 1, textBytes - excess));
    }
};
const analysisViewParentOf = (parent, presentation = parent) => ({
    evidenceId: parent.evidence_id,
    operation: parent.operation,
    predicateType: parent.predicate_type,
    provider: parent.provider,
    analysisProfile: parent.analysis_profile,
    authority: parent.authority,
    environment: parent.environment,
    rawResult: parent.raw_result,
    normalizedResult: immutableJsonSnapshotMember(parent, "normalized_result") ??
        parent.normalized_result,
    sealedResult: isImmutableJsonSnapshot(parent),
    subject: presentation.subject,
    limitations: parent.limitations,
    parameters: parent.parameters,
    artifact: viewArtifact(presentation),
    evidence: parent,
});
export const summarizeOverBudgetEvidence = (evidence) => {
    const view = { kind: "summary" };
    const source = {
        kind: "retained-evidence",
        evidence_id: evidence.evidence_id,
    };
    return projectResolvedAnalysisView({ source, view }, prepareAnalysisViewProjection(view), evidence, viewBudgetBytes(undefined), { selectedTarget: evidenceSubjectTarget(evidence.subject) });
};
export const summarizeRetainedAnalysis = (evidence, retention) => projectRetainedAnalysis(evidence, retention, { kind: "summary" });
export const executeRetainedSummaryOperation = async (service, operation, schema, rawInput, retention, options) => {
    const parsed = parseAnalysisInput(operation, rawInput, schema, options?.signal);
    if (!parsed.ok)
        return parsed;
    const { detail, view, ...providerInput } = parsed.value;
    if (detail === "summary") {
        const ready = requireAnalysisViewRetention(operation, retention);
        if (!ready.ok)
            return ready;
    }
    const executed = await service.execute(operation, providerInput, options);
    return !executed.ok || detail !== "summary"
        ? executed
        : projectRetainedAnalysis(executed.value, retention, view ?? { kind: "summary" });
};
export const projectRetainedAnalysis = (evidence, retention, view) => {
    const ready = requireAnalysisViewRetention(evidence.operation, retention);
    if (!ready.ok)
        return ready;
    const recorded = ready.value.recordEvidence(evidence);
    if (!recorded.ok)
        return recorded;
    const source = {
        kind: "retained-evidence",
        evidence_id: evidence.evidence_id,
    };
    const retained = resolveEvidenceInput(source, ready.value.evidenceById);
    if (!retained.ok)
        return retained;
    const projected = projectResolvedAnalysisView({ source, view }, prepareAnalysisViewProjection(view), retained.value, viewBudgetBytes(undefined), { selectedTarget: evidenceSubjectTarget(evidence.subject) });
    if (!projected.ok)
        projected.error.retainPartialObservation(source);
    return projected;
};
const resolveAnalysisViewSource = ({ source, view }, lookup, projection) => {
    const selected = selectAnalysisViewSource(source, lookup, projection);
    if (!selected.ok || view.kind === "evidence-json")
        return selected;
    const parent = resolveSummaryParent(selected.value, isRetainedViewOperation, lookup);
    if (!parent.ok)
        parent.error.retainDiagnostics({ input_path: ["source"] });
    return parent;
};
const selectAnalysisViewSource = (source, lookup, projection) => {
    if (source.kind === "retained-evidence")
        return resolveEvidenceInput(source, lookup);
    const admitted = projection.admitInlineEvidence(source.evidence);
    if (!admitted.ok)
        return admitted;
    return authenticateEvidence(source.evidence, ["source", "evidence"], {
        source,
    });
};
const authenticateEvidence = (value, path, input) => {
    const parsed = safeParseEvidence(value);
    if (parsed.ok)
        return parsed;
    const cause = parsed.error;
    if (isUnsupportedEvidenceFormat(cause))
        return err(unsupportedEvidenceFormatError(cause));
    return err(analysisInputErrorFromIssues(INSPECT_ANALYSIS_VIEW_OPERATION, cause.issues.map((issue) => ({
        ...issue,
        path: [...path, ...issue.path],
    })), input, { cause }));
};
const createAnalysisViewEvidence = (input, parent, result) => {
    const subject = parent.subject.identity.kind === "unknown"
        ? unknownTarget("derived-from-linked-evidence")
        : evidenceSubjectInput(parent.subject);
    const nativeFunctionView = result.kind === "native" ||
        (result.kind === "summary" &&
            result.parent_operation === "analyze_function")
        ? result
        : undefined;
    const nativeObservationView = result.kind === "native-observation" ||
        result.kind === "native-context" ||
        result.kind === "native-instruction-references" ||
        (result.kind === "summary" &&
            isNativeObservationOperation(result.parent_operation));
    return createEvidence(subject, ANALYSIS_VIEW_PROVIDER, {
        predicateType: "rea.analysis-view",
        operation: INSPECT_ANALYSIS_VIEW_OPERATION,
        parameters: {
            parent_evidence_id: parent.evidence_id,
            view: input.view,
        },
        result,
        rawResult: null,
        confidence: parent.confidence === "inferred" ||
            result.kind === "environment-state" ||
            result.kind === "environment-coverage" ||
            ((result.kind === "api-surface" ||
                result.kind === "environment-manifest") &&
                result.templated_groups > 0)
            ? "inferred"
            : "derived",
        authority: parent.authority,
        environment: parent.environment,
        limitations: result.limitations,
        ...((nativeFunctionView !== undefined || nativeObservationView) &&
            parent.relationship_coverage !== null
            ? { relationshipCoverage: parent.relationship_coverage }
            : {}),
        locations: [
            ...(result.artifact != null && result.artifact.path.length > 0
                ? [{ kind: "artifact-path", path: result.artifact.path }]
                : []),
            ...(parent.operation === "procedure_pseudo_code"
                ? parent.locations.filter((location) => location.kind !== "artifact-path" ||
                    location.path !== result.artifact?.path)
                : []),
            ...(nativeFunctionView !== undefined &&
                nativeFunctionView.procedure_address !== null &&
                nativeFunctionView.procedure_address.length > 0
                ? [
                    {
                        kind: "address",
                        address: nativeFunctionView.procedure_address,
                    },
                ]
                : []),
        ],
        evidenceLinks: [parent.evidence_id],
    }, { immutable: true });
};
const viewArtifact = (evidence) => {
    const target = evidenceLocalTarget(evidence);
    const display = evidenceSubjectDisplay(evidence);
    return target === undefined || display === undefined
        ? null
        : { path: display.local_path, sha256: target.sha256 };
};
