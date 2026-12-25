import { javascriptAnalysisCoverage, sourceNodeFor, } from "./JavaScriptArtifactGraphContext.js";
import { astObservationEvidence, staticInferenceEvidence, } from "./JavaScriptArtifactGraphEvidence.js";
import { sha256Hex } from "../../kernel/sha256Hex.js";
export function* electronGraphFiles(context) {
    for (const { file, javascript } of context.analysis.files) {
        if (javascript === null)
            continue;
        yield {
            file,
            javascript,
            coverage: javascriptAnalysisCoverage(javascript),
        };
    }
}
export const ELECTRON_CANDIDATE_LIMITATION = "The Electron module loader is unknown, so this relationship is only a candidate.";
export const electronFindingEvidence = (input, loaderAuthority, kind = "observation") => {
    if (loaderAuthority === "candidate")
        return staticInferenceEvidence({
            ...input,
            confidence: "low",
            limitations: [
                ...(input.limitations ?? []),
                ELECTRON_CANDIDATE_LIMITATION,
            ],
        });
    return kind === "observation"
        ? astObservationEvidence(input)
        : staticInferenceEvidence(input);
};
export const electronFindingSourceNode = (context, file, { module_key: moduleKey, module_runtime: runtime, }) => moduleKey === null
    ? (context.assetNodes.get(file.path) ?? context.fileNodes.get(file.path))
    : sourceNodeFor(context, file.path, moduleKey, runtime ?? undefined);
export const electronObservationIdentity = (context, scope, key) => ({
    strategy: "observation-fingerprint",
    stability: "observation-only",
    observation_sha256: sha256Hex(`${context.snapshot.manifest.root_sha256}\0${scope}\0${key}`),
    scope,
});
const addElectronEdge = (context, input, kind) => {
    context.accumulator.addEdge({
        source_node_id: input.source.node_id,
        target_node_id: input.target.node_id,
        relation: input.relation,
        properties: {
            ...input.properties,
            ...(input.loaderAuthority === "candidate"
                ? { loader_authority: "candidate" }
                : {}),
        },
        evidence: electronFindingEvidence({
            sha256: input.file.sha256,
            path: input.file.path,
            range: input.range,
            operation: input.operation,
            coverage: input.coverage,
            ...(kind === "inference" && input.confidence !== undefined
                ? { confidence: input.confidence }
                : {}),
            ...(input.limitations === undefined
                ? {}
                : { limitations: input.limitations }),
        }, input.loaderAuthority, kind),
    });
};
export const addElectronAstEdge = (context, input) => addElectronEdge(context, input, "observation");
export const addElectronInferenceEdge = (context, input) => addElectronEdge(context, input, "inference");
