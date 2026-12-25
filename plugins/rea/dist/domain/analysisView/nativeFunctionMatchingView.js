import { completeSummaryView } from "./analysisViewBase.js";
import { selectViewPageWithSingleRowFallback } from "./byteBoundedViewRows.js";
import { viewParentIdentity } from "./viewParentIdentity.js";
import { z } from "zod";
import { nativeFunctionMatchingSchema, nativeFunctionMatchSchema, nativeFunctionMatchMemberSchema, nativeFunctionByteSourceSchema, nativeFunctionByteSourceGuidance, nativeMatchStateSchema, } from "../native/functionMatching.js";
import { cachedImmutableJsonIndex } from "../immutableJson.js";
import { createAnalysisViewResultReader } from "./analysisViewParent.js";
import { filterSet } from "./selectViewRows.js";
import { ANALYSIS_VIEW_PAGE_ALLOWANCE, ANALYSIS_VIEW_PAGE_BYTES, ANALYSIS_VIEW_REFUSAL_PARENT_NOTE, invalidAnalysisView, } from "./analysisViewErrors.js";
import { VIEW_PROJECTION_BYTES } from "./analysisViewPageBudget.js";
import { boundedViewLimitations, pageViewCoverage, } from "./analysisViewCoverage.js";
import { err, ok } from "../result.js";
import { ownedView, } from "./analysisViewShape.js";
import { jsonValueByteLength } from "../jsonValueByteLength.js";
import { AnalysisResourceConstraintError } from "../analysisErrorCore.js";
import { fixedAllowanceOptions } from "../fixedAllowanceRemediation.js";
const matchRow = nativeFunctionMatchSchema.extend({
    left_count: z.number().int().nonnegative(),
    right_count: z.number().int().nonnegative(),
});
const functionRow = nativeFunctionMatchMemberSchema.extend({
    match_id: nativeFunctionMatchSchema.shape.match_id,
    state: nativeMatchStateSchema,
    side: z.enum(["left", "right"]),
});
const page = {
    kind: z.literal("function-matches"),
    states: z.array(nativeMatchStateSchema).optional(),
    match_ids: z.array(z.string()).optional(),
    function_ids: z.array(z.string()).optional(),
    offset: z.number().int().nonnegative().default(0),
    limit: z.number().int().positive().default(64),
};
export const nativeFunctionMatchingViewRequestSchema = z.discriminatedUnion("collection", [
    z.strictObject({
        ...page,
        collection: z.literal("matches"),
        fields: z.array(matchRow.keyof()).optional(),
    }),
    z.strictObject({
        ...page,
        collection: z.literal("functions"),
        sides: z.array(z.enum(["left", "right"])).optional(),
        names: z.array(z.string()).optional(),
        fields: z.array(functionRow.keyof()).optional(),
    }),
    z.strictObject({
        kind: z.literal("function-matches"),
        collection: z.literal("byte-sources"),
        sides: z.array(z.enum(["left", "right"])).optional(),
        evidence_ids: z.array(z.string()).optional(),
        offset: z.number().int().nonnegative().default(0),
        limit: z.number().int().positive().default(64),
    }),
]);
export const nativeFunctionMatchingViewItemsSchema = z.union([
    z.array(nativeFunctionByteSourceSchema),
    z.array(matchRow.partial().required({
        match_id: true,
        state: true,
        left_count: true,
        right_count: true,
    })),
    z.array(functionRow.partial().required({
        function_id: true,
        match_id: true,
        state: true,
        side: true,
        inventory_evidence_id: true,
        source_index: true,
        address: true,
        evidence_links: true,
    })),
]);
const cachedCheckedReport = cachedImmutableJsonIndex((report) => ({ report }));
const readReport = createAnalysisViewResultReader(nativeFunctionMatchingSchema);
const checkedReport = (parent) => {
    const parsed = readReport(parent);
    if (!parsed.ok)
        return parsed;
    const report = parsed.value;
    return ok(cachedCheckedReport(report) ?? { report });
};
const functionRows = (entry) => {
    if (entry.functions !== undefined)
        return entry.functions;
    const functions = [];
    for (const match of entry.report.matches)
        for (const side of ["left", "right"])
            for (const member of match[side])
                functions.push({
                    member,
                    match_id: match.match_id,
                    state: match.state,
                    side,
                });
    entry.functions = functions;
    return functions;
};
const sharedContext = (parent, report) => ({
    ...viewParentIdentity(parent, "match_native_functions"),
    artifact: null,
    limitations: boundedViewLimitations(parent, report.limitations, report.byte_sources_count ? [nativeFunctionByteSourceGuidance] : []),
    unknowns: [
        "Unpaired observations and page exhaustion do not establish binary-wide function absence or behavioral equivalence.",
    ],
});
const filterRows = (entry, view) => {
    const key = JSON.stringify([
        view.collection,
        view.states,
        view.match_ids,
        view.function_ids,
        view.collection === "functions" ? view.sides : null,
        view.collection === "functions" ? view.names : null,
    ]);
    if (entry.recent?.key === key)
        return entry.recent.rows;
    const states = filterSet(view.states), ids = filterSet(view.match_ids), functions = filterSet(view.function_ids), sides = filterSet(view.collection === "functions" ? view.sides : undefined), names = filterSet(view.collection === "functions" ? view.names : undefined);
    const matchesIdentity = (row) => (states === undefined || states.has(row.state)) &&
        (ids === undefined || ids.has(row.match_id));
    const rows = [];
    if (view.collection === "matches")
        entry.report.matches.forEach((row, index) => {
            if (matchesIdentity(row) &&
                (functions === undefined ||
                    row.left.some((member) => functions.has(member.function_id)) ||
                    row.right.some((member) => functions.has(member.function_id))))
                rows.push(index);
        });
    else
        functionRows(entry).forEach((row, index) => {
            if (matchesIdentity(row) &&
                (functions === undefined || functions.has(row.member.function_id)) &&
                (sides === undefined || sides.has(row.side)) &&
                (names === undefined || names.has(row.member.name)))
                rows.push(index);
        });
    const count = entry.report.left.functions + entry.report.right.functions;
    if (key.length <= Math.max(256, count * 8))
        entry.recent = { key, rows };
    return rows;
};
const isUnfilteredMatchRequest = (view) => view.states === undefined &&
    view.match_ids === undefined &&
    view.function_ids === undefined &&
    (view.collection !== "functions" ||
        (view.sides === undefined && view.names === undefined));
const selectMatchPage = (entry, view, indices, base) => {
    const defaults = view.collection === "matches"
        ? [
            "match_id",
            "state",
            "basis",
            "reason",
            "left_count",
            "right_count",
            "compare_functions_input",
        ]
        : [
            "function_id",
            "match_id",
            "state",
            "side",
            "inventory_evidence_id",
            "source_index",
            "address",
            "name",
            "body_sha256",
            "structural_candidate_sha256",
            "body_bytes",
            "dossier_evidence_id",
            "evidence_links",
            "limitations",
        ];
    const fields = new Set(view.fields ?? defaults);
    const columns = (row) => Object.fromEntries([...fields].map((field) => [field, row[field]]));
    if (view.collection === "matches")
        return selectViewPageWithSingleRowFallback(entry.report.matches, view, {
            matches: undefined,
            project: (row) => {
                const left_count = row.left.length;
                const right_count = row.right.length;
                return {
                    ...columns({ ...row, left_count, right_count }),
                    match_id: row.match_id,
                    state: row.state,
                    left_count,
                    right_count,
                };
            },
            candidateIndices: indices,
        }, base, "function matching matches");
    return selectViewPageWithSingleRowFallback(functionRows(entry), view, {
        matches: undefined,
        project: (row) => {
            const member = row.member;
            return {
                ...columns({
                    ...member,
                    match_id: row.match_id,
                    state: row.state,
                    side: row.side,
                }),
                function_id: member.function_id,
                match_id: row.match_id,
                state: row.state,
                side: row.side,
                inventory_evidence_id: member.inventory_evidence_id,
                source_index: member.source_index,
                address: member.address,
                evidence_links: member.evidence_links,
            };
        },
        candidateIndices: indices,
    }, base, "function matching functions");
};
export const projectNativeFunctionMatchingView = (parent, admitted) => {
    const view = ownedView(admitted, "summary", "function-matches");
    if (view === undefined)
        return invalidAnalysisView("Native matching supports summary and function-matches pages");
    const parsed = checkedReport(parent);
    if (!parsed.ok)
        return parsed;
    const entry = parsed.value;
    const { matches: _matches, limitations: _limitations, byte_sources: _byteSources, ...context } = entry.report;
    const shared = sharedContext(parent, entry.report);
    if (view.kind === "summary")
        return completeSummaryView(shared, view, context);
    if (view.collection === "byte-sources") {
        if (entry.report.byte_sources === undefined)
            return invalidAnalysisView("This historical report did not record byte-source qualifications; inspect its linked Evidence.");
        const sides = filterSet(view.sides), ids = filterSet(view.evidence_ids);
        const items = [];
        const fixed = {
            kind: "function-matches",
            view,
            ...shared,
            ...context,
        };
        let bytes = jsonValueByteLength({
            ...fixed,
            items: [],
            byte_limited: true,
            coverage: pageViewCoverage(Number.MAX_SAFE_INTEGER, Number.MAX_SAFE_INTEGER, Number.MAX_SAFE_INTEGER),
        }, VIEW_PROJECTION_BYTES);
        const tooLarge = (source) => err(new AnalysisResourceConstraintError("inspect_analysis_view", "transport", "The selected byte-source view exceeds the projection allowance.", {
            parent_evidence_id: parent.evidenceId,
            limit_bytes: ANALYSIS_VIEW_PAGE_BYTES,
            ...(source === undefined
                ? {}
                : {
                    source_evidence_id: source.evidence_id,
                    next_offset: source.next_offset,
                }),
        }, fixedAllowanceOptions(ANALYSIS_VIEW_PAGE_ALLOWANCE, "bytes", {
            limit: ANALYSIS_VIEW_PAGE_BYTES,
            unit: "bytes",
            narrowing: source === undefined
                ? `${ANALYSIS_VIEW_REFUSAL_PARENT_NOTE} Narrow the selection or inspect the original matching Evidence.`
                : `${ANALYSIS_VIEW_REFUSAL_PARENT_NOTE} Inspect the original matching Evidence, or export it if retained; use next_offset to continue after the oversized source.`,
        })));
        if (bytes > VIEW_PROJECTION_BYTES)
            return tooLarge();
        let total = 0, byteLimited = false;
        for (const row of entry.report.byte_sources) {
            if ((sides !== undefined && !sides.has(row.side)) ||
                (ids !== undefined && !ids.has(row.evidence_id)))
                continue;
            if (total >= view.offset && items.length < view.limit && !byteLimited) {
                const item = row;
                const size = jsonValueByteLength(item, Math.max(0, VIEW_PROJECTION_BYTES - bytes)) + 1;
                if (bytes + size > VIEW_PROJECTION_BYTES) {
                    if (items.length === 0)
                        return tooLarge({
                            evidence_id: row.evidence_id,
                            next_offset: total + 1,
                        });
                    byteLimited = true;
                }
                else {
                    items.push(item);
                    bytes += size;
                }
            }
            total++;
        }
        return ok({
            ...fixed,
            items,
            byte_limited: byteLimited,
            coverage: pageViewCoverage(view.offset, items.length, total),
        });
    }
    const base = {
        ...shared,
        kind: view.kind,
        view,
        ...context,
    };
    const page = selectMatchPage(entry, view, isUnfilteredMatchRequest(view) ? undefined : filterRows(entry, view), base);
    return ok({ ...base, ...page });
};
