import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { absoluteCallerPath, init_callerPath } from "./peSectionHeader-DEa34S86.js";
import { abortIfNeeded, init_ArtifactSelectedSource, init_StreamDigest, init_resources, resolveArtifactSourcePath } from "./resources-CK9M-Lve.js";
import { artifactInventoryResultSchema, init_artifactGraph } from "./artifactGraph-DsGOn7X3.js";
import { init_scanCanonical, scanCanonicalArtifactInventoryForExtractionInScope, scanCanonicalArtifactInventoryInScope, scanCanonicalWithMemberAccessInScope } from "./scanCanonical-C2BVOe-s.js";

// dist/artifacts/inventory/ArtifactInventory.js
var inventoryArtifact, inventoryArtifactInScope, withArtifactInventoryMembersInScope, scanArtifactInventoryInScope, scanArtifactInventoryForExtractionInScope;
function init_ArtifactInventory() {
	return (init_ArtifactInventory = __esmMin((() => {
		init_callerPath();
		init_artifactGraph();
		init_scanCanonical();
		init_resources();
		inventoryArtifact = async (inputPath, options) => {
			const snapshot = await options.resourceScope.run(() => scanArtifactInventoryInScope(inputPath, options));
			return artifactInventoryResultSchema.parse({
				...snapshot,
				...options.readerLimits === undefined ? {} : { effective_limits: options.readerLimits }
			});
		};
		inventoryArtifactInScope = async (inputPath, options) => artifactInventoryResultSchema.parse(await scanArtifactInventoryInScope(inputPath, options));
		withArtifactInventoryMembersInScope = async (inputPath, options, consume) => {
			abortIfNeeded(options.signal);
			const path = await resolveArtifactSourcePath(inputPath);
			return scanCanonicalWithMemberAccessInScope(path, options, (snapshot, members) => consume(artifactInventoryResultSchema.parse(snapshot), members), undefined, absoluteCallerPath(options.selectedPath ?? inputPath));
		};
		scanArtifactInventoryInScope = async (inputPath, options) => {
			abortIfNeeded(options.signal);
			const path = await resolveArtifactSourcePath(inputPath);
			return scanCanonicalArtifactInventoryInScope(path, options, undefined, absoluteCallerPath(options.selectedPath ?? inputPath));
		};
		scanArtifactInventoryForExtractionInScope = async (inputPath, options, probeFacts) => {
			abortIfNeeded(options.signal);
			const path = await resolveArtifactSourcePath(inputPath);
			return scanCanonicalArtifactInventoryForExtractionInScope(path, options, probeFacts, absoluteCallerPath(options.selectedPath ?? inputPath));
		};
	})))();
}

export { init_ArtifactInventory, inventoryArtifact, scanArtifactInventoryForExtractionInScope, withArtifactInventoryMembersInScope };