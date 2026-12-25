import { appendToMapList } from "../appendToMapList.js";
import { digestCanonicalValue } from "../canonicalDigest.js";
import { identifierWords } from "./environmentStateWords.js";
import { succeeded, changesState, isObject, isParam, isStateWrite, QUERY_SEGMENTS, segmentsOf, } from "./environmentStateRules.js";
import { isAbsence } from "./environmentStateWriteChecks.js";
import { prefixRelated } from "./environmentStateWriteRules.js";
import { ENTRY_BYTES, textBytes } from "./webNetworkRouteTemplates.js";
const words = identifierWords;
const QUERY_WORDS = new Set([
    ...[...QUERY_SEGMENTS].flatMap(words),
    "ids",
    "selection",
    "discover",
]);
const NEUTRAL_WORDS = new Set(["data", "info", "results"]);
const SESSION_SEGMENTS = new Set([
    "auth-refresh",
    "auth-with-password",
    "login",
    "logout",
    "refresh",
    "token",
]);
const READ_OPERATION_WORDS = new Set([
    "list",
    "get",
    "count",
    "aggregate",
    "info",
    "search",
    "find",
    "read",
    "query",
    "schema",
    "describe",
    "fetch",
    "lookup",
]);
const WRITE_OPERATION_WORDS = new Set([
    "create",
    "insert",
    "update",
    "modify",
    "replace",
    "delete",
    "remove",
    "upsert",
    "add",
    "set",
    "save",
    "patch",
    "put",
    "post",
    "write",
    "move",
    "copy",
    "duplicate",
    "import",
    "run",
    "execute",
    "trigger",
    "send",
    "reset",
    "clear",
    "archive",
    "restore",
]);
const OPERATION_CONTAINERS = new Set(["batch", "bulk", "multi"]);
const OPERATION_PARAMETERS = ["operation", "op", "action"];
const responseDigests = (io) => {
    const digests = new Map();
    return (ordinal) => {
        if (digests.has(ordinal))
            return digests.get(ordinal);
        const digest = io.withBody(ordinal, (body) => body === undefined
            ? undefined
            : digestCanonicalValue(body, "Environment state"));
        io.retain(ENTRY_BYTES + textBytes(digest?.length ?? 0));
        digests.set(ordinal, digest);
        return digest;
    };
};
const unresolved = (record) => isStateWrite(record) && !succeeded(record);
const isOperation = (name) => typeof name === "string" && !OPERATION_CONTAINERS.has(name.toLowerCase());
const realOperations = (names) => names.filter(isOperation);
const operationsOf = (record, body) => {
    const listed = isObject(body) ? body.operations : undefined;
    const entries = Array.isArray(listed)
        ? listed.map((entry) => (isObject(entry) ? entry.operation : undefined))
        : [];
    if ((listed !== undefined && !Array.isArray(listed)) ||
        !entries.every(isOperation))
        return undefined;
    const named = isObject(body)
        ? realOperations([body.operation, ...entries])
        : [];
    if (named.length > 0)
        return named;
    const query = new URLSearchParams(record.query ?? "");
    return realOperations(OPERATION_PARAMETERS.flatMap((name) => query.getAll(name)));
};
const readsOnly = (operation) => {
    const named = words(operation);
    return (named.some((word) => READ_OPERATION_WORDS.has(word)) &&
        !named.some((word) => WRITE_OPERATION_WORDS.has(word)));
};
export const readOnlyTools = (tools, records, io, chronology) => {
    const position = chronology.positions;
    const response = responseDigests(io);
    const nearestWrites = (skip) => {
        const writes = records.map((record) => !skip.has(record.ordinal) && isStateWrite(record));
        const before = [];
        const after = Array.from({ length: records.length });
        for (let index = 0, last = -1; index < records.length; index += 1) {
            before.push(last);
            if (writes[index])
                last = index;
        }
        for (let index = records.length - 1, next = records.length; index >= 0; index -= 1) {
            after[index] = next;
            if (writes[index])
                next = index;
        }
        return {
            writes: (at) => ({ before: before[at], after: after[at] }),
            isWrite: (index) => writes[index],
        };
    };
    const candidates = new Map();
    for (const tool of tools) {
        if (tool.method !== "POST" ||
            !changesState(tool.method, tool.path_template))
            continue;
        const calls = tool.record_ordinals
            .map((ordinal) => records[position.get(ordinal) ?? -1])
            .filter((record) => record !== undefined);
        if (!calls.some(succeeded) || calls.some(unresolved))
            continue;
        const timeline = {
            position,
            chronology,
            ...nearestWrites(new Set(tool.record_ordinals)),
            response,
        };
        if (repeatsRead(calls, records, timeline) ||
            namesReadOperations(calls, io) ||
            namesLookup(tool.path_template))
            candidates.set(tool.name, calls);
    }
    for (let vetoed = true; vetoed;) {
        const timeline = {
            position,
            chronology,
            ...nearestWrites(new Set([...candidates.values()].flat().map((call) => call.ordinal))),
            response,
        };
        vetoed = false;
        for (const [name, calls] of candidates)
            if (changesReadsAcross(calls, records, timeline)) {
                candidates.delete(name);
                vetoed = true;
            }
    }
    return new Set(candidates.keys());
};
const lastFinishedBefore = (reads, call, chronology) => {
    let latest;
    for (const read of reads)
        if (chronology.completedBefore(read, call) &&
            (latest === undefined ||
                chronology.endMs(read) >= chronology.endMs(latest)))
            latest = read;
    return latest;
};
const repeatsRead = (calls, records, { position, isWrite, response, chronology }) => {
    const answering = calls.filter(succeeded);
    const reads = lastReads(answering, records, position, isWrite, chronology);
    return answering.every((call) => {
        const read = reads.get(call.ordinal);
        if (read === undefined)
            return false;
        const answered = response(call.ordinal);
        return answered !== undefined && answered === response(read.ordinal);
    });
};
const lastReads = (calls, records, position, isWrite, chronology) => {
    const paths = new Set(calls.map((call) => call.path));
    const callAt = new Map(calls.map((call) => [position.get(call.ordinal), call]));
    const lastCall = calls.reduce((latest, call) => Math.max(latest, position.get(call.ordinal)), -1);
    const waiting = new Map();
    const latest = new Map();
    const found = new Map();
    for (let index = 0; index <= lastCall; index += 1) {
        const record = records[index];
        const call = callAt.get(index);
        if (call !== undefined && chronology.startMs(call) !== undefined) {
            const ready = waiting.get(call.path);
            for (let read = ready?.popEndedBy(chronology.startMs(call)); read !== undefined; read = ready?.popEndedBy(chronology.startMs(call)))
                latest.set(call.path, read);
            const read = latest.get(call.path);
            if (read !== undefined)
                found.set(call.ordinal, read);
        }
        else if (isWrite(index)) {
            waiting.clear();
            latest.clear();
        }
        else if (record.method === "GET" &&
            succeeded(record) &&
            paths.has(record.path) &&
            chronology.endMs(record) !== undefined) {
            const heap = waiting.get(record.path) ?? new ReadsByEnd(position, chronology);
            heap.push(record);
            waiting.set(record.path, heap);
        }
    }
    return found;
};
class ReadsByEnd {
    position;
    chronology;
    #reads = [];
    constructor(position, chronology) {
        this.position = position;
        this.chronology = chronology;
    }
    #before(left, right) {
        return (this.chronology.endMs(left) < this.chronology.endMs(right) ||
            (this.chronology.endMs(left) === this.chronology.endMs(right) &&
                this.position.get(left.ordinal) < this.position.get(right.ordinal)));
    }
    push(read) {
        const reads = this.#reads;
        reads.push(read);
        for (let at = reads.length - 1; at > 0;) {
            const parent = (at - 1) >>> 1;
            if (!this.#before(reads[at], reads[parent]))
                break;
            [reads[at], reads[parent]] = [reads[parent], reads[at]];
            at = parent;
        }
    }
    popEndedBy(time) {
        const reads = this.#reads;
        const first = reads[0];
        if (first === undefined || this.chronology.endMs(first) > time)
            return undefined;
        const last = reads.pop();
        if (reads.length > 0) {
            reads[0] = last;
            for (let at = 0;;) {
                const [left, right] = [at * 2 + 1, at * 2 + 2];
                let next = at;
                if (left < reads.length && this.#before(reads[left], reads[next]))
                    next = left;
                if (right < reads.length && this.#before(reads[right], reads[next]))
                    next = right;
                if (next === at)
                    break;
                [reads[at], reads[next]] = [reads[next], reads[at]];
                at = next;
            }
        }
        return first;
    }
}
const namesReadOperations = (calls, io) => calls.every((call) => {
    const operations = operationsOf(call, io.request(call.ordinal));
    return (operations !== undefined &&
        operations.length > 0 &&
        operations.every(readsOnly));
});
const namesLookup = (template) => {
    const last = segmentsOf(template).findLast((segment) => !isParam(segment));
    if (last === undefined)
        return false;
    return (SESSION_SEGMENTS.has(last.toLowerCase()) ||
        (QUERY_WORDS.has(lastMeaningfulWord(last) ?? "") &&
            !words(last).some((word) => WRITE_OPERATION_WORDS.has(word))));
};
const lastMeaningfulWord = (segment) => words(segment).findLast((word) => !NEUTRAL_WORDS.has(word));
const changesReadsAcross = (calls, records, { position, writes, response, chronology }) => {
    const stretches = new Map();
    for (const call of calls.filter(succeeded)) {
        const { before, after } = writes(position.get(call.ordinal));
        const key = JSON.stringify([before, after, call.path]);
        const stretch = stretches.get(key);
        if (stretch === undefined)
            stretches.set(key, {
                from: before,
                to: after,
                path: call.path,
                calls: [call],
            });
        else
            stretch.calls.push(call);
    }
    for (const stretch of stretches.values())
        if (changesInStretch(stretch, records, { position, response, chronology }))
            return true;
    return false;
};
const changesInStretch = (stretch, records, { position, response, chronology, }) => {
    const shown = (record) => succeeded(record) ? (response(record.ordinal) ?? UNKNOWN) : ABSENT;
    const lines = new Map();
    for (let index = stretch.from + 1; index < stretch.to; index += 1) {
        const record = records[index];
        if (record.method !== "GET" ||
            !(succeeded(record) || isAbsence(record.status)) ||
            !prefixRelated(stretch.path, record.path))
            continue;
        const line = `${record.path}${record.query ?? ""}`;
        appendToMapList(lines, line, record);
    }
    const changing = [...lines.values()].filter((reads) => {
        const first = shown(reads[0]);
        return reads.some((read) => shown(read) !== first);
    });
    return stretch.calls.some((call) => {
        const at = position.get(call.ordinal);
        return changing.some((reads) => {
            const earlier = lastFinishedBefore(reads.filter((read) => position.get(read.ordinal) < at), call, chronology);
            const later = reads.find((read) => position.get(read.ordinal) > at &&
                chronology.completedBefore(call, read));
            if (earlier === undefined || later === undefined)
                return false;
            const [was, now] = [shown(earlier), shown(later)];
            if ((was === ABSENT) !== (now === ABSENT))
                return true;
            return was !== UNKNOWN && now !== UNKNOWN && was !== now;
        });
    });
};
const ABSENT = Symbol("absent");
const UNKNOWN = Symbol("unknown");
export const stateWritesOf = (tools, records, io, chronology) => {
    const readOnly = readOnlyTools(tools, records, io, chronology);
    const reads = new Set(tools
        .filter((tool) => readOnly.has(tool.name))
        .flatMap((tool) => tool.record_ordinals));
    return {
        readOnly,
        writes: records.filter((record) => isStateWrite(record) && !reads.has(record.ordinal)),
    };
};
