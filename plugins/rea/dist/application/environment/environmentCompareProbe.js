import { z } from "zod";
import { readRecordedRequestBody } from "../../domain/analysisView/recordedExchangeBody.js";
import { isJsonLike, mediaTypeEssence, } from "../../domain/analysisView/recordedMediaType.js";
import { countOriginRecord, primaryOrigin, } from "../../domain/analysisView/environmentManifestOrigin.js";
import { readRecordedRequestLine, } from "../../domain/analysisView/webNetworkRouteTemplates.js";
import { parseExactJson } from "../../domain/exactJsonNumber.js";
import { compareOffsetDateTimeInstants, readRecordedStart, } from "../../domain/offsetDateTime.js";
import { recordedExchange, replayedBody, } from "./environmentSource.js";
const BODYLESS_STATUSES = new Set([204, 205, 304]);
const startedSchema = z.object({ startedDateTime: z.string() });
const startedInstant = (record) => {
    const started = startedSchema.safeParse(record.reported);
    if (!started.success)
        return undefined;
    return readRecordedStart(started.data.startedDateTime)?.instant;
};
export const requestBody = (record) => {
    const facts = readRecordedRequestBody(record.reported);
    if (facts.kind !== "request" || facts.postData.kind !== "object")
        return undefined;
    const { mimeType, text } = facts.postData;
    if (mimeType === undefined || text === undefined)
        return undefined;
    const value = isJsonLike(mediaTypeEssence(mimeType))
        ? parseExactJson(text)
        : undefined;
    return value === undefined ? text : value;
};
const liveAnswer = (method, status, body) => {
    if (body.kind === "none")
        return method === "HEAD" || BODYLESS_STATUSES.has(status)
            ? { status, body }
            : { status, body, unobserved: true };
    if (body.kind === "text" && body.text === "")
        return { status, body: { kind: "none" } };
    return { status, body };
};
const probeOrigin = (lines) => {
    const origins = new Map();
    for (const line of lines.values()) {
        if (line?.kind !== "line")
            continue;
        countOriginRecord(origins, line.origin, isJsonLike(mediaTypeEssence(line.rawMime)));
    }
    return primaryOrigin(origins);
};
export const probeRequests = (records) => {
    const steps = [];
    const unobserved = [];
    const starts = new Map(records.map((record) => [record.ordinal, startedInstant(record)]));
    const timed = [...starts.values()].every((instant) => instant !== undefined);
    const ordered = [...records].sort((left, right) => (timed
        ? compareOffsetDateTimeInstants(starts.get(left.ordinal), starts.get(right.ordinal))
        : 0) || left.ordinal - right.ordinal);
    const lines = new Map(records.map((record) => [
        record.ordinal,
        readRecordedRequestLine(record.reported, true, () => true),
    ]));
    const origin = probeOrigin(lines);
    for (const record of ordered) {
        const line = lines.get(record.ordinal);
        const { ordinal } = record;
        if (line?.kind === "line" && line.origin !== origin)
            unobserved.push({ ordinal, reason: "other-origin" });
        else if (line?.kind !== "line")
            unobserved.push({
                ordinal,
                reason: line?.kind === "excluded" ? line.reason : "request-unavailable",
            });
        else {
            const exchange = recordedExchange(record, line);
            const request = {
                method: line.method,
                path: exchange.path,
                query: exchange.query,
                body: requestBody(record),
            };
            if (exchange.status === null) {
                unobserved.push({ ordinal, reason: "no-response" });
                steps.push({ ordinal, request });
            }
            else
                steps.push({
                    ordinal,
                    request,
                    live: liveAnswer(line.method, exchange.status, replayedBody(exchange)),
                });
        }
    }
    return { steps, unobserved };
};
