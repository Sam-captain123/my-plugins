import { combineBundleResourceClients } from "../application/binary/BundleResourceSession.js";
import { BUNDLE_ARTIFACT_RESOURCE_OPERATIONS, BUNDLE_NATIVE_RESOURCE_OPERATIONS, } from "../ports/BundleResourceOperations.js";
export const createBundleResourceFactory = (environment, platform, settings) => {
    return {
        createClient: async (root) => {
            const [{ ArtifactProvider }, { NativeMacOSProvider }] = await Promise.all([
                import("../artifacts/ArtifactProvider.js"),
                import("../native/NativeMacOSProvider.js"),
            ]);
            const artifact = new ArtifactProvider(environment, platform, settings);
            const native = new NativeMacOSProvider(environment, undefined, platform);
            const capabilities = [
                ...artifact
                    .capabilities()
                    .filter(({ operation }) => BUNDLE_ARTIFACT_RESOURCE_OPERATIONS.has(operation)),
                ...native
                    .capabilities()
                    .filter(({ operation }) => BUNDLE_NATIVE_RESOURCE_OPERATIONS.has(operation)),
            ];
            return {
                client: combineBundleResourceClients(artifact.createBundleResourceClient(root), native.createBundleResourceClient(root)),
                capabilities,
            };
        },
    };
};
