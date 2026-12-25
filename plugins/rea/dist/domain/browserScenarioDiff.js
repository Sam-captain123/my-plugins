import { z } from "zod";
import { digestCanonicalValue } from "./canonicalDigest.js";
import { comparisonStatusForRows } from "./comparisonStatus.js";
import { actionState, artifactEvidenceState, captured, eventEvidenceState, eventFamilyCoverageReason, prepareScenarioEvents, networkContentCoverageReason, screenshotProjection, storageProjection, storageFingerprintCoverageReason, } from "./browserScenarioDiffEvidence.js";
import { browserScenarioDiffSchema, } from "./browserScenarioDiffValues.js";
import { commitBrowserScenarioNormalization, digestNormalizedScenarioValue, } from "./browserScenarioNormalization.js";
const scenarioEventsValueSchema = z.strictObject({
    events: z.array(z.unknown()),
    network_transactions: z.array(z.string()),
});
/** Compare scenario steps by stable step ID and apply only committed literal rules. */
export const compareBrowserScenarios = (input) => {
    const normalization = commitBrowserScenarioNormalization(input.normalization);
    const beforeEvents = prepareScenarioEvents(input.before_scenario, normalization.rules);
    const afterEvents = prepareScenarioEvents(input.after_scenario, normalization.rules);
    const familyIncomparableReason = eventFamilyCoverageReason(input.before_scenario, input.after_scenario);
    const incomparableReason = joinIncomparableReasons(familyIncomparableReason, networkContentCoverageReason(input.before_scenario, input.after_scenario), beforeEvents.coverageReason, afterEvents.coverageReason);
    const alignment = alignScenarioSteps(input.before_scenario, input.after_scenario);
    const compared = compareAlignedSteps({
        beforeCapture: input.before_scenario,
        afterCapture: input.after_scenario,
        alignment,
        rules: normalization.rules,
        beforeEvents,
        afterEvents,
        incomparableReason,
        familyIncomparableReason,
    });
    const failures = [...alignment.failures, ...compared.failures];
    const alignmentStatus = failures.length === 0
        ? "aligned"
        : compared.steps.length === 0
            ? "failed"
            : "partial";
    const equalityEligible = input.before_scenario.completeness.equality_eligible &&
        input.after_scenario.completeness.equality_eligible &&
        alignmentStatus === "aligned";
    const overallStatus = comparisonStatusForRows(compared.steps);
    return browserScenarioDiffSchema.parse({
        comparison_kind: "browser_scenario",
        overall_status: overallStatus === "unchanged" && !equalityEligible
            ? "unknown"
            : overallStatus,
        normalization,
        alignment: {
            status: alignmentStatus,
            aligned_steps: compared.steps.length,
            before_only: alignment.beforeOnly,
            after_only: alignment.afterOnly,
            failures,
        },
        steps: compared.steps,
        artifact_diffs: {
            total: compared.totalArtifactDiffs,
        },
        limitations: [
            "Steps align only by exact, unique step_id; missing, duplicate, or action-mismatched steps are reported and prevent an unchanged claim.",
            "Only declared literal normalization rules are applied, in canonical rule_id order, to already-redacted durable capture fields.",
            "Elapsed time, event sequence/index values, request observation times and durations, and capture-local transaction IDs are excluded as volatile; network transactions are compared as an unordered collection in the step that sent their request; cookies, local storage and session storage entries are compared as unordered collections after literal normalization; screenshot bytes are compared by content digest.",
            "A changed status proves an observed normalized difference. Missing or truncated evidence, incompatible capture context, or alignment failure prevents an unchanged claim.",
        ],
    });
};
const alignScenarioSteps = (beforeCapture, afterCapture) => {
    const beforeDuplicates = duplicateStepIds(beforeCapture.steps);
    const afterDuplicates = duplicateStepIds(afterCapture.steps);
    const before = uniqueSteps(beforeCapture.steps, beforeDuplicates);
    const after = uniqueSteps(afterCapture.steps, afterDuplicates);
    // A duplicated step_id keeps its ambiguous presence on that side: it stays
    // ineligible for alignment, but its counterpart capture must not classify
    // the id as absent when the duplicate side still retains it.
    const beforeOnly = [...before.keys()]
        .filter((stepId) => !after.has(stepId) && !afterDuplicates.has(stepId))
        .sort();
    const afterOnly = [...after.keys()]
        .filter((stepId) => !before.has(stepId) && !beforeDuplicates.has(stepId))
        .sort();
    const failures = [
        ...duplicateFailures("before", beforeDuplicates),
        ...duplicateFailures("after", afterDuplicates),
        ...missingFailures("before", afterOnly),
        ...missingFailures("after", beforeOnly),
    ];
    if (!captureContextsMatch(beforeCapture, afterCapture))
        failures.push({
            code: "capture_context_mismatch",
            step_id: null,
            reason: "Browser product/version or scenario origin scope differs between captures.",
        });
    return {
        before,
        after,
        beforeOnly,
        afterOnly,
        failures,
    };
};
const compareAlignedSteps = (input) => {
    let totalArtifactDiffs = 0;
    const steps = [];
    const failures = [];
    for (const [stepId, beforeStep] of input.alignment.before) {
        const afterStep = input.alignment.after.get(stepId);
        if (afterStep === undefined)
            continue;
        if (beforeStep.action !== afterStep.action)
            failures.push({
                code: "action_mismatch",
                step_id: stepId,
                reason: `Aligned step action changed from ${beforeStep.action} to ${afterStep.action}.`,
            });
        const artifacts = compareStepArtifacts(input, beforeStep, afterStep);
        const reportable = artifacts.flatMap(({ diff }) => diff === null ? [] : [diff]);
        totalArtifactDiffs += reportable.length;
        steps.push({
            step_id: stepId,
            before_step_index: beforeStep.step_index,
            after_step_index: afterStep.step_index,
            before_action: beforeStep.action,
            after_action: afterStep.action,
            status: comparisonStatusForRows(artifacts),
            artifact_diffs: reportable,
        });
    }
    return { steps, failures, totalArtifactDiffs };
};
const duplicateStepIds = (steps) => {
    const seen = new Set();
    const duplicates = new Set();
    for (const { step_id: stepId } of steps) {
        if (seen.has(stepId))
            duplicates.add(stepId);
        seen.add(stepId);
    }
    return duplicates;
};
const uniqueSteps = (steps, duplicates) => new Map(steps.flatMap((step) => duplicates.has(step.step_id) ? [] : [[step.step_id, step]]));
const duplicateFailures = (side, duplicates) => [...duplicates].sort().map((stepId) => ({
    code: side === "before"
        ? "duplicate_before_step_id"
        : "duplicate_after_step_id",
    step_id: stepId,
    reason: `${side} capture contains duplicate step_id ${stepId}.`,
}));
const missingFailures = (side, stepIds) => stepIds.map((stepId) => ({
    code: side === "before" ? "missing_before_step" : "missing_after_step",
    step_id: stepId,
    reason: `Step ${stepId} is missing from the ${side} capture.`,
}));
const captureContextsMatch = (before, after) => before.browser.product === after.browser.product &&
    before.browser.version === after.browser.version &&
    before.scenario.start_origin === after.scenario.start_origin;
const compareStepArtifacts = (input, beforeStep, afterStep) => {
    const common = {
        beforeStep,
        afterStep,
        rules: input.rules,
    };
    const capturedPair = (artifact) => ({
        ...common,
        artifact,
        before: beforeStep.artifacts[artifact],
        after: afterStep.artifacts[artifact],
    });
    return [
        compareCapturedValues({
            ...common,
            artifact: "action_state",
            before: captured(actionState(beforeStep)),
            after: captured(actionState(afterStep)),
        }),
        compareCapturedValues({
            ...capturedPair("screenshot"),
            project: screenshotProjection,
        }),
        compareCapturedValues({
            ...capturedPair("dom"),
            project: ({ text }) => text,
        }),
        compareCapturedValues({
            ...capturedPair("accessibility"),
            project: ({ text }) => text,
        }),
        compareCapturedValues(capturedPair("url")),
        compareCapturedValues(capturedPair("history")),
        compareCapturedValues({
            ...capturedPair("storage"),
            project: storageProjection,
            incomparableReason: storageFingerprintCoverageReason(beforeStep.artifacts.storage, afterStep.artifacts.storage),
        }),
        compareScenarioEvents({
            ...common,
            artifact: "events",
            before: captured(input.beforeEvents.forStep(beforeStep.step_index)),
            after: captured(input.afterEvents.forStep(afterStep.step_index)),
            beforeState: eventEvidenceState(input.beforeCapture, beforeStep),
            afterState: eventEvidenceState(input.afterCapture, afterStep),
            incomparableReason: input.incomparableReason,
            familyIncomparableReason: input.familyIncomparableReason,
        }),
    ];
};
const artifactDifference = (artifact, status, beforeState, afterState, beforeSha256, afterSha256, reason) => ({
    artifact,
    status,
    diff: {
        artifact,
        status,
        before_state: beforeState,
        after_state: afterState,
        before_sha256: beforeSha256,
        after_sha256: afterSha256,
        reason: reason ??
            (status === "unknown"
                ? `Artifact coverage is not comparable (${beforeState} before, ${afterState} after).`
                : null),
    },
});
const compareScenarioEvents = (input) => {
    const beforeState = input.beforeState ??
        artifactEvidenceState(input.artifact, input.before, input.beforeStep);
    const afterState = input.afterState ??
        artifactEvidenceState(input.artifact, input.after, input.afterStep);
    if (beforeState === "not_requested" && afterState === "not_requested")
        return { artifact: input.artifact, status: "not_compared", diff: null };
    const beforeValue = input.before.state === "captured" ? input.before.value : undefined;
    const afterValue = input.after.state === "captured" ? input.after.value : undefined;
    const isCaptured = beforeState === "captured" &&
        afterState === "captured" &&
        beforeValue !== undefined &&
        afterValue !== undefined;
    const ordinaryEventsDigest = (value) => value === undefined
        ? null
        : digestNormalizedScenarioValue(value.events, "events", input.rules);
    const ordinaryBeforeDigest = ordinaryEventsDigest(beforeValue);
    const ordinaryAfterDigest = ordinaryEventsDigest(afterValue);
    const beforeSha256 = beforeState === "captured" && beforeValue !== undefined
        ? digestScenarioEvents(beforeValue, ordinaryBeforeDigest)
        : null;
    const afterSha256 = afterState === "captured" && afterValue !== undefined
        ? digestScenarioEvents(afterValue, ordinaryAfterDigest)
        : null;
    const changedOrdinaryEvents = isCaptured &&
        ordinaryBeforeDigest !== ordinaryAfterDigest &&
        input.familyIncomparableReason === undefined;
    const incomparable = !changedOrdinaryEvents &&
        (!isCaptured ||
            input.incomparableReason !== undefined ||
            input.familyIncomparableReason !== undefined);
    if (!changedOrdinaryEvents && !incomparable) {
        if (beforeSha256 === null || afterSha256 === null)
            throw new TypeError("Captured event digest refinement failed");
        if (beforeSha256 === afterSha256)
            return { artifact: input.artifact, status: "unchanged", diff: null };
    }
    return artifactDifference(input.artifact, incomparable ? "unknown" : "changed", beforeState, afterState, beforeSha256, afterSha256, input.incomparableReason);
};
const digestScenarioEvents = (value, ordinaryEventsDigest) => {
    const parsed = scenarioEventsValueSchema.parse(value);
    return digestCanonicalValue({
        ordinary_events_sha256: ordinaryEventsDigest,
        // These are already normalized SHA-256 transaction fingerprints.
        network_transactions: parsed.network_transactions,
    }, "Browser scenario");
};
const compareCapturedValues = (input) => {
    const { artifact, before, after, beforeStep, afterStep, rules, project = (value) => value, } = input;
    const beforeState = input.beforeState ?? artifactEvidenceState(artifact, before, beforeStep);
    const afterState = input.afterState ?? artifactEvidenceState(artifact, after, afterStep);
    if (beforeState === "not_requested" && afterState === "not_requested")
        return { artifact, status: "not_compared", diff: null };
    const beforeSha256 = beforeState === "captured" && before.state === "captured"
        ? digestNormalizedScenarioValue(project(before.value), artifact, rules)
        : null;
    const afterSha256 = afterState === "captured" && after.state === "captured"
        ? digestNormalizedScenarioValue(project(after.value), artifact, rules)
        : null;
    const incomparable = beforeState !== "captured" ||
        afterState !== "captured" ||
        before.state !== "captured" ||
        after.state !== "captured" ||
        input.incomparableReason !== undefined;
    if (!incomparable) {
        if (beforeSha256 === null || afterSha256 === null)
            throw new TypeError("Captured artifact digest refinement failed");
        if (beforeSha256 === afterSha256)
            return { artifact, status: "unchanged", diff: null };
    }
    return artifactDifference(artifact, incomparable ? "unknown" : "changed", beforeState, afterState, beforeSha256, afterSha256, input.incomparableReason);
};
const joinIncomparableReasons = (...reasons) => {
    const present = reasons.filter((reason) => reason !== undefined);
    return present.length === 0 ? undefined : [...new Set(present)].join(" ");
};
