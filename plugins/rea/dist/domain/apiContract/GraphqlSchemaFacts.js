import { prefixedCanonicalId } from "../canonicalDigest.js";
import { Kind, isTypeDefinitionNode, isTypeExtensionNode, print, } from "graphql";
import { GraphqlInventory, graphqlSource } from "./GraphqlInventory.js";
const typeKinds = {
    [Kind.OBJECT_TYPE_DEFINITION]: "object",
    [Kind.OBJECT_TYPE_EXTENSION]: "object",
    [Kind.INTERFACE_TYPE_DEFINITION]: "interface",
    [Kind.INTERFACE_TYPE_EXTENSION]: "interface",
    [Kind.INPUT_OBJECT_TYPE_DEFINITION]: "input-object",
    [Kind.INPUT_OBJECT_TYPE_EXTENSION]: "input-object",
    [Kind.SCALAR_TYPE_DEFINITION]: "scalar",
    [Kind.SCALAR_TYPE_EXTENSION]: "scalar",
    [Kind.ENUM_TYPE_DEFINITION]: "enum",
    [Kind.ENUM_TYPE_EXTENSION]: "enum",
    [Kind.UNION_TYPE_DEFINITION]: "union",
    [Kind.UNION_TYPE_EXTENSION]: "union",
};
const nonTypeSDL = new Set([
    Kind.SCHEMA_DEFINITION,
    Kind.SCHEMA_EXTENSION,
    Kind.DIRECTIVE_DEFINITION,
    Kind.DIRECTIVE_EXTENSION,
]);
const namedType = (input) => {
    let node = input;
    while (node.kind !== Kind.NAMED_TYPE)
        node = node.type;
    return node.name.value;
};
const typeNames = (nodes) => nodes?.map((node) => node.name.value) ?? [];
export function* collectGraphqlSchemaFacts(document, input, inventory) {
    inventory.schemaDeclarations = "partial";
    let examined = 0;
    for (const definition of document.definitions) {
        if (!isTypeDefinitionNode(definition) && !isTypeExtensionNode(definition)) {
            if (!nonTypeSDL.has(definition.kind))
                inventory.diagnostic("non-schema-definition", "This schema input contains a definition outside SDL type/field interpretation.", "schema", graphqlSource(input.artifact, "schema", definition));
            continue;
        }
        const kind = typeKinds[definition.kind];
        if (kind === undefined)
            throw new Error("Missing GraphQL declaration kind.");
        const source = graphqlSource(input.artifact, "schema", definition);
        const row = {
            type_id: prefixedCanonicalId("graphql_type", source),
            name: definition.name.value,
            kind,
            extension: isTypeExtensionNode(definition),
            interfaces: "interfaces" in definition ? typeNames(definition.interfaces) : [],
            members: "types" in definition ? typeNames(definition.types) : [],
            source,
        };
        inventory.retain(inventory.types, row);
        if ("fields" in definition) {
            for (const field of definition.fields ?? []) {
                const location = graphqlSource(input.artifact, "schema", field);
                const fact = {
                    field_id: prefixedCanonicalId("graphql_field", location),
                    field_key: row.name + "." + field.name.value,
                    owner_type_id: row.type_id,
                    owner_type_name: row.name,
                    kind: kind === "input-object" ? "input" : "output",
                    name: field.name.value,
                    type_ref: print(field.type),
                    named_type: namedType(field.type),
                    source: location,
                };
                inventory.retain(inventory.fields, fact);
                inventory.fieldIdsByStart.set(location.start_utf16, fact.field_id);
                if (++examined % 128 === 0)
                    yield;
            }
        }
        if (++examined % 128 === 0)
            yield;
    }
    inventory.schemaDeclarations = "complete";
}
