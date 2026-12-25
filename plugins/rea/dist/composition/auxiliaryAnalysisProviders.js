import { HOST_PLATFORM } from "../platform/HostPlatform.js";
import { snapshotEnvironment } from "../process/snapshotEnvironment.js";
import { artifactCapabilities } from "../artifacts/ArtifactProviderMetadata.js";
import { ARTIFACT_GRAPH_PROVIDER, MANAGED_STATIC_PROVIDER, } from "../domain/investigationProviders.js";
import { managedStaticCapabilities } from "../dotnet/ManagedStaticProviderMetadata.js";
import { nativeMacOSCapabilities } from "../native/NativeMacOSProviderMetadata.js";
import { NATIVE_MACOS_PROVIDER_IDENTITY } from "../native/NativeMacosProviderIdentity.js";
import { nativeUiCapabilities } from "../native/NativeUiProviderMetadata.js";
import { NATIVE_UI_PROVIDER_IDENTITY } from "../native/NativeUiProviderIdentity.js";
import { nativeWindowsCapabilities } from "../native/NativeWindowsProviderMetadata.js";
import { NATIVE_WINDOWS_PROVIDER_IDENTITY } from "../native/NativeWindowsProviderIdentity.js";
export const managedStaticProviderDeclaration = () => ({
    identity: MANAGED_STATIC_PROVIDER,
    capabilities: managedStaticCapabilities(),
    load: async () => {
        const { ManagedStaticProvider } = await import("../dotnet/ManagedStaticProvider.js");
        return new ManagedStaticProvider();
    },
});
export const auxiliaryAnalysisProviderDeclarations = (selectedEnvironment, platform = HOST_PLATFORM.platform, settings) => {
    const environment = snapshotEnvironment(selectedEnvironment, platform);
    return [
        {
            identity: ARTIFACT_GRAPH_PROVIDER,
            capabilities: artifactCapabilities(platform),
            load: async () => {
                const { ArtifactProvider } = await import("../artifacts/ArtifactProvider.js");
                return new ArtifactProvider(environment, platform, settings);
            },
        },
        {
            identity: NATIVE_MACOS_PROVIDER_IDENTITY,
            capabilities: nativeMacOSCapabilities(platform),
            load: async () => {
                const { NativeMacOSProvider } = await import("../native/NativeMacOSProvider.js");
                return new NativeMacOSProvider(environment, undefined, platform);
            },
        },
        {
            identity: NATIVE_UI_PROVIDER_IDENTITY,
            capabilities: nativeUiCapabilities(platform),
            load: async () => {
                const { NativeUiProvider } = await import("../native/NativeUiProvider.js");
                return new NativeUiProvider(environment, platform);
            },
        },
        {
            identity: NATIVE_WINDOWS_PROVIDER_IDENTITY,
            capabilities: nativeWindowsCapabilities(platform),
            load: async () => {
                const { NativeWindowsProvider } = await import("../native/NativeWindowsProvider.js");
                return new NativeWindowsProvider(environment, platform);
            },
        },
        managedStaticProviderDeclaration(),
    ];
};
