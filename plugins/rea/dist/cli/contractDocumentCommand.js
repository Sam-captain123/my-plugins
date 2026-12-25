import { z } from "zod";
import { logProjected } from "../cliLogging.js";
import { projectAnalysisError } from "../domain/analysisErrorProjection.js";
import { analysisInputErrorFromIssues } from "../domain/inputIssueProjection.js";
import { err, ok } from "../domain/result.js";
import { withCommandCancellation } from "./commandCancellation.js";
import { parseCliJsonInput, resolveCliJsonPaths } from "./cliJsonInput.js";
import { jsonInputArgument } from "./jsonInputArgument.js";
import { describeContractDocumentCommand, } from "./contractCliDocumentDescription.js";
import { contractDescriptionOperations, registerCliCommand, } from "./commandRegistry.js";
const refusedDocumentFieldError = (operation, refusals, document) => {
    const issues = Object.entries(refusals)
        .filter(([field]) => Object.hasOwn(document, field))
        .map(([field, message]) => ({
        code: "custom",
        path: [field],
        message,
        input: document[field],
    }));
    return issues.length === 0
        ? undefined
        : analysisInputErrorFromIssues(operation, issues, document);
};
export const registerContractDocumentCommand = (cli, logger, contract, projection, run) => {
    const description = describeContractDocumentCommand(contract, projection);
    const options = Object.fromEntries([
        ...(description.sessionTarget?.options ?? []),
        ...description.deliveryOptions,
        ...description.cliOnlyOptions,
    ].map(({ key, schema }) => [key, schema]));
    registerCliCommand(cli, description.command, {
        description: description.description,
        args: z.object({
            ...(description.sessionTarget === undefined
                ? {}
                : {
                    [description.sessionTarget.key]: description.sessionTarget.schema,
                }),
            [description.key]: jsonInputArgument(description.documentDescription, description.content),
        }),
        ...(Object.keys(options).length === 0
            ? {}
            : { options: z.object(options) }),
        run: ({ args, options: values, }) => withCommandCancellation((signal) => logProjected(logger, description.command, async () => {
            const delivery = description.admitDelivery(values);
            if (!delivery.ok)
                return projectAnalysisError(delivery.error);
            const opening = description.sessionTarget === undefined
                ? ok({})
                : description.sessionTarget.admitOpening(description.contract.name, { ...values, ...args });
            if (!opening.ok)
                return projectAnalysisError(opening.error);
            const decoded = await parseCliJsonInput(args[description.key], contract.name, signal);
            if (!decoded.ok)
                return decoded.error;
            const refused = typeof decoded.value === "object" && decoded.value !== null
                ? refusedDocumentFieldError(contract.name, description.documentRefusals, decoded.value)
                : undefined;
            if (refused !== undefined)
                return projectAnalysisError(refused);
            const document = resolveCliJsonPaths(decoded.value, description.callerPaths);
            let admitted;
            const parseWholeInput = () => (admitted ??= (() => {
                const parsed = contract.inputSchema.safeParse(document);
                return parsed.success
                    ? ok(parsed.data)
                    : err(analysisInputErrorFromIssues(contract.name, parsed.error.issues, decoded.value));
            })());
            return run(document, {
                signal,
                operation: contract.name,
                spelled: decoded.value,
                parsed: undefined,
                parseWholeInput,
                frame: description.content,
                delivery: delivery.value,
                opening: opening.value,
                sessionTarget: description.sessionTarget === undefined
                    ? undefined
                    : args[description.sessionTarget.key],
                cliOptions: description.cliOptionValues(values),
            });
        })),
    }, {
        operations: contractDescriptionOperations(description),
        source: { kind: "document", description },
    });
};
