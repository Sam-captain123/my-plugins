import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { processWorkerCleanup } from "../../process/OwnedWorkerRuntime.js";
import { readCompletedCommandAnswer } from "../../process/readCompletedCommandAnswer.js";
import { readerFailure, retainReaderCleanup, } from "./DesktopTaskReaderCleanup.js";
import { READER_RUNNER_SLACK_S, readerAnswerView, readerCommand, readerTimeout, } from "../../domain/desktop/appTaskReaders.js";
export const readerViewsOfBytes = async (readers, bytesOf, run) => {
    const views = new Map();
    if (readers.length > 0)
        await processWorkerCleanup.retry();
    const absent = [];
    for (const reader of readers) {
        let file;
        try {
            file = await bytesOf(reader);
        }
        catch (cause) {
            throw readerFailure(cause, { views, absent });
        }
        if (file.kind === "absent") {
            absent.push(reader.id);
            continue;
        }
        if (file.kind === "error") {
            views.set(reader.id, { format: null, view: null, error: file.error });
            continue;
        }
        const folder = await mkdtemp(join(tmpdir(), "rea-")).catch((cause) => {
            throw readerFailure(cause, { views, absent });
        });
        let failure;
        try {
            const path = join(folder, "source");
            await writeFile(path, file.bytes);
            const result = await run(readerCommand(reader, path, folder), readerTimeout(reader) + READER_RUNNER_SLACK_S);
            if (result.exit_code !== 0 || result.timed_out)
                throw new Error(`REA's reader runner for ${reader.id} ${result.timed_out ? "timed out" : `exited ${String(result.exit_code)}`}: ${result.stderr.slice(-1024) || result.stdout.slice(-1024)}`);
            const view = readerAnswerView(result.stdout);
            if (view === undefined)
                absent.push(reader.id);
            else
                views.set(reader.id, view);
        }
        catch (cause) {
            failure = { cause };
            const completed = readCompletedCommandAnswer(cause, (stdout) => ({
                view: readerAnswerView(stdout),
            }));
            if (completed !== undefined) {
                if (completed.view === undefined)
                    absent.push(reader.id);
                else
                    views.set(reader.id, completed.view);
            }
        }
        const facts = { views, absent };
        const retained = retainReaderCleanup(folder, failure?.cause, facts);
        if (retained !== undefined)
            throw retained;
        try {
            await rm(folder, { recursive: true, force: true });
        }
        catch (cause) {
            throw retainReaderCleanup(folder, failure?.cause, facts, { cause });
        }
        if (failure !== undefined)
            throw readerFailure(failure.cause, facts);
    }
    return views;
};
