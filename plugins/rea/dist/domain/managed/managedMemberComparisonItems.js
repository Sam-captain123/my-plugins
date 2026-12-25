import { digestCanonicalValue, serializeCanonicalValue, } from "../canonicalDigest.js";
import { signatureIdentity } from "./managedMemberSignatureIdentity.js";
import { isManagedMemberReferenceInstruction } from "./managedMemberInstructionFacts.js";
const limitation = (code, message, side) => side === undefined ? { code, message } : { code, side, message };
const oneLimitation = (code, message, side) => [limitation(code, message, side)];
const methodDimensions = (left, right, leftCallEdgesByCaller, rightCallEdgesByCaller, leftFieldAccessesByCaller, rightFieldAccessesByCaller, leftAssembly, rightAssembly, sameArtifact) => {
    const dimensions = [];
    const headerFields = ["max_stack", "init_locals"];
    const headerChanged = headerFields.some((field) => left.body[field] !== null &&
        right.body[field] !== null &&
        left.body[field] !== right.body[field]);
    const localsPresenceChanged = left.body.status === "present" &&
        right.body.status === "present" &&
        (left.body.local_var_sig_token !== null) !==
            (right.body.local_var_sig_token !== null);
    if (left.flags !== right.flags ||
        left.impl_flags !== right.impl_flags ||
        headerChanged ||
        localsPresenceChanged)
        dimensions.push("metadata");
    if (signatureIdentity(left.signature) !== signatureIdentity(right.signature))
        dimensions.push("signature");
    const leftBodyComplete = left.body.status === "present" && left.body.truncated_instructions === 0;
    const rightBodyComplete = right.body.status === "present" && right.body.truncated_instructions === 0;
    if (left.body.status === "absent" && right.body.status === "absent")
        return {
            dimensions,
            bodyUnknown: false,
            callTargetUnknown: false,
            fieldTargetUnknown: false,
            exceptionTargetUnknown: false,
        };
    if ((left.body.status === "absent" && rightBodyComplete) ||
        (right.body.status === "absent" && leftBodyComplete))
        dimensions.push("availability");
    const callTargets = compareReferenceTargets(left, right, "method", leftCallEdgesByCaller, rightCallEdgesByCaller, (edge) => edge.target_token, sameArtifact);
    const fieldTargets = compareReferenceTargets(left, right, "field", leftFieldAccessesByCaller, rightFieldAccessesByCaller, (edge) => edge.field_token, sameArtifact);
    const sameExceptionShape = exceptionShape(left.body.exception_regions) ===
        exceptionShape(right.body.exception_regions);
    const exceptionTargets = sameExceptionShape
        ? compareExceptionTargets(left.body.exception_regions, right.body.exception_regions, leftAssembly, rightAssembly)
        : { changed: false, unknown: false };
    if (callTargets.changed)
        dimensions.push("call-target");
    if (fieldTargets.changed)
        dimensions.push("field-target");
    if (exceptionTargets.changed)
        dimensions.push("exception-target");
    if (!leftBodyComplete || !rightBodyComplete)
        return {
            dimensions,
            bodyUnknown: true,
            callTargetUnknown: callTargets.unknown,
            fieldTargetUnknown: fieldTargets.unknown,
            exceptionTargetUnknown: exceptionTargets.unknown,
        };
    if (!callTargets.sameShape)
        dimensions.push("call-shape");
    // The decoded fingerprint omits switch targets and is not exact CIL identity.
    if (left.body.il_sha256 !== right.body.il_sha256 ||
        left.body.normalized_il_sha256 !== right.body.normalized_il_sha256)
        dimensions.push("cil");
    if (serializeCanonicalValue(left.body.opcode_counts) !==
        serializeCanonicalValue(right.body.opcode_counts))
        dimensions.push("opcode-shape");
    if (!fieldTargets.sameShape)
        dimensions.push("field-shape");
    if (!sameExceptionShape)
        dimensions.push("exception-shape");
    return {
        dimensions,
        callTargetUnknown: callTargets.unknown,
        fieldTargetUnknown: fieldTargets.unknown,
        exceptionTargetUnknown: exceptionTargets.unknown,
        bodyUnknown: headerFields.some((field) => left.body[field] === null || right.body[field] === null),
    };
};
const exceptionShape = (regions) => JSON.stringify(regions.map(({ flags, try_offset, try_length, handler_offset, handler_length, filter_offset, }) => [
    flags,
    try_offset,
    try_length,
    handler_offset,
    handler_length,
    filter_offset,
]));
const compareExceptionTargets = (left, right, leftAssembly, rightAssembly) => {
    let changed = false;
    let unknown = false;
    for (let index = 0; index < left.length; index += 1) {
        const leftRegion = left[index];
        const rightRegion = right[index];
        if (leftRegion === undefined || rightRegion === undefined) {
            unknown = true;
            continue;
        }
        if (leftRegion.flags !== 0)
            continue;
        const leftName = leftRegion.class_type_name_sha256;
        const rightName = rightRegion.class_type_name_sha256;
        if (leftName !== null && rightName !== null && leftName !== rightName) {
            changed = true;
            if (leftRegion.class_type_identity_resolved !== true ||
                rightRegion.class_type_identity_resolved !== true)
                unknown = true;
            continue;
        }
        if (leftName === null || rightName === null) {
            if (leftRegion.class_type !== null &&
                rightRegion.class_type !== null &&
                leftRegion.class_type !== rightRegion.class_type)
                changed = true;
            unknown = true;
            continue;
        }
        if (leftRegion.class_type_identity_resolved !== true ||
            rightRegion.class_type_identity_resolved !== true ||
            leftAssembly === null ||
            rightAssembly === null) {
            unknown = true;
            continue;
        }
        if (!sameAssemblyIdentity(leftAssembly, rightAssembly))
            changed = true;
    }
    return { changed, unknown };
};
const sameAssemblyIdentity = (left, right) => left.name.toLowerCase() === right.name.toLowerCase() &&
    left.version === right.version &&
    left.culture?.toLowerCase() === right.culture?.toLowerCase() &&
    (left.flags & 0x0f00) === (right.flags & 0x0f00) &&
    left.public_key.kind === right.public_key.kind &&
    left.public_key.sha256 === right.public_key.sha256 &&
    left.public_key.token === right.public_key.token;
const referenceAnchors = (anchors, kind) => anchors.filter((anchor) => isManagedMemberReferenceInstruction(anchor) &&
    anchor.operand_kind === kind);
/** Join each edge to its instruction site, then compare aligned instructions. */
const compareReferenceTargets = (left, right, kind, leftTargets, rightTargets, tokenOf, sameArtifact) => {
    const leftAnchors = referenceAnchors(left.body.anchors, kind);
    const rightAnchors = referenceAnchors(right.body.anchors, kind);
    if (leftAnchors.length !== rightAnchors.length ||
        leftAnchors.some((anchor, index) => anchor.opcode !== rightAnchors[index]?.opcode))
        return { sameShape: false, changed: false, unknown: false };
    const align = (anchors, targets) => {
        const byOffset = new Map();
        for (const target of targets)
            byOffset.set(target.il_offset, byOffset.has(target.il_offset) ? null : target);
        let unknown = targets.length !== anchors.length;
        const aligned = anchors.map((anchor) => {
            const target = byOffset.get(anchor.il_offset);
            if (target == null ||
                target.opcode !== anchor.opcode ||
                tokenOf(target) !== anchor.operand) {
                unknown = true;
                return null;
            }
            return target;
        });
        return { aligned, unknown };
    };
    const a = align(leftAnchors, leftTargets.get(left.token) ?? []);
    const b = align(rightAnchors, rightTargets.get(right.token) ?? []);
    let changed = false;
    let unknown = a.unknown || b.unknown;
    for (let index = 0; index < a.aligned.length; index += 1) {
        const leftTarget = a.aligned[index];
        const rightTarget = b.aligned[index];
        if (leftTarget == null || rightTarget == null) {
            unknown = true;
            continue;
        }
        if (leftTarget.target_identity_sha256 != null &&
            rightTarget.target_identity_sha256 != null) {
            if (leftTarget.target_identity_sha256 !== rightTarget.target_identity_sha256)
                changed = true;
            continue;
        }
        // Same-artifact token equality requires both producers to establish the
        // referenced row. Missing/historical facts or malformed operands stay unknown.
        if (sameArtifact &&
            leftTarget.target_row_resolved === true &&
            left.token === right.token &&
            rightTarget.target_row_resolved === true &&
            left.signature.parse_status === "decoded" &&
            right.signature.parse_status === "decoded" &&
            leftTarget.target_identity_sha256 == null &&
            rightTarget.target_identity_sha256 == null &&
            tokenOf(leftTarget) === tokenOf(rightTarget))
            continue;
        unknown = true;
    }
    return { sameShape: true, changed, unknown };
};
const memberIdentity = (item) => ({
    token: item.token,
    declaring_type: item.declaring_type,
    name: item.name,
    signature_sha256: item.signature.raw_sha256,
});
const methodIdentity = (item) => ({
    ...memberIdentity(item),
    normalized_il_sha256: item.body.normalized_il_sha256,
});
const matchedComparison = ({ basis, confidence, }) => ({
    status: "matched",
    basis,
    confidence,
    candidate_left_tokens: [],
    candidate_right_tokens: [],
});
const pairedMemberStatus = (changed, limitations) => (changed ? "changed" : limitations.length > 0 ? "unknown" : "unchanged");
const unmatchedComparison = () => ({
    status: "unmatched",
    basis: "none",
    confidence: "unknown",
    candidate_left_tokens: [],
    candidate_right_tokens: [],
});
function* oneSidedItems(matches, inventory, identify, columns, context) {
    const undecoded = undecodedOneSidedNames(matches);
    for (const side of ["left", "right"]) {
        const members = side === "left" ? matches.leftOnly : matches.rightOnly;
        const opposite = side === "left" ? "right" : "left";
        const observes = opposite === "left" ? context.scope.inLeft : context.scope.inRight;
        for (const { item, identity, identityUnavailable } of members) {
            const limitations = absenceLimitations(item, identity, {
                oppositeComplete: context.scope[opposite].inventoryComplete[inventory] &&
                    observes(item),
                unpaired: undecoded[opposite],
                ownIdentityUnavailable: identityUnavailable,
                ownNameUnavailable: context.scope[side].emptyMemberNames.has(item),
                opposite,
                inventory,
            });
            const itemId = `mmc_${inventory}_${digestCanonicalValue({ token: item.token, side }, "Managed comparison")}`;
            const sides = side === "left"
                ? {
                    status: limitations.length === 0 ? "removed" : "unknown",
                    left: identify(item),
                    right: null,
                }
                : {
                    status: limitations.length === 0 ? "added" : "unknown",
                    left: null,
                    right: identify(item),
                };
            yield {
                item_id: itemId,
                ...sides,
                match: unmatchedComparison(),
                ...columns(),
                evidence_links: [context.leftEvidenceId, context.rightEvidenceId],
                limitations,
            };
        }
    }
}
/**
 * Why a one-sided member's absence from the other inventory was not
 * observed: that inventory is incomplete, the member's own signature was not
 * decoded, so no shape round could seek a changed counterpart, or the other
 * inventory has an unpaired (one-sided or ambiguous) same-named member whose
 * signature was not decoded, which may be this member with a changed
 * signature. A decoded signature that names a type REA could not name, while
 * the comparison otherwise keys resolved signatures, is compared by raw bytes
 * that name types by build-local row, so it is treated the same way.
 */
const absenceLimitations = (member, identity, opposite) => [
    ...(opposite.ownNameUnavailable
        ? oneLimitation("unknown-within-incomplete-metadata", `The recorded ${opposite.inventory === "method" ? "MethodDef" : "Field"} name is empty, so its nominal identity is unavailable.`)
        : opposite.ownIdentityUnavailable
            ? oneLimitation("declaring-type-name-not-resolved", "Declared type identity could not be resolved; a bare display name cannot establish a counterpart or absence.")
            : []),
    ...(!opposite.ownNameUnavailable &&
        opposite.unpaired.unknownOwners.has(member.name)
        ? oneLimitation("counterpart-declaring-type-name-not-resolved", `The ${opposite.opposite} ${opposite.inventory} inventory has an unpaired same-named member with unresolved enclosing-name identity, so absence was not established.`, opposite.opposite)
        : []),
    ...(opposite.oppositeComplete
        ? []
        : oneLimitation("unknown-within-incomplete-metadata", `The ${opposite.opposite} ${opposite.inventory} inventory is incomplete, so absence was not observed.`, opposite.opposite)),
    ...(member.signature.parse_status === "decoded"
        ? []
        : oneLimitation("signature-not-decoded", `The member's ${member.signature.parse_status} signature was compared only by exact declared type, name, and signature bytes, so a changed or renamed counterpart could not be sought.`)),
    ...(member.signature.parse_status === "decoded" &&
        opposite.unpaired.undecoded.has(identity)
        ? oneLimitation("counterpart-signature-not-decoded", `The ${opposite.opposite} ${opposite.inventory} inventory has an unpaired member with the same declared type and name whose signature was not decoded, so it may be this member with a changed signature.`, opposite.opposite)
        : []),
    ...(unresolved(member)
        ? oneLimitation("signature-not-resolved", `The member's signature names a type REA could not name, so it was compared by raw bytes, which name types by build-local metadata row; a counterpart whose referenced type moved rows could not be found.`)
        : []),
    ...(member.signature.parse_status === "decoded" &&
        !unresolved(member) &&
        opposite.unpaired.unresolved.has(identity)
        ? oneLimitation("counterpart-signature-not-resolved", `The ${opposite.opposite} ${opposite.inventory} inventory has an unpaired member with the same declared type and name whose signature names a type REA could not name, so it may be this member.`, opposite.opposite)
        : []),
];
/** A known signature form whose type operands still compare by raw bytes. */
const unresolved = (member) => member.signature.kind !== "unknown" &&
    member.signature.resolved_sha256 === null;
/** Exact bytes retain a pair without establishing a valid or resolved signature. */
const pairedSignatureLimitations = (left, right) => {
    if (left.signature.parse_status === "malformed" ||
        right.signature.parse_status === "malformed")
        return oneLimitation("signature-malformed", "At least one signature is malformed; equal signature bytes do not establish an unchanged member signature.");
    return unresolved(left) || unresolved(right)
        ? oneLimitation("signature-not-resolved", "At least one signature names a type REA could not resolve; equal build-local row bytes do not establish equivalent signature types.")
        : [];
};
const undecodedOneSidedNames = (members) => {
    const collect = (side, oneSided) => {
        const unknownOwners = new Set();
        const undecoded = new Set();
        const unresolvedNames = new Set();
        const add = ({ item, identity, identityUnavailable }) => {
            if (identityUnavailable)
                unknownOwners.add(item.name);
            if (item.signature.parse_status !== "decoded")
                undecoded.add(identity);
            if (unresolved(item))
                unresolvedNames.add(identity);
        };
        for (const member of oneSided)
            add(member);
        for (const group of members.ambiguous)
            for (const member of group[side])
                add(member);
        return { unknownOwners, undecoded, unresolved: unresolvedNames };
    };
    return {
        left: collect("left", members.leftOnly),
        right: collect("right", members.rightOnly),
    };
};
/**
 * Name only evidence shared by the whole group. Exact-signature ambiguities
 * include both declared-identity collisions and unresolved signature choices.
 */
const ambiguityLimitation = (members, basis, identityUnavailable) => identityUnavailable
    ? limitation("declaring-type-name-not-resolved", "Declared type identity remains unresolved; REA did not guess a counterpart from display names, signatures or CIL.")
    : basis === "exact-signature"
        ? limitation("ambiguous-signature", `Multiple managed ${members} share the same signature; REA did not guess declared ownership or a token remap.`)
        : basis === "exact-il-signature"
            ? limitation("ambiguous-il-signature", "Multiple managed methods share the same CIL and signature; REA did not guess a token remap.")
            : members === "methods"
                ? limitation("ambiguous-method-shape", "Multiple managed methods share the same structural shape; REA did not guess a token remap.")
                : limitation("ambiguous-signature", "Multiple managed fields share the same signature; REA did not guess a token remap.");
/** Local signature bytes prove identity only without metadata or declaring-context dependencies. */
const compareLocalSignatures = (left, right, sameArtifact) => {
    const leftPresent = left.body.local_var_sig_token !== null;
    const rightPresent = right.body.local_var_sig_token !== null;
    if (!leftPresent || !rightPresent)
        return { changed: false, unknown: false };
    // The same method row of the same authenticated artifact names the same source bytes.
    if (sameArtifact && left.token === right.token)
        return { changed: false, unknown: false };
    const a = left.body.local_var_signature;
    const b = right.body.local_var_signature;
    if (a === null ||
        b === null ||
        a.has_context_dependent_types ||
        b.has_context_dependent_types)
        return { changed: false, unknown: true };
    return { changed: a.raw_sha256 !== b.raw_sha256, unknown: false };
};
const ambiguousMemberItem = (ambiguous, context, kind, facets) => {
    const left = ambiguous.left.map(({ item }) => item.token);
    const right = ambiguous.right.map(({ item }) => item.token);
    const { basis } = ambiguous;
    return {
        item_id: `mmc_${kind}_${digestCanonicalValue(kind === "method" ? { left, right, basis } : { left, right }, "Managed comparison")}`,
        status: "unknown",
        left: null,
        right: null,
        match: {
            status: "ambiguous",
            basis,
            confidence: "unknown",
            candidate_left_tokens: left,
            candidate_right_tokens: right,
        },
        ...facets,
        evidence_links: [context.leftEvidenceId, context.rightEvidenceId],
        limitations: [
            ambiguityLimitation(kind === "method" ? "methods" : "fields", basis, ambiguous.left.some((item) => item.identityUnavailable) ||
                ambiguous.right.some((item) => item.identityUnavailable)),
        ],
    };
};
export const buildMethodItems = (matches, context) => {
    const items = [];
    for (const pair of matches.pairs) {
        const limitations = pairedSignatureLimitations(pair.left.item, pair.right.item);
        const locals = compareLocalSignatures(pair.left.item, pair.right.item, context.sameArtifact);
        const { dimensions: observedDimensions, bodyUnknown, callTargetUnknown, fieldTargetUnknown, exceptionTargetUnknown, } = methodDimensions(pair.left.item, pair.right.item, context.leftCallEdgesByCaller, context.rightCallEdgesByCaller, context.leftFieldAccessesByCaller, context.rightFieldAccessesByCaller, context.leftAssembly, context.rightAssembly, context.sameArtifact);
        if (locals.changed && !observedDimensions.includes("metadata"))
            observedDimensions.push("metadata");
        const dimensions = [
            ...observedDimensions,
            ...(bodyUnknown ? ["body-coverage"] : []),
            ...(callTargetUnknown ||
                fieldTargetUnknown ||
                exceptionTargetUnknown ||
                locals.unknown
                ? ["availability"]
                : []),
        ];
        if (locals.unknown)
            limitations.push(limitation("local-signature-unknown", "Local variable signature identity is unknown because validated context-free signature facts are unavailable or the signature requires metadata or declaring context; build-local tokens and raw bytes do not establish equivalent local types across artifacts."));
        if (locals.changed)
            limitations.push(limitation("local-signature-bytes-changed", "The validated context-free LocalVarSig bytes changed; this records an encoding difference without asserting a semantic type change."));
        if (bodyUnknown)
            limitations.push(limitation("body-unavailable", "Method body facets are unknown because at least one side has unavailable or partial body data."));
        if (callTargetUnknown)
            limitations.push(limitation("call-target-unavailable", "One or more call targets are unavailable because the observed method edges do not cover aligned call instructions or lack a resolved nominal target identity or instruction site."));
        if (fieldTargetUnknown)
            limitations.push(limitation("field-target-unavailable", "One or more field targets are unavailable because observed field accesses do not cover aligned field instructions or lack a resolved nominal target identity or instruction site."));
        if (exceptionTargetUnknown)
            limitations.push(limitation("catch-type-unavailable", "One or more catch type identities are unavailable because local tokens or TypeRef resolution scopes do not establish cross-build identity."));
        const observedChange = observedDimensions.length > 0;
        items.push({
            item_id: `mmc_method_${digestCanonicalValue({
                left: pair.left.item.token,
                right: pair.right.item.token,
                basis: pair.basis,
            }, "Managed comparison")}`,
            status: pairedMemberStatus(observedChange, limitations),
            left: methodIdentity(pair.left.item),
            right: methodIdentity(pair.right.item),
            match: matchedComparison(pair),
            dimensions,
            evidence_links: [context.leftEvidenceId, context.rightEvidenceId],
            limitations,
        });
    }
    for (const ambiguous of matches.ambiguous)
        items.push(ambiguousMemberItem(ambiguous, context, "method", {
            dimensions: ["availability"],
        }));
    for (const item of oneSidedItems(matches, "method", methodIdentity, () => ({ dimensions: ["availability"] }), context))
        items.push(item);
    return items;
};
export const buildFieldItems = (matches, context) => {
    const items = [];
    for (const pair of matches.pairs) {
        const signatureLimitations = pairedSignatureLimitations(pair.left.item, pair.right.item);
        const changed = signatureIdentity(pair.left.item.signature) !==
            signatureIdentity(pair.right.item.signature) ||
            pair.left.item.flags !== pair.right.item.flags;
        items.push({
            item_id: `mmc_field_${digestCanonicalValue({
                left: pair.left.item.token,
                right: pair.right.item.token,
            }, "Managed comparison")}`,
            status: pairedMemberStatus(changed, signatureLimitations),
            left: memberIdentity(pair.left.item),
            right: memberIdentity(pair.right.item),
            match: matchedComparison(pair),
            evidence_links: [context.leftEvidenceId, context.rightEvidenceId],
            limitations: signatureLimitations,
        });
    }
    for (const ambiguous of matches.ambiguous)
        items.push(ambiguousMemberItem(ambiguous, context, "field", {}));
    for (const item of oneSidedItems(matches, "field", memberIdentity, () => ({}), context))
        items.push(item);
    return items;
};
