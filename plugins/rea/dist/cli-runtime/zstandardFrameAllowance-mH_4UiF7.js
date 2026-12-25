import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { AnalysisResourceConstraintError, AnalysisTargetFailureError, ConfigurationError, DEFAULT_ASAR_MAX_HEADER_BYTES, DEFAULT_ASAR_MAX_LISTING_BYTES, DEFAULT_WINDOWS_CHANGE_TIME_DRIFT_MS, DEFAULT_ZSTD_MAX_FRAMES, MAXIMUM_ASAR_MAX_HEADER_BYTES, MAXIMUM_ASAR_MAX_LISTING_BYTES, MAXIMUM_WINDOWS_CHANGE_TIME_DRIFT_MS, MAXIMUM_WINDOWS_CHANGE_TIME_SETTLE_MAX_POLLS, MAXIMUM_WINDOWS_CHANGE_TIME_SETTLE_POLL_MS, MAXIMUM_ZSTD_MAX_FRAMES, ParseFailureError, analysisSettingLimit, init_analysisErrorCore, init_analysisResourceLimits, init_analysisSettingDefinitions, init_configurationErrors, init_parseFailure, reportedParseLimit } from "./cliOutput-BEhRRYpR.js";
import { err, init_result, ok } from "./cliBuiltinArguments-0yBMiUKC.js";
import { z } from "zod";
import { AsyncLocalStorage } from "node:async_hooks";

// dist/domain/analysisOperationSnapshot.js
var snapshots, runWithAnalysisOperationSnapshot, currentAnalysisOperationSnapshot, currentAnalysisSettingOverride;
function init_analysisOperationSnapshot() {
	return (init_analysisOperationSnapshot = __esmMin((() => {
		snapshots = new AsyncLocalStorage();
		runWithAnalysisOperationSnapshot = (snapshot, operation) => snapshots.run(snapshot, operation);
		currentAnalysisOperationSnapshot = () => snapshots.getStore();
		currentAnalysisSettingOverride = (setting) => currentAnalysisOperationSnapshot()?.overrides[setting];
	})))();
}

// dist/config/windowsChangeTimeSettle.js
var decimalInteger$1, WINDOWS_CHANGE_TIME_DRIFT_MS, WINDOWS_CHANGE_TIME_SETTLE_POLL_MS, WINDOWS_CHANGE_TIME_SETTLE_MAX_POLLS, windowsChangeTimeSettingFailure, windowsChangeTimeSettingMessage, inRange, windowsChangeTimeSettingSchema, windowsChangeTimeDriftMsSchema, windowsChangeTimeSettlePollMsSchema, windowsChangeTimeSettleMaxPollsSchema, WINDOWS_CHANGE_TIME_OVERRIDES, readBound, WindowsChangeTimeConfigurationError, resolveWindowsChangeTimeSettle, applyWindowsChangeTimeSnapshot;
function init_windowsChangeTimeSettle() {
	return (init_windowsChangeTimeSettle = __esmMin((() => {
		init_analysisOperationSnapshot();
		init_analysisResourceLimits();
		init_configurationErrors();
		init_result();
		decimalInteger$1 = /^[1-9]\d*$/u;
		WINDOWS_CHANGE_TIME_DRIFT_MS = {
			setting: "REA_WINDOWS_CHANGE_TIME_DRIFT_MS",
			defaultValue: DEFAULT_WINDOWS_CHANGE_TIME_DRIFT_MS,
			floor: 1,
			maximum: MAXIMUM_WINDOWS_CHANGE_TIME_DRIFT_MS,
			unit: "ms"
		};
		WINDOWS_CHANGE_TIME_SETTLE_POLL_MS = {
			setting: "REA_WINDOWS_CHANGE_TIME_SETTLE_POLL_MS",
			defaultValue: 25,
			floor: 1,
			maximum: MAXIMUM_WINDOWS_CHANGE_TIME_SETTLE_POLL_MS,
			unit: "ms"
		};
		WINDOWS_CHANGE_TIME_SETTLE_MAX_POLLS = {
			setting: "REA_WINDOWS_CHANGE_TIME_SETTLE_MAX_POLLS",
			defaultValue: 40,
			floor: 1,
			maximum: MAXIMUM_WINDOWS_CHANGE_TIME_SETTLE_MAX_POLLS,
			unit: "polls"
		};
		windowsChangeTimeSettingFailure = (bound, currentValue) => ({
			setting: bound.setting,
			currentValue,
			source: "setting",
			defaultValue: bound.defaultValue,
			floor: bound.floor,
			maximum: bound.maximum,
			unit: bound.unit,
			update_mode: "runtime"
		});
		windowsChangeTimeSettingMessage = (failure) => `The supplied ${failure.setting} value is ${failure.currentValue} ${failure.unit} (source ${failure.source}; default ${String(failure.defaultValue)} ${failure.unit}, floor ${String(failure.floor)} ${failure.unit}, maximum ${String(failure.maximum)} ${failure.unit}). windows change-time settings can be changed at runtime with update_analysis_settings. The launch seed ${failure.setting} must be a positive decimal integer from ${String(failure.floor)} to ${String(failure.maximum)}. The rejected value is not active.`;
		inRange = (bound, value) => {
			if (!decimalInteger$1.test(value)) return false;
			const parsed = BigInt(value);
			return parsed >= BigInt(bound.floor) && parsed <= BigInt(bound.maximum);
		};
		windowsChangeTimeSettingSchema = (bound) => z.string().superRefine((value, context) => {
			if (inRange(bound, value)) return;
			const failure = windowsChangeTimeSettingFailure(bound, value);
			context.addIssue({
				code: "custom",
				message: windowsChangeTimeSettingMessage(failure),
				params: { update_mode: failure.update_mode }
			});
		}).transform(Number);
		windowsChangeTimeDriftMsSchema = windowsChangeTimeSettingSchema(WINDOWS_CHANGE_TIME_DRIFT_MS);
		windowsChangeTimeSettlePollMsSchema = windowsChangeTimeSettingSchema(WINDOWS_CHANGE_TIME_SETTLE_POLL_MS);
		windowsChangeTimeSettleMaxPollsSchema = windowsChangeTimeSettingSchema(WINDOWS_CHANGE_TIME_SETTLE_MAX_POLLS);
		WINDOWS_CHANGE_TIME_OVERRIDES = {
			[WINDOWS_CHANGE_TIME_DRIFT_MS.setting]: "windows.change_time_drift_ms",
			[WINDOWS_CHANGE_TIME_SETTLE_POLL_MS.setting]: "windows.change_time_settle_poll_ms",
			[WINDOWS_CHANGE_TIME_SETTLE_MAX_POLLS.setting]: "windows.change_time_settle_max_polls"
		};
		readBound = (bound, environment, failures) => {
			const value = environment[bound.setting];
			if (value === undefined) return undefined;
			const parsed = windowsChangeTimeSettingSchema(bound).safeParse(value);
			if (parsed.success) return parsed.data;
			const override = WINDOWS_CHANGE_TIME_OVERRIDES[bound.setting];
			if (currentAnalysisOperationSnapshot()?.overrides[override] !== undefined) return undefined;
			failures.push(windowsChangeTimeSettingFailure(bound, value));
			return undefined;
		};
		WindowsChangeTimeConfigurationError = class extends ConfigurationError {};
		resolveWindowsChangeTimeSettle = (environment) => {
			const failures = [];
			const driftMs = readBound(WINDOWS_CHANGE_TIME_DRIFT_MS, environment, failures);
			const pollMs = readBound(WINDOWS_CHANGE_TIME_SETTLE_POLL_MS, environment, failures);
			const maxPolls = readBound(WINDOWS_CHANGE_TIME_SETTLE_MAX_POLLS, environment, failures);
			if (failures.length > 0) return err(new WindowsChangeTimeConfigurationError(failures.map(windowsChangeTimeSettingMessage).join(" "), { settings: failures.map((failure) => ({
				setting: failure.setting,
				constraint: windowsChangeTimeSettingMessage(failure),
				update_mode: failure.update_mode
			})) }));
			return ok({
				driftMs: driftMs ?? WINDOWS_CHANGE_TIME_DRIFT_MS.defaultValue,
				driftSource: driftMs === undefined ? "default" : "setting",
				pollMs: pollMs ?? WINDOWS_CHANGE_TIME_SETTLE_POLL_MS.defaultValue,
				pollSource: pollMs === undefined ? "default" : "setting",
				maxPolls: maxPolls ?? WINDOWS_CHANGE_TIME_SETTLE_MAX_POLLS.defaultValue,
				maxPollsSource: maxPolls === undefined ? "default" : "setting"
			});
		};
		applyWindowsChangeTimeSnapshot = (limits) => {
			const overrides = currentAnalysisOperationSnapshot()?.overrides;
			if (overrides === undefined) return limits;
			const driftMs = overrides["windows.change_time_drift_ms"];
			const pollMs = overrides["windows.change_time_settle_poll_ms"];
			const maxPolls = overrides["windows.change_time_settle_max_polls"];
			return {
				driftMs: driftMs ?? limits.driftMs,
				driftSource: driftMs === undefined ? limits.driftSource : "runtime",
				pollMs: pollMs ?? limits.pollMs,
				pollSource: pollMs === undefined ? limits.pollSource : "runtime",
				maxPolls: maxPolls ?? limits.maxPolls,
				maxPollsSource: maxPolls === undefined ? limits.maxPollsSource : "runtime"
			};
		};
	})))();
}

// dist/config/optionalSetting.js
var optionalSettingParser, defaultedNumberSettingParser;
function init_optionalSetting() {
	return (init_optionalSetting = __esmMin((() => {
		init_configurationErrors();
		init_result();
		optionalSettingParser = (setting, schema, constraint) => (value) => {
			if (value === undefined) return ok(undefined);
			const parsed = schema.safeParse(value);
			return parsed.success ? ok(parsed.data) : err(new ConfigurationError(constraint, { settings: [{
				setting,
				constraint
			}] }));
		};
		defaultedNumberSettingParser = (setting, schema, constraint, fallback, fromSetting) => {
			const parse = optionalSettingParser(setting, schema, constraint);
			return (value) => {
				const parsed = parse(value);
				if (!parsed.ok) return parsed;
				return ok(parsed.value === undefined ? fallback : fromSetting(parsed.value));
			};
		};
	})))();
}

// dist/domain/positiveDecimalInteger.js
var decimalInteger, positiveDecimalIntegerSchema;
function init_positiveDecimalInteger() {
	return (init_positiveDecimalInteger = __esmMin((() => {
		decimalInteger = /^[1-9]\d*$/u;
		positiveDecimalIntegerSchema = (minimum, maximum, constraint) => z.string().regex(decimalInteger, { error: constraint }).refine((value) => {
			if (!decimalInteger.test(value)) return true;
			const parsed = BigInt(value);
			return parsed >= BigInt(minimum) && parsed <= BigInt(maximum);
		}, { error: constraint }).transform(Number);
	})))();
}

// dist/config/asarHeaderAdmission.js
var ASAR_HEADER_ADMISSION_SETTING, DEFAULT_ASAR_HEADER_ADMISSION, asarMaxHeaderBytesConstraint, asarMaxHeaderBytesSchema, parseAsarHeaderAdmission;
function init_asarHeaderAdmission() {
	return (init_asarHeaderAdmission = __esmMin((() => {
		init_optionalSetting();
		init_positiveDecimalInteger();
		init_analysisResourceLimits();
		ASAR_HEADER_ADMISSION_SETTING = "REA_ASAR_MAX_HEADER_BYTES";
		DEFAULT_ASAR_HEADER_ADMISSION = {
			maximumBytes: DEFAULT_ASAR_MAX_HEADER_BYTES,
			source: "default"
		};
		asarMaxHeaderBytesConstraint = `${ASAR_HEADER_ADMISSION_SETTING} must be a positive decimal integer of at most ${String(MAXIMUM_ASAR_MAX_HEADER_BYTES)} bytes (256 MiB); the default is ${String(DEFAULT_ASAR_MAX_HEADER_BYTES)} bytes (16 MiB).`;
		asarMaxHeaderBytesSchema = positiveDecimalIntegerSchema(1, MAXIMUM_ASAR_MAX_HEADER_BYTES, asarMaxHeaderBytesConstraint);
		parseAsarHeaderAdmission = defaultedNumberSettingParser(ASAR_HEADER_ADMISSION_SETTING, asarMaxHeaderBytesSchema, asarMaxHeaderBytesConstraint, DEFAULT_ASAR_HEADER_ADMISSION, (maximumBytes) => ({
			maximumBytes,
			source: "setting"
		}));
	})))();
}

// dist/config/asarListingAdmission.js
var ASAR_LISTING_ADMISSION_SETTING, DEFAULT_ASAR_LISTING_ADMISSION, constraint$1, asarMaxListingBytesSchema, parseAsarListingAdmission;
function init_asarListingAdmission() {
	return (init_asarListingAdmission = __esmMin((() => {
		init_optionalSetting();
		init_positiveDecimalInteger();
		init_analysisResourceLimits();
		ASAR_LISTING_ADMISSION_SETTING = "REA_ASAR_MAX_LISTING_BYTES";
		DEFAULT_ASAR_LISTING_ADMISSION = {
			maximumBytes: DEFAULT_ASAR_MAX_LISTING_BYTES,
			source: "default"
		};
		constraint$1 = `${ASAR_LISTING_ADMISSION_SETTING} must be a positive decimal safe integer in bytes, at most ${String(MAXIMUM_ASAR_MAX_LISTING_BYTES)}; the default is ${String(DEFAULT_ASAR_MAX_LISTING_BYTES)} bytes.`;
		asarMaxListingBytesSchema = positiveDecimalIntegerSchema(1, MAXIMUM_ASAR_MAX_LISTING_BYTES, constraint$1);
		parseAsarListingAdmission = defaultedNumberSettingParser(ASAR_LISTING_ADMISSION_SETTING, asarMaxListingBytesSchema, constraint$1, DEFAULT_ASAR_LISTING_ADMISSION, (maximumBytes) => ({
			maximumBytes,
			source: "setting"
		}));
	})))();
}

// dist/domain/parseFailureAnalysisError.js
var isParseLimit, parseLimitConstraint, toolsListPageBudgetConstraint, parseFailureAnalysisError;
function init_parseFailureAnalysisError() {
	return (init_parseFailureAnalysisError = __esmMin((() => {
		init_analysisErrorCore();
		init_parseFailure();
		isParseLimit = (cause, format) => cause instanceof ParseFailureError && cause.failure.kind === "limit" && cause.failure.format === format;
		parseLimitConstraint = (operation, resource, cause, options) => {
			const { detail, limit } = cause.failure;
			const { path, legacyMaximumKey, reportedLimitContext, ...errorOptions } = options;
			const reportedLimit = legacyMaximumKey === undefined ? reportedParseLimit(limit) : { [legacyMaximumKey]: limit.maximum };
			return new AnalysisResourceConstraintError(operation, resource, path === undefined ? detail : `Selected artifact ${path}: ${detail}`, {
				...reportedLimitContext,
				...reportedLimit
			}, {
				...errorOptions,
				cause
			});
		};
		toolsListPageBudgetConstraint = (budget, toolName, options) => {
			return new AnalysisResourceConstraintError("tools/list", "transport", `Advertised tool ${toolName} is larger than the tools/list page budget.`, {
				setting: budget.setting,
				effective_bytes: budget.bytes,
				source: budget.source,
				default_bytes: budget.defaultBytes,
				floor_bytes: budget.floorBytes,
				maximum_bytes: budget.maximumBytes,
				tool_name: toolName
			}, options);
		};
		parseFailureAnalysisError = (operation, path, cause, options) => {
			if (!(cause instanceof ParseFailureError)) return undefined;
			const { failure } = cause;
			switch (failure.kind) {
				case "limit": return undefined;
				case "unrecognized":
				case "unsupported":
				case "malformed":
				case "truncated": return new AnalysisTargetFailureError(operation, path, failure, {
					...options,
					cause
				});
			}
		};
	})))();
}

// dist/domain/compression/zstandardFrameAllowance.js
var ZSTD_MAX_FRAMES_ENVIRONMENT, ZSTD_MAX_FRAMES_SETTING, constraint, zstandardMaxFramesSchema, invalidSeed, resolveZstandardFrameAllowance, currentZstandardFrameAllowance, zstandardWorkLimitFacts, ZstandardFrameAllowanceError, zstandardFrameAllowanceCause, projectZstandardFrameAllowance;
function init_zstandardFrameAllowance() {
	return (init_zstandardFrameAllowance = __esmMin((() => {
		init_positiveDecimalInteger();
		init_analysisResourceLimits();
		init_analysisSettingDefinitions();
		init_analysisErrorCore();
		init_analysisOperationSnapshot();
		init_configurationErrors();
		init_parseFailureAnalysisError();
		init_parseFailure();
		init_result();
		ZSTD_MAX_FRAMES_ENVIRONMENT = "REA_ZSTD_MAX_FRAMES";
		ZSTD_MAX_FRAMES_SETTING = "zstd.max_frames";
		constraint = `${ZSTD_MAX_FRAMES_ENVIRONMENT} must be a decimal integer from ${String(1)} to ${String(MAXIMUM_ZSTD_MAX_FRAMES)} frames; the default is ${String(DEFAULT_ZSTD_MAX_FRAMES)}.`;
		zstandardMaxFramesSchema = positiveDecimalIntegerSchema(1, MAXIMUM_ZSTD_MAX_FRAMES, constraint);
		invalidSeed = () => new ConfigurationError(constraint, {
			remediationAction: `On a running MCP session, call update_analysis_settings for ${ZSTD_MAX_FRAMES_SETTING}, then retry. For CLI or future REA processes, correct ${ZSTD_MAX_FRAMES_ENVIRONMENT} in the launch environment.`,
			settings: [{
				setting: ZSTD_MAX_FRAMES_ENVIRONMENT,
				constraint,
				update_mode: "runtime",
				pending_restart: false
			}]
		});
		resolveZstandardFrameAllowance = (environment, override = currentAnalysisSettingOverride(ZSTD_MAX_FRAMES_SETTING)) => {
			if (override !== undefined) return ok({
				maxFrames: override,
				source: "runtime"
			});
			const raw = environment[ZSTD_MAX_FRAMES_ENVIRONMENT];
			if (raw === undefined) return ok({
				maxFrames: DEFAULT_ZSTD_MAX_FRAMES,
				source: "default"
			});
			const parsed = zstandardMaxFramesSchema.safeParse(raw);
			return parsed.success ? ok({
				maxFrames: parsed.data,
				source: "setting"
			}) : err(invalidSeed());
		};
		currentZstandardFrameAllowance = () => resolveZstandardFrameAllowance(process.env);
		zstandardWorkLimitFacts = (allowance) => ({
			reason: "work_limit",
			setting: ZSTD_MAX_FRAMES_SETTING,
			value: allowance.maxFrames,
			source: allowance.source,
			minimum: 1,
			maximum: MAXIMUM_ZSTD_MAX_FRAMES
		});
		ZstandardFrameAllowanceError = class extends ParseFailureError {
			reason = "work_limit";
			setting = ZSTD_MAX_FRAMES_SETTING;
			value;
			source;
			minimum;
			maximum;
			offset;
			constructor(allowance, offset) {
				const facts = zstandardWorkLimitFacts(allowance);
				const detail = `${facts.setting} is ${String(facts.value)} (source ${facts.source}, range ${String(facts.minimum)}..${String(facts.maximum)})`;
				super({
					kind: "limit",
					format: "zstd",
					detail,
					offset,
					field: facts.reason,
					limit: {
						name: facts.setting,
						maximum: facts.value
					}
				});
				this.name = "ZstandardFrameAllowanceError";
				this.value = facts.value;
				this.source = facts.source;
				this.minimum = facts.minimum;
				this.maximum = facts.maximum;
				this.offset = offset;
			}
		};
		zstandardFrameAllowanceCause = (cause) => cause instanceof ZstandardFrameAllowanceError ? cause : cause instanceof AnalysisResourceConstraintError && cause.cause instanceof ZstandardFrameAllowanceError ? cause.cause : undefined;
		projectZstandardFrameAllowance = (operation, error) => parseLimitConstraint(operation, "cpu", error, {
			retryable: false,
			limit: analysisSettingLimit(error.setting, error.value, error.source),
			reportedLimitContext: {
				setting: error.setting,
				value: error.value,
				source: error.source,
				minimum: error.minimum,
				maximum: error.maximum
			}
		});
	})))();
}

export { ASAR_HEADER_ADMISSION_SETTING, DEFAULT_ASAR_HEADER_ADMISSION, DEFAULT_ASAR_LISTING_ADMISSION, WindowsChangeTimeConfigurationError, ZstandardFrameAllowanceError, applyWindowsChangeTimeSnapshot, asarMaxHeaderBytesSchema, asarMaxListingBytesSchema, currentAnalysisOperationSnapshot, currentAnalysisSettingOverride, currentZstandardFrameAllowance, defaultedNumberSettingParser, init_analysisOperationSnapshot, init_asarHeaderAdmission, init_asarListingAdmission, init_optionalSetting, init_parseFailureAnalysisError, init_positiveDecimalInteger, init_windowsChangeTimeSettle, init_zstandardFrameAllowance, isParseLimit, optionalSettingParser, parseAsarHeaderAdmission, parseAsarListingAdmission, parseFailureAnalysisError, parseLimitConstraint, positiveDecimalIntegerSchema, projectZstandardFrameAllowance, resolveWindowsChangeTimeSettle, windowsChangeTimeDriftMsSchema, windowsChangeTimeSettleMaxPollsSchema, windowsChangeTimeSettlePollMsSchema, zstandardFrameAllowanceCause, zstandardMaxFramesSchema, zstandardWorkLimitFacts };