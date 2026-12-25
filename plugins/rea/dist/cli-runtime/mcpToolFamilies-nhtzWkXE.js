import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { ConfigurationError, MAX_NODE_TIMER_DELAY_MS, init_analysisResourceLimits, init_configurationErrors } from "./cliOutput-BEhRRYpR.js";
import { TOOL_FAMILY_IDS, init_toolFamilyIds, isToolFamilyId } from "./toolFamilyIds-BdD-_Hcb.js";
import { err, init_result, ok } from "./cliBuiltinArguments-0yBMiUKC.js";
import { init_optionalSetting, init_positiveDecimalInteger, optionalSettingParser, positiveDecimalIntegerSchema } from "./zstandardFrameAllowance-mH_4UiF7.js";
import { ADVERTISED_INPUT_SCHEMA_MAX_BYTES, init_advertisedDialect } from "./advertisedDialect-DL0GyWo-.js";
import { z } from "zod";

// dist/contracts/mcpSchemaPresentation.js
var COMPACT_INPUT_SCHEMA_BUDGET_BYTES, COMPACT_INPUT_SCHEMA_PRESENTATION, COMPACT_OUTPUT_SCHEMA_BUDGET_BYTES, MCP_OUTPUT_SCHEMA_PROFILES, resolveMcpOutputSchemaProfile, COMPACT_OUTPUT_SCHEMA_PRESENTATION, advertisedToolPresentation, advertisedOutputPresentation;
function init_mcpSchemaPresentation() {
	return (init_mcpSchemaPresentation = __esmMin((() => {
		init_advertisedDialect();
		COMPACT_INPUT_SCHEMA_BUDGET_BYTES = ADVERTISED_INPUT_SCHEMA_MAX_BYTES;
		COMPACT_INPUT_SCHEMA_PRESENTATION = Object.freeze({ budgetBytes: COMPACT_INPUT_SCHEMA_BUDGET_BYTES });
		COMPACT_OUTPUT_SCHEMA_BUDGET_BYTES = 4 * 1024;
		MCP_OUTPUT_SCHEMA_PROFILES = ["off", "compact"];
		resolveMcpOutputSchemaProfile = (profile) => profile ?? "off";
		COMPACT_OUTPUT_SCHEMA_PRESENTATION = Object.freeze({ budgetBytes: COMPACT_OUTPUT_SCHEMA_BUDGET_BYTES });
		advertisedToolPresentation = (outputSchemaProfile, input = COMPACT_INPUT_SCHEMA_PRESENTATION, recordedTools) => ({
			input: { budgetBytes: input.budgetBytes },
			output: advertisedOutputPresentation(outputSchemaProfile, recordedTools)
		});
		advertisedOutputPresentation = (outputSchemaProfile, recordedTools) => {
			if (outputSchemaProfile === "compact") return COMPACT_OUTPUT_SCHEMA_PRESENTATION;
			if (outputSchemaProfile !== "recorded") return undefined;
			const recorded = {
				recordedTools: recordedTools ?? new Set(),
				live: COMPACT_OUTPUT_SCHEMA_PRESENTATION
			};
			return recorded;
		};
	})))();
}

// dist/config/mcpOutputSchemaProfile.js
var profileConstraint, mcpOutputSchemaProfileSchema, parseMcpOutputSchemaProfile;
function init_mcpOutputSchemaProfile() {
	return (init_mcpOutputSchemaProfile = __esmMin((() => {
		init_mcpSchemaPresentation();
		init_optionalSetting();
		profileConstraint = "REA_MCP_OUTPUT_SCHEMA_PROFILE must be \"off\" (default) or \"compact\". The off profile omits output schemas; compact advertises every output schema within a 4,096-byte budget. The \"full\" output profile was removed: remove the setting or select \"compact\". Both keep canonical server-side validation and complete structured content.";
		mcpOutputSchemaProfileSchema = z.enum(MCP_OUTPUT_SCHEMA_PROFILES, { error: profileConstraint });
		parseMcpOutputSchemaProfile = optionalSettingParser("REA_MCP_OUTPUT_SCHEMA_PROFILE", mcpOutputSchemaProfileSchema, profileConstraint);
	})))();
}

// dist/config/mcpToolCatalogProfile.js
var mcpToolCatalogProfileSchema, parseMcpToolCatalogProfile;
function init_mcpToolCatalogProfile() {
	return (init_mcpToolCatalogProfile = __esmMin((() => {
		init_optionalSetting();
		mcpToolCatalogProfileSchema = z.enum(["full", "hot-cold"]);
		parseMcpToolCatalogProfile = optionalSettingParser("REA_MCP_TOOL_CATALOG_PROFILE", mcpToolCatalogProfileSchema, "REA_MCP_TOOL_CATALOG_PROFILE must be \"full\" (default) or \"hot-cold\". Hot/cold requires a client that refreshes tools after notifications/tools/list_changed.");
	})))();
}

// dist/config/mcpStartupBudgets.js
var MCP_PHASE_BUDGET_FLOOR_MS, phaseConstraint, phaseSetting, phaseSettings, initializeSetting, toolsListSetting, firstCatalogSetting, doctorSetting, mcpInitializeBudgetMsSchema, mcpToolsListBudgetMsSchema, mcpFirstCatalogBudgetMsSchema, mcpDoctorDeadlineMsSchema, phaseBudget, parseMcpStartupBudgets, resolveMcpStartupBudgets, mcpPhaseBudgetRecovery;
function init_mcpStartupBudgets() {
	return (init_mcpStartupBudgets = __esmMin((() => {
		init_analysisResourceLimits();
		init_optionalSetting();
		init_positiveDecimalInteger();
		init_configurationErrors();
		init_result();
		MCP_PHASE_BUDGET_FLOOR_MS = 1;
		phaseConstraint = (phase) => `${phase.setting} must be a positive decimal integer from ${String(1)} to ${String(MAX_NODE_TIMER_DELAY_MS)} ms; the default is ${String(phase.defaultMilliseconds)} ms. Node schedules a delay above that maximum as 1 ms, so a larger value is refused.`;
		phaseSetting = (phase) => {
			const constraint = phaseConstraint(phase);
			const schema = positiveDecimalIntegerSchema(1, MAX_NODE_TIMER_DELAY_MS, constraint);
			return {
				phase,
				schema,
				parse: optionalSettingParser(phase.setting, schema, constraint)
			};
		};
		phaseSettings = [
			phaseSetting({
				key: "initialize",
				setting: "REA_MCP_INITIALIZE_BUDGET_MS",
				phase: "MCP initialize phase budget",
				defaultMilliseconds: 15e3
			}),
			phaseSetting({
				key: "toolsList",
				setting: "REA_MCP_TOOLS_LIST_BUDGET_MS",
				phase: "MCP tools/list phase budget",
				defaultMilliseconds: 5e3
			}),
			phaseSetting({
				key: "firstCatalog",
				setting: "REA_MCP_FIRST_CATALOG_BUDGET_MS",
				phase: "MCP first-catalog phase budget",
				defaultMilliseconds: 2e4
			}),
			phaseSetting({
				key: "doctor",
				setting: "REA_MCP_DOCTOR_DEADLINE_MS",
				phase: "MCP doctor startup deadline",
				defaultMilliseconds: 3e4
			})
		];
		[initializeSetting, toolsListSetting, firstCatalogSetting, doctorSetting] = phaseSettings;
		mcpInitializeBudgetMsSchema = initializeSetting.schema;
		mcpToolsListBudgetMsSchema = toolsListSetting.schema;
		mcpFirstCatalogBudgetMsSchema = firstCatalogSetting.schema;
		mcpDoctorDeadlineMsSchema = doctorSetting.schema;
		phaseBudget = (phase, milliseconds) => ({
			setting: phase.setting,
			phase: phase.phase,
			milliseconds: milliseconds ?? phase.defaultMilliseconds,
			source: milliseconds === undefined ? "default" : "setting",
			defaultMilliseconds: phase.defaultMilliseconds,
			floorMilliseconds: 1,
			maximumMilliseconds: MAX_NODE_TIMER_DELAY_MS
		});
		parseMcpStartupBudgets = (environment) => {
			const issues = [];
			const budgets = new Map();
			for (const { phase, parse } of phaseSettings) {
				const parsed = parse(environment[phase.setting]);
				if (!parsed.ok) issues.push(...parsed.error.settings);
				else budgets.set(phase.key, phaseBudget(phase, parsed.value));
			}
			if (issues.length > 0) return err(new ConfigurationError(issues.map(({ constraint }) => constraint).join(" "), { settings: issues }));
			const initialize = budgets.get("initialize");
			const toolsList = budgets.get("toolsList");
			const firstCatalog = budgets.get("firstCatalog");
			const doctor = budgets.get("doctor");
			if (initialize === undefined || toolsList === undefined || firstCatalog === undefined || doctor === undefined) throw new Error("MCP startup budget resolution dropped a phase");
			return ok({
				initialize,
				toolsList,
				firstCatalog,
				doctor
			});
		};
		resolveMcpStartupBudgets = (environment) => {
			const parsed = parseMcpStartupBudgets(environment);
			if (!parsed.ok) throw parsed.error;
			return parsed.value;
		};
		mcpPhaseBudgetRecovery = (budget) => [`The effective ${budget.setting} value for the ${budget.phase} is ${String(budget.milliseconds)} ms (source ${budget.source}; default ${String(budget.defaultMilliseconds)} ms, floor ${String(budget.floorMilliseconds)} ms, maximum ${String(budget.maximumMilliseconds)} ms).`, `Set ${budget.setting} in the environment that starts REA to a positive decimal integer from ${String(budget.floorMilliseconds)} to ${String(budget.maximumMilliseconds)}, then restart REA.`].join(" ");
	})))();
}

// dist/config/mcpToolFamilies.js
var toolFamiliesConstraint, toolFamilyIdSchema, mcpToolFamiliesSchema, parseMcpToolFamilies;
function init_mcpToolFamilies() {
	return (init_mcpToolFamilies = __esmMin((() => {
		init_toolFamilyIds();
		init_optionalSetting();
		toolFamiliesConstraint = `REA_MCP_TOOL_FAMILIES must be a non-empty comma-separated subset of the tool family ids: ${TOOL_FAMILY_IDS.join(", ")}.`;
		toolFamilyIdSchema = z.enum(TOOL_FAMILY_IDS);
		mcpToolFamiliesSchema = z.string().transform((value) => [...new Set(value.split(",").map((family) => family.trim()).filter((family) => family !== ""))]).refine((families) => families.length > 0 && families.every(isToolFamilyId), toolFamiliesConstraint).transform((families) => families.map((family) => toolFamilyIdSchema.parse(family)));
		parseMcpToolFamilies = optionalSettingParser("REA_MCP_TOOL_FAMILIES", mcpToolFamiliesSchema, toolFamiliesConstraint);
	})))();
}

export { COMPACT_INPUT_SCHEMA_PRESENTATION, advertisedToolPresentation, init_mcpOutputSchemaProfile, init_mcpSchemaPresentation, init_mcpStartupBudgets, init_mcpToolCatalogProfile, init_mcpToolFamilies, mcpDoctorDeadlineMsSchema, mcpFirstCatalogBudgetMsSchema, mcpInitializeBudgetMsSchema, mcpOutputSchemaProfileSchema, mcpPhaseBudgetRecovery, mcpToolCatalogProfileSchema, mcpToolFamiliesSchema, mcpToolsListBudgetMsSchema, parseMcpOutputSchemaProfile, parseMcpStartupBudgets, parseMcpToolCatalogProfile, parseMcpToolFamilies, resolveMcpOutputSchemaProfile, toolFamiliesConstraint };