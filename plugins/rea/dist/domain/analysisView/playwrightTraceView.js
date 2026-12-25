import { artifactSummaryViewFields } from "./analysisViewBase.js";
import { viewParentIdentity } from "./viewParentIdentity.js";
import { appendToMapList } from "../appendToMapList.js";
import { analysisTextPage, analysisTextPageItemSchema, byteBoundedAnalysisTextPage, } from "./analysisViewText.js";
import { WIDEST_VIEW_PAGE_COVERAGE } from "./analysisViewPageBudget.js";
import { z } from "zod";
import { playwrightTraceSchema, traceEventSchema, traceSourceSchema, traceMemberSchema, traceStreamSchema, traceDiagnosticSchema, PLAYWRIGHT_TRACE_OPERATION, } from "../playwrightTrace/playwrightTrace.js";
import { playwrightTraceViewRequestSchema } from "../playwrightTrace/playwrightTraceQuery.js";
import { ok } from "../result.js";
import { createReportProjector } from "./analysisViewParent.js";
import { analysisViewCoverageSchema, boundedViewLimitations, } from "./analysisViewCoverage.js";
import { isImmutableJsonSnapshot } from "../immutableJson.js";
import { pickFields, filterSet } from "./selectViewRows.js";
import { invalidAnalysisView } from "./analysisViewErrors.js";
import { selectViewPageWithSingleRowFallback } from "./byteBoundedViewRows.js";
export const playwrightTraceViewContextSchema = playwrightTraceSchema
    .omit({
    streams: true,
    members: true,
    events: true,
    diagnostics: true,
    limitations: true,
})
    .extend({
    counts: z.strictObject({
        streams: z.int().nonnegative(),
        members: z.int().nonnegative(),
        diagnostics: z.int().nonnegative(),
    }),
});
const requiredFields = {
    members: {
        member_id: true,
        path: true,
        logical_path: true,
        kind: true,
        encrypted: true,
        decoded: true,
        limitations: true,
    },
    streams: {
        stream_id: true,
        member_id: true,
        role: true,
        version: true,
        state: true,
    },
    diagnostics: {
        diagnostic_id: true,
        member_id: true,
        line: true,
        code: true,
    },
};
const defaultFields = {
    members: ["declared_bytes", "declared_compressed_bytes"],
    streams: ["producer", "lines", "supported_events"],
    diagnostics: ["message"],
};
export const playwrightTraceViewItemsSchema = z.union([
    z.array(analysisTextPageItemSchema.extend({
        event_id: traceEventSchema.shape.event_id,
        source: traceSourceSchema,
    })),
    z.array(traceEventSchema
        .partial()
        .required({
        event_id: true,
        stream_id: true,
        ordinal: true,
        source: true,
        kind: true,
        credential_redacted: true,
    })
        .extend({
        text_preview: analysisTextPageItemSchema
            .extend({ coverage: analysisViewCoverageSchema })
            .nullable()
            .optional(),
    })),
    z.array(traceMemberSchema.partial().required(requiredFields.members)),
    z.array(traceStreamSchema.partial().required(requiredFields.streams)),
    z.array(traceDiagnosticSchema.partial().required(requiredFields.diagnostics)),
]);
const eventTextPreview = (text) => {
    if (text === null)
        return null;
    const page = analysisTextPage(text, 0, 256, "Recorded event text");
    if (!page.ok)
        throw page.error;
    return { ...page.value.item, coverage: page.value.coverage };
};
const createEventProjector = (view) => {
    const selected = view.fields?.filter((field) => field !== "text_preview") ?? [
        "call_id",
        "page_id",
        "time",
        "method",
        "url",
        "status",
        "selector",
        "resource_references",
    ];
    const preview = view.fields === undefined || view.fields.includes("text_preview");
    return (row) => {
        const text_preview = preview ? eventTextPreview(row.text) : null;
        return {
            ...pickFields(row, selected),
            ...(preview ? { text_preview } : {}),
            event_id: row.event_id,
            stream_id: row.stream_id,
            ordinal: row.ordinal,
            source: row.source,
            kind: row.kind,
            credential_redacted: row.credential_redacted,
        };
    };
};
const traceIndexes = new WeakMap();
const candidateIndices = (report, rows, key, filter) => {
    if (!isImmutableJsonSnapshot(report))
        return undefined;
    if (filter.size === 0)
        return [];
    let indexes = traceIndexes.get(rows);
    if (indexes === undefined) {
        indexes = new Map();
        traceIndexes.set(rows, indexes);
    }
    let index = indexes.get(key);
    if (index === undefined) {
        const built = new Map();
        for (let i = 0; i < rows.length; i += 1) {
            const value = rows[i]?.[key];
            if (typeof value !== "string")
                continue;
            appendToMapList(built, value, i);
        }
        index = built;
        indexes.set(key, index);
    }
    if (filter.size === 1)
        return index.get(filter.values().next().value) ?? [];
    const indices = [];
    for (const value of filter) {
        const positions = index.get(value);
        if (positions !== undefined)
            for (const position of positions)
                indices.push(position);
    }
    return indices.sort((left, right) => left - right);
};
const createIndexedRowSelector = (report, view, page) => (rows, filterPairs, project) => {
    const filters = [];
    for (const [key, values] of filterPairs) {
        const filter = filterSet(values);
        if (filter !== undefined)
            filters.push([key, filter]);
    }
    const first = filters[0];
    const candidates = first === undefined
        ? undefined
        : candidateIndices(report, rows, ...first);
    const matches = (row) => filters.every(([field, allowed]) => {
        const value = row[field];
        return value !== null && allowed.has(value);
    });
    const needsFilter = first !== undefined && (candidates === undefined || filters.length > 1);
    return selectViewPageWithSingleRowFallback(rows, view, {
        matches: needsFilter ? matches : undefined,
        project,
        candidateIndices: candidates,
    }, page, `Playwright trace ${view.collection}`);
};
const createRowProjector = (collection, selection) => {
    const fields = [
        ...(selection ?? defaultFields[collection]),
        ...Object.keys(requiredFields[collection]),
    ];
    return (row) => pickFields(row, fields);
};
const selectRows = (report, view, page) => {
    const select = createIndexedRowSelector(report, view, page);
    if (view.collection === "events")
        return select(report.events, [
            ["event_id", view.event_ids],
            ["call_id", view.call_ids],
            ["stream_id", view.stream_ids],
            ["kind", view.kinds],
        ], createEventProjector(view));
    if (view.collection === "members") {
        return select(report.members, [
            ["member_id", view.member_ids],
            ["path", view.paths],
        ], createRowProjector(view.collection, view.fields));
    }
    if (view.collection === "streams") {
        return select(report.streams, [["stream_id", view.stream_ids]], createRowProjector(view.collection, view.fields));
    }
    return select(report.diagnostics, [["code", view.codes]], createRowProjector(view.collection, view.fields));
};
const selectEventText = (report, view, envelope) => {
    const candidates = candidateIndices(report, report.events, "event_id", new Set([view.event_id]));
    const event = candidates !== undefined
        ? candidates.length > 0
            ? report.events[candidates[0]]
            : undefined
        : report.events.find((row) => row.event_id === view.event_id);
    if (event === undefined || event.text === null)
        return invalidAnalysisView("Choose a retained event with interpreted text; events without a text value remain unknown.", "event_id");
    const itemMeta = { event_id: event.event_id, source: event.source };
    const page = byteBoundedAnalysisTextPage(event.text, view, {
        ...envelope,
        items: [{ text: "", unit: "utf16-code-units", ...itemMeta }],
        coverage: WIDEST_VIEW_PAGE_COVERAGE,
    }, "Recorded event text");
    if (!page.ok)
        return page;
    return ok({
        items: [{ ...page.value.item, ...itemMeta }],
        coverage: page.value.coverage,
    });
};
export const projectPlaywrightTraceView = createReportProjector(playwrightTraceSchema, ["summary", "playwright-trace"], "Playwright trace inventories support summary and playwright-trace pages.", (parent, view, retainedReport) => {
    const { streams, members, events: _events, diagnostics, limitations, ...metadata } = retainedReport;
    const context = {
        ...metadata,
        counts: {
            streams: streams.length,
            members: members.length,
            diagnostics: diagnostics.length,
        },
    };
    const shared = {
        ...viewParentIdentity(parent, PLAYWRIGHT_TRACE_OPERATION),
        limitations: boundedViewLimitations(parent, limitations),
        unknowns: [
            "Recording completeness and cross-stream ordering remain unknown. Resource contents are not decoded.",
        ],
    };
    if (view.kind === "summary")
        return ok({ ...shared, ...artifactSummaryViewFields(view, context) });
    const page = {
        ...shared,
        ...context,
        kind: "playwright-trace",
        view,
    };
    if (view.collection === "event-text") {
        const text = selectEventText(retainedReport, view, page);
        return text.ok ? ok({ ...page, ...text.value }) : text;
    }
    return ok({ ...page, ...selectRows(retainedReport, view, page) });
});
