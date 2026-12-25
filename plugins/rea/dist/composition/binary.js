import { runtimeAnalysisConfig } from "../config/runtimeAnalysisSettings.js";
import { isAppleDispatchMetadataTarget } from "../domain/native/objcSwiftMetadata.js";
import { snapshotEnvironment } from "../process/snapshotEnvironment.js";
import { HopperProvider } from "../hopper/HopperProvider.js";
import { GhidraProvider } from "../ghidra/GhidraProvider.js";
import { createIdaMcpConnection } from "../ida/IdaMcpConnection.js";
import { IdaProvider } from "../ida/IdaProvider.js";
import { KunaProvider } from "../kuna/KunaProvider.js";
import { auxiliaryAnalysisProviderDeclarations, managedStaticProviderDeclaration, } from "./auxiliaryAnalysisProviders.js";
import { AnalysisProviderRegistry } from "../application/binary/AnalysisProviderRegistry.js";
import { composeBinarySession } from "../application/binary/BinarySessionComposition.js";
import { LINUX_HOPPER_LAUNCHER_VERIFICATION } from "../application/LinuxHopper.js";
import { LazyAnalysisProvider } from "../application/binary/LazyAnalysisProvider.js";
import { HOST_PLATFORM } from "../platform/HostPlatform.js";
import { createBundleResourceFactory } from "./bundleResources.js";
export const createBinarySession = (config, logger, selectedEnvironment, settings, sessionLimitations) => composeDeepBinarySession(runtimeAnalysisConfig(config, settings), logger, selectedEnvironment, undefined, settings, sessionLimitations);
export const createNativeDispatchBinarySession = (config, logger, selectedEnvironment) => composeDeepBinarySession(runtimeAnalysisConfig(config), logger, selectedEnvironment, "inspect_native_dispatch_metadata");
const composeDeepBinarySession = (config, logger, selectedEnvironment, inspection, settings, sessionLimitations) => {
    const platform = HOST_PLATFORM.platform;
    const environment = snapshotEnvironment(selectedEnvironment, platform);
    const hopper = new HopperProvider(config, logger, environment, platform, LINUX_HOPPER_LAUNCHER_VERIFICATION);
    const ghidra = new GhidraProvider(config, logger, environment);
    const ida = new IdaProvider(config, environment, (registration, selected) => createIdaMcpConnection(registration, selected, { platform }));
    const kuna = new KunaProvider(environment, {
        regexMatchingDeadline: config.regexMatchingDeadline,
        regexWorkerHeapRequest: config.regexWorkerHeapRequest,
    });
    const auxiliaryDeclarations = auxiliaryAnalysisProviderDeclarations(environment, platform, settings);
    const nativeInspectionAvailable = inspection !== undefined &&
        auxiliaryDeclarations.some(({ capabilities }) => capabilities.some(({ operation, available }) => operation === inspection && available));
    return composeBinarySession(new AnalysisProviderRegistry([hopper, ghidra, ida, kuna], config.analysisProvider, nativeInspectionAvailable ? isAppleDispatchMetadataTarget : undefined), auxiliaryDeclarations.map((declaration) => new LazyAnalysisProvider(declaration)), createBundleResourceFactory(environment, platform, settings), sessionLimitations);
};
export const createManagedBinarySession = () => composeBinarySession(new AnalysisProviderRegistry([]), [
    new LazyAnalysisProvider(managedStaticProviderDeclaration()),
]);
export const createNativeBinarySession = (selectedEnvironment, platform = HOST_PLATFORM.platform) => Promise.all([
    import("../native/NativeMacOSProvider.js"),
    import("../native/NativeUiProvider.js"),
    import("../native/NativeWindowsProvider.js"),
]).then(([{ NativeMacOSProvider }, { NativeUiProvider }, { NativeWindowsProvider },]) => {
    const environment = snapshotEnvironment(selectedEnvironment, platform);
    return composeBinarySession(new AnalysisProviderRegistry([]), [
        new NativeMacOSProvider(environment, undefined, platform),
        new NativeUiProvider(environment, platform),
        new NativeWindowsProvider(environment, platform),
    ], createBundleResourceFactory(environment, platform));
});
