import { __esmMin, __exportAll } from "./rolldown-runtime-CMYIdR5l.js";
import { AnalysisError, AnalysisInputError, init_analysisErrorBase, init_analysisErrorCore, init_localPath, localPathStringSchema } from "./cliOutput-BEhRRYpR.js";
import { err, init_result, ok } from "./cliBuiltinArguments-0yBMiUKC.js";
import { ArtifactResourceScope, init_ArtifactResourceScope, init_resources } from "./resources-CK9M-Lve.js";
import { contractNamed, init_contractCliDescription } from "./contractCliDescription-BFMBbdJK.js";
import { init_targetIdentity, unknownTarget } from "./targetIdentity-c6pV2Yxi.js";
import { compareArtifacts, init_artifactComparison } from "./toolOutputSchemaGroups-CgsVBB8R.js";
import { createEvidence, indexEvidenceById, init_evidence } from "./evidence-DV6bNxTV.js";
import { ARTIFACT_COMPARISON_PROVIDER, init_comparisonEvidenceIdentity } from "./comparisonEvidenceIdentity-BCyhpGYT.js";
import { finishAnalysisCommand, init_finishAnalysisCommand } from "./finishAnalysisCommand-BHYrUJ3h.js";
import { init_analysisEvidenceDelivery, publishCliAnalysisEvidence } from "./analysisEvidenceDelivery-B501E6yU.js";
import { init_AnalysisInput, parseAnalysisInput } from "./AnalysisInput-BxKJ972F.js";
import { init_contractDocumentCommand, registerContractDocumentCommand } from "./contractDocumentCommand-BUdD3b_w.js";
import { init_EvidenceInputResolver, resolveEvidenceSource } from "./EvidenceInputResolver-C9c3Yt3b.js";
import { SESSION_TOOL_CONTRACTS, artifactComparisonInputSchema, init_artifactComparisonContracts, init_sessionToolContracts } from "./sessionToolContracts-DjgCDOP2.js";
import { collectArtifactInventorySourceEvidence, init_ArtifactInventorySources, resolveArtifactInventoryEvidence } from "./ArtifactInventorySources-bBRizLoF.js";
import { init_ArtifactPathInspection, inventoryArtifactPath, retainedInArtifactScope } from "./ArtifactPathInspection-CC4gh_37.js";

// dist/application/artifacts/ArtifactComparisonEvidence.js
var OPERATION, resolveArtifactComparisonSources, artifactComparisonSourceEvidence, compareArtifactEvidence, artifactComparisonExecution, artifactUnknownInput;
function init_ArtifactComparisonEvidence() {
	return (init_ArtifactComparisonEvidence = __esmMin((() => {
		init_EvidenceInputResolver();
		init_analysisErrorBase();
		init_analysisErrorCore();
		init_artifactComparisonContracts();
		init_AnalysisInput();
		init_artifactComparison();
		init_comparisonEvidenceIdentity();
		init_evidence();
		init_result();
		init_targetIdentity();
		init_ArtifactInventorySources();
		OPERATION = "compare_artifacts";
		resolveArtifactComparisonSources = async (input, evidenceById, options = {}) => {
			const request = parseAnalysisInput(OPERATION, input, artifactComparisonInputSchema, options.signal);
			if (!request.ok) return request;
			const resolveSide = async (side) => {
				const source = request.value[side];
				if ("kind" in source && source.kind === "path") {
					if (options.inventoryPath === undefined) return err(new AnalysisInputError(OPERATION, undefined, [{
						path: [side, "kind"],
						reason: "invalid_value",
						message: "This adapter cannot inventory a path source; supply inventory Evidence instead."
					}]));
					const inventoried = await options.inventoryPath(source, options.signal);
					return inventoried.ok ? ok({
						evidence: inventoried.value,
						sources: collectArtifactInventorySourceEvidence([inventoried.value], evidenceById)
					}) : inventoried;
				}
				let linkedSources = [];
				const resolved = await resolveEvidenceSource(source, side, evidenceById, {
					...options,
					operation: OPERATION,
					resolveEvidence: async (candidate, related) => {
						const owner = await resolveArtifactInventoryEvidence(candidate, related, {
							operation: OPERATION,
							path: [side]
						});
						if (!owner.ok) return owner;
						linkedSources = collectArtifactInventorySourceEvidence([owner.value], related);
						return owner;
					}
				});
				return resolved.ok ? ok({
					evidence: resolved.value,
					sources: linkedSources
				}) : resolved;
			};
			const left = await resolveSide("left");
			if (!left.ok) return left;
			const right = await resolveSide("right");
			if (!right.ok) return err(right.error.retainArgumentObservation("left", left.value.evidence));
			return ok({
				left: left.value.evidence,
				right: right.value.evidence,
				sourceEvidence: [...indexEvidenceById([...left.value.sources, ...right.value.sources]).values()]
			});
		};
		artifactComparisonSourceEvidence = (sources) => collectArtifactInventorySourceEvidence(sources.sourceEvidence !== undefined ? [
			...sources.sourceEvidence,
			sources.left,
			sources.right
		] : [sources.left, sources.right], undefined);
		compareArtifactEvidence = ({ left, right }) => {
			let comparison;
			try {
				comparison = compareArtifacts(left, right);
			} catch (cause) {
				if (cause instanceof AnalysisError) return err(cause);
				throw cause;
			}
			const leftEvidenceIds = [left.evidence_id];
			const rightEvidenceIds = [right.evidence_id];
			return ok({
				comparison,
				evidence: createEvidence(unknownTarget("derived-from-linked-evidence"), ARTIFACT_COMPARISON_PROVIDER, {
					predicateType: "rea.artifact-comparison",
					operation: OPERATION,
					parameters: {
						left_evidence_ids: leftEvidenceIds,
						right_evidence_ids: rightEvidenceIds
					},
					result: comparison,
					confidence: "derived",
					authority: "analyst-inference",
					limitations: comparison.limitations,
					evidenceLinks: [...leftEvidenceIds, ...rightEvidenceIds]
				})
			});
		};
		artifactComparisonExecution = (sources) => {
			const compared = compareArtifactEvidence(sources);
			if (!compared.ok) return compared;
			const { left, right } = sources;
			const { comparison, evidence } = compared.value;
			return ok({
				evidence,
				sources: artifactComparisonSourceEvidence(sources),
				unknown: artifactUnknownInput(left, right, comparison, evidence.evidence_id)
			});
		};
		artifactUnknownInput = (left, right, comparison, comparisonEvidenceId) => {
			const { status } = comparison;
			if (status === "unchanged") return undefined;
			const sourceIds = [...new Set([left.evidence_id, right.evidence_id])];
			const contradictingIds = comparison.integrity_mismatch_evidence_ids ?? [];
			const contentContradictions = status === "changed" && left.evidence_id !== right.evidence_id ? [right.evidence_id] : [];
			const contradictions = contradictingIds.length > 0 ? contradictingIds : contentContradictions;
			return {
				question: `Artifact comparison is ${status} (comparison ${comparisonEvidenceId})`,
				severity: status === "unknown" || status === "truncated" ? "high" : "medium",
				domain: "artifact-comparison",
				supporting_evidence_ids: sourceIds.filter((id) => !contradictions.includes(id)),
				contradicting_evidence_ids: contradictions,
				required_authority: "shipped-artifact",
				required_confidence: "observed",
				required_environment: null,
				recommended_probes: [{
					operation: "inspect_artifact",
					rationale: "Inspect both artifacts and compare their complete graphs."
				}],
				relationships: []
			};
		};
	})))();
}

// dist/cli/artifactComparisonCommand.js
var artifactComparisonCommand_exports = /* @__PURE__ */ __exportAll({ registerArtifactComparisonCommand: () => registerArtifactComparisonCommand });
var registerArtifactComparisonCommand;
function init_artifactComparisonCommand() {
	return (init_artifactComparisonCommand = __esmMin((() => {
		init_ArtifactComparisonEvidence();
		init_resources();
		init_ArtifactPathInspection();
		init_sessionToolContracts();
		init_comparisonEvidenceIdentity();
		init_localPath();
		init_analysisEvidenceDelivery();
		init_contractCliDescription();
		init_contractDocumentCommand();
		init_finishAnalysisCommand();
		registerArtifactComparisonCommand = (cli, logger, environment) => registerContractDocumentCommand(cli, logger, contractNamed(SESSION_TOOL_CONTRACTS, "compare_artifacts"), {
			description: "Compare two artifact inventories, including FIT and legacy uImage firmware components, named as {left, right}: complete Evidence, {kind:\"evidence-file\",path,evidence_id?}, or {kind:\"path\",path} to inventory a file or directory in place. Pass --evidence_output to publish the comparison and both source inventories as a canonical bundle. A one-shot command retains no session Evidence for retained-evidence references.",
			document: "Inline workflow JSON or JSON file path",
			callerPaths: [["left", "path"], ["right", "path"]],
			cliOptions: { evidence_output: localPathStringSchema.optional().describe("Save comparison Evidence and both source inventories as a canonical bundle; never overwrites.") }
		}, async (document, { signal, operation, cliOptions }) => {
			const resources = new ArtifactResourceScope();
			let sourceEvidence = [];
			const result = await finishAnalysisCommand(async () => {
				const sources = await resolveArtifactComparisonSources(document, undefined, {
					signal,
					resources,
					inventoryPath: async (source, sourceSignal) => {
						const { createArtifactPathInspection } = await import("./composition__artifactSession-DIUUMufC.js");
						return inventoryArtifactPath(createArtifactPathInspection(environment), source, sourceSignal, retainedInArtifactScope(resources));
					}
				});
				if (!sources.ok) return sources;
				sourceEvidence = artifactComparisonSourceEvidence(sources.value);
				const compared = compareArtifactEvidence(sources.value);
				return compared.ok ? {
					ok: true,
					value: compared.value.evidence
				} : compared;
			}, resources, ARTIFACT_COMPARISON_PROVIDER.id, operation, signal);
			return publishCliAnalysisEvidence(result, {
				operation,
				signal,
				detail: "complete",
				evidenceOutput: cliOptions.evidence_output,
				sourceEvidence
			});
		});
	})))();
}

export { artifactComparisonCommand_exports, init_artifactComparisonCommand };