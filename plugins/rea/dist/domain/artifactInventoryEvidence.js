import { isRecord } from "../kernel/isRecord.js";
import { appendToMapList } from "./appendToMapList.js";
import { sortByStringKey, uniqueSorted } from "./canonicalOrdering.js";
import { canBorrowParsedJsonSnapshot, isImmutableJsonSnapshot, freezeJsonSnapshot, immutableJsonSnapshotMember, } from "./immutableJson.js";
import { artifactInventoryResultSchema, artifactRootOccurrence, } from "./artifactGraph.js";
import { compareUnicodeCodePoints } from "./unicodeCodePointOrder.js";
import { canonicalJson } from "./comparisonSemantics.js";
import { artifactContradictionId, artifactEdgeId, artifactGraphDigest, artifactIdForContent, artifactIdForNode, artifactManifestId, occurrenceIdForLocation, } from "./artifactIdentity.js";
import { createEvidence, evidenceFileTarget, evidenceTargetIdentity, } from "./evidence.js";
import { ARTIFACT_GRAPH_PROVIDER } from "./investigationProviders.js";
import { unknownTarget } from "./targetIdentity.js";
import { z } from "zod";
import { EvidenceIntegrityError } from "./evidenceErrors.js";
import { readEvidence, safeParseEvidence } from "./evidenceValidation.js";
import { isUnsupportedEvidenceFormat } from "./evidenceFormat.js";
import { artifactInspectionResultSchema, } from "./artifactInspection.js";
/**
 * Whether every graph member is present and the producer declares complete
 * child coverage. A root whose children were not enumerated (a universal
 * Mach-O on a host without a slice adapter, for instance) lists every node it
 * observed and still declares `unknown` coverage: its counts match while its
 * inventory is incomplete, so both facts are required.
 */
export const declaresCompleteInventory = (inventory) => inventory.complete && inventory.coverage.status === "complete";
/** Whether all graph members are present and the producer reports full coverage. */
export const hasCompleteInventoryCoverage = (inventory, requiredScope) => declaresCompleteInventory(inventory) &&
    inventory.coverage.scope === requiredScope;
/** Expected failure while validating inventory facts without an Evidence carrier. */
export class ArtifactInventoryValidationError extends TypeError {
    constructor(message, options) {
        super(message, options);
        this.name = "ArtifactInventoryValidationError";
    }
}
/** Individually valid pages disagree about the selected inventory. */
class ArtifactInventoryCompositionError extends ArtifactInventoryValidationError {
}
/** Caller selected a carrier or page composition that cannot form an inventory. */
export class ArtifactInventoryCarrierError extends Error {
    index;
    constructor(message, index = undefined, options) {
        super(message, options);
        this.index = index;
        this.name = "ArtifactInventoryCarrierError";
    }
}
/** Count owned graph-array slots without copying or validating their contents. */
const physicalInventoryAllocation = (carriers) => {
    let nodeEntries = 0n;
    let records = BigInt(carriers.length);
    const page = (value) => {
        if (!isRecord(value))
            return;
        records += 1n;
        for (const key of [
            "nodes",
            "occurrences",
            "edges",
            "provenance",
            "integrity_contradictions",
            "limitations",
        ]) {
            const rows = value[key];
            if (!Array.isArray(rows))
                continue;
            records += BigInt(rows.length);
            if (key === "nodes")
                nodeEntries += BigInt(rows.length);
        }
    };
    for (const carrier of carriers) {
        if (!isRecord(carrier))
            continue;
        if (carrier.operation === "inventory_artifact")
            page(carrier.normalized_result);
        else if (carrier.operation === "inspect_artifact" &&
            isRecord(carrier.normalized_result)) {
            const steps = carrier.normalized_result.substeps;
            if (!Array.isArray(steps))
                continue;
            records += BigInt(steps.length);
            for (const key of [
                "observations",
                "hypotheses",
                "contradictions",
                "unexplored_branches",
                "next_probes",
                "limitations",
            ]) {
                const rows = carrier.normalized_result[key];
                if (Array.isArray(rows))
                    records += BigInt(rows.length);
            }
            for (const step of steps) {
                if (isRecord(step) && isRecord(step.evidence))
                    page(step.evidence.normalized_result);
            }
        }
    }
    return { nodeEntries, records };
};
/** Parse, merge, and verify inventory Evidence pages. */
export const parseArtifactInventoryEvidence = (input, options = {}) => {
    const carriers = Array.isArray(input) ? input : [input];
    if (carriers.length === 0)
        throw new ArtifactInventoryCarrierError("Artifact inventory requires at least one Evidence carrier");
    // Admission precedes Evidence copies, page validation, assembly maps and sorting.
    options.admitPhysicalInventory?.(physicalInventoryAllocation(carriers));
    const evidence = carriers.map((carrier) => {
        const parsed = readEvidence(carrier);
        if (!parsed.ok)
            throw parsed.error;
        return parsed.value;
    });
    try {
        const pageGroups = evidence.map((carrier, index) => {
            if (carrier.operation === "inventory_artifact")
                return [parseInventoryEvidencePage(carrier)];
            if (carrier.operation !== "inspect_artifact")
                throw new ArtifactInventoryCarrierError("Artifact inventory requires inventory_artifact or inspect_artifact Evidence", index);
            const { normalized_result, subject } = carrier;
            return withInventoryValidation(() => parseInspectionInventoryPayload(normalized_result, subject).pages);
        });
        if (pageGroups.length === 1)
            return { evidence, inventory: assembleInventoryResults(pageGroups[0]) };
        for (const pages of pageGroups)
            if (pages.length > 1)
                assembleInventoryResults(pages);
        try {
            return {
                evidence,
                inventory: assembleInventoryResults(pageGroups.flat()),
            };
        }
        catch (cause) {
            if (!(cause instanceof ArtifactInventoryCompositionError))
                throw cause;
            throw new ArtifactInventoryCarrierError(cause.message, undefined, {
                cause,
            });
        }
    }
    catch (cause) {
        if (cause instanceof ArtifactInventoryCarrierError)
            throw cause;
        if (!(cause instanceof ArtifactInventoryValidationError))
            throw cause;
        throw new EvidenceIntegrityError(cause.message, {
            cause,
            userMessage: cause.message,
        });
    }
};
const withInventoryValidation = (parse) => {
    try {
        return parse();
    }
    catch (cause) {
        if (!(cause instanceof z.ZodError))
            throw cause;
        throw new ArtifactInventoryValidationError(cause.message, { cause });
    }
};
/** Parse and authenticate an already-owned inspection payload and its pages. */
export const parseArtifactInspectionInventoryResult = (input, subject) => {
    const parsed = parseInspectionInventoryPayload(input, subject);
    return {
        inspection: parsed.inspection,
        inventory: assembleInventoryResults(parsed.pages),
        evidenceIds: parsed.evidenceIds,
    };
};
/** Shared owner boundary for full Evidence and already-authenticated parents. */
const parseInspectionInventoryPayload = (input, subject) => {
    const parsedInspection = artifactInspectionResultSchema.parse(input);
    const inspection = canBorrowParsedJsonSnapshot(input, parsedInspection)
        ? input
        : isImmutableJsonSnapshot(input)
            ? freezeJsonSnapshot(parsedInspection)
            : parsedInspection;
    const sealedSubsteps = immutableJsonSnapshotMember(inspection, "substeps");
    if (inspection.coverage.substeps_completed !== inspection.substeps.length)
        throw new ArtifactInventoryValidationError("Artifact inspection substep count does not match its coverage declaration");
    const pages = [];
    const evidenceIds = [];
    for (const [index, step] of inspection.substeps.entries()) {
        const sealedStep = immutableJsonSnapshotMember(sealedSubsteps, String(index));
        const sourceEvidence = immutableJsonSnapshotMember(sealedStep, "evidence") ?? step.evidence;
        // Carry only the seal. The Evidence parser must still authenticate the
        // nested record before the inspection's typed page can be reused.
        immutableJsonSnapshotMember(sourceEvidence, "normalized_result");
        const parsedEvidence = safeParseEvidence(sourceEvidence);
        if (!parsedEvidence.ok) {
            if (isUnsupportedEvidenceFormat(parsedEvidence.error))
                throw parsedEvidence.error;
            throw Object.assign(new z.ZodError(parsedEvidence.error.issues.map((issue) => ({
                ...issue,
                path: ["substeps", index, "evidence", ...issue.path],
            }))), { cause: parsedEvidence.error });
        }
        const evidence = parsedEvidence.value;
        if (step.evidence_id !== evidence.evidence_id)
            throw new ArtifactInventoryValidationError("Artifact inspection substep evidence ID does not match nested Evidence");
        pages.push(parseInventoryEvidencePage(evidence, step.evidence.normalized_result));
        evidenceIds.push(evidence.evidence_id);
    }
    const firstPage = pages[0];
    if (firstPage === undefined)
        throw new ArtifactInventoryValidationError("Artifact inspection requires inventory substeps");
    validateInspectionSubject(subject, inspection, firstPage);
    return { inspection, pages, evidenceIds };
};
/** Ensure the inspection declaration and carrier identify its inventory. */
const validateInspectionSubject = (subject, inspection, inventory) => {
    const { manifest } = inventory;
    if (inspection.subject.manifest_id !== manifest.manifest_id ||
        inspection.subject.root_artifact_id !== manifest.root_artifact_id ||
        inspection.subject.root_sha256 !== manifest.root_sha256 ||
        inspection.subject.root_format !== manifest.root_format)
        throw new ArtifactInventoryValidationError("Artifact inspection subject does not match its inventory manifest");
    if (!subjectMatchesInventoryRoot(subject, inventory))
        throw new ArtifactInventoryValidationError("Artifact inspection Evidence subject does not match its root manifest");
};
/** Validate one already authenticated parent payload with the same graph proofs. */
export const parseArtifactInventoryResult = (input, subject) => assembleInventoryResults([parseInventoryPage(input, subject)]);
/** Parse one already authenticated inventory result into its validated facts. */
const parseInventoryPage = (input, subject) => {
    const parsed = artifactInventoryResultSchema.parse(input);
    const inventory = canBorrowParsedJsonSnapshot(input, parsed)
        ? input
        : isImmutableJsonSnapshot(input)
            ? freezeJsonSnapshot(parsed)
            : parsed;
    return validateInventoryPage(inventory, subject);
};
/** Parse one authenticated inventory carrier into its validated owner facts. */
const parseInventoryEvidencePage = (evidence, inspectionPage) => {
    if (evidence.operation !== "inventory_artifact")
        throw new ArtifactInventoryValidationError("Artifact inventory page must be inventory_artifact Evidence");
    // The inspection schema parsed this exact page already. A detached or
    // normalized result needs its own inventory parse.
    return withInventoryValidation(() => inspectionPage !== undefined &&
        evidence.normalized_result === inspectionPage
        ? validateInventoryPage(inspectionPage, evidence.subject)
        : parseInventoryPage(evidence.normalized_result, evidence.subject));
};
/**
 * The subject an inventory root names when the caller selected `path`. A
 * directory with a complete tree digest is that directory; a partial walk
 * has no identity, so its subject is an explicit unknown rather than a
 * digest of only the members it reached. Every other root is the file with
 * the root's digest.
 */
export const artifactInventorySubject = (path, inventory) => {
    const { manifest, root_digest: tree } = inventory;
    if (tree === undefined)
        return {
            path,
            sha256: manifest.root_sha256,
            format: manifest.root_format,
        };
    return tree.status === "complete"
        ? {
            path,
            sha256: tree.sha256,
            format: "directory",
            tree: { algorithm: tree.algorithm, version: tree.version },
        }
        : unknownTarget("not-observed");
};
/** Seal the observed inventory for nested or partial Evidence delivery. */
export const createArtifactInventoryEvidence = (subject, parameters, inventory) => createEvidence(subject, ARTIFACT_GRAPH_PROVIDER, {
    operation: "inventory_artifact",
    parameters,
    result: freezeJsonSnapshot(inventory),
    rawResult: null,
    limitations: inventory.limitations,
    // The inventory already names every occurrence's logical path.
    locations: [],
}, { immutable: true });
/**
 * Whether a subject is the one `artifactInventorySubject` gives this root,
 * ignoring display facts and a file's selection or architecture.
 */
const subjectMatchesInventoryRoot = (subject, inventory) => {
    const { manifest, root_digest: tree } = inventory;
    if (tree !== undefined) {
        const identity = evidenceTargetIdentity({ subject });
        if (manifest.root_format !== "directory")
            return false;
        if (tree.status === "partial")
            return identity?.kind === "unknown" && identity.reason === "not-observed";
        return (identity?.kind === "directory" &&
            identity.algorithm === tree.algorithm &&
            identity.version === tree.version &&
            identity.sha256 === tree.sha256 &&
            tree.sha256 === manifest.root_sha256);
    }
    const target = evidenceFileTarget({ subject });
    return (target !== undefined &&
        target.sha256 === manifest.root_sha256 &&
        target.format === manifest.root_format);
};
/** Both inventory carriers require the same authenticated root identity. */
export const validateArtifactInventorySubject = (subject, inventory) => {
    if (!subjectMatchesInventoryRoot(subject, inventory))
        throw new ArtifactInventoryValidationError("Artifact inventory Evidence subject does not match its root digest");
};
const validateInventoryPage = (inventory, subject) => {
    validateArtifactInventorySubject(subject, inventory);
    const manifest = inventory.manifest;
    if (manifest.root_artifact_id !== artifactIdForContent(manifest.root_sha256))
        throw new ArtifactInventoryValidationError("Artifact root identity does not match its manifest digest");
    if (manifest.manifest_id !==
        artifactManifestId(manifest.root_artifact_id, manifest.graph_sha256))
        throw new ArtifactInventoryValidationError("Artifact manifest ID does not match its commitment");
    for (const occurrence of inventory.occurrences) {
        if (occurrence.logical_path !== ".")
            continue;
        if (occurrence.artifact_id !== manifest.root_artifact_id ||
            occurrence.artifact_format !== manifest.root_format ||
            occurrence.parent_occurrence_id !== null ||
            occurrence.entry_kind !==
                (manifest.root_format === "directory" ? "directory" : "file"))
            throw new ArtifactInventoryValidationError("Artifact root occurrence does not match its manifest representation");
        if (occurrence.occurrence_id !==
            occurrenceIdForLocation({
                rootArtifactId: manifest.root_artifact_id,
                logicalPath: ".",
                entryKind: occurrence.entry_kind,
            }))
            throw new ArtifactInventoryValidationError("Artifact occurrence ID does not match its identity");
    }
    assertUnique(inventory.nodes.map(({ artifact_id: id }) => id), "node ID");
    assertUnique(inventory.occurrences.map(({ occurrence_id: id }) => id), "occurrence ID");
    assertUnique(inventory.edges.map(({ edge_id: id }) => id), "edge ID");
    for (const node of inventory.nodes)
        if (node.artifact_id !== artifactIdForNode(node) &&
            // Evidence retained before virtual identities were domain-separated.
            !(node.content_state === "virtual" &&
                node.artifact_id === artifactIdForContent(node.sha256)))
            throw new ArtifactInventoryValidationError("Artifact node ID is not content-addressed");
    return inventory;
};
const assembleInventoryResults = (pages) => {
    const first = pages[0];
    if (first === undefined)
        throw new ArtifactInventoryValidationError("Artifact inventory requires Evidence pages");
    const manifestJson = canonicalJson(first.manifest, "Artifact inventory");
    const coverageJson = canonicalJson(first.coverage, "Artifact inventory coverage");
    const nodes = new Map();
    const occurrences = new Map();
    const edges = new Map();
    for (const page of pages) {
        if (canonicalJson(page.effective_limits ?? null, "Artifact reader policy") !==
            canonicalJson(first.effective_limits ?? null, "Artifact reader policy"))
            throw new ArtifactInventoryCompositionError("Artifact inventory pages do not share one accepted reader policy");
        if (canonicalJson(page.manifest, "Artifact inventory") !== manifestJson ||
            canonicalJson(page.root_digest ?? null, "Artifact root digest") !==
                canonicalJson(first.root_digest ?? null, "Artifact root digest"))
            throw new ArtifactInventoryCompositionError("Artifact inventory pages do not share one manifest");
        if (canonicalJson(page.coverage, "Artifact inventory coverage") !==
            coverageJson)
            throw new ArtifactInventoryCompositionError("Artifact inventory pages do not share one coverage declaration");
        if (canonicalJson(page.integrity_contradictions, "Artifact inventory") !==
            canonicalJson(first.integrity_contradictions, "Artifact inventory"))
            throw new ArtifactInventoryCompositionError("Artifact inventory pages do not share integrity contradictions");
        for (const node of page.nodes)
            mergeExact(nodes, node.artifact_id, node, "node");
        for (const occurrence of page.occurrences) {
            mergeExact(occurrences, occurrence.occurrence_id, occurrence, "occurrence");
        }
        for (const edge of page.edges)
            mergeExact(edges, edge.edge_id, edge, "edge");
    }
    const inventory = orderedInventory(first, pages, {
        nodes,
        occurrences,
        edges,
    });
    if (inventory.nodes.length > inventory.manifest.node_count ||
        inventory.occurrences.length > inventory.manifest.occurrence_count ||
        inventory.edges.length > inventory.manifest.edge_count)
        throw new ArtifactInventoryValidationError("Artifact inventory members exceed their manifest counts");
    for (const edge of inventory.edges) {
        const occurrence = occurrences.get(edge.occurrence_id);
        // Missing pages leave references unresolved, but a supplied occurrence
        // already provides every input to the edge's identity commitment.
        if (occurrence === undefined)
            continue;
        if (occurrence.artifact_id === null)
            throw new ArtifactInventoryValidationError("Artifact edge references a missing graph member");
        if (edge.edge_id !== artifactEdgeId(edge, occurrence))
            throw new ArtifactInventoryValidationError("Artifact edge ID does not match its identity");
    }
    if (inventory.complete)
        validateCompleteInventory(inventory, nodes, occurrences);
    return inventory;
};
const orderedInventory = (first, pages, values) => {
    const nodes = sortByStringKey([...values.nodes.values()], "artifact_id");
    const occurrences = orderOccurrences(first.manifest.root_artifact_id, [
        ...values.occurrences.values(),
    ]);
    const edges = sortByStringKey([...values.edges.values()], "edge_id");
    const limitations = uniqueSorted(pages.flatMap((page) => page.limitations));
    return {
        manifest: first.manifest,
        ...(first.root_digest === undefined
            ? {}
            : { rootDigest: first.root_digest }),
        ...(first.effective_limits === undefined
            ? {}
            : { effectiveLimits: first.effective_limits }),
        nodes,
        occurrences,
        edges,
        integrityContradictions: first.integrity_contradictions,
        limitations,
        coverage: first.coverage,
        complete: nodes.length === first.manifest.node_count &&
            occurrences.length === first.manifest.occurrence_count &&
            edges.length === first.manifest.edge_count,
    };
};
const orderOccurrences = (rootArtifactId, occurrences) => {
    const groups = new Map();
    for (const occurrence of occurrences) {
        appendToMapList(groups, occurrence.logical_path, occurrence);
    }
    return [...groups]
        .sort(([left], [right]) => compareUnicodeCodePoints(left, right))
        .flatMap(([path, group]) => {
        if (group.length < 2)
            return group;
        const ordinalById = new Map();
        const kinds = new Set(group.map(({ entry_kind }) => entry_kind));
        for (let ordinal = 0; ordinal < group.length; ordinal++) {
            // Entry kinds come from a fixed schema enum, so work stays linear in
            // the group size without changing or guessing producer identities.
            for (const entryKind of kinds)
                ordinalById.set(occurrenceIdForLocation({
                    rootArtifactId,
                    logicalPath: path,
                    entryKind,
                    ...(ordinal === 0 ? {} : { duplicateOrdinal: ordinal }),
                }), ordinal);
        }
        return group.sort((left, right) => (ordinalById.get(left.occurrence_id) ?? Number.MAX_SAFE_INTEGER) -
            (ordinalById.get(right.occurrence_id) ?? Number.MAX_SAFE_INTEGER) ||
            compareUnicodeCodePoints(left.occurrence_id, right.occurrence_id));
    });
};
const validateCompleteInventory = (inventory, nodes, occurrences) => {
    const rootNode = nodes.get(inventory.manifest.root_artifact_id);
    if (rootNode?.sha256 !== inventory.manifest.root_sha256)
        throw new ArtifactInventoryValidationError("Artifact root node does not match its manifest digest");
    if (artifactRootOccurrence(inventory) === undefined)
        throw new ArtifactInventoryValidationError("Artifact root occurrence does not match its manifest representation");
    const duplicateOrdinalByPath = new Map();
    for (const occurrence of inventory.occurrences) {
        const ordinal = duplicateOrdinalByPath.get(occurrence.logical_path) ?? 0;
        duplicateOrdinalByPath.set(occurrence.logical_path, ordinal + 1);
        validateOccurrence(occurrence, inventory, nodes, occurrences, ordinal);
    }
    for (const edge of inventory.edges)
        validateEdge(edge, nodes, occurrences);
    for (const contradiction of inventory.integrityContradictions) {
        if (!nodes.has(contradiction.parent_artifact_id) ||
            !occurrences.has(contradiction.occurrence_id))
            throw new ArtifactInventoryValidationError("Integrity contradiction references a missing graph member");
        const expectedId = artifactContradictionId({
            rootArtifactId: inventory.manifest.root_artifact_id,
            logicalPath: contradiction.logical_path,
            integrity: contradiction,
        });
        if (contradiction.contradiction_id !== expectedId)
            throw new ArtifactInventoryValidationError("Integrity contradiction ID does not match its identity");
    }
    const graphSha256 = artifactGraphDigest({
        nodes: inventory.nodes,
        occurrences: inventory.occurrences,
        edges: inventory.edges,
        contradictions: inventory.integrityContradictions,
    });
    if (graphSha256 !== inventory.manifest.graph_sha256)
        throw new ArtifactInventoryValidationError("Artifact graph commitment does not match its members");
};
const validateOccurrence = (occurrence, inventory, nodes, occurrences, duplicateOrdinal) => {
    if (occurrence.artifact_id !== null && !nodes.has(occurrence.artifact_id))
        throw new ArtifactInventoryValidationError("Artifact occurrence references a missing node");
    if (occurrence.parent_occurrence_id !== null &&
        !occurrences.has(occurrence.parent_occurrence_id))
        throw new ArtifactInventoryValidationError("Artifact occurrence references a missing parent");
    const expectedId = occurrenceIdForLocation({
        rootArtifactId: inventory.manifest.root_artifact_id,
        logicalPath: occurrence.logical_path,
        entryKind: occurrence.entry_kind,
        ...(duplicateOrdinal === 0 ? {} : { duplicateOrdinal }),
    });
    if (occurrence.occurrence_id !== expectedId)
        throw new ArtifactInventoryValidationError("Artifact occurrence ID does not match its identity");
};
const validateEdge = (edge, nodes, occurrences) => {
    const occurrence = occurrences.get(edge.occurrence_id);
    if (!nodes.has(edge.parent_artifact_id) ||
        occurrence?.artifact_id === null ||
        occurrence === undefined ||
        !nodes.has(occurrence.artifact_id))
        throw new ArtifactInventoryValidationError("Artifact edge references a missing graph member");
};
const mergeExact = (output, key, value, label) => {
    const previous = output.get(key);
    if (previous !== undefined &&
        canonicalJson(previous, "Artifact inventory") !==
            canonicalJson(value, "Artifact inventory"))
        throw new ArtifactInventoryCompositionError(`Artifact inventory has conflicting ${label} pages`);
    output.set(key, value);
};
const assertUnique = (values, label) => {
    if (new Set(values).size !== values.length)
        throw new ArtifactInventoryValidationError(`Artifact inventory contains a duplicate ${label}`);
};
