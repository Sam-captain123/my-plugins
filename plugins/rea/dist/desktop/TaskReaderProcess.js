import { randomUUID } from "node:crypto";
import { capturedProviderOutput } from "../process/capturedProviderOutput.js";
import { runOwnedCommand } from "../process/OwnedCommand.js";
const RUNNER_OUTPUT_BYTES = 2 * 1024 * 1024;
export const runReaderHere = async (argv, timeoutS, signal) => {
    const [command = "", ...rest] = argv;
    const snapshot = await runOwnedCommand({
        command,
        arguments: rest,
        runId: randomUUID(),
        expectedCommand: null,
        sweepTokenOwnedProcesses: true,
    }, {
        timeoutMs: timeoutS * 1000,
        diagnosticBytes: RUNNER_OUTPUT_BYTES,
        acceptNonZeroExit: true,
    }, signal === undefined ? {} : { signal });
    const { exit_code, stdout, stderr } = capturedProviderOutput(snapshot);
    return {
        exit_code: exit_code ?? null,
        stdout,
        stderr,
        timed_out: false,
    };
};
