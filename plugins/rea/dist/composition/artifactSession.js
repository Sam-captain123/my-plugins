import { AnalysisProviderRegistry } from "../application/binary/AnalysisProviderRegistry.js";
import { composeBinarySession } from "../application/binary/BinarySessionComposition.js";
import { HOST_PLATFORM } from "../platform/HostPlatform.js";
import { snapshotEnvironment } from "../process/snapshotEnvironment.js";
import { createBundleResourceFactory } from "./bundleResources.js";
export const createArtifactBinarySession = (selectedEnvironment, platform = HOST_PLATFORM.platform, settings) => import("../artifacts/ArtifactProvider.js").then(({ ArtifactProvider }) => composeBinarySession(new AnalysisProviderRegistry([]), [
    new ArtifactProvider(snapshotEnvironment(selectedEnvironment, platform), platform, settings),
], createBundleResourceFactory(snapshotEnvironment(selectedEnvironment, platform), platform)));
export const createArtifactPathInspection = (selectedEnvironment, platform = HOST_PLATFORM.platform, settings) => ({
    inspectArtifactDirectory: async (path, parameters, options, retained) => {
        const { ArtifactProvider } = await import("../artifacts/ArtifactProvider.js");
        return new ArtifactProvider(snapshotEnvironment(selectedEnvironment, platform), platform, settings).inspectDirectory(path, parameters, options, retained);
    },
    createArtifactBinarySession: () => createArtifactBinarySession(selectedEnvironment, platform, settings),
});
