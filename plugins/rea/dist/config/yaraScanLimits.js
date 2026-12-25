import { launchAnalysisSetting } from "./analysisSettings.js";
import { err, ok } from "../domain/result.js";
const SETTINGS = {
    max_matches: "yara.max_matches",
    max_output_bytes: "yara.max_output_bytes",
    command_timeout_ms: "yara.command_timeout_ms",
};
export const resolveYaraScanSettings = (request, environment, settings) => {
    const overrides = settings?.().overrides;
    const resolved = {};
    for (const parameter of Object.keys(SETTINGS)) {
        const setting = SETTINGS[parameter];
        const requested = request[parameter];
        const override = overrides?.[setting];
        if (requested !== undefined) {
            resolved[parameter] = { value: requested, source: "request" };
            continue;
        }
        if (override !== undefined) {
            resolved[parameter] = { value: override, source: "runtime" };
            continue;
        }
        const launch = launchAnalysisSetting(setting, environment);
        if (!launch.ok)
            return err(launch.error);
        resolved[parameter] = {
            value: launch.value.value,
            source: launch.value.source,
        };
    }
    return ok(resolved);
};
