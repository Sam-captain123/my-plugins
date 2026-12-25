import { isSuccessfulHttpStatus } from "../../domain/httpResponseStatus.js";
import { boundedList } from "../../domain/boundedList.js";
import { ownMember, decodedSegment, same, } from "../../domain/analysisView/environmentStateRules.js";
import { fromJsonSchema } from "@modelcontextprotocol/server";
import { err, ok } from "../../domain/result.js";
import { compareAnswers, DIFFERENCE_CATEGORIES, STEP_DIFFERENCE_LIMIT, } from "./environmentCompareDiff.js";
import { environmentArguments, IdMap, learnIds, translatePath, } from "./environmentCompareIds.js";
import { bulkIds, collectionScope, literalPositions, bodyTools, matchProbeRequest, probeArguments, parameterScopes, } from "./environmentCompareMatch.js";
import { probeRequests, requestBody, } from "./environmentCompareProbe.js";
import { inputError, parseCaptureEvidence, replayedBody, } from "./environmentSource.js";
import { selectsRecordedLine, } from "./environmentReplay.js";
import { prepareServedState, servedCatalog } from "./environmentState.js";
import { EnvironmentStateStore } from "./environmentStateStore.js";
import { environmentToolAnswer, } from "./environmentToolAnswer.js";
const NORMALISED_KEYS = [
    "ids",
    "clocks",
    "generated",
    "large_bodies",
    "unobserved_bodies",
];
const emptyNormalised = () => ({
    ids: 0,
    clocks: 0,
    generated: 0,
    large_bodies: 0,
    unobserved_bodies: 0,
});
const entityOf = (run, tool, segments, answer) => {
    const view = run.store?.state.views.get(tool.name);
    const plan = run.store?.state.writes.get(tool.name);
    const response = plan?.response;
    const scope = collectionScope(tool, segments);
    if (view?.shape === "item" || view?.shape === "list")
        return { scope, at: view.pointer, identity: false, rules: [] };
    const identity = response?.shape === "identity";
    const at = identity
        ? (response.pointer ?? "")
        : (response?.pointer ?? plan?.observation?.pointer ?? "");
    const provenance = answer.state;
    const renderedWrite = provenance?.source === "state" &&
        (provenance.view === "create" ||
            provenance.view === "update" ||
            provenance.view === "document-write" ||
            provenance.view === "delete");
    const rules = plan?.served === true && response?.shape === "entity" && renderedWrite
        ? plan.rules
        : [];
    return { scope, at, identity, rules };
};
const fromState = (answer) => {
    const state = answer.state;
    return state?.source === "state" && state.view !== "missing";
};
const identityValue = (body) => {
    if (body.kind === "json")
        return body.value;
    if (body.kind === "text")
        return body.text;
    return undefined;
};
const envBody = (run, answer) => {
    if (fromState(answer))
        return { kind: "json", value: answer.body };
    const exchange = run.source.exchanges.get(answer.replay.record_ordinal);
    if (exchange === undefined)
        return answer.body === ""
            ? { kind: "none" }
            : { kind: "json", value: answer.body };
    const body = replayedBody(exchange);
    if (body.kind === "text" && body.text === "")
        return { kind: "none" };
    if (body.kind === "json")
        return { kind: "json", value: answer.body };
    if (body.kind === "text")
        return {
            kind: "text",
            text: typeof answer.body === "string" ? answer.body : body.text,
        };
    if (body.kind === "base64")
        return {
            ...body,
            encoded: typeof answer.body === "string" ? answer.body : body.encoded,
            whole: body.whole && !answer.replay.truncated,
        };
    if (body.kind === "cut")
        return {
            kind: "cut",
            text: typeof answer.body === "string" ? answer.body : body.text,
        };
    return body;
};
const answersCall = (run, call, args, answer) => {
    if (fromState(answer))
        return true;
    const exchange = run.source.exchanges.get(answer.replay.record_ordinal);
    if (!answer.replay.exact_match ||
        exchange === undefined ||
        !selectsRecordedLine(call.tool, exchange, args))
        return false;
    const body = probeArguments(call.tool, run.bodies).body;
    if (body === undefined)
        return true;
    return same(run.recordedBodies.get(exchange.ordinal), ownMember(args, body));
};
const inputCheck = (definition) => {
    const schema = fromJsonSchema(definition.inputSchema)["~standard"];
    return (args) => {
        const checked = schema.validate(args);
        return checked instanceof Promise
            ? undefined
            : checked.issues?.[0]?.message;
    };
};
const EMPTY_HELD_IDS = new Set();
const heldIds = (store) => store?.entityIds() ?? EMPTY_HELD_IDS;
const stepOf = (base, call, outcome) => {
    const categories = [...new Set(outcome.differences.map((d) => d.category))];
    const { items: differences, omitted } = boundedList(outcome.differences, STEP_DIFFERENCE_LIMIT);
    return {
        ...base,
        tool: call?.tool.name ?? null,
        env_status: outcome.env_status,
        equal: outcome.differences.length === 0,
        equal_ignoring_order: outcome.differences.every((difference) => difference.category === "order"),
        categories,
        differences: [...differences],
        differences_total: outcome.differences.length,
        differences_omitted: omitted,
        differences_truncated: omitted > 0,
        // optional-fact-default: with no matched call (tool null) no query was mapped.
        ignored_query: [...(call?.ignoredQuery ?? [])],
    };
};
const PROBE_BODY_REQUIRED = "a browser probe that makes POST, PUT or PATCH calls, or calls a served tool with a body argument, needs capture.network.request_body selected, or those calls would be made without their bodies.";
const compareStep = (run, manifest, probe) => {
    const { request, live } = probe;
    if (!run.requestBodies && ["POST", "PUT", "PATCH"].includes(request.method))
        return err(PROBE_BODY_REQUIRED);
    const base = {
        ordinal: probe.ordinal,
        method: request.method,
        path: request.path,
        live_status: live?.status ?? null,
    };
    const report = (call, outcome) => ok(live === undefined ? undefined : stepOf(base, call, outcome));
    const liveSegments = request.path.slice(1).split("/");
    const fitted = matchProbeRequest(manifest, request, run.bodies);
    const scopes = fitted === undefined
        ? undefined
        : parameterScopes(fitted.tool, liveSegments);
    const literals = fitted === undefined ? undefined : literalPositions(fitted.tool);
    const path = translatePath(request.path, run.map, (index) => scopes?.get(index), (index) => literals?.has(index) === true);
    const call = matchProbeRequest(manifest, { ...request, path }, run.bodies);
    if (call === undefined)
        return report(call, {
            env_status: null,
            differences: [{ category: "no-tool", pointer: "" }],
        });
    const check = run.served.get(call.tool.name);
    if (check === undefined)
        return report(call, {
            env_status: null,
            differences: [{ category: "not-served", pointer: "" }],
        });
    if (!run.requestBodies && run.bodies.has(call.tool.name))
        return err(PROBE_BODY_REQUIRED);
    const held = heldIds(run.store);
    const unknownPath = call.pathArguments.some((name) => {
        const value = ownMember(call.args, name);
        if (typeof value !== "string")
            return false;
        const id = decodedSegment(value);
        return !run.map.hasEnv(id) && !held.has(id);
    });
    const refusedWith = (message) => report(call, {
        env_status: null,
        differences: [
            { category: "refused", pointer: "", env: message.slice(0, 200) },
        ],
    });
    const bulk = bulkIds(run, call, liveSegments);
    const args = environmentArguments(call, run.map, bulk);
    const problem = check(args);
    if (problem !== undefined)
        return refusedWith(`Invalid arguments: ${problem}`);
    const answered = run.answer(call.tool, args, call.observedQuery);
    if (!answered.ok)
        return refusedWith(answered.error.message);
    if (live === undefined)
        return ok(undefined);
    const env = {
        status: answered.value.status,
        body: envBody(run, answered.value),
    };
    const entity = entityOf(run, call.tool, liveSegments, answered.value);
    if (answersCall(run, call, args, answered.value))
        learnIds(identityValue(live.body), identityValue(env.body), run.map, {
            heldIds: heldIds(run.store),
            scope: entity.scope,
            entityAt: entity.at,
            identity: entity.identity,
        });
    const compared = compareAnswers(live, env, run.map, entity);
    for (const key of NORMALISED_KEYS)
        run.normalised[key] += compared.normalised[key];
    const differences = [...compared.differences];
    if (unknownPath &&
        isSuccessfulHttpStatus(live.status) &&
        !isSuccessfulHttpStatus(env.status))
        differences.unshift({ category: "unmapped-id", pointer: "" });
    return ok(stepOf(base, call, { env_status: env.status, differences }));
};
const probeReport = (probe, run, results, unobserved) => ({
    label: probe.label,
    evidence_id: probe.evidenceId,
    steps: results.length,
    equal: results.filter((step) => step.equal).length,
    ids_mapped: run.map.size,
    id_conflicts: run.map.conflicts,
    normalised: run.normalised,
    results,
    unobserved,
});
const reportFacts = (probes) => {
    const categories = Object.fromEntries(DIFFERENCE_CATEGORIES.map((category) => [category, 0]));
    const normalised = emptyNormalised();
    const tools = new Map();
    let steps = 0;
    let equal = 0;
    let ignoringOrder = 0;
    let unobserved = 0;
    for (const probe of probes) {
        steps += probe.steps;
        equal += probe.equal;
        unobserved += probe.unobserved.length;
        for (const key of NORMALISED_KEYS)
            normalised[key] += probe.normalised[key];
        for (const step of probe.results) {
            for (const category of step.categories)
                categories[category] += 1;
            if (step.equal_ignoring_order)
                ignoringOrder += 1;
            if (step.tool === null)
                continue;
            const entry = tools.get(step.tool) ?? {
                tool: step.tool,
                steps: 0,
                equal: 0,
            };
            entry.steps += 1;
            if (step.equal)
                entry.equal += 1;
            tools.set(step.tool, entry);
        }
    }
    const ratio = (count) => steps === 0 ? null : Math.round((count / steps) * 1000) / 1000;
    return {
        summary: {
            probes: probes.length,
            steps,
            equal,
            agreement: ratio(equal),
            agreement_ignoring_order: ratio(ignoringOrder),
            unobserved,
            categories,
            normalised,
        },
        tools: [...tools.values()].sort((left, right) => left.equal / left.steps - right.equal / right.steps ||
            (left.tool < right.tool ? -1 : 1)),
    };
};
export const compareEnvironment = async (input) => {
    const { source, operation } = input;
    const state = (await prepareServedState(source, input.captureValue, {
        operation,
    })).state;
    const catalog = servedCatalog(source, state, source.manifest.name, operation);
    if (!catalog.ok)
        return catalog;
    const served = new Map(catalog.value.tools.map((definition) => [
        definition.name,
        inputCheck(definition),
    ]));
    const bodies = bodyTools(catalog.value.tools);
    const recorded = parseCaptureEvidence(operation, input.captureValue, "manifest");
    const recordedBodies = new Map(recorded.ok
        ? recorded.value.records.map((record) => [
            record.ordinal,
            requestBody(record),
        ])
        : []);
    const probes = [];
    for (const [index, probe] of input.probes.entries()) {
        const probeError = (message) => err(inputError(operation, [
            {
                path: ["probe", index],
                reason: "invalid_value",
                message: `${probe.label}: ${message}`,
            },
        ], "A probe file cannot be compared."));
        const capture = parseCaptureEvidence(operation, probe.value, "manifest");
        if (!capture.ok)
            return probeError(capture.error.message);
        if (!capture.value.responseBodies)
            return probeError("a browser probe needs capture.network.response_body selected, or only statuses would compare.");
        const store = state === undefined ? undefined : new EnvironmentStateStore(state);
        const run = {
            source,
            recordedBodies,
            answer: environmentToolAnswer(source, store),
            store,
            served,
            bodies,
            requestBodies: capture.value.requestBodies,
            map: new IdMap(),
            normalised: emptyNormalised(),
        };
        const { steps, unobserved } = probeRequests(capture.value.records);
        const results = [];
        for (const step of steps) {
            const compared = compareStep(run, source.manifest, step);
            if (!compared.ok)
                return probeError(compared.error);
            if (compared.value !== undefined)
                results.push(compared.value);
        }
        probes.push(probeReport({ label: probe.label, evidenceId: capture.value.evidenceId }, run, results, unobserved));
    }
    return ok({
        status: "complete",
        environment: {
            name: source.manifest.name,
            manifest_evidence_id: source.manifestEvidenceId,
            evidence_id: source.evidenceId,
            state: state === undefined ? "replay-only" : "served",
        },
        ...reportFacts(probes),
        probes,
    });
};
