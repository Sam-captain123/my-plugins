import { createHash } from "node:crypto";
import { Budget } from "../budget.js";
import { invariantViolation } from "../internalInvariant.js";
import { decodeLimit, malformedInput, unsupportedInput, } from "../parseFailure.js";
import { jsonStringByteLength } from "../jsonStringByteLength.js";
import { ManagedReaderFailure, managedIssueTargetFailure, } from "./managedReaderFailure.js";
import { DEFAULT_MANAGED_REPRESENTATION_BYTES, managedRepresentationLimit, } from "./managedInspectionLimits.js";
/** The capacity owner's diagnostic, also used to admit a recovery envelope. */
export class ManagedRepresentationFailure extends ManagedReaderFailure {
    constructor(offset, maximumBytes) {
        super({
            code: "resource-limit",
            scope: "metadata.representation",
            detail: `Managed metadata exceeds max_metadata_representation_bytes=${String(maximumBytes)} bytes. Increase max_metadata_representation_bytes on the next inspection (the issue's limit records the control), or select fewer type_names for member inspection. No REA restart is required; snapshot, transport and host memory limits are independent.`,
            offset,
            limit: managedRepresentationLimit(maximumBytes),
        });
    }
}
/** Project managed decoding refusals under the caller's format and selected budget. */
export const throwManagedReaderParseFailure = (format, cause, input) => {
    if (cause instanceof ManagedRepresentationFailure)
        throw decodeLimit(format, cause.message, {
            name: "max_metadata_representation_bytes",
            maximum: input.max_metadata_representation_bytes ??
                DEFAULT_MANAGED_REPRESENTATION_BYTES,
        }, { cause });
    if (!(cause instanceof ManagedReaderFailure))
        throw cause;
    const failure = managedIssueTargetFailure(cause.issue);
    const site = {
        cause,
        field: cause.issue.scope,
        ...(cause.issue.offset === null ? {} : { offset: cause.issue.offset }),
    };
    if (failure?.kind === "unsupported")
        throw unsupportedInput(format, cause.message, {
            ...site,
            undecodedContent: true,
        });
    throw malformedInput(format, cause.message, site);
};
/** The layout owns decoding capacity and heap identity for all of its consumers. */
export class ManagedDecodeBudget {
    maximumBytes;
    #bytes;
    /** Part of the charge that `releaseTransient` refunds. */
    #transient = 0;
    #rows = new Map();
    #strings = new Map();
    #digests = new WeakMap();
    #prepaid = new WeakSet();
    constructor(maximumBytes = DEFAULT_MANAGED_REPRESENTATION_BYTES) {
        this.maximumBytes = maximumBytes;
        if (!Number.isSafeInteger(maximumBytes) || maximumBytes < 1)
            throw invariantViolation("max_metadata_representation_bytes must be a positive safe integer");
        this.#bytes = new Budget(maximumBytes);
    }
    reserve(bytes, offset) {
        this.#bytes.charge(bytes, () => new ManagedRepresentationFailure(offset, this.maximumBytes));
    }
    /** Retain one bookkeeping reservation per physical row, independently of lookup replay. */
    reserveRow(table, row, offset) {
        let rows = this.#rows.get(table);
        if (rows?.has(row) === true)
            return;
        this.reserve(256, offset);
        if (rows === undefined) {
            rows = new Set();
            this.#rows.set(table, rows);
        }
        rows.add(row);
    }
    /** Bound a decoding allocation that stays live until `releaseTransient`; only retained output is reserved. */
    admitTransient(bytes, offset) {
        this.reserve(bytes, offset);
        this.#transient += bytes;
    }
    /** End the current item's decoding; its bookkeeping is unreachable and only reserved output remains. */
    releaseTransient() {
        this.#bytes.refund(this.#transient);
        this.#transient = 0;
    }
    /**
     * Run a nested transient decode in its own refund scope so releasing it does
     * not refund transient allocations still live in the caller.
     */
    withTransientScope(run) {
        const outer = this.#transient;
        this.#transient = 0;
        try {
            return run();
        }
        finally {
            this.releaseTransient();
            this.#transient = outer;
        }
    }
    /** UTF-8 cannot decode to more UTF-16 units than bytes; JSON uses at most six bytes per unit. */
    reserveString(encodedBytes, offset) {
        this.reserve(encodedBytes * 6 + 2, offset);
    }
    /** Snapshot buffers are immutable within a layout; cache exact backing-buffer ranges. */
    digest(bytes, algorithm) {
        let ranges = this.#digests.get(bytes.buffer);
        if (ranges === undefined) {
            ranges = new Map();
            this.#digests.set(bytes.buffer, ranges);
        }
        const key = `${algorithm}:${String(bytes.byteOffset)}:${String(bytes.byteLength)}`;
        const cached = ranges.get(key);
        if (cached !== undefined)
            return cached;
        this.reserve(256, null);
        const digest = createHash(algorithm).update(bytes).digest("hex");
        ranges.set(key, digest);
        return digest;
    }
    /** Record an admitted projection; its next serialized occurrence is already charged. */
    prepay(value) {
        this.#prepaid.add(value);
    }
    /** Spend an admitted projection's charge once; repeated occurrences pay again. */
    consumePrepaid(value) {
        return this.#prepaid.delete(value);
    }
    cachedString(index) {
        return this.#strings.get(index);
    }
    cacheString(index, value) {
        this.#strings.set(index, value);
    }
}
const budgets = new WeakMap();
/** Transfer metadata-root admission capacity to its completed immutable layout. */
export const attachManagedDecodeBudget = (layout, budget) => {
    budgets.set(layout, budget);
};
/** Share one owner for the lifetime of the admitted layout, including all inspection facets. */
export const managedDecodeBudget = (layout) => {
    let budget = budgets.get(layout);
    if (budget === undefined) {
        budget = new ManagedDecodeBudget();
        budgets.set(layout, budget);
    }
    return budget;
};
/** Exact UTF-8 JSON bytes of a decoded scalar or key, including escapes. */
const jsonBytes = (item) => typeof item === "string"
    ? jsonStringByteLength(item)
    : Buffer.byteLength(JSON.stringify(item) ?? "null");
/**
 * Admit repeated values too: shared heap strings still expand at the JSON
 * boundary. An object admitted earlier was charged for one occurrence, so a
 * containing projection spends that charge instead of counting it again.
 * Admitted values must stay unmodified.
 */
export const admitManagedProjection = (value, budget = new ManagedDecodeBudget()) => {
    const visit = (item) => {
        if (item !== null &&
            typeof item === "object" &&
            budget.consumePrepaid(item))
            return;
        if (Array.isArray(item)) {
            budget.reserve(item.length + 2, null);
            for (const child of item)
                visit(child);
        }
        else if (item !== null && typeof item === "object") {
            budget.reserve(2, null);
            for (const key of Object.keys(item)) {
                budget.reserve(jsonBytes(key) + 2, null);
                visit(Reflect.get(item, key));
            }
        }
        else {
            budget.reserve(jsonBytes(item), null);
        }
    };
    visit(value);
    if (value !== null && typeof value === "object")
        budget.prepay(value);
    return value;
};
