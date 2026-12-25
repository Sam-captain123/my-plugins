import { resolveInvestigationEvidenceClosure } from "./investigation/InvestigationEvidence.js";
import { dispatchQueuedInterrupts } from "../process/queuedInterrupts.js";
import { EvidenceFileError, } from "../domain/evidenceErrors.js";
import { withInheritedCleanupOwnership } from "../domain/analysisErrorCleanup.js";
import { AnalysisInputError, cancelledBy, } from "../domain/analysisErrorCore.js";
import { indexEvidenceById } from "../domain/evidence.js";
import { ownedJsonValueSchema } from "../domain/jsonValue.js";
import { err, ok } from "../domain/result.js";
import { compareBundles, } from "../domain/bundleComparison.js";
import { ArtifactResourceScope } from "../resources/index.js";
import { readEvidenceBundle, readImmutableEvidenceBundle, readComparisonEvidenceBundles, writeEvidenceBundle, evidenceBundleExportResult, } from "./EvidenceBundleFiles.js";
import { inspectEvidenceBundle } from "./investigation/InspectEvidenceBundle.js";
import { finalizedResult, runOwned, } from "../providers/runOwned.js";
export const importEvidenceBundleCommand = async (path, signal) => {
    return withBundleReadResources(async (resources) => {
        const loaded = await readEvidenceBundle(path, signal, resources, "import_evidence_bundle");
        if (!loaded.ok)
            return loaded;
        return ok({
            imported: loaded.value.records.length,
            unknowns_added: loaded.value.unknowns.length,
            total: loaded.value.records.length,
        });
    }, "import_evidence_bundle", signal);
};
export const exportEvidenceBundleCommand = async (sourcePath, outputPath, overwrite, signal) => {
    const loaded = await withBundleReadResources((resources) => readImmutableEvidenceBundle(sourcePath, signal, resources, "export_evidence_bundle"), "export_evidence_bundle", signal);
    if (!loaded.ok)
        return loaded;
    const written = await finalizeBundleWork(() => persistEvidenceBundleCommand(loaded.value, outputPath, overwrite, signal, "export_evidence_bundle", { operation: "export_evidence_bundle" }), {
        providerId: "rea",
        operation: "export_evidence_bundle",
        signal,
        close: dispatchQueuedInterrupts,
        diagnostics: (receipt) => ({ evidence_bundle: { ...receipt } }),
    });
    return evidenceBundleExportResult(loaded.value, written);
};
export const publishEvidenceDelivery = async (input) => {
    const { signal, operation } = input;
    const sources = indexEvidenceById(input.bundle.records);
    const closure = resolveInvestigationEvidenceClosure({ evidenceForAnalysis: (id) => sources.get(id) }, [input.complete.evidence_id]);
    if (!closure.ok)
        return err(closure.error.retainPartialObservation(input.complete));
    const written = await persistEvidenceBundleCommand(input.bundle, input.outputPath, false, signal, operation);
    await dispatchQueuedInterrupts();
    if (!written.ok) {
        const original = written.error;
        const failure = original instanceof EvidenceFileError && original.reason === "exists"
            ? withInheritedCleanupOwnership(new EvidenceFileError(original.operation, original.reason, {
                cause: original,
                ...(original.path === undefined ? {} : { path: original.path }),
                userMessage: "Evidence file already exists. Choose another output path.",
                ...(original.cleanupIncomplete
                    ? { cleanup: original.cleanup }
                    : {}),
                diagnostics: original.diagnostics,
            }), original)
            : original;
        return err(failure.retainPartialObservation(input.complete));
    }
    if (signal?.aborted)
        return err(cancelledBy(operation, signal, {
            partialObservation: input.delivered,
            diagnostics: { evidence_bundle: { ...written.value } },
        }));
    return ok({ delivered: input.delivered, evidenceBundle: written.value });
};
export const evidenceDeliveryCommitted = (error) => error.diagnostics?.evidence_bundle !== undefined ||
    (error instanceof EvidenceFileError && error.published !== undefined);
const persistEvidenceBundleCommand = async (bundle, outputPath, overwrite, signal, operation, recovery) => {
    const resources = new ArtifactResourceScope();
    const written = await writeEvidenceBundle(bundle, outputPath, overwrite, resources, signal, operation, recovery);
    if (written.ok)
        return written;
    await resources.close().catch(() => undefined);
    if (!written.error.cleanupIncomplete &&
        written.error instanceof EvidenceFileError &&
        written.error.published?.path !== undefined) {
        return ok({
            path: written.error.published.path,
            bytes: written.error.published.bytes,
        });
    }
    return written;
};
export const compareEvidenceBundlesCommand = async (input) => {
    return withBundleReadResources(async (resources) => {
        const loaded = await readComparisonEvidenceBundles(input.leftPath, input.rightPath, input.signal, resources);
        if (!loaded.ok)
            return loaded;
        const { left, right } = loaded.value;
        try {
            return ok(ownedJsonValueSchema.parse(compareBundles(left, right, input.recordPairs)));
        }
        catch (cause) {
            if (cause instanceof AnalysisInputError)
                return err(cause);
            throw cause;
        }
    }, "compare_bundles", input.signal);
};
export const inspectEvidenceBundleCommand = async (input, signal) => {
    return withBundleReadResources(async (resources) => {
        const loaded = await readEvidenceBundle(input.path, signal, resources, "get_evidence_bundle");
        return loaded.ok ? inspectEvidenceBundle(loaded.value, input) : loaded;
    }, "get_evidence_bundle", signal);
};
const withBundleReadResources = async (read, operation, signal) => {
    const resources = new ArtifactResourceScope();
    return finalizeBundleWork(() => read(resources), {
        providerId: "rea",
        operation,
        signal,
        close: async (primary) => {
            try {
                await resources.close();
            }
            catch (cause) {
                // A failed read already owns its retained leases and observes their
                // resolution in place; a retry must not replace that failure. Only
                // a completed read leaves a close failure without another owner.
                if (primary.ok)
                    throw cause;
            }
            finally {
                await dispatchQueuedInterrupts();
            }
        },
        fallbackResource: `${operation} bundle read resources`,
        diagnostics: (value) => ({ completed_result: value }),
    });
};
const finalizeBundleWork = async (work, options) => {
    let defect;
    const finalized = await runOwned(async () => {
        try {
            return await work();
        }
        catch (cause) {
            defect = { cause };
            throw cause;
        }
    }, options);
    if (defect !== undefined)
        throw defect.cause;
    return finalizedResult(finalized);
};
