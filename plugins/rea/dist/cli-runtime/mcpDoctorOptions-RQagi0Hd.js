import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { CLI_DOCUMENT_OUTPUT_FORMATS, CLI_OUTPUT_FORMATS, init_cliOutput } from "./cliOutput-BEhRRYpR.js";
import { declaredOptionType, init_optionFields, optionFlagName } from "./optionFields-ZPWl1S9e.js";
import { z } from "zod";

// dist/cli/help.js
var CLI_CUSTOM_GLOBAL_OPTIONS, commandGlobalOptions, alignedRows, typeName, shownDefault, fieldDescription, fields, optionRow, optionRows, synopsis, globalOptionRows, globalOptionsLines, title, formatCommandHelp, formatRegisteredCommandHelp, formatCommandListHelp;
function init_help() {
	return (init_help = __esmMin((() => {
		init_cliOutput();
		init_optionFields();
		CLI_CUSTOM_GLOBAL_OPTIONS = z.object({ timings: z.boolean().default(false).describe("Write measured command timing to stderr.") });
		commandGlobalOptions = {
			formats: CLI_OUTPUT_FORMATS,
			custom: CLI_CUSTOM_GLOBAL_OPTIONS
		};
		alignedRows = (rows, padEmptyDescriptions = true) => {
			const width = Math.max(...rows.map(({ name }) => name.length));
			return rows.map(({ name, description }) => !padEmptyDescriptions && !description ? `  ${name}` : `  ${name}${" ".repeat(width - name.length)}  ${description ?? ""}`);
		};
		typeName = (field) => {
			const type = declaredOptionType(field);
			if (type instanceof z.ZodString) return "string";
			if (type instanceof z.ZodNumber) return "number";
			if (type instanceof z.ZodBoolean) return "boolean";
			if (type instanceof z.ZodArray) return "array";
			if (type instanceof z.ZodEnum) return type.options.map((value) => String(value)).join("|");
			if (type instanceof z.ZodUnion && type.options.every((option) => option instanceof z.ZodLiteral)) return type.options.map((option) => String(option.value)).join("|");
			return "value";
		};
		shownDefault = (field, type) => {
			const metadata = field.meta();
			const value = metadata !== undefined && Object.hasOwn(metadata, "default") ? metadata.default : field instanceof z.ZodDefault ? field.def.defaultValue : field instanceof z.ZodOptional ? shownDefault(field.unwrap(), type) : undefined;
			if (Array.isArray(value) && value.length === 0) return undefined;
			if (type === "boolean" && value === false) return undefined;
			return value;
		};
		fieldDescription = (field, type) => {
			const defaultValue = shownDefault(field, type);
			const description = field.description ?? "";
			return defaultValue === undefined ? description : `${description} (default: ${String(defaultValue)})`;
		};
		fields = (schema) => Object.entries(schema?.shape ?? {}).map(([key, field]) => ({
			key,
			field,
			type: typeName(field)
		}));
		optionRow = (flag, description) => ({
			name: `--${flag}`,
			description
		});
		optionRows = (options, alias) => fields(options).map(({ key, field, type }) => {
			const short = alias?.[key];
			const value = type === "boolean" ? "" : ` <${type}>`;
			const label = `${optionFlagName(key)}${short === undefined ? "" : `, -${short}`}${value}`;
			const description = fieldDescription(field, type);
			return optionRow(label, type === "array" && !/repeat/i.test(field.description ?? "") ? `${description}${description === "" ? "" : " "}(repeat the flag for each value)` : description);
		});
		synopsis = (name, args) => [name, ...args.map(({ key, field, type }) => {
			const label = (type.includes("|") ? type : key) + (type === "array" ? "..." : "");
			return field._zod.optout === "optional" ? `[${label}]` : `<${label}>`;
		})].join(" ");
		globalOptionRows = ({ formats, root }) => [
			optionRow("filter-output <keys>", "Filter output by key paths (e.g. foo,bar.baz,a[0,3])"),
			optionRow(`format <${formats.join("|")}>`, "Output format"),
			...formats.some((format) => format === "csv" || format === "tsv") ? [optionRow("columns <fields>", "Comma-separated row fields for --format csv or tsv, in output order")] : [],
			optionRow("help", "Show help"),
			optionRow("json", "Shorthand for --format json"),
			optionRow("llms, --llms-full", "Print LLM-readable manifest"),
			optionRow("schema", "Show JSON Schema for command"),
			optionRow("token-count", "Print token count of output (instead of output)"),
			optionRow("token-limit <n>", "Limit output to n tokens"),
			optionRow("token-offset <n>", "Skip first n tokens of output"),
			optionRow("full-output", "Show full output envelope"),
			optionRow("no-retain", "Write no over-budget result to the retained-Evidence cache"),
			...root === undefined ? [] : [
				optionRow("mcp", "Start as MCP stdio server"),
				optionRow("update", "Update to latest version"),
				optionRow("version", "Show version")
			]
		].sort((left, right) => left.name.localeCompare(right.name));
		globalOptionsLines = (help) => {
			if (help === undefined) return [];
			const lines = [];
			if (help.root !== undefined) lines.push("", "Integrations:", ...alignedRows(help.root.integrations, false));
			const custom = optionRows(help.custom, undefined);
			if (custom.length > 0) lines.push("", "Custom Global Options:", ...alignedRows(custom));
			lines.push("", "Global Options:", ...alignedRows(globalOptionRows(help)));
			return lines;
		};
		title = (name, help) => {
			const heading = help.version === undefined ? name : `${name}@${help.version}`;
			return help.description === undefined ? heading : `${heading} — ${help.description}`;
		};
		formatCommandHelp = (name, help) => {
			const args = fields(help.args);
			const lines = [
				title(name, help),
				"",
				`Usage: ${synopsis(name, args)}${help.options === undefined ? "" : " [options]"}`
			];
			const argumentRows = args.map(({ key, field, type }) => ({
				name: key,
				description: fieldDescription(field, type)
			}));
			if (argumentRows.length > 0) lines.push("", "Arguments:", ...alignedRows(argumentRows));
			const options = optionRows(help.options, help.alias);
			if (options.length > 0) lines.push("", "Options:", ...alignedRows(options));
			if (help.hint !== undefined) lines.push("", help.hint);
			lines.push(...globalOptionsLines(help.globalOptions));
			return lines.join("\n");
		};
		formatRegisteredCommandHelp = (cli, { name, definition }) => formatCommandHelp(`${cli} ${name}`, {
			description: definition.description,
			args: definition.args,
			options: definition.options,
			alias: definition.alias,
			globalOptions: commandGlobalOptions
		});
		formatCommandListHelp = (name, help) => {
			const lines = [
				title(name, help),
				"",
				`Usage: ${name} <command>`
			];
			if (help.commands.length > 0) lines.push("", "Commands:", ...alignedRows(help.commands, false));
			lines.push(...globalOptionsLines(help.globalOptions));
			return lines.join("\n");
		};
	})))();
}

// dist/cli/mcpDoctorOptions.js
var MCP_DOCTOR_OPTIONS, MCP_DOCTOR_ALIAS;
function init_mcpDoctorOptions() {
	return (init_mcpDoctorOptions = __esmMin((() => {
		init_cliOutput();
		MCP_DOCTOR_OPTIONS = z.object({
			format: z.enum(CLI_DOCUMENT_OUTPUT_FORMATS).optional().describe("Output format"),
			json: z.boolean().optional().describe("Emit the report as JSON"),
			fullOutput: z.boolean().optional().describe("Show the full output envelope"),
			help: z.boolean().optional().describe("Show help")
		});
		MCP_DOCTOR_ALIAS = { help: "h" };
	})))();
}

export { CLI_CUSTOM_GLOBAL_OPTIONS, MCP_DOCTOR_ALIAS, MCP_DOCTOR_OPTIONS, commandGlobalOptions, formatCommandHelp, formatCommandListHelp, formatRegisteredCommandHelp, init_help, init_mcpDoctorOptions };