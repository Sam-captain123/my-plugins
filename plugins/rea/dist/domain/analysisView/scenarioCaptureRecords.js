import { unsupportedTarget } from "../analysisErrorCore.js";
import { retainedNetworkMediaType } from "../browserNetworkMediaType.js";
import { retainedBrowserScenarioCaptureSchema, } from "../browserScenarioCapture.js";
import { indexBrowserScenarioTransactions, } from "../browserScenarioTransactions.js";
import { err, ok } from "../result.js";
import { createAnalysisViewResultReader } from "./analysisViewParent.js";
import { ENTRY_BYTES, textBytes } from "./webNetworkRouteTemplates.js";
import { decodeStrictUtf8 } from "../strictUtf8.js";
const onlyContent = (index, sequence) => {
    const found = sequence === undefined ? undefined : index.contents.get(sequence);
    return found?.length === 1 ? found[0] : undefined;
};
const captured = (content) => content?.body.state === "captured" ? content.body : undefined;
const retainedBody = (content) => {
    const body = captured(content);
    return body?.redacted === true && body.bytes === 0 ? undefined : body;
};
const utf8Text = (body) => {
    try {
        return decodeStrictUtf8(Buffer.from(body.content, "base64"), "preserve");
    }
    catch {
        return undefined;
    }
};
export const scenarioContentMediaType = (content) => retainedNetworkMediaType(content?.body, content?.headers);
const unsentBody = (request, content) => content?.body.state === "not_exposed" &&
    !request.header_names.some((name) => name.toLowerCase() === "content-type");
const reportedRequest = (request, content, purpose) => {
    const body = purpose === "manifest" ? captured(content) : undefined;
    const text = body === undefined ? undefined : utf8Text(body);
    const mimeType = scenarioContentMediaType(content);
    const size = body !== undefined && !body.redacted
        ? body.bytes
        : purpose === "manifest" && unsentBody(request, content)
            ? 0
            : -1;
    return {
        method: request.method,
        bodySize: size,
        url: request.url.redacted ? null : request.url.url,
        ...(text === undefined || mimeType === undefined
            ? {}
            : { postData: { mimeType, text } }),
    };
};
const timingByTransaction = (events) => {
    const timing = new Map();
    for (const event of events) {
        if (event.kind !== "request-finished" && event.kind !== "request-failed")
            continue;
        timing.set(event.transaction_id, timing.has(event.transaction_id)
            ? {}
            : { started_at: event.started_at, elapsed_ms: event.elapsed_ms });
    }
    return timing;
};
const recordTiming = (request, timing) => {
    const browser = timing.get(request.transaction_id);
    const started = browser?.started_at ?? request.observed_at;
    return started === undefined && browser?.elapsed_ms === undefined
        ? undefined
        : {
            ...(started === undefined ? {} : { startedDateTime: started }),
            ...(browser?.elapsed_ms === undefined
                ? {}
                : { time: browser.elapsed_ms }),
        };
};
const record = (ordinal, observed, index, purpose, timing) => {
    const { item, event: request } = observed;
    const location = {
        kind: "json-pointer",
        pointer: `/events/items/${String(item)}`,
    };
    const empty = {
        binary_fields: [],
        numeric_literals: [],
        redactions: [],
        limitations: [],
    };
    const responses = index.responses.get(request.transaction_id) ?? [];
    const response = responses.length === 1 ? responses[0] : undefined;
    if (index.requestCounts.get(request.transaction_id) !== 1 ||
        responses.length > 1 ||
        (index.contents.get(request.sequence)?.length ?? 0) > 1 ||
        (response !== undefined &&
            (index.contents.get(response.sequence)?.length ?? 0) > 1))
        return {
            record: { ordinal, location, reported: {}, ...empty },
            responseBody: "absent",
        };
    const requestContent = onlyContent(index, request.sequence);
    const responseContent = onlyContent(index, response?.sequence);
    const body = retainedBody(responseContent);
    const mimeType = scenarioContentMediaType(responseContent) ?? "";
    return {
        record: {
            ordinal,
            location,
            reported: {
                ...timing,
                request: reportedRequest(request, requestContent, purpose),
                ...(response === undefined
                    ? {}
                    : {
                        response: {
                            status: response.status,
                            content: body === undefined
                                ? { mimeType }
                                : { mimeType, text: body.content, encoding: "base64" },
                        },
                    }),
            },
            ...empty,
            binary_fields: body === undefined
                ? []
                : [
                    {
                        pointer: "/response/content/text",
                        representation: "har-base64-content",
                        state: "retained",
                        bytes: body.bytes,
                        sha256: body.sha256,
                        content_base64: body.content,
                    },
                ],
        },
        responseBody: body === undefined ? "absent" : body.redacted ? "redacted" : "retained",
    };
};
export const scenarioCaptureRecords = (capture, purpose) => {
    const index = indexBrowserScenarioTransactions(capture.events.items);
    const timings = timingByTransaction(capture.events.items);
    const records = [];
    const responseBodies = new Map();
    let timed = false;
    let unknownDurations = 0;
    for (const [item, event] of capture.events.items.entries()) {
        if (event.kind !== "request")
            continue;
        const timing = recordTiming(event, timings);
        if (timing?.time === undefined)
            unknownDurations += 1;
        timed ||= timing !== undefined;
        const projected = record(records.length, { event, item }, index, purpose, timing);
        records.push(projected.record);
        if (purpose === "manifest")
            responseBodies.set(projected.record.ordinal, projected.responseBody);
    }
    return {
        records,
        totalRecords: records.length,
        responseBodies,
        limitations: [
            "Scenario records are the capture's network transactions in request order; each record ordinal is the transaction's zero-based position.",
            ...(timed
                ? [
                    "Scenario record start times, when available, are the browser's own from a unique terminal event, or when the provider observed the request where the browser reported none; durations retain only values reported by a unique terminal event.",
                ]
                : []),
            ...(unknownDurations === 0
                ? []
                : [
                    `${String(unknownDurations)} scenario request(s) had no unique reported duration; their duration is omitted and does not establish zero-length execution.`,
                ]),
            ...(capture.events.dropped > 0
                ? [
                    `The scenario capture omitted ${String(capture.events.dropped)} events; the manifest covers only retained transactions.`,
                ]
                : []),
        ],
    };
};
const member = (value, key) => typeof value === "object" && value !== null && Object.hasOwn(value, key)
    ? value[key]
    : undefined;
const derivedTextBytes = (value) => {
    const items = member(member(value, "events"), "items");
    let largestBody = 0;
    let requestText = 0;
    let responseBodyEntries = 0;
    for (const event of Array.isArray(items) ? items : []) {
        if (member(event, "kind") === "request")
            responseBodyEntries += 1;
        const content = member(member(event, "body"), "content");
        if (member(event, "kind") !== "network-content" ||
            typeof content !== "string")
            continue;
        largestBody = Math.max(largestBody, content.length);
        if (member(event, "phase") === "request")
            requestText += textBytes(Math.ceil((content.length * 3) / 4));
    }
    return 64 + largestBody * 2 + requestText + responseBodyEntries * ENTRY_BYTES;
};
const readScenarioCapture = createAnalysisViewResultReader(retainedBrowserScenarioCaptureSchema);
export const admitScenarioCaptureParent = (parent, viewKind, accumulator) => {
    const admitted = accumulator.admitCaptureClone(parent.normalizedResult);
    if (!admitted.ok)
        return admitted;
    const derived = accumulator.admitDerivedBytes(derivedTextBytes(parent.normalizedResult));
    if (!derived.ok)
        return derived;
    const parsed = readScenarioCapture(parent);
    if (!parsed.ok)
        return parsed;
    const content = parsed.value.scenario.network_content;
    if (viewKind === "environment-state"
        ? !content.response_body
        : !content.response_body && !content.header_values)
        return err(unsupportedTarget("inspect_analysis_view", parent.evidenceId, "evidence", viewKind === "environment-state"
            ? "environment-state needs a capture_browser_scenario capture with capture.network.response_body selected."
            : "environment-manifest needs a capture_browser_scenario capture with capture.network.response_body or header_values selected."));
    return ok(scenarioCaptureRecords(parsed.value, "manifest"));
};
