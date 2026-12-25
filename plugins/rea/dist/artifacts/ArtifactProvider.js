import { HOST_PLATFORM } from "../platform/HostPlatform.js";
import { ARTIFACT_MEMBER_COUNT_PARAMETERS, ARTIFACT_MEMBER_COUNT_SETTING, artifactMemberCountSelected, artifactReaderLimitsInputSchema, resolveArtifactReaderLimits, } from "../domain/artifactReaderLimits.js";
import { callerSelectedRootFormat } from "../domain/targetFormats.js";
import { analysisSettingLimit } from "../domain/analysisSettingDefinitions.js";
import { ArtifactOperationError } from "../domain/artifactOperationError.js";
import { runtimeAsarHeaderAdmission } from "../config/runtimeAnalysisSettings.js";
import { runtimeArtifactMemberCount } from "../config/artifactMemberCount.js";
import { artifactTargetRefusal } from "../domain/apple/artifactTargetApplicability.js";
import { bindArtifactFileCleanup, ArtifactReaderFailure, ArtifactResourceScope, withArtifactTargetIdentity, translateArtifactFailure, outputDirectoryAdmissionRefusal, } from "../resources/index.js";
import { snapshotEnvironment } from "../process/snapshotEnvironment.js";
import { createAnalysisExecution, } from "../ports/AnalysisProvider.js";
import { inspectBundleKeyedArchive, inspectStandaloneKeyedArchive, } from "./apple/KeyedArchiveReader.js";
import { traceDylibResolution } from "./apple/DylibResolutionReader.js";
import { dirname } from "node:path";
import { inventoryArtifact } from "./inventory/ArtifactInventory.js";
import { extractArtifact } from "./extraction/ArtifactExtraction.js";
import { analyzeInterfaceBuilderBundle } from "./apple/InterfaceBuilderAnalysis.js";
import { analyzeAppleAssetCatalogs } from "./apple/AppleAssetCatalogAnalysis.js";
import { ARTIFACT_ANALYSIS_OPERATIONS, artifactInventoryInputSchema, artifactExtractionExecutionSchema, } from "../contracts/artifactToolContracts.js";
import { artifactTargetSelectedPath, } from "../domain/binaryTargetTypes.js";
import { AnalysisCapabilityUnavailableError, AnalysisTargetFailureError, unsupportedTarget, } from "../domain/analysisErrorCore.js";
import { interfaceBuilderLimitsSchema } from "../domain/apple/interfaceBuilderGraph.js";
import { err, ok } from "../domain/result.js";
import { artifactCapabilities } from "./ArtifactProviderMetadata.js";
import { ARTIFACT_GRAPH_PROVIDER } from "../domain/investigationProviders.js";
import { binaryTargetSelection } from "../domain/targetIdentity.js";
import { artifactInventorySubject, createArtifactInventoryEvidence, } from "../domain/artifactInventoryEvidence.js";
import { freezeJsonSnapshot } from "../domain/immutableJson.js";
import { artifactInspectionSources, createArtifactInspection, } from "../domain/artifactInspection.js";
import { ProviderCleanupError } from "../domain/providerCleanupError.js";
import { BUNDLE_ARTIFACT_RESOURCE_OPERATIONS } from "../ports/BundleResourceOperations.js";
import { errorMessage } from "../kernel/errorMessage.js";
export class ArtifactProvider {
    settings;
    #capabilities;
    #platform;
    environment;
    constructor(environment, platform = HOST_PLATFORM.platform, settings) {
        this.settings = settings;
        this.environment = snapshotEnvironment(environment, platform);
        this.#capabilities = artifactCapabilities(platform);
        this.#platform = platform;
    }
    identity() {
        return ARTIFACT_GRAPH_PROVIDER;
    }
    capabilities() {
        return this.#capabilities;
    }
    createClient(target) {
        return new ArtifactClient(target, this.environment, this.#platform, this.settings);
    }
    async inspectDirectory(path, parameters, options, retained) {
        const resources = new ArtifactResourceScope();
        const policy = new ArtifactReaderPolicy(this.environment, this.settings);
        let inspected;
        try {
            inspected = await inspectInventory(artifactInventoryInputSchema.parse(parameters), (inventoryParameters) => inventoryArtifact(path, {
                selectedPath: path,
                resourceScope: resources,
                ...inventoryRuntimeOptions(this.environment, this.settings, inventoryParameters, options, policy),
            }), (inventory) => ({
                subject: artifactInventorySubject(path, inventory),
                rootImage: undefined,
            }), options);
        }
        catch (cause) {
            inspected = err(translateArtifactFailure("inspect_artifact", path, cause));
        }
        if (!inspected.ok)
            policy.bind(inspected.error, parameters);
        const closed = await closeArtifactResources(resources, path);
        if (!closed.ok)
            retained?.retain({
                close: () => resources.close(),
                cleanupResources: resources.cleanupResources,
            }, `artifact directory inspection of ${path}`);
        return closed.ok || !inspected.ok ? inspected : closed;
    }
    createBundleResourceClient(root) {
        return new BundleResourceArtifactClient(root, this.environment, this.#platform);
    }
}
const closeArtifactResources = (resources, fallbackResource) => resources.close().then(() => ok(null), (cause) => {
    const failure = cause instanceof ArtifactReaderFailure ? cause : undefined;
    const error = new ProviderCleanupError(ARTIFACT_GRAPH_PROVIDER.id, failure?.cleanup?.resources ?? [fallbackResource], {
        reason: failure?.cleanup?.reason ?? errorMessage(cause),
    }, { cause, operation: "close_binary" });
    bindArtifactFileCleanup(cause, error);
    return err(error);
});
const serializedResourceRoot = (root) => ({
    caller_path: root.callerPath,
    canonical_path: root.canonicalPath,
    info_plist_path: root.infoPlistPath,
    layout: root.layout,
    executable_sha256: root.executableSha256,
});
class BundleResourceArtifactClient {
    root;
    environment;
    platform;
    #resourceScope = new ArtifactResourceScope();
    constructor(root, environment, platform) {
        this.root = root;
        this.environment = environment;
        this.platform = platform;
    }
    async execute(operation, parameters, options) {
        if (operation === "health")
            return ok(createAnalysisExecution(null, ARTIFACT_GRAPH_PROVIDER));
        if (!BUNDLE_ARTIFACT_RESOURCE_OPERATIONS.has(operation))
            return err(new AnalysisCapabilityUnavailableError(ARTIFACT_GRAPH_PROVIDER.id, operation, "The app resource reader supports only plist, Interface Builder, asset catalog, and keyed archive inspection."));
        try {
            const resourceRoot = serializedResourceRoot(this.root);
            const result = operation === "decode_interface_builder"
                ? await analyzeInterfaceBuilderBundle({
                    bundlePath: this.root.canonicalPath,
                    targetSha256: null,
                    resourceRoot,
                    resources: this.#resourceScope,
                    limits: interfaceBuilderLimitsSchema.parse(parameters),
                    ...(options?.signal === undefined
                        ? {}
                        : { signal: options.signal }),
                })
                : operation === "inspect_keyed_archive"
                    ? await inspectBundleKeyedArchive({
                        bundlePath: this.root.canonicalPath,
                        targetSha256: null,
                        resourceRoot,
                        parameters,
                        platform: this.platform,
                        resources: this.#resourceScope,
                        ...(options?.signal === undefined
                            ? {}
                            : { signal: options.signal }),
                    })
                    : operation === "inspect_asset_catalog"
                        ? await analyzeAppleAssetCatalogs({
                            bundlePath: this.root.canonicalPath,
                            targetSha256: null,
                            resourceRoot,
                            environment: this.environment,
                            resources: this.#resourceScope,
                            page: parameters,
                            ...(options?.signal === undefined
                                ? {}
                                : { signal: options.signal }),
                        })
                        : (() => {
                            throw new AnalysisCapabilityUnavailableError(ARTIFACT_GRAPH_PROVIDER.id, operation, "Property list inspection requires a platform-native reader.");
                        })();
            return ok(createAnalysisExecution(result, ARTIFACT_GRAPH_PROVIDER, {
                limitations: "limitations" in result ? result.limitations : [],
            }));
        }
        catch (cause) {
            return err(translateArtifactFailure(operation, this.root.callerPath, cause));
        }
    }
    close() {
        return closeArtifactResources(this.#resourceScope, "app bundle resource reader");
    }
}
class ArtifactClient {
    target;
    environment;
    platform;
    settings;
    #resourceScope = new ArtifactResourceScope();
    constructor(target, environment, platform, settings) {
        this.target = target;
        this.environment = environment;
        this.platform = platform;
        this.settings = settings;
    }
    async execute(operation, parameters, options) {
        const policy = new ArtifactReaderPolicy(this.environment, this.settings);
        const executed = await this.#execute(operation, parameters, policy, options);
        if (!executed.ok)
            policy.bind(executed.error, parameters);
        return executed;
    }
    async #execute(operation, parameters, policy, options) {
        if (operation === "health")
            return ok(createAnalysisExecution(null, ARTIFACT_GRAPH_PROVIDER));
        if (!isArtifactOperation(operation))
            return err(new AnalysisCapabilityUnavailableError(ARTIFACT_GRAPH_PROVIDER.id, operation, "Operation is not implemented by artifact graph provider."));
        try {
            const targetRefusal = artifactTargetRefusal(operation, this.target);
            if (targetRefusal !== undefined)
                throw this.unsupportedTarget(operation, targetRefusal.reason);
            if (operation === "inspect_artifact") {
                const inspected = await this.inspectArtifact(parameters, policy, options);
                return inspected;
            }
            if (operation === "decode_interface_builder") {
                const limits = interfaceBuilderLimitsSchema.parse(parameters);
                const result = await withArtifactTargetIdentity(this.target, this.#resourceScope, () => analyzeInterfaceBuilderBundle({
                    bundlePath: this.target.sourcePath ?? this.target.path,
                    targetSha256: this.target.sha256,
                    limits,
                    resources: this.#resourceScope,
                    ...(options?.signal === undefined
                        ? {}
                        : { signal: options.signal }),
                }), options?.signal);
                return ok(createAnalysisExecution(result, ARTIFACT_GRAPH_PROVIDER, {
                    limitations: result.limitations,
                    locations: result.documents.map(({ relative_path: path }) => ({
                        kind: "artifact-path",
                        path,
                    })),
                }));
            }
            if (operation === "inspect_keyed_archive") {
                const standalone = this.target.bundleInfoPlist === undefined &&
                    this.target.kind === "artifact" &&
                    this.target.format === "plist";
                const selectedPath = artifactTargetSelectedPath(this.target);
                const result = standalone
                    ? await inspectStandaloneKeyedArchive({
                        path: this.target.path,
                        selectedPath,
                        targetSha256: this.target.sha256,
                        parameters,
                        platform: this.platform,
                        resources: this.#resourceScope,
                        ...(options?.signal === undefined
                            ? {}
                            : { signal: options.signal }),
                    })
                    : await withArtifactTargetIdentity(this.target, this.#resourceScope, () => inspectBundleKeyedArchive({
                        bundlePath: this.target.sourcePath ?? this.target.path,
                        targetSha256: this.target.sha256,
                        parameters,
                        platform: this.platform,
                        resources: this.#resourceScope,
                        ...(options?.signal === undefined
                            ? {}
                            : { signal: options.signal }),
                    }), options?.signal);
                return ok(createAnalysisExecution(result, ARTIFACT_GRAPH_PROVIDER, {
                    limitations: result.limitations,
                    locations: [{ kind: "artifact-path", path: result.archive_path }],
                    ...(standalone
                        ? {
                            subject: {
                                path: selectedPath,
                                sha256: result.archive_sha256,
                                format: "plist",
                            },
                        }
                        : {}),
                }));
            }
            if (operation === "inspect_asset_catalog") {
                return await this.inspectAssetCatalog(parameters, options);
            }
            if (operation === "trace_dylib_resolution")
                return await this.traceDylibResolution(parameters, options);
            if (operation === "extract_artifact") {
                const parsed = artifactExtractionExecutionSchema.parse(parameters);
                const result = await extractArtifact({
                    inputPath: this.target.sourcePath ?? this.target.path,
                    expectedRootSha256: this.target.bundleInfoPlist === undefined
                        ? this.target.sha256
                        : undefined,
                    selectedPath: this.target.artifactSelectedPath,
                    inputFormat: this.target.format,
                    espFlashSelection: espFlashSelection(this.target),
                    outputRoot: parsed.output_root,
                    ...(parsed.occurrence_ids === undefined
                        ? {}
                        : { occurrenceIds: parsed.occurrence_ids }),
                    environment: this.environment,
                    asarHeaderAdmission: runtimeAsarHeaderAdmission(this.environment, this.settings),
                    integrityPolicy: parsed.integrity_policy,
                    ...policy.readerLimits(parsed.artifact_limits),
                    resourceScope: this.#resourceScope,
                }, options?.signal).catch((cause) => {
                    throw outputDirectoryAdmissionRefusal("extract_artifact", "output_root", cause);
                });
                return ok(createAnalysisExecution(result, ARTIFACT_GRAPH_PROVIDER, {
                    rawResult: null,
                    limitations: result.limitations,
                    subject: executionSubject(subjectFor(this.target, { manifest: result.manifest })),
                    locations: [],
                }));
            }
            const parsed = artifactInventoryInputSchema.parse(parameters);
            const result = await this.inventory(parsed, policy, options);
            return ok(createAnalysisExecution(result, ARTIFACT_GRAPH_PROVIDER, {
                rawResult: null,
                limitations: result.limitations,
                subject: executionSubject(subjectFor(this.target, result)),
                locations: [],
            }));
        }
        catch (cause) {
            return err(translateArtifactFailure(operation, this.target.callerInputPath ??
                artifactTargetSelectedPath(this.target), cause));
        }
    }
    close() {
        return closeArtifactResources(this.#resourceScope, "artifact resources");
    }
    unsupportedTarget(operation, reason) {
        return unsupportedTarget(operation, this.target.sourcePath ?? this.target.path, this.target.format, reason);
    }
    async inspectAssetCatalog(parameters, options) {
        const bundlePath = this.target.sourcePath ?? this.target.path;
        const result = await withArtifactTargetIdentity(this.target, this.#resourceScope, () => analyzeAppleAssetCatalogs({
            environment: this.environment,
            bundlePath,
            resources: this.#resourceScope,
            targetSha256: this.target.sha256,
            page: parameters,
            ...(options?.signal === undefined ? {} : { signal: options.signal }),
        }), options?.signal);
        return ok(createAnalysisExecution(result, ARTIFACT_GRAPH_PROVIDER, {
            limitations: result.limitations,
            locations: result.catalogs.map(({ path }) => ({
                kind: "artifact-path",
                path,
            })),
        }));
    }
    async traceDylibResolution(parameters, options) {
        const bundle = this.target.bundleInfoPlist === undefined
            ? undefined
            : this.target.sourcePath;
        const result = await traceDylibResolution({
            rootPath: bundle ?? dirname(this.target.path),
            targetPath: this.target.path,
            targetSha256: this.target.sha256,
            enumerateRoots: bundle !== undefined,
            parameters,
            resourceScope: this.#resourceScope,
            ...(options?.signal === undefined ? {} : { signal: options.signal }),
        });
        return ok(createAnalysisExecution(result, ARTIFACT_GRAPH_PROVIDER, {
            limitations: result.limitations,
            locations: result.images.map(({ path }) => ({
                kind: "artifact-path",
                path,
            })),
            ...(this.target.format === "mach-o-universal"
                ? {
                    subject: {
                        path: this.target.path,
                        sha256: this.target.sha256,
                        format: this.target.format,
                        selection: null,
                    },
                }
                : {}),
        }));
    }
    inspectArtifact(parameters, policy, options) {
        return inspectInventory(artifactInventoryInputSchema.parse(parameters), (inventoryParameters) => this.inventory(inventoryParameters, policy, options), (inventory) => ({
            subject: subjectFor(this.target, inventory),
            rootImage: rootImage(this.target, inventory.manifest),
        }), options);
    }
    inventory(parsed, policy, options) {
        return inventoryArtifact(this.target.sourcePath ?? this.target.path, {
            expectedRootSha256: this.target.bundleInfoPlist === undefined
                ? this.target.sha256
                : undefined,
            selectedPath: this.target.artifactSelectedPath,
            resourceScope: this.#resourceScope,
            espFlashSelection: espFlashSelection(this.target),
            selectedRootFormat: callerSelectedRootFormat(this.target.format),
            ...inventoryRuntimeOptions(this.environment, this.settings, parsed, options, policy),
        });
    }
}
const inventoryRuntimeOptions = (environment, settings, parsed, options, policy) => ({
    environment,
    asarHeaderAdmission: runtimeAsarHeaderAdmission(environment, settings),
    ...(options?.signal === undefined ? {} : { signal: options.signal }),
    integrity: parsed.integrity_policy,
    requestedReaderLimits: parsed.artifact_limits,
    ...policy.readerLimits(parsed.artifact_limits),
});
class ArtifactReaderPolicy {
    environment;
    settings;
    #memberCount;
    constructor(environment, settings) {
        this.environment = environment;
        this.settings = settings;
    }
    #resolved() {
        this.#memberCount ??= runtimeArtifactMemberCount(this.environment, this.settings);
        return this.#memberCount;
    }
    readerLimits(selected) {
        if (selected !== undefined &&
            ARTIFACT_MEMBER_COUNT_PARAMETERS.every((parameter) => artifactMemberCountSelected(selected, parameter)))
            return { readerLimits: resolveArtifactReaderLimits(selected) };
        const memberCount = this.#resolved();
        return selected === undefined && memberCount.source === "default"
            ? {}
            : {
                readerLimits: resolveArtifactReaderLimits(selected, memberCount.value),
            };
    }
    bind(error, parameters) {
        if (!(error instanceof ArtifactOperationError))
            return;
        const fact = error.readerLimit;
        const parameter = ARTIFACT_MEMBER_COUNT_PARAMETERS.find((candidate) => candidate === fact?.parameter);
        if (fact === undefined || parameter === undefined)
            return;
        const selected = artifactReaderLimitsInputSchema.safeParse(parameters.artifact_limits);
        const requested = selected.success && artifactMemberCountSelected(selected.data, parameter);
        const source = requested ? "request" : this.#memberCount?.source;
        if (source === undefined)
            return;
        error.bindLimit({
            ...analysisSettingLimit(ARTIFACT_MEMBER_COUNT_SETTING, fact.effective_value, source),
            parameter,
            ...(typeof fact.required_value === "number"
                ? { required_value: fact.required_value }
                : {}),
        });
    }
}
const inspectInventory = async (parsed, inventory, describe, options) => {
    const inventoryParameters = {
        integrity_policy: parsed.integrity_policy,
        ...(parsed.artifact_limits === undefined
            ? {}
            : { artifact_limits: parsed.artifact_limits }),
    };
    await options?.progress?.report({
        phase: "inspect_artifact.inventory",
        completed: 0,
        total: 1,
        message: "inventory substep started",
    });
    const inventoryResult = await inventory(inventoryParameters);
    const { subject, rootImage: image } = describe(inventoryResult);
    const inventoryEvidence = createArtifactInventoryEvidence(subject, inventoryParameters, inventoryResult);
    const result = freezeJsonSnapshot(createArtifactInspection(inventoryEvidence, image));
    await options?.progress?.report({
        phase: "inspect_artifact.inventory",
        completed: 1,
        total: 1,
        message: "inventory substep completed",
    });
    return ok(createAnalysisExecution(result, ARTIFACT_GRAPH_PROVIDER, {
        rawResult: null,
        limitations: result.limitations,
        sourceEvidence: artifactInspectionSources(result),
        subject: executionSubject(subject),
        locations: [],
    }));
};
const executionSubject = (subject) => ("path" in subject ? subject : null);
const espFlashSelection = (target) => target.format === "esp-flash-image" && target.espFlash.selected
    ? {
        flashOffset: target.espFlash.flashOffset ?? undefined,
        partitionTableOffset: target.espFlash.partitionTableOffset ?? undefined,
    }
    : undefined;
const isArtifactOperation = (operation) => ARTIFACT_ANALYSIS_OPERATIONS.includes(operation);
const rootImage = (target, manifest) => {
    if (manifest.root_sha256 !== target.sha256)
        return undefined;
    if (target.format === "pe")
        return { format: "pe", managed: target.managed };
    return target.format === "elf" ||
        target.format === "mach-o" ||
        target.format === "mach-o-universal"
        ? { format: target.format }
        : undefined;
};
const subjectFor = (target, inventory) => {
    const { manifest } = inventory;
    if (inventory.root_digest !== undefined)
        return artifactInventorySubject(artifactTargetSelectedPath(target), inventory);
    const sameTarget = manifest.root_sha256 === target.sha256 &&
        manifest.root_format === target.format;
    const selection = sameTarget ? binaryTargetSelection(target) : null;
    return {
        path: artifactTargetSelectedPath(target),
        sha256: manifest.root_sha256,
        format: manifest.root_format,
        ...(sameTarget && target.architecture !== undefined
            ? { architecture: target.architecture }
            : {}),
        ...(selection === null ? {} : { selection }),
    };
};
