import { fileStatStamp, sameFileStatStamp, } from "../filesystem/FileStatStamp.js";
import { boundedList } from "../domain/boundedList.js";
import { compareUtf16Strings } from "../domain/canonicalOrdering.js";
import { stat } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { ArtifactResourceScope, AnalysisCleanupLease, ArtifactReaderFailure, } from "../resources/index.js";
import { MANAGED_SKILL_FILES, readSkillFile, SkillFileTooLargeError, } from "./SetupSkill.js";
import { PRODUCT_IDENTITY } from "../identity.js";
import { MAX_SUBSECTION_POINTERS, readGuidanceSectionInputSchema, readGuidanceSectionOutputSchema, searchGuidanceInputSchema, searchGuidanceOutputSchema, } from "../contracts/guidanceContracts.js";
import { AnalysisInputError } from "../domain/analysisErrorCore.js";
import { ProviderCleanupError } from "../domain/providerCleanupError.js";
import { bindRegularFileCleanup, RetainedRegularFileCleanupFailure, } from "../process/RegularFileRead.js";
import { analysisInputErrorFromIssues } from "../domain/inputIssueProjection.js";
import { err, ok } from "../domain/result.js";
import { parseGuidanceSections, } from "./GuidanceSections.js";
import { sha256Hex } from "../kernel/sha256Hex.js";
import { isDigest } from "../domain/digests.js";
const GUIDANCE_CURSOR_PREFIX = "rea-guidance-page-v1.";
const GUIDANCE_LOCATOR_PREFIX = "rea-guide-v1.";
const SKILL_ROOT = `../../skills/${PRODUCT_IDENTITY.skillName}/`;
const GUIDANCE_ORIGIN = {
    source: "installed_rea_guidance",
    content_kind: "documentation",
};
const formatGuidanceResult = (schema) => (payload) => ok(schema.parse({ ...payload, ...GUIDANCE_ORIGIN }));
const searchGuidanceResult = formatGuidanceResult(searchGuidanceOutputSchema);
const readGuidanceSectionResult = formatGuidanceResult(readGuidanceSectionOutputSchema);
const MAX_GUIDE_FILE_BYTES = 1_048_576;
const MAX_GUIDE_BUNDLE_BYTES = 4_194_304;
const PACKAGED_GUIDE_PATHS = MANAGED_SKILL_FILES.map((relativePath) => fileURLToPath(new URL(`${SKILL_ROOT}${relativePath}`, import.meta.url)));
let cachedPackagedBundle;
const statPackagedGuides = async () => {
    try {
        const stats = await Promise.all(PACKAGED_GUIDE_PATHS.map((filePath) => stat(filePath, { bigint: true })));
        const stamps = [];
        for (const info of stats) {
            if (!info.isFile())
                return undefined;
            stamps.push(fileStatStamp(info));
        }
        return stamps;
    }
    catch {
        return undefined;
    }
};
const sameGuideStamps = (left, right) => left.length === right.length &&
    left.every((item, index) => sameFileStatStamp(item, right[index]));
const indexSectionsByGuide = (sections) => {
    const byGuide = new Map();
    for (const section of sections) {
        let byOrdinal = byGuide.get(section.guide);
        if (byOrdinal === undefined) {
            byOrdinal = new Map();
            byGuide.set(section.guide, byOrdinal);
        }
        byOrdinal.set(section.ordinal, section);
    }
    return byGuide;
};
const readPackagedGuide = (relativePath, resources) => readSkillFile(fileURLToPath(new URL(`${SKILL_ROOT}${relativePath}`, import.meta.url)), resources, MAX_GUIDE_FILE_BYTES);
const unavailableBundle = (message) => ({
    kind: "unavailable",
    message,
});
const guidanceCleanupFailure = (cause, resources, operation) => {
    const observation = ArtifactReaderFailure.cleanupObservation(cause, resources.cleanupResources);
    const error = new ProviderCleanupError("rea", resources.cleanupResources, { phase: "managed_guidance_read", reason: observation.reason }, {
        operation,
        cause,
        cleanup: observation,
        remediationAction: "Close REA so it can retry releasing the retained guidance file handle. Do not repeat the request until cleanup completes.",
    });
    bindRegularFileCleanup(cause, error);
    return error;
};
const readBundle = async (readGuide, resources, operation) => {
    const preReadStamps = readGuide === readPackagedGuide ? await statPackagedGuides() : undefined;
    if (preReadStamps !== undefined &&
        cachedPackagedBundle !== undefined &&
        sameGuideStamps(preReadStamps, cachedPackagedBundle.stamps))
        return { kind: "available", bundle: cachedPackagedBundle.bundle };
    const files = new Map();
    let bundleBytes = 0;
    try {
        for (const relativePath of MANAGED_SKILL_FILES) {
            const content = await readGuide(relativePath, resources);
            bundleBytes += Buffer.byteLength(content, "utf8");
            if (bundleBytes > MAX_GUIDE_BUNDLE_BYTES)
                return unavailableBundle("Installed REA guidance exceeds the 4 MiB bundle allowance; no partial bundle was indexed.");
            files.set(relativePath, content.replaceAll("\r\n", "\n"));
        }
    }
    catch (cause) {
        return cause instanceof RetainedRegularFileCleanupFailure ||
            (cause instanceof ArtifactReaderFailure && cause.cleanup !== undefined)
            ? {
                kind: "cleanup",
                error: guidanceCleanupFailure(cause, resources, operation),
            }
            : cause instanceof SkillFileTooLargeError
                ? unavailableBundle("An installed REA guidance file exceeds the 1 MiB per-file allowance; no partial bundle was indexed.")
                : unavailableBundle("Installed REA guidance is missing or unreadable; no complete bundle could be indexed.");
    }
    const digest = sha256Hex([...files]
        .map(([path, content]) => `${path}\0${sha256Hex(content)}\n`)
        .join(""));
    const sections = parseGuidanceSections(files);
    if (sections === undefined)
        return unavailableBundle("Installed REA guidance exceeds the 4,096-section or 25,165,824 expanded UTF-16-code-unit index allowance; no partial index was used.");
    const ownWordsBySection = new Map();
    const headingWordsBySection = new Map();
    for (const section of sections) {
        ownWordsBySection.set(section, new Set(words(section.ownContent)));
        headingWordsBySection.set(section, new Set(words(section.heading)));
    }
    const bundle = {
        digest,
        sections,
        sectionsByGuide: indexSectionsByGuide(sections),
        ownWordsBySection,
        headingWordsBySection,
    };
    if (preReadStamps !== undefined) {
        const postReadStamps = await statPackagedGuides();
        if (postReadStamps !== undefined &&
            sameGuideStamps(preReadStamps, postReadStamps))
            cachedPackagedBundle = { stamps: postReadStamps, bundle };
    }
    return { kind: "available", bundle };
};
const words = (text) => [
    ...new Set(text.toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? []),
];
const GENERIC_QUERY_WORDS = new Set([
    "a",
    "about",
    "an",
    "and",
    "are",
    "as",
    "at",
    "be",
    "been",
    "by",
    "can",
    "could",
    "did",
    "do",
    "does",
    "for",
    "from",
    "how",
    "i",
    "in",
    "is",
    "it",
    "my",
    "of",
    "on",
    "or",
    "should",
    "so",
    "that",
    "the",
    "their",
    "there",
    "they",
    "this",
    "to",
    "was",
    "we",
    "were",
    "what",
    "when",
    "where",
    "which",
    "who",
    "why",
    "will",
    "with",
    "would",
    "you",
    "your",
]);
const sectionLocator = (bundle, section) => {
    const identity = JSON.stringify({
        v: 1,
        bundle: bundle.digest,
        guide: section.guide,
        ordinal: section.ordinal,
        section: sha256Hex(section.content),
    });
    return `${GUIDANCE_LOCATOR_PREFIX}${Buffer.from(identity).toString("base64url")}`;
};
const runGuidanceOperation = async (resources, operationName, operation) => {
    try {
        return await resources.run(async () => {
            const child = new ArtifactResourceScope();
            try {
                return await operation(child);
            }
            finally {
                if (child.hasPending)
                    resources.retain({
                        kind: "lease",
                        resource: "managed guidance operation",
                        lease: new AnalysisCleanupLease(() => child.close(), {
                            get cleanupResources() {
                                return child.cleanupResources;
                            },
                        }),
                    });
                else
                    await child.close();
            }
        });
    }
    catch (cause) {
        if (cause instanceof ArtifactReaderFailure && cause.cleanup !== undefined)
            return err(guidanceCleanupFailure(cause, resources, operationName));
        throw cause;
    }
};
export const searchGuidanceWithReader = (input, readGuide, resources) => runGuidanceOperation(resources, "search_guidance", (child) => searchGuidanceInScope(input, readGuide, child));
export const readGuidanceSectionWithReader = (input, readGuide, resources) => runGuidanceOperation(resources, "read_guidance_section", (child) => readGuidanceSectionInScope(input, readGuide, child));
const invalidInput = (operation, input, issues) => err(analysisInputErrorFromIssues(operation, issues, input));
export const searchGuidance = async (input, resources) => searchGuidanceWithReader(input, readPackagedGuide, resources);
const searchGuidanceInScope = async (input, readGuide, resources) => {
    const parsed = searchGuidanceInputSchema.safeParse(input);
    if (!parsed.success)
        return invalidInput("search_guidance", input, parsed.error.issues);
    const invalidCursor = (message) => invalidInput("search_guidance", input, [
        { code: "custom", path: ["cursor"], message },
    ]);
    const cursor = parsed.data.cursor === undefined
        ? undefined
        : decodeGuidanceCursor(parsed.data.cursor);
    if (parsed.data.cursor !== undefined && cursor === undefined)
        return invalidCursor("Invalid guidance continuation token");
    const queryDigest = sha256Hex(parsed.data.query);
    if (cursor !== undefined && cursor.query !== queryDigest)
        return invalidCursor("The continuation token belongs to a different query");
    const loaded = await readBundle(readGuide, resources, "search_guidance");
    if (loaded.kind === "cleanup")
        return err(loaded.error);
    if (loaded.kind === "unavailable")
        return searchGuidanceResult({
            status: "bundle_unavailable",
            message: loaded.message,
        });
    const bundle = loaded.bundle;
    if (cursor !== undefined && cursor.bundle !== bundle.digest)
        return searchGuidanceResult({
            status: "stale_continuation",
            message: "The installed guidance changed since this search page was issued. Restart the search to continue with current content.",
        });
    const queryWords = words(parsed.data.query);
    const { coverage, ranked } = rankSections(bundle, queryWords, queryWords.filter((word) => !GENERIC_QUERY_WORDS.has(word)));
    if (ranked.length === 0)
        return searchGuidanceResult({
            status: "no_matches",
            query: parsed.data.query,
            message: "No bundled guidance sections matched this query. This does not indicate whether an analysis capability is available.",
            total_matches: 0,
        });
    const offset = cursor?.offset ?? 0;
    if (cursor !== undefined && offset >= ranked.length)
        return invalidCursor("The continuation token does not select a remaining result page");
    const page = ranked.slice(offset, offset + parsed.data.limit);
    const hasMore = offset + page.length < ranked.length;
    return searchGuidanceResult({
        status: "matches",
        package: `${PRODUCT_IDENTITY.packageName}@${PRODUCT_IDENTITY.packageVersion}`,
        bundle_sha256: bundle.digest,
        query: parsed.data.query,
        matches: page.map((match) => presentMatch(bundle, match, coverage)),
        total_matches: ranked.length,
        offset,
        limit: parsed.data.limit,
        has_more: hasMore,
        ...(hasMore
            ? {
                next_cursor: encodeGuidanceCursor({
                    v: 1,
                    bundle: bundle.digest,
                    query: queryDigest,
                    offset: offset + page.length,
                }),
            }
            : {}),
    });
};
const rankSections = (bundle, queryWords, specificWords) => {
    if (specificWords.length === 0)
        return { coverage: [], ranked: [] };
    const bySection = new Map();
    const coverage = bundle.sections.map((section) => {
        const own = bundle.ownWordsBySection.get(section) ??
            new Set(words(section.ownContent));
        const present = queryWords.filter((word) => own.has(word));
        const fact = {
            section,
            own: present,
            subtree: new Set(present),
            childCovers: false,
        };
        bySection.set(section, fact);
        return fact;
    });
    const covers = (terms) => specificWords.every((word) => terms.has(word));
    for (let index = coverage.length - 1; index >= 0; index -= 1) {
        const fact = coverage[index];
        const parent = fact.section.parent === undefined
            ? undefined
            : bySection.get(fact.section.parent);
        if (parent === undefined)
            continue;
        for (const word of fact.subtree)
            parent.subtree.add(word);
        if (covers(fact.subtree))
            parent.childCovers = true;
    }
    const ranked = [];
    for (let index = 0; index < coverage.length; index += 1) {
        const fact = coverage[index];
        if (!covers(fact.subtree))
            continue;
        const own = new Set(fact.own);
        const focused = covers(own);
        if (!focused && fact.childCovers)
            continue;
        const matched = focused
            ? fact.own
            : queryWords.filter((word) => fact.subtree.has(word));
        const headingWords = bundle.headingWordsBySection.get(fact.section) ??
            new Set(words(fact.section.heading));
        let headingHits = 0;
        for (const word of matched)
            if (headingWords.has(word))
                headingHits += 1;
        ranked.push({
            section: fact.section,
            scope: focused ? "section" : "subsections",
            matched,
            score: matched.length + headingHits * 2,
            own: fact.own,
            scattered: specificWords.filter((word) => !own.has(word)),
            index,
        });
    }
    ranked.sort((left, right) => Number(left.scope === "subsections") -
        Number(right.scope === "subsections") ||
        right.score - left.score ||
        left.section.content.length - right.section.content.length ||
        compareUtf16Strings(left.section.guide, right.section.guide) ||
        left.section.ordinal - right.section.ordinal);
    return { coverage, ranked };
};
const isWithin = (section, ancestor) => {
    for (let parent = section.parent; parent !== undefined;) {
        if (parent === ancestor)
            return true;
        parent = parent.parent;
    }
    return false;
};
const subsectionPointers = (match, coverage) => {
    const descendants = [];
    for (let index = match.index + 1; index < coverage.length; index += 1) {
        const fact = coverage[index];
        if (fact === undefined || !isWithin(fact.section, match.section))
            break;
        descendants.push(fact);
    }
    const remaining = new Set(match.scattered);
    const pointers = [];
    while (remaining.size > 0) {
        let best;
        let bestCount = 0;
        for (const fact of descendants) {
            const count = fact.own.filter((word) => remaining.has(word)).length;
            if (count > bestCount) {
                best = fact;
                bestCount = count;
            }
        }
        if (best === undefined)
            break;
        for (const word of best.own)
            remaining.delete(word);
        pointers.push(best);
    }
    return boundedList(pointers, MAX_SUBSECTION_POINTERS);
};
const presentMatch = (bundle, match, coverage) => {
    const { section, scope, matched } = match;
    const common = {
        guide: section.guide,
        heading: section.heading,
        locator: sectionLocator(bundle, section),
        match_scope: scope,
        matched_terms: matched,
        content_length: section.content.length,
    };
    if (scope === "section")
        return {
            ...common,
            relevance: `Matched ${matched.join(", ")} in this section's own text.`,
            context: contextFor(section.ownContent, matched),
        };
    const { items: pointers, omitted } = subsectionPointers(match, coverage);
    return {
        ...common,
        relevance: `Matched ${matched.join(", ")} only across different subsections; no single subsection contains every term.`,
        context: contextFor(section.content, matched),
        own_text_terms: match.own,
        subsections: pointers.map((pointer) => ({
            heading: pointer.section.heading,
            locator: sectionLocator(bundle, pointer.section),
            matched_terms: pointer.own,
        })),
        ...(omitted === 0 ? {} : { omitted_subsections: omitted }),
    };
};
export const readGuidanceSection = async (input, resources) => readGuidanceSectionWithReader(input, readPackagedGuide, resources);
const readGuidanceSectionInScope = async (input, readGuide, resources) => {
    const parsed = readGuidanceSectionInputSchema.safeParse(input);
    if (!parsed.success)
        return invalidInput("read_guidance_section", input, parsed.error.issues);
    const identity = decodeLocator(parsed.data.locator);
    if (identity === undefined)
        return invalidInput("read_guidance_section", input, [
            {
                code: "custom",
                path: ["locator"],
                message: "Malformed or unsupported guidance locator",
            },
        ]);
    const loaded = await readBundle(readGuide, resources, "read_guidance_section");
    if (loaded.kind === "cleanup")
        return err(loaded.error);
    if (loaded.kind === "unavailable")
        return readGuidanceSectionResult({
            status: "bundle_unavailable",
            message: loaded.message,
        });
    const bundle = loaded.bundle;
    if (identity.bundle !== bundle.digest)
        return readGuidanceSectionResult({
            status: "stale_locator",
            message: "The installed guidance changed since this locator was issued. Search again for a current locator.",
        });
    const candidate = bundle.sectionsByGuide
        .get(identity.guide)
        ?.get(identity.ordinal);
    const section = candidate !== undefined && sha256Hex(candidate.content) === identity.section
        ? candidate
        : undefined;
    if (section === undefined)
        return readGuidanceSectionResult({
            status: "stale_locator",
            message: "The selected section is no longer present in the installed guidance. Search again.",
        });
    return readGuidanceSectionResult({
        status: "section",
        package: `${PRODUCT_IDENTITY.packageName}@${PRODUCT_IDENTITY.packageVersion}`,
        bundle_sha256: bundle.digest,
        guide: section.guide,
        heading: section.heading,
        locator: parsed.data.locator,
        content: section.content,
    });
};
const encodeGuidanceCursor = (cursor) => `${GUIDANCE_CURSOR_PREFIX}${Buffer.from(JSON.stringify(cursor)).toString("base64url")}`;
const decodeGuidanceToken = (token, prefix) => {
    if (!token.startsWith(prefix))
        return undefined;
    try {
        const value = JSON.parse(Buffer.from(token.slice(prefix.length), "base64url").toString("utf8"));
        if (typeof value !== "object" || value === null)
            return undefined;
        const item = value;
        return item.v === 1 && isDigest(item.bundle) ? item : undefined;
    }
    catch {
        return undefined;
    }
};
const decodeGuidanceCursor = (cursor) => {
    const item = decodeGuidanceToken(cursor, GUIDANCE_CURSOR_PREFIX);
    if (item === undefined ||
        !isDigest(item.query) ||
        typeof item.offset !== "number" ||
        !Number.isInteger(item.offset) ||
        item.offset < 1)
        return undefined;
    return item;
};
const decodeLocator = (locator) => {
    const item = decodeGuidanceToken(locator, GUIDANCE_LOCATOR_PREFIX);
    if (item === undefined ||
        typeof item.guide !== "string" ||
        !MANAGED_SKILL_FILES.includes(item.guide) ||
        !Number.isInteger(item.ordinal) ||
        !isDigest(item.section))
        return undefined;
    return item;
};
const contextFor = (content, matched) => {
    const lines = content.split("\n");
    const heading = lines[0] ?? "";
    const terms = new Set(matched);
    let bestIndex = 2;
    let bestScore = 0;
    for (let index = 1; index < lines.length; index += 1) {
        const score = words(lines[index]).filter((word) => terms.has(word)).length;
        if (score <= bestScore)
            continue;
        bestScore = score;
        bestIndex = index;
    }
    return [heading, ...lines.slice(Math.max(1, bestIndex - 1), bestIndex + 2)]
        .join(" ")
        .replaceAll(/\s+/gu, " ")
        .slice(0, 500);
};
