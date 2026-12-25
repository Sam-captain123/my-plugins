import { retainAnalysisResultSources } from "./investigation/recordEvidenceSources.js";
import { composedLimitationBudget, createObservedWorkflowEvidence, executeComposedWorkflow, recordWorkflowUnknowns, retainComposedWorkflowSources, retainPartialWorkflowEvidence, workflowSnapshotRecord, } from "./WorkflowEvidence.js";
import { err, ok } from "../domain/result.js";
const jsonParameters = (input) => Object.fromEntries(Object.entries(input).filter((entry) => entry[1] !== undefined));
export const executeSessionWorkflowEvidence = async (call, admitted, session, { signal, progress }) => {
    const { name } = call;
    const parameters = jsonParameters(call.input);
    const analysis = {
        resourceScope: admitted.resourceScope,
        execute: (operation, operationParameters, options) => admitted.execute(operation, operationParameters, {
            ...options,
            progress,
        }),
    };
    const recordEvidence = session === undefined
        ? undefined
        : (evidence) => session.recordEvidence(evidence);
    const evidenceInput = {
        target: session?.activeTarget(),
        operation: name,
        parameters,
        upstreamProfile: session === undefined
            ? undefined
            : (session.analysisProfile() ?? session.analysisProfile(name)),
    };
    const { EnhancedTools } = await import("./EnhancedTools.js");
    const executed = await executeComposedWorkflow(analysis, (observed) => new EnhancedTools({
        ...observed,
        isOperationAvailable: admitted.isOperationAvailable,
    }).executeValidated(call, signal, progress), composedLimitationBudget(name));
    retainPartialWorkflowEvidence(executed, evidenceInput);
    const result = retainComposedWorkflowSources(recordEvidence, executed, evidenceInput, session === undefined ? undefined : (id) => session.evidenceForAnalysis(id), session === undefined
        ? undefined
        : (input, operation, additional) => session.admitRecoveryObservation(input, operation, additional));
    if (!result.ok)
        return result;
    const evidence = createObservedWorkflowEvidence(evidenceInput, result.value);
    if (session === undefined)
        return ok({ evidence });
    const recorded = session.recordEvidence(evidence);
    if (!recorded.ok)
        return recorded;
    if (name !== "trace_native_ui_action" && session.allowsSnapshotReplay(name)) {
        const workflowRecord = workflowSnapshotRecord(evidence, name, evidenceInput.upstreamProfile, result.value.cachePolicy);
        if (workflowRecord !== undefined) {
            const snapshot = session.recordWorkflowSnapshot(workflowRecord);
            if (!snapshot.ok)
                return err(snapshot.error);
        }
    }
    const unknowns = recordWorkflowUnknowns({
        name,
        result: result.value.result,
        evidenceId: evidence.evidence_id,
        recordUnknown: (unknown) => session.recordUnknown(unknown),
        evidenceRetained: true,
    });
    return unknowns.ok ? ok({ evidence, recorded }) : unknowns;
};
export const executeSessionFunctionAnalysis = async (input, analysis, session, request) => {
    const { executeFunctionAnalysisEvidence } = await import("./FunctionAnalysisEvidence.js");
    const analyzed = retainAnalysisResultSources("analyze_function", session === undefined
        ? undefined
        : (evidence) => session.recordEvidence(evidence), await executeFunctionAnalysisEvidence(analysis, jsonParameters(input), session?.activeTarget(), request, {
        admitRecovery: session?.admitRecoveryObservation.bind(session),
        evidenceById: session?.evidenceForAnalysis.bind(session),
    }));
    return analyzed.ok ? ok({ evidence: analyzed.value }) : analyzed;
};
