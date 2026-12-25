const EXTRACTOR = {
    name: "rea-javascript-artifact-reconstruction",
    version: "1",
    executable_sha256: null,
};
const createGraphEvidence = ({ sha256, path, operation, coverage, limitations: inputLimitations, }, { range, limitations = [...(inputLimitations ?? [])], ...classification }) => ({
    ...classification,
    artifact: {
        available: true,
        artifact_id: `art_${sha256}`,
        sha256,
    },
    location: {
        available: true,
        value: range === undefined
            ? { kind: "artifact-path", path }
            : { kind: "source-range", source: path, ...range },
    },
    extractor: { ...EXTRACTOR, operation },
    coverage,
    limitations,
    evidence_ids: [],
});
export const artifactObservationEvidence = (input) => createGraphEvidence(input, {
    authority: "artifact-bytes",
    state: "observed",
    confidence: "exact",
});
export const astObservationEvidence = (input) => createGraphEvidence(input, {
    authority: "ast-static-analysis",
    state: "observed",
    confidence: "exact",
    range: input.range,
    limitations: [
        ...(input.limitations ?? []),
        ...(input.coverage.status === "complete"
            ? []
            : [
                "AST coverage is incomplete; omitted or dynamic facts must not be interpreted as absence.",
            ]),
    ],
});
export const staticInferenceEvidence = (input) => createGraphEvidence(input, {
    authority: "static-relationship-inference",
    state: "inferred",
    confidence: input.confidence ?? "high",
    range: input.range,
    limitations: [
        "Static syntax does not prove that this relationship executes at runtime.",
        ...(input.limitations ?? []),
    ],
});
export const unavailableStaticEvidence = (input) => createGraphEvidence(input, {
    authority: input.authority,
    state: "unavailable",
    confidence: "unknown",
    limitations: [input.limitation, ...(input.limitations ?? [])],
});
