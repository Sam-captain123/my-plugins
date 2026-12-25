import { parseRelatedAddresses } from "../domain/native/nativeObservation.js";
export const CALL_RELATIONSHIP_TRAVERSALS = {
    forward: { operation: "procedure_callees", relation: "callees" },
    backward: { operation: "procedure_callers", relation: "callers" },
};
export const stopsTraversal = (error) => error._tag === "AnalysisCancelledError" || error.cleanupIncomplete;
export const readCallRelationships = async (observe, direction, procedure, signal) => {
    const { operation, relation } = CALL_RELATIONSHIP_TRAVERSALS[direction];
    const execution = await observe(operation, { procedure }, signal, "provider");
    if (!execution.ok)
        return {
            status: stopsTraversal(execution.error) ? "stopped" : "unavailable",
            error: execution.error,
        };
    const related = parseRelatedAddresses(execution.value.result, relation, operation);
    return related.ok
        ? { status: "observed", execution: execution.value, related: related.value }
        : { status: "unreadable", error: related.error };
};
export const cleanupStoppedTraversal = (procedure, unexpanded) => `Traversal stopped at ${procedure} because the provider did not confirm cleanup of resources it owns; ${unexpanded === 1 ? "1 discovered procedure was" : `${unexpanded} discovered procedures were`} not expanded.`;
