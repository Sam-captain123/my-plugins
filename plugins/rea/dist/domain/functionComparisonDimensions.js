import { appendToMapList } from "./appendToMapList.js";
import { sameOrderedStrings } from "./canonicalOrdering.js";
import { hasStableNativeSymbol } from "./native/nativeSymbol.js";
import { canonicalJson } from "./comparisonSemantics.js";
import { compareFunctionRelationships, } from "./functionRelationshipComparison.js";
import { diffLines } from "diff";
import { commentProjection, identityProjection, nameAndSwiftProjection, normalizeCfg, referencedStringProjection, swiftLiteralCoverage, swiftLiteralSitesConflict, } from "./functionComparisonNormalization.js";
import { dimensionResult, unresolvedDimension, } from "./functionComparisonResults.js";
export const compareDimensions = (left, right, context) => {
    const relationships = compareFunctionRelationships(left, right, context.coordinateContext);
    return [
        compareIdentity(left, right, context),
        compareText("pseudocode", left.dossier.pseudocode, right.dossier.pseudocode, context),
        compareText("assembly", left.dossier.assembly.join("\n"), right.dossier.assembly.join("\n"), context),
        compareComments(left, right, context),
        compareCalls(left, right, relationships.calls, context),
        relationshipDimension("references", relationships.references, context),
        compareStringsAndNames(left, right, context),
        compareCfg(left, right, context),
    ].map((result) => {
        const limitations = [
            ...facetLimitations(left, result.dimension).map((reason) => `Left: ${reason}`),
            ...facetLimitations(right, result.dimension).map((reason) => `Right: ${reason}`),
        ];
        return limitations.length === 0
            ? result
            : {
                ...unresolvedDimension({
                    dimension: result.dimension,
                    links: context.links,
                    leftCount: null,
                    rightCount: null,
                    limitations: [...result.limitations, ...limitations],
                }),
                ...(result.discovery_status === undefined
                    ? {}
                    : { discovery_status: result.discovery_status }),
            };
    });
};
/** An empty undeclared facet is not evidence of observed absence. */
const facetLimitations = (snapshot, dimension) => {
    const { dossier } = snapshot;
    const fields = {
        identity: [],
        pseudocode: [["pseudocode", dossier.pseudocode.length]],
        assembly: [["assembly", dossier.assembly.length]],
        comments: [["comments", dossier.comments.length]],
        calls: [
            ["callers", dossier.callers.length],
            ["callees", dossier.callees.length],
        ],
        references: [
            [
                "references",
                dossier.incoming_references.length + dossier.outgoing_references.length,
            ],
        ],
        strings_names: [
            [
                "strings_names",
                dossier.referenced_strings.length +
                    dossier.referenced_names.length +
                    // optional-fact-default: swiftLiteralCoverage reports absence.
                    (dossier.swift_string_literals?.length ?? 0),
            ],
        ],
        cfg: [["cfg", dossier.basic_blocks.length]],
    };
    return fields[dimension].flatMap(([field, count]) => {
        const availability = dossier.facet_availability?.[field];
        if (availability?.available === false)
            return [`${field}: ${availability.reason}`];
        return availability === undefined && count === 0
            ? [`${field}: Provider did not declare coverage for this empty facet.`]
            : [];
    });
};
const compareText = (dimension, left, right, context) => {
    const limitations = [
        "Exact provider text is compared without address or generated-name normalization; layout-only differences do not establish a behavior change.",
        ...(dimension === "assembly"
            ? [
                "Assembly is opaque provider text; relocation normalization is unavailable.",
            ]
            : []),
    ];
    const unresolvedText = (reason) => unresolvedDimension({
        dimension,
        links: context.links,
        leftCount: [...left].length,
        rightCount: [...right].length,
        limitations: [...limitations, reason],
    });
    if (context.providersDiffer)
        return unresolvedText("Exact text comparison requires one provider identity.");
    const identical = left === right;
    const changes = identical
        ? []
        : diffLines(left, right, { timeout: 100, maxEditLength: 10_000 });
    if (changes === undefined)
        return unresolvedText("Bounded line diff exceeded its time or edit-distance limit.");
    const delta = changes.reduce((summary, change) => ({
        added_lines: summary.added_lines + (change.added ? change.count : 0),
        removed_lines: summary.removed_lines + (change.removed ? change.count : 0),
        hunks: summary.hunks + (change.added || change.removed ? 1 : 0),
    }), { added_lines: 0, removed_lines: 0, hunks: 0 });
    const leftCount = [...left].length;
    return dimensionResult({
        dimension,
        status: delta.hunks === 0 ? "unchanged" : "changed",
        left,
        right,
        ...context,
        leftCount,
        rightCount: identical ? leftCount : [...right].length,
        textDelta: delta,
        limitations,
    });
};
const compareComments = (left, right, context) => {
    const leftValues = commentProjection(left);
    const rightValues = commentProjection(right);
    if (leftValues === null || rightValues === null)
        return unresolvedDimension({
            dimension: "comments",
            links: context.links,
            leftCount: left.dossier.comments.length,
            rightCount: right.dossier.comments.length,
            limitations: [
                "Comment locations could not be normalized relative to the function.",
            ],
        });
    return compareValues("comments", leftValues, rightValues, context);
};
const compareStringsAndNames = (left, right, context) => {
    const complete = swiftLiteralCoverage(left) === swiftLiteralCoverage(right) &&
        swiftLiteralCoverage(left) !== "partial";
    const leftStrings = referencedStringProjection(left);
    const rightStrings = referencedStringProjection(right);
    const stringFacts = compareReferencedStrings(leftStrings, rightStrings);
    const leftNamesAndLiterals = nameAndSwiftProjection(left, complete);
    const rightNamesAndLiterals = nameAndSwiftProjection(right, complete);
    const result = (status, limitations = [], leftNames = leftNamesAndLiterals, rightNames = rightNamesAndLiterals) => dimensionResult({
        dimension: "strings_names",
        status,
        left: {
            referenced_strings: leftStrings,
            names_and_literals: leftNames,
        },
        right: {
            referenced_strings: rightStrings,
            names_and_literals: rightNames,
        },
        ...context,
        // Names that cannot be placed in the function leave the side's count unknown.
        leftCount: leftNames === null ? null : leftStrings.length + leftNames.length,
        rightCount: rightNames === null ? null : rightStrings.length + rightNames.length,
        textDelta: null,
        limitations,
    });
    const missingLocations = "Reference source locations could not be normalized to function offsets.";
    const coverageLimitations = complete
        ? []
        : [
            "Swift String literal coverage differs or is partial; complete coverage does not establish a differing literal.",
        ];
    const unresolved = (limitations) => unresolvedDimension({
        dimension: "strings_names",
        links: context.links,
        leftCount: null,
        rightCount: null,
        limitations,
    });
    if (stringFacts.changed)
        return result("changed", [
            ...stringFacts.limitations,
            ...(leftNamesAndLiterals === null || rightNamesAndLiterals === null
                ? [missingLocations]
                : []),
            ...coverageLimitations,
        ]);
    if (leftNamesAndLiterals === null || rightNamesAndLiterals === null)
        return unresolved([missingLocations]);
    if (!sameComparisonValues(leftNamesAndLiterals, rightNamesAndLiterals))
        return result("changed", stringFacts.limitations);
    // A retained literal differs only when the opposite dossier establishes its absence.
    if (swiftLiteralSitesConflict(left, right)) {
        const leftAll = nameAndSwiftProjection(left);
        const rightAll = nameAndSwiftProjection(right);
        if (leftAll !== null &&
            rightAll !== null &&
            !sameComparisonValues(leftAll, rightAll))
            return result("changed", stringFacts.limitations, leftAll, rightAll);
    }
    const limitations = [...stringFacts.limitations, ...coverageLimitations];
    return limitations.length === 0
        ? result("unchanged")
        : unresolved(limitations);
};
const groupStringsBy = (strings, field) => {
    const groups = new Map();
    for (const string of strings)
        appendToMapList(groups, string[field], string);
    return groups;
};
const compareReferencedStrings = (left, right) => {
    const leftGroups = groupStringsBy(left, "source_offset");
    const rightGroups = groupStringsBy(right, "source_offset");
    const leftUnlocated = leftGroups.get(null) !== undefined;
    const rightUnlocated = rightGroups.get(null) !== undefined;
    const limitations = new Set([...left, ...right].flatMap(({ decoding_reason }) => decoding_reason === null
        ? []
        : [`Referenced string decoding unavailable: ${decoding_reason}`]));
    let changed = false;
    for (const offset of new Set([...leftGroups.keys(), ...rightGroups.keys()])) {
        const leftRows = leftGroups.get(offset);
        const rightRows = rightGroups.get(offset);
        if (offset === null) {
            limitations.add("Referenced string source location could not be normalized.");
            continue;
        }
        if (leftRows === undefined || rightRows === undefined) {
            // Only an unlocated row on the missing side could occupy this offset.
            const missingSideHasUnlocated = leftRows === undefined ? leftUnlocated : rightUnlocated;
            if (missingSideHasUnlocated)
                limitations.add(`Referenced string membership at source offset ${offset} is ambiguous because another source location is unavailable.`);
            else
                changed = true;
            continue;
        }
        if (leftRows.length !== 1 || rightRows.length !== 1) {
            const repeated = compareRepeatedStringRows(leftRows, rightRows);
            if (repeated !== null) {
                changed ||= repeated.changed;
                for (const limitation of repeated.limitations)
                    limitations.add(limitation);
                continue;
            }
            limitations.add(`Multiple referenced strings at source offset ${offset} cannot be paired without ambiguity.`);
            continue;
        }
        const leftRow = leftRows[0];
        const rightRow = rightRows[0];
        if (leftRow === undefined || rightRow === undefined)
            continue;
        if (leftRow.content !== null &&
            rightRow.content !== null &&
            leftRow.content !== rightRow.content)
            changed = true;
        if (leftRow.metadata !== null &&
            rightRow.metadata !== null &&
            (leftRow.metadata.encoding !== rightRow.metadata.encoding ||
                leftRow.metadata.termination !== rightRow.metadata.termination ||
                leftRow.metadata.byte_length !== rightRow.metadata.byte_length))
            changed = true;
        if ((leftRow.metadata === null) !== (rightRow.metadata === null))
            limitations.add(`Typed string metadata is unavailable at source offset ${offset}.`);
        if ((leftRow.content === null) !== (rightRow.content === null))
            limitations.add(`Referenced string content is unavailable on one side at source offset ${offset}.`);
    }
    return { changed, limitations: [...limitations] };
};
const hasDecodedContent = (row) => row.content !== null;
const compareRepeatedStringRows = (left, right) => {
    if (!left.every(hasDecodedContent) || !right.every(hasDecodedContent))
        return null;
    const leftByContent = groupStringsBy(left, "content");
    const rightByContent = groupStringsBy(right, "content");
    let changed = left.length !== right.length;
    for (const [content, rows] of leftByContent)
        changed ||= rows.length !== rightByContent.get(content)?.length;
    const limitations = new Set();
    for (const [content, leftRows] of leftByContent) {
        const rightRows = rightByContent.get(content);
        if (rightRows?.length !== leftRows.length)
            continue;
        const leftMetadata = leftRows.map(({ metadata }) => metadata);
        const rightMetadata = rightRows.map(({ metadata }) => metadata);
        if (leftMetadata.every((metadata) => metadata === null) &&
            rightMetadata.every((metadata) => metadata === null))
            continue;
        if (leftMetadata.some((metadata) => metadata === null) ||
            rightMetadata.some((metadata) => metadata === null)) {
            limitations.add("Typed string metadata is unavailable for repeated content at a source offset.");
            continue;
        }
        changed ||= !sameMultiset(leftMetadata.map((metadata) => JSON.stringify(metadata)), rightMetadata.map((metadata) => JSON.stringify(metadata)));
    }
    return { changed, limitations: [...limitations] };
};
const sameMultiset = (left, right) => {
    const leftValues = [...left].sort();
    const rightValues = [...right].sort();
    return sameOrderedStrings(leftValues, rightValues);
};
const relationshipDimension = (dimension, compared, context, limitations, limited = false) => {
    if (limited || compared.status === "unknown")
        return unresolvedDimension({
            dimension,
            links: context.links,
            leftCount: compared.leftCount,
            rightCount: compared.rightCount,
            limitations: limitations ?? compared.limitations,
        });
    const input = { dimension, ...compared, ...context, textDelta: null };
    if (limitations !== undefined)
        input.limitations = limitations;
    return dimensionResult(input);
};
const compareIdentity = (left, right, context) => {
    if (!context.sameIdentity &&
        (!hasStableNativeSymbol(left.dossier.procedure.name, left.dossier.procedure.symbol) ||
            !hasStableNativeSymbol(right.dossier.procedure.name, right.dossier.procedure.symbol)))
        return unresolvedDimension({
            dimension: "identity",
            links: context.links,
            leftCount: null,
            rightCount: null,
            limitations: [
                "Empty names, generated symbols and unknown symbol origins do not establish cross-version identity.",
            ],
        });
    return compareValues("identity", identityProjection(left), identityProjection(right), context);
};
const compareCalls = (left, right, comparison, context) => {
    const coverageLimitations = [
        ...left.callCoverageBlockers.map((reason) => `Left: ${reason}`),
        ...right.callCoverageBlockers.map((reason) => `Right: ${reason}`),
    ];
    const coverageDiagnostics = [
        ...left.callCoverageDiagnostics.map((reason) => `Left: ${reason}`),
        ...right.callCoverageDiagnostics.map((reason) => `Right: ${reason}`),
        ...left.callDiscoveryLimitations.map((reason) => `Left: ${reason}`),
        ...right.callDiscoveryLimitations.map((reason) => `Right: ${reason}`),
    ];
    const discovery_status = left.callDiscoveryStatus === "partial" ||
        right.callDiscoveryStatus === "partial"
        ? "partial"
        : left.callDiscoveryStatus === "complete" &&
            right.callDiscoveryStatus === "complete"
            ? "complete"
            : "unknown";
    const limited = coverageLimitations.length > 0;
    const limitations = [
        ...(limited ? coverageLimitations : comparison.limitations),
        ...coverageDiagnostics,
    ];
    const result = relationshipDimension("calls", comparison, context, limitations, limited);
    return { ...result, discovery_status };
};
const compareCfg = (left, right, context) => {
    const leftBlocks = left.dossier.basic_blocks;
    const rightBlocks = right.dossier.basic_blocks;
    const leftGraph = normalizeCfg(leftBlocks, left.dossier.procedure.address);
    const rightGraph = normalizeCfg(rightBlocks, right.dossier.procedure.address);
    if (leftGraph === null || rightGraph === null)
        return unresolvedDimension({
            dimension: "cfg",
            links: context.links,
            leftCount: leftBlocks.length,
            rightCount: rightBlocks.length,
            limitations: [
                "CFG addresses and function entry could not be normalized to local block indices.",
            ],
        });
    return compareValues("cfg", leftGraph, rightGraph, context);
};
const sameComparisonValues = (left, right) => canonicalJson(left, "Function comparison") ===
    canonicalJson(right, "Function comparison");
const compareValues = (dimension, left, right, context, limitations = []) => {
    return dimensionResult({
        dimension,
        status: sameComparisonValues(left, right) ? "unchanged" : "changed",
        left,
        right,
        ...context,
        leftCount: Array.isArray(left) ? left.length : null,
        rightCount: Array.isArray(right) ? right.length : null,
        textDelta: null,
        limitations,
    });
};
