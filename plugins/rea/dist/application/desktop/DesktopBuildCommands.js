import { z } from "zod";
import { AnalysisInputError } from "../../domain/analysisErrorCore.js";
import { END_CHECKPOINT, SEED_CHECKPOINT, } from "../../domain/desktop/buildCapture.js";
import { parseEvidence } from "../../domain/evidence.js";
import { jsonValueSchema, ownedJsonObjectSchema, } from "../../domain/jsonValue.js";
import { ProviderAdapterError } from "../../domain/providerAdapterError.js";
import { guestFileAnswerCeiling, guestFileAnswerRefusal, } from "../../desktop/AgentEnvComputer.js";
import { AGENTENV_PROVIDER } from "../../desktop/AgentEnvProviderIdentity.js";
import { parseBuildComputerJson, runRea as runControllerRea, } from "../../desktop/BuildComputerController.js";
export const WORK = ".rea-build";
export const ENDS = [
    "--seed-checkpoint",
    SEED_CHECKPOINT,
    "--end-checkpoint",
    END_CHECKPOINT,
];
const cliFailureSchema = z.looseObject({
    code: z.string(),
    message: z.string(),
    remediation: z.looseObject({ action: z.string() }).optional(),
    details: z.record(z.string(), jsonValueSchema).optional(),
});
export const adapterError = (operation, userMessage, cause) => new ProviderAdapterError(AGENTENV_PROVIDER, operation, {
    userMessage,
    ...(cause === undefined ? {} : { cause }),
});
const cleanupTargetsSchema = z.object({
    cleanup: z.literal("incomplete"),
    resources: z.array(z.string()),
    cleanup_reason: z.string().optional(),
});
export const reportedFailure = (operation, { failure, reported }, lead = "") => {
    const cleanup = cleanupTargetsSchema.safeParse(failure.details);
    return new ProviderAdapterError(AGENTENV_PROVIDER, operation, {
        userMessage: `${lead}${failure.message}`,
        ...(failure.remediation === undefined
            ? {}
            : { remediationAction: failure.remediation.action }),
        diagnostics: { command_failure: reported },
        ...(cleanup.success
            ? {
                cleanup: {
                    reason: cleanup.data.cleanup_reason ??
                        "the command's cleanup is incomplete",
                    resources: cleanup.data.resources,
                },
            }
            : {}),
    });
};
export const refused = (operation, userMessage, remediationAction) => new AnalysisInputError(operation, {
    userMessage,
    remediationAction,
    conformsToInputContract: true,
});
export const runRea = (computer, argv, options) => runControllerRea(computer, argv, { ...options, work: WORK });
const redactedJson = (value, redact) => {
    if (typeof value === "string")
        return redact(value);
    if (Array.isArray(value))
        return value.map((item) => redactedJson(item, redact));
    if (value === null || typeof value !== "object")
        return value;
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [
        redact(key),
        redactedJson(item, redact),
    ]));
};
export const readOutput = async (computer, path, bytes, signal) => {
    const refusal = guestFileAnswerRefusal(bytes, 1, guestFileAnswerCeiling());
    if (refusal !== undefined)
        throw refusal;
    const content = (await computer.homeFiles([path], bytes, signal)).get(path);
    if (content === undefined)
        throw new Error(`The computer has no ${path}.`);
    const value = parseBuildComputerJson(content, "REA output");
    const redact = (text) => computer.redacted(text);
    if (cliFailureSchema.safeParse(value).success) {
        const parsed = ownedJsonObjectSchema.parse(value);
        const reported = redactedJson(parsed, redact);
        return {
            kind: "failure",
            failure: cliFailureSchema.parse(reported),
            reported,
        };
    }
    return {
        kind: "result",
        result: redactedJson(parseEvidence(value).normalized_result, redact),
    };
};
