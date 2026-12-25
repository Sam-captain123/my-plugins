import { evidenceSubjectDisplay, withEvidenceProviderSelection, } from "../../domain/evidence.js";
import { analysisProfilesEqual, } from "../../domain/analysisProfile.js";
import { selectionProvenanceForRoute } from "./ProviderSelectionProvenance.js";
import { basename } from "node:path";
import { immutableJsonSnapshotMember, freezeJsonSnapshot, } from "../../domain/immutableJson.js";
import { equalJsonText } from "../../domain/jsonSerialization.js";
import { createAnalysisExecutionEvidence } from "../../domain/analysisObservation.js";
import { ok } from "../../domain/result.js";
import { NATIVE_ANALYSIS_PROVIDER_IDS } from "../../domain/providerSelection.js";
import { admitCompletedAnalysis } from "../investigation/admitCompletedAnalysis.js";
const executionSelections = new WeakMap();
export const bindFreshNativeExecution = (execution, route) => {
    const binding = route.binding;
    if (binding === null ||
        !NATIVE_ANALYSIS_PROVIDER_IDS.has(binding.identity.id) ||
        execution.provider.id !== binding.identity.id ||
        (execution.provider.version !== null &&
            binding.identity.version !== null &&
            execution.provider.version !== binding.identity.version) ||
        (execution.analysisProfile !== undefined &&
            route.profile !== null &&
            !analysisProfilesEqual(execution.analysisProfile, route.profile)))
        return execution;
    const selection = selectionProvenanceForRoute(route);
    if (selection === undefined)
        return execution;
    const observed = { ...execution };
    executionSelections.set(observed, {
        kind: "fresh",
        providerId: binding.identity.id,
        profile: route.profile,
        selection: freezeJsonSnapshot(selection),
    });
    return observed;
};
export const bindSnapshotReplayExecution = (execution, source) => {
    if (execution.evidenceId !== source.evidence_id)
        return execution;
    executionSelections.set(execution, {
        kind: "replay",
        selection: source.provider_selection,
    });
    return execution;
};
export const carrySessionExecutionProvenance = (source, projected) => {
    const selection = executionSelections.get(source);
    if (selection !== undefined)
        executionSelections.set(projected, selection);
    return projected;
};
const selectionForObservation = (execution, providerId, profile) => {
    const captured = executionSelections.get(execution);
    if (captured === undefined)
        return undefined;
    if (captured.kind === "replay")
        return captured.selection;
    if (providerId !== captured.providerId ||
        (profile !== null &&
            captured.profile !== null &&
            !analysisProfilesEqual(profile, captured.profile)))
        return undefined;
    return captured.selection;
};
export const sessionExecutionEvidenceMetadata = (execution) => {
    const selection = selectionForObservation(execution, execution.provider.id, execution.analysisProfile ?? null);
    return Object.freeze(selection === undefined ? {} : { provider_selection: selection });
};
export const withSessionExecutionProvenance = (execution, evidence) => {
    if (evidence.provider_selection !== undefined)
        return evidence;
    const selection = selectionForObservation(execution, evidence.provider.id, evidence.analysis_profile);
    return selection === undefined
        ? evidence
        : withEvidenceProviderSelection(evidence, selection);
};
const issued = new WeakMap();
export const bindSessionEvidenceExecution = (execution, evidence, callerInputPath) => {
    const sources = execution.sourceEvidence ?? [];
    if (sources.length !== evidence.evidence_links.length ||
        sources.some((source, index) => source.evidence_id !== evidence.evidence_links[index]) ||
        evidence.caller_input_path !== callerInputPath)
        return execution;
    const selected = execution.subject;
    const display = evidenceSubjectDisplay(evidence);
    if (selected == null
        ? display !== undefined
        : display === undefined ||
            display.local_path !== selected.path ||
            display.name !== (basename(selected.path) || "artifact"))
        return execution;
    const subject = execution.subject === undefined || execution.subject === null
        ? execution.subject
        : Object.freeze({ ...execution.subject });
    const result = Object.freeze({
        ...execution,
        result: immutableJsonSnapshotMember(evidence, "normalized_result") ??
            evidence.normalized_result,
        rawResult: immutableJsonSnapshotMember(evidence, "raw_result") ??
            evidence.raw_result,
        provider: evidence.provider,
        ...(evidence.analysis_profile === null
            ? {}
            : { analysisProfile: evidence.analysis_profile }),
        limitations: evidence.limitations,
        locations: evidence.locations,
        ...(evidence.relationship_coverage === null
            ? {}
            : { relationshipCoverage: evidence.relationship_coverage }),
        ...(subject === undefined ? {} : { subject }),
    });
    issued.set(result, evidence);
    return carrySessionExecutionProvenance(execution, result);
};
const sessionEvidenceForExecution = (execution, operation, parameters, lookup) => {
    const evidence = issued.get(execution);
    if (evidence === undefined ||
        evidence.operation !== operation ||
        lookup(evidence.evidence_id) !== evidence ||
        !equalJsonText(evidence.parameters, parameters))
        return undefined;
    return evidence;
};
export const completedOperationEvidence = (operation, parameters, execution, options) => {
    const reusable = options.evidenceById === undefined
        ? undefined
        : sessionEvidenceForExecution(execution, operation, parameters, options.evidenceById);
    if (reusable !== undefined)
        return ok(reusable);
    const observation = {
        ...execution,
        subject: execution.subject === undefined ? options.target : execution.subject,
    };
    const admitted = admitCompletedAnalysis(operation, parameters, observation, {
        callerTarget: options.target,
        metadata: sessionExecutionEvidenceMetadata(execution),
        admit: options.admitRecovery,
    });
    if (!admitted.ok)
        return admitted;
    return ok(withSessionExecutionProvenance(execution, createAnalysisExecutionEvidence(operation, parameters, observation, "observed", { callerTarget: options.target, immutable: true })));
};
