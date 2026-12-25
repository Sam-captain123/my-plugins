import { createJavaScriptApplicationGraph, mergeJavaScriptApplicationNodes, } from "./javascriptApplicationGraph.js";
import { joinCoverageStatus } from "../coverage.js";
import { known, knownOrNull, sumKnownCounts, unknownBecause, } from "../known.js";
import { applicationCoverageKnowledge } from "./javascriptApplicationEvidenceSchemas.js";
import { sortByStringKey, uniqueSorted, uniqueSortedBy, } from "../canonicalOrdering.js";
/**
 * The one reading of reconciliation input coverage. Bounded captures report
 * only known gaps; a static graph whose producer could not tell or could not
 * run makes the inputs unknown, which wins over a known truncation.
 * `truncated` keeps a known input truncation even when the status is unknown.
 */
export const reconciliationInputCoverage = (input) => {
    const coverage = joinCoverageStatus([
        "complete",
        ...input.layers.map(({ graph }) => applicationCoverageKnowledge(graph.coverage.status)),
        ...input.captures.map(({ inspection }) => inspection.completeness.status === "complete_within_window"
            ? "complete"
            : "partial"),
    ]);
    const truncated = input.layers.some(({ graph }) => graph.coverage.truncated) ||
        input.captures.some(({ inspection }) => inspection.completeness.conditions.includes("truncated"));
    return {
        status: coverage === "unknown" ? "unknown" : truncated ? "truncated" : coverage,
        truncated,
    };
};
/** Merge source graphs, runtime nodes, and inferred mappings into one valid JAG. */
export const buildReconciledApplicationGraph = (input) => {
    const merged = mergeJavaScriptApplicationNodes([
        ...input.layers.flatMap(({ graph }) => graph.nodes),
        ...input.runtime.nodes,
    ]);
    const allEdges = [
        ...input.layers.flatMap(({ graph }) => graph.edges),
        ...input.runtime.edges,
        ...input.reconciliationEdges,
    ];
    const content = projectGraphContent(input, merged, allEdges);
    const facts = graphCoverageFacts(input);
    const graph = createJavaScriptApplicationGraph({
        schema: "JavaScriptApplicationGraph",
        root_node_ids: content.rootNodeIds,
        nodes: content.nodes,
        edges: content.edges,
        coverage: graphCoverage(input, facts, content.nodes.length),
        limitations: uniqueSorted([
            ...input.layers.flatMap(({ graph }) => graph.limitations),
            "Runtime presence is bounded to passive capture windows and does not prove feature execution.",
            "Cross-layer observed_as edges are inferences; digest equality proves byte identity only.",
            "Source-map relationships retain their original static authority and are not promoted into runtime matches.",
            ...(facts.inputCoverage.truncated
                ? [
                    "One or more source graphs or passive captures were incomplete or truncated.",
                ]
                : []),
            ...(facts.inputCoverage.status === "unknown"
                ? [
                    "One or more source graphs could not establish their coverage, so the reconciled graph's coverage is unknown.",
                ]
                : []),
            ...(facts.outputTruncated
                ? [
                    "The reconciled graph omitted entities or classifications during projection.",
                ]
                : []),
        ]),
    });
    return {
        graph,
        omittedGraphItems: 0,
        inputCoverage: facts.inputCoverage,
    };
};
const projectGraphContent = (input, nodes, edges) => {
    const rootNodeIds = preferredRootIds(input);
    const retainedNodes = sortByStringKey([...nodes], "node_id");
    const retainedIds = new Set(retainedNodes.map(({ node_id: id }) => id));
    const retainedEdges = uniqueSortedBy(edges, ({ edge_id }) => edge_id).filter(({ source_node_id: source, target_node_id: target }) => retainedIds.has(source) && retainedIds.has(target));
    return {
        rootNodeIds,
        nodes: retainedNodes,
        edges: retainedEdges,
    };
};
const preferredRootIds = (input) => {
    const runtime = [...input.runtime.targetNodeByEvidenceId.values()].map(({ node_id: id }) => id);
    const application = input.layers
        .filter(({ role }) => role === "application")
        .flatMap(({ graph }) => graph.root_node_ids);
    const supplemental = input.layers
        .filter(({ role }) => role !== "application")
        .flatMap(({ graph }) => graph.root_node_ids);
    return [...new Set([...runtime, ...application, ...supplemental])];
};
const graphCoverageFacts = (input) => {
    const projectionOmissions = input.runtime.omittedEntities + input.omittedReconciliationItems;
    const captureTruncated = input.captures.some(({ inspection }) => inspection.completeness.conditions.includes("truncated"));
    const captureHasUnknownOmissions = input.captures.some(({ inspection }) => inspection.completeness.attach_limited_sections.length > 0 ||
        inspection.completeness.unavailable_sections.length > 0);
    const outputTruncated = projectionOmissions > 0;
    const omissions = captureTruncated
        ? unknownBecause("a passive capture is truncated")
        : captureHasUnknownOmissions
            ? unknownBecause("a passive capture has attach-limited or unavailable sections")
            : sumKnownCounts([
                known(projectionOmissions),
                ...input.layers.map(({ graph }) => graph.coverage.omitted_count === null
                    ? unknownBecause("a static graph did not count its omissions")
                    : known(graph.coverage.omitted_count)),
            ]);
    const inputCoverage = reconciliationInputCoverage(input);
    return { omissions, inputCoverage, outputTruncated };
};
const graphCoverage = (input, facts, nodeCount) => {
    const { inputCoverage: { status: inputStatus }, outputTruncated, } = facts;
    if (inputStatus === "unknown")
        return {
            status: "unknown",
            truncated: false,
            omitted_count: null,
            limits: [],
        };
    if (inputStatus === "complete" && !outputTruncated)
        return {
            status: "complete",
            truncated: false,
            omitted_count: 0,
            limits: [],
        };
    const limits = [];
    if (inputStatus === "truncated")
        limits.push({
            name: "runtime-reconciliation-input-coverage",
            value: input.layers.length + input.captures.length,
            unit: "items",
        });
    if (outputTruncated)
        limits.push({
            name: "runtime-reconciliation-output-limits",
            value: nodeCount,
            unit: "items",
        });
    return {
        status: "partial",
        truncated: limits.length > 0,
        omitted_count: knownOrNull(facts.omissions, (count) => count),
        limits,
    };
};
