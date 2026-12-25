import { isHighSurrogate, isLowSurrogate, } from "../../kernel/hasUnpairedSurrogate.js";
import { jsonControlEscapeLength } from "../jsonStringByteLength.js";
import { viewParentIdentity } from "./viewParentIdentity.js";
import { z } from "zod";
import { Budget } from "../budget.js";
import { isImmutableJsonSnapshot } from "../immutableJson.js";
import { AGENT_RESULT_BUDGET_SETTING } from "../agentResultBudget.js";
import { jsonParts } from "../jsonSerialization.js";
import { ok } from "../result.js";
import { pageViewCoverage } from "./analysisViewCoverage.js";
import { invalidAnalysisView } from "./analysisViewErrors.js";
export const MAXIMUM_EVIDENCE_JSON_PAGE_CODE_UNITS = 1_048_576;
export const evidenceJsonViewRequestSchema = z.strictObject({
    kind: z
        .literal("evidence-json")
        .describe("Page the exact JSON serialization of the complete parent Evidence. Concatenating every page's text in offset order reproduces it; JSON.parse restores the retained record."),
    offset: z
        .int()
        .nonnegative()
        .default(0)
        .describe("UTF-16 code unit offset; follow coverage.next_offset."),
    limit: z
        .int()
        .positive()
        .max(MAXIMUM_EVIDENCE_JSON_PAGE_CODE_UNITS)
        .optional()
        .describe(`UTF-16 code units in this page. Omit for the largest page that, with its view Evidence, fits the agent result budget (${AGENT_RESULT_BUDGET_SETTING}). A surrogate pair is never split: a page that would end inside one ends before it, or after it when the pair alone exceeds the limit.`),
});
export const EVIDENCE_JSON_CACHE_CODE_UNITS = 16 * 1024 * 1024;
const WINDOW_MARGIN_CODE_UNITS = 2;
const scanSerializedChunks = (evidence, wholeLimit, from, to) => {
    let chunks = [];
    let starts = [];
    let whole = true;
    let totalLength = 0;
    for (const part of jsonParts(evidence)) {
        if (part.length === 0)
            continue;
        const start = totalLength;
        totalLength += part.length;
        if (whole && totalLength > wholeLimit) {
            whole = false;
            const kept = chunks.flatMap((chunk, index) => starts[index] + chunk.length > from && starts[index] < to
                ? [[chunk, starts[index]]]
                : []);
            chunks = kept.map(([chunk]) => chunk);
            starts = kept.map(([, at]) => at);
        }
        if (whole || (totalLength > from && start < to)) {
            starts.push(start);
            chunks.push(part);
        }
    }
    return { chunks, starts, totalLength, whole };
};
class EvidenceJsonWindow {
    initial;
    #parts;
    #position = 0;
    #from = 0;
    #chunks = [];
    #starts = [];
    constructor(evidence, initial) {
        this.initial = initial;
        this.#parts = jsonParts(evidence);
    }
    read(evidence, from, to) {
        const initial = this.initial;
        if (from >= initial.from && to <= initial.to)
            return initial.document;
        const { totalLength } = initial.document;
        if (from < this.#from) {
            this.#parts = jsonParts(evidence);
            this.#position = 0;
            this.#chunks = [];
            this.#starts = [];
        }
        this.#from = from;
        const chunks = [];
        const starts = [];
        for (let index = 0; index < this.#chunks.length; index += 1) {
            const chunk = this.#chunks[index];
            const start = this.#starts[index];
            if (start + chunk.length > from) {
                chunks.push(chunk);
                starts.push(start);
            }
        }
        while (this.#position < Math.min(to, totalLength)) {
            const part = this.#parts.next();
            if (part.done)
                break;
            const start = this.#position;
            this.#position += part.value.length;
            if (this.#position > from) {
                chunks.push(part.value);
                starts.push(start);
            }
        }
        this.#chunks = chunks;
        this.#starts = starts;
        return { chunks, starts, totalLength };
    }
}
export class EvidenceJsonSerializationCache {
    maximumCodeUnits;
    #documents = new WeakMap();
    #order = new Set();
    #windows = new WeakMap();
    #windowOwner;
    #collected = new FinalizationRegistry((entry) => {
        if (this.#order.delete(entry))
            this.#budget.refund(entry.codeUnits);
    });
    #budget;
    constructor(maximumCodeUnits = EVIDENCE_JSON_CACHE_CODE_UNITS) {
        this.maximumCodeUnits = maximumCodeUnits;
        this.#budget = new Budget(maximumCodeUnits);
    }
    get cachedCodeUnits() {
        return this.#budget.used;
    }
    holds(record) {
        return this.#documents.has(record);
    }
    serialize(evidence, offset, window) {
        const cacheable = isImmutableJsonSnapshot(evidence);
        if (cacheable) {
            const known = this.#documents.get(evidence);
            if (known !== undefined) {
                this.#order.delete(known.entry);
                this.#order.add(known.entry);
                return known.document;
            }
        }
        const from = Math.max(0, offset - WINDOW_MARGIN_CODE_UNITS);
        const to = offset + window + WINDOW_MARGIN_CODE_UNITS;
        const activeWindow = this.#windows.get(evidence);
        if (activeWindow !== undefined)
            return activeWindow.read(evidence, from, to);
        const document = scanSerializedChunks(evidence, cacheable ? this.maximumCodeUnits : 0, from, to);
        if (document.whole && cacheable)
            this.#remember(evidence, document);
        else if (cacheable) {
            const previous = this.#windowOwner?.deref();
            if (previous !== undefined)
                this.#windows.delete(previous);
            this.#windows.set(evidence, new EvidenceJsonWindow(evidence, { from, to, document }));
            this.#windowOwner = new WeakRef(evidence);
        }
        return document;
    }
    #remember(record, document) {
        const charged = this.#budget.chargeEvicting(document.totalLength, () => {
            const oldest = this.#order.values().next().value;
            if (oldest === undefined)
                return undefined;
            this.#order.delete(oldest);
            this.#collected.unregister(oldest);
            const evicted = oldest.record.deref();
            if (evicted !== undefined)
                this.#documents.delete(evicted);
            return oldest.codeUnits;
        });
        if (!charged)
            return;
        const entry = {
            record: new WeakRef(record),
            codeUnits: document.totalLength,
        };
        this.#documents.set(record, { document, entry });
        this.#order.add(entry);
        this.#collected.register(record, entry, entry);
    }
}
const sharedSerializations = new EvidenceJsonSerializationCache();
const locateChunk = (doc, index) => {
    let low = 0;
    let high = doc.chunks.length - 1;
    while (low < high) {
        const mid = (low + high + 1) >> 1;
        if (doc.starts[mid] <= index)
            low = mid;
        else
            high = mid - 1;
    }
    return low;
};
const codeUnitAt = (doc, index) => {
    const chunkIndex = locateChunk(doc, index);
    return doc.chunks[chunkIndex].charCodeAt(index - doc.starts[chunkIndex]);
};
const sliceChunks = (doc, start, end) => {
    if (end <= start)
        return "";
    const first = locateChunk(doc, start);
    const last = locateChunk(doc, end - 1);
    if (first === last) {
        const base = doc.starts[first];
        return doc.chunks[first].slice(start - base, end - base);
    }
    const parts = [];
    for (let index = first; index <= last; index += 1) {
        const chunk = doc.chunks[index];
        const base = doc.starts[index];
        const from = index === first ? start - base : 0;
        const to = index === last ? end - base : chunk.length;
        parts.push(chunk.slice(from, to));
    }
    return parts.join("");
};
const splitsPair = (doc, boundary) => boundary > 0 &&
    boundary < doc.totalLength &&
    isHighSurrogate(codeUnitAt(doc, boundary - 1)) &&
    isLowSurrogate(codeUnitAt(doc, boundary));
const escapedUnitBytes = (unit, doc, index) => {
    if (unit === 0x22 || unit === 0x5c)
        return 2;
    if (unit < 0x20)
        return jsonControlEscapeLength(unit);
    if (unit < 0x80)
        return 1;
    if (unit < 0x800)
        return 2;
    if (isHighSurrogate(unit))
        return index + 1 < doc.totalLength &&
            isLowSurrogate(codeUnitAt(doc, index + 1))
            ? 2
            : 6;
    if (isLowSurrogate(unit))
        return index > 0 && isHighSurrogate(codeUnitAt(doc, index - 1)) ? 2 : 6;
    return 3;
};
const pageEnd = (doc, offset, limit, pageBytes) => {
    let end = offset;
    if (limit === undefined) {
        if (offset < doc.totalLength) {
            let chunkIndex = locateChunk(doc, offset);
            let inChunk = offset - doc.starts[chunkIndex];
            let bytes = 0;
            while (end < doc.totalLength &&
                end - offset < MAXIMUM_EVIDENCE_JSON_PAGE_CODE_UNITS) {
                const chunk = doc.chunks[chunkIndex];
                const cost = escapedUnitBytes(chunk.charCodeAt(inChunk), doc, end);
                if (bytes + cost > pageBytes && end > offset)
                    break;
                bytes += cost;
                end += 1;
                inChunk += 1;
                if (inChunk === chunk.length) {
                    chunkIndex += 1;
                    inChunk = 0;
                }
            }
        }
    }
    else
        end = Math.min(doc.totalLength, offset + limit);
    if (!splitsPair(doc, end))
        return end;
    return end - 1 > offset ? end - 1 : end + 1;
};
export const projectEvidenceJsonView = (parent, view, pageBytes, serializations = sharedSerializations) => {
    if (parent.evidence === undefined)
        return invalidAnalysisView("evidence-json pages a complete Evidence record; select a retained, inline or file Evidence source.", "kind");
    const doc = serializations.serialize(parent.evidence, view.offset, view.limit ?? Math.min(pageBytes, MAXIMUM_EVIDENCE_JSON_PAGE_CODE_UNITS));
    const start = Math.min(view.offset, doc.totalLength);
    if (splitsPair(doc, start))
        return invalidAnalysisView("Evidence JSON offset splits a UTF-16 surrogate pair.", "offset");
    const end = pageEnd(doc, start, view.limit, pageBytes);
    return ok({
        kind: "evidence-json",
        view,
        ...viewParentIdentity(parent, parent.operation),
        artifact: parent.artifact ?? null,
        text: sliceChunks(doc, start, end),
        coverage: pageViewCoverage(view.offset, end - start, doc.totalLength),
        limitations: [
            "Pages are UTF-16 code unit ranges of the parent Evidence JSON text, not parsed records; join every page in offset order before parsing. Prefer the producer's own views to select facts.",
        ],
        unknowns: [],
    });
};
