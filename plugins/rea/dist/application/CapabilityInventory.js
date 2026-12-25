import { PCAP_CAPTURE_UNSUPPORTED_HOST_REASON } from "../domain/pcap/pcapAnalysis.js";
import { toolSetupRemediation } from "../domain/toolSetupRemediation.js";
import { WABT_RELEASE_LINE } from "../domain/wasm/wasmArtifact.js";
import { DEFAULT_CALL_RELATIONSHIP_DIRECTION } from "../contracts/enhancedInputs.js";
import { FIRMWARE_OPERATION_ENGINES, FIRMWARE_TOOL_REQUIREMENTS, } from "../contracts/firmware/firmwareToolRequirements.js";
import { CALL_RELATIONSHIP_TRAVERSALS } from "./CallRelationshipTraversal.js";
import { ADDRESS_CONTEXT_FACET_OPERATIONS } from "./AnalysisContextQueries.js";
import { NATIVE_DISPATCH_METADATA_SOURCES } from "./native/NativeDispatchMetadataInspection.js";
import { NATIVE_UI_ACTION_OPERATIONS } from "./native/NativeUiActionTrace.js";
import { NATIVE_CALL_ROUTE_SOURCES } from "./native/NativeCallRoutes.js";
import { z } from "zod";
import { sqliteDatabaseCapability } from "./sqlite/SqliteDatabaseCapability.js";
import { expandProviderCapabilities, providerCapabilitySet, toolAvailabilityInventory, toolAvailabilitySummaryInventory, TOOL_ANNOTATION_NAMES, TOOL_EFFECT_NAMES, } from "../contracts/toolOutputSchemaPrimitives.js";
import { annotationsFromEffects, } from "../contracts/toolEffects.js";
import { isMachOFormat, isPeFormat } from "../domain/binaryTargetTypes.js";
import { FRIDA_TOOL_CONTRACTS } from "../contracts/fridaToolContracts.js";
import { TOOL_CONTRACTS } from "../contracts/toolContracts.js";
import { compareUnicodeCodePoints } from "../domain/unicodeCodePointOrder.js";
import { analysisCleanupRetrySchema } from "../domain/analysisErrorRecovery.js";
import { offeredOperationAlternatives } from "./OperationAlternatives.js";
import { admitTool } from "./binary/sessionAdmission.js";
const FRIDA_OPERATION_NAMES = new Set(FRIDA_TOOL_CONTRACTS.map(({ name }) => name));
const statusSchema = z.object({
    open: z.boolean(),
    cleanup_retry: analysisCleanupRetrySchema.optional(),
    session_kind: z.literal("bundle_resources").optional(),
    kind: z.enum(["executable", "database", "archive", "artifact"]).optional(),
    format: z.string().optional(),
    analysis_provider_binding: z.unknown().optional(),
    analysis_provider_candidates: z.unknown().optional(),
    capabilities: z
        .array(providerCapabilitySet)
        .transform(expandProviderCapabilities),
});
export const MULTI_MODE_REMEDIATION = "No mode is currently advertised as available. Inspect each mode's missing operations and remediation.";
const stageSources = (stage) => typeof stage !== "string" && "parallel" in stage ? stage.parallel : [stage];
const optionalSource = (source) => typeof source !== "string" && "optional" in source;
const sourceOperations = (source) => typeof source === "string"
    ? [source]
    : optionalSource(source)
        ? [source.optional]
        : source;
const CALL_RELATIONSHIP_COMPOSITION = {
    defaultMode: DEFAULT_CALL_RELATIONSHIP_DIRECTION,
    modes: Object.entries(CALL_RELATIONSHIP_TRAVERSALS).map(([name, traversal]) => ({
        name,
        requirements: ["procedure_address", traversal.operation],
    })),
};
const NATIVE_UI_ACTION_COMPOSITION = {
    modes: [
        {
            name: "authored_ui_dispatch",
            requirements: [
                NATIVE_UI_ACTION_OPERATIONS.interfaceBuilder,
                Object.values(NATIVE_DISPATCH_METADATA_SOURCES),
            ],
        },
        {
            name: "native_seed_call_trace",
            requirements: [
                Object.values(NATIVE_DISPATCH_METADATA_SOURCES),
                NATIVE_UI_ACTION_OPERATIONS.nativeSeed,
                Object.values(NATIVE_CALL_ROUTE_SOURCES),
            ],
        },
    ],
};
const ENHANCED_REQUIREMENTS = new Map(Object.entries({
    trace_native_values: ["analyze_function", "resolve_native_call_targets"],
    trace_native_ui_action: NATIVE_UI_ACTION_COMPOSITION,
    inspect_native_dispatch_metadata: [
        Object.values(NATIVE_DISPATCH_METADATA_SOURCES),
    ],
    get_objc_classes: [
        "list_names",
        { optional: "inspect_native_dispatch_metadata" },
    ],
    get_objc_protocols: ["list_names"],
    batch_decompile: [
        { optional: "procedure_address" },
        { optional: "address_name" },
        "procedure_pseudo_code",
    ],
    decompile_all: ["list_procedures", "procedure_pseudo_code"],
    get_call_graph: CALL_RELATIONSHIP_COMPOSITION,
    trace_call_path: CALL_RELATIONSHIP_COMPOSITION,
    analyze_swift_types: ["list_procedures", { optional: "list_names" }],
    find_xrefs_to_name: [
        ["list_names", "procedure_address"],
        { optional: "procedure_address" },
        "xrefs",
    ],
    binary_overview: [
        { optional: "read_binary_inventory_summary" },
        ["current_document", "list_documents"],
        {
            parallel: [
                { optional: "list_segments" },
                "list_procedures",
                "list_strings",
            ],
        },
    ],
    analyze_function: ["analyze_function"],
    inspect_native_api: ["analyze_function"],
    inspect_procedure_hardware_instructions: ["read_function_instructions"],
    trace_feature: [
        "search_strings",
        "search_procedures",
        "xrefs",
        { optional: "resolve_containing_procedure" },
    ],
}));
const MACHO_TARGET_OPERATIONS = new Set([
    "inspect_signature",
    "inspect_macho",
    "list_architectures",
    "observe_native_calls",
]);
const NATIVE_UI_TARGET_OPERATIONS = new Set([
    "observe_native_ui",
    "capture_native_ui_scenario",
]);
const WINDOWS_PE_TARGET_OPERATIONS = new Set([
    "sample_windows_process",
]);
const NAVIGATION_CONTEXT_MODES = [
    {
        name: "current_selection",
        requirements: [
            "current_document",
            "current_address",
            "resolve_containing_procedure",
        ],
    },
    {
        name: "explicit_document",
        requirements: ["current_address", "resolve_containing_procedure"],
    },
];
const ADDRESS_CONTEXT_EFFECT_COMPOSITION = {
    modes: [
        {
            name: "explicit_document",
            requirements: [ADDRESS_CONTEXT_FACET_OPERATIONS],
        },
        {
            name: "provider_document",
            requirements: [
                ["current_document", "list_documents"],
                ADDRESS_CONTEXT_FACET_OPERATIONS,
            ],
        },
    ],
};
export const buildCapabilityInventory = (sessionStatus, policy, isToolAdvertised = () => true) => {
    const status = statusSchema.parse(sessionStatus);
    const lane = sessionLane(status);
    const providerSelectionRecovery = lane.kind === "analysis" &&
        (status.kind === "executable" || status.kind === "database") &&
        status.analysis_provider_binding === null &&
        Array.isArray(status.analysis_provider_candidates) &&
        status.analysis_provider_candidates.length > 0
        ? "Check analysis_provider_candidates for provider readiness and target support. Use binary_session with refresh_candidates: true to check again after changes."
        : undefined;
    const descriptors = new Map(status.capabilities.map((descriptor) => [descriptor.operation, descriptor]));
    const advertised = [];
    for (const contract of TOOL_CONTRACTS) {
        if (!isToolAdvertised(contract.name))
            continue;
        const availability = availabilityFor({
            name: contract.name,
            kind: contract.kind,
            declared: "availability" in contract ? contract.availability : undefined,
            targetOpen: status.open,
            lane,
            targetKind: status.kind,
            targetFormat: status.format,
            providerSelectionRecovery,
            descriptors,
            policy,
            isToolAdvertised,
        });
        const effects = composedEffects(contract.name, contract.sessionEffects, descriptors);
        const annotations = annotationsFromEffects(effects);
        const facts = {
            name: contract.name,
            surface: contract.kind,
            ...(contract.name === "trace_native_values"
                ? {
                    value_flow_support: (() => {
                        const source = descriptors.get("analyze_function");
                        return source?.native_value_flow === undefined
                            ? {
                                status: "unknown",
                                provider_id: source?.provider.id ?? null,
                            }
                            : {
                                ...source.native_value_flow,
                                provider_id: source.provider.id,
                            };
                    })(),
                }
                : {}),
            ...(availability.defaultModeAvailable === undefined
                ? {}
                : { default_mode_available: availability.defaultModeAvailable }),
            ...(availability.modes === undefined
                ? {}
                : { modes: [...availability.modes] }),
            client_requirements: emptyClientRequirements(),
            effects,
            annotations: {
                read_only: annotations.readOnlyHint,
                destructive: annotations.destructiveHint,
                idempotent: annotations.idempotentHint,
                open_world: annotations.openWorldHint,
            },
        };
        advertised.push(availability.reason === "available"
            ? {
                ...facts,
                available: true,
                reason: availability.reason,
                remediation: null,
            }
            : {
                ...facts,
                available: false,
                reason: availability.reason,
                remediation: availability.remediation,
                ...(availability.alternatives === undefined
                    ? {}
                    : { alternatives: [...availability.alternatives] }),
            });
    }
    return advertised.sort((left, right) => compareUnicodeCodePoints(left.name, right.name));
};
const emptyClientRequirements = () => ({
    required: [],
    optional: [],
    missing_required: [],
    missing_optional: [],
});
export function compactToolAvailability(availability, detail = "complete") {
    const clientRequirements = availability[0]?.client_requirements ?? emptyClientRequirements();
    let clientRequirementsJson;
    const groups = new Map();
    for (const entry of availability) {
        const sameClientRequirements = entry.client_requirements === clientRequirements ||
            JSON.stringify(entry.client_requirements) ===
                (clientRequirementsJson ??= JSON.stringify(clientRequirements));
        const statusFacts = {
            available: entry.available,
            reason: entry.reason,
            remediation: entry.remediation,
            ...(entry.value_flow_support === undefined
                ? {}
                : { value_flow_support: entry.value_flow_support }),
            ...(entry.default_mode_available === undefined
                ? {}
                : { default_mode_available: entry.default_mode_available }),
            ...(entry.modes === undefined ? {} : { modes: [...entry.modes] }),
            ...(entry.available || entry.alternatives === undefined
                ? {}
                : { alternatives: [...entry.alternatives] }),
            ...(sameClientRequirements
                ? {}
                : { client_requirements: entry.client_requirements }),
        };
        const groupFacts = detail === "summary"
            ? statusFacts
            : {
                surface: entry.surface,
                effects: TOOL_EFFECT_NAMES.filter((name) => entry.effects[name]),
                annotations: TOOL_ANNOTATION_NAMES.filter((name) => entry.annotations[name]),
                ...statusFacts,
            };
        const key = JSON.stringify(groupFacts);
        const existing = groups.get(key);
        if (existing)
            existing.names.push(entry.name);
        else
            groups.set(key, { ...groupFacts, names: [entry.name] });
    }
    const inventory = {
        client_requirements: clientRequirements,
        groups: [...groups.values()],
    };
    return detail === "summary"
        ? toolAvailabilitySummaryInventory.parse(inventory)
        : toolAvailabilityInventory.parse(inventory);
}
const sessionLane = (status) => status.session_kind === "bundle_resources"
    ? { kind: "bundle_resources" }
    : status.open
        ? { kind: "analysis", bindingId: undefined }
        : { kind: "none", cleanupRetry: status.cleanup_retry };
const sessionAdmission = ({ name, declared, lane, }) => admitTool(name, declared, lane);
const availabilityFor = (context) => {
    const admission = sessionAdmission(context);
    if (admission?.stage === "lane")
        return { reason: admission.reason, remediation: admission.remediation };
    if (context.name === "analyze_javascript_application" &&
        context.policy.ownedProcessAvailability?.status === "unavailable")
        return observedAvailability(context.policy.ownedProcessAvailability);
    if (context.declared === "standalone")
        return { reason: "available", remediation: null };
    if (context.name === "get_navigation_context") {
        const target = targetAvailability(context);
        if (target !== null) {
            return {
                ...target,
                defaultModeAvailable: false,
                modes: NAVIGATION_CONTEXT_MODES.map((mode) => ({
                    name: mode.name,
                    available: false,
                    missing_operations: [...mode.requirements],
                    remediation: target.remediation,
                })),
            };
        }
        const modes = availabilityForModes(NAVIGATION_CONTEXT_MODES, "current_selection", context.descriptors, context.providerSelectionRecovery);
        return modes;
    }
    const failure = optionalProviderFailureFor(context);
    if (failure !== undefined)
        return {
            reason: "provider_unavailable",
            remediation: `Adapter ${failure.providerId} could not load: ${failure.reason}. Repair the adapter installation and restart REA; other capabilities remain available.`,
        };
    const workflowAvailability = workflowAvailabilityFor(context);
    if (workflowAvailability !== null)
        return workflowAvailability;
    const hostDecision = hostAvailability(context);
    if (hostDecision !== null)
        return hostDecision;
    const targetDecision = targetAvailability(context);
    if (targetDecision !== null)
        return targetDecision;
    return providerAvailability(context);
};
const optionalProviderFailureFor = ({ name, kind, policy, }) => {
    const failures = policy.optionalProviderLoadFailures;
    if (name === "capture_browser_scenario")
        return failures?.browserScenarioCapture;
    if (kind === "browser-provider")
        return failures?.browserObservation;
    if (name === "capture_electron_scenario")
        return failures?.electronActiveObservation;
    if (kind === "electron-provider")
        return failures?.electronObservation;
    if (kind === "runtime-provider")
        return failures?.javascriptRuntimeObservation;
    if (FRIDA_OPERATION_NAMES.has(name))
        return failures?.fridaInstrumentation;
    return undefined;
};
const workflowAvailabilityFor = (context) => {
    const { name, kind, policy, declared } = context;
    if (declared === "standalone")
        return { reason: "available", remediation: null };
    if (declared !== undefined && declared !== "active-target") {
        const host = hostFeatureAvailability(policy, declared.host);
        return declared.host === "evmInterface" && host.reason === "available"
            ? evmLimiterAvailability(policy)
            : host;
    }
    if (name === "inspect_sqlite_database") {
        const capability = sqliteDatabaseCapability(process.versions.node);
        return capability.available
            ? { reason: "available", remediation: null }
            : {
                reason: "provider_unavailable",
                remediation: capability.reason,
            };
    }
    if (name === "trace_web_module_imports")
        return webModuleImportAvailability(policy);
    if (name === "inspect_wasm_artifact")
        return configuredProviderAvailability(policy.wasmArtifactEnabled, `Supply ${WABT_RELEASE_LINE} via absolute REA_WABT_BIN_DIRECTORY. No active binary target is required; tools are checked at execution.`);
    if (kind === "android-provider")
        return policy.androidAnalysisAvailability?.status === "available"
            ? { reason: "available", remediation: null }
            : {
                reason: policy.androidAnalysisAvailability?.code === "unsupported_host"
                    ? "unsupported_host"
                    : policy.androidAnalysisAvailability?.code ===
                        "runtime_unavailable"
                        ? "provider_unavailable"
                        : "provider_missing",
                remediation: policy.androidAnalysisAvailability?.remediation ??
                    UNCONFIGURED_JADX_REMEDIATION,
            };
    if (kind === "adb-provider")
        return ownerProbeAvailability(policy.adbAnalysisAvailability, toolSetupRemediation("adb", "Set REA_ADB_PATH to a caller-supplied adb executable or make adb available on PATH. This checks the client version only; device and serial availability depend on the request."));
    if (kind === "apktool-provider")
        return ownerProbeAvailability(policy.apktoolAnalysisAvailability, toolSetupRemediation("apktool", "Set REA_APKTOOL_COMMAND to a caller-supplied Apktool executable or make Apktool 2.7.0 or newer available on PATH."));
    if (kind === "jeb-provider") {
        const availability = policy.jebAnalysisAvailability;
        if (availability?.status === "available")
            return availability.supportedOperations.some((operation) => operation === name)
                ? { reason: "available", remediation: null }
                : {
                    reason: "provider_unavailable",
                    remediation: `The running JEB endpoint does not advertise support for ${name}. Use a JEB client build that provides this operation.`,
                };
        return ownerProbeAvailability(availability, toolSetupRemediation("jeb", "Start a JEB client serving MCP (GUI client, or headless via its programmatic launcher) and point REA_JEB_MCP_URL at it (default http://127.0.0.1:8425/mcp). REA does not install or launch JEB."));
    }
    const browser = browserProviderAvailability(name, kind, policy);
    if (browser !== null)
        return browser;
    if (name === "capture_process_scenario") {
        if (!policy.processCaptureEnabled)
            return {
                reason: "unsupported_host",
                remediation: policy.processCaptureHostRemediation ??
                    "Run process capture on a supported Linux or macOS host.",
            };
        if (policy.ownedProcessAvailability?.status === "unavailable")
            return observedAvailability(policy.ownedProcessAvailability);
    }
    if (kind === "application")
        return { reason: "available", remediation: null };
    if (kind === "pcap-provider" || kind === "flutter-provider")
        return { reason: "available", remediation: null };
    const electron = electronProviderAvailability(name, kind, policy);
    if (electron !== null)
        return electron;
    if (kind === "runtime-provider")
        return configuredProviderAvailability(policy.v8InspectorObservationEnabled, "Start REA with its JavaScript runtime provider available.");
    if (kind === "session")
        return (targetAvailability(context) ?? { reason: "available", remediation: null });
    return null;
};
export const UNCONFIGURED_JADX_REMEDIATION = toolSetupRemediation("jadx", "Set REA_JADX_MCP_JAR to a caller-supplied jadx-headless-mcp JAR (rea doctor --provider jadx names its download URL and SHA-256) and provide a full JDK on Linux, macOS, or Windows x64 with its matching bundled native controls.");
const firmwareRemediation = (operation) => {
    const requirement = FIRMWARE_TOOL_REQUIREMENTS[FIRMWARE_OPERATION_ENGINES[operation]];
    return toolSetupRemediation(FIRMWARE_OPERATION_ENGINES[operation], `On Linux, provide an absolute ${requirement.commandEnvironment} (${requirement.requirement}) path, util-linux prlimit and procps ps.${operation === "inspect_firmware_regions" ? "" : " Extraction also requires the selected format’s external extractor."}`);
};
const PWNTOOLS_REMEDIATION = toolSetupRemediation("pwntools", "On Linux x64, set absolute REA_PWNTOOLS_PYTHON to caller-supplied Python with pwntools 4.15.0. No active binary target is required.");
const HOST_FEATURES = {
    persistentDebugger: {
        enabled: () => true,
        remediation: "Run persistent debugger sessions on Linux with /proc descriptor readback.",
    },
    javascriptRecovery: {
        enabled: (policy) => policy.javascriptRecoveryEnabled,
        remediation: toolSetupRemediation("wakaru", "On Linux x64, provide an absolute REA_WAKARU_COMMAND for Wakaru ^1.13.0 (verified with 1.14.0) and util-linux prlimit; see docs/guides/javascript/javascript-recovery.md#install-wakaru. No binary target is required."),
    },
    binaryLayout: {
        enabled: (policy) => policy.binaryLayoutEnabled,
        remediation: PWNTOOLS_REMEDIATION,
    },
    recordedCrash: {
        enabled: (policy) => policy.recordedCrashEnabled,
        remediation: PWNTOOLS_REMEDIATION,
    },
    packetCapture: {
        enabled: (policy) => policy.packetCaptureEnabled,
        remediation: toolSetupRemediation("tshark", "On Linux, supply TShark 4.x or 5.x on PATH or through absolute REA_TSHARK_COMMAND, and util-linux prlimit (REA_TSHARK_PRLIMIT_COMMAND, default /usr/bin/prlimit). No active binary target or hardware is required; the tool is checked at execution."),
    },
    signalRecording: {
        enabled: (policy) => policy.signalRecordingEnabled,
        remediation: toolSetupRemediation("sigrok", "On Linux, supply sigrok-cli 0.7.2 via absolute REA_SIGROK_COMMAND and util-linux prlimit (REA_SIGROK_PRLIMIT_COMMAND, default /usr/bin/prlimit). No active binary target or hardware is required; the tool is checked at execution."),
    },
    evmInterface: {
        enabled: (policy) => policy.evmInterfaceEnabled,
        remediation: "The bundled offline EVM interface profile is currently real-verified on Linux x64. No active binary target or chain endpoint is required.",
    },
    pcapCapture: {
        enabled: () => true,
        remediation: PCAP_CAPTURE_UNSUPPORTED_HOST_REASON,
    },
    firmwareInspection: {
        enabled: (policy) => policy.firmwareInspectionEnabled,
        remediation: firmwareRemediation("inspect_firmware_regions"),
    },
    firmwareExtraction: {
        enabled: (policy) => policy.firmwareExtractionEnabled,
        remediation: firmwareRemediation("extract_firmware"),
    },
};
const hostFeatureAvailability = (policy, feature) => hostRestrictedAvailability(policy, feature, HOST_FEATURES[feature].enabled(policy), HOST_FEATURES[feature].remediation);
const evmLimiterAvailability = (policy) => {
    const limiter = policy.evmLimiterAvailability;
    return limiter?.status === "unavailable"
        ? { reason: "provider_missing", remediation: limiter.remediation }
        : { reason: "available", remediation: null };
};
const webModuleImportAvailability = (policy) => ({
    reason: "available",
    remediation: null,
    defaultModeAvailable: policy.webModuleResolutionEnabled === true,
    modes: [
        {
            name: "sources-without-literal-imports",
            available: true,
            missing_operations: [],
            remediation: null,
        },
        policy.webModuleResolutionEnabled === true
            ? {
                name: "native-literal-resolution",
                available: true,
                missing_operations: [],
                remediation: null,
            }
            : {
                name: "native-literal-resolution",
                available: false,
                missing_operations: ["native-module-resolver"],
                remediation: toolSetupRemediation("chromium", "Provide an absolute REA_BROWSER_EXECUTABLE supporting import.meta.resolve; no binary target is required."),
            },
    ],
});
const configuredProviderAvailability = (enabled, remediation) => enabled === true
    ? { reason: "available", remediation: null }
    : { reason: "provider_missing", remediation };
const hostRestrictedAvailability = (policy, feature, enabled, remediation) => {
    if (policy.hostUnsupported?.[feature] === true)
        return { reason: "unsupported_host", remediation };
    return configuredProviderAvailability(enabled, remediation);
};
const ownerProbeAvailability = (observation, missingRemediation) => {
    if (observation === undefined)
        return { reason: "provider_missing", remediation: missingRemediation };
    return observedAvailability(observation);
};
const observedAvailability = (observation) => {
    if (observation.status === "available")
        return { reason: "available", remediation: null };
    return {
        reason: observation.code === "unsupported_host"
            ? "unsupported_host"
            : observation.code === "not_configured"
                ? "provider_missing"
                : "provider_unavailable",
        remediation: observation.remediation,
    };
};
const electronProviderAvailability = (name, kind, policy) => {
    if (kind !== "electron-provider")
        return null;
    const scenario = name === "capture_electron_scenario";
    return configuredProviderAvailability(scenario
        ? policy.electronAutomationEnabled
        : policy.electronObservationEnabled, scenario
        ? "Start REA with the Electron scenario provider available."
        : "Start REA with its Electron observation provider available.");
};
const browserProviderAvailability = (name, kind, policy) => {
    const scenario = name === "capture_browser_scenario";
    if (!scenario && kind !== "browser-provider")
        return null;
    return configuredProviderAvailability(scenario ? policy.browserScenarioEnabled : policy.browserObservationEnabled, scenario
        ? "Start REA with its browser scenario provider available."
        : "Start REA with its browser observation provider available.");
};
const hostAvailability = ({ descriptors, kind, name, }) => {
    if (kind === "enhanced")
        return null;
    const descriptor = descriptors.get(name);
    return descriptor?.available === false &&
        descriptor.availability_code === "unsupported_host"
        ? {
            reason: "unsupported_host",
            remediation: descriptorRemediation(descriptor),
        }
        : null;
};
const targetAvailability = ({ name, kind, targetKind, targetFormat, targetOpen, declared, lane, descriptors, }) => {
    const admission = sessionAdmission({ name, declared, lane });
    if (admission?.stage === "target")
        return { reason: admission.reason, remediation: admission.remediation };
    const descriptor = descriptors.get(name);
    if (targetOpen &&
        kind !== "enhanced" &&
        descriptor?.available === false &&
        (descriptor.availability_code === "target_kind_unsupported" ||
            descriptor.availability_code === "target_format_unsupported"))
        return {
            reason: "target_unsupported",
            remediation: descriptorRemediation(descriptor),
        };
    if (targetKind !== undefined &&
        targetKind !== "executable" &&
        targetKind !== "database" &&
        (kind === "official-proxy" ||
            kind === "enhanced" ||
            name === "get_navigation_context" ||
            name === "inspect_address_context"))
        return {
            reason: "target_unsupported",
            remediation: name === "inspect_address_context"
                ? "Inventory or extract a native executable, then call open_binary on that executable. An explicit document can still be queried, but its facets may be unavailable."
                : "Inventory or extract a native executable, then call open_binary on that executable.",
        };
    if (targetOpen &&
        MACHO_TARGET_OPERATIONS.has(name) &&
        (targetKind !== "executable" || !isMachOFormat(targetFormat)))
        return {
            reason: "target_unsupported",
            remediation: "Call open_binary with a Mach-O executable or an app bundle whose main executable is Mach-O.",
        };
    if (targetOpen &&
        NATIVE_UI_TARGET_OPERATIONS.has(name) &&
        (targetKind !== "executable" ||
            (!isMachOFormat(targetFormat) && !isPeFormat(targetFormat))))
        return {
            reason: "target_unsupported",
            remediation: "Call open_binary with a Mach-O executable (macOS) or a PE executable (Windows).",
        };
    if (targetOpen &&
        WINDOWS_PE_TARGET_OPERATIONS.has(name) &&
        (targetKind !== "executable" || !isPeFormat(targetFormat)))
        return {
            reason: "target_unsupported",
            remediation: "Call open_binary with a Windows PE executable target.",
        };
    return null;
};
const providerAvailability = ({ descriptors, kind, name, policy, providerSelectionRecovery, isToolAdvertised, }) => {
    if (kind === "enhanced")
        return composedAvailability(name, descriptors, providerSelectionRecovery);
    const launchFailure = policy.commandProviderFailures?.[name];
    if (launchFailure !== undefined)
        return {
            reason: "provider_unavailable",
            remediation: launchFailure.remediation,
        };
    const descriptor = descriptors.get(name);
    if (descriptor === undefined &&
        (kind === "artifact-provider" ||
            kind === "managed-provider" ||
            kind === "native-provider"))
        return { reason: "available", remediation: null };
    if (descriptor === undefined) {
        const offered = offeredOperationAlternatives(name, (alternative) => descriptors.get(alternative)?.available === true &&
            isToolAdvertised(alternative));
        return {
            reason: "provider_missing",
            remediation: (kind === "official-proxy" ? providerSelectionRecovery : undefined) ??
                "Install or configure a provider that declares this operation.",
            ...(offered === undefined ? {} : { alternatives: offered.operations }),
        };
    }
    return descriptor.available
        ? { reason: "available", remediation: null }
        : {
            reason: "provider_unavailable",
            remediation: descriptorRemediation(descriptor),
        };
};
const descriptorRemediation = (descriptor) => descriptor.remediation ??
    descriptor.reason ??
    "Choose another target or configured provider.";
const composedAvailability = (name, descriptors, providerSelectionRecovery) => {
    if (name === "binary_overview" &&
        descriptors.get("read_binary_inventory_summary")?.available === true)
        return { reason: "available", remediation: null };
    const requirements = ENHANCED_REQUIREMENTS.get(name);
    if (requirements === undefined)
        return {
            reason: "provider_missing",
            remediation: "No provider composition is declared for this operation.",
        };
    const result = "modes" in requirements
        ? availabilityForModes(requirements.modes, requirements.defaultMode, descriptors, providerSelectionRecovery)
        : composedAvailabilityFor(requirements, descriptors, providerSelectionRecovery).availability;
    if (name !== "trace_native_values")
        return result;
    const source = descriptors.get("analyze_function");
    if (source?.available !== true)
        return result;
    if (source.native_value_flow?.status === "unavailable")
        return {
            reason: result.reason === "provider_unavailable" ||
                result.reason === "unsupported_host"
                ? result.reason
                : "provider_missing",
            remediation: `${source.native_value_flow.reason} Select a provider that can report native value-flow observations; cross-function tracing also needs call-target resolution.${(result.reason === "provider_unavailable" || result.reason === "unsupported_host") && result.remediation !== null ? ` ${result.remediation}` : ""}`,
        };
    if (result.reason === "provider_missing" &&
        descriptors.get("resolve_native_call_targets") === undefined)
        return {
            ...result,
            remediation: source.native_value_flow?.status === "supported"
                ? "A direct trace may still return local value-flow observations with call-resolution unknowns. Configure a provider with resolve_native_call_targets for call resolution and cross-function tracing."
                : "Value-flow support is undeclared. A direct trace may return partial results or an unknown. Configure a provider with resolve_native_call_targets for call resolution and cross-function tracing.",
        };
    return result;
};
const composedAvailabilityFor = (requirements, descriptors, providerSelectionRecovery) => {
    const unmet = requirements.flatMap(stageSources).flatMap((requirement) => {
        if (optionalSource(requirement))
            return [];
        const operations = sourceOperations(requirement);
        let unavailable;
        for (const operation of operations) {
            const descriptor = descriptors.get(operation);
            if (descriptor?.available === true)
                return [];
            if (descriptor?.available === false)
                unavailable ??= descriptor;
        }
        return [{ requirement, operations, unavailable }];
    });
    const missingOperations = [
        ...new Set(unmet.flatMap((group) => group.operations)),
    ];
    const undeclared = unmet.find((group) => group.unavailable === undefined);
    if (undeclared !== undefined)
        return {
            missingOperations,
            availability: {
                reason: "provider_missing",
                remediation: providerSelectionRecovery ??
                    (typeof undeclared.requirement === "string"
                        ? `Configure a provider for required operation ${undeclared.requirement}.`
                        : `Configure a provider for one of: ${undeclared.operations.join(", ")}.`),
            },
        };
    const unavailable = unmet[0]?.unavailable;
    if (unavailable !== undefined)
        return {
            missingOperations,
            availability: {
                reason: unavailable.availability_code === "unsupported_host"
                    ? "unsupported_host"
                    : "provider_unavailable",
                remediation: descriptorRemediation(unavailable),
            },
        };
    return {
        availability: { reason: "available", remediation: null },
        missingOperations,
    };
};
const availabilityForModes = (declarations, defaultMode, descriptors, providerSelectionRecovery) => {
    const failures = [];
    const modes = declarations.map((mode) => {
        const { availability, missingOperations } = composedAvailabilityFor(mode.requirements, descriptors, providerSelectionRecovery);
        const name = mode.name;
        const missing_operations = [...missingOperations];
        if (availability.reason === "available")
            return { name, available: true, missing_operations, remediation: null };
        failures.push(availability);
        return {
            name,
            available: false,
            missing_operations,
            remediation: availability.remediation,
        };
    });
    const failure = failures.sort((left, right) => availabilityFailurePriority(left.reason) -
        availabilityFailurePriority(right.reason))[0];
    const specificFailureRemediation = failure?.reason === "provider_missing"
        ? providerSelectionRecovery
        : failure?.remediation;
    const distinctModeRemediations = defaultMode === undefined &&
        failures.length > 1 &&
        new Set(failures.map((mode) => mode.remediation)).size > 1;
    const facts = {
        ...(defaultMode === undefined
            ? {}
            : {
                defaultModeAvailable: modes.find((mode) => mode.name === defaultMode)?.available ?? false,
            }),
        modes,
    };
    if (modes.some((mode) => mode.available))
        return { ...facts, reason: "available", remediation: null };
    const missingOperations = [
        ...new Set(modes.flatMap((mode) => mode.missing_operations)),
    ];
    return {
        ...facts,
        reason: failure?.reason ?? "provider_missing",
        remediation: distinctModeRemediations
            ? MULTI_MODE_REMEDIATION
            : (specificFailureRemediation ??
                `Configure a provider for one of: ${missingOperations.join(", ")}.`),
    };
};
const availabilityFailurePriority = (reason) => {
    switch (reason) {
        case "unsupported_host":
            return 0;
        case "provider_unavailable":
            return 1;
        case "provider_missing":
            return 2;
        default:
            return 3;
    }
};
const reachableRequirements = (requirements, descriptors) => {
    const reached = [];
    for (const stage of requirements) {
        let blocked = false;
        for (const source of stageSources(stage)) {
            const available = sourceOperations(source).filter((operation) => {
                const descriptor = descriptors.get(operation);
                return (descriptor?.available === true ||
                    (descriptor?.available === false &&
                        descriptor.runtime_unavailable === true));
            });
            reached.push(...available);
            if (available.length === 0 && !optionalSource(source))
                blocked = true;
        }
        if (blocked)
            break;
    }
    return reached;
};
const composedEffects = (name, base, byOperation) => {
    const composition = name === "get_navigation_context"
        ? { modes: NAVIGATION_CONTEXT_MODES }
        : name === "inspect_address_context"
            ? ADDRESS_CONTEXT_EFFECT_COMPOSITION
            : ENHANCED_REQUIREMENTS.get(name);
    const reachable = composition === undefined
        ? []
        : "modes" in composition
            ? composition.modes.flatMap(({ requirements }) => reachableRequirements(requirements, byOperation))
            : reachableRequirements(composition, byOperation);
    const operations = new Set([name, ...reachable]);
    const effects = { ...base };
    for (const operation of operations) {
        const descriptor = byOperation.get(operation);
        if (descriptor === undefined)
            continue;
        const source = descriptor.effects;
        effects.mutatesTarget ||= source.mutates_artifact;
        effects.launchesProcess ||= source.launches_process;
        effects.changesUiState ||= source.may_show_ui;
        effects.accessesNetwork ||= source.may_access_network;
        effects.writesFilesystem ||=
            source.may_write_filesystem || source.changes_permissions;
    }
    return effects;
};
