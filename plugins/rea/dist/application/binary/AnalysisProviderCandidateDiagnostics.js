export const withCandidateRejections = (status) => ({
    ...status,
    rejections: candidateRejections(status),
});
const candidateRejections = (candidate) => {
    const rejections = [];
    if (candidate.availability.status === "unavailable")
        rejections.push(selectedRejection(candidate, "availability", candidate.availability));
    if (candidate.targetSupport.status === "unsupported")
        rejections.push(selectedRejection(candidate, "target", candidate.targetSupport));
    return rejections;
};
const selectedRejection = (candidate, origin, rejection) => ({
    providerId: candidate.provider.id,
    origin,
    code: rejection.code,
    reason: rejection.reason,
    ...("remediation" in rejection ? { remediation: rejection.remediation } : {}),
    diagnostics: rejection.diagnostics,
});
