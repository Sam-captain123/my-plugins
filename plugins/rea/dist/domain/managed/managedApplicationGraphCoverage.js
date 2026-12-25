import { joinCoverageStatus } from "../coverage.js";
import { managedInspectionCoverage, } from "./managedArtifact.js";
import { managedTokenScopesMatch } from "./managedInspectionEvidence.js";
/** Total sites counted but not projected. */
export const omittedRelationSites = (omissions) => omissions === null
    ? 0
    : [
        ...Object.values(omissions.callSites),
        ...Object.values(omissions.fieldAccessSites),
    ].reduce((total, count) => total + count, 0);
const graphCoverage = (status, omittedCount) => ({
    status,
    truncated: false,
    omitted_count: omittedCount,
    limits: [],
});
/** Preserve the source parser's coverage state on projected observations. */
export const managedSourceCoverage = (state) => state === "complete" ? graphCoverage(state, 0) : graphCoverage(state, null);
/** Determine whether any supplied managed inspection was partial. */
export const assessManagedGraphOmissions = (sources, relations) => ({
    relations,
    unscopedTokenRelationships: sources.members !== null &&
        sources.boundaries !== null &&
        (sources.boundaries.pinvoke_imports.some(({ member_token }) => member_token !== null) ||
            sources.boundaries.native_implementations.length > 0) &&
        !managedTokenScopesMatch(sources.members.identity_scope.requires_mvid, sources.boundaries.identity_scope.requires_mvid),
    inputStates: [sources.members, sources.boundaries, sources.artifact].flatMap((source) => (source === null ? [] : [source.coverage.state])),
    selectedTypes: sources.members?.selection?.type_names ?? null,
    methodRows: sources.members === null ||
        (sources.members.method_rows !== null &&
            sources.members.method_rows.offset === 0 &&
            sources.members.method_rows.count === sources.members.method_rows.total)
        ? undefined
        : sources.members.method_rows,
});
/** Derive graph coverage solely from the coverage of supplied source evidence. */
export const managedGraphEvidenceCoverage = (omissions) => {
    const input = joinCoverageStatus([
        "complete",
        ...omissions.inputStates.map(managedInspectionCoverage),
    ]);
    if (input === "unknown")
        return graphCoverage(input, null);
    if (input === "partial" ||
        omissions.unscopedTokenRelationships ||
        omissions.selectedTypes !== null ||
        omissions.methodRows !== undefined)
        return graphCoverage("partial", null);
    const counted = omittedRelationSites(omissions.relations);
    return counted > 0
        ? graphCoverage("partial", counted)
        : graphCoverage("complete", 0);
};
