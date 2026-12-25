import { throwIfElectronInspectionCancelled } from "./CdpCaptureValues.js";
import { CdpCaptureCompleteness } from "./CdpCaptureCompleteness.js";
import { authorizedElectronFile, } from "./ElectronFileScope.js";
import { compareUnicodeCodePoints } from "../domain/unicodeCodePointOrder.js";
import { observedWorkerTarget } from "./CdpWorkerTarget.js";
import { observeCdpFrameTargetCoverage } from "./CdpFrameTargetCoverage.js";
export const electronFrameSections = [
    "frames",
    "dom",
    "scripts",
    "script_sources",
    "resources",
];
export const captureElectronWorkers = async (input) => {
    const result = await observeCdpFrameTargetCoverage(input, input.target.id, input.frameIds, input.completeness, input.limitations, electronFrameSections);
    if (!result.ok) {
        if (result.error._tag === "CdpMalformedReply")
            input.completeness.exclude("workers", "invalid_protocol_value", null);
        else
            input.completeness.unavailable("workers");
        return [];
    }
    const workers = [];
    const { targetInfos } = result.value;
    for (const entry of targetInfos) {
        throwIfElectronInspectionCancelled(input.signal);
        const target = observedWorkerTarget(entry, input.target.id, input.frameIds);
        if (target === undefined)
            continue;
        if (typeof target === "string") {
            input.completeness.exclude("workers", target);
            continue;
        }
        const path = await authorizedElectronFile(target.url, input.signal, "inspect_electron_page", input.asarHeaderAdmission, input.files);
        if (path === undefined) {
            input.completeness.exclude("workers", "out_of_target_scope");
            continue;
        }
        workers.push({
            target_id: target.targetId,
            type: target.type,
            file_path: path,
            attached: target.attached,
            opener_target_id: target.openerTargetId,
            parent_frame_id: target.parentFrameId,
        });
    }
    return workers.sort((left, right) => compareUnicodeCodePoints(left.target_id, right.target_id));
};
