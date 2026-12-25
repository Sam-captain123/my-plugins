import { limitFailure } from "./depsJsonScanner.js";
export const DIAGNOSTIC_OVERHEAD_BYTES = 64;
export const TARGET_OVERHEAD_BYTES = 64;
export const LIBRARY_OVERHEAD_BYTES = 96;
export const SECTION_OVERHEAD_BYTES = 64;
const ASSET_OVERHEAD_BYTES = 160;
export const fileNameOf = (assetPath) => {
    const slash = Math.max(assetPath.lastIndexOf("/"), assetPath.lastIndexOf("\\"));
    return slash < 0 ? assetPath : assetPath.slice(slash + 1);
};
export const fitsBudget = (retainedBytes, growth, maxRetainedBytes) => maxRetainedBytes === undefined || retainedBytes + growth <= maxRetainedBytes;
export const estimateAssetBytes = (asset) => ASSET_OVERHEAD_BYTES +
    2 *
        (asset.target.length +
            asset.library.length +
            asset.assetPath.length +
            asset.fileName.length);
export const refundTarget = (state, targetName) => {
    const existing = state.targets.get(targetName);
    if (existing === undefined)
        return;
    state.retainedBytes -= existing.bytes;
    state.targets.delete(targetName);
};
export const refundLibrary = (state, target, libraryKey) => {
    const existing = target.libraries.get(libraryKey);
    if (existing === undefined)
        return;
    state.retainedBytes -= existing.bytes;
    target.bytes -= existing.bytes;
    target.diagnosticsBytes -= existing.diagnosticsBytes;
    target.libraries.delete(libraryKey);
};
export const refundSection = (state, target, library, sectionKey) => {
    const existing = library.sections.get(sectionKey);
    if (existing === undefined)
        return;
    state.retainedBytes -= existing.bytes;
    target.bytes -= existing.bytes;
    library.bytes -= existing.bytes;
    target.diagnosticsBytes -= existing.diagnosticsBytes;
    library.diagnosticsBytes -= existing.diagnosticsBytes;
    library.sections.delete(sectionKey);
};
export const reserveTargetBucket = (state, targetName) => {
    const targetGrowth = TARGET_OVERHEAD_BYTES + 2 * targetName.length;
    if (!fitsBudget(state.retainedBytes, targetGrowth, state.maxRetainedBytes)) {
        return limitFailure(state.maxRetainedBytes, ".deps.json manifest targets exceed the retained metadata budget");
    }
    state.retainedBytes += targetGrowth;
    const bucket = {
        nameBytes: targetGrowth,
        libraries: new Map(),
        bytes: targetGrowth,
        diagnosticsBytes: 0,
    };
    state.targets.set(targetName, bucket);
    return bucket;
};
export const reserveLibraryBucket = (state, targetBucket, libraryKey, extraDiagnostic) => {
    const baseGrowth = LIBRARY_OVERHEAD_BYTES + 2 * libraryKey.length;
    const diagGrowth = extraDiagnostic === undefined
        ? 0
        : DIAGNOSTIC_OVERHEAD_BYTES + 2 * extraDiagnostic.length;
    const growth = baseGrowth + diagGrowth;
    if (!fitsBudget(state.retainedBytes, growth, state.maxRetainedBytes)) {
        return limitFailure(state.maxRetainedBytes, ".deps.json manifest libraries exceed the retained metadata budget");
    }
    state.retainedBytes += growth;
    targetBucket.bytes += growth;
    targetBucket.diagnosticsBytes += diagGrowth;
    const bucket = {
        sections: new Map(),
        ...(extraDiagnostic === undefined ? {} : { diagnostic: extraDiagnostic }),
        bytes: growth,
        diagnosticsBytes: diagGrowth,
    };
    targetBucket.libraries.set(libraryKey, bucket);
    return bucket;
};
export const reserveSectionBucket = (state, targetBucket, libraryBucket, params) => {
    const baseGrowth = SECTION_OVERHEAD_BYTES + 2 * params.sectionKey.length;
    const diagGrowth = params.sectionDiagnostic === undefined
        ? 0
        : DIAGNOSTIC_OVERHEAD_BYTES + 2 * params.sectionDiagnostic.length;
    const growth = baseGrowth + diagGrowth;
    if (!fitsBudget(state.retainedBytes, growth, state.maxRetainedBytes)) {
        return limitFailure(state.maxRetainedBytes, ".deps.json manifest library sections exceed the retained metadata budget");
    }
    state.retainedBytes += growth;
    targetBucket.bytes += growth;
    libraryBucket.bytes += growth;
    targetBucket.diagnosticsBytes += diagGrowth;
    libraryBucket.diagnosticsBytes += diagGrowth;
    const bucket = {
        kind: params.kind,
        entries: new Map(),
        ...(params.sectionDiagnostic === undefined
            ? {}
            : { sectionDiagnostic: params.sectionDiagnostic }),
        bytes: growth,
        diagnosticsBytes: diagGrowth,
    };
    libraryBucket.sections.set(params.sectionKey, bucket);
    return bucket;
};
export const chargeDiagnosticBytes = (state, buckets, diagnostic) => {
    const growth = DIAGNOSTIC_OVERHEAD_BYTES + 2 * diagnostic.length;
    if (!fitsBudget(state.retainedBytes, growth, state.maxRetainedBytes))
        return limitFailure(state.maxRetainedBytes, ".deps.json manifest diagnostics exceed the retained metadata budget");
    state.retainedBytes += growth;
    for (const bucket of buckets) {
        bucket.bytes += growth;
        bucket.diagnosticsBytes += growth;
    }
    return { growth };
};
const appendSectionEntries = (sectionBucket, assets, diagnostics) => {
    if (sectionBucket.sectionDiagnostic !== undefined)
        diagnostics.push(sectionBucket.sectionDiagnostic);
    for (const entry of sectionBucket.entries.values()) {
        if (entry.asset !== undefined)
            assets.push(entry.asset);
        if (entry.diagnostic !== undefined)
            diagnostics.push(entry.diagnostic);
    }
};
const appendLibraryEntries = (libraryBucket, assets, diagnostics) => {
    if (libraryBucket.diagnostic !== undefined)
        diagnostics.push(libraryBucket.diagnostic);
    for (const sectionBucket of libraryBucket.sections.values())
        appendSectionEntries(sectionBucket, assets, diagnostics);
};
export const flattenParsedTargets = (state) => {
    const targets = [];
    const assets = [];
    const diagnostics = [];
    let diagnosticsBytes = 0;
    for (const [targetName, targetBucket] of state.targets) {
        targets.push(targetName);
        diagnosticsBytes += targetBucket.diagnosticsBytes;
        if (targetBucket.diagnostic !== undefined)
            diagnostics.push(targetBucket.diagnostic);
        for (const libraryBucket of targetBucket.libraries.values())
            appendLibraryEntries(libraryBucket, assets, diagnostics);
    }
    return { targets, assets, diagnostics, diagnosticsBytes };
};
