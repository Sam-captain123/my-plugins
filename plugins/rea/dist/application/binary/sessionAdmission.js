import { TOOL_CONTRACTS } from "../../contracts/toolContracts.js";
import { AnalysisCapabilityUnavailableError } from "../../domain/analysisErrorCore.js";
import { cleanupRetryRemediation, } from "../../domain/analysisErrorRecovery.js";
import { NO_TARGET_RECOVERY, NoBinaryOpenError, } from "../../domain/configurationErrors.js";
import { isBundleResourceOperation } from "../../ports/BundleResourceOperations.js";
const OPEN_EXECUTABLE = "open_binary";
const CLOSE_SESSION = "close_binary";
const noTargetRefusal = (cleanupRetry) => ({
    stage: "target",
    reason: "target_required",
    blocking: "no_target",
    nextTool: OPEN_EXECUTABLE,
    cause: "No target is open.",
    remediation: cleanupRetry === undefined
        ? NO_TARGET_RECOVERY
        : `${cleanupRetryRemediation(cleanupRetry)} After cleanup succeeds, call ${OPEN_EXECUTABLE} with a supported local target.`,
});
export const admitActiveTargetOperation = (operation, lane) => {
    switch (lane.kind) {
        case "none":
            return noTargetRefusal(lane.cleanupRetry);
        case "bundle_resources":
            return isBundleResourceOperation(operation)
                ? undefined
                : {
                    stage: "lane",
                    reason: "target_unsupported",
                    blocking: "bundle_resources",
                    nextTool: OPEN_EXECUTABLE,
                    cause: "The active session contains only app resource access, not an executable analysis target.",
                    remediation: `Call ${OPEN_EXECUTABLE} with the app's executable (or the app bundle) to analyze it; that replaces the resource-only session.`,
                };
        case "analysis":
            return undefined;
    }
};
export const admitTool = (tool, availability, lane) => availability === "active-target"
    ? admitActiveTargetOperation(tool, lane)
    : undefined;
const DECLARED_AVAILABILITY = new Map(TOOL_CONTRACTS.map((contract) => [
    contract.name,
    "availability" in contract ? contract.availability : undefined,
]));
export const admitDeclaredTool = (tool, lane) => admitTool(tool, DECLARED_AVAILABILITY.get(tool), lane);
export const admitExternalMutation = (lane) => {
    switch (lane.kind) {
        case "none":
            return undefined;
        case "bundle_resources":
            return {
                stage: "lane",
                reason: "target_unsupported",
                blocking: "bundle_resources",
                nextTool: CLOSE_SESSION,
                cause: "A resource-only session is active; external commands do not run beside it.",
                remediation: `Call ${CLOSE_SESSION} to end the resource-only session, then repeat this command.`,
            };
        case "analysis":
            return lane.bindingId === "ghidra"
                ? {
                    stage: "lane",
                    reason: "target_unsupported",
                    blocking: "ephemeral_analysis",
                    nextTool: CLOSE_SESSION,
                    cause: "A Ghidra analysis is active; rebinding after an external command would discard its ephemeral analysis edits.",
                    remediation: `Preserve any Ghidra results you need, call ${CLOSE_SESSION}, then repeat this command.`,
                }
                : undefined;
    }
};
export const sessionRefusalError = (operation, refusal) => refusal.blocking === "no_target"
    ? new NoBinaryOpenError(refusal.remediation)
    : new AnalysisCapabilityUnavailableError(refusal.blocking === "bundle_resources" ? "bundle-resources" : "ghidra", operation, refusal.cause, {
        userMessage: `${refusal.cause} ${refusal.remediation}`,
        remediationAction: refusal.remediation,
    });
