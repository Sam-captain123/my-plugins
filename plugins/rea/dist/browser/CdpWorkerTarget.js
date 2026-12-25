import { err, ok } from "../domain/result.js";
import { cdpStringValue, recordValue } from "./CdpCaptureValues.js";
const parseCdpWorkerTarget = (input) => {
    const target = recordValue(input);
    const type = cdpStringValue(target?.type);
    if (target === undefined || type === undefined || type === "")
        return err({ _tag: "InvalidWorkerTarget" });
    if (!type.includes("worker"))
        return ok({ kind: "non_worker" });
    const targetId = cdpStringValue(target.targetId);
    const url = cdpStringValue(target.url);
    const openerTargetId = cdpStringValue(target.openerId);
    const parentFrameId = cdpStringValue(target.parentFrameId);
    if (targetId === undefined ||
        targetId === "" ||
        url === undefined ||
        typeof target.attached !== "boolean" ||
        (target.openerId !== undefined &&
            (openerTargetId === undefined || openerTargetId === "")) ||
        (target.parentFrameId !== undefined &&
            (parentFrameId === undefined || parentFrameId === "")))
        return err({ _tag: "InvalidWorkerTarget" });
    return ok({
        kind: "worker",
        targetId,
        type,
        url,
        attached: target.attached,
        openerTargetId: openerTargetId ?? null,
        parentFrameId: parentFrameId ?? null,
    });
};
const workerTargetOwnership = (relationships, selectedTargetId, frameIds) => {
    const { openerTargetId, parentFrameId } = relationships;
    if (openerTargetId === selectedTargetId ||
        (parentFrameId !== null && frameIds.has(parentFrameId)))
        return "selected";
    return openerTargetId === null && parentFrameId === null
        ? "unknown"
        : "foreign";
};
export const observedWorkerTarget = (entry, targetId, frameIds) => {
    const parsed = parseCdpWorkerTarget(entry);
    if (!parsed.ok)
        return "invalid_protocol_value";
    const target = parsed.value;
    if (target.kind === "non_worker")
        return undefined;
    const ownership = workerTargetOwnership(target, targetId, frameIds);
    if (ownership === "selected")
        return target;
    return ownership === "unknown"
        ? "unattributed_target"
        : "out_of_target_scope";
};
