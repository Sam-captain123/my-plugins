import { isAlias, isMap, isNode, isScalar, isSeq, Pair, visit, YAMLMap, } from "yaml";
import { isDeepStrictEqual } from "node:util";
import { ConfigurationError } from "../domain/configurationErrors.js";
import { countValues } from "../domain/valueCounts.js";
import { preserveYamlAliasValues } from "./YamlConfigurationAliases.js";
import { retainYamlSequenceAnnotations } from "./YamlSequenceAnnotations.js";
export const yamlNumericValuesEqual = (left, right) => {
    if (typeof left === "bigint" && typeof right === "bigint")
        return left === right;
    if (typeof left === "number" && typeof right === "number")
        return left === right || (Number.isNaN(left) && Number.isNaN(right));
    const integer = typeof left === "bigint" ? left : right;
    const number = typeof left === "number" ? left : right;
    return (Number.isFinite(number) &&
        Number.isInteger(number) &&
        BigInt(number) === integer);
};
const normalizeYamlInteger = (_key, value) => typeof value === "bigint" && Number.isSafeInteger(Number(value))
    ? Number(value)
    : value;
const isEmptyYamlRoot = (root) => root === null ||
    (isScalar(root) &&
        root.value === null &&
        root.source === "" &&
        root.tag === undefined &&
        root.anchor === undefined);
export const yamlConfigurationValue = (document) => isEmptyYamlRoot(document.contents)
    ? {}
    : document.toJS({ reviver: normalizeYamlInteger });
export const initializeEmptyYamlMapping = (document) => {
    const root = document.contents;
    if (isEmptyYamlRoot(root)) {
        const map = document.createNode({});
        if (isScalar(root))
            map.commentBefore = [root.commentBefore, root.comment]
                .filter((comment) => comment !== undefined)
                .join("\n");
        document.contents = map;
    }
};
const containsRetainedSource = (roots, retainedSources) => {
    if (retainedSources.size === 0)
        return false;
    let found = false;
    for (const root of roots) {
        if (!isNode(root))
            continue;
        visit(root, {
            Value: (_key, node) => {
                if (retainedSources.has(node))
                    found = true;
            },
        });
    }
    return found;
};
const yamlAliasValues = (root, document) => {
    const bindings = new Map();
    if (!isNode(root))
        return bindings;
    visit(root, {
        Alias: (_key, alias) => {
            const target = alias.resolve(document);
            if (target !== undefined)
                bindings.set(alias, { target, value: target.toJS(document) });
        },
    });
    return bindings;
};
const materializeUnresolvedYamlAliases = (document, bindings) => {
    if (bindings.size === 0)
        return;
    visit(document, {
        Alias: (_key, alias) => {
            const binding = bindings.get(alias);
            if (binding === undefined || alias.resolve(document) === binding.target)
                return undefined;
            const replacement = document.createNode(binding.value);
            if (alias.comment !== undefined)
                replacement.comment = alias.comment;
            if (alias.commentBefore !== undefined)
                replacement.commentBefore = alias.commentBefore;
            if (alias.spaceBefore !== undefined)
                replacement.spaceBefore = alias.spaceBefore;
            return replacement;
        },
    });
};
export const editYamlConfigurationMember = (document, sourcePath, value) => {
    const previous = document.getIn(sourcePath, true);
    const parent = value === undefined
        ? document.getIn(sourcePath.slice(0, -1), true)
        : undefined;
    const removedKey = isMap(parent)
        ? parent.items.find((pair) => pair.key === sourcePath.at(-1))?.key
        : undefined;
    const aliasValues = yamlAliasValues(previous, document);
    const retained = preserveYamlAliasValues(document, [previous, removedKey]);
    if (value === undefined)
        return document.deleteIn(sourcePath);
    document.setIn(sourcePath, isMap(previous) || isSeq(previous)
        ? retainYamlConfigurationSource(previous, document.createNode(value), retained, document)
        : value);
    materializeUnresolvedYamlAliases(document, aliasValues);
    return true;
};
const retainYamlConfigurationSource = (previous, next, retainedSources, document) => {
    if ((isMap(previous) || isSeq(previous)) &&
        ((isMap(previous) && isMap(next)) || (isSeq(previous) && isSeq(next)))) {
        if (!containsRetainedSource([previous], retainedSources) &&
            isDeepStrictEqual(previous.toJS(document, { reviver: normalizeYamlInteger }), next.toJS(document, { reviver: normalizeYamlInteger })))
            return previous;
    }
    if (isScalar(previous) &&
        isScalar(next) &&
        (previous.value === next.value ||
            (typeof previous.value === "bigint" &&
                typeof next.value === "number" &&
                yamlNumericValuesEqual(previous.value, next.value)))) {
        if (!retainedSources.has(previous))
            return previous;
        const copied = previous.clone();
        if (!isScalar(copied))
            throw new TypeError("Invalid YAML scalar copy");
        delete copied.anchor;
        delete copied.comment;
        delete copied.commentBefore;
        delete copied.spaceBefore;
        return copied;
    }
    if (isNode(previous) && !retainedSources.has(previous)) {
        if (previous.comment !== undefined)
            next.comment = previous.comment;
        if (previous.commentBefore !== undefined)
            next.commentBefore = previous.commentBefore;
        if (previous.spaceBefore !== undefined)
            next.spaceBefore = previous.spaceBefore;
    }
    if (isMap(previous) && isMap(next)) {
        retainYamlMapSource(previous, next, retainedSources, document);
    }
    else if (isSeq(previous) && isSeq(next)) {
        retainYamlSequenceSource(previous, next, retainedSources, document);
    }
    return next;
};
const retainYamlSequenceSource = (previous, next, retainedSources, document) => {
    const retain = (source, target) => retainYamlConfigurationSource(source, target, retainedSources, document);
    const stringItems = (items) => items.every((item) => isScalar(item) && typeof item.value === "string");
    if (stringItems(previous.items) && stringItems(next.items)) {
        retainYamlSequenceAnnotations(previous, next, (item) => (isScalar(item) ? item.value : undefined), retain, (source) => !retainedSources.has(source));
        return;
    }
    next.items = next.items.map((item, index) => isNode(item) ? retain(previous.items[index], item) : item);
};
const resolvedStringKeys = (map, document) => {
    const resolved = new Map();
    const aliased = new Map();
    for (const pair of map.items) {
        if (isScalar(pair.key) && typeof pair.key.value === "string")
            resolved.set(pair, pair.key.value);
        else if (isAlias(pair.key)) {
            const target = pair.key.resolve(document);
            if (isScalar(target) && typeof target.value === "string")
                aliased.set(pair, target.value);
        }
    }
    const counts = countValues([...resolved.values(), ...aliased.values()]);
    for (const [pair, key] of aliased)
        if (counts.get(key) === 1)
            resolved.set(pair, key);
    return resolved;
};
const retainYamlMapSource = (previous, next, retainedSources, document) => {
    const hasMerges = retainYamlMergeSources(previous, next, document);
    const { hasSourceOnlyKeys, entries } = retainProjectedYamlKeys(previous, next, retainedSources, document);
    const matched = new Map();
    for (const pair of next.items) {
        if (previous.items.includes(pair))
            continue;
        const key = isScalar(pair.key) ? pair.key.value : undefined;
        const prior = typeof key === "string" ? entries.get(key) : undefined;
        if (prior === undefined)
            continue;
        matched.set(pair, prior);
        pair.key = isAlias(prior.key)
            ? prior.key
            : isNode(pair.key)
                ? retainYamlConfigurationSource(prior.key, pair.key, retainedSources, document)
                : prior.key;
        if (isNode(pair.value))
            pair.value = retainYamlConfigurationSource(prior.value, pair.value, retainedSources, document);
    }
    if (hasSourceOnlyKeys || hasMerges) {
        const positions = new Map(previous.items.map((pair, index) => [pair, index]));
        const position = (pair) => {
            const key = isScalar(pair.key) ? pair.key.value : undefined;
            const original = positions.has(pair)
                ? pair
                : (matched.get(pair) ??
                    (typeof key === "string" ? entries.get(key) : undefined));
            return original === undefined
                ? Infinity
                : (positions.get(original) ?? Infinity);
        };
        next.items.sort((left, right) => position(left) - position(right));
    }
};
const isYamlMergeKey = (key) => isScalar(key) && typeof key.value === "symbol" && key.source === "<<";
const retainYamlMergeSources = (previous, next, document) => {
    const merges = previous.items.filter((pair) => isYamlMergeKey(pair.key));
    if (merges.length === 0)
        return false;
    const inherited = new YAMLMap(document.schema);
    inherited.items = merges;
    const direct = new YAMLMap(document.schema);
    direct.items = previous.items.filter((pair) => !isYamlMergeKey(pair.key));
    const project = (map) => map.toJS(document, { reviver: normalizeYamlInteger });
    const inheritedValues = project(inherited);
    const directValues = project(direct);
    const desired = project(next);
    const inheritedUnchanged = new Set();
    for (const [key, value] of Object.entries(inheritedValues)) {
        if (!Object.hasOwn(desired, key))
            throw new ConfigurationError(`Cannot remove inherited YAML setting ${JSON.stringify(key)} while retaining its merge.`);
        if (Object.hasOwn(directValues, key))
            continue;
        if (isDeepStrictEqual(value, desired[key]))
            inheritedUnchanged.add(key);
    }
    next.items = [
        ...merges,
        ...next.items.filter((pair) => {
            const key = isScalar(pair.key) ? pair.key.value : undefined;
            return typeof key !== "string" || !inheritedUnchanged.has(key);
        }),
    ];
    return true;
};
const retainProjectedYamlKeys = (previous, next, retainedSources, document) => {
    const groups = new Map();
    const sourceOnlyGroups = new Map();
    const entries = new Map();
    const stringKeys = resolvedStringKeys(previous, document);
    for (const pair of previous.items) {
        if (isYamlMergeKey(pair.key))
            continue;
        let key;
        const stringKey = stringKeys.get(pair);
        if (stringKey !== undefined) {
            key = stringKey;
            entries.set(key, pair);
        }
        else {
            const singleton = new YAMLMap(document.schema);
            singleton.items.push(new Pair(pair.key, null));
            const projected = singleton.toJS(document);
            if (typeof projected !== "object" || projected === null)
                throw new ConfigurationError("YAML mapping key could not be resolved safely");
            const [projectedKey] = Object.keys(projected);
            if (projectedKey === undefined || Object.keys(projected).length !== 1)
                throw new ConfigurationError("YAML mapping key could not be resolved safely");
            key = projectedKey;
        }
        const group = groups.get(key) ?? [];
        group.push(pair);
        groups.set(key, group);
        if (stringKey === undefined)
            sourceOnlyGroups.set(key, group);
    }
    if (sourceOnlyGroups.size > 0) {
        const oldValue = previous.toJS(document, {
            reviver: normalizeYamlInteger,
        });
        const newValue = next.toJS(document, {
            reviver: normalizeYamlInteger,
        });
        if (typeof oldValue !== "object" ||
            oldValue === null ||
            typeof newValue !== "object" ||
            newValue === null)
            throw new ConfigurationError("YAML mapping could not be compared safely");
        const oldProperties = oldValue;
        const newProperties = newValue;
        for (const [key, group] of sourceOnlyGroups) {
            if (!Object.hasOwn(newProperties, key) ||
                !isDeepStrictEqual(oldProperties[key], newProperties[key]))
                throw new ConfigurationError(`Cannot safely change YAML mapping key ${JSON.stringify(key)} because its source identity is not a plain string key.`);
            if (containsRetainedSource(group.flatMap((pair) => [pair.key, pair.value]), retainedSources))
                throw new ConfigurationError(`Cannot safely preserve YAML mapping key ${JSON.stringify(key)} while its anchor is moved.`);
        }
        next.items = next.items.flatMap((pair) => {
            const key = isScalar(pair.key) ? pair.key.value : undefined;
            const replacement = typeof key === "string" ? sourceOnlyGroups.get(key) : undefined;
            return replacement ?? [pair];
        });
    }
    return { hasSourceOnlyKeys: sourceOnlyGroups.size > 0, entries };
};
const sameResolvedScalarValue = (left, right) => Object.is(left, right) ||
    (left instanceof Date &&
        right instanceof Date &&
        left.getTime() === right.getTime());
export const retainYamlScalarSource = (tag) => {
    if (typeof tag === "string" || tag.collection !== undefined)
        return tag;
    const { stringify } = tag;
    if (stringify === undefined)
        return tag;
    return {
        ...tag,
        stringify: (item, context, ...rest) => {
            const { source } = item;
            if (source === undefined)
                return stringify(item, context, ...rest);
            const reader = context.doc.schema.tags.find((candidate) => candidate.default === true && candidate.test?.test(source) === true);
            const read = reader?.resolve(source, () => undefined, context.doc.options);
            return sameResolvedScalarValue(isScalar(read) ? read.value : read, item.value)
                ? source
                : stringify(item, context, ...rest);
        },
    };
};
