import { z } from "zod";
import { invariantViolation } from "../domain/internalInvariant.js";
import { CliOutcome, logProjected } from "../cliLogging.js";
import { AnalysisInputError } from "../domain/analysisErrorCore.js";
import { projectAnalysisError } from "../domain/analysisErrorProjection.js";
import { analysisInputErrorFromIssues } from "../domain/inputIssueProjection.js";
import { err, ok } from "../domain/result.js";
import { withCommandCancellation } from "./commandCancellation.js";
import { parseCliJsonInput } from "./cliJsonInput.js";
import { describeContractCommand, describeOperationChoices, } from "./contractCliDescription.js";
import { cliDeliveredEvidence, recordCliResultControls, } from "./cliResultControls.js";
import { cliResultControlsIn, failurePartialObservation, projectCliInputFields, } from "./projectCliAnalysisResult.js";
import { contractDescriptionOperations, distinctOperations, registerCliCommand, } from "./commandRegistry.js";
import { isRecord } from "../kernel/isRecord.js";
import { optionFlagName } from "./optionFields.js";
export const admittedContractInput = (context) => {
    if (context.parsed !== undefined)
        return ok(context.parsed);
    if (context.parseWholeInput === undefined)
        throw invariantViolation(`${context.operation} does not admit its whole contract input on the CLI`);
    return context.parseWholeInput();
};
export const callerTargetPath = ({ operation, callerInputs, }) => {
    const { path } = callerInputs;
    if (typeof path !== "string")
        throw new Error(`${operation} has no caller path field named path`);
    return path;
};
export const projectCliResult = (result, outputSchema, binding) => {
    const output = result instanceof CliOutcome ? result.value : result;
    if (outputSchema !== undefined && Object.keys(binding.flags).length > 0)
        recordCliResultControls(() => cliResultControlsIn(cliDeliveredEvidence() ??
            failurePartialObservation(result instanceof CliOutcome ? result.failurePayload : output, binding.operation) ??
            output, outputSchema, binding));
    return result instanceof CliOutcome
        ? result.projectFailure((value) => projectCliInputFields(value, binding))
        : projectCliInputFields(output, binding);
};
export const admitOpening = (description, values) => description.sessionTarget !== undefined
    ? description.sessionTarget.admitOpening(description.contract.name, values)
    : description.evidenceTargets !== undefined
        ? description.evidenceTargets.admitSource(description.contract.name, values)
        : { ok: true, value: {} };
export const commandPositionals = (description) => [
    ...(description.sessionTarget === undefined
        ? []
        : [description.sessionTarget]),
    ...(description.evidenceTargets?.targets ?? []),
    ...description.parameters.filter(({ positional }) => positional),
    ...description.cliPositionals,
];
export const commandOptions = (description) => {
    const object = z.object(Object.fromEntries([
        ...description.parameters
            .filter(({ positional }) => !positional)
            .map(({ key, schema }) => [key, schema]),
        ...[
            ...(description.sessionTarget?.options ?? []),
            ...(description.evidenceTargets?.options ?? []),
        ].map(({ key, schema }) => [key, schema]),
        ...description.cliOnlyOptions.map(({ key, schema }) => [key, schema]),
        ...description.parameters.flatMap(({ selectorOption }) => [selectorOption, selectorOption?.alternative].flatMap((option) => option === undefined ? [] : [[option.key, option.schema]])),
    ]));
    const constrained = description.optionConstraints === undefined
        ? object
        : object.meta(description.optionConstraints);
    const { checkOptions } = description;
    return checkOptions === undefined
        ? constrained
        : constrained.superRefine((parsed, context) => {
            for (const { path, issue } of checkOptions(parsed))
                context.addIssue({ ...issue, path: [...path] });
        });
};
export const registerContractCommand = (cli, logger, contract, projection, run) => {
    const description = describeContractCommand(contract, projection);
    const chosen = describeOperationChoices(description, projection);
    const positionals = commandPositionals(description);
    const alias = Object.fromEntries(description.parameters.flatMap(({ key, alias: short, positional }) => short === undefined || positional ? [] : [[key, short]]));
    registerCliCommand(cli, description.command, {
        description: description.description,
        ...(positionals.length === 0
            ? {}
            : {
                args: z.object(Object.fromEntries(positionals.map(({ key, schema }) => [key, schema]))),
            }),
        options: commandOptions(description),
        ...(Object.keys(alias).length === 0 ? {} : { alias }),
        run: ({ args, options, }) => {
            const values = { ...options, ...args };
            for (const { key, selectorOption } of description.parameters)
                if (selectorOption !== undefined) {
                    values[key] = args?.[key];
                    for (const option of [selectorOption, selectorOption.alternative])
                        if (option !== undefined)
                            values[option.valueKey] = options[option.key];
                }
            const selected = projection.operationBy === undefined
                ? description
                : (chosen.get(values[projection.operationBy.option]) ??
                    description);
            return withCommandCancellation((signal) => logProjected(logger, description.command, async () => {
                const options = selected.admitDeliveryOptions(values);
                if (!options.ok)
                    return projectAnalysisError(options.error);
                const read = await readJsonInputs(selected, options.value, signal);
                if (!read.ok)
                    return read.error;
                const admitted = selected.admit(read.value);
                if (!admitted.ok)
                    return projectCliInputFields(projectAnalysisError(admitted.error), selected.inputBinding);
                const opening = admitOpening(selected, values);
                if (!opening.ok)
                    return projectAnalysisError(opening.error);
                const operations = contractDescriptionOperations(selected);
                const resultBinding = description.evidenceTargets === undefined
                    ? { ...selected.inputBinding, operations }
                    : {
                        ...selected.inputBinding,
                        operations,
                        flags: {
                            ...description.evidenceTargets.sourceFlags,
                            ...selected.inputBinding.flags,
                        },
                    };
                return projectCliResult(await run(admitted.value.input, {
                    signal,
                    operation: selected.contract.name,
                    callerInputs: selected.callerInputs(values),
                    sessionTarget: description.sessionTarget === undefined
                        ? undefined
                        : values[description.sessionTarget.key],
                    evidenceTargets: description.evidenceTargets === undefined
                        ? undefined
                        : {
                            source: description.evidenceTargets.source,
                            sourceFlags: description.evidenceTargets.sourceFlags,
                            targets: description.evidenceTargets.targets.map(({ field, key }) => ({
                                field,
                                key,
                                target: values[key],
                            })),
                        },
                    opening: opening.value,
                    delivery: admitted.value.delivery,
                    parsed: admitted.value.parsed,
                    parseWholeInput: admitted.value.parseWholeInput,
                    checked: read.checked,
                    cliOptions: selected.cliOptionValues(values),
                }), selected.contract.outputSchema, resultBinding);
            }));
        },
    }, {
        operations: distinctOperations([
            ...contractDescriptionOperations(description),
            ...[...chosen.entries()].flatMap(([value, choice]) => contractDescriptionOperations(choice, {
                selector: `--${optionFlagName(projection.operationBy.option)} ${String(value)}`,
            })),
        ]),
        source: { kind: "contract", description },
    });
};
export const jsonInputKeys = (description) => new Set(description.parameters
    .filter(({ jsonInput }) => jsonInput)
    .map(({ key }) => key));
export const readJsonInputs = async (description, values, signal, keys = jsonInputKeys(description)) => {
    const decoded = { ...values };
    const checked = {};
    for (const { field, key, runtimeJson, checkJsonInput, } of description.parameters) {
        const text = values[key];
        if (!keys.has(key) || typeof text !== "string")
            continue;
        const parsed = await parseCliJsonInput(text, description.contract.name, signal);
        if (!parsed.ok)
            return {
                ok: false,
                error: keepsOwnFailure(parsed.error)
                    ? parsed.error
                    : projectAnalysisError(new AnalysisInputError(description.contract.name, undefined, [
                        {
                            path: [key],
                            reason: "invalid_format",
                            expected: "JSON",
                            ...(runtimeJson === undefined
                                ? {}
                                : { message: runtimeJson }),
                        },
                    ])),
            };
        decoded[key] = parsed.value;
        if (checkJsonInput === undefined)
            continue;
        const admitted = checkJsonInput(parsed.value);
        if (!admitted.ok)
            return {
                ok: false,
                error: projectCliInputFields(projectAnalysisError(admitted.error), description.inputBinding),
            };
        checked[field] = admitted.value;
    }
    return { ok: true, value: decoded, checked };
};
const keepsOwnFailure = (error) => isRecord(error) &&
    ("input_path" in error ||
        error.code === "cancelled");
