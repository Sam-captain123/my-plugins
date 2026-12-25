export const writeCliProgressLine = (update) => {
    process.stderr.write(`${JSON.stringify({ rea_progress: update })}\n`);
};
export const cliProgressReporter = {
    report: async (update) => {
        writeCliProgressLine(update);
    },
};
