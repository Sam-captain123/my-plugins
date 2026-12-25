export const providerSelectionProvenance = (selectionSource, candidates) => ({
    selection_source: selectionSource,
    candidates: candidates.map((candidate) => ({
        provider: {
            id: candidate.provider.id,
            name: candidate.provider.name,
            version: candidate.provider.version,
        },
        selected: candidate.selected,
        availability: candidate.availability.status,
        target_support: candidate.targetSupport.status,
        rejection_codes: [...new Set(candidate.rejections.map(({ code }) => code))],
    })),
});
export const selectionProvenanceForRoute = (route) => {
    const binding = route.binding;
    if (binding === null)
        return undefined;
    return providerSelectionProvenance(binding.selectionSource, route.selection?.candidates ?? []);
};
