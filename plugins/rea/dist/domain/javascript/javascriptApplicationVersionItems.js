import { consumeCount, countValues, incrementCount } from "../valueCounts.js";
import { sameOrderedStrings, uniqueSorted } from "../canonicalOrdering.js";
import { appendToMapList } from "../appendToMapList.js";
import { absenceClaimable, canonicalJson } from "../comparisonSemantics.js";
import { digestCanonicalValue } from "../canonicalDigest.js";
import { compareUnicodeCodePoints } from "../unicodeCodePointOrder.js";
import { evidenceFileTarget } from "../evidence.js";
import { IPC_COVERAGE_LIMITED_PAIRING_BASIS } from "./javascriptApplicationGraphSchemas.js";
import { javaScriptFileOccurrenceSchema } from "./javascriptArtifactFiles.js";
import { applicationEndpointCorrespondence } from "./javascriptApplicationEndpointCorrespondence.js";
import { ipcReceiver, uniqueStringProperty, } from "./javascriptApplicationVersionKeys.js";
/** Classify matched, unmatched, and ambiguous nodes without inventing absence. */
export const classifyJavaScriptApplicationVersions = (matching, context) => {
    const pairByLeft = new Map();
    const pairByRight = new Map();
    for (const { left, right } of matching.pairs) {
        const pair = `pair:${left.node_id}:${right.node_id}`;
        pairByLeft.set(left.node_id, pair);
        pairByRight.set(right.node_id, pair);
    }
    const fullContext = {
        leftGraph: context.leftGraph,
        rightGraph: context.rightGraph,
        leftEvidenceId: context.leftEvidenceId,
        rightEvidenceId: context.rightEvidenceId,
        leftNativeEvidenceByDigest: indexNativeEvidence(context.leftNativeEvidence),
        rightNativeEvidenceByDigest: indexNativeEvidence(context.rightNativeEvidence),
        pairByLeft,
        pairByRight,
        leftIndex: indexComparisonGraph(context.leftGraph),
        rightIndex: indexComparisonGraph(context.rightGraph),
    };
    const leftItems = matching.unmatchedLeft.map((node) => unmatchedItem("left", node, matching, fullContext));
    const rightItems = matching.unmatchedRight.map((node) => unmatchedItem("right", node, matching, fullContext));
    return [
        ...matching.pairs.map((pair) => matchedItem(pair, fullContext)),
        ...leftItems,
        ...rightItems,
    ].sort((left, right) => compareUnicodeCodePoints(left.item_id, right.item_id));
};
const matchedItem = (pair, context) => {
    const { left, right, ...match } = pair;
    const relationships = compareRelationships(pair, context);
    const sourceAnalysisUncertain = hasUnexaminedSourceFile(left) || hasUnexaminedSourceFile(right);
    const dimensions = changedDimensions(pair, relationships, sourceAnalysisUncertain);
    const complete = graphsComplete(context);
    const ownEvidenceUncertain = ownPresenceUncertain(left) || ownPresenceUncertain(right);
    const endpointTargetUncertain = unresolvedEndpointTarget(left) || unresolvedEndpointTarget(right);
    const handlerSourceUncertain = unresolvedHandlerSource(pair);
    const receiverUncertain = unresolvedIpcReceiver(pair);
    const observedChange = !ownEvidenceUncertain &&
        (dimensions.includes("content") || dimensions.includes("properties"));
    // Coordinates remain comparison evidence; relocation alone is not a
    // content, property, or relationship change.
    const completeChange = !ownEvidenceUncertain &&
        !sourceAnalysisUncertain &&
        complete &&
        dimensions.some((dimension) => dimension !== "location");
    const status = ownEvidenceUncertain
        ? "unknown"
        : observedChange || completeChange
            ? "changed"
            : complete &&
                !relationships.unresolved &&
                !relationships.coverageLimited &&
                !endpointTargetUncertain &&
                !handlerSourceUncertain &&
                !receiverUncertain &&
                !sourceAnalysisUncertain
                ? "unchanged"
                : "unknown";
    const finalDimensions = ownEvidenceUncertain
        ? []
        : status === "unknown" && (!complete || sourceAnalysisUncertain)
            ? [...dimensions, "coverage"]
            : dimensions;
    const matchLimitation = MATCH_LIMITATION[match.basis];
    const semantic = {
        status,
        node_kind: left.kind,
        left_node_id: left.node_id,
        right_node_id: right.node_id,
        match: {
            status: "matched",
            ...match,
            candidate_left_node_ids: [],
            candidate_right_node_ids: [],
        },
        dimensions: finalDimensions,
        evidence_links: itemEvidenceLinks(left, right, context),
        limitations: [
            ...new Set([
                ...ownComparisonLimitations(left),
                ...ownComparisonLimitations(right),
            ]),
            ...(typeof matchLimitation === "string" ? [matchLimitation] : []),
        ],
    };
    if (sourceAnalysisUncertain)
        semantic.limitations.push("Source file analysis was not complete on both sides; retained file identity does not establish equality of unexamined facts.");
    if (handlerSourceUncertain)
        semantic.limitations.push(HANDLER_SOURCE_LIMITATION);
    if (receiverUncertain)
        semantic.limitations.push(IPC_RECEIVER_LIMITATION);
    if (status === "unknown" && !complete)
        semantic.limitations.push("Incomplete graph coverage prevents a complete node-level conclusion.");
    if (relationships.unresolved)
        semantic.limitations.push("Relationship target identity remains unresolved; equal node kinds do not establish cross-version alignment.");
    if (relationships.coverageLimited)
        semantic.limitations.push("Incomplete source coverage leaves some candidate relationships unconfirmed.");
    return itemWithId(semantic);
};
const unmatchedItem = (side, node, matching, context) => {
    const onLeft = side === "left";
    const left = { left_node_id: node.node_id, right_node_id: null };
    const right = { left_node_id: null, right_node_id: node.node_id };
    const candidatesForNode = onLeft
        ? matching.candidatesForLeft
        : matching.candidatesForRight;
    const [first, ...rest] = candidatesForNode.get(node.node_id) ?? [];
    const common = {
        node_kind: node.kind,
        evidence_links: itemEvidenceLinks(onLeft ? node : undefined, onLeft ? undefined : node, context),
    };
    if (first !== undefined) {
        const candidates = [first, ...rest];
        const empty = [];
        const ambiguous = {
            status: "ambiguous",
            basis: "none",
            confidence: "unknown",
        };
        return itemWithId({
            ...common,
            status: "unknown",
            ...(onLeft
                ? {
                    ...left,
                    match: {
                        ...ambiguous,
                        candidate_left_node_ids: empty,
                        candidate_right_node_ids: candidates,
                    },
                }
                : {
                    ...right,
                    match: {
                        ...ambiguous,
                        candidate_left_node_ids: candidates,
                        candidate_right_node_ids: empty,
                    },
                }),
            dimensions: ["availability"],
            limitations: [
                ...ownComparisonLimitations(node),
                AMBIGUOUS_MATCH_LIMITATION,
            ],
        });
    }
    const dimensions = [
        "availability",
    ];
    let absenceObserved = false;
    let limitation;
    if (!ownPresenceUncertain(node) && !unresolvedEndpointTarget(node)) {
        const endpointGap = oppositeEndpointUncertain(node, (onLeft ? context.rightIndex : context.leftIndex).unresolvedEndpointKinds);
        if (endpointGap)
            limitation = ENDPOINT_ABSENCE_LIMITATION;
        else if (absenceClaimable((onLeft ? context.rightGraph : context.leftGraph).coverage))
            absenceObserved = true;
        else {
            dimensions.push("coverage");
            limitation = INCOMPLETE_GRAPH_LIMITATION;
        }
    }
    const limitations = ownComparisonLimitations(node);
    if (limitation !== undefined)
        limitations.push(limitation);
    return itemWithId({
        ...common,
        ...(onLeft
            ? { status: absenceObserved ? "removed" : "unknown", ...left }
            : { status: absenceObserved ? "added" : "unknown", ...right }),
        match: unmatchedMatch(),
        dimensions,
        limitations,
    });
};
const unmatchedMatch = () => ({
    status: "unmatched",
    basis: "none",
    confidence: "unknown",
    candidate_left_node_ids: [],
    candidate_right_node_ids: [],
});
const AMBIGUOUS_MATCH_LIMITATION = "Multiple nodes share the same permitted match key; no cross-version pair was selected.";
const INCOMPLETE_GRAPH_LIMITATION = "The opposite graph is incomplete, so an unmatched node cannot be classified as added or removed.";
const ENDPOINT_TARGET_LIMITATION = "Endpoint target identity remains unresolved; any matched source site aligns retained syntax, not an established runtime destination.";
const ENDPOINT_ABSENCE_LIMITATION = "An unresolved endpoint of the same kind on the opposite side prevents proving this endpoint target absent.";
const HANDLER_SOURCE_LIMITATION = "The IPC registration matches, but the handler function's source was not recorded on both sides, so its equality remains unknown.";
/** Equal registrations do not establish equal handlers in an edited file. */
const unresolvedHandlerSource = ({ left, right, basis, }) => left.kind === "ipc-handler" &&
    basis !== "exact-node-identity" &&
    (contentIdentity(left) === null || contentIdentity(right) === null);
const IPC_RECEIVER_LIMITATION = "The window that owns this IPC registration is identified only by a source position, so whether both versions use the same window remains unknown.";
/** Only an unedited file keeps a window receiver's source position meaningful. */
const unresolvedIpcReceiver = ({ left, right, basis, }) => (left.kind === "ipc-handler" || left.kind === "ipc-channel") &&
    basis !== "exact-node-identity" &&
    [left, right].some(({ observations }) => observations.some(({ properties }) => ipcReceiver(properties) !== null));
const unresolvedEndpointTarget = (node) => node.kind === "endpoint" &&
    applicationEndpointCorrespondence(node).targetResolution !== "exact";
const oppositeEndpointUncertain = (node, kinds) => {
    if (node.kind !== "endpoint" || kinds.size === 0)
        return false;
    const { endpointKind } = applicationEndpointCorrespondence(node);
    return endpointKind === null || kinds.has(null) || kinds.has(endpointKind);
};
const ownPresenceUncertain = (node) => node.observations.every(({ evidence }) => evidence.state === "unknown" || evidence.state === "unavailable");
const ownComparisonLimitations = (node) => {
    const limitations = new Set();
    const endpointTargetUncertain = unresolvedEndpointTarget(node);
    if (endpointTargetUncertain)
        limitations.add(ENDPOINT_TARGET_LIMITATION);
    for (const { evidence } of node.observations)
        if (endpointTargetUncertain ||
            evidence.state === "unknown" ||
            evidence.state === "unavailable")
            for (const limitation of evidence.limitations)
                limitations.add(limitation);
    return [...limitations].sort(compareUnicodeCodePoints);
};
const changedDimensions = (pair, relationships, sourceAnalysisUncertain) => {
    const dimensions = [];
    const leftContent = contentIdentity(pair.left);
    const rightContent = contentIdentity(pair.right);
    if (leftContent !== null &&
        rightContent !== null &&
        leftContent !== rightContent)
        dimensions.push("content");
    if (!sameObservationValues(pair, ({ evidence: { location } }) => location.available ? location.value : location))
        dimensions.push("location");
    if (!sameObservationValues(pair, ({ label, properties, source_map_reference }) => ({
        label,
        properties: pair.left.kind === "ipc-handler" || pair.left.kind === "ipc-channel"
            ? ipcPropertyValues(properties)
            : comparisonPropertyValues(properties, sourceAnalysisUncertain),
        source_map_reference,
    })))
        dimensions.push("properties");
    if (relationships.different)
        dimensions.push("relationships");
    return dimensions;
};
const contentIdentity = (node) => {
    if (node.identity.strategy === "content-digest")
        return `content:${node.identity.sha256}`;
    if (node.kind === "javascript-module")
        return uniqueStringProperty(node, "source_sha256");
    if (node.kind === "ipc-handler")
        return uniqueStringProperty(node, "handler_source_sha256");
    if (node.kind === "source-module" &&
        node.identity.strategy === "source-map-original")
        return node.identity.source_sha256;
    return null;
};
const sameObservationValues = ({ left, right }, value) => {
    const keys = (node) => node.observations
        .map((observation) => canonicalJson(value(observation)))
        .sort(compareUnicodeCodePoints);
    return sameOrderedStrings(keys(left), keys(right));
};
const SOURCE_FILE_KINDS = new Set([
    "javascript",
    "html",
    "json",
    "package-json",
    "source-map",
]);
const hasUnexaminedSourceFile = (node) => node.observations.some(({ properties: values }) => typeof values.file_kind === "string" &&
    SOURCE_FILE_KINDS.has(values.file_kind) &&
    (values.text_status === "outside-analysis-scope" ||
        values.text_status === "invalid-utf8" ||
        (values.file_kind === "json" &&
            "json_parse_status" in values &&
            values.json_parse_status !== "included") ||
        (values.file_kind === "package-json" &&
            values.package_parse_status !== "included") ||
        (values.file_kind === "javascript" &&
            (("parse_status" in values && values.parse_status === null) ||
                values.parse_status === "failed" ||
                values.parse_status === "skipped" ||
                values.parse_status === "partial"))));
const UNCERTAIN_SOURCE_OMITTED_KEYS = new Set([
    "text_status",
    "parse_status",
    "analysis_coverage",
    "vendor_markers",
    "json_parse_status",
    "package_parse_status",
    "json_top_level_keys",
    "omitted_json_top_level_keys",
]);
/**
 * Source coordinates inside IPC facts are not property changes, and
 * `contentIdentity` compares the handler source, which older graphs lack. A
 * window receiver's position is its only identity; `unresolvedIpcReceiver`
 * keeps those pairs unknown.
 */
const ipcPropertyValues = (values) => ({
    ...values,
    handler_location: null,
    handler_source_sha256: null,
    invocation_location: null,
    receiver: ipcReceiver(values)?.kind ?? null,
});
const comparisonPropertyValues = (values, sourceAnalysisUncertain) => {
    const comparable = sourceAnalysisUncertain &&
        typeof values.file_kind === "string" &&
        SOURCE_FILE_KINDS.has(values.file_kind)
        ? Object.fromEntries(Object.entries(values).filter(([key]) => !UNCERTAIN_SOURCE_OMITTED_KEYS.has(key)))
        : values;
    const occurrence = javaScriptFileOccurrenceSchema.safeParse(comparable.file_occurrence);
    if (!occurrence.success)
        return comparable;
    // A containing artifact's digest locates this occurrence in one version;
    // sibling changes do not establish a change to this file's own facts.
    // Keep the occurrence's path and content digest comparable, and retain the
    // complete provenance record on the original observation.
    return {
        ...comparable,
        file_occurrence: {
            path: occurrence.data.path,
            sha256: occurrence.data.sha256,
        },
    };
};
const indexComparisonGraph = (graph) => {
    const nodeById = new Map();
    const unresolvedEndpointKinds = new Set();
    for (const node of graph.nodes) {
        nodeById.set(node.node_id, node);
        if (node.kind !== "endpoint")
            continue;
        const identity = applicationEndpointCorrespondence(node);
        if (identity.targetResolution !== "exact")
            unresolvedEndpointKinds.add(identity.endpointKind);
    }
    const adjacency = new Map();
    for (const edge of graph.edges) {
        const coverageLimited = edge.properties.pairing_basis === IPC_COVERAGE_LIMITED_PAIRING_BASIS;
        appendToMapList(adjacency, edge.source_node_id, {
            direction: "out",
            relation: edge.relation,
            neighborId: edge.target_node_id,
            coverageLimited,
        });
        if (edge.target_node_id !== edge.source_node_id)
            appendToMapList(adjacency, edge.target_node_id, {
                direction: "in",
                relation: edge.relation,
                neighborId: edge.source_node_id,
                coverageLimited,
            });
    }
    return { nodeById, adjacency, unresolvedEndpointKinds };
};
const compareRelationships = (pair, context) => {
    const left = relationshipFacts(pair.left, "left", context);
    const right = relationshipFacts(pair.right, "right", context);
    return {
        different: unexplainedRelationshipDifference(left.paired, right.paired) ||
            unexplainedRelationshipDifference(left.unpaired, right.unpaired),
        unresolved: left.unresolved || right.unresolved,
        coverageLimited: left.coverageLimited || right.coverageLimited,
    };
};
const exceedsPossibleCounterparts = ({ comparable }, other) => {
    const available = countValues(other.comparable);
    for (const key of other.possible)
        incrementCount(available, key);
    return comparable.some((key) => !consumeCount(available, key));
};
/** A candidate can explain a missing counterpart but cannot prove a change. */
const unexplainedRelationshipDifference = (left, right) => exceedsPossibleCounterparts(left, right) ||
    exceedsPossibleCounterparts(right, left);
const relationshipFacts = (node, side, context) => {
    const { nodeById, adjacency } = side === "left" ? context.leftIndex : context.rightIndex;
    const matches = side === "left" ? context.pairByLeft : context.pairByRight;
    const paired = { comparable: [], possible: [] };
    const unpaired = { comparable: [], possible: [] };
    let coverageLimited = false;
    for (const { direction, relation, neighborId, coverageLimited: candidate, } of adjacency.get(node.node_id) ?? []) {
        const mapped = matches.get(neighborId);
        if (candidate)
            coverageLimited = true;
        const bucket = mapped === undefined ? unpaired : paired;
        const neighbor = mapped === undefined
            ? (nodeById.get(neighborId)?.kind ?? "unknown")
            : mapped;
        bucket[candidate ? "possible" : "comparable"].push(`${direction}\0${relation}\0${neighbor}`);
    }
    return {
        paired,
        unpaired,
        unresolved: unpaired.comparable.length > 0 || unpaired.possible.length > 0,
        coverageLimited,
    };
};
const itemEvidenceLinks = (left, right, context) => uniqueSorted([
    context.leftEvidenceId,
    context.rightEvidenceId,
    ...nativeLinks(left, context.leftNativeEvidenceByDigest),
    ...nativeLinks(right, context.rightNativeEvidenceByDigest),
]);
const nativeLinks = (node, evidenceByDigest) => {
    const identity = node === undefined ? null : contentIdentity(node);
    if (identity === null)
        return [];
    const digest = identity.replace(/^content:/u, "");
    return evidenceByDigest.get(digest) ?? [];
};
const indexNativeEvidence = (evidence) => {
    const evidenceByDigest = new Map();
    for (const record of evidence) {
        const id = record.evidence_id;
        const digest = evidenceFileTarget(record)?.sha256;
        if (digest === undefined)
            continue;
        appendToMapList(evidenceByDigest, digest, id);
    }
    return evidenceByDigest;
};
const MATCH_LIMITATION = {
    "structural-fingerprint": "Structural fingerprint equality is rename-resistant inference; it is not byte identity or proof of semantic equivalence.",
    "source-map-identity": "Source-map original names identify a candidate source lineage; changed or unavailable source content remains explicit.",
    "semantic-key": "Semantic-key pairing is a deterministic inference and is never promoted to exact identity.",
};
const itemWithId = (semantic) => ({
    ...semantic,
    item_id: `javc_item_${digestCanonicalValue(semantic, "Application version item")}`,
});
const graphsComplete = (context) => absenceClaimable(context.leftGraph.coverage) &&
    absenceClaimable(context.rightGraph.coverage);
