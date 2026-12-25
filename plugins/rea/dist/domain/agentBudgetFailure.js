import { FAILURE_DELIVERY, OMITTED_FAILURE_DETAILS, TRUNCATED_FAILURE_FIELDS, } from "./agentResultBudget.js";
import { analysisErrorProjectionSchema } from "./analysisErrorProjectionSchema.js";
import { createEvidence } from "./evidence.js";
import { excerptEnd } from "./excerpt.js";
import { jsonValueByteLength } from "./jsonValueByteLength.js";
import { unknownTarget } from "./targetIdentity.js";
const FAILURE_EVIDENCE = {
    mcp: {
        operation: "mcp_tool_error",
        provider: { id: "rea-mcp", name: "REA MCP delivery", version: "1" },
    },
    cli: {
        operation: "cli_command_error",
        provider: { id: "rea-cli", name: "REA CLI delivery", version: "1" },
    },
};
export const failureEvidence = (adapter, tool, result, rawResult) => {
    const { operation, provider } = FAILURE_EVIDENCE[adapter];
    return createEvidence(unknownTarget("unsupported-subject"), provider, {
        operation,
        parameters: { tool_name: tool },
        result,
        ...(rawResult === undefined ? {} : { rawResult }),
    });
};
const ELLIPSIS = "…";
const shortened = (text, bytes) => {
    let low = 0;
    let high = text.length;
    while (low < high) {
        const length = Math.ceil((low + high) / 2);
        if (jsonValueByteLength(text.slice(0, length) + ELLIPSIS) <= bytes)
            low = length;
        else
            high = length - 1;
    }
    return text.slice(0, excerptEnd(text, low)) + ELLIPSIS;
};
export const boundedFailureSummary = (failure, limitBytes, delivery) => {
    const { details = {}, ...core } = failure;
    const keys = Object.keys(details);
    const build = (head, kept, truncated) => ({
        ...head,
        details: {
            ...Object.fromEntries(keys
                .filter((key) => kept.has(key))
                .map((key) => [key, details[key]])),
            [OMITTED_FAILURE_DETAILS]: keys.filter((key) => !kept.has(key)),
            ...(truncated.length === 0
                ? {}
                : { [TRUNCATED_FAILURE_FIELDS]: truncated }),
            [FAILURE_DELIVERY]: delivery,
        },
    });
    const size = (value) => jsonValueByteLength(value, limitBytes + 1);
    let head = core;
    let truncated = [];
    const bare = build(head, new Set(), truncated);
    if (size(bare) > limitBytes) {
        truncated = ["message", "remediation.action"];
        const fixed = size(build({ ...core, message: ELLIPSIS, remediation: { action: ELLIPSIS } }, new Set(), truncated));
        const share = Math.max(jsonValueByteLength(ELLIPSIS), Math.floor((limitBytes - fixed) / 2) + jsonValueByteLength(ELLIPSIS));
        head = {
            ...core,
            message: shortened(core.message, share),
            remediation: { action: shortened(core.remediation.action, share) },
        };
    }
    const kept = new Set();
    const candidates = keys
        .map((key) => ({
        key,
        bytes: jsonValueByteLength(details[key], limitBytes + 1),
    }))
        .filter(({ bytes }) => bytes <= limitBytes)
        .sort((left, right) => left.bytes - right.bytes);
    for (const { key } of candidates) {
        kept.add(key);
        if (size(build(head, kept, truncated)) > limitBytes)
            kept.delete(key);
    }
    const conforms = () => analysisErrorProjectionSchema.safeParse(build(head, kept, truncated))
        .success;
    const restored = [];
    const omitted = keys
        .filter((key) => !kept.has(key))
        .map((key) => ({
        key,
        bytes: jsonValueByteLength(details[key]),
    }))
        .sort((left, right) => left.bytes - right.bytes);
    for (const { key } of omitted) {
        if (conforms())
            break;
        kept.add(key);
        restored.push(key);
    }
    for (const key of restored.reverse()) {
        kept.delete(key);
        if (!conforms())
            kept.add(key);
    }
    return build(head, kept, truncated);
};
