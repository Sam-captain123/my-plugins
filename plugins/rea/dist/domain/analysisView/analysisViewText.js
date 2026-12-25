import { ANALYSIS_VIEW_PAGE_BYTES, invalidAnalysisView, } from "./analysisViewErrors.js";
import { excerptEnd } from "../excerpt.js";
import { jsonStringCharacterByteLength } from "../jsonStringByteLength.js";
import { ok } from "../result.js";
import { z } from "zod";
import { splitsSurrogatePair } from "../../kernel/hasUnpairedSurrogate.js";
import { pageViewCoverage, } from "./analysisViewCoverage.js";
import { viewPageBytesWithDigest, WIDEST_VIEW_PAGE_COVERAGE, } from "./analysisViewPageBudget.js";
export const createSummaryTextBound = (maximum) => {
    let truncated = false;
    function clip(value, limit = maximum) {
        if (value === null || value.length <= limit)
            return value;
        truncated = true;
        return value.slice(0, excerptEnd(value, limit));
    }
    return {
        clip,
        truncationNotice(evidenceId, subject = "A name") {
            return truncated
                ? [
                    `${subject} was truncated to fit the summary view; inspect parent Evidence ${evidenceId} for the complete value.`,
                ]
                : [];
        },
        get truncated() {
            return truncated;
        },
    };
};
export const omissionNotice = ({ items, omitted }, subject, evidenceId, verb = "lists") => {
    if (omitted <= 0)
        return [];
    const count = verb === "lists" ? items.length : omitted;
    return [
        `The summary ${verb} ${String(count)} of ${String(items.length + omitted)} ${subject}; inspect parent Evidence ${evidenceId} for the rest.`,
    ];
};
export const analysisTextPageItemSchema = z.strictObject({
    text: z.string(),
    unit: z.literal("utf16-code-units"),
});
const projectAnalysisTextRange = (body, { offset, limit }, label, selectEnd) => {
    const start = Math.min(offset, body.length);
    if (splitsSurrogatePair(body, start))
        return invalidAnalysisView(`${label} offset splits a UTF-16 surrogate pair.`);
    const maxEnd = Math.min(start + limit, body.length);
    const end = selectEnd(start, maxEnd);
    if (end === start && start < body.length)
        return invalidAnalysisView(`Increase ${label.toLowerCase()} limit to include the next complete Unicode character.`);
    return ok({
        item: { text: body.slice(start, end), unit: "utf16-code-units" },
        coverage: pageViewCoverage(start, end - start, body.length),
    });
};
export const analysisTextPage = (body, offset, limit, label = "Pseudocode") => projectAnalysisTextRange(body, { offset, limit }, label, (start, maxEnd) => maxEnd > start && splitsSurrogatePair(body, maxEnd) ? maxEnd - 1 : maxEnd);
export const byteBoundedAnalysisTextPage = (body, page, envelope, label = "Pseudocode") => {
    const remainingBytes = Math.max(0, ANALYSIS_VIEW_PAGE_BYTES - viewPageBytesWithDigest(envelope));
    return projectAnalysisTextRange(body, page, label, (start, maxEnd) => {
        let end = start;
        let bytes = 0;
        while (end < maxEnd) {
            const charBytes = jsonStringCharacterByteLength(body, end);
            const step = charBytes === 4 ? 2 : 1;
            if (end + step > maxEnd)
                break;
            if (bytes + charBytes > remainingBytes) {
                if (end === start)
                    end += step;
                break;
            }
            bytes += charBytes;
            end += step;
        }
        return end;
    });
};
export const byteBoundedTextItemView = (body, base, label = "Pseudocode") => {
    const page = byteBoundedAnalysisTextPage(body, base.view, {
        ...base,
        item: { text: "", unit: "utf16-code-units" },
        coverage: WIDEST_VIEW_PAGE_COVERAGE,
    }, label);
    return page.ok ? ok({ ...base, ...page.value }) : page;
};
