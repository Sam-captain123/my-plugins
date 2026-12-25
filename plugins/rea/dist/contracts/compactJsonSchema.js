import { appendAll } from "../domain/appendAll.js";
import { Budget } from "../domain/budget.js";
import { isRecord } from "../kernel/isRecord.js";
import { JsonSchemaReferences, } from "./jsonSchemaReferences.js";
import { mapSchemaChildren, schemaArrays, schemaChildren, schemaMaps, schemaPointerSteps, } from "./jsonSchemaKeywords.js";
// Shared compact JSON Schema projection primitives; canonical validation stays separate.
/** Annotation keys that carry guidance but no validation semantics. */
const annotationKeys = new Set(["description", "examples", "default", "title"]);
const definitionKeys = new Set(["$defs", "definitions"]);
const resourceMetadataKeys = new Set(["$id", "$anchor", "$schema"]);
// An empty schema accepts every JSON value. Kimi otherwise infers string.
const jsonValueTypes = [
    "null",
    "boolean",
    "object",
    "array",
    "number",
    "string",
];
// An empty item schema accepts every JSON value, including arbitrarily nested
// arrays, while satisfying clients that require `items` for array types. The
// portable advertised dialect has no any-value form, so a compact input that
// needs this presentation is reduced instead.
export const jsonValueSchema = () => ({ type: [...jsonValueTypes], items: {} });
const EMPTY_SCHEMA_JSON = JSON.stringify(jsonValueSchema());
const utf8ByteLength = (text) => {
    const len = text.length;
    for (let i = 0; i < len; i++) {
        if (text.charCodeAt(i) >= 0x80)
            return Buffer.byteLength(text, "utf8");
    }
    return len;
};
const enumValueTypes = (values) => [
    ...new Set(values.map((value) => {
        if (value === null)
            return "null";
        if (Array.isArray(value))
            return "array";
        if (typeof value === "object")
            return "object";
        return typeof value;
    })),
];
export const isSchemaObject = isRecord;
export const serializedBytes = (value) => utf8ByteLength(JSON.stringify(value));
export const schemaDepth = (value, depth = 0) => {
    if (Array.isArray(value)) {
        let max = depth;
        for (let i = 0; i < value.length; i++) {
            const childDepth = schemaDepth(value[i], depth + 1);
            if (childDepth > max)
                max = childDepth;
        }
        return max;
    }
    if (!isSchemaObject(value))
        return depth;
    let max = depth;
    for (const key in value) {
        if (!Object.hasOwn(value, key))
            continue;
        const childDepth = schemaDepth(value[key], depth + 1);
        if (childDepth > max)
            max = childDepth;
    }
    return max;
};
/** Strict clients commonly reject advertised schemas deeper than ten nodes. */
export const COMPACT_SCHEMA_MAX_DEPTH = 10;
const childSchemaPosition = (key, position) => {
    if (position === "map")
        return "schema";
    if (position !== "schema")
        return "data";
    if (schemaMaps.has(key))
        return "map";
    return schemaArrays.has(key) || schemaChildren.has(key) ? "schema" : "data";
};
class BudgetedSchemaSerializer {
    budget;
    references;
    strip;
    chunks = [];
    active = new Map();
    constructor(budget, references, strip) {
        this.budget = budget;
        this.references = references;
        this.strip = strip;
    }
    emitAscii(text) {
        if (!this.budget.tryCharge(text.length))
            return false;
        this.chunks.push(text);
        return true;
    }
    emitText(text) {
        if (!this.budget.tryCharge(utf8ByteLength(text)))
            return false;
        this.chunks.push(text);
        return true;
    }
    isStrippedAnnotation(key, isRoot) {
        return (this.strip &&
            annotationKeys.has(key) &&
            !(isRoot && key === "description"));
    }
    isSkippedKey(key, position, mode) {
        if (position !== "schema")
            return false;
        if ((mode === "siblings" || mode === "root-siblings") && key === "$ref")
            return true;
        if (definitionKeys.has(key) || resourceMetadataKeys.has(key))
            return true;
        const isRoot = mode === "root" || mode === "root-siblings";
        return this.isStrippedAnnotation(key, isRoot);
    }
    hasSchemaField(value, isRoot, mode) {
        for (const key in value) {
            if (!Object.hasOwn(value, key) || value[key] === undefined)
                continue;
            if (mode === "siblings" &&
                (key === "$ref" || resourceMetadataKeys.has(key)))
                continue;
            if (!this.isStrippedAnnotation(key, isRoot))
                return true;
        }
        return false;
    }
    isStrippedTarget(scope, path) {
        const steps = schemaPointerSteps(path);
        const last = steps[steps.length - 1];
        return (last?.kind === "value" &&
            annotationKeys.has(last.keyword) &&
            !(last.keyword === "description" &&
                steps.length === 1 &&
                scope === this.references.rootScope));
    }
    visit(value, position, scope, isRoot) {
        if (Array.isArray(value)) {
            if (!this.emitAscii("["))
                return false;
            for (let i = 0; i < value.length; i++) {
                if (i > 0 && !this.emitAscii(","))
                    return false;
                if (!this.visit(value[i], position, scope, false))
                    return false;
            }
            return this.emitAscii("]");
        }
        if (isSchemaObject(value)) {
            return position === "schema"
                ? this.visitSchemaObject(value, scope, isRoot)
                : this.visitObject(value, position, scope, "normal");
        }
        const serialized = JSON.stringify(value);
        return this.emitText(serialized === undefined ? "null" : serialized);
    }
    visitSchemaObject(value, scope, isRoot) {
        const currentScope = this.references.enter(value, scope);
        if (currentScope === undefined ||
            currentScope.dialect !== this.references.rootScope.dialect ||
            Object.hasOwn(value, "$dynamicRef") ||
            Object.hasOwn(value, "$recursiveRef") ||
            Object.hasOwn(value, "$dynamicAnchor") ||
            Object.hasOwn(value, "$recursiveAnchor")) {
            return false;
        }
        if (!this.hasSchemaField(value, isRoot, "all"))
            return this.emitAscii(EMPTY_SCHEMA_JSON);
        if (Object.hasOwn(value, "$ref") && typeof value.$ref === "string")
            return this.visitReference(value, value.$ref, currentScope, isRoot);
        return this.visitObject(value, "schema", currentScope, isRoot ? "root" : "normal");
    }
    visitReference(value, ref, currentScope, isRoot) {
        let scopeRefs = this.active.get(currentScope);
        if (scopeRefs?.has(ref))
            return false;
        const target = this.references.resolve(currentScope, ref);
        if (target.kind !== "target" ||
            (this.strip && this.isStrippedTarget(currentScope, target.path))) {
            return false;
        }
        const siblings = this.hasSchemaField(value, isRoot, "siblings");
        // Draft 7 ignores siblings, while clients such as Ajv also apply them.
        // Do not label either interpretation an equivalent inline advertisement.
        if (currentScope.dialect === "draft-07" && siblings)
            return false;
        if (scopeRefs === undefined) {
            scopeRefs = new Set();
            this.active.set(currentScope, scopeRefs);
        }
        scopeRefs.add(ref);
        const ok = !siblings
            ? this.visit(target.value, "schema", currentScope, false)
            : this.emitAscii('{"allOf":[') &&
                this.visit(target.value, "schema", currentScope, false) &&
                this.emitAscii(",") &&
                this.visitObject(value, "schema", currentScope, isRoot ? "root-siblings" : "siblings") &&
                this.emitAscii("]}");
        scopeRefs.delete(ref);
        return ok;
    }
    visitObject(value, position, scope, mode) {
        if (!this.emitAscii("{"))
            return false;
        let first = true;
        for (const key in value) {
            if (!Object.hasOwn(value, key))
                continue;
            const child = value[key];
            if (child === undefined)
                continue;
            if (this.isSkippedKey(key, position, mode))
                continue;
            if (!first && !this.emitAscii(","))
                return false;
            first = false;
            if (!this.emitText(JSON.stringify(key)) || !this.emitAscii(":"))
                return false;
            // `not: {}` forbids a value; no client infers a type for a value it
            // must omit, and the any-value list would place `items` beside a
            // non-array type, which Gemini function declarations reject.
            if (position === "schema" &&
                key === "not" &&
                isSchemaObject(child) &&
                !this.hasSchemaField(child, false, "all")) {
                if (!this.emitAscii("{}"))
                    return false;
                continue;
            }
            const childPosition = childSchemaPosition(key, position);
            if (!this.visit(child, childPosition, scope, false))
                return false;
        }
        return this.emitAscii("}");
    }
}
const depthPlaceholder = (node, depth) => {
    const rawType = node.type;
    const types = typeof rawType === "string"
        ? [rawType]
        : Array.isArray(rawType)
            ? rawType.filter((type) => typeof type === "string")
            : [];
    // Declared types are preserved verbatim (integer included); widening an
    // integer to number would also be sound, dropping it would not.
    const deep = depth > COMPACT_SCHEMA_MAX_DEPTH - 3;
    const arrayBranch = deep
        ? { type: "array", items: {} }
        : { type: "array", items: jsonValueSchema() };
    let placeholder;
    if (types.length === 1)
        placeholder = types[0] === "array" ? arrayBranch : { type: types[0] };
    else if (types.length > 1 && !deep)
        placeholder = {
            anyOf: types.map((type) => (type === "array" ? arrayBranch : { type })),
        };
    else if (types.length === 0) {
        // Untyped schemas accept every JSON value (properties/items alone do not
        // imply object/array), so the only sound placeholder is unconstrained.
        placeholder = {};
    }
    return placeholder !== undefined &&
        depth + schemaDepth(placeholder) <= COMPACT_SCHEMA_MAX_DEPTH
        ? placeholder
        : undefined;
};
/**
 * Replace only the sub-schemas that push past the advertised depth limit with
 * type-preserving placeholders, instead of reducing the whole schema. The walk
 * follows schema positions only (literal data such as `enum`, `const` and
 * `required` stays opaque), keeps branches that already fit, and returns
 * `undefined` when an over-depth branch sits under `not` or `oneOf`, where
 * widening a child can make its parent reject valid values — the caller then
 * keeps the whole-schema reduction. Every replacement widens acceptance, so
 * canonical validation is unaffected.
 */
export const pruneSchemaBeyondDepth = (schema) => {
    let unsafe = false;
    const prune = (node, depth, unsafeContext) => {
        if (!isSchemaObject(node))
            return node;
        if (depth + schemaDepth(node) <= COMPACT_SCHEMA_MAX_DEPTH)
            return node;
        if (unsafeContext) {
            unsafe = true;
            return node;
        }
        // Only deep nodes are replaced. Shallow nodes recurse first so fitting
        // branches and unsafe combinators below them are observed.
        if (depth >= COMPACT_SCHEMA_MAX_DEPTH - 3) {
            const placeholder = depthPlaceholder(node, depth);
            if (placeholder !== undefined)
                return placeholder;
        }
        const mapped = mapSchemaChildren(node, (child, keyword) => prune(child, depth + (schemaChildren.has(keyword) ? 1 : 2), unsafeContext || keyword === "not" || keyword === "oneOf"));
        if (unsafe)
            return node;
        if (depth + schemaDepth(mapped) <= COMPACT_SCHEMA_MAX_DEPTH)
            return mapped;
        const placeholder = depthPlaceholder(node, depth);
        if (placeholder !== undefined)
            return placeholder;
        unsafe = true;
        return node;
    };
    const pruned = prune(schema, 0, false);
    return unsafe ? undefined : pruned;
};
/** Stop serialization at the budget before allocating an expanded schema. */
export const inlineWithinBudget = (root, budgetBytes, options) => {
    const limit = Number.isSafeInteger(budgetBytes)
        ? budgetBytes
        : budgetBytes > 0
            ? Number.MAX_SAFE_INTEGER
            : -1;
    if (limit < 0)
        return undefined;
    const references = options?.references ?? new JsonSchemaReferences(root);
    const identity = {};
    let hasIdentity = false;
    for (const key of resourceMetadataKeys) {
        if (Object.hasOwn(root, key) && root[key] !== undefined) {
            identity[key] = root[key];
            hasIdentity = true;
        }
    }
    const identityBytes = hasIdentity ? serializedBytes(identity) - 2 : 0;
    const budget = new Budget(limit);
    if (!budget.tryCharge(identityBytes))
        return undefined;
    const serializer = new BudgetedSchemaSerializer(budget, references, options?.stripAnnotations === true);
    if (!serializer.visit(root, "schema", references.rootScope, true))
        return undefined;
    const expanded = JSON.parse(serializer.chunks.join(""));
    if (!isSchemaObject(expanded))
        return undefined;
    // Every emitted dependency is now static and reference-free. Nested resource
    // identifiers/anchors can leave without duplicating identities at call sites.
    if (!hasIdentity)
        return expanded;
    const schema = { ...identity, ...expanded };
    return serializedBytes(schema) <= budgetBytes ? schema : undefined;
};
/** Resolve references and union branches without losing their source scopes. */
const collectAlternatives = (observe, combine = (items) => items) => {
    const collect = (schema, references, inherited, active = new Set()) => {
        if (!isSchemaObject(schema))
            return undefined;
        const scope = references.enter(schema, inherited);
        if (scope === undefined)
            return undefined;
        if (typeof schema.$ref === "string") {
            if (active.has(schema))
                return undefined;
            const target = references.resolve(scope, schema.$ref);
            return target.kind === "target"
                ? collect(target.value, references, scope, new Set([...active, schema]))
                : undefined;
        }
        // null asks to inspect the union; undefined is an unresolved result.
        const observed = observe(schema, scope);
        if (observed !== null)
            return observed;
        const alternatives = Array.isArray(schema.anyOf)
            ? schema.anyOf
            : Array.isArray(schema.oneOf)
                ? schema.oneOf
                : [];
        if (alternatives.length === 0)
            return undefined;
        const nested = alternatives.map((branch) => collect(branch, references, scope, active));
        return nested.some((items) => items === undefined)
            ? undefined
            : combine(nested.flatMap((items) => items ?? []));
    };
    return collect;
};
/** Preserve every possible type, including referenced and nullable unions. */
const detectedTypes = collectAlternatives((schema) => {
    if (typeof schema.type === "string")
        return [schema.type];
    if (Array.isArray(schema.type) &&
        schema.type.every((type) => typeof type === "string"))
        return schema.type;
    if (Array.isArray(schema.enum) && schema.enum.length > 0) {
        const enumTypes = enumValueTypes(schema.enum);
        if (enumTypes.every((type) => jsonValueTypes.includes(type)))
            return enumTypes;
    }
    return null;
}, (types) => [...new Set(types)]);
/**
 * Collect the item schema of every array alternative. Tuples, boolean item
 * schemas and unresolved references are unknown because one item type would
 * not describe every accepted element.
 */
const arrayItemAlternatives = collectAlternatives((schema, scope) => {
    const types = typeof schema.type === "string"
        ? [schema.type]
        : Array.isArray(schema.type)
            ? schema.type
            : undefined;
    if (types === undefined)
        return null;
    if (!types.includes("array"))
        return [];
    return isSchemaObject(schema.items) && schema.prefixItems === undefined
        ? [{ schema: schema.items, scope }]
        : undefined;
});
/** Nested arrays beyond this level advertise an unconstrained item schema. */
const REDUCED_ITEM_MAX_DEPTH = 3;
/**
 * Advertise the element types the canonical item schemas accept. Gemini
 * function declarations permit `items` only beside the single `array` type,
 * so an element that may be an array alongside other types, or whose type is
 * unknown, uses the empty schema: it accepts every element and still gives
 * clients that require `items` an item schema.
 */
/**
 * One `type`, or `anyOf` typed branches for several. Gemini, Moonshot and Ark
 * reject type lists (#7103, #3800); `[T, "null"]` becomes the dialect's
 * nullable union, and other unions keep the typed branches every surveyed
 * target accepts below the root.
 */
const typedAlternatives = (types) => types.length === 1
    ? { type: types[0] }
    : { anyOf: types.map((type) => ({ type })) };
const reducedItemSchema = (alternatives, references, depth = 1) => {
    if (alternatives === undefined ||
        alternatives.length === 0 ||
        depth > REDUCED_ITEM_MAX_DEPTH)
        return {};
    const types = [];
    for (const { schema, scope } of alternatives) {
        const detected = detectedTypes(schema, references, scope);
        if (detected === undefined || detected.length === 0)
            return {};
        appendAll(types, detected);
    }
    const unique = [...new Set(types)];
    if (!unique.includes("array"))
        return typedAlternatives(unique);
    if (unique.length > 1)
        return {};
    const nested = [];
    for (const { schema, scope } of alternatives) {
        const items = arrayItemAlternatives(schema, references, scope);
        if (items === undefined)
            return { type: "array", items: {} };
        appendAll(nested, items);
    }
    return {
        type: "array",
        items: reducedItemSchema(nested, references, depth + 1),
    };
};
/**
 * Present a reduced property's reference-resolved types. Reduced inputs omit
 * nested validation, but clients still require an item schema for an array
 * declaration, and Gemini accepts `items` only beside the single `array` type,
 * so a property that may be an array or another type lists typed branches.
 */
const reducedPropertyTypes = (value, references) => {
    const types = detectedTypes(value, references, references.rootScope);
    if (types === undefined || types.length === 0)
        return {};
    if (!types.includes("array"))
        return typedAlternatives(types);
    const array = {
        type: "array",
        items: reducedItemSchema(arrayItemAlternatives(value, references, references.rootScope), references),
    };
    return types.length === 1
        ? array
        : {
            anyOf: types.map((type) => (type === "array" ? array : { type })),
        };
};
/**
 * A root property's schema at the end of its reference chain, each reference
 * resolved in the scope of the schema that holds it, or undefined when one
 * does not resolve. The hop bound also ends a reference cycle.
 */
export const resolveRootProperty = (value, references) => {
    let resolved = value;
    let scope = references.rootScope;
    for (let hops = 0; isSchemaObject(resolved) && hops < 8; hops++) {
        scope = references.enter(resolved, scope);
        if (scope === undefined || typeof resolved.$ref !== "string")
            break;
        const target = references.resolve(scope, resolved.$ref);
        if (target.kind !== "target")
            return undefined;
        resolved = target.value;
    }
    return resolved;
};
/** Value rules a reduced scalar property keeps; each is a few bytes. */
const SCALAR_RULE_KEYS = [
    "enum",
    "const",
    "pattern",
    "minLength",
    "maxLength",
    "minimum",
    "maximum",
    "exclusiveMinimum",
    "exclusiveMaximum",
    "multipleOf",
];
const SCALAR_TYPES = new Set([
    "string",
    "integer",
    "number",
    "boolean",
]);
const onlyScalarRules = (schema) => isSchemaObject(schema) &&
    Object.keys(schema).every((key) => SCALAR_RULE_KEYS.includes(key));
/**
 * The values of a union whose every member is a literal of one scalar type,
 * such as `anyOf: [{const: "complete"}, {const: "summary"}]`, or undefined.
 */
const literalUnionValues = (schema, references) => {
    if (!Array.isArray(schema.anyOf) || schema.anyOf.length === 0)
        return undefined;
    const values = [];
    const types = new Set();
    for (const member of schema.anyOf) {
        const resolved = resolveRootProperty(member, references);
        if (!isSchemaObject(resolved))
            return undefined;
        types.add(resolved.type);
        if (Object.hasOwn(resolved, "const"))
            values.push(resolved.const);
        else if (Array.isArray(resolved.enum))
            appendAll(values, resolved.enum);
        else
            return undefined;
    }
    const [type] = types;
    return types.size === 1 && typeof type === "string" && SCALAR_TYPES.has(type)
        ? values
        : undefined;
};
/**
 * The value rules of a scalar root property: its enum, pattern and bounds,
 * including `allOf` members that hold only such rules, or the values of a
 * union of literals. A reduced schema keeps
 * them because an agent cannot discover them from the type alone; object and
 * array structure is what the reduction omits.
 */
const scalarRules = (value, references) => {
    const resolved = resolveRootProperty(value, references);
    if (!isSchemaObject(resolved))
        return {};
    const literals = literalUnionValues(resolved, references);
    if (literals !== undefined)
        return { enum: literals };
    if (typeof resolved.type !== "string" || !SCALAR_TYPES.has(resolved.type))
        return {};
    const rules = {};
    for (const key of SCALAR_RULE_KEYS)
        if (Object.hasOwn(resolved, key))
            rules[key] = resolved[key];
    if (Array.isArray(resolved.allOf)) {
        const members = resolved.allOf.filter(onlyScalarRules);
        if (members.length > 0)
            rules.allOf = members;
    }
    return rules;
};
/**
 * Present only the root property shape with per-property guidance. Used for
 * schemas whose validation structure alone exceeds the compact budget; the
 * canonical schema still rejects malformed calls server-side. Without
 * `keepScalarRules`, properties keep only their types, for a schema whose
 * scalar rules alone would not fit. `keepDescription` selects the property
 * descriptions that are kept.
 */
export const reduceToShallowProperties = (schema, reducedAnnotation, references = new JsonSchemaReferences(schema), keepScalarRules = true, keepDescription = () => true) => {
    const properties = isSchemaObject(schema.properties) ? schema.properties : {};
    const description = [
        typeof schema.description === "string" ? schema.description : undefined,
        reducedAnnotation,
    ]
        .filter((text) => text !== undefined)
        .join(" ");
    const shallow = Object.fromEntries(Object.entries(properties).map(([name, value]) => {
        const description = isSchemaObject(value) &&
            typeof value.description === "string" &&
            keepDescription(name, value)
            ? { description: value.description }
            : {};
        return [
            name,
            {
                ...reducedPropertyTypes(value, references),
                ...(keepScalarRules ? scalarRules(value, references) : {}),
                ...description,
            },
        ];
    }));
    return {
        ...(typeof schema.$schema === "string" ? { $schema: schema.$schema } : {}),
        type: "object",
        description,
        properties: shallow,
        ...(Array.isArray(schema.required)
            ? { required: [...schema.required] }
            : {}),
        ...(typeof schema.minProperties === "number"
            ? { minProperties: schema.minProperties }
            : {}),
        // The reduced form drops `patternProperties`; closing it would then reject
        // names those patterns admitted.
        ...(schema.additionalProperties === false &&
            !(isSchemaObject(schema.patternProperties) &&
                Object.keys(schema.patternProperties).length > 0)
            ? { additionalProperties: false }
            : {}),
        // Root property dependencies still apply to the shallow properties; a
        // dialect projection states them as tool guidance.
        ...Object.fromEntries(["dependentRequired", "dependencies"].flatMap((key) => isSchemaObject(schema[key]) ? [[key, schema[key]]] : [])),
    };
};
