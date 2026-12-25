import { recordedControlSchemas } from "../domain/analysisSettingDefinitions.js";
import { MCP_TARGET_FAILURE_SPELLING, renderTargetFailureRecovery, TARGET_FAILURE_KINDS, } from "../domain/targetFailure.js";
import { MCP_INPUT_SCHEMA_SPELLING, renderInputSchemaRemediation, } from "../domain/analysisErrorPresentation.js";
import { isRecord } from "../kernel/isRecord.js";
import { cliCommandForOperation, } from "./commandRegistry.js";
const projectedCommand = (context, operation) => cliCommandForOperation(operation, context.commands, context.cliName ?? "rea", context.recordedCommands);
export const projectCliAnalysisResult = (result) => (result.ok ? result.value : result.error);
const orderedOperations = (operations, errorOperation) => {
    if (typeof errorOperation !== "string" || operations.length <= 1)
        return operations;
    const matching = operations.filter(({ name }) => name === errorOperation);
    if (matching.length === 0)
        return operations;
    return [
        ...matching,
        ...operations.filter(({ name }) => name !== errorOperation),
    ];
};
const withProjectedErrorDetails = (error, fields, remediation, details) => {
    let patch;
    for (const [name, value] of Object.entries(fields))
        if (value !== undefined)
            (patch ??= {})[name] = value;
    if (patch === undefined && remediation === undefined)
        return error;
    return {
        ...error,
        ...(remediation === undefined ? {} : { remediation }),
        details: {
            ...(details ?? error.details),
            ...patch,
        },
    };
};
export const projectCliInputFields = (output, binding) => {
    const error = output;
    if (!isRecord(error) ||
        typeof error.code !== "string" ||
        !isRecord(error.details))
        return output;
    const operations = binding.operations === undefined
        ? [{ name: binding.operation, flags: binding.flags }]
        : orderedOperations(binding.operations, error.details.operation);
    const issues = renamedIssues(error, error.details, binding);
    const remediation = cliConflictRemediation(error, error.details, binding);
    const inputs = renamedTargetInputs(error.details, binding);
    const limit = flaggedLimit(error.details.limit, operations);
    const relatedFlags = binding.operations === undefined &&
        error.details.operation !== binding.operation
        ? undefined
        : relatedCliFlagsFromOperations(error.details, operations);
    return withProjectedErrorDetails(error, { issues, inputs, limit, related_cli_flags: relatedFlags }, remediation);
};
export const projectCliCommandOutput = (output, context) => {
    const candidate = output;
    if (!isRecord(candidate))
        return output;
    if (typeof candidate.code === "string" && isRecord(candidate.details))
        return projectErrorRecord(candidate, context);
    const { error } = candidate;
    if (isRecord(error) && typeof error.code === "string") {
        const nested = projectErrorRecord(error, context);
        return nested === error
            ? output
            : { ...candidate, error: nested };
    }
    return output;
};
const projectErrorRecord = (error, context) => {
    const { details } = error;
    if (!isRecord(details))
        return error;
    const operations = orderedOperations(context.operations, details.operation);
    const limit = isRecord(details.limit) && Object.hasOwn(details.limit, "cli_flag")
        ? undefined
        : flaggedLimit(details.limit, operations);
    const relatedFlags = Object.hasOwn(details, "related_cli_flags")
        ? undefined
        : relatedCliFlagsFromOperations(details, operations);
    const relatedCommands = Object.hasOwn(details, "related_cli_commands")
        ? undefined
        : relatedCliCommands(details, context);
    const secondaryFailures = projectedSecondaryFailures(details.secondary_failures, context);
    const remediation = cliTargetFailureRemediation(error, details, context) ??
        cliInputSchemaRemediation(error, details, context);
    return withProjectedErrorDetails(error, {
        limit,
        related_cli_flags: relatedFlags,
        related_cli_commands: relatedCommands,
        secondary_failures: secondaryFailures,
    }, remediation, details);
};
const stringList = (value) => Array.isArray(value)
    ? value.filter((item) => typeof item === "string")
    : [];
const isTargetFailureKind = (value) => typeof value === "string" &&
    TARGET_FAILURE_KINDS.includes(value);
const targetInputFields = (details) => Array.isArray(details.inputs)
    ? details.inputs.flatMap((input) => isRecord(input) && typeof input.field === "string" ? [input.field] : [])
    : [];
const cliConflictRemediation = (error, details, binding) => {
    const { remediation } = error;
    if (details.operation !== binding.operation ||
        details.failure_kind !== "conflict" ||
        typeof details.format !== "string" ||
        !isRecord(remediation) ||
        typeof remediation.action !== "string")
        return undefined;
    const inputFields = targetInputFields(details);
    if (inputFields.length === 0)
        return undefined;
    const mcpFacts = {
        operation: binding.operation,
        kind: "conflict",
        format: details.format,
        inputFields,
    };
    const mcp = renderTargetFailureRecovery(mcpFacts, MCP_TARGET_FAILURE_SPELLING);
    if (!remediation.action.startsWith(mcp))
        return undefined;
    const cliInputFields = inputFields.map((field) => {
        const flag = cliFlagFor(field, binding);
        if (flag !== undefined)
            return flag;
        return Object.hasOwn(binding.fields, field)
            ? (binding.fields[field] ?? field)
            : field;
    });
    const cli = renderTargetFailureRecovery({ ...mcpFacts, inputFields: cliInputFields }, MCP_TARGET_FAILURE_SPELLING);
    return cli === mcp
        ? undefined
        : {
            ...remediation,
            action: `${cli}${remediation.action.slice(mcp.length)}`,
        };
};
const cliTargetFailureRemediation = (error, details, context) => {
    const { remediation, retry_class: retryClass } = error;
    if (!isRecord(remediation) ||
        typeof remediation.action !== "string" ||
        !isTargetFailureKind(details.failure_kind) ||
        typeof details.format !== "string" ||
        typeof details.operation !== "string" ||
        (details.failure_kind === "io" &&
            (error.code === "cleanup_incomplete" || typeof retryClass !== "string")))
        return undefined;
    const inputFields = targetInputFields(details);
    const facts = {
        operation: details.operation,
        kind: details.failure_kind,
        format: details.format,
        inputFields,
        transient: retryClass === "same_call",
        alternatives: {
            operations: stringList(details.related_operations),
            providers: stringList(details.related_providers),
        },
    };
    const mcp = renderTargetFailureRecovery(facts, MCP_TARGET_FAILURE_SPELLING);
    if (!remediation.action.startsWith(mcp))
        return undefined;
    const spelling = {
        operation: (operation) => projectedCommand(context, operation) ?? operation,
        provider: (providerId) => `--provider ${providerId}`,
    };
    const operations = orderedOperations(context.operations, details.operation);
    const cliInputFields = inputFields.map((field) => cliFlagForOperations(field, operations) ?? field);
    const cliOperations = facts.alternatives?.operations?.filter((operation) => projectedCommand(context, operation) !== undefined);
    const cliProviders = facts.alternatives?.providers;
    const cliFacts = {
        ...facts,
        inputFields: cliInputFields,
        alternatives: {
            ...(cliOperations === undefined ? {} : { operations: cliOperations }),
            ...(cliProviders === undefined ? {} : { providers: cliProviders }),
        },
    };
    const cli = renderTargetFailureRecovery(cliFacts, spelling);
    return cli === mcp
        ? undefined
        : {
            ...remediation,
            action: `${cli}${remediation.action.slice(mcp.length)}`,
        };
};
const cliInputSchemaRemediation = (error, details, context) => {
    const { remediation } = error;
    if (typeof details.operation !== "string" ||
        !isRecord(remediation) ||
        typeof remediation.action !== "string")
        return undefined;
    const operation = details.operation;
    const mcp = renderInputSchemaRemediation(operation, MCP_INPUT_SCHEMA_SPELLING);
    const index = remediation.action.indexOf(mcp);
    if (index < 0)
        return undefined;
    const command = projectedCommand(context, operation);
    if (command === undefined)
        return undefined;
    const spelling = {
        subject: () => command,
        includeCatalogRefresh: false,
    };
    const cli = renderInputSchemaRemediation(operation, spelling);
    return cli === mcp
        ? undefined
        : {
            ...remediation,
            action: `${remediation.action.slice(0, index)}${cli}${remediation.action.slice(index + mcp.length)}`,
        };
};
const projectedSecondaryFailures = (secondary, context) => {
    if (!Array.isArray(secondary) || secondary.length === 0)
        return undefined;
    let changed = false;
    const mapped = secondary.map((item) => {
        if (!isRecord(item) || typeof item.code !== "string")
            return item;
        const next = projectErrorRecord(item, context);
        if (next !== item)
            changed = true;
        return next;
    });
    return changed ? mapped : undefined;
};
const relatedCliFlagsFromOperations = (details, operations) => {
    if (!Array.isArray(details.related_parameters) || operations.length === 0)
        return undefined;
    const flags = {};
    for (const parameter of details.related_parameters) {
        if (typeof parameter !== "string")
            continue;
        const flag = cliFlagForOperations(parameter, operations);
        if (flag !== undefined)
            flags[parameter] = flag;
    }
    return Object.keys(flags).length === 0 ? undefined : flags;
};
const relatedCliCommands = (details, context) => {
    if (!Array.isArray(details.related_operations))
        return undefined;
    const commands = {};
    for (const operation of details.related_operations) {
        if (typeof operation !== "string")
            continue;
        const command = projectedCommand(context, operation);
        if (command !== undefined)
            commands[operation] = command;
    }
    return Object.keys(commands).length === 0 ? undefined : commands;
};
const renamedIssues = (error, details, binding) => {
    if (details.operation !== binding.operation ||
        !Array.isArray(details.issues) ||
        (error.code !== "invalid_request" &&
            !(error.code === "cleanup_incomplete" &&
                details.execution_failure === "invalid_request")))
        return undefined;
    let changed = false;
    const issues = details.issues.map((issue) => {
        if (!isRecord(issue) || !Array.isArray(issue.path))
            return issue;
        const field = issue.path[0];
        if (typeof field !== "string" || !Object.hasOwn(binding.fields, field))
            return issue;
        const alias = binding.fields[field];
        if (alias === undefined || alias === field)
            return issue;
        changed = true;
        return { ...issue, path: [alias, ...issue.path.slice(1)] };
    });
    return changed ? issues : undefined;
};
const renamedTargetInputs = (details, binding) => {
    if (details.operation !== binding.operation || !Array.isArray(details.inputs))
        return undefined;
    let changed = false;
    const inputs = details.inputs.map((input) => {
        if (!isRecord(input) || typeof input.field !== "string")
            return input;
        const alias = Object.hasOwn(binding.fields, input.field)
            ? binding.fields[input.field]
            : undefined;
        if (alias === undefined || alias === input.field)
            return input;
        changed = true;
        return { ...input, field: alias };
    });
    return changed ? inputs : undefined;
};
const limitParameter = (limit) => isRecord(limit) &&
    typeof limit.parameter === "string" &&
    (limit.control_kind === "parameter" || typeof limit.setting === "string")
    ? limit.parameter
    : undefined;
const cliFlagFor = (parameter, { flags }) => {
    const segments = parameter.split(".");
    for (let length = segments.length; length > 0; length -= 1) {
        const flag = flags[segments.slice(0, length).join(".")];
        if (flag !== undefined)
            return flag;
    }
    return undefined;
};
const cliFlagForOperations = (parameter, operations) => {
    for (const operation of operations) {
        const flag = cliFlagFor(parameter, operation);
        if (flag !== undefined)
            return flag;
    }
    return undefined;
};
export const cliRefusalSpelling = (context, selectedCommand) => {
    const controls = orderedOperations(context.operations, undefined);
    return {
        operationLabel: (operation) => projectedCommand(context, operation),
        callerLifetime: "invocation",
        control: (parameter, operation) => {
            const operations = orderedOperations(context.operations, operation);
            const flag = cliFlagForOperations(parameter, operations);
            if (flag === undefined)
                return parameter;
            return operations.some(({ flags }) => flags[parameter] === flag)
                ? flag
                : `${parameter} (in ${flag})`;
        },
        call: (operation) => {
            const selected = controls.find(({ name }) => name === operation);
            const command = selectedCommand !== undefined && selected !== undefined
                ? `${context.cliName ?? "rea"} ${selectedCommand}${selected.selector === undefined ? "" : ` ${selected.selector}`}`
                : projectedCommand(context, operation);
            return command === undefined
                ? `the next ${operation} call`
                : `the next ${command} run`;
        },
        providerSelection: (providerId) => {
            const provider = cliFlagForOperations("provider_id", controls);
            if (provider === undefined)
                return undefined;
            return `${provider} ${providerId}`;
        },
    };
};
const flaggedLimit = (limit, operations) => {
    const parameter = limitParameter(limit);
    const flag = parameter === undefined
        ? undefined
        : cliFlagForOperations(parameter, operations);
    return flag === undefined || !isRecord(limit)
        ? undefined
        : { ...limit, cli_flag: flag };
};
const WRAPPER_TYPES = new Set([
    "optional",
    "nonoptional",
    "nullable",
    "default",
    "prefault",
    "readonly",
    "catch",
]);
const schemaDef = (node) => node._zod.def;
const enteredChildren = (def) => {
    if (WRAPPER_TYPES.has(def.type))
        return [def.innerType];
    if (def.type === "pipe")
        return [def.out];
    if (def.type === "union")
        return def.options;
    if (def.type === "array")
        return [def.element];
    if (def.type === "object")
        return Object.values(def.shape);
    return [];
};
const controlReach = new WeakMap();
const visitControlReach = (node, visiting) => {
    const known = controlReach.get(node);
    if (known !== undefined)
        return { reaches: known, lowest: Infinity };
    const active = visiting.get(node);
    if (active !== undefined)
        return { reaches: false, lowest: active };
    if (recordedControlSchemas.has(node)) {
        controlReach.set(node, true);
        return { reaches: true, lowest: Infinity };
    }
    const depth = visiting.size;
    visiting.set(node, depth);
    let lowest = Infinity;
    let reaches = false;
    for (const child of enteredChildren(schemaDef(node))) {
        const visited = visitControlReach(child, visiting);
        lowest = Math.min(lowest, visited.lowest);
        if (visited.reaches) {
            reaches = true;
            break;
        }
    }
    visiting.delete(node);
    if (reaches || lowest >= depth)
        controlReach.set(node, reaches);
    return { reaches, lowest: reaches ? Infinity : lowest };
};
const reachesRecordedControl = (node) => visitControlReach(node, new Map()).reaches;
const cannotSatisfy = (value, option) => {
    const def = schemaDef(option);
    if (def.type === "union")
        return def.options.every((nested) => cannotSatisfy(value, nested));
    if (def.type !== "object")
        return false;
    if (!isRecord(value))
        return true;
    const shape = def.shape;
    const strict = def.catchall?._zod.def.type === "never";
    const literals = Object.entries(option._zod.propValues ?? {});
    return (Object.entries(shape).some(([key, field]) => field._zod.optin === undefined && !Object.hasOwn(value, key)) ||
        (strict && Object.keys(value).some((key) => !Object.hasOwn(shape, key))) ||
        literals.some(([key, values]) => !values.has(value[key])));
};
const producedUnionOption = (value, options) => {
    const possible = options.filter((option) => !cannotSatisfy(value, option));
    if (possible.length === 1)
        return reachesRecordedControl(possible[0]) ? possible[0] : undefined;
    const last = possible.findLastIndex(reachesRecordedControl);
    for (const option of possible.slice(0, last + 1))
        if (option.safeParse(value).success)
            return reachesRecordedControl(option) ? option : undefined;
    return undefined;
};
const recordedControlValues = (output, schema) => {
    const found = [];
    const pending = [[output, schema]];
    while (pending.length > 0) {
        const [value, node] = pending.pop();
        if (value === undefined || !reachesRecordedControl(node))
            continue;
        if (recordedControlSchemas.has(node)) {
            if (node.safeParse(value).success)
                found.push(value);
            continue;
        }
        const def = schemaDef(node);
        if (WRAPPER_TYPES.has(def.type)) {
            pending.push([value, def.innerType]);
        }
        else if (def.type === "pipe") {
            pending.push([value, def.out]);
        }
        else if (def.type === "union") {
            const option = producedUnionOption(value, def.options);
            if (option !== undefined)
                pending.push([value, option]);
        }
        else if (def.type === "array" && Array.isArray(value)) {
            for (const item of value)
                pending.push([item, def.element]);
        }
        else if (def.type === "object" && isRecord(value)) {
            const shape = def.shape;
            for (const [key, field] of Object.entries(shape))
                if (Object.hasOwn(value, key))
                    pending.push([value[key], field]);
        }
    }
    return found;
};
export const failurePartialObservation = (output, operation) => {
    const failure = output;
    if (!isRecord(failure) || !isRecord(failure.details))
        return undefined;
    const partial = failure.details.partial_observation;
    return isRecord(partial) && partial.operation === operation
        ? partial
        : undefined;
};
export const cliResultControlsIn = (output, schema, binding) => {
    const controls = {};
    for (const value of recordedControlValues(output, schema)) {
        const parameter = limitParameter(value);
        const flag = parameter === undefined ? undefined : cliFlagFor(parameter, binding);
        if (parameter !== undefined && flag !== undefined)
            controls[parameter] = flag;
    }
    return controls;
};
