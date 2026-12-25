import { Readable } from "node:stream";
import { z } from "zod";
import { READER_RUNNER_SLACK_S, readerTimeout, } from "../../domain/desktop/appTaskReaders.js";
import { BuildComputerLongRuns } from "../../desktop/BuildComputerLongRuns.js";
import { AnalysisError } from "../../domain/analysisErrorBase.js";
import { cancelledBy, carriedReason } from "../../domain/analysisErrorCore.js";
import { counted } from "../../domain/desktop/appExportUnowned.js";
import { END_CHECKPOINT } from "../../domain/desktop/buildCapture.js";
import { SIGN_IN_END, SIGN_IN_START, } from "../../domain/desktop/appWithheld.js";
import { redactSecrets, redactSecretsInJson, } from "../../domain/desktop/buildSecrets.js";
import { jsonValueSchema } from "../../domain/jsonValue.js";
import { err, ok } from "../../domain/result.js";
import { AGENTENV_PROVIDER } from "../../desktop/AgentEnvProviderIdentity.js";
import { BUILD_REA_TIMEOUT_S, fetchHomeFolder, } from "../../desktop/BuildComputerController.js";
import { adapterError, ENDS, readOutput, refused, reportedFailure, runRea, WORK, } from "./DesktopBuildCommands.js";
import { scanSeedFile, uncheckedSeedText, } from "./DesktopSeedSecretScan.js";
import { planOutputTree, writeOutputTree, desktopOutputFailure, } from "./DesktopOutputTree.js";
import { errorMessage } from "../../kernel/errorMessage.js";
import { artifactReadCancelledBy } from "../../resources/index.js";
const EXPORT = "export_build_environment";
const exportResultSchema = z.looseObject({
    environment: z.string(),
    seed_files: z.array(z.string()),
    scrubbed_files: z.array(z.string()),
    recompressed_files: z.array(z.string()).default([]),
    unscrubbed_files: z.array(z.string()),
    limitations: z.array(z.string()),
    tasks: z.array(jsonValueSchema),
    withheld_files: z
        .array(z.looseObject({
        file: z.string(),
        variable: z.string(),
        handle: z.string(),
    }))
        .default([]),
    consented_files: z.array(z.string()).default([]),
});
const uncheckedRefusal = (holding, directory, secrets) => refused(EXPORT, uncheckedSeedText(holding, directory, secrets), "Keep each such file out of the seed: delete it in the app before marking seed, or capture again on a new build computer without it, then export again.");
const secretsRefusal = (holding, secrets, directory) => {
    const handles = [...new Set(holding.flatMap(({ handles: found }) => found))];
    const found = secrets.filter(({ handle }) => handles.includes(handle));
    return refused(EXPORT, `The bundle holds the secret ${handles.join(", ")} in ${counted(holding.map(({ path }) => redactSecrets(path, found)))}, so REA wrote none of it to ${directory}: no bundle may hold a secret.`, "Keep the secret out of the seed: delete the file that holds it in the app before marking seed, or capture again on a new build computer without it, then export again.");
};
const writeBundle = async (computer, bundle, { directory, guard, }, signal) => {
    let fetched = { files: 0, bytes: 0 };
    const holding = [];
    const completion = await writeOutputTree(await planOutputTree(directory, { operation: EXPORT, field: "directory" }), async (tree) => {
        fetched = await fetchHomeFolder(computer, bundle, {
            file: async (file) => {
                const held = await scanSeedFile(file, guard.secrets, signal);
                if (held.handles.length > 0 || held.unchecked !== undefined) {
                    holding.push({
                        path: file.path,
                        handles: [...held.handles],
                        ...(held.unchecked === undefined
                            ? {}
                            : { unchecked: held.unchecked }),
                    });
                    return;
                }
                await tree.write(file.path, Readable.from([file.bytes]), { bytes: file.bytes.length, sha256: file.sha256 }, signal);
            },
        }, signal);
        const secret = holding.filter(({ handles }) => handles.length > 0);
        if (secret.length > 0)
            throw secretsRefusal(secret, guard.secrets, directory);
        const unchecked = holding.flatMap((held) => held.unchecked === undefined
            ? []
            : [{ path: held.path, unchecked: held.unchecked }]);
        if (unchecked.length > 0)
            throw uncheckedRefusal(unchecked, directory, guard.secrets);
    }, { operation: EXPORT, field: "directory" }, signal);
    return { ...fetched, completion };
};
const exportArguments = (capture, request, files) => [
    ...files.tasks.flatMap((path) => ["--task", path]),
    ...request.tasks.flatMap(({ task, end_checkpoint: end }) => [
        "--task-end",
        `${task.name}=${end ?? END_CHECKPOINT}`,
    ]),
    ...ENDS,
    "--synthetic-seed",
    "--screens",
    `${capture.folder}/screens`,
    ...(request.name === undefined ? [] : ["--name", request.name]),
    ...(capture.packageUrl === undefined
        ? []
        : ["--package-url", capture.packageUrl]),
    ...(capture.downloadInstall === undefined
        ? []
        : ["--download-install", files.download]),
    ...capture.extraPackages.flatMap((name) => ["--extra-package", name]),
    ...(capture.signIn
        ? ["--withhold-from", SIGN_IN_START, "--withhold-to", SIGN_IN_END]
        : []),
    ...(request.withhold ?? []).flatMap((path) => ["--withhold-path", path]),
    ...(capture.consents.length === 0 ? [] : ["--consent", files.consent]),
    ...(request.seed_sign_in === true ? ["--seed-withheld"] : []),
    "--withheld-copy",
    files.withheld,
    "--json",
];
const consentFile = (consents) => `${JSON.stringify({ consents }, null, 2)}\n`;
const keepWithheld = async (computer, folder, files, { keep, signal, completed, }) => {
    if (files.length === 0)
        return [];
    const handles = new Map(files.map((entry) => [entry.file, entry]));
    const kept = new Map();
    await fetchHomeFolder(computer, folder, {
        file: async ({ path, bytes }) => {
            const report = handles.get(path);
            if (report !== undefined) {
                const actual = await keep(report.handle, bytes);
                kept.set(path, actual);
                completed.push({ ...report, handle: actual });
            }
        },
    }, signal);
    if (kept.size !== handles.size)
        throw new Error("The exported bundle did not supply every withheld file.");
    return files.map(({ file, variable, handle }) => ({
        file,
        variable,
        handle: kept.get(file) ?? handle,
    }));
};
export const exportBuild = async (computer, capture, request, signal, longRuns = new BuildComputerLongRuns(computer)) => {
    const { folder } = capture;
    const attempt = String(capture.attempt);
    const bundle = `${folder}/bundle-${attempt}`;
    const taskFiles = Object.fromEntries(request.tasks.map(({ task }, index) => [
        `${folder}/task-${attempt}-${String(index + 1)}.json`,
        `${JSON.stringify(task, null, 2)}\n`,
    ]));
    const consent = `${folder}/consent-${attempt}.json`;
    const withheld = `${bundle}-withheld`;
    const stdout = `${folder}/export-${attempt}.json`;
    const downloadPath = `${folder}/download-install-${attempt}.json`;
    const download = capture.downloadInstall;
    const completed = [];
    let published;
    try {
        await planOutputTree(request.directory, {
            operation: EXPORT,
            field: "directory",
        });
        const argv = [
            "export-desktop-application",
            `${folder}/capture`,
            bundle,
            ...exportArguments(capture, request, {
                tasks: Object.keys(taskFiles),
                consent,
                withheld,
                download: downloadPath,
            }),
        ];
        const timeoutS = BUILD_REA_TIMEOUT_S +
            request.tasks.reduce((total, { task }) => total +
                (capture.checkpoints?.has(`near-${task.name}`) === true ? 3 : 2) *
                    (task.readers ?? []).reduce((sum, reader) => sum + readerTimeout(reader) + READER_RUNNER_SLACK_S, 0), 0);
        const options = {
            stdout,
            files: {
                ...taskFiles,
                ...(download === undefined
                    ? {}
                    : { [downloadPath]: `${JSON.stringify(download, null, 2)}\n` }),
                ...(capture.consents.length === 0
                    ? {}
                    : { [consent]: consentFile(capture.consents) }),
            },
            timeoutS,
            signal,
        };
        const { stdoutBytes: bytes } = timeoutS + 60 <= 3600
            ? await runRea(computer, argv, options)
            : await longRuns.run(argv, { ...options, work: WORK });
        const output = await readOutput(computer, stdout, bytes, signal);
        if (output.kind === "failure")
            return err(output.failure.code === "invalid_request"
                ? refused(EXPORT, output.failure.message, output.failure.remediation?.action ??
                    "Rewrite the task and export again.")
                : reportedFailure(EXPORT, output));
        const result = exportResultSchema.parse(output.result);
        const written = await writeBundle(computer, bundle, {
            directory: request.directory,
            guard: {
                secrets: capture.secrets,
            },
        }, signal);
        published = {
            directory: request.directory,
            environment: result.environment,
            files: written.files,
            bytes: written.bytes,
        };
        const outputFailure = desktopOutputFailure({ provider: AGENTENV_PROVIDER, operation: EXPORT, what: "bundle" }, request.directory, written.completion);
        if (outputFailure !== undefined)
            throw outputFailure;
        const kept = await keepWithheld(computer, withheld, result.withheld_files, {
            keep: capture.keep,
            signal,
            completed,
        });
        return ok({
            directory: request.directory,
            environment: result.environment,
            files: written.files,
            bytes: written.bytes,
            tasks: result.tasks,
            seed_files: result.seed_files,
            scrubbed_files: result.scrubbed_files,
            recompressed_files: result.recompressed_files,
            unscrubbed_files: result.unscrubbed_files,
            limitations: result.limitations,
            withheld_files: kept,
            consented_files: result.consented_files,
        });
    }
    catch (cause) {
        const failure = cause instanceof AnalysisError
            ? cause
            : signal.aborted &&
                (cause === signal.reason || artifactReadCancelledBy(cause, signal))
                ? cancelledBy(EXPORT, carriedReason(signal.reason))
                : adapterError(EXPORT, redactSecrets(errorMessage(cause), capture.secrets), cause);
        if (published !== undefined)
            failure.retainDiagnostics({
                published_bundle: redactSecretsInJson({ ...published, withheld_files: completed }, capture.secrets),
            });
        return err(failure);
    }
};
