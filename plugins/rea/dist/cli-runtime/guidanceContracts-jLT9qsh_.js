import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { z } from "zod";
import { NON_BLANK_MESSAGE, NON_BLANK_PATTERN, init_stringPatterns } from "./cliOutput-BEhRRYpR.js";

// dist/contracts/guidanceContracts.js
var searchGuidanceLimitSchema, MAX_SUBSECTION_POINTERS, searchGuidanceInputSchema, readGuidanceSectionInputSchema, guidanceSource, guidanceMessage, searchGuidanceOutputSchema, readGuidanceSectionOutputSchema;
function init_guidanceContracts() {
	return (init_guidanceContracts = __esmMin((() => {
		init_stringPatterns();
		searchGuidanceLimitSchema = z.number().int().min(1).max(20);
		MAX_SUBSECTION_POINTERS = 8;
		searchGuidanceInputSchema = z.strictObject({
			query: z.string().regex(NON_BLANK_PATTERN, NON_BLANK_MESSAGE).max(2048).describe("Lexical query: every non-generic word must occur in the section or its subsections; generic-only queries return no matches."),
			limit: searchGuidanceLimitSchema.default(8),
			cursor: z.string().min(1).max(4096).optional()
		});
		readGuidanceSectionInputSchema = z.strictObject({ locator: z.string().min(1).max(4096) });
		guidanceSource = () => ({
			source: z.literal("installed_rea_guidance"),
			content_kind: z.literal("documentation")
		});
		guidanceMessage = (status) => z.strictObject({
			status,
			...guidanceSource(),
			message: z.string()
		});
		searchGuidanceOutputSchema = z.discriminatedUnion("status", [
			z.strictObject({
				status: z.literal("matches"),
				...guidanceSource(),
				package: z.string(),
				bundle_sha256: z.string().length(64),
				query: z.string(),
				matches: z.array(z.strictObject({
					guide: z.string(),
					heading: z.string(),
					locator: z.string(),
					match_scope: z.enum(["section", "subsections"]).describe("section: every term is in this section's own text. subsections: terms are only spread across subsections."),
					matched_terms: z.array(z.string()),
					relevance: z.string(),
					context: z.string(),
					content_length: z.number().int().nonnegative().describe("UTF-16 length of the complete section read_guidance_section returns."),
					own_text_terms: z.array(z.string()).optional(),
					subsections: z.array(z.strictObject({
						heading: z.string(),
						locator: z.string(),
						matched_terms: z.array(z.string())
					})).max(8).optional().describe("Subsections whose own text holds the terms this section's own text lacks."),
					omitted_subsections: z.number().int().positive().optional()
				})),
				total_matches: z.number().int().nonnegative(),
				offset: z.number().int().nonnegative(),
				limit: z.number().int().positive(),
				has_more: z.boolean(),
				next_cursor: z.string().min(1).max(4096).optional()
			}),
			z.strictObject({
				status: z.literal("no_matches"),
				...guidanceSource(),
				query: z.string(),
				message: z.string(),
				total_matches: z.literal(0)
			}),
			guidanceMessage(z.literal("bundle_unavailable")),
			guidanceMessage(z.literal("stale_continuation"))
		]);
		readGuidanceSectionOutputSchema = z.discriminatedUnion("status", [z.strictObject({
			status: z.literal("section"),
			...guidanceSource(),
			package: z.string(),
			bundle_sha256: z.string().length(64),
			guide: z.string(),
			heading: z.string(),
			locator: z.string(),
			content: z.string()
		}), guidanceMessage(z.enum(["stale_locator", "bundle_unavailable"]))]);
	})))();
}

export { init_guidanceContracts, readGuidanceSectionInputSchema, readGuidanceSectionOutputSchema, searchGuidanceInputSchema, searchGuidanceLimitSchema, searchGuidanceOutputSchema };