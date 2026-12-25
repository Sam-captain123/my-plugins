import { constants } from "node:buffer";
import { estimateTokenCount } from "tokenx";
import { AnalysisResourceConstraintError } from "../domain/analysisErrorCore.js";
import { fixedAllowanceOptions } from "../domain/fixedAllowanceRemediation.js";
import { projectAnalysisError, } from "../domain/analysisErrorProjection.js";
import { jsonLinesErrorRecord, jsonLinesParts, jsonLinesRecords, prepareJsonLines, } from "./jsonLines.js";
import { jsonLineParts, jsonTextForTokenCount, writeJsonOutput, writeOutputParts, writeOutputText, } from "./jsonOutput.js";
import { retainCliPublicationOnError } from "./cliEvidencePublication.js";
export const writeCliJsonLines = async (options, destination) => {
    const { source, selected, operationFailure } = options;
    const meta = {
        command: options.command,
        duration: options.duration,
        ...(options.cliControls === undefined
            ? {}
            : { cli_controls: { ...options.cliControls } }),
    };
    const envelope = (data) => options.fullOutput ? { ok: true, data, meta } : data;
    const writeFailure = (error) => writeJsonOutput(jsonLinesErrorRecord(options.fullOutput ? { ok: false, error, meta } : error), destination, "jsonl");
    if (operationFailure !== undefined) {
        await writeFailure(operationFailure);
        return undefined;
    }
    const plan = prepareJsonLines(envelope(selected), {
        command: options.command,
        source: envelope(source),
        ...(options.filterOutput === undefined
            ? {}
            : { filter: options.filterOutput }),
        ...(options.filterPaths === undefined
            ? {}
            : { filterPaths: options.filterPaths }),
        fullOutput: options.fullOutput,
    });
    if (!plan.ok) {
        const error = projectAnalysisError(retainCliPublicationOnError(plan.error));
        await writeFailure(error);
        return error;
    }
    if (!options.tokenCount) {
        await writeOutputParts(destination, jsonLinesParts(plan.value));
        return undefined;
    }
    let count = 0;
    for (const record of jsonLinesRecords(plan.value)) {
        const formatted = jsonTextForTokenCount(() => jsonLineParts(record));
        if (!formatted.ok) {
            const error = projectAnalysisError(retainCliPublicationOnError(new AnalysisResourceConstraintError(options.command, "memory", "A JSON Lines record exceeds the token estimator's runtime string limit.", {
                formatted_characters: formatted.error,
                max_string_characters: constants.MAX_STRING_LENGTH,
            }, fixedAllowanceOptions("The JavaScript runtime single-string length limit", "output", {
                limit: constants.MAX_STRING_LENGTH,
                unit: "code_units",
                narrowing: "Remove --token-count to stream the records, or select smaller fields with --filter-output.",
            }))));
            await writeFailure(error);
            return error;
        }
        count += estimateTokenCount(formatted.value);
    }
    await writeOutputText(destination, `${count}\n`);
    return undefined;
};
