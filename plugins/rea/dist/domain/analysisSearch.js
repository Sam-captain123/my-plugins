import { z } from "zod";
import { nativeSearchInput } from "./native/nativeSearch.js";
import { AnalysisInputError } from "./analysisErrorCore.js";
import { reduceProcedureAliases } from "./procedureAliases.js";
export const analysisSearchQuerySchema = z.object(nativeSearchInput);
/**
 * Match a literal substring. With case ignored, ECMAScript Unicode RegExp
 * matching applies simple case folding character-by-character
 * ([Canonicalize](https://tc39.es/ecma262/2023/multipage/text-processing.html#sec-runtime-semantics-canonicalize));
 * it is locale-independent and does not expand characters into sequences.
 */
export const literalSubstringPredicate = (pattern, caseSensitive) => {
    if (pattern.length === 0)
        return () => true;
    if (caseSensitive)
        return (value) => value.includes(pattern);
    const escaped = pattern.replace(/[.*+?^${}()|[\]\\]/gu, "\\$&");
    const regex = new RegExp(escaped, "iu");
    return (value) => regex.test(value);
};
export const analysisSearchPredicate = (query) => {
    if (query.mode === "regex") {
        if (query.pattern.length === 0)
            return () => true;
        let regex;
        try {
            regex = new RegExp(query.pattern, query.case_sensitive ? "u" : "iu");
        }
        catch (cause) {
            throw new AnalysisInputError("search", { cause });
        }
        return (value) => regex.test(value);
    }
    return literalSubstringPredicate(query.pattern, query.case_sensitive);
};
const collectMatchingAlias = (matched, alias, matches) => {
    if (!matches(alias))
        return matched;
    if (matched === undefined)
        return [alias];
    matched.push(alias);
    return matched;
};
export const matchedProcedureAliases = (primaryName, aliases, matches) => reduceProcedureAliases(primaryName, aliases, undefined, matches, collectMatchingAlias);
export const matchProcedureNames = (row, aliases, matches) => {
    const matched = matchedProcedureAliases(row.value, aliases, matches);
    if (matched !== undefined)
        return { ...row, matched_aliases: matched };
    return matches(row.value) ? row : undefined;
};
