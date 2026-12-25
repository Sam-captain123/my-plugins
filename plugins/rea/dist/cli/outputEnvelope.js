/*
 * The failure envelope, its terminal rendering and the token window of
 * dispatcher-written documents are adapted from Incur's CLI output.
 * Copyright (c) 2025-present weth, LLC
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to
 * deal in the Software without restriction, including without limitation the
 * rights to use, copy, modify, merge, publish, distribute, sublicense, and/or
 * sell copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in
 * all copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
 * FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS
 * IN THE SOFTWARE.
 */
import { estimateTokenCount } from "tokenx";
import { renderCliDocument, } from "./cliOutput.js";
import { jsonLinesErrorRecord } from "./jsonLines.js";
import { formatTokenWindow } from "./tokenWindow.js";
export const cliFailurePresentation = (controls, human, format = controls.format) => ({
    format: format === "csv" || format === "tsv" ? "json" : format,
    human,
    fullOutput: controls.fullOutput,
    tokenCount: controls.tokenCount,
    tokenLimit: controls.tokenLimit,
    tokenOffset: controls.tokenOffset,
});
const humanError = ({ code, message }) => `${code === "UNKNOWN" || code === "COMMAND_NOT_FOUND" ? "Error" : `Error (${code})`}: ${message}`;
export const formatCliCallToAction = ({ description, commands, }) => {
    const width = Math.max(...commands.map(({ command }) => command.length));
    return [
        "",
        description,
        ...commands.map(({ command, description: comment }) => `  ${command}${comment === undefined ? "" : `  ${"".padEnd(width - command.length)}# ${comment}`}`),
    ].join("\n");
};
const line = (text) => text.endsWith("\n") ? text : `${text}\n`;
export const renderFailure = (failure, { command, duration, }, cta, presentation, stdoutIsTerminal) => {
    const { format } = presentation;
    const encode = (value) => renderCliDocument(value, format, stdoutIsTerminal).replace(/\n$/u, "");
    const meta = { command, ...(cta === undefined ? {} : { cta }), duration };
    const envelope = (error, nextOffset) => ({
        ok: false,
        error,
        meta: nextOffset === undefined ? meta : { ...meta, nextOffset },
    });
    const bare = cta === undefined ? failure : { ...failure, cta };
    const document = presentation.fullOutput ? envelope(failure) : bare;
    if (format === "jsonl")
        return renderCliDocument(jsonLinesErrorRecord(document), "jsonl", false);
    if (presentation.tokenCount)
        return line(String(estimateTokenCount(line(encode(document)))));
    if (presentation.human &&
        !presentation.fullOutput &&
        presentation.tokenLimit === undefined &&
        presentation.tokenOffset === undefined)
        return (line(humanError(failure)) +
            (cta === undefined ? "" : line(formatCliCallToAction(cta))));
    if (presentation.fullOutput) {
        const window = formatTokenWindow(encode(failure), presentation);
        return line(encode(window.truncated ? envelope(window.text, window.nextOffset) : document));
    }
    return line(formatTokenWindow(encode(bare), presentation).text);
};
