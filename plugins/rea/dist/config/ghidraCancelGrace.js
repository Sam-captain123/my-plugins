import { createLaunchDurationParser } from "./launchDuration.js";
export const GHIDRA_CANCEL_GRACE_SETTING = "REA_GHIDRA_CANCEL_GRACE_MS";
export const DEFAULT_GHIDRA_CANCEL_GRACE_MS = 2_000;
export const MINIMUM_GHIDRA_CANCEL_GRACE_MS = 100;
export const MAXIMUM_GHIDRA_CANCEL_GRACE_MS = 60_000;
export const DEFAULT_GHIDRA_CANCEL_GRACE = {
    graceMs: DEFAULT_GHIDRA_CANCEL_GRACE_MS,
    source: "default",
};
export const parseGhidraCancelGrace = createLaunchDurationParser(GHIDRA_CANCEL_GRACE_SETTING, MINIMUM_GHIDRA_CANCEL_GRACE_MS, MAXIMUM_GHIDRA_CANCEL_GRACE_MS, DEFAULT_GHIDRA_CANCEL_GRACE_MS, DEFAULT_GHIDRA_CANCEL_GRACE, (graceMs) => ({ graceMs, source: "setting" }));
export const inspectGhidraCancelGrace = (environment, unresolvedSettings = new Set()) => {
    if (unresolvedSettings.has(GHIDRA_CANCEL_GRACE_SETTING))
        return [];
    const parsed = parseGhidraCancelGrace(environment.REA_GHIDRA_CANCEL_GRACE_MS);
    return parsed.ok ? [] : parsed.error.settings;
};
export const ghidraCancelGraceFacts = (grace) => `${GHIDRA_CANCEL_GRACE_SETTING} is ${String(grace.graceMs)} ms (source ${grace.source === "setting" ? "launch environment" : "default"}; default ${String(DEFAULT_GHIDRA_CANCEL_GRACE_MS)}, floor ${String(MINIMUM_GHIDRA_CANCEL_GRACE_MS)}, maximum ${String(MAXIMUM_GHIDRA_CANCEL_GRACE_MS)})`;
