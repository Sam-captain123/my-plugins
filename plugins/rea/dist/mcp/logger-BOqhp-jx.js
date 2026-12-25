import { t as __esmMin } from "./rolldown-runtime-2uK-DVrA.js";
import { Fn as init_configurationErrors, Mn as ConfigurationError } from "./appleBundleTypes-uuQCYmRH.js";
import { c as err, l as init_result, u as ok } from "./errorMessage-B_Z4p8KG.js";
import { ln as init_positiveDecimalInteger, un as positiveDecimalIntegerSchema } from "./zstandardFrameWire-BY5jijya.js";
import pino from "pino";

// dist/config/launchDuration.js
var createLaunchDurationParser;
function init_launchDuration() {
	return (init_launchDuration = __esmMin((() => {
		init_configurationErrors();
		init_result();
		init_positiveDecimalInteger();
		createLaunchDurationParser = (setting, minimum, maximum, defaultMs, defaultValue, fromMilliseconds) => {
			const constraint = `${setting} must be a decimal integer from ${String(minimum)} to ${String(maximum)} ms; the default is ${String(defaultMs)} ms`;
			const schema = positiveDecimalIntegerSchema(minimum, maximum, constraint);
			return (value) => {
				if (value === undefined) return ok(defaultValue);
				const parsed = schema.safeParse(value);
				return parsed.success ? ok(fromMilliseconds(parsed.data)) : err(new ConfigurationError(`Invalid ${setting}`, {
					cause: parsed.error,
					settings: [{
						setting,
						constraint
					}],
					remediationAction: `Set ${setting} to a decimal integer from ${String(minimum)} to ${String(maximum)} ms, or unset it for the ${String(defaultMs)} ms default, in the environment that starts REA, then restart REA. update_analysis_settings does not change it.`
				}));
			};
		};
	})))();
}

// dist/config/ghidraCancelGrace.js
var GHIDRA_CANCEL_GRACE_SETTING, DEFAULT_GHIDRA_CANCEL_GRACE_MS, MINIMUM_GHIDRA_CANCEL_GRACE_MS, MAXIMUM_GHIDRA_CANCEL_GRACE_MS, DEFAULT_GHIDRA_CANCEL_GRACE, parseGhidraCancelGrace, inspectGhidraCancelGrace, ghidraCancelGraceFacts;
function init_ghidraCancelGrace() {
	return (init_ghidraCancelGrace = __esmMin((() => {
		init_launchDuration();
		GHIDRA_CANCEL_GRACE_SETTING = "REA_GHIDRA_CANCEL_GRACE_MS";
		DEFAULT_GHIDRA_CANCEL_GRACE_MS = 2e3;
		MINIMUM_GHIDRA_CANCEL_GRACE_MS = 100;
		MAXIMUM_GHIDRA_CANCEL_GRACE_MS = 6e4;
		DEFAULT_GHIDRA_CANCEL_GRACE = {
			graceMs: DEFAULT_GHIDRA_CANCEL_GRACE_MS,
			source: "default"
		};
		parseGhidraCancelGrace = createLaunchDurationParser(GHIDRA_CANCEL_GRACE_SETTING, 100, MAXIMUM_GHIDRA_CANCEL_GRACE_MS, DEFAULT_GHIDRA_CANCEL_GRACE_MS, DEFAULT_GHIDRA_CANCEL_GRACE, (graceMs) => ({
			graceMs,
			source: "setting"
		}));
		inspectGhidraCancelGrace = (environment, unresolvedSettings = new Set()) => {
			if (unresolvedSettings.has("REA_GHIDRA_CANCEL_GRACE_MS")) return [];
			const parsed = parseGhidraCancelGrace(environment.REA_GHIDRA_CANCEL_GRACE_MS);
			return parsed.ok ? [] : parsed.error.settings;
		};
		ghidraCancelGraceFacts = (grace) => `${GHIDRA_CANCEL_GRACE_SETTING} is ${String(grace.graceMs)} ms (source ${grace.source === "setting" ? "launch environment" : "default"}; default ${String(DEFAULT_GHIDRA_CANCEL_GRACE_MS)}, floor ${String(100)}, maximum ${String(MAXIMUM_GHIDRA_CANCEL_GRACE_MS)})`;
	})))();
}

// dist/config/ghidraCheckpointSaveWait.js
var GHIDRA_CHECKPOINT_SAVE_WAIT_SETTING, GHIDRA_CHECKPOINT_SAVE_POLL_MS, DEFAULT_GHIDRA_CHECKPOINT_SAVE_WAIT_MS, MINIMUM_GHIDRA_CHECKPOINT_SAVE_WAIT_MS, MAXIMUM_GHIDRA_CHECKPOINT_SAVE_WAIT_MS, DEFAULT_GHIDRA_CHECKPOINT_SAVE_WAIT, parseGhidraCheckpointSaveWait, inspectGhidraCheckpointSaveWait, ghidraCheckpointSaveWaitLimit, ghidraCheckpointSaveWaitFacts, ghidraCheckpointSaveWaitRecovery;
function init_ghidraCheckpointSaveWait() {
	return (init_ghidraCheckpointSaveWait = __esmMin((() => {
		init_launchDuration();
		GHIDRA_CHECKPOINT_SAVE_WAIT_SETTING = "REA_GHIDRA_CHECKPOINT_SAVE_WAIT_MS";
		GHIDRA_CHECKPOINT_SAVE_POLL_MS = 50;
		DEFAULT_GHIDRA_CHECKPOINT_SAVE_WAIT_MS = 3e4;
		MINIMUM_GHIDRA_CHECKPOINT_SAVE_WAIT_MS = 50;
		MAXIMUM_GHIDRA_CHECKPOINT_SAVE_WAIT_MS = 6e5;
		DEFAULT_GHIDRA_CHECKPOINT_SAVE_WAIT = {
			waitMs: DEFAULT_GHIDRA_CHECKPOINT_SAVE_WAIT_MS,
			source: "default"
		};
		parseGhidraCheckpointSaveWait = createLaunchDurationParser(GHIDRA_CHECKPOINT_SAVE_WAIT_SETTING, 50, MAXIMUM_GHIDRA_CHECKPOINT_SAVE_WAIT_MS, DEFAULT_GHIDRA_CHECKPOINT_SAVE_WAIT_MS, DEFAULT_GHIDRA_CHECKPOINT_SAVE_WAIT, (waitMs) => ({
			waitMs,
			source: "setting"
		}));
		inspectGhidraCheckpointSaveWait = (environment, unresolvedSettings = new Set()) => {
			if (unresolvedSettings.has("REA_GHIDRA_CHECKPOINT_SAVE_WAIT_MS")) return [];
			const parsed = parseGhidraCheckpointSaveWait(environment.REA_GHIDRA_CHECKPOINT_SAVE_WAIT_MS);
			return parsed.ok ? [] : parsed.error.settings;
		};
		ghidraCheckpointSaveWaitLimit = (wait) => ({
			control_kind: "environment",
			environment: GHIDRA_CHECKPOINT_SAVE_WAIT_SETTING,
			effective_value: wait.waitMs,
			unit: "ms",
			minimum: 50,
			maximum: MAXIMUM_GHIDRA_CHECKPOINT_SAVE_WAIT_MS,
			default_value: DEFAULT_GHIDRA_CHECKPOINT_SAVE_WAIT_MS,
			applies_at: "next_startup"
		});
		ghidraCheckpointSaveWaitFacts = (wait) => `${GHIDRA_CHECKPOINT_SAVE_WAIT_SETTING} is ${String(wait.waitMs)} ms (source ${wait.source === "setting" ? "launch environment" : "default"}; default ${String(DEFAULT_GHIDRA_CHECKPOINT_SAVE_WAIT_MS)}, floor ${String(50)}, maximum ${String(MAXIMUM_GHIDRA_CHECKPOINT_SAVE_WAIT_MS)})`;
		ghidraCheckpointSaveWaitRecovery = (wait) => `Wait for that session's save to finish, then repeat this call unchanged. If that save changes the checkpoint first, the repeated call reports that this session's checkpoint was superseded and names the next step, normally reopening the target. This session waited its whole save wait: ${ghidraCheckpointSaveWaitFacts(wait)}. ${wait.waitMs < 6e5 ? `To wait longer within one call, set ${GHIDRA_CHECKPOINT_SAVE_WAIT_SETTING} in the environment that starts REA and restart REA` : `${GHIDRA_CHECKPOINT_SAVE_WAIT_SETTING} is already at its maximum`}; update_analysis_settings does not change it, and it does not shorten the other session's save. Raising it cannot make an MCP client wait longer: that client's own request deadline is separate and unknown to REA, so keep the wait below it.`;
	})))();
}

// dist/logger.js
var createLogger, silentLogger;
function init_logger() {
	return (init_logger = __esmMin((() => {
		createLogger = (mode, level) => pino({
			level,
			base: {
				application: "rea",
				mode
			}
		}, pino.destination({
			dest: 2,
			sync: false
		}));
		silentLogger = pino({ level: "silent" });
	})))();
}

export { parseGhidraCancelGrace as _, ghidraCheckpointSaveWaitFacts as a, init_ghidraCheckpointSaveWait as c, DEFAULT_GHIDRA_CANCEL_GRACE as d, DEFAULT_GHIDRA_CANCEL_GRACE_MS as f, inspectGhidraCancelGrace as g, init_ghidraCancelGrace as h, DEFAULT_GHIDRA_CHECKPOINT_SAVE_WAIT as i, inspectGhidraCheckpointSaveWait as l, ghidraCancelGraceFacts as m, init_logger as n, ghidraCheckpointSaveWaitLimit as o, GHIDRA_CANCEL_GRACE_SETTING as p, silentLogger as r, ghidraCheckpointSaveWaitRecovery as s, createLogger as t, parseGhidraCheckpointSaveWait as u };