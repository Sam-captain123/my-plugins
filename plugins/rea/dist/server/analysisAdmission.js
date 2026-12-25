import { admitDeclaredTool, } from "../application/binary/sessionAdmission.js";
import { cancelledBy } from "../domain/analysisErrorCore.js";
import { err, ok } from "../domain/result.js";
import { currentMcpToolRequest } from "./McpToolRequest.js";
/**
 * Read session admission for a named tool from the source's owner. A fixed
 * analysis has no session state to refuse on. A connection that cannot open
 * a target itself supplies its own no-target recovery.
 */
export const toolAdmission = (source, noTargetRecovery) => source.kind === "session"
    ? (tool) => {
        const refusal = admitDeclaredTool(tool, source.session.sessionLane());
        return refusal?.blocking === "no_target" &&
            noTargetRecovery !== undefined
            ? { ...refusal, remediation: noTargetRecovery }
            : refusal;
    }
    : undefined;
/** Run against the source's explicit owner, admitting session-scoped work. */
export const withAdmittedAnalysis = (source) => source.kind === "session"
    ? (operationName, signal, operation) => currentMcpToolRequest()?.admit(source.session, operationName, signal, operation) ??
        source.session.withAdmittedAnalysis(operationName, signal, operation)
    : async (operationName, signal, operation) => signal?.aborted === true
        ? err(cancelledBy(operationName, signal))
        : ok(await operation(source.analysis));
