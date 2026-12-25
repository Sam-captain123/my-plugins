import { bundleComparisonMcpInputSchema } from "../../contracts/sessionToolSchemas.js";
import { AnalysisError } from "../../domain/analysisErrorBase.js";
import { compareBundles } from "../../domain/bundleComparison.js";
import { createEvidence } from "../../domain/evidence.js";
import { BUNDLE_COMPARISON_PROVIDER } from "../../domain/investigationProviders.js";
import { err, ok } from "../../domain/result.js";
import { unknownTarget } from "../../domain/targetIdentity.js";
import { parseAnalysisInput } from "../AnalysisInput.js";
import { readComparisonEvidenceBundles } from "../EvidenceBundleFiles.js";
const OPERATION = "compare_bundles";
export const readBundleComparisonSources = async (input, options) => {
    const request = parseAnalysisInput(OPERATION, input, bundleComparisonMcpInputSchema, options.signal);
    if (!request.ok)
        return request;
    const loaded = await readComparisonEvidenceBundles(request.value.left_bundle_path, request.value.right_bundle_path, options.signal, options.resources, OPERATION);
    if (!loaded.ok)
        return loaded;
    return ok({ ...loaded.value, recordPairs: request.value.record_pairs });
};
export const bundleComparisonExecution = ({ left, right, recordPairs, }) => {
    let comparison;
    try {
        comparison = compareBundles(left, right, recordPairs);
    }
    catch (cause) {
        if (cause instanceof AnalysisError)
            return err(cause);
        throw cause;
    }
    const byId = new Map();
    for (const bundle of [left, right])
        for (const record of bundle.records)
            byId.set(record.evidence_id, record);
    const sources = [...byId.values()];
    const evidence = createEvidence(unknownTarget("derived-from-linked-evidence"), BUNDLE_COMPARISON_PROVIDER, {
        predicateType: "rea.bundle-comparison",
        operation: OPERATION,
        parameters: {
            left_bundle_sha256: comparison.left_bundle_sha256,
            right_bundle_sha256: comparison.right_bundle_sha256,
            record_pairs: recordPairs,
        },
        result: comparison,
        confidence: "derived",
        authority: "analyst-inference",
        limitations: comparison.limitations,
        evidenceLinks: [...byId.keys()],
    });
    return ok({ evidence, sources, unknown: undefined });
};
