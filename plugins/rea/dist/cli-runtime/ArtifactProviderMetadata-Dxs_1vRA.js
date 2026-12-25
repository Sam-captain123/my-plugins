import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { ARTIFACT_GRAPH_PROVIDER, init_investigationProviders } from "./investigationProviders-DAFzRdfl.js";
import { ARTIFACT_ANALYSIS_OPERATIONS, init_artifactToolContracts } from "./artifactToolContracts-D3TGenDQ.js";

// dist/artifacts/ArtifactProviderMetadata.js
var artifactCapabilities;
function init_ArtifactProviderMetadata() {
	return (init_ArtifactProviderMetadata = __esmMin((() => {
		init_investigationProviders();
		init_artifactToolContracts();
		artifactCapabilities = (platform) => Object.freeze(ARTIFACT_ANALYSIS_OPERATIONS.map((operation) => {
			const common = {
				provider: ARTIFACT_GRAPH_PROVIDER,
				operation,
				effects: Object.freeze({
					mutatesArtifact: false,
					launchesProcess: operation !== "decode_interface_builder" && operation !== "inspect_keyed_archive" && operation !== "trace_dylib_resolution",
					mayShowUi: false,
					mayAccessNetwork: false,
					mayWriteFilesystem: operation === "extract_artifact" || operation === "inspect_artifact" || operation === "inventory_artifact",
					changesPermissions: false,
					requiresRoot: false
				}),
				limitations: Object.freeze(["DMG child inventory automatically uses a read-only native macOS mount; PKG remains root-hash-only.", "ASAR files discovered in filesystem-backed inventories are expanded without bulk extraction; other nested containers remain recorded only."])
			};
			return Object.freeze(operation === "inspect_asset_catalog" && platform !== "darwin" ? {
				...common,
				available: false,
				availabilityCode: "unsupported_host",
				reason: "Apple asset catalogs require macOS assetutil."
			} : {
				...common,
				available: true,
				reason: null
			});
		}));
	})))();
}

export { artifactCapabilities, init_ArtifactProviderMetadata };