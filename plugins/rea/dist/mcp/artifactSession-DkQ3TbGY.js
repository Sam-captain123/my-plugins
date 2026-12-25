import { t as __esmMin } from "./rolldown-runtime-2uK-DVrA.js";
import { r as snapshotEnvironment, t as init_snapshotEnvironment } from "./snapshotEnvironment-DeV8h-IZ.js";
import { la as HOST_PLATFORM, ua as init_HostPlatform } from "./resources-DRqLRL6Q.js";
import { c as init_AnalysisProviderRegistry, i as init_BinarySessionComposition, n as init_bundleResources, r as composeBinarySession, s as AnalysisProviderRegistry, t as createBundleResourceFactory } from "./bundleResources-CUZq4qxl.js";

// dist/composition/artifactSession.js
var createArtifactBinarySession, createArtifactPathInspection;
function init_artifactSession() {
	return (init_artifactSession = __esmMin((() => {
		init_AnalysisProviderRegistry();
		init_BinarySessionComposition();
		init_HostPlatform();
		init_snapshotEnvironment();
		init_bundleResources();
		createArtifactBinarySession = (selectedEnvironment, platform = HOST_PLATFORM.platform, settings) => import("./ArtifactProvider-BvhEj30E.js").then(({ ArtifactProvider }) => composeBinarySession(new AnalysisProviderRegistry([]), [new ArtifactProvider(snapshotEnvironment(selectedEnvironment, platform), platform, settings)], createBundleResourceFactory(snapshotEnvironment(selectedEnvironment, platform), platform)));
		createArtifactPathInspection = (selectedEnvironment, platform = HOST_PLATFORM.platform, settings) => ({
			inspectArtifactDirectory: async (path, parameters, options, retained) => {
				const { ArtifactProvider } = await import("./ArtifactProvider-BvhEj30E.js");
				return new ArtifactProvider(snapshotEnvironment(selectedEnvironment, platform), platform, settings).inspectDirectory(path, parameters, options, retained);
			},
			createArtifactBinarySession: () => createArtifactBinarySession(selectedEnvironment, platform, settings)
		});
	})))();
}

init_artifactSession();
export { createArtifactPathInspection };