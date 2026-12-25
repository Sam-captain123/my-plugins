import { JsonSchemaReferences, } from "./jsonSchemaReferences.js";
import { z } from "zod";
import { advertisedInputExamples } from "./advertisedInputExamples.js";
import { presentInputJsonSchema } from "./inputSchemaPresentation.js";
import { fallbackPropertyDescription } from "./propertyFallbackDescriptions.js";
import { presentOutputJsonSchema } from "./outputSchemaPresentation.js";
import { schemaArrays, schemaChildren, schemaMaps, schemaLiteralValues, } from "./jsonSchemaKeywords.js";
import { digestCanonicalValue } from "../domain/canonicalDigest.js";
import { shareOutputDefinitions } from "./outputSchemaDefinitions.js";
import { getEvidenceInputContract, isDeclaredEvidenceRecord, } from "../domain/evidenceInputContract.js";
import { isRecord } from "../kernel/isRecord.js";
import { presentObjectRoot, schemaAnnotations, } from "../domain/schemaAnnotations.js";
import { agentBudgetSummaryResultOf } from "../domain/agentResultBudget.js";
import { isAgentBudgetOperation } from "../domain/analysisView/retainedViewOperations.js";
const advertisedInputSchemas = new WeakMap();
const advertisedOutputSchemas = new WeakMap();
const oncePerContract = (cache, contract, build) => {
    const cached = cache.get(contract);
    if (cached !== undefined)
        return cached;
    const built = build();
    cache.set(contract, built);
    return built;
};
export const COMPLETE_OBSERVATION_GUIDANCE = "Pass the complete returned normalized_result unchanged. Its fields are omitted from this declaration; the server still validates the complete canonical observation.";
const presentAnnotatedInput = ({ zodSchema, jsonSchema, }) => {
    if (isDeclaredEvidenceRecord(zodSchema)) {
        const description = typeof jsonSchema.description === "string"
            ? jsonSchema.description
            : undefined;
        for (const key of Object.keys(jsonSchema))
            delete jsonSchema[key];
        Object.assign(jsonSchema, {
            ...(description === undefined ? {} : { description }),
            anyOf: [
                {
                    type: "object",
                    properties: {
                        kind: { type: "string", enum: ["retained-evidence"] },
                        evidence_id: { type: "string" },
                    },
                    required: ["kind", "evidence_id"],
                    additionalProperties: false,
                },
                { type: "object" },
            ],
        });
        return;
    }
    if (schemaAnnotations(zodSchema)?.completeObservation !== true)
        return;
    if (jsonSchema.type !== "object")
        throw new TypeError("A complete observation annotation requires an object schema");
    const description = [jsonSchema.description, COMPLETE_OBSERVATION_GUIDANCE]
        .filter((text) => typeof text === "string")
        .join(" ");
    for (const key of Object.keys(jsonSchema))
        delete jsonSchema[key];
    Object.assign(jsonSchema, { type: "object", description });
};
const objectRoot = ({ $defs, ...root }) => ({
    ...root,
    type: "object",
    ...($defs === undefined ? {} : { $defs }),
});
export const toolInputSchemaWithMetadata = (contract) => oncePerContract(advertisedInputSchemas, contract, () => withAdvertisedJsonSchema(contract.inputSchema, "input", (project) => (options) => {
    const inline = project({
        ...options,
        libraryOptions: {
            ...options.libraryOptions,
            reused: "inline",
            override: presentAnnotatedInput,
        },
    });
    const examples = advertisedInputExamples(contract);
    const presented = presentInputJsonSchema(inline, fallbackPropertyDescription, schemaAnnotations(contract.inputSchema));
    const sourceGuidance = getEvidenceInputContract(contract.inputSchema)
        .hasEvidence
        ? 'Declared Evidence fields accept complete records or {"kind":"retained-evidence","evidence_id":"ev_..."}. For a complete source, use the summary\'s parent_evidence_id.'
        : undefined;
    return {
        ...presented,
        ...(sourceGuidance === undefined
            ? {}
            : {
                description: [presented.description, sourceGuidance]
                    .filter((text) => typeof text === "string")
                    .join(" "),
            }),
        ...(examples.length === 0 ? {} : { examples }),
    };
}));
export const advertisedInputJsonSchema = (contract) => toolInputSchemaWithMetadata(contract)["~standard"].jsonSchema.input({
    target: "draft-2020-12",
});
const deliveredOutputSchema = (contract) => isAgentBudgetOperation(contract.name)
    ? presentObjectRoot(z.union([
        contract.outputSchema,
        agentBudgetSummaryResultOf(contract.outputSchema),
    ]))
    : contract.outputSchema;
export const toolOutputSchemaWithMetadata = (contract) => oncePerContract(advertisedOutputSchemas, contract, () => {
    const delivered = deliveredOutputSchema(contract);
    return withAdvertisedJsonSchema(delivered, "output", (project) => (options) => {
        const projected = project({
            ...options,
            libraryOptions: { reused: "ref", ...options.libraryOptions },
        });
        const shared = shareOutputDefinitions(presentOutputJsonSchema(schemaAnnotations(delivered)?.objectRoot === true
            ? objectRoot(projected)
            : projected));
        if ("$id" in shared || hasRelativeSchemaReference(shared))
            return shared;
        return {
            ...shared,
            $id: `urn:rea:tool-output:sha256:${digestCanonicalValue({ target: options.target, schema: shared }, "Tool output schema")}`,
        };
    });
});
export const advertisedOutputJsonSchema = (contract, target = "draft-2020-12") => toolOutputSchemaWithMetadata(contract)["~standard"].jsonSchema.output({
    target,
});
const OBJECT_ROOT_OUTPUT_STUB = Object.freeze({ type: "object" });
export const hasGuaranteedObjectOutputRoot = (schema) => schema instanceof z.ZodObject ||
    (schema instanceof z.core.$ZodType &&
        schemaAnnotations(schema)?.objectRoot === true);
export const omitAdvertisedOutputJsonSchema = (schema) => {
    const standard = Reflect.get(schema, "~standard");
    if (!isRecord(standard))
        return schema;
    const jsonSchema = Reflect.get(standard, "jsonSchema");
    if (!isRecord(jsonSchema))
        return schema;
    if (typeof Reflect.get(jsonSchema, "output") !== "function")
        return schema;
    return {
        ...schema,
        "~standard": {
            ...standard,
            jsonSchema: { ...jsonSchema, output: () => OBJECT_ROOT_OUTPUT_STUB },
        },
    };
};
export const transformAdvertisedInputJsonSchema = (schema, transform, resolveCached) => {
    const standard = Reflect.get(schema, "~standard");
    if (!isRecord(standard))
        return schema;
    const jsonSchema = Reflect.get(standard, "jsonSchema");
    if (!isRecord(jsonSchema))
        return schema;
    const project = Reflect.get(jsonSchema, "input");
    if (typeof project !== "function")
        return schema;
    const byTarget = new Map();
    const transformedInput = (options) => {
        const target = Reflect.get(options, "target");
        const cacheable = typeof target === "string" &&
            Reflect.get(options, "libraryOptions") === undefined;
        if (cacheable) {
            const cached = byTarget.get(target);
            if (cached !== undefined)
                return cached;
            const seeded = resolveCached?.(target);
            if (seeded !== undefined) {
                byTarget.set(target, seeded);
                return seeded;
            }
        }
        const projected = project(options);
        const transformed = isRecord(projected) ? transform(projected) : projected;
        if (cacheable && isRecord(transformed))
            byTarget.set(target, transformed);
        return transformed;
    };
    return {
        ...schema,
        "~standard": {
            ...standard,
            jsonSchema: { ...jsonSchema, input: transformedInput },
        },
    };
};
const hasRelativeSchemaReference = (schema) => {
    const references = new JsonSchemaReferences(schema);
    const pending = [{ value: schema, scope: references.rootScope, position: "schema" }];
    const visited = new WeakMap();
    while (pending.length > 0) {
        const entry = pending.pop();
        const current = entry.value;
        if (current === null || typeof current !== "object")
            continue;
        const { position } = entry;
        const scope = position !== "map" && isRecord(current)
            ? references.enter(current, entry.scope)
            : entry.scope;
        if (scope === undefined)
            return true;
        let positions = visited.get(scope);
        if (positions === undefined) {
            positions = {
                schema: new WeakSet(),
                map: new WeakSet(),
                unknown: new WeakSet(),
            };
            visited.set(scope, positions);
        }
        if (positions[position].has(current))
            continue;
        positions[position].add(current);
        if (Array.isArray(current)) {
            for (const value of current)
                pending.push({ value, scope, position });
            continue;
        }
        for (const [key, value] of Object.entries(current)) {
            if (position !== "map" &&
                ["$id", "$ref", "$dynamicRef", "$recursiveRef"].includes(key) &&
                typeof value === "string") {
                if (key === "$dynamicRef" || key === "$recursiveRef")
                    return true;
                if (!value.startsWith("#") && !URL.canParse(value))
                    return true;
                if (key !== "$id" && value.startsWith("#")) {
                    const target = references.resolve(scope, value);
                    if (target.kind === "unresolved")
                        return true;
                    if (target.kind === "target")
                        pending.push({ value: target.value, scope, position: "schema" });
                }
            }
            if (position === "schema" && schemaLiteralValues.has(key))
                continue;
            const childPosition = position === "map"
                ? "schema"
                : position === "schema" && schemaMaps.has(key)
                    ? "map"
                    : position === "schema" &&
                        (schemaArrays.has(key) || schemaChildren.has(key))
                        ? "schema"
                        : "unknown";
            if (value !== null && typeof value === "object")
                pending.push({ value, scope, position: childPosition });
        }
    }
    return false;
};
const withAdvertisedJsonSchema = (canonical, io, advertise) => {
    const schema = canonical.meta(z.globalRegistry.get(canonical) ?? {});
    const standard = schema["~standard"];
    const project = standard.jsonSchema?.[io];
    if (project === undefined)
        throw new TypeError(`Tool ${io} schema does not expose Standard JSON Schema`);
    Object.defineProperty(schema, "~standard", {
        value: {
            ...standard,
            jsonSchema: {
                ...standard.jsonSchema,
                [io]: memoizeByTarget(advertise(project)),
            },
        },
    });
    return schema;
};
const memoizeByTarget = (project) => {
    const byTarget = new Map();
    return (options) => {
        if (options.libraryOptions !== undefined)
            return project(options);
        const cached = byTarget.get(options.target);
        if (cached !== undefined)
            return cached;
        const projected = project(options);
        byTarget.set(options.target, projected);
        return projected;
    };
};
