import { jsonByteLength } from "../../domain/jsonSerialization.js";
import { nativeValueTraceTruncationReasonSchema, } from "../../domain/native/nativeValueTrace.js";
const NODE_PAYLOAD_BYTES = 8 * 1024 * 1024;
const rowBudgetReasons = {
    max_nodes: "Node budget reached",
    node_payload_bytes: "Node payload budget reached",
    max_edges: "Edge budget reached",
};
export const createValueTraceBudget = (limits, unknowns) => {
    const nodes = [];
    const edges = [];
    const causes = new Set();
    let bytes = 0;
    let nodesExhausted = false;
    let edgesExhausted = false;
    const narrow = (reason, unknown) => {
        causes.add(reason);
        unknowns.push(unknown);
        return false;
    };
    const reject = (procedure, reason) => narrow(reason, {
        procedure,
        address: null,
        reason: rowBudgetReasons[reason],
    });
    return {
        nodes,
        edges,
        narrow,
        retainNode(value) {
            if (nodesExhausted)
                return false;
            if (nodes.length >= limits.max_nodes) {
                nodesExhausted = true;
                return reject(value.procedure, "max_nodes");
            }
            const remaining = NODE_PAYLOAD_BYTES - bytes;
            const size = jsonByteLength(value, remaining);
            if (size > remaining) {
                nodesExhausted = true;
                return reject(value.procedure, "node_payload_bytes");
            }
            bytes += size;
            nodes.push(value);
            return true;
        },
        retainEdge(value, procedure) {
            if (edgesExhausted)
                return false;
            if (edges.length >= limits.max_edges) {
                edgesExhausted = true;
                return reject(procedure, "max_edges");
            }
            edges.push(value);
            return true;
        },
        edgesExhausted: () => edgesExhausted,
        exhausted: () => nodesExhausted || edgesExhausted,
        traversal: () => {
            const reasons = nativeValueTraceTruncationReasonSchema.options.filter((reason) => causes.has(reason));
            return reasons.length === 0
                ? { status: "complete" }
                : { status: "truncated", reasons };
        },
    };
};
