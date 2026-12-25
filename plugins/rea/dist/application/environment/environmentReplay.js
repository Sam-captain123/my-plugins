import { appendToMapList } from "../../domain/appendToMapList.js";
import { AnalysisInputError } from "../../domain/analysisErrorCore.js";
import { ownMember, pathSegmentMatches, } from "../../domain/analysisView/environmentStateRules.js";
import { iterateUrlQueryParameters, parseUrlQueryParameterNames, recordedPathSegments, } from "../../domain/recordedTransportUrl.js";
import { err, ok } from "../../domain/result.js";
import { environmentToolArguments } from "./environmentTools.js";
import { REPLAY_BODY_LIMIT_BYTES, ENVIRONMENT_SERVE_OPERATION, replayedBody, } from "./environmentSource.js";
import { utf8HeadExcerpt } from "../../domain/utf8HeadExcerpt.js";
const recordedNamesSupplied = (query, supplied) => {
    for (const name of parseUrlQueryParameterNames(query ?? ""))
        if (!supplied.has(name))
            return false;
    return true;
};
const scoreExchange = (tool, pathArguments, queryArguments, exchange, args, observedQuery, queryScope = "supplied") => {
    const providedPaths = [];
    for (const param of tool.params) {
        const value = ownMember(args, pathArguments.get(param.name) ?? param.name);
        if (typeof value === "string")
            providedPaths.push({ index: param.index, value });
    }
    const segments = providedPaths.length === 0
        ? new Map()
        : recordedPathSegments(exchange.path, providedPaths.map((param) => param.index));
    const pathProvided = providedPaths.length;
    let pathMatches = 0;
    let verbatimMatches = 0;
    for (const { index, value } of providedPaths) {
        const segment = segments.get(index);
        if (segment === value)
            verbatimMatches += 1;
        if (segment !== undefined && pathSegmentMatches(segment, value))
            pathMatches += 1;
    }
    const supplied = new Map();
    for (const [name, argument] of queryArguments) {
        const value = ownMember(args, argument);
        if (typeof value === "string")
            supplied.set(name, [value]);
        else if (Array.isArray(value) &&
            value.every((item) => typeof item === "string"))
            supplied.set(name, value);
    }
    const recorded = new Map();
    const inspectQuery = supplied.size > 0 || observedQuery !== undefined;
    const recordedPairs = inspectQuery
        ? [
            ...iterateUrlQueryParameters(exchange.query ?? "", observedQuery === undefined ? supplied : queryArguments),
        ]
        : [];
    for (const [name, value] of recordedPairs)
        appendToMapList(recorded, name, value);
    const matched = new Set();
    for (const [name, values] of supplied) {
        const actual = recorded.get(name);
        if (actual !== undefined &&
            actual.length === values.length &&
            actual.every((value, index) => value === values[index]))
            matched.add(name);
    }
    const queryProvided = supplied.size;
    const queryMatches = matched.size;
    const observedOccurrences = new Map();
    const observedPairs = observedQuery === undefined
        ? undefined
        : [...iterateUrlQueryParameters(observedQuery ?? "", queryArguments)].map(([name, rawValue]) => {
            const occurrence = observedOccurrences.get(name) ?? 0;
            observedOccurrences.set(name, occurrence + 1);
            const argument = queryArguments.get(name);
            const value = argument === undefined ? undefined : ownMember(args, argument);
            const normalized = typeof value === "string"
                ? occurrence === 0
                    ? value
                    : rawValue
                : Array.isArray(value) && typeof value[occurrence] === "string"
                    ? value[occurrence]
                    : rawValue;
            return [name, normalized];
        });
    const observedOrderMatches = observedPairs === undefined
        ? 0
        : Number((observedQuery === null) === (exchange.query === null) &&
            observedPairs.length === recordedPairs.length &&
            observedPairs.every(([name, value], index) => recordedPairs[index]?.[0] === name &&
                recordedPairs[index]?.[1] === value));
    return {
        pathMatches,
        verbatimMatches,
        queryMatches,
        observedOrderMatches,
        exact: pathMatches === pathProvided &&
            queryMatches === queryProvided &&
            (observedPairs === undefined || observedOrderMatches === 1) &&
            (queryScope === "supplied" ||
                recordedNamesSupplied(exchange.query, supplied)),
    };
};
const outranks = (score, best) => score.pathMatches !== best.pathMatches
    ? score.pathMatches > best.pathMatches
    : score.verbatimMatches !== best.verbatimMatches
        ? score.verbatimMatches > best.verbatimMatches
        : score.queryMatches !== best.queryMatches
            ? score.queryMatches > best.queryMatches
            : score.observedOrderMatches > best.observedOrderMatches;
export const selectReplayExchange = (tool, exchanges, args, options = {}) => {
    const { observedQuery, eligibleOrdinals } = options;
    let best;
    const argumentsMap = environmentToolArguments(tool);
    for (const ordinal of tool.record_ordinals) {
        if (eligibleOrdinals !== undefined && !eligibleOrdinals.has(ordinal))
            continue;
        const exchange = exchanges.get(ordinal);
        if (exchange === undefined)
            continue;
        const score = scoreExchange(tool, argumentsMap.path, argumentsMap.query, exchange, args, observedQuery);
        if (best === undefined || outranks(score, best.score))
            best = { exchange, score };
    }
    if (best === undefined)
        return undefined;
    const suppliedQueryNames = new Set([...argumentsMap.query].flatMap(([name, argument]) => ownMember(args, argument) === undefined ? [] : [name]));
    if (observedQuery !== undefined ||
        suppliedQueryNames.size === 0 ||
        !best.score.exact)
        return { exchange: best.exchange, exact: best.score.exact };
    const bestPairs = [
        ...iterateUrlQueryParameters(best.exchange.query ?? "", suppliedQueryNames),
    ];
    const orderAmbiguous = tool.record_ordinals.some((ordinal) => {
        const candidate = exchanges.get(ordinal);
        if (candidate === undefined || candidate.ordinal === best.exchange.ordinal)
            return false;
        const score = scoreExchange(tool, argumentsMap.path, argumentsMap.query, candidate, args);
        if (score.pathMatches !== best.score.pathMatches ||
            score.verbatimMatches !== best.score.verbatimMatches ||
            !score.exact)
            return false;
        const pairs = [
            ...iterateUrlQueryParameters(candidate.query ?? "", suppliedQueryNames),
        ];
        return (pairs.length !== bestPairs.length ||
            pairs.some(([name, value], index) => bestPairs[index]?.[0] !== name || bestPairs[index]?.[1] !== value));
    });
    return {
        exchange: best.exchange,
        exact: !orderAmbiguous,
    };
};
export const selectsRecordedLine = (tool, exchange, args, observedQuery) => {
    const argumentsMap = environmentToolArguments(tool);
    return (tool.params.every((param) => typeof ownMember(args, argumentsMap.path.get(param.name) ?? param.name) === "string") &&
        scoreExchange(tool, argumentsMap.path, argumentsMap.query, exchange, args, observedQuery, "all-recorded").exact);
};
const BASE64_LIMIT_BYTES = Math.floor(REPLAY_BODY_LIMIT_BYTES / 3) * 4;
const replayBody = (exchange) => {
    const body = replayedBody(exchange);
    switch (body.kind) {
        case "none":
            return { body: null, truncated: false };
        case "base64":
            return body.whole
                ? { body: body.encoded, truncated: false }
                : {
                    body: utf8HeadExcerpt(body.encoded, BASE64_LIMIT_BYTES).text,
                    truncated: true,
                };
        case "cut":
            return {
                body: utf8HeadExcerpt(body.text, REPLAY_BODY_LIMIT_BYTES).text,
                truncated: true,
            };
        case "json":
            return { body: body.value, truncated: false };
        case "text":
            return { body: body.text, truncated: false };
    }
};
export const REPLAY_METADATA_LIMIT_BYTES = 1024;
export const replayEnvironmentTool = (source, tool, args, observedQuery) => {
    const selected = selectReplayExchange(tool, source.exchanges, args, {
        observedQuery,
    });
    if (selected === undefined)
        return err(new AnalysisInputError(ENVIRONMENT_SERVE_OPERATION, {
            userMessage: `Tool ${tool.name} cites no retained record to replay.`,
        }, [{ path: ["tool"], reason: "invalid_value", expected: tool.name }]));
    return ok(replayAnswer(source, selected.exchange, selected.exact));
};
export const replayAnswer = (source, exchange, exact, { body, truncated } = replayBody(exchange)) => {
    const recordedPath = utf8HeadExcerpt(exchange.path, REPLAY_METADATA_LIMIT_BYTES);
    const recordedQuery = exchange.query === null
        ? null
        : utf8HeadExcerpt(exchange.query, REPLAY_METADATA_LIMIT_BYTES);
    const contentType = exchange.contentType === null
        ? null
        : utf8HeadExcerpt(exchange.contentType, REPLAY_METADATA_LIMIT_BYTES);
    return {
        status: exchange.status,
        content_type: contentType?.text ?? null,
        body,
        replay: {
            record_ordinal: exchange.ordinal,
            evidence_id: source.evidenceId,
            exact_match: exact,
            recorded_path: recordedPath.text,
            recorded_query: recordedQuery?.text ?? null,
            recorded_line_truncated: recordedPath.truncated || recordedQuery?.truncated === true,
            content_type_truncated: contentType?.truncated === true,
            body_recorded: exchange.bodyText !== null,
            body_encoding: exchange.bodyEncoding ?? "utf-8",
            truncated,
        },
    };
};
