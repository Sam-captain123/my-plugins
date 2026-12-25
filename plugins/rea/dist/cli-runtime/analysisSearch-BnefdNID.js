import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { z } from "zod";
import { AnalysisInputError, init_analysisErrorCore } from "./cliOutput-BEhRRYpR.js";
import { init_nativeSearch, nativeSearchInput } from "./nativeSearch-Czv06JwW.js";

// dist/domain/procedureAliases.js
var reduceProcedureAliases;
function init_procedureAliases() {
	return (init_procedureAliases = __esmMin((() => {
		reduceProcedureAliases = (primaryName, aliases, value, context, visit) => {
			if (aliases.length === 0) return value;
			if (aliases.length === 1) {
				const alias = aliases[0];
				return alias === primaryName ? value : visit(value, alias, context);
			}
			if (aliases.length <= 8) {
				for (let i = 0; i < aliases.length; i += 1) {
					const alias = aliases[i];
					if (alias !== primaryName && aliases.indexOf(alias) === i) value = visit(value, alias, context);
				}
				return value;
			}
			const seen = new Set([primaryName]);
			for (let i = 0; i < aliases.length; i += 1) {
				const alias = aliases[i];
				if (seen.has(alias)) continue;
				seen.add(alias);
				value = visit(value, alias, context);
			}
			return value;
		};
	})))();
}

// dist/domain/analysisSearch.js
var analysisSearchQuerySchema, literalSubstringPredicate, analysisSearchPredicate, collectMatchingAlias, matchedProcedureAliases, matchProcedureNames;
function init_analysisSearch() {
	return (init_analysisSearch = __esmMin((() => {
		init_nativeSearch();
		init_analysisErrorCore();
		init_procedureAliases();
		analysisSearchQuerySchema = z.object(nativeSearchInput);
		literalSubstringPredicate = (pattern, caseSensitive) => {
			if (pattern.length === 0) return () => true;
			if (caseSensitive) return (value) => value.includes(pattern);
			const escaped = pattern.replace(/[.*+?^${}()|[\]\\]/gu, "\\$&");
			const regex = new RegExp(escaped, "iu");
			return (value) => regex.test(value);
		};
		analysisSearchPredicate = (query) => {
			if (query.mode === "regex") {
				if (query.pattern.length === 0) return () => true;
				let regex;
				try {
					regex = new RegExp(query.pattern, query.case_sensitive ? "u" : "iu");
				} catch (cause) {
					throw new AnalysisInputError("search", { cause });
				}
				return (value) => regex.test(value);
			}
			return literalSubstringPredicate(query.pattern, query.case_sensitive);
		};
		collectMatchingAlias = (matched, alias, matches) => {
			if (!matches(alias)) return matched;
			if (matched === undefined) return [alias];
			matched.push(alias);
			return matched;
		};
		matchedProcedureAliases = (primaryName, aliases, matches) => reduceProcedureAliases(primaryName, aliases, undefined, matches, collectMatchingAlias);
		matchProcedureNames = (row, aliases, matches) => {
			const matched = matchedProcedureAliases(row.value, aliases, matches);
			if (matched !== undefined) return {
				...row,
				matched_aliases: matched
			};
			return matches(row.value) ? row : undefined;
		};
	})))();
}

export { analysisSearchPredicate, analysisSearchQuerySchema, init_analysisSearch, init_procedureAliases, literalSubstringPredicate, matchProcedureNames, matchedProcedureAliases, reduceProcedureAliases };