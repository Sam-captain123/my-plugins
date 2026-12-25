export const toolEffects = (overrides = {}) => ({
    mutatesTarget: false,
    mutatesSession: false,
    writesFilesystem: false,
    launchesProcess: false,
    accessesNetwork: false,
    changesUiState: false,
    mayDiscardData: false,
    executesForeignCode: false,
    mutatesDevice: false,
    idempotent: true,
    ...overrides,
});
export const evidenceEffects = toolEffects({ mutatesSession: true });
export const nativeEvidenceEffects = toolEffects({
    mutatesSession: true,
    launchesProcess: true,
});
export const artifactInspectionEffects = toolEffects({
    mutatesSession: true,
    launchesProcess: true,
    writesFilesystem: true,
});
export const browserEvidenceEffects = toolEffects({
    mutatesSession: true,
    accessesNetwork: true,
});
export const providerEffects = (session, global) => ({ session, global });
export const providerRemoteEffects = {
    launchesProcess: true,
    writesFilesystem: true,
    accessesNetwork: true,
};
export const providerNetworkEvidenceEffects = providerEffects(evidenceEffects, providerRemoteEffects);
export const providerUiNetworkEvidenceEffects = providerEffects(evidenceEffects, {
    ...providerRemoteEffects,
    changesUiState: true,
});
export const annotationsFromEffects = (value) => ({
    readOnlyHint: !(value.mutatesTarget ||
        value.mutatesSession ||
        value.writesFilesystem ||
        value.launchesProcess ||
        value.accessesNetwork ||
        value.changesUiState ||
        value.mayDiscardData ||
        value.executesForeignCode ||
        value.mutatesDevice),
    destructiveHint: value.mayDiscardData || value.executesForeignCode || value.mutatesDevice,
    idempotentHint: value.idempotent,
    openWorldHint: value.launchesProcess || value.accessesNetwork,
});
const TARGET_CONTENT_FREE_TOOLS = new Set([
    "inspect_analysis_settings",
    "update_analysis_settings",
    "export_evidence_bundle",
    "search_guidance",
    "read_guidance_section",
    "guided_workflows",
    "record_unknown",
]);
export const toolReturnsTargetContent = (name) => !TARGET_CONTENT_FREE_TOOLS.has(name);
export const toolContractMetadata = (name, audit) => {
    const sessionEffects = "session" in audit ? audit.session : audit;
    const effects = "session" in audit
        ? toolEffects({ ...audit.session, ...audit.global })
        : audit;
    return {
        title: name
            .split("_")
            .map((word) => word[0]?.toUpperCase() + word.slice(1))
            .join(" "),
        effects,
        sessionEffects,
        annotations: annotationsFromEffects(effects),
        returnsTargetContent: toolReturnsTargetContent(name),
    };
};
