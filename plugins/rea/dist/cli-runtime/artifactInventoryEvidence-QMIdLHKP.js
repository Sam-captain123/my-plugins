import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { EvidenceIntegrityError, canBorrowParsedJsonSnapshot, compareUnicodeCodePoints, freezeJsonSnapshot, immutableJsonSnapshotMember, init_evidenceErrors, init_immutableJson, init_isRecord, init_unicodeCodePointOrder, isImmutableJsonSnapshot, isRecord } from "./cliOutput-BEhRRYpR.js";
import { appendToMapList, artifactContradictionId, artifactEdgeId, artifactGraphDigest, artifactIdForContent, artifactIdForNode, artifactManifestId, init_appendToMapList, init_artifactIdentity, occurrenceIdForLocation } from "./peSectionHeader-DEa34S86.js";
import { init_canonicalOrdering, sortByStringKey, uniqueSorted } from "./canonicalOrdering-CSAABkw8.js";
import { init_targetIdentity, unknownTarget } from "./targetIdentity-c6pV2Yxi.js";
import { createEvidence, evidenceFileTarget, evidenceTargetIdentity, init_evidence, init_evidenceFormat, isUnsupportedEvidenceFormat } from "./evidence-DV6bNxTV.js";
import { canonicalJson, init_comparisonSemantics } from "./comparisonSemantics-CMd-kmYw.js";
import { z } from "zod";
import { init_evidenceValidation, readEvidence, safeParseEvidence } from "./evidenceValidation-CLDEAv3k.js";
import { artifactInventoryResultSchema, artifactRootOccurrence, init_artifactGraph } from "./artifactGraph-DsGOn7X3.js";
import { ARTIFACT_GRAPH_PROVIDER, init_investigationProviders } from "./investigationProviders-DAFzRdfl.js";
import { artifactInspectionResultSchema, init_artifactInspection } from "./artifactInspection-DrzoVoaH.js";

// dist/domain/artifactInventoryEvidence.js
var declaresCompleteInventory, hasCompleteInventoryCoverage, ArtifactInventoryValidationError, ArtifactInventoryCompositionError, ArtifactInventoryCarrierError, physicalInventoryAllocation, parseArtifactInventoryEvidence, withInventoryValidation, parseArtifactInspectionInventoryResult, parseInspectionInventoryPayload, validateInspectionSubject, parseArtifactInventoryResult, parseInventoryPage, parseInventoryEvidencePage, artifactInventorySubject, createArtifactInventoryEvidence, subjectMatchesInventoryRoot, validateArtifactInventorySubject, validateInventoryPage, assembleInventoryResults, orderedInventory, orderOccurrences, validateCompleteInventory, validateOccurrence, validateEdge, mergeExact, assertUnique;
function init_artifactInventoryEvidence() {
	return (init_artifactInventoryEvidence = __esmMin((() => {
		init_isRecord();
		init_appendToMapList();
		init_canonicalOrdering();
		init_immutableJson();
		init_artifactGraph();
		init_unicodeCodePointOrder();
		init_comparisonSemantics();
		init_artifactIdentity();
		init_evidence();
		init_investigationProviders();
		init_targetIdentity();
		init_evidenceErrors();
		init_evidenceValidation();
		init_evidenceFormat();
		init_artifactInspection();
		declaresCompleteInventory = (inventory) => inventory.complete && inventory.coverage.status === "complete";
		hasCompleteInventoryCoverage = (inventory, requiredScope) => declaresCompleteInventory(inventory) && inventory.coverage.scope === requiredScope;
		ArtifactInventoryValidationError = class extends TypeError {
			constructor(message, options) {
				super(message, options);
				this.name = "ArtifactInventoryValidationError";
			}
		};
		ArtifactInventoryCompositionError = class extends ArtifactInventoryValidationError {};
		ArtifactInventoryCarrierError = class extends Error {
			index;
			constructor(message, index = undefined, options) {
				super(message, options);
				this.index = index;
				this.name = "ArtifactInventoryCarrierError";
			}
		};
		physicalInventoryAllocation = (carriers) => {
			let nodeEntries = 0n;
			let records = BigInt(carriers.length);
			const page = (value) => {
				if (!isRecord(value)) return;
				records += 1n;
				for (const key of [
					"nodes",
					"occurrences",
					"edges",
					"provenance",
					"integrity_contradictions",
					"limitations"
				]) {
					const rows = value[key];
					if (!Array.isArray(rows)) continue;
					records += BigInt(rows.length);
					if (key === "nodes") nodeEntries += BigInt(rows.length);
				}
			};
			for (const carrier of carriers) {
				if (!isRecord(carrier)) continue;
				if (carrier.operation === "inventory_artifact") page(carrier.normalized_result);
				else if (carrier.operation === "inspect_artifact" && isRecord(carrier.normalized_result)) {
					const steps = carrier.normalized_result.substeps;
					if (!Array.isArray(steps)) continue;
					records += BigInt(steps.length);
					for (const key of [
						"observations",
						"hypotheses",
						"contradictions",
						"unexplored_branches",
						"next_probes",
						"limitations"
					]) {
						const rows = carrier.normalized_result[key];
						if (Array.isArray(rows)) records += BigInt(rows.length);
					}
					for (const step of steps) {
						if (isRecord(step) && isRecord(step.evidence)) page(step.evidence.normalized_result);
					}
				}
			}
			return {
				nodeEntries,
				records
			};
		};
		parseArtifactInventoryEvidence = (input, options = {}) => {
			const carriers = Array.isArray(input) ? input : [input];
			if (carriers.length === 0) throw new ArtifactInventoryCarrierError("Artifact inventory requires at least one Evidence carrier");
			options.admitPhysicalInventory?.(physicalInventoryAllocation(carriers));
			const evidence = carriers.map((carrier) => {
				const parsed = readEvidence(carrier);
				if (!parsed.ok) throw parsed.error;
				return parsed.value;
			});
			try {
				const pageGroups = evidence.map((carrier, index) => {
					if (carrier.operation === "inventory_artifact") return [parseInventoryEvidencePage(carrier)];
					if (carrier.operation !== "inspect_artifact") throw new ArtifactInventoryCarrierError("Artifact inventory requires inventory_artifact or inspect_artifact Evidence", index);
					const { normalized_result, subject } = carrier;
					return withInventoryValidation(() => parseInspectionInventoryPayload(normalized_result, subject).pages);
				});
				if (pageGroups.length === 1) return {
					evidence,
					inventory: assembleInventoryResults(pageGroups[0])
				};
				for (const pages of pageGroups) if (pages.length > 1) assembleInventoryResults(pages);
				try {
					return {
						evidence,
						inventory: assembleInventoryResults(pageGroups.flat())
					};
				} catch (cause) {
					if (!(cause instanceof ArtifactInventoryCompositionError)) throw cause;
					throw new ArtifactInventoryCarrierError(cause.message, undefined, { cause });
				}
			} catch (cause) {
				if (cause instanceof ArtifactInventoryCarrierError) throw cause;
				if (!(cause instanceof ArtifactInventoryValidationError)) throw cause;
				throw new EvidenceIntegrityError(cause.message, {
					cause,
					userMessage: cause.message
				});
			}
		};
		withInventoryValidation = (parse) => {
			try {
				return parse();
			} catch (cause) {
				if (!(cause instanceof z.ZodError)) throw cause;
				throw new ArtifactInventoryValidationError(cause.message, { cause });
			}
		};
		parseArtifactInspectionInventoryResult = (input, subject) => {
			const parsed = parseInspectionInventoryPayload(input, subject);
			return {
				inspection: parsed.inspection,
				inventory: assembleInventoryResults(parsed.pages),
				evidenceIds: parsed.evidenceIds
			};
		};
		parseInspectionInventoryPayload = (input, subject) => {
			const parsedInspection = artifactInspectionResultSchema.parse(input);
			const inspection = canBorrowParsedJsonSnapshot(input, parsedInspection) ? input : isImmutableJsonSnapshot(input) ? freezeJsonSnapshot(parsedInspection) : parsedInspection;
			const sealedSubsteps = immutableJsonSnapshotMember(inspection, "substeps");
			if (inspection.coverage.substeps_completed !== inspection.substeps.length) throw new ArtifactInventoryValidationError("Artifact inspection substep count does not match its coverage declaration");
			const pages = [];
			const evidenceIds = [];
			for (const [index, step] of inspection.substeps.entries()) {
				const sealedStep = immutableJsonSnapshotMember(sealedSubsteps, String(index));
				const sourceEvidence = immutableJsonSnapshotMember(sealedStep, "evidence") ?? step.evidence;
				immutableJsonSnapshotMember(sourceEvidence, "normalized_result");
				const parsedEvidence = safeParseEvidence(sourceEvidence);
				if (!parsedEvidence.ok) {
					if (isUnsupportedEvidenceFormat(parsedEvidence.error)) throw parsedEvidence.error;
					throw Object.assign(new z.ZodError(parsedEvidence.error.issues.map((issue) => ({
						...issue,
						path: [
							"substeps",
							index,
							"evidence",
							...issue.path
						]
					}))), { cause: parsedEvidence.error });
				}
				const evidence = parsedEvidence.value;
				if (step.evidence_id !== evidence.evidence_id) throw new ArtifactInventoryValidationError("Artifact inspection substep evidence ID does not match nested Evidence");
				pages.push(parseInventoryEvidencePage(evidence, step.evidence.normalized_result));
				evidenceIds.push(evidence.evidence_id);
			}
			const firstPage = pages[0];
			if (firstPage === undefined) throw new ArtifactInventoryValidationError("Artifact inspection requires inventory substeps");
			validateInspectionSubject(subject, inspection, firstPage);
			return {
				inspection,
				pages,
				evidenceIds
			};
		};
		validateInspectionSubject = (subject, inspection, inventory) => {
			const { manifest } = inventory;
			if (inspection.subject.manifest_id !== manifest.manifest_id || inspection.subject.root_artifact_id !== manifest.root_artifact_id || inspection.subject.root_sha256 !== manifest.root_sha256 || inspection.subject.root_format !== manifest.root_format) throw new ArtifactInventoryValidationError("Artifact inspection subject does not match its inventory manifest");
			if (!subjectMatchesInventoryRoot(subject, inventory)) throw new ArtifactInventoryValidationError("Artifact inspection Evidence subject does not match its root manifest");
		};
		parseArtifactInventoryResult = (input, subject) => assembleInventoryResults([parseInventoryPage(input, subject)]);
		parseInventoryPage = (input, subject) => {
			const parsed = artifactInventoryResultSchema.parse(input);
			const inventory = canBorrowParsedJsonSnapshot(input, parsed) ? input : isImmutableJsonSnapshot(input) ? freezeJsonSnapshot(parsed) : parsed;
			return validateInventoryPage(inventory, subject);
		};
		parseInventoryEvidencePage = (evidence, inspectionPage) => {
			if (evidence.operation !== "inventory_artifact") throw new ArtifactInventoryValidationError("Artifact inventory page must be inventory_artifact Evidence");
			return withInventoryValidation(() => inspectionPage !== undefined && evidence.normalized_result === inspectionPage ? validateInventoryPage(inspectionPage, evidence.subject) : parseInventoryPage(evidence.normalized_result, evidence.subject));
		};
		artifactInventorySubject = (path, inventory) => {
			const { manifest, root_digest: tree } = inventory;
			if (tree === undefined) return {
				path,
				sha256: manifest.root_sha256,
				format: manifest.root_format
			};
			return tree.status === "complete" ? {
				path,
				sha256: tree.sha256,
				format: "directory",
				tree: {
					algorithm: tree.algorithm,
					version: tree.version
				}
			} : unknownTarget("not-observed");
		};
		createArtifactInventoryEvidence = (subject, parameters, inventory) => createEvidence(subject, ARTIFACT_GRAPH_PROVIDER, {
			operation: "inventory_artifact",
			parameters,
			result: freezeJsonSnapshot(inventory),
			rawResult: null,
			limitations: inventory.limitations,
			locations: []
		}, { immutable: true });
		subjectMatchesInventoryRoot = (subject, inventory) => {
			const { manifest, root_digest: tree } = inventory;
			if (tree !== undefined) {
				const identity = evidenceTargetIdentity({ subject });
				if (manifest.root_format !== "directory") return false;
				if (tree.status === "partial") return identity?.kind === "unknown" && identity.reason === "not-observed";
				return identity?.kind === "directory" && identity.algorithm === tree.algorithm && identity.version === tree.version && identity.sha256 === tree.sha256 && tree.sha256 === manifest.root_sha256;
			}
			const target = evidenceFileTarget({ subject });
			return target !== undefined && target.sha256 === manifest.root_sha256 && target.format === manifest.root_format;
		};
		validateArtifactInventorySubject = (subject, inventory) => {
			if (!subjectMatchesInventoryRoot(subject, inventory)) throw new ArtifactInventoryValidationError("Artifact inventory Evidence subject does not match its root digest");
		};
		validateInventoryPage = (inventory, subject) => {
			validateArtifactInventorySubject(subject, inventory);
			const manifest = inventory.manifest;
			if (manifest.root_artifact_id !== artifactIdForContent(manifest.root_sha256)) throw new ArtifactInventoryValidationError("Artifact root identity does not match its manifest digest");
			if (manifest.manifest_id !== artifactManifestId(manifest.root_artifact_id, manifest.graph_sha256)) throw new ArtifactInventoryValidationError("Artifact manifest ID does not match its commitment");
			for (const occurrence of inventory.occurrences) {
				if (occurrence.logical_path !== ".") continue;
				if (occurrence.artifact_id !== manifest.root_artifact_id || occurrence.artifact_format !== manifest.root_format || occurrence.parent_occurrence_id !== null || occurrence.entry_kind !== (manifest.root_format === "directory" ? "directory" : "file")) throw new ArtifactInventoryValidationError("Artifact root occurrence does not match its manifest representation");
				if (occurrence.occurrence_id !== occurrenceIdForLocation({
					rootArtifactId: manifest.root_artifact_id,
					logicalPath: ".",
					entryKind: occurrence.entry_kind
				})) throw new ArtifactInventoryValidationError("Artifact occurrence ID does not match its identity");
			}
			assertUnique(inventory.nodes.map(({ artifact_id: id }) => id), "node ID");
			assertUnique(inventory.occurrences.map(({ occurrence_id: id }) => id), "occurrence ID");
			assertUnique(inventory.edges.map(({ edge_id: id }) => id), "edge ID");
			for (const node of inventory.nodes) if (node.artifact_id !== artifactIdForNode(node) && !(node.content_state === "virtual" && node.artifact_id === artifactIdForContent(node.sha256))) throw new ArtifactInventoryValidationError("Artifact node ID is not content-addressed");
			return inventory;
		};
		assembleInventoryResults = (pages) => {
			const first = pages[0];
			if (first === undefined) throw new ArtifactInventoryValidationError("Artifact inventory requires Evidence pages");
			const manifestJson = canonicalJson(first.manifest, "Artifact inventory");
			const coverageJson = canonicalJson(first.coverage, "Artifact inventory coverage");
			const nodes = new Map();
			const occurrences = new Map();
			const edges = new Map();
			for (const page of pages) {
				if (canonicalJson(page.effective_limits ?? null, "Artifact reader policy") !== canonicalJson(first.effective_limits ?? null, "Artifact reader policy")) throw new ArtifactInventoryCompositionError("Artifact inventory pages do not share one accepted reader policy");
				if (canonicalJson(page.manifest, "Artifact inventory") !== manifestJson || canonicalJson(page.root_digest ?? null, "Artifact root digest") !== canonicalJson(first.root_digest ?? null, "Artifact root digest")) throw new ArtifactInventoryCompositionError("Artifact inventory pages do not share one manifest");
				if (canonicalJson(page.coverage, "Artifact inventory coverage") !== coverageJson) throw new ArtifactInventoryCompositionError("Artifact inventory pages do not share one coverage declaration");
				if (canonicalJson(page.integrity_contradictions, "Artifact inventory") !== canonicalJson(first.integrity_contradictions, "Artifact inventory")) throw new ArtifactInventoryCompositionError("Artifact inventory pages do not share integrity contradictions");
				for (const node of page.nodes) mergeExact(nodes, node.artifact_id, node, "node");
				for (const occurrence of page.occurrences) {
					mergeExact(occurrences, occurrence.occurrence_id, occurrence, "occurrence");
				}
				for (const edge of page.edges) mergeExact(edges, edge.edge_id, edge, "edge");
			}
			const inventory = orderedInventory(first, pages, {
				nodes,
				occurrences,
				edges
			});
			if (inventory.nodes.length > inventory.manifest.node_count || inventory.occurrences.length > inventory.manifest.occurrence_count || inventory.edges.length > inventory.manifest.edge_count) throw new ArtifactInventoryValidationError("Artifact inventory members exceed their manifest counts");
			for (const edge of inventory.edges) {
				const occurrence = occurrences.get(edge.occurrence_id);
				if (occurrence === undefined) continue;
				if (occurrence.artifact_id === null) throw new ArtifactInventoryValidationError("Artifact edge references a missing graph member");
				if (edge.edge_id !== artifactEdgeId(edge, occurrence)) throw new ArtifactInventoryValidationError("Artifact edge ID does not match its identity");
			}
			if (inventory.complete) validateCompleteInventory(inventory, nodes, occurrences);
			return inventory;
		};
		orderedInventory = (first, pages, values) => {
			const nodes = sortByStringKey([...values.nodes.values()], "artifact_id");
			const occurrences = orderOccurrences(first.manifest.root_artifact_id, [...values.occurrences.values()]);
			const edges = sortByStringKey([...values.edges.values()], "edge_id");
			const limitations = uniqueSorted(pages.flatMap((page) => page.limitations));
			return {
				manifest: first.manifest,
				...first.root_digest === undefined ? {} : { rootDigest: first.root_digest },
				...first.effective_limits === undefined ? {} : { effectiveLimits: first.effective_limits },
				nodes,
				occurrences,
				edges,
				integrityContradictions: first.integrity_contradictions,
				limitations,
				coverage: first.coverage,
				complete: nodes.length === first.manifest.node_count && occurrences.length === first.manifest.occurrence_count && edges.length === first.manifest.edge_count
			};
		};
		orderOccurrences = (rootArtifactId, occurrences) => {
			const groups = new Map();
			for (const occurrence of occurrences) {
				appendToMapList(groups, occurrence.logical_path, occurrence);
			}
			return [...groups].sort(([left], [right]) => compareUnicodeCodePoints(left, right)).flatMap(([path, group]) => {
				if (group.length < 2) return group;
				const ordinalById = new Map();
				const kinds = new Set(group.map(({ entry_kind }) => entry_kind));
				for (let ordinal = 0; ordinal < group.length; ordinal++) {
					for (const entryKind of kinds) ordinalById.set(occurrenceIdForLocation({
						rootArtifactId,
						logicalPath: path,
						entryKind,
						...ordinal === 0 ? {} : { duplicateOrdinal: ordinal }
					}), ordinal);
				}
				return group.sort((left, right) => (ordinalById.get(left.occurrence_id) ?? Number.MAX_SAFE_INTEGER) - (ordinalById.get(right.occurrence_id) ?? Number.MAX_SAFE_INTEGER) || compareUnicodeCodePoints(left.occurrence_id, right.occurrence_id));
			});
		};
		validateCompleteInventory = (inventory, nodes, occurrences) => {
			const rootNode = nodes.get(inventory.manifest.root_artifact_id);
			if (rootNode?.sha256 !== inventory.manifest.root_sha256) throw new ArtifactInventoryValidationError("Artifact root node does not match its manifest digest");
			if (artifactRootOccurrence(inventory) === undefined) throw new ArtifactInventoryValidationError("Artifact root occurrence does not match its manifest representation");
			const duplicateOrdinalByPath = new Map();
			for (const occurrence of inventory.occurrences) {
				const ordinal = duplicateOrdinalByPath.get(occurrence.logical_path) ?? 0;
				duplicateOrdinalByPath.set(occurrence.logical_path, ordinal + 1);
				validateOccurrence(occurrence, inventory, nodes, occurrences, ordinal);
			}
			for (const edge of inventory.edges) validateEdge(edge, nodes, occurrences);
			for (const contradiction of inventory.integrityContradictions) {
				if (!nodes.has(contradiction.parent_artifact_id) || !occurrences.has(contradiction.occurrence_id)) throw new ArtifactInventoryValidationError("Integrity contradiction references a missing graph member");
				const expectedId = artifactContradictionId({
					rootArtifactId: inventory.manifest.root_artifact_id,
					logicalPath: contradiction.logical_path,
					integrity: contradiction
				});
				if (contradiction.contradiction_id !== expectedId) throw new ArtifactInventoryValidationError("Integrity contradiction ID does not match its identity");
			}
			const graphSha256 = artifactGraphDigest({
				nodes: inventory.nodes,
				occurrences: inventory.occurrences,
				edges: inventory.edges,
				contradictions: inventory.integrityContradictions
			});
			if (graphSha256 !== inventory.manifest.graph_sha256) throw new ArtifactInventoryValidationError("Artifact graph commitment does not match its members");
		};
		validateOccurrence = (occurrence, inventory, nodes, occurrences, duplicateOrdinal) => {
			if (occurrence.artifact_id !== null && !nodes.has(occurrence.artifact_id)) throw new ArtifactInventoryValidationError("Artifact occurrence references a missing node");
			if (occurrence.parent_occurrence_id !== null && !occurrences.has(occurrence.parent_occurrence_id)) throw new ArtifactInventoryValidationError("Artifact occurrence references a missing parent");
			const expectedId = occurrenceIdForLocation({
				rootArtifactId: inventory.manifest.root_artifact_id,
				logicalPath: occurrence.logical_path,
				entryKind: occurrence.entry_kind,
				...duplicateOrdinal === 0 ? {} : { duplicateOrdinal }
			});
			if (occurrence.occurrence_id !== expectedId) throw new ArtifactInventoryValidationError("Artifact occurrence ID does not match its identity");
		};
		validateEdge = (edge, nodes, occurrences) => {
			const occurrence = occurrences.get(edge.occurrence_id);
			if (!nodes.has(edge.parent_artifact_id) || occurrence?.artifact_id === null || occurrence === undefined || !nodes.has(occurrence.artifact_id)) throw new ArtifactInventoryValidationError("Artifact edge references a missing graph member");
		};
		mergeExact = (output, key, value, label) => {
			const previous = output.get(key);
			if (previous !== undefined && canonicalJson(previous, "Artifact inventory") !== canonicalJson(value, "Artifact inventory")) throw new ArtifactInventoryCompositionError(`Artifact inventory has conflicting ${label} pages`);
			output.set(key, value);
		};
		assertUnique = (values, label) => {
			if (new Set(values).size !== values.length) throw new ArtifactInventoryValidationError(`Artifact inventory contains a duplicate ${label}`);
		};
	})))();
}

export { ArtifactInventoryCarrierError, ArtifactInventoryValidationError, artifactInventorySubject, createArtifactInventoryEvidence, declaresCompleteInventory, hasCompleteInventoryCoverage, init_artifactInventoryEvidence, parseArtifactInspectionInventoryResult, parseArtifactInventoryEvidence, parseArtifactInventoryResult, validateArtifactInventorySubject };