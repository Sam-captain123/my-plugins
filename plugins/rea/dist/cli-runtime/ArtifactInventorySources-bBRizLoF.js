import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { AnalysisInputError, EvidenceIntegrityError, EvidenceReferenceError, init_analysisErrorCore, init_evidenceErrors } from "./cliOutput-BEhRRYpR.js";
import { err, init_result, ok } from "./cliBuiltinArguments-0yBMiUKC.js";
import { init_targetIdentity, sameTargetIdentity } from "./targetIdentity-c6pV2Yxi.js";
import { RECREATE_EVIDENCE_GUIDANCE, evidenceSubjectTarget, evidenceTargetIdentity, indexEvidenceById, init_evidence, init_evidenceFormat, rebindEvidenceToTargetPath } from "./evidence-DV6bNxTV.js";
import { artifactInventorySummaryViewResultSchema, init_artifactInventorySummarySchema } from "./artifactExtractionSummarySchemas-CE4JzwkE.js";
import { init_evidenceValidation, readEvidence } from "./evidenceValidation-CLDEAv3k.js";
import { init_artifactInspection, readArtifactInspectionSources } from "./artifactInspection-DrzoVoaH.js";
import { init_EvidenceInputResolver, resolveEvidenceInput } from "./EvidenceInputResolver-C9c3Yt3b.js";

// dist/application/artifacts/ArtifactInventorySources.js
var authenticateInventorySource, resolveArtifactInventoryEvidence, collectArtifactInventorySourceEvidence, resolveCompleteArtifactInventory, summaryPresentation, mismatch;
function init_ArtifactInventorySources() {
	return (init_ArtifactInventorySources = __esmMin((() => {
		init_EvidenceInputResolver();
		init_analysisErrorCore();
		init_artifactInventorySummarySchema();
		init_artifactInspection();
		init_evidenceErrors();
		init_evidence();
		init_evidenceValidation();
		init_evidenceFormat();
		init_result();
		init_targetIdentity();
		authenticateInventorySource = (input, lookup) => {
			const selected = resolveEvidenceInput(input, lookup);
			return selected.ok ? readEvidence(selected.value) : selected;
		};
		resolveArtifactInventoryEvidence = async (input, lookup, context) => {
			const source = authenticateInventorySource(input, lookup);
			const resolved = source.ok ? await resolveCompleteArtifactInventory(source.value, lookup, context) : source;
			return resolved.ok ? resolved : err(resolved.error.retainDiagnostics({ input_path: [...context.path] }));
		};
		collectArtifactInventorySourceEvidence = (roots, lookup) => {
			const known = indexEvidenceById(roots);
			const visited = new Set();
			const collected = [];
			const frameFor = (record) => {
				visited.add(record.evidence_id);
				const embedded = record.operation === "inspect_artifact" ? readArtifactInspectionSources(record.normalized_result) : undefined;
				return {
					record,
					links: record.evidence_links.values(),
					embeddedById: embedded !== undefined && embedded.ok ? indexEvidenceById(embedded.value) : undefined
				};
			};
			for (const root of roots) {
				if (visited.has(root.evidence_id)) continue;
				const stack = [frameFor(root)];
				for (let frame = stack.at(-1); frame !== undefined; frame = stack.at(-1)) {
					const link = frame.links.next();
					if (link.done) {
						collected.push(frame.record);
						stack.pop();
						continue;
					}
					const linkId = link.value;
					if (visited.has(linkId)) continue;
					const linked = lookup?.(linkId) ?? known.get(linkId) ?? frame.embeddedById?.get(linkId);
					if (linked !== undefined && linked.evidence_id === linkId) stack.push(frameFor(linked));
				}
			}
			return collected;
		};
		resolveCompleteArtifactInventory = async (evidence, evidenceById, { operation, path }) => {
			if (evidence.operation !== "inspect_analysis_view") return ok(evidence);
			const summary = artifactInventorySummaryViewResultSchema.safeParse(evidence.normalized_result);
			if (!summary.success) return err(new AnalysisInputError(operation, undefined, [{
				path: [...path],
				reason: "invalid_value",
				message: "Supply artifact inventory Evidence or its inspect_analysis_view summary."
			}]));
			const parentId = summary.data.parent_evidence_id;
			const parent = evidenceById?.(parentId);
			if (parent === undefined) return err(new EvidenceReferenceError(parentId, "missing", {
				expected: "retained complete artifact inventory Evidence",
				actual: null
			}));
			const authenticated = authenticateInventorySource({
				kind: "retained-evidence",
				evidence_id: parentId
			}, () => parent);
			if (!authenticated.ok) return authenticated;
			const owner = authenticated.value;
			const presentation = summaryPresentation(evidence, owner, summary.data);
			if (presentation === undefined) return mismatch();
			const { inspectAnalysisViewValidated } = await import("./application__analysisView__AnalysisViewService-Drqkfcym.js");
			const reprojected = inspectAnalysisViewValidated({
				source: {
					kind: "retained-evidence",
					evidence_id: parentId
				},
				view: { kind: "summary" }
			}, (evidenceId) => evidenceId === parentId ? presentation : undefined);
			if (!reprojected.ok) return reprojected;
			if (reprojected.value.evidence_id !== evidence.evidence_id) return mismatch();
			return ok(owner);
		};
		summaryPresentation = (summary, owner, view) => {
			const ownerIdentity = evidenceTargetIdentity(owner);
			if (ownerIdentity?.kind === "unknown") return owner;
			const identity = evidenceTargetIdentity(summary);
			const target = evidenceSubjectTarget(summary.subject);
			if (identity === null || ownerIdentity === null || target === undefined || !sameTargetIdentity(identity, ownerIdentity)) return undefined;
			const { name: _name, ...aliasTarget } = target;
			return rebindEvidenceToTargetPath(owner, {
				...aliasTarget,
				path: view.artifact.path
			});
		};
		mismatch = () => err(new EvidenceIntegrityError(`Artifact summary does not match its retained parent inventory. A summary from an earlier Evidence format no longer matches. ${RECREATE_EVIDENCE_GUIDANCE}`));
	})))();
}

export { collectArtifactInventorySourceEvidence, init_ArtifactInventorySources, resolveArtifactInventoryEvidence };