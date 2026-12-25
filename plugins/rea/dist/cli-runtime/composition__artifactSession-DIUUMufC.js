import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { HOST_PLATFORM, init_HostPlatform } from "./cliOutput-BEhRRYpR.js";
import { init_snapshotEnvironment, snapshotEnvironment } from "./snapshotEnvironment-B12-ZiB4.js";
import { AnalysisProviderRegistry, composeBinarySession, createBundleResourceFactory, init_AnalysisProviderRegistry, init_BinarySessionComposition, init_bundleResources } from "./bundleResources-CiDs6Sr3.js";

// dist/composition/artifactSession.js
var createArtifactBinarySession, createArtifactPathInspection;
function init_artifactSession() {
	return (init_artifactSession = __esmMin((() => {
		init_AnalysisProviderRegistry();
		init_BinarySessionComposition();
		init_HostPlatform();
		init_snapshotEnvironment();
		init_bundleResources();
		createArtifactBinarySession = (selectedEnvironment, platform = HOST_PLATFORM.platform, settings) => import("./artifacts__ArtifactProvider-BNB9SHRM.js").then(({ ArtifactProvider }) => composeBinarySession(new AnalysisProviderRegistry([]), [new ArtifactProvider(snapshotEnvironment(selectedEnvironment, platform), platform, settings)], createBundleResourceFactory(snapshotEnvironment(selectedEnvironment, platform), platform)));
		createArtifactPathInspection = (selectedEnvironment, platform = HOST_PLATFORM.platform, settings) => ({
			inspectArtifactDirectory: async (path, parameters, options, retained) => {
				const { ArtifactProvider } = await import("./artifacts__ArtifactProvider-BNB9SHRM.js");
				return new ArtifactProvider(snapshotEnvironment(selectedEnvironment, platform), platform, settings).inspectDirectory(path, parameters, options, retained);
			},
			createArtifactBinarySession: () => createArtifactBinarySession(selectedEnvironment, platform, settings)
		});
	})))();
}

init_artifactSession();
export { createArtifactPathInspection };